#!/usr/bin/env python3
"""Deploy qianjie-mengxing Worker + D1. First deploy generates PIN/secret;
later deploys preserve existing secrets (keep_bindings). Never touches saya."""
import base64, gzip, json, secrets, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
modules = {n: (ROOT / "src" / n).read_text() for n in ["index.js", "worlds.js", "static.js", "bible.js"]}
schema = (ROOT / "schema.sql").read_text()
pin = "".join(secrets.choice("0123456789") for _ in range(6))
session_secret = secrets.token_hex(32)
payload = base64.b64encode(gzip.compress(json.dumps(
    {"modules": modules, "schema": schema, "pin": pin, "secret": session_secret},
    ensure_ascii=False).encode(), 9)).decode()
code = """
async () => {
  const gz = Uint8Array.from(atob(%s), c => c.charCodeAt(0));
  const P = JSON.parse(await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
  const accounts = await cloudflare.request({method:'GET', path:'/accounts'});
  const aid = accounts.result[0].id;
  let dbs = await cloudflare.request({method:'GET', path:`/accounts/${aid}/d1/database`, query:{per_page:100}});
  let db = dbs.result.find(d => d.name === 'qianjie-mengxing');
  if (!db) {
    const created = await cloudflare.request({method:'POST', path:`/accounts/${aid}/d1/database`, body:{name:'qianjie-mengxing'}});
    db = created.result;
  }
  for (const stmt of P.schema.split(';').map(s => s.trim()).filter(Boolean)) {
    await cloudflare.request({method:'POST', path:`/accounts/${aid}/d1/database/${db.uuid}/query`, body:{sql: stmt}});
  }
  let existing = null;
  try { existing = await cloudflare.request({method:'GET', path:`/accounts/${aid}/workers/scripts/qianjie-mengxing/settings`}); } catch(e) {}
  const hasPin = !!(existing && existing.result && (existing.result.bindings||[]).some(b => b.name === 'GAME_PIN'));
  const firstDeploy = !hasPin;
  const bindings = [
    {type:'d1', name:'DB', id: db.uuid},
    {type:'ai', name:'AI'},
    {type:'plain_text', name:'MODEL', text:'@cf/zai-org/glm-4.7-flash'},
    {type:'plain_text', name:'DAILY_NEURON_CAP', text:'8000'},
  ];
  if (firstDeploy) {
    bindings.push({type:'secret_text', name:'GAME_PIN', text: P.pin});
    bindings.push({type:'secret_text', name:'SESSION_SECRET', text: P.secret});
  }
  const metadata = { main_module:'index.js', compatibility_date:'2025-12-01', bindings };
  if (!firstDeploy) metadata.keep_bindings = ['secret_text'];
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], {type:'application/json'}));
  for (const [name, src] of Object.entries(P.modules))
    form.append(name, new Blob([src], {type:'application/javascript+module'}), name);
  await cloudflare.request({method:'PUT', path:`/accounts/${aid}/workers/scripts/qianjie-mengxing`, body:form});
  await cloudflare.request({method:'POST', path:`/accounts/${aid}/workers/scripts/qianjie-mengxing/subdomain`, body:{enabled:true, previews_enabled:false}});
  const sub = await cloudflare.request({method:'GET', path:`/accounts/${aid}/workers/subdomain`});
  return { deployed:true, firstDeploy, db: db.uuid,
           url: 'https://qianjie-mengxing.' + sub.result.subdomain + '.workers.dev',
           pin: firstDeploy ? P.pin : null };
}
""" % json.dumps(payload)
r = subprocess.run(["/opt/hatch/bin/cloudflare", "execute", "--arguments-json",
                    json.dumps({"code": code}, ensure_ascii=False)],
                   capture_output=True, text=True, timeout=900)
print(r.stdout[-2000:])
if r.returncode != 0:
    print(r.stderr[-1000:], file=sys.stderr)
sys.exit(r.returncode)
