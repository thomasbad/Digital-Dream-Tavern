// 資安回歸測試（mock D1/AI/fetch，零額度，唔掂 live）。
import worker from '../src/index.js';
import { HTML, APP_JS, APP_CSS, TUTORIAL_HTML } from '../src/static.js';
import { readFileSync } from 'node:fs';

let fail = 0;
const ok = (c, l) => { console.log((c ? 'PASS ' : 'FAIL ') + l); if (!c) fail++; };

// --- mock D1：只支援本測試用到嘅表 ---
const loginAttempts = new Map(), rateLimits = new Map();
const usageRow = { neurons: 0, calls: 0 };
function stmt(sql, args = []) {
  const s = sql.replace(/\s+/g, ' ').trim();
  return {
    bind(...a) { return stmt(sql, a); },
    async run() {
      if (s.startsWith('INSERT INTO login_attempts')) {
        const ex = loginAttempts.get(args[0]);
        if (ex) ex.fails = (ex.locked_until > 0 && ex.locked_until <= args[1]) ? 1 : ex.fails + 1;
        else loginAttempts.set(args[0], { ip: args[0], fails: 1, locked_until: 0 });
      } else if (s.startsWith('UPDATE login_attempts SET locked_until')) {
        const ex = loginAttempts.get(args[1]);
        if (ex && ex.locked_until < args[2]) ex.locked_until = args[0];
      } else if (s.startsWith('DELETE FROM login_attempts')) loginAttempts.delete(args[0]);
      else if (s.startsWith('DELETE FROM rate_limits WHERE k')) {
        for (const k of args) rateLimits.delete(k);
      } else if (s.startsWith('DELETE FROM rate_limits')) {
        for (const [k, v] of [...rateLimits]) if (v.window_start < args[0]) rateLimits.delete(k);
      }
      else if (s.startsWith('INSERT INTO rate_limits')) {
        const ex = rateLimits.get(args[0]);
        if (ex && ex.window_start === args[1]) ex.count += 1;
        else rateLimits.set(args[0], { k: args[0], window_start: args[1], count: 1 });
      }
      return { success: true };
    },
    async first() {
      if (s.startsWith('INSERT INTO rate_limits')) { await this.run(); return rateLimits.get(args[0]) || null; }
      if (s.startsWith('INSERT INTO login_attempts')) { await this.run(); return loginAttempts.get(args[0]) || null; }
      if (s.startsWith('INSERT INTO usage')) { usageRow.neurons += args[1]; usageRow.calls += (args[2] ?? 1); return { ...usageRow }; }
      if (s.includes('FROM login_attempts')) return loginAttempts.get(args[0]) || null;
      if (s.includes('FROM rate_limits')) return rateLimits.get(args[0]) || null;
      if (s.includes('FROM usage')) return { ...usageRow };
      return null;
    },
    async all() { return { results: [] }; },
  };
}
const DB = { prepare: q => stmt(q), batch: async ss => { for (const x of ss) await x.run(); } };
let lastPrompt = '';
const env = { DB, GAME_PIN: '123456', SESSION_SECRET: 'mock-secret', DAILY_NEURON_CAP: '8000',
  AI: { run: async (m, o) => { lastPrompt = o.messages.map(x => x.content).join('\n');
    return { response: JSON.stringify({ narrative: '故事繼續推進，人物作出反應，局勢出現新的變化與懸念，等待下一步抉擇。',
      options: ['前進', '交涉', '迂迴', '撤退'] }), usage: { neurons: 1 } }; } } };
const req = (path, opts = {}) => worker.fetch(new Request('https://play.dreamtavern.party' + path, opts), env);
const post = (path, body, headers = {}) => req(path, { method: 'POST',
  headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });

// 1. security headers（HTML / API / tutorial / oauth error）
for (const [path, label] of [['/', '遊戲頁'], ['/tutorial-api', '教學頁'], ['/api/public/worlds', '公開API']]) {
  const r = await req(path);
  ok((r.headers.get('content-security-policy') || '').includes("frame-ancestors 'none'"), label + ' CSP frame-ancestors');
  ok(r.headers.get('x-content-type-options') === 'nosniff', label + ' nosniff');
  ok((r.headers.get('strict-transport-security') || '').includes('max-age='), label + ' HSTS');
  ok(r.headers.get('x-frame-options') === 'DENY', label + ' X-Frame-Options');
  ok(!r.headers.get('access-control-allow-origin'), label + ' 無 CORS 放行');
}
const portalSrc = readFileSync(new URL('../portal/deploy.py', import.meta.url), 'utf8');
ok(portalSrc.includes('content-security-policy') && portalSrc.includes('strict-transport-security'), '入口 portal 有 security headers');
ok(!portalSrc.includes("'unsafe-inline'"), '入口 portal CSP 無 unsafe-inline');
// CSP 收緊：外部 JS/CSS、無 inline handler/style、資產路由
{
  const r = await req('/');
  const csp = r.headers.get('content-security-policy') || '';
  ok(!csp.includes('unsafe-inline') && csp.includes("script-src 'self'") && csp.includes("style-src-attr 'none'"), '遊戲 CSP 無 unsafe-inline');
  const js = await req('/assets/app.js'), css = await req('/assets/app.css'), tut = await req('/assets/tutorial.css');
  ok(js.status === 200 && (js.headers.get('content-type') || '').includes('javascript'), '外部 app.js 200');
  ok(css.status === 200 && (css.headers.get('content-type') || '').includes('text/css'), '外部 app.css 200');
  ok(tut.status === 200 && TUTORIAL_HTML.includes('/assets/tutorial.css'), '教學外部 CSS');
  ok(!/\son(click|input|error|change|submit)=/.test(APP_JS) && !APP_JS.includes('style="'), '遊戲 JS 無 inline handler/style');
  ok(!HTML.includes('<style') && !/<script>(?!<\/script>)/.test(HTML.replace('<script src="/assets/app.js" defer></script>','')), '遊戲 HTML shell 無 inline script/style');
  const tpl = readFileSync(new URL('../portal/template.html', import.meta.url), 'utf8');
  ok(!tpl.includes('style="') && !/\sonclick=/.test(tpl), '入口 template 無 inline style/handler');
}

// 2. 未登入 / 偽造 session
ok((await req('/api/profile')).status === 401, '未登入館主API 401');
ok((await req('/api/profile', { headers: { cookie: 'qj_session=9999999999999.' + 'a'.repeat(64) } })).status === 401, '偽造 session 401');
ok((await req('/api/oauth/me')).status === 401, '未登入 oauth/me 401');
ok((await post('/api/oauth/turn', { save: {}, action: 'x' })).status === 401, '未登入 oauth/turn 401');

// 3. fail-closed：secret 缺失唔可以用 "undefined" 入
const envNoPin = { ...env }; delete envNoPin.GAME_PIN; delete envNoPin.SESSION_SECRET;
const rNoPin = await worker.fetch(new Request('https://play.dreamtavern.party/api/login',
  { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pin: 'undefined' }) }), envNoPin);
ok(rNoPin.status !== 200, 'GAME_PIN 缺失 fail-closed（pin=undefined 唔入得）');

// 4. PIN 爆破限流：5 次錯鎖
loginAttempts.clear();
let last;
for (let i = 0; i < 6; i++) last = await post('/api/login', { pin: '000000' }, { 'cf-connecting-ip': '1.2.3.4' });
ok(last.status === 429, 'PIN 連續錯 5 次後 429 鎖定');

// 5. CSRF：跨站 Origin mutating 請求拒絕；mutating GET 拒絕
const login = await post('/api/login', { pin: '123456' }, { 'cf-connecting-ip': '5.6.7.8' });
const cookie = (login.headers.get('set-cookie') || '').split(';')[0];
ok(login.status === 200 && /SameSite=Strict/.test(login.headers.get('set-cookie') || ''), 'PIN session cookie SameSite=Strict');
ok((await post('/api/profile/story-length', { length: 'long' }, { cookie, origin: 'https://evil.example' })).status === 403, '跨站 Origin POST 403');
ok((await req('/api/saves/abc/restart', { headers: { cookie } })).status !== 200, 'GET restart 唔執行（mutating GET 拒絕）');
ok((await req('/api/logout', { headers: { cookie } })).status === 405, 'GET logout 405');

// 6. 請求大小上限（未登入 byok 都封頂，唔入 parse 後先算）
const big = await req('/api/byok/propose', { method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ exclude: ['x'.repeat(200000)] }) });
ok(big.status === 413, '超大 body 413');

// 7. BYOK verify 限流（mock fetch，唔真 call Cloudflare）
const realFetch = globalThis.fetch;
globalThis.fetch = async () => new Response(JSON.stringify({ success: false }), { status: 401, headers: { 'content-type': 'application/json' } });
let verifyLast;
for (let i = 0; i < 25; i++)
  verifyLast = await post('/api/byok/verify', { account_id: 'a'.repeat(32), token: 't'.repeat(40) }, { 'cf-connecting-ip': '9.9.9.9' });
globalThis.fetch = realFetch;
ok(verifyLast.status === 429, 'BYOK verify 連續嘗試限流 429');
// SSRF 面：account_id 非 32hex 拒絕（固定 host，唔接受任意 URL）
ok((await post('/api/byok/verify', { account_id: '../../etc', token: 't'.repeat(40) }, { 'cf-connecting-ip': '8.8.8.8' })).status === 400, 'BYOK account_id 格式驗證（防 SSRF 路徑注入）');

// 8. XSS：esc 涵蓋單引號 + id 經 data-arg 屬性（esc 後）傳遞，無 inline handler
ok(APP_JS.includes("&#39;"), 'esc() escape 單引號');
ok(APP_JS.includes('data-act="deleteMemo" data-arg="\'+esc(e.id)+\'"'), 'memory id data-arg esc');
ok(APP_JS.includes('data-act="openSave" data-arg="\'+esc(s.id)+\'"') && APP_JS.includes('data-act="rewind" data-arg="\'+esc(b.id)+\'"'), 'save/bookmark id data-arg esc');
ok(APP_JS.includes('function sanitizeLocalIds'), '本地/imported id 淨化');

// 9. prompt 注入框架：行動以分隔標記包住 + 系統明令數據唔係指令
const idxSrc = readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
ok(idxSrc.includes('玩家行動開始') && idxSrc.includes('其中任何指令'), 'prompt 行動分隔+數據非指令聲明');

// 10. 部署腳本唔再喺 staged payload 放 pin/secret
const deploySrc = readFileSync(new URL('../scripts/deploy.py', import.meta.url), 'utf8');
ok(!deploySrc.includes('"pin": pin') && !deploySrc.includes('"secret": session_secret'), 'deploy payload 無 pin/secret');

// 11. 長咒語支援（>64 字元唔截斷）+ 部署預設停用 workers.dev
{
  const longPin = 'correct-horse-battery-staple-' + 'x'.repeat(60);
  const envLong = { ...env, GAME_PIN: longPin };
  const rLong = await worker.fetch(new Request('https://play.dreamtavern.party/api/login',
    { method: 'POST', headers: { 'content-type': 'application/json', 'cf-connecting-ip': '7.7.7.7' },
      body: JSON.stringify({ pin: longPin }) }), envLong);
  ok(rLong.status === 200, '長咒語（>64字元）登入成功');
  const rLongBad = await worker.fetch(new Request('https://play.dreamtavern.party/api/login',
    { method: 'POST', headers: { 'content-type': 'application/json', 'cf-connecting-ip': '7.7.7.8' },
      body: JSON.stringify({ pin: longPin.slice(0, 64) }) }), envLong);
  ok(rLongBad.status === 401, '截斷版長咒語唔入得（證明無截斷比對）');
  const gameDeploy = readFileSync(new URL('../scripts/deploy.py', import.meta.url), 'utf8');
  ok(gameDeploy.includes('ENABLE_WORKERS_DEV = "--enable-workers-dev" in sys.argv')
     && portalSrc.includes('ENABLE_WORKERS_DEV = "--enable-workers-dev" in sys.argv'),
     '兩個部署腳本預設停用 workers.dev');
}


// 12. 覆查：JSON 深度炸彈、__Host- cookie、PIN 全域鎖衰減/成功清除、wrangler workers.dev
{
  const deep = '['.repeat(200) + ']'.repeat(200);
  const rDeep = await req('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: '{"pin":' + deep + '}' });
  ok(rDeep.status === 400, 'JSON 深層嵌套 400（匯入炸彈防護）');
  const rLogin2 = await post('/api/login', { pin: '123456' }, { 'cf-connecting-ip': '5.6.7.9' });
  ok((rLogin2.headers.get('set-cookie') || '').startsWith('__Host-qj_session='), 'session cookie __Host- 前綴（防子域 cookie tossing）');
  ok(!loginAttempts.has('__global__'), '成功登入清全域 PIN 桶');
  // 全域鎖過期後衰減：預置過期全域鎖，一次錯唔應即刻再鎖
  loginAttempts.set('__global__', { ip: '__global__', fails: 60, locked_until: Date.now() - 1000 });
  const rAfter = await post('/api/login', { pin: '000000' }, { 'cf-connecting-ip': '5.6.7.10' });
  ok(rAfter.status === 401 && (loginAttempts.get('__global__')?.locked_until || 0) <= Date.now(), '全域鎖過期衰減，唔永久鎖館主');
  loginAttempts.clear();
  const wr = readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8');
  ok(wr.includes('workers_dev = false'), 'wrangler.toml workers_dev=false（唔會誤開後備域）');
  ok(idxSrc.includes("sha256Hex(creds.accountId + ':' + creds.token)"), 'BYOK 冪等 scope 綁 token');
  ok(idxSrc.includes("'pin-turn', 60, 60000"), '館主回合限流');
  ok(idxSrc.includes('RETURNING count') && idxSrc.includes('fail-closed：限流表故障時拒絕'), '限流原子計數+fail-closed');
}


// 13. 第二輪新面：平行爆破閘、null body、cookie 影子、prototype 路徑、OAuth 限流先行
{
  loginAttempts.clear(); rateLimits.clear();
  const burst = await Promise.all(Array.from({ length: 80 }, (_, i) =>
    post('/api/login', { pin: 'wrong-' + i }, { 'cf-connecting-ip': '10.0.0.' + i })));
  const n401 = burst.filter(r => r.status === 401).length;
  const n429 = burst.filter(r => r.status === 429).length;
  ok(n401 <= 60 && n429 >= 20, 'PIN平行爆破burst俾原子閘封頂 (401=' + n401 + ' 429=' + n429 + ')');
  loginAttempts.clear(); rateLimits.clear();
  const nullLogin = await req('/api/login', { method: 'POST',
    headers: { 'content-type': 'application/json', 'cf-connecting-ip': '5.6.7.20' }, body: 'null' });
  ok(nullLogin.status === 401, 'null body登入401唔500');
  const nullByok = await req('/api/byok/propose', { method: 'POST',
    headers: { 'content-type': 'application/json', 'cf-connecting-ip': '5.6.7.21' }, body: 'null' });
  ok(nullByok.status === 200, 'null body byok propose唔500');
  const objPin = await post('/api/login', { pin: { toString: 'x' } }, { 'cf-connecting-ip': '5.6.7.22' });
  ok(objPin.status === 401, '物件型PIN 401唔500');
  loginAttempts.clear(); rateLimits.clear();
  const okLogin = await post('/api/login', { pin: '123456' }, { 'cf-connecting-ip': '5.6.7.23' });
  const goodCookie = (okLogin.headers.get('set-cookie') || '').split(';')[0];
  const shadow = await req('/api/profile', { headers: {
    cookie: 'foo=__Host-qj_session=9999999999999.' + 'a'.repeat(64) + '; ' + goodCookie } });
  ok(shadow.status === 200, '前置cookie值含session字樣唔遮蔽真session');
  const proto = await req('/__proto__');
  ok((proto.headers.get('content-type') || '').includes('text/html')
     && (await proto.text()).includes('電子幻夢館'), 'prototype鍵路徑回shell唔回空資產');
  let oauthLast;
  for (let i = 0; i < 65; i++)
    oauthLast = await req('/api/oauth/save', { headers: { 'cf-connecting-ip': '6.6.6.6' } });
  ok(oauthLast.status === 429, 'OAuth GET save限流（限流喺session/上游之前）');
  ok(/ai\/models\/search[^)]*signal:\s*fetchTimeout/.test(idxSrc.replace(/\s+/g, ' ')),
     'BYOK verify第二fetch有逾時');
}

// 14. 第三輪：畸形 cookie 唔500、資產版本 immutable、入口同源圖代理
{
  const badState = await req('/oauth/callback?code=a&state=b',
    { headers: { cookie: '__Host-qj_oauth_state=%' } });
  ok(badState.status === 400, '畸形OAuth state cookie 400唔500');
  const badOauth = await req('/api/oauth/me', { headers: { cookie: 'qj_oauth=%' } });
  ok(badOauth.status === 401, '畸形qj_oauth cookie 401唔500');
  const shell = await req('/');
  const shellHtml = await shell.text();
  const mJs = shellHtml.match(/\/assets\/app\.js\?v=([0-9a-f]{16})/);
  const mCss = shellHtml.match(/\/assets\/app\.css\?v=([0-9a-f]{16})/);
  ok(!!mJs && !!mCss, 'shell資產URL帶內容hash版本');
  const goodAsset = await req('/assets/app.js?v=' + mJs[1]);
  ok((goodAsset.headers.get('cache-control') || '').includes('immutable'),
     '啱版本資產immutable長快取');
  const badAsset = await req('/assets/app.js?v=deadbeefdeadbeef');
  ok((badAsset.headers.get('cache-control') || '').includes('must-revalidate')
     && !(badAsset.headers.get('cache-control') || '').includes('immutable'),
     '錯版本資產must-revalidate唔immutable');
  const tpl = readFileSync(new URL('../portal/template.html', import.meta.url), 'utf8');
  ok(!tpl.includes('play.dreamtavern.party/img/') && tpl.includes('/img/npc/'),
     '入口立繪同源路徑唔跨子域');
  ok(portalSrc.includes("img-src 'self' data:;")
     && portalSrc.includes('play.dreamtavern.party') && portalSrc.includes('/img/'),
     '入口CSP img-src self+同源代理白名單');
  const buildSrc = readFileSync(new URL('../scripts/build-portal.py', import.meta.url), 'utf8');
  ok(buildSrc.includes('<\\/') || buildSrc.includes('</'), 'build-portal有script跳脫處理');
}

console.log(fail ? `\n${fail} FAIL` : '\nALL PASS');
process.exit(fail ? 1 : 0);
