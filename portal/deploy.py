#!/usr/bin/env python3
"""Deploy dreamtavern-portal Worker (static landing page, HTML only).

Portal artwork is served from the game Worker's D1 at /img/portal/:name
(uploaded by scripts/upload-world-images.py in the same batch as the NPC
portraits), so this deploy is a single Cloudflare execute call.
Never touches the game worker, its D1, PIN or secrets.

--check builds and validates locally without deploying; --print-worker
prints the generated Worker source (used by the mock tests).
CF_ACCOUNT_ID pins the Cloudflare account when the login sees several.
"""
import base64, gzip, hashlib, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
from cf_common import account_js, check_version_sync, execute_code, readme_version

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parent
VERSION = readme_version(REPO)

PRIVACY = """<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/img/portal/logo-full"><title>私隱政策｜電子幻夢館</title>
<style>body{background:#0b0e14;color:#e8e2d4;font-family:sans-serif;line-height:1.9;padding:36px 22px;max-width:720px;margin:auto}a{color:#f5c542}a:focus-visible{outline:2px solid #f5c542;outline-offset:2px}h1{font-size:26px}h2{font-size:18px;margin-top:28px}</style></head><body>
<h1>私隱政策</h1>
<p>本政策說明《電子幻夢館》（下稱「本遊戲」）處理個人資料的方式。最後更新：2026 年 12 月 31 日；版本 v__VERSION__。</p>
<h2>一、資料控制者</h2>
<p>本遊戲的資料控制者為「電子幻夢館館主」（下稱「館主」）。本遊戲屬非商業個人項目，不設公司註冊地址；聯絡方式見本政策第十一節。</p>
<h2>二、處理目的與法律依據</h2>
<p>館主僅為以下目的處理資料：(甲) 提供及運行遊戲，包括故事生成、存檔與讀檔，法律依據為履行與玩家之間的服務約定；(乙) 維護服務安全與穩定，例如防止濫用、重複請求與未授權存取，法律依據為館主的正當利益；(丙) 在玩家主動授權時，於玩家自己的 Cloudflare 帳戶內運行生成並儲存存檔，法律依據為玩家的同意，玩家可隨時撤銷。</p>
<h2>三、資料類別</h2>
<p>視乎遊玩方式，本遊戲可能涉及以下資料：(甲) Cloudflare 登入模式下，經玩家授權取得的存取權杖及帳戶識別資料，僅用於在玩家自己的帳戶運行生成、存檔，以及讀取玩家帳戶的 Workers AI 今日用量作額度顯示（帳戶分析唯讀權限）；(乙) 玩家自定 API 模式下，玩家自行貼上的 API Token；(丙) 遊戲存檔內容，包括角色名字、故事進度、行動輸入與生成內容；(丁) 為防止雙擊或網絡重試重複消耗額度而產生的冪等記錄；(戊) 服務運行所需的技術資料，例如 IP 位址與瀏覽器資訊，由 Cloudflare 的基礎設施按其政策處理。</p>
<p>本遊戲不要求玩家提供真實姓名、住址、電話或付款資料，亦不應在遊戲輸入中填寫此類資料。</p>
<h2>四、資料存放位置</h2>
<p>Cloudflare 登入模式的存檔存放於玩家自己 Cloudflare 帳戶內的專用資料庫；登入狀態只存放在玩家瀏覽器，授權權杖以加密形式保存在瀏覽器 localStorage，館主伺服器不儲存登入狀態、不記錄權杖。登入在 30 日後絕對到期；登出時會向 Cloudflare 撤銷授權權杖並清除本地狀態。該模式的冪等記錄存放於玩家自己的帳戶。</p>
<p>自定 API 模式下，API Token 只存放在玩家裝置的瀏覽器，經加密連線即時使用，不儲存在館主伺服器；存檔只存放在該裝置。為防重試重複消耗額度，該模式的回合回應會加密暫存於館主伺服器，24 小時後過期刪除。</p>
<p>館主入口的存檔存放於館主伺服器，只供館主本人遊玩，與玩家資料分開處理。</p>
<h2>五、保存期限</h2>
<p>存檔保存至玩家自行刪除或清除為止；本地登入狀態最長 30 日；自定 API 模式的回合暫存 24 小時後刪除；技術與安全記錄僅保存至維護服務安全所需的最短期間。玩家清除瀏覽器資料前，請先匯出重要存檔，清除後館主無法代為恢復。</p>
<h2>六、Cookie 與本地儲存</h2>
<p>本遊戲不使用追蹤或廣告 Cookie。遊戲使用瀏覽器 localStorage 保存登入狀態（加密權杖）、存檔與偏好設定，屬提供服務所必需；玩家可隨時經瀏覽器設定清除，清除後需重新登入，本地存檔亦會一併消失。</p>
<h2>七、第三方與跨境傳輸</h2>
<p>本遊戲建基於 Cloudflare 的服務（包括 Workers、D1 與 Workers AI），故事生成由人工智能模型即時完成。Cloudflare 的伺服器遍佈全球，玩家資料可能因此被傳輸至玩家所在地以外的國家或地區處理，並受 Cloudflare 的私隱政策與其合規安排約束。遊戲內的 Ko-fi 打賞按鈕會連往 ko-fi.com，該網站的資料處理受其私隱政策約束；本遊戲不會向 Ko-fi 傳送玩家的存檔或授權權杖。除上述服務提供者外，館主不會出售或出租玩家個人資料。</p>
<h2>八、玩家權利</h2>
<p>在適用法律容許的範圍內，玩家就其個人資料享有以下權利：查閱、更正、刪除、限制處理、反對處理，以及資料可攜（例如匯出存檔）。由於大部分資料存放於玩家自己的帳戶或裝置，玩家可直接經遊戲內的匯出與刪除功能、Cloudflare 帳戶設定或清除瀏覽器資料行使上述權利；撤銷 Cloudflare 授權可經登出或 Cloudflare 帳戶的授權管理頁面完成。撤銷同意不影響撤銷前已進行的處理。</p>
<h2>九、未成年人士</h2>
<p>本遊戲不以未成年人士為對象，亦不刻意收集未成年人士的個人資料。未成年人士應在家長或監護人同意及陪同下使用；如發現未經同意收集了未成年人士的資料，館主會在知悉後盡快刪除。</p>
<h2>十、投訴</h2>
<p>如玩家認為其個人資料未被妥善處理，可先經第十一節的公開聯絡渠道向館主反映；玩家亦有權向其所在地的主管監管機構提出投訴。</p>
<h2>十一、聯絡</h2>
<p>如對本政策或個人資料處理有疑問，請經遊戲入口網站（dreamtavern.party）公布的公開聯絡渠道聯絡館主。本遊戲不設其他聯絡電郵，敬請提防冒充館主索取資料或金錢的訊息。</p>
<h2>十二、政策修訂</h2>
<p>館主可能不時修訂本政策，修訂後會在本頁公布並更新日期與版本；重大修訂會盡量在遊戲入口作出提示。修訂後繼續使用本遊戲，即視為接受修訂後的政策。</p>
<p><a href="/">返回電子幻夢館</a> · <a href="/terms">使用條款</a></p></body></html>"""
TERMS = """<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/img/portal/logo-full"><title>使用條款｜電子幻夢館</title>
<style>body{background:#0b0e14;color:#e8e2d4;font-family:sans-serif;line-height:1.9;padding:36px 22px;max-width:720px;margin:auto}a{color:#f5c542}a:focus-visible{outline:2px solid #f5c542;outline-offset:2px}h1{font-size:26px}h2{font-size:18px;margin-top:28px}</style></head><body>
<h1>使用條款</h1>
<p>使用《電子幻夢館》（下稱「本遊戲」）即表示你同意以下條款及《私隱政策》。最後更新：2026 年 12 月 31 日；版本 v__VERSION__。</p>
<h2>一、服務性質</h2>
<p>本遊戲為免費文字角色扮演遊戲，屬非商業個人項目，由「電子幻夢館館主」（下稱「館主」）以現狀提供，不附帶任何明示或默示保證，包括但不限於服務的可用性、穩定性、準確性或適合特定用途。本遊戲不承諾任何服務水平（SLA），服務可能隨時調整、暫停或終止，恕不另行通知，亦不因此承擔責任。</p>
<h2>二、免費遊玩與打賞</h2>
<p>本遊戲免費遊玩。除經入口網站公布的自願打賞渠道外，館主並無其他收費渠道；任何以館主名義索取金錢、帳戶或驗證碼的訊息均屬冒充，敬請提防受騙。打賞屬自願支持，不購買任何遊戲內物品、額度、特權或服務承諾；退款事宜以打賞平台的政策為準，館主不另行處理。</p>
<h2>三、人工智能生成內容</h2>
<p>遊戲故事由人工智能即時生成，內容可能不準確、出乎意料或與事實不符，不構成醫療、法律、財務或其他專業意見，玩家不應據此作出重要決定。生成內容的性質與後果由玩家自行判斷與承擔；館主不保證生成內容的質素、連貫性或合法性。</p>
<h2>四、你的帳戶、額度與存檔</h2>
<p>使用 Cloudflare 登入或自定 API 遊玩時，故事生成消耗你自己 Cloudflare 帳戶的額度（包括免費額度及其重置安排），相關費用、限制與帳戶責任概由你自行承擔；免費額度用完後，生成會暫停至額度重置。你須自行保管帳戶、API Token 與授權，切勿與他人分享；因你保管不善造成的損失，館主概不負責。Cloudflare 登入玩家的存檔存放於其自己帳戶，自定 API 玩家的存檔只存放於其裝置；請自行匯出備份重要存檔，館主不保證存檔永不遺失或損壞。</p>
<h2>五、禁止濫用</h2>
<p>你同意不以任何方式濫用本遊戲，包括但不限於：未經授權存取館主或其他玩家的資料；干擾、破壞或超載服務；繞過額度、安全或存取控制；以自動化方式大量請求；冒充館主或其他玩家；利用本遊戲進行違法活動；或輸入侵害他人權利的內容。館主有權在不另行通知下，限制、暫停或終止濫用者的使用權。</p>
<h2>六、責任上限</h2>
<p>在適用法律容許的最大範圍內，館主對因使用或無法使用本遊戲而引致的任何直接、間接、附帶或衍生損失（包括資料或存檔遺失、額度消耗、利潤損失）概不承擔責任。如適用法律不容許完全免除責任，館主的總責任以你就本遊戲實際支付予館主的金額為上限；由於本遊戲免費遊玩，該上限為零。打賞不視為購買服務的對價。</p>
<h2>七、終止</h2>
<p>館主可隨時基於維護、安全、成本或任何其他原因，暫停或終止本遊戲全部或部分服務，或終止個別玩家的存取權，恕不另行通知。你亦可隨時停止使用，並自行刪除存檔、清除瀏覽器資料及撤銷 Cloudflare 授權。</p>
<h2>八、準據法</h2>
<p>本條款的解釋與適用以適用法律為準。如本條款任何部分被裁定無效，其餘部分仍然有效。</p>
<h2>九、條款修訂與聯絡</h2>
<p>館主可能不時修訂本條款，修訂後會在本頁公布並更新日期與版本；修訂後繼續使用本遊戲，即視為接受修訂後的條款。如有疑問，請經遊戲入口網站（dreamtavern.party）公布的公開聯絡渠道聯絡館主。</p>
<p><a href="/">返回電子幻夢館</a> · <a href="/privacy">私隱政策</a></p></body></html>"""
def build_worker():
    html = (ROOT / "index.html").read_text()
    assert "__WORLDS_DATA__" not in html and '"id":"s01"' in html, \
        "portal/index.html not built; run scripts/build-portal.py"
    check_version_sync(REPO, {"portal/template.html footer":
                              (ROOT / "template.html").read_text()})
    # CSP: extract inline CSS/JS to same-origin assets (no unsafe-inline)
    _m = re.search(r"<style>(.*?)</style>", html, re.S)
    assert _m, "portal style not found"
    PORTAL_CSS = _m.group(1)
    html = html[:_m.start()] + '<link rel="stylesheet" href="/assets/portal.css">' + html[_m.end():]
    _m = re.search(r"<script>(.*?)</script>", html, re.S)
    assert _m, "portal script not found"
    PORTAL_JS = _m.group(1)
    html = html[:_m.start()] + '<script src="/assets/portal.js" defer></script>' + html[_m.end():]
    # 抽走之後唔可以再有 inline script/style（CSP 會擋，靜默壞頁）
    assert "<script>" not in html and "<style" not in html, "inline script/style remains in portal"
    assert 'style="' not in html and 'onclick=' not in html, "inline style/handler remains in portal"
    privacy = PRIVACY.replace("__VERSION__", VERSION)
    terms = TERMS.replace("__VERSION__", VERSION)
    _lm = re.search(r"<style>(.*?)</style>", privacy, re.S)
    assert _lm, "legal style not found"
    LEGAL_CSS = _lm.group(1)
    privacy = privacy[:_lm.start()] + '<link rel="stylesheet" href="/assets/legal.css">' + privacy[_lm.end():]
    _lm = re.search(r"<style>(.*?)</style>", terms, re.S)
    assert _lm, "terms style not found"
    assert _lm.group(1) == LEGAL_CSS, 'privacy/terms legal CSS diverged'
    terms = terms[:_lm.start()] + '<link rel="stylesheet" href="/assets/legal.css">' + terms[_lm.end():]
    ASSET_BODIES = {
        '/assets/portal.css': (PORTAL_CSS, 'text/css; charset=utf-8'),
        '/assets/portal.js': (PORTAL_JS, 'text/javascript; charset=utf-8'),
        '/assets/legal.css': (LEGAL_CSS, 'text/css; charset=utf-8')}
    ASSET_VER = {path: hashlib.sha256(body.encode()).hexdigest()[:16]
                 for path, (body, _c) in ASSET_BODIES.items()}
    # 資產 URL 帶內容 hash 版本，Worker 對啱版本回 immutable 長快取；改版自動換 URL
    for _path, _ver in ASSET_VER.items():
        html = html.replace('"' + _path + '"', '"' + _path + '?v=' + _ver + '"')
        privacy = privacy.replace('"' + _path + '"', '"' + _path + '?v=' + _ver + '"')
        terms = terms.replace('"' + _path + '"', '"' + _path + '?v=' + _ver + '"')
    PAGES = {}
    for _path, _body in {'/': html, '/privacy': privacy, '/terms': terms}.items():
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
          return new Response('Not found', { status: 404,
            headers: { ...sec, 'content-type': 'text/plain; charset=utf-8',
              'cache-control': 'no-store' } });
        // 正規化：尾斜線/舊 index 路徑轉址去正規 URL，唔好重複內容或 404
        const canon = { '/index.html': '/', '/privacy/': '/privacy', '/terms/': '/terms' };
        if (Object.hasOwn(canon, url.pathname))
          return new Response(null, { status: 301,
            headers: { ...sec, location: canon[url.pathname],
              'cache-control': 'public, max-age=300' } });
        if (url.pathname === '/robots.txt')
          return new Response(req.method === 'HEAD' ? null
            : 'User-agent: *\\nAllow: /\\n',
            { headers: { ...sec, 'content-type': 'text/plain; charset=utf-8',
              'cache-control': 'public, max-age=86400' } });
        // 立繪/入口圖同源代理：唔靠跨子域載入（CSP/CORP/追蹤防護都唔會擋），
        // 只代理白名單公開圖，轉發 ETag 條件請求俾上游回 304。
        // 圖 URL 嘅 ?v= 係固定版號唔係內容 hash，唔可以 immutable 長快取：
        // 換圖後最多舊一小時，之後 ETag revalidate 回 304。
        if (/^\\/img\\/(npc\\/[a-z][0-9]{2}|portal\\/(hero|logo-full|worlds|bg))$/.test(url.pathname)) {
          let up;
          try {
            up = await fetch('https://play.dreamtavern.party' + url.pathname,
              { method: req.method,
                headers: req.headers.get('if-none-match')
                  ? { 'if-none-match': req.headers.get('if-none-match') } : {} });
          } catch (e) {
            return new Response('Bad gateway', { status: 502,
              headers: { ...sec, 'content-type': 'text/plain; charset=utf-8',
                'cache-control': 'no-store' } });
          }
          if (up.status !== 200 && up.status !== 304)
            return new Response('Not found', { status: 404,
              headers: { ...sec, 'content-type': 'text/plain; charset=utf-8',
                'cache-control': 'no-store' } });
          const h = { ...sec, 'cache-control': 'public, max-age=3600' };
          if (up.headers.get('etag')) h.etag = up.headers.get('etag');
          if (up.status === 200) h['content-type'] = 'image/webp';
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
        return new Response('Not found', { status: 404,
          headers: { ...sec, 'content-type': 'text/plain; charset=utf-8',
            'cache-control': 'no-store' } });
      }
    };
    """ % (json.dumps(PAGES, ensure_ascii=False),
           json.dumps({path: [body, ctype, '"' + ASSET_VER[path] + '"']
                       for path, (body, ctype) in ASSET_BODIES.items()},
                      ensure_ascii=False))

    return worker



def main():
    worker = build_worker()
    if "--print-worker" in sys.argv:
        print(worker)
        return
    payload = base64.b64encode(gzip.compress(worker.encode(), 9, mtime=0)).decode()
    print(f"worker {len(worker)} chars, gzip payload {len(payload)} "
          f"sha256:{hashlib.sha256(worker.encode()).hexdigest()[:16]} v{VERSION}")
    assert len(payload) < 100000, "payload too large for single execute"
    if "--check" in sys.argv:
        print("check ok: portal worker builds, versions in sync")
        return
    enable = "--enable-workers-dev" in sys.argv
    code = """
async () => {
  const gz = Uint8Array.from(atob(%s), c => c.charCodeAt(0));
  const src = await new Response(new Blob([gz]).stream()
    .pipeThrough(new DecompressionStream('gzip'))).text();
  %s
  const metadata = { main_module:'worker.js', compatibility_date:'2025-12-01', bindings:[] };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], {type:'application/json'}));
  form.append('worker.js', new Blob([src], {type:'application/javascript+module'}), 'worker.js');
  await cloudflare.request({method:'PUT', path:`/accounts/${aid}/workers/scripts/dreamtavern-portal`, body:form});
  await cloudflare.request({method:'POST', path:`/accounts/${aid}/workers/scripts/dreamtavern-portal/subdomain`, body:{enabled:%s, previews_enabled:false}});
  return { deployed:true, url:'https://dreamtavern.party', workers_dev_enabled:%s };
}
""" % (json.dumps(payload), account_js(),
       "true" if enable else "false", "true" if enable else "false")
    execute_code(code, "deploy portal:")


if __name__ == "__main__":
    main()
