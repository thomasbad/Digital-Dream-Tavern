#!/usr/bin/env python3
"""Deploy dreamtavern-portal Worker (static landing page, HTML only).

Portal artwork is served from the game Worker's D1 at /img/portal/:name
(uploaded by scripts/upload-world-images.py in the same batch as the NPC
portraits), so this deploy is a single Cloudflare execute call.
Never touches the game worker, its D1, PIN or secrets.
"""
import base64, gzip, json, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent
html = (ROOT / "index.html").read_text()

worker = """
const HTML = %s;
export default {
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === '/' || url.pathname === '/index.html')
      return new Response(HTML, { headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=300' } });
    return new Response('Not found', { status: 404 });
  }
};
""" % json.dumps(html, ensure_ascii=False)

payload = base64.b64encode(gzip.compress(worker.encode(), 9)).decode()
print(f"worker {len(worker)} chars, gzip payload {len(payload)}")
assert len(payload) < 100000, "payload too large for single execute"

code = """
async () => {
  const gz = Uint8Array.from(atob(%s), c => c.charCodeAt(0));
  const src = await new Response(new Blob([gz]).stream()
    .pipeThrough(new DecompressionStream('gzip'))).text();
  const accounts = await cloudflare.request({method:'GET', path:'/accounts'});
  const aid = accounts.result[0].id;
  const metadata = { main_module:'worker.js', compatibility_date:'2025-12-01', bindings:[] };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], {type:'application/json'}));
  form.append('worker.js', new Blob([src], {type:'application/javascript+module'}), 'worker.js');
  await cloudflare.request({method:'PUT', path:`/accounts/${aid}/workers/scripts/dreamtavern-portal`, body:form});
  await cloudflare.request({method:'POST', path:`/accounts/${aid}/workers/scripts/dreamtavern-portal/subdomain`, body:{enabled:true, previews_enabled:false}});
  const sub = await cloudflare.request({method:'GET', path:`/accounts/${aid}/workers/subdomain`});
  return { deployed:true, url:'https://dreamtavern-portal.' + sub.result.subdomain + '.workers.dev' };
}
""" % json.dumps(payload)

r = subprocess.run(["/opt/hatch/bin/cloudflare", "execute", "--arguments-json",
                    json.dumps({"code": code}, ensure_ascii=False)],
                   capture_output=True, text=True, timeout=900)
print(r.stdout[-1200:])
if r.returncode != 0 or '"isError":true' in r.stdout:
    raise SystemExit(r.stderr[-1200:] or "portal deploy failed")
