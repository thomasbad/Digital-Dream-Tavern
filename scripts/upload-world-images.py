#!/usr/bin/env python3
"""Upload assets/world-images-v3/*.webp into D1 table world_images.
(Pass a directory name under assets/ as argv[1] to upload another set;
argv[2] is an optional id prefix, e.g. "npc-" for NPC portraits served
at GET /img/npc/:id. argv[3] optionally limits to comma-separated stems.)

Images are stored base64 in a TEXT column; the Worker decodes them on
GET /img/world/:id.

How: deploy the Worker with a one-run IMAGE_UPLOAD_TOKEN secret generated
inside the deploy JS (never staged in D1, never written to disk; the
returned value is redacted from all printed output), POST each image to
/api/admin/world-image via the workers.dev URL, verify stored lengths,
then always delete the token secret and disable workers.dev again, even
on failure. Existing PIN/session secrets are preserved via keep_bindings.
Never touches saves or other secrets.

--check runs preflight only (files, ids, sizes) without deploying.
CF_ACCOUNT_ID pins the Cloudflare account when the login sees several.
"""
import base64
import gzip
import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from cf_common import account_js, check_version_sync, execute_code, run_payload

ROOT = Path(__file__).resolve().parent.parent
ARGS = [a for a in sys.argv[1:] if a != "--check"]
CHECK = "--check" in sys.argv
IMG_DIR = ROOT / "assets" / (ARGS[0] if ARGS else "world-images-v3")
ID_PREFIX = ARGS[1] if len(ARGS) > 1 else ""
UA = ("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) "
      "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1")
# 與 Worker /api/admin/world-image 嘅上限一致：預檢先行，唔好傳一半先失敗
MAX_B64 = 300000


def preflight():
    assert IMG_DIR.is_dir(), f"image dir not found: {IMG_DIR}"
    files = [f for f in sorted(IMG_DIR.glob("*.webp")) if f.stem != "logo-emblem"]
    only = [x.strip() for x in ARGS[2].split(",")] if len(ARGS) > 2 and ARGS[2] else None
    if only:
        files = [f for f in files if f.stem in only]
        assert len(files) == len(only), f"missing stems: {set(only) - {f.stem for f in files}}"
    assert files, "no webp images found; run scripts/gen-world-images.py first"
    # Portal artwork rides the same one-run upload (served at /img/portal/:name).
    extra = [] if only else [(f"portal-{n}", ROOT / "portal" / "assets" / f"{n}.webp")
                             for n in ["hero", "logo-full", "worlds", "bg"]]
    uploads = [(ID_PREFIX + f.stem, f) for f in files] + extra
    for img_id, f in uploads:
        assert f.is_file(), f"missing file for {img_id}: {f}"
        assert (re.fullmatch(r"[sw][0-9]{2}", img_id)
                or re.fullmatch(r"npc-[sw][0-9]{2}", img_id)
                or img_id in ("portal-hero", "portal-logo-full",
                              "portal-worlds", "portal-bg")), \
            f"id not accepted by the upload endpoint: {img_id}"
        b64_len = 4 * ((f.stat().st_size + 2) // 3)
        assert 100 <= b64_len <= MAX_B64, \
            f"{f.name} base64 length {b64_len} outside endpoint limits 100..{MAX_B64}"
        assert f.read_bytes()[:4] == b"RIFF", f"{f.name} is not a WebP (no RIFF header)"
    return uploads


def deploy_js():
    return ("  " + account_js() + "\n" + """
  const dbs = await cloudflare.request({method:'GET',
    path:`/accounts/${aid}/d1/database`, query:{per_page:100}});
  const db = dbs.result.find(d => d.name === 'qianjie-mengxing');
  if (!db) throw new Error('D1 qianjie-mengxing not found');
  for (const stmt of P.schema.split(';').map(s => s.trim()).filter(Boolean)) {
    await cloudflare.request({method:'POST',
      path:`/accounts/${aid}/d1/database/${db.uuid}/query`, body:{sql: stmt}});
  }
  // 一次性 token 喺度生成，唔經 staged payload（唔會落 D1 staging 表）
  const tokenBytes = crypto.getRandomValues(new Uint8Array(32));
  const token = Array.from(tokenBytes, b => b.toString(16).padStart(2, '0')).join('');
  const bindings = [
    {type:'d1', name:'DB', id: db.uuid},
    {type:'ai', name:'AI'},
    {type:'plain_text', name:'MODEL', text:'@cf/zai-org/glm-4.7-flash'},
    {type:'plain_text', name:'DAILY_NEURON_CAP', text:'8000'},
    {type:'secret_text', name:'IMAGE_UPLOAD_TOKEN', text: token},
  ];
  const metadata = { main_module:'index.js', compatibility_date:'2025-12-01',
                     bindings, keep_bindings:['secret_text'] };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], {type:'application/json'}));
  for (const [name, src] of Object.entries(P.modules))
    form.append(name, new Blob([src], {type:'application/javascript+module'}), name);
  await cloudflare.request({method:'PUT',
    path:`/accounts/${aid}/workers/scripts/qianjie-mengxing`, body:form});
  // 上傳要用 workers.dev 入口；完成/失敗後 cleanup 會關返
  await cloudflare.request({method:'POST',
    path:`/accounts/${aid}/workers/scripts/qianjie-mengxing/subdomain`,
    body:{enabled:true, previews_enabled:false}});
  const sub = await cloudflare.request({method:'GET', path:`/accounts/${aid}/workers/subdomain`});
  return { deployed:true, token,
           url:'https://qianjie-mengxing.' + sub.result.subdomain + '.workers.dev' };
""")


def cleanup_code():
    return """
async () => {
  %s
  let deleted = false;
  try {
    await cloudflare.request({method:'DELETE',
      path:`/accounts/${aid}/workers/scripts/qianjie-mengxing/secrets/IMAGE_UPLOAD_TOKEN`});
    deleted = true;
  } catch (e) { deleted = 'error: ' + e.message; }
  let workersDevOff = false;
  try {
    await cloudflare.request({method:'POST',
      path:`/accounts/${aid}/workers/scripts/qianjie-mengxing/subdomain`,
      body:{enabled:false, previews_enabled:false}});
    workersDevOff = true;
  } catch (e) { workersDevOff = 'error: ' + e.message; }
  const settings = await cloudflare.request({method:'GET',
    path:`/accounts/${aid}/workers/scripts/qianjie-mengxing/settings`});
  const names = (settings.result.bindings || []).map(b => b.name);
  const dbs = await cloudflare.request({method:'GET',
    path:`/accounts/${aid}/d1/database`, query:{per_page:100}});
  const db = dbs.result.find(d => d.name === 'qianjie-mengxing');
  const count = await cloudflare.request({method:'POST',
    path:`/accounts/${aid}/d1/database/${db.uuid}/query`,
    body:{sql:'SELECT COUNT(*) AS n, SUM(LENGTH(data)) AS chars FROM world_images'}});
  return { token_deleted: deleted, workers_dev_disabled: workersDevOff,
           bindings: names, table: count.result[0].results[0] };
}
""" % account_js()


def verify_code(uploads):
    ids = json.dumps([i for i, _ in uploads])
    return """
async () => {
  %s
  const dbs = await cloudflare.request({method:'GET',
    path:`/accounts/${aid}/d1/database`, query:{per_page:100}});
  const db = dbs.result.find(d => d.name === 'qianjie-mengxing');
  const res = await cloudflare.request({method:'POST',
    path:`/accounts/${aid}/d1/database/${db.uuid}/query`,
    body:{sql:'SELECT world_id, LENGTH(data) AS n FROM world_images'}});
  const want = new Set(%s);
  return { rows: res.result[0].results.filter(r => want.has(r.world_id)) };
}
""" % (account_js(), ids)


def main():
    uploads = preflight()
    print(f"{len(uploads)} images, {sum(f.stat().st_size for _, f in uploads)//1024}KB total")
    modules = {n: (ROOT / "src" / n).read_text()
               for n in ["index.js", "worlds.js", "static.js", "bible.js"]}
    check_version_sync(ROOT, {"src/static.js verTag": modules["static.js"]})
    if CHECK:
        print("check ok: preflight passed, nothing deployed")
        return
    payload = base64.b64encode(gzip.compress(json.dumps(
        {"modules": modules, "schema": (ROOT / "schema.sql").read_text()},
        ensure_ascii=False).encode(), 9, mtime=0)).decode()
    token = None
    try:
        out = run_payload(payload, deploy_js(), label="deploy with one-run token:")
        m = re.search(r'"token"\s*:\s*"([0-9a-f]{64})"', out)
        u = re.search(r"https://qianjie-mengxing\.[\w-]+\.workers\.dev", out)
        assert m and u, "deploy result missing token/url (see output above)"
        token, url = m.group(1), u.group(0)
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
        # 核對 D1 入面每張圖嘅 base64 長度同本地一致，先算上傳完成
        out = execute_code(verify_code(uploads), "verify stored lengths:",
                           redact=(token,))
        rows = {i: int(n) for i, n in re.findall(
            r'"world_id"\s*:\s*"([^"]+)"\s*,\s*"n"\s*:\s*(\d+)', out)}
        for img_id, f in uploads:
            want = len(base64.b64encode(f.read_bytes()))
            assert rows.get(img_id) == want, \
                f"stored length mismatch for {img_id}: {rows.get(img_id)} != {want}"
        print(f"verified {len(uploads)} stored images")
    finally:
        # 無論成功失敗：刪一次性 token secret + 關 workers.dev
        execute_code(cleanup_code(), "token cleanup + table count:",
                     redact=(token,) if token else ())
    print("done")


if __name__ == "__main__":
    main()
