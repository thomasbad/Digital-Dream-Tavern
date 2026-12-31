#!/usr/bin/env python3
"""Deploy dreamtavern-portal Worker (static landing page).

Embeds index.html + webp images into one module. Payload is staged in
chunks through a temporary KV namespace because it exceeds the OS
per-argument limit; the namespace is deleted after deploy.
Never touches the game worker, its D1, PIN or secrets.
"""
import base64, json, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent
html = (ROOT / "index.html").read_text()
imgs = {n: base64.b64encode((ROOT / "assets" / f"{n}.webp").read_bytes()).decode()
        for n in ["hero", "logo", "worlds"]}

worker = """
const HTML = %s;
const IMG = %s;
export default {
  async fetch(req) {
    const url = new URL(req.url);
    const m = url.pathname.match(/^\\/img\\/(hero|logo|worlds)\\.webp$/);
    if (m) {
      const bin = Uint8Array.from(atob(IMG[m[1]]), c => c.charCodeAt(0));
      return new Response(bin, { headers: {
        'content-type': 'image/webp',
        'cache-control': 'public, max-age=604800, immutable' } });
    }
    if (url.pathname === '/' || url.pathname === '/index.html')
      return new Response(HTML, { headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=300' } });
    return new Response('Not found', { status: 404 });
  }
};
""" % (json.dumps(html, ensure_ascii=False), json.dumps(imgs))

payload = base64.b64encode(worker.encode()).decode()
chunks = [payload[i:i + 60000] for i in range(0, len(payload), 60000)]
print(f"worker {len(worker)} chars, payload {len(payload)}, {len(chunks)} chunks")


def run(code):
    r = subprocess.run(["/opt/hatch/bin/cloudflare", "execute", "--arguments-json",
                        json.dumps({"code": code}, ensure_ascii=False)],
                       capture_output=True, text=True, timeout=900)
    print(r.stdout[-1200:])
    if r.returncode != 0:
        raise SystemExit(r.stderr[-1200:])


# create temp KV namespace
run("""
async () => {
  const accounts = await cloudflare.request({method:'GET', path:'/accounts'});
  const aid = accounts.result[0].id;
  const list = await cloudflare.request({method:'GET', path:`/accounts/${aid}/storage/kv/namespaces`, query:{per_page:100}});
  let ns = list.result.find(n => n.title === 'dreamtavern-portal-stage');
  if (!ns) {
    const created = await cloudflare.request({method:'POST', path:`/accounts/${aid}/storage/kv/namespaces`, body:{title:'dreamtavern-portal-stage'}});
    ns = created.result;
  }
  return { ns: ns.id };
}
""")

for idx, chunk in enumerate(chunks):
    run("""
async () => {
  const accounts = await cloudflare.request({method:'GET', path:'/accounts'});
  const aid = accounts.result[0].id;
  const list = await cloudflare.request({method:'GET', path:`/accounts/${aid}/storage/kv/namespaces`, query:{per_page:100}});
  const ns = list.result.find(n => n.title === 'dreamtavern-portal-stage');
  await cloudflare.request({method:'PUT',
    path:`/accounts/${aid}/storage/kv/namespaces/${ns.id}/values/chunk%d`,
    body: %s, contentType:'text/plain'});
  return { staged: %d };
}
""" % (idx, json.dumps(chunk), idx))

run("""
async () => {
  const accounts = await cloudflare.request({method:'GET', path:'/accounts'});
  const aid = accounts.result[0].id;
  const list = await cloudflare.request({method:'GET', path:`/accounts/${aid}/storage/kv/namespaces`, query:{per_page:100}});
  const ns = list.result.find(n => n.title === 'dreamtavern-portal-stage');
  let b64 = '';
  for (let i = 0; i < %d; i++) {
    const v = await cloudflare.request({method:'GET',
      path:`/accounts/${aid}/storage/kv/namespaces/${ns.id}/values/chunk${i}`});
    b64 += (typeof v === 'string' ? v : v.result);
  }
  const src = new TextDecoder().decode(Uint8Array.from(atob(b64), c => c.charCodeAt(0)));
  const metadata = { main_module:'worker.js', compatibility_date:'2025-12-01', bindings:[] };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], {type:'application/json'}));
  form.append('worker.js', new Blob([src], {type:'application/javascript+module'}), 'worker.js');
  await cloudflare.request({method:'PUT', path:`/accounts/${aid}/workers/scripts/dreamtavern-portal`, body:form});
  await cloudflare.request({method:'POST', path:`/accounts/${aid}/workers/scripts/dreamtavern-portal/subdomain`, body:{enabled:true, previews_enabled:false}});
  const sub = await cloudflare.request({method:'GET', path:`/accounts/${aid}/workers/subdomain`});
  await cloudflare.request({method:'DELETE', path:`/accounts/${aid}/storage/kv/namespaces/${ns.id}`});
  return { deployed:true, url:'https://dreamtavern-portal.' + sub.result.subdomain + '.workers.dev' };
}
""" % len(chunks))
