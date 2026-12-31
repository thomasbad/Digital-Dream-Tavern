#!/usr/bin/env python3
"""Deploy dreamtavern-portal Worker (static landing page, HTML only).

Portal artwork is served from the game Worker's D1 at /img/portal/:name
(uploaded by scripts/upload-world-images.py in the same batch as the NPC
portraits), so this deploy is a single Cloudflare execute call.
Never touches the game worker, its D1, PIN or secrets.
"""
import base64, gzip, hashlib, json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
html = (ROOT / "index.html").read_text()
# CSP: extract inline CSS/JS to same-origin assets (no unsafe-inline)
_m = re.search(r"<style>(.*?)</style>", html, re.S)
assert _m, "portal style not found"
PORTAL_CSS = _m.group(1)
html = html[:_m.start()] + '<link rel="stylesheet" href="/assets/portal.css">' + html[_m.end():]
_m = re.search(r"<script>(.*?)</script>", html, re.S)
assert _m, "portal script not found"
PORTAL_JS = _m.group(1)
html = html[:_m.start()] + '<script src="/assets/portal.js" defer></script>' + html[_m.end():]
assert 'style="' not in html and 'onclick=' not in html, "inline style/handler remains in portal"

PRIVACY = """<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>私隱政策｜電子幻夢館</title>
<style>body{background:#0b0e14;color:#e8e2d4;font-family:sans-serif;line-height:1.9;padding:36px 22px;max-width:720px;margin:auto}a{color:#f5c542}h1{font-size:26px}h2{font-size:18px;margin-top:28px}</style></head><body>
<h1>私隱政策</h1>
<p>《電子幻夢館》是一款文字角色扮演遊戲。本頁說明遊戲收集與使用資料的方式。</p>
<h2>收集的資料</h2>
<p>使用 Cloudflare 登入時，遊戲只會在你授權的範圍內取得存取權，用於在你自己的 Cloudflare 帳戶運行故事生成，以及把存檔存入你自己的帳戶。登入狀態只存放在你自己的瀏覽器：授權權杖以加密形式保存在瀏覽器 localStorage，館主伺服器不儲存登入狀態、不記錄權杖；登入在 30 日後絕對到期，登出時會向 Cloudflare 撤銷授權權杖並清除本地狀態。換裝置或清除瀏覽器資料後需重新登入。為防雙擊或網絡重試重複消耗額度，每回合附帶冪等鍵：Cloudflare 登入模式的冪等記錄存放在你自己的帳戶；自定 API 模式的回合回應會加密暫存於館主伺服器，24 小時後過期。</p>
<p>使用自定 API 時，你貼上的 API Token 只存放在這部裝置的瀏覽器，經加密連線即時使用，不會儲存在伺服器；存檔只存放在這部裝置。</p>
<p>館主入口的存檔存放在館主的伺服器，只供館主本人遊玩。</p>
<h2>存檔位置</h2>
<p>Cloudflare 登入玩家的存檔存放在玩家自己帳戶內的專用資料庫；自定 API 玩家的存檔只存放在其裝置瀏覽器，清除瀏覽器資料前請先匯出備份。</p>
<h2>第三方連結</h2>
<p>遊戲內的 Ko-fi 打賞按鈕會連往 ko-fi.com，該網站的資料處理受其私隱政策約束，遊戲不會向 Ko-fi 傳送你的存檔或授權權杖。</p>
<h2>聯絡</h2>
<p>如對私隱有疑問，請經遊戲入口網站公布的聯絡方式聯絡館主。</p>
<p><a href="/">返回電子幻夢館</a></p></body></html>"""
TERMS = """<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>使用條款｜電子幻夢館</title>
<style>body{background:#0b0e14;color:#e8e2d4;font-family:sans-serif;line-height:1.9;padding:36px 22px;max-width:720px;margin:auto}a{color:#f5c542}h1{font-size:26px}h2{font-size:18px;margin-top:28px}</style></head><body>
<h1>使用條款</h1>
<p>使用《電子幻夢館》即表示你同意以下條款。</p>
<h2>服務內容</h2>
<p>本遊戲為免費文字角色扮演遊戲，故事由人工智能即時生成，內容可能不準確或出乎意料，不構成任何專業意見。服務可能隨時調整、暫停或終止，恕不另行通知。</p>
<h2>你的帳戶與額度</h2>
<p>使用 Cloudflare 登入或自定 API 遊玩時，故事生成會消耗你自己 Cloudflare 帳戶的額度；免費額度用完後，生成會暫停至額度重置。你須自行保管帳戶與 API Token，切勿與他人分享。</p>
<h2>存檔</h2>
<p>Cloudflare 登入玩家的存檔存放在其自己帳戶；自定 API 玩家的存檔只存放在其裝置。請自行匯出備份重要存檔，館主不保證存檔永不遺失。</p>
<h2>打賞</h2>
<p>Ko-fi 打賞屬自願支持，不購買任何遊戲內物品、額度或特權。</p>
<h2>聯絡</h2>
<p>如有疑問，請經遊戲入口網站公布的聯絡方式聯絡館主。</p>
<p><a href="/">返回電子幻夢館</a></p></body></html>"""
_lm = re.search(r"<style>(.*?)</style>", PRIVACY, re.S)
assert _lm, "legal style not found"
LEGAL_CSS = _lm.group(1)
PRIVACY = PRIVACY[:_lm.start()] + '<link rel="stylesheet" href="/assets/legal.css">' + PRIVACY[_lm.end():]
_lm = re.search(r"<style>(.*?)</style>", TERMS, re.S)
assert _lm, "terms style not found"
TERMS = TERMS[:_lm.start()] + '<link rel="stylesheet" href="/assets/legal.css">' + TERMS[_lm.end():]
ASSET_BODIES = {
    '/assets/portal.css': (PORTAL_CSS, 'text/css; charset=utf-8'),
    '/assets/portal.js': (PORTAL_JS, 'text/javascript; charset=utf-8'),
    '/assets/legal.css': (LEGAL_CSS, 'text/css; charset=utf-8')}
ASSET_VER = {path: hashlib.sha256(body.encode()).hexdigest()[:16]
             for path, (body, _c) in ASSET_BODIES.items()}
# 資產 URL 帶內容 hash 版本，Worker 對啱版本回 immutable 長快取；改版自動換 URL
for _path, _ver in ASSET_VER.items():
    html = html.replace('"' + _path + '"', '"' + _path + '?v=' + _ver + '"')
    PRIVACY = PRIVACY.replace('"' + _path + '"', '"' + _path + '?v=' + _ver + '"')
    TERMS = TERMS.replace('"' + _path + '"', '"' + _path + '?v=' + _ver + '"')
PAGES = {}
for _path, _body in {'/': html, '/index.html': html,
                     '/privacy': PRIVACY, '/terms': TERMS}.items():
    _etag = '"' + hashlib.sha256((_body + ''.join(ASSET_VER.values())).encode()).hexdigest()[:16] + '"'
    PAGES[_path] = [_body, _etag]
worker = """
const PAGES = %s;
const ASSETS = %s;
export default {
  async fetch(req) {
    const url = new URL(req.url);
    const sec = {
      'content-security-policy': "default-src 'self'; script-src 'self'; script-src-attr 'none'; style-src 'self'; style-src-attr 'none'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; worker-src 'none'; manifest-src 'none'",
      'x-content-type-options': 'nosniff', 'x-frame-options': 'DENY',
      'strict-transport-security': 'max-age=31536000; includeSubDomains',
      'referrer-policy': 'same-origin',
      'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
      'cross-origin-opener-policy': 'same-origin',
      'cross-origin-resource-policy': 'same-origin' };
    if (req.method !== 'GET' && req.method !== 'HEAD')
      return new Response('Not found', { status: 404, headers: sec });
    // 立繪/入口圖同源代理：唔靠跨子域載入（CSP/CORP/追蹤防護都唔會擋），
    // 只代理白名單公開圖，轉發 ETag 條件請求俾上游回 304
    if (/^\\/img\\/(npc\\/[a-z][0-9]{2}|portal\\/(hero|logo-full|worlds|bg))$/.test(url.pathname)) {
      const up = await fetch('https://play.dreamtavern.party' + url.pathname,
        { method: req.method,
          headers: req.headers.get('if-none-match')
            ? { 'if-none-match': req.headers.get('if-none-match') } : {} });
      const h = { ...sec };
      if (up.headers.get('etag')) h.etag = up.headers.get('etag');
      if (up.status === 200) {
        h['content-type'] = 'image/webp';
        h['cache-control'] = 'public, max-age=604800, immutable';
      } else if (up.status === 304) {
        h['cache-control'] = 'public, max-age=604800, immutable';
      }
      return new Response(req.method === 'HEAD' || up.status === 304 ? null : up.body,
        { status: up.status, headers: h });
    }
    const asset = Object.hasOwn(ASSETS, url.pathname) ? ASSETS[url.pathname] : null;
    if (asset) {
      const cacheControl = url.searchParams.get('v') === asset[2].slice(1, 17)
        ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate';
      if (req.headers.get('if-none-match') === asset[2])
        return new Response(null, { status: 304, headers: { ...sec, etag: asset[2],
          'cache-control': cacheControl } });
      return new Response(req.method === 'HEAD' ? null : asset[0],
        { headers: { ...sec, 'content-type': asset[1], etag: asset[2],
          'cache-control': cacheControl } });
    }
    const page = Object.hasOwn(PAGES, url.pathname) ? PAGES[url.pathname] : null;
    if (page) {
      if (req.headers.get('if-none-match') === page[1])
        return new Response(null, { status: 304, headers: { ...sec, etag: page[1],
          'cache-control': 'public, max-age=300, must-revalidate' } });
      return new Response(req.method === 'HEAD' ? null : page[0],
        { headers: { ...sec, etag: page[1],
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'public, max-age=300, must-revalidate' } });
    }
    return new Response('Not found', { status: 404, headers: sec });
  }
};
""" % (json.dumps(PAGES, ensure_ascii=False),
       json.dumps({path: [body, ctype, '"' + ASSET_VER[path] + '"']
                   for path, (body, ctype) in ASSET_BODIES.items()},
                  ensure_ascii=False))

payload = base64.b64encode(gzip.compress(worker.encode(), 9)).decode()
print(f"worker {len(worker)} chars, gzip payload {len(payload)}")
assert len(payload) < 100000, "payload too large for single execute"

ENABLE_WORKERS_DEV = "--enable-workers-dev" in sys.argv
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
  await cloudflare.request({method:'POST', path:`/accounts/${aid}/workers/scripts/dreamtavern-portal/subdomain`, body:{enabled:%s, previews_enabled:false}});
  return { deployed:true, url:'https://dreamtavern.party', workers_dev_enabled:%s };
}
""" % (json.dumps(payload), "true" if ENABLE_WORKERS_DEV else "false",
       "true" if ENABLE_WORKERS_DEV else "false")

r = subprocess.run(["/opt/hatch/bin/cloudflare", "execute", "--arguments-json",
                    json.dumps({"code": code}, ensure_ascii=False)],
                   capture_output=True, text=True, timeout=900)
print(r.stdout[-1200:])
if r.returncode != 0 or '"isError":true' in r.stdout:
    raise SystemExit(r.stderr[-1200:] or "portal deploy failed")
