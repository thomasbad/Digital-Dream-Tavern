#!/usr/bin/env python3
"""Shared Cloudflare execute/deploy helpers for the game, portal and
image-upload scripts. One implementation of: isError checking (a failed
execute must never look like success), single-account guard (never deploy
to accounts[0] when the login can see several accounts), and chunked
staging through a temporary D1 table for oversized payloads.

Staged payloads must never contain secrets: callers generate any one-run
token inside the deploy JS and return it, instead of staging it in D1.
"""
import json
import os
import re
import subprocess
import sys


def execute_code(code, label="cloudflare execute", redact=()):
    """Run one cloudflare execute call; raise SystemExit on any failure,
    including an isError payload with a zero exit code. Returns stdout.
    Values in `redact` are masked before anything is printed."""
    r = subprocess.run(
        ["/opt/hatch/bin/cloudflare", "execute", "--arguments-json",
         json.dumps({"code": code}, ensure_ascii=False)],
        capture_output=True, text=True, timeout=900)
    out = r.stdout or ""
    shown = out
    # 一次性 token 唔可以入 terminal/log：就算 caller 未知個值都先遮蔽
    shown = re.sub(r'("token"\s*:\s*")[^"]+"', r'\1***"', shown)
    for secret in redact:
        if secret:
            shown = shown.replace(secret, "***")
    print(label, shown[-1200:])
    if r.returncode != 0 or '"isError":true' in out or '"isError": true' in out:
        err = re.sub(r'("token"\s*:\s*")[^"]+"', r'\1***"', r.stderr or "")
        for secret in redact:
            if secret:
                err = err.replace(secret, "***")
        print(err[-1000:], file=sys.stderr)
        raise SystemExit(f"{label} failed")
    return out


def account_js(var="aid"):
    """JS snippet resolving the target account id into `var`.
    CF_ACCOUNT_ID env pins the account; otherwise the login must see
    exactly one account, so a multi-account login fails loudly instead
    of deploying to whichever account happens to be first."""
    pinned = os.environ.get("CF_ACCOUNT_ID", "").strip()
    if pinned:
        assert re.fullmatch(r"[0-9a-f]{32}", pinned), "CF_ACCOUNT_ID must be 32 hex chars"
        return f"const {var} = {json.dumps(pinned)};"
    # 變量名跟 var 走：staging 段同 deploy 段拼埋同一 scope 唔可以重複宣告
    acc = f"accounts_{var}"
    return (
        f"const {acc} = await cloudflare.request({{method:'GET', path:'/accounts'}});\n"
        f"  if (!{acc}.result || {acc}.result.length !== 1)\n"
        "    throw new Error('expected exactly one Cloudflare account, got ' +\n"
        f"      ({acc}.result || []).length + '; set CF_ACCOUNT_ID to pin one');\n"
        f"  const {var} = {acc}.result[0].id;")


def run_payload(payload, deploy_js, label="deploy", chunk=60000, redact=()):
    """Run deploy_js with `P` bound to the decoded JSON payload.
    Small payloads inline; large ones stage through _deploy_stage in the
    game D1 (dropped before deploy_js runs). deploy_js may reference
    `aid`/`db` only if it resolves them itself."""
    if len(payload) <= 100000:
        code = (
            "async () => {\n"
            f"  const gz = Uint8Array.from(atob({json.dumps(payload)}), c => c.charCodeAt(0));\n"
            "  const P = JSON.parse(await new Response(new Blob([gz]).stream()"
            ".pipeThrough(new DecompressionStream('gzip'))).text());\n"
            f"{deploy_js}\n}}")
        return execute_code(code, label, redact=redact)
    chunks = [payload[i:i + chunk] for i in range(0, len(payload), chunk)]
    print(f"payload {len(payload)} chars, staging in {len(chunks)} chunks")
    for idx, part in enumerate(chunks):
        setup = ""
        if idx == 0:
            setup = ("await q('DROP TABLE IF EXISTS _deploy_stage');\n"
                     "  await q('CREATE TABLE _deploy_stage (idx INTEGER PRIMARY KEY, data TEXT)');")
        code = f"""
async () => {{
  {account_js()}
  const dbs = await cloudflare.request({{method:'GET', path:`/accounts/${{aid}}/d1/database`, query:{{per_page:100}}}});
  const db = dbs.result.find(d => d.name === 'qianjie-mengxing');
  if (!db) throw new Error('D1 qianjie-mengxing not found');
  const q = (sql, params) => cloudflare.request({{method:'POST',
    path:`/accounts/${{aid}}/d1/database/${{db.uuid}}/query`, body:{{sql, params: params || []}}}});
  {setup}
  await q('INSERT INTO _deploy_stage (idx, data) VALUES (?, ?)', [{idx}, {json.dumps(part)}]);
  return {{ staged: {idx} }};
}}
"""
        execute_code(code, f"stage chunk {idx}:", redact=redact)
    code = f"""
async () => {{
  {account_js('aid0')}
  const dbs0 = await cloudflare.request({{method:'GET', path:`/accounts/${{aid0}}/d1/database`, query:{{per_page:100}}}});
  const db0 = dbs0.result.find(d => d.name === 'qianjie-mengxing');
  if (!db0) throw new Error('D1 qianjie-mengxing not found');
  const res = await cloudflare.request({{method:'POST',
    path:`/accounts/${{aid0}}/d1/database/${{db0.uuid}}/query`,
    body:{{sql:'SELECT data FROM _deploy_stage ORDER BY idx'}}}});
  const b64 = res.result[0].results.map(r => r.data).join('');
  await cloudflare.request({{method:'POST',
    path:`/accounts/${{aid0}}/d1/database/${{db0.uuid}}/query`,
    body:{{sql:'DROP TABLE IF EXISTS _deploy_stage'}}}});
  const gz = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  const P = JSON.parse(await new Response(new Blob([gz]).stream()
    .pipeThrough(new DecompressionStream('gzip'))).text());
{deploy_js}
}}
"""
    return execute_code(code, label, redact=redact)


def app_version(root):
    """Single version source: APP_VERSION in src/static.js."""
    m = re.search(r"APP_VERSION = '(\d+\.\d+\.\d+)'",
                  (root / "src" / "static.js").read_text())
    assert m, "APP_VERSION not found in src/static.js"
    return m.group(1)


def check_version_sync(root, places):
    """places: {label: text} each of which must carry v{APP_VERSION};
    README is always checked too. Prevents portal/README lagging a release."""
    ver = app_version(root)
    places = {"README.md": (root / "README.md").read_text(), **places}
    for label, text in places.items():
        assert f"v{ver}" in text, f"{label} does not carry v{ver} (APP_VERSION)"
    return ver
