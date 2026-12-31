#!/usr/bin/env python3
"""Deploy qianjie-mengxing Worker + D1. First deploy generates PIN/secret;
later deploys preserve existing secrets (keep_bindings). Never touches saya.

The gzipped module payload is passed inline when small; when it would exceed
the OS per-argument limit it is staged in chunks through a temporary D1
table (_deploy_stage, dropped after deploy)."""
import base64, gzip, json, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
modules = {n: (ROOT / "src" / n).read_text() for n in ["index.js", "worlds.js", "static.js", "bible.js"]}
schema = (ROOT / "schema.sql").read_text()
payload = base64.b64encode(gzip.compress(json.dumps(
    {"modules": modules, "schema": schema},
    ensure_ascii=False).encode(), 9)).decode()

ENABLE_WORKERS_DEV = "--enable-workers-dev" in sys.argv
DEPLOY_JS = ("const ENABLE_WORKERS_DEV = " + ("true" if ENABLE_WORKERS_DEV else "false") + ";\n") + """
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
  let newPin = null;
  if (firstDeploy) {
    // PIN/secret 只喺部署當刻生成，唔入 staged payload（D1 staging 表唔會存秘密）
    const pinAlphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    newPin = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => pinAlphabet[b % pinAlphabet.length]).join('');
    const secretBytes = crypto.getRandomValues(new Uint8Array(32));
    const newSecret = Array.from(secretBytes, b => b.toString(16).padStart(2, '0')).join('');
    bindings.push({type:'secret_text', name:'GAME_PIN', text: newPin});
    bindings.push({type:'secret_text', name:'SESSION_SECRET', text: newSecret});
  }
  const metadata = { main_module:'index.js', compatibility_date:'2025-12-01', bindings };
  if (!firstDeploy) metadata.keep_bindings = ['secret_text'];
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], {type:'application/json'}));
  for (const [name, src] of Object.entries(P.modules))
    form.append(name, new Blob([src], {type:'application/javascript+module'}), name);
  await cloudflare.request({method:'PUT', path:`/accounts/${aid}/workers/scripts/qianjie-mengxing`, body:form});
  await cloudflare.request({method:'POST', path:`/accounts/${aid}/workers/scripts/qianjie-mengxing/subdomain`, body:{enabled:ENABLE_WORKERS_DEV, previews_enabled:false}});
  return { deployed:true, firstDeploy, db: db.uuid,
           url: 'https://play.dreamtavern.party', workers_dev_enabled: ENABLE_WORKERS_DEV,
           pin: newPin };
"""

def run_execute(code):
    r = subprocess.run(["/opt/hatch/bin/cloudflare", "execute", "--arguments-json",
                        json.dumps({"code": code}, ensure_ascii=False)],
                       capture_output=True, text=True, timeout=900)
    print(r.stdout[-2000:])
    if r.returncode != 0:
        print(r.stderr[-1000:], file=sys.stderr)
        sys.exit(r.returncode)
    return r.stdout

if len(payload) <= 100000:
    code = """
async () => {
  const gz = Uint8Array.from(atob(%s), c => c.charCodeAt(0));
  const P = JSON.parse(await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
%s
}
""" % (json.dumps(payload), DEPLOY_JS)
    run_execute(code)
else:
    chunks = [payload[i:i + 60000] for i in range(0, len(payload), 60000)]
    print(f"payload {len(payload)} chars, staging in {len(chunks)} chunks")
    for idx, chunk in enumerate(chunks):
        setup = ""
        if idx == 0:
            setup = """
  await q('DROP TABLE IF EXISTS _deploy_stage');
  await q('CREATE TABLE _deploy_stage (idx INTEGER PRIMARY KEY, data TEXT)');
"""
        code = """
async () => {
  const accounts = await cloudflare.request({method:'GET', path:'/accounts'});
  const aid = accounts.result[0].id;
  const dbs = await cloudflare.request({method:'GET', path:`/accounts/${aid}/d1/database`, query:{per_page:100}});
  const db = dbs.result.find(d => d.name === 'qianjie-mengxing');
  const q = (sql, params) => cloudflare.request({method:'POST',
    path:`/accounts/${aid}/d1/database/${db.uuid}/query`, body:{sql, params: params || []}});
%s
  await q('INSERT INTO _deploy_stage (idx, data) VALUES (?, ?)', [%d, %s]);
  return { staged: %d };
}
""" % (setup, idx, json.dumps(chunk), idx)
        run_execute(code)
    code = """
async () => {
  const accounts0 = await cloudflare.request({method:'GET', path:'/accounts'});
  const aid0 = accounts0.result[0].id;
  const dbs0 = await cloudflare.request({method:'GET', path:`/accounts/${aid0}/d1/database`, query:{per_page:100}});
  const db0 = dbs0.result.find(d => d.name === 'qianjie-mengxing');
  const res = await cloudflare.request({method:'POST',
    path:`/accounts/${aid0}/d1/database/${db0.uuid}/query`,
    body:{sql:'SELECT data FROM _deploy_stage ORDER BY idx'}});
  const b64 = res.result[0].results.map(r => r.data).join('');
  await cloudflare.request({method:'POST',
    path:`/accounts/${aid0}/d1/database/${db0.uuid}/query`,
    body:{sql:'DROP TABLE IF EXISTS _deploy_stage'}});
  const gz = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  const P = JSON.parse(await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
%s
}
""" % DEPLOY_JS
    run_execute(code)
