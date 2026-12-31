#!/usr/bin/env python3
"""Upload assets/world-images-v3/*.webp into D1 table world_images.
(Pass a directory name under assets/ as argv[1] to upload another set;
argv[2] is an optional id prefix, e.g. "npc-" for NPC portraits served
at GET /img/npc/:id.)

Images are stored base64 in a TEXT column; the Worker decodes them on
GET /img/world/:id.

How: generate a one-run upload token, deploy the Worker with it as the
IMAGE_UPLOAD_TOKEN secret (existing PIN/session secrets are preserved via
keep_bindings), POST each image to /api/admin/world-image, then delete
the token secret again so the endpoint is disabled. The token is never
written to disk or printed. Never touches saves or other secrets.
"""
import base64, gzip, json, secrets, subprocess, sys, time, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "assets" / (sys.argv[1] if len(sys.argv) > 1 else "world-images-v3")
ID_PREFIX = sys.argv[2] if len(sys.argv) > 2 else ""
UA = ("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) "
      "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1")

files = [f for f in sorted(IMG_DIR.glob("*.webp")) if f.stem != "logo-emblem"]
ONLY = [x.strip() for x in sys.argv[3].split(",")] if len(sys.argv) > 3 and sys.argv[3] else None
if ONLY: files = [f for f in files if f.stem in ONLY]
if not files:
    sys.exit("no webp images found; run scripts/gen-world-images.py first")
# Portal artwork rides the same one-run upload (served at /img/portal/:name).
extra = [] if ONLY else [(f"portal-{n}", ROOT / "portal" / "assets" / f"{n}.webp")
         for n in ["hero", "logo-full", "worlds", "bg"]]
uploads = [(ID_PREFIX + f.stem, f) for f in files] + extra
print(f"{len(uploads)} images, {sum(f.stat().st_size for _, f in uploads)//1024}KB total")

token = secrets.token_urlsafe(32)
modules = {n: (ROOT / "src" / n).read_text()
           for n in ["index.js", "worlds.js", "static.js", "bible.js"]}
schema = (ROOT / "schema.sql").read_text()
payload = base64.b64encode(gzip.compress(json.dumps(
    {"modules": modules, "schema": schema, "token": token},
    ensure_ascii=False).encode(), 9)).decode()

DEPLOY_JS = """
  const accounts = await cloudflare.request({method:'GET', path:'/accounts'});
  const aid = accounts.result[0].id;
  const dbs = await cloudflare.request({method:'GET',
    path:`/accounts/${aid}/d1/database`, query:{per_page:100}});
  const db = dbs.result.find(d => d.name === 'qianjie-mengxing');
  if (!db) throw new Error('D1 qianjie-mengxing not found');
  for (const stmt of P.schema.split(';').map(s => s.trim()).filter(Boolean)) {
    await cloudflare.request({method:'POST',
      path:`/accounts/${aid}/d1/database/${db.uuid}/query`, body:{sql: stmt}});
  }
  const bindings = [
    {type:'d1', name:'DB', id: db.uuid},
    {type:'ai', name:'AI'},
    {type:'plain_text', name:'MODEL', text:'@cf/zai-org/glm-4.7-flash'},
    {type:'plain_text', name:'DAILY_NEURON_CAP', text:'8000'},
    {type:'secret_text', name:'IMAGE_UPLOAD_TOKEN', text: P.token},
  ];
  const metadata = { main_module:'index.js', compatibility_date:'2025-12-01',
                     bindings, keep_bindings:['secret_text'] };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], {type:'application/json'}));
  for (const [name, src] of Object.entries(P.modules))
    form.append(name, new Blob([src], {type:'application/javascript+module'}), name);
  await cloudflare.request({method:'PUT',
    path:`/accounts/${aid}/workers/scripts/qianjie-mengxing`, body:form});
  const sub = await cloudflare.request({method:'GET', path:`/accounts/${aid}/workers/subdomain`});
  return { deployed:true, url:'https://qianjie-mengxing.' + sub.result.subdomain + '.workers.dev' };
"""

cleanup_code = """
async () => {
  const accounts = await cloudflare.request({method:'GET', path:'/accounts'});
  const aid = accounts.result[0].id;
  let deleted = false;
  try {
    await cloudflare.request({method:'DELETE',
      path:`/accounts/${aid}/workers/scripts/qianjie-mengxing/secrets/IMAGE_UPLOAD_TOKEN`});
    deleted = true;
  } catch (e) { deleted = 'error: ' + e.message; }
  const settings = await cloudflare.request({method:'GET',
    path:`/accounts/${aid}/workers/scripts/qianjie-mengxing/settings`});
  const names = (settings.result.bindings || []).map(b => b.name);
  const dbs = await cloudflare.request({method:'GET',
    path:`/accounts/${aid}/d1/database`, query:{per_page:100}});
  const db = dbs.result.find(d => d.name === 'qianjie-mengxing');
  const count = await cloudflare.request({method:'POST',
    path:`/accounts/${aid}/d1/database/${db.uuid}/query`,
    body:{sql:'SELECT COUNT(*) AS n, SUM(LENGTH(data)) AS chars FROM world_images'}});
  return { token_deleted: deleted, bindings: names,
           table: count.result[0].results[0] };
}
"""

def cf_execute(code, label):
    r = subprocess.run(["/opt/hatch/bin/cloudflare", "execute", "--arguments-json",
                        json.dumps({"code": code})],
                       capture_output=True, text=True, timeout=900)
    print(label, r.stdout[-700:])
    if r.returncode != 0 or '"isError":true' in r.stdout:
        print(r.stderr[-1000:], file=sys.stderr)
        raise SystemExit(f"{label} failed")
    return r.stdout

def deploy_with_token():
    if len(payload) <= 100000:
        code = ("async () => { const gz = Uint8Array.from(atob(%s), c => c.charCodeAt(0));"
                " const P = JSON.parse(await new Response(new Blob([gz]).stream()"
                ".pipeThrough(new DecompressionStream('gzip'))).text()); %s }"
                % (json.dumps(payload), DEPLOY_JS))
        return cf_execute(code, "deploy with one-run token:")
    chunks = [payload[i:i + 115000] for i in range(0, len(payload), 115000)]
    print(f"payload {len(payload)} chars, staging in {len(chunks)} chunks")
    for idx, chunk in enumerate(chunks):
        setup = ("await q('DROP TABLE IF EXISTS _deploy_stage');"
                 " await q('CREATE TABLE _deploy_stage (idx INTEGER PRIMARY KEY, data TEXT)');") if idx == 0 else ""
        code = ("async () => { const accounts = await cloudflare.request({method:'GET', path:'/accounts'});"
                " const aid = accounts.result[0].id;"
                " const dbs = await cloudflare.request({method:'GET', path:`/accounts/${aid}/d1/database`, query:{per_page:100}});"
                " const db = dbs.result.find(d => d.name === 'qianjie-mengxing');"
                " const q = (sql, params) => cloudflare.request({method:'POST',"
                " path:`/accounts/${aid}/d1/database/${db.uuid}/query`, body:{sql, params: params || []}});"
                f" {setup} await q('INSERT INTO _deploy_stage (idx, data) VALUES (?, ?)', [{idx}, {json.dumps(chunk)}]);"
                f" return {{ staged: {idx} }}; }}")
        cf_execute(code, f"stage chunk {idx}:")
    code = ("async () => { const accounts0 = await cloudflare.request({method:'GET', path:'/accounts'});"
            " const aid0 = accounts0.result[0].id;"
            " const dbs0 = await cloudflare.request({method:'GET', path:`/accounts/${aid0}/d1/database`, query:{per_page:100}});"
            " const db0 = dbs0.result.find(d => d.name === 'qianjie-mengxing');"
            " const res = await cloudflare.request({method:'POST',"
            " path:`/accounts/${aid0}/d1/database/${db0.uuid}/query`,"
            " body:{sql:'SELECT data FROM _deploy_stage ORDER BY idx'}});"
            " const b64 = res.result[0].results.map(r => r.data).join('');"
            " await cloudflare.request({method:'POST',"
            " path:`/accounts/${aid0}/d1/database/${db0.uuid}/query`,"
            " body:{sql:'DROP TABLE IF EXISTS _deploy_stage'}});"
            " const gz = Uint8Array.from(atob(b64), c => c.charCodeAt(0));"
            " const P = JSON.parse(await new Response(new Blob([gz]).stream()"
            ".pipeThrough(new DecompressionStream('gzip'))).text()); " + DEPLOY_JS + " }")
    return cf_execute(code, "deploy with one-run token:")

out = deploy_with_token()
import re
url = re.search(r"https://qianjie-mengxing\.[\w-]+\.workers\.dev", out).group(0)
try:
    for i, (img_id, f) in enumerate(uploads, 1):
        body = json.dumps({"id": img_id,
                           "data": base64.b64encode(f.read_bytes()).decode()}).encode()
        # Secret/binding propagation can lag the deploy by some seconds.
        for attempt in range(20):
            req = urllib.request.Request(
                url + "/api/admin/world-image", data=body, method="POST",
                headers={"content-type": "application/json", "user-agent": UA,
                         "x-upload-token": token})
            try:
                with urllib.request.urlopen(req, timeout=60) as resp:
                    assert resp.status == 200, (f.name, resp.status)
                break
            except urllib.error.HTTPError as e:
                if e.code in (401, 404, 502, 503) and attempt < 19:
                    time.sleep(5)
                    continue
                raise
            except (urllib.error.URLError, ConnectionError):
                if attempt < 19:
                    time.sleep(5)
                    continue
                raise
        if i % 20 == 0 or i == len(uploads):
            print(f"uploaded {i}/{len(uploads)}")
finally:
    cf_execute(cleanup_code, "token cleanup + table count:")
print("done")
