#!/usr/bin/env python3
"""Deploy qianjie-mengxing Worker + D1. First deploy generates PIN/secret;
later deploys preserve existing secrets (keep_bindings). Never touches saya.

The gzipped module payload is passed inline when small; when it would exceed
the OS per-argument limit it is staged in chunks through a temporary D1
table (_deploy_stage, dropped after deploy). Secrets are generated inside
the deploy JS on first deploy only, never staged in D1.

--check validates versions/payload locally and exits without deploying.
CF_ACCOUNT_ID pins the Cloudflare account when the login sees several.
"""
import base64
import gzip
import hashlib
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from cf_common import account_js, check_version_sync, run_payload

ROOT = Path(__file__).resolve().parent.parent
ENABLE_WORKERS_DEV = "--enable-workers-dev" in sys.argv


def build_payload():
    modules = {n: (ROOT / "src" / n).read_text()
               for n in ["index.js", "worlds.js", "static.js", "bible.js"]}
    schema = (ROOT / "schema.sql").read_text()
    # schema 以分號切句部署：字串字面量入面唔可以有分號，否則切錯句
    for lit in re.findall(r"'([^']*)'", schema):
        assert ";" not in lit, f"schema string literal contains ';': {lit}"
    check_version_sync(ROOT, {"src/static.js verTag": modules["static.js"]})
    payload = base64.b64encode(gzip.compress(json.dumps(
        {"modules": modules, "schema": schema},
        ensure_ascii=False).encode(), 9, mtime=0)).decode()
    return modules, payload


def main():
    modules, payload = build_payload()
    digest = hashlib.sha256(payload.encode()).hexdigest()[:16]
    if "--check" in sys.argv:
        print(f"check ok: payload {len(payload)} chars sha256:{digest} "
              f"modules { {n: len(s) for n, s in modules.items()} } "
              f"workers_dev={'on' if ENABLE_WORKERS_DEV else 'off'}")
        return
    deploy_js = (
        "const ENABLE_WORKERS_DEV = " + ("true" if ENABLE_WORKERS_DEV else "false") + ";\n"
        + "  " + account_js() + "\n" + """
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
    {type:'plain_text', name:'MODEL', text:'@cf/google/gemma-4-26b-a4b-it'},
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
  const metadata = { main_module:'index.js', compatibility_date:'2025-12-01', bindings,
    observability:{ enabled:true, redact_query_string:true,
      logs:{ enabled:true, head_sampling_rate:1, invocation_logs:true } } };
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
""")
    run_payload(payload, deploy_js, label="deploy game:")


if __name__ == "__main__":
    main()
