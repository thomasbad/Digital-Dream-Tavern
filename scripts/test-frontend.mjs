// 前端 DOM stub 驗證：序章捲動揭示、夢門卡、捲動流、行動卡摺疊、reveal、選項面板。
import vm from 'node:vm';
import { HTML, APP_JS, APP_CSS, APP_VERSION } from '../src/static.js';
const script = APP_JS;
const els = {};
const mkEl = () => ({ innerHTML: '', textContent: '', value: '', style: { setProperty() {} },
  setAttribute() {}, focus() {}, setSelectionRange() {}, scrollHeight: 60, offsetTop: 0 });
const fetchStub = async url => {
  const data = url.includes('/api/boot') ? { saves: [], worlds: [], count: 95, customs: [], usage: { neurons: 0, cap: 8000 }, profile: { name: '', gender: '', prologue_done_at: 0, completed_worlds: [], advanced_unlocked: false }, completed_worlds: [], advanced_unlocked: false, custom_unlocked: false }
    : url.includes('/api/saves') ? { saves: [] }
    : url.includes('/api/worlds') ? { worlds: [], count: 95, completed_worlds: [], advanced_unlocked: false }
    : url.includes('/api/custom') ? { worlds: [] }
    : url.includes('/api/usage') ? { neurons: 0, cap: 8000 }
    : { profile: { name: '', gender: '', prologue_done_at: 0, completed_worlds: [], advanced_unlocked: false } };
  return { ok: true, json: async () => data };
};
const ctx = {
  console, setTimeout, setInterval, clearInterval, Promise, JSON, Math, Date,
  localStorage: { store: {}, getItem(k) { return this.store[k] ?? null; }, setItem(k, v) { this.store[k] = v; }, removeItem(k) { delete this.store[k]; } },
  sessionStorage: { store: {}, getItem(k) { return this.store[k] ?? null; }, setItem(k, v) { this.store[k] = v; }, removeItem(k) { delete this.store[k]; } },
  document: { documentElement: { ...mkEl(), scrollHeight: 2000 },
    getElementById: id => (els[id] ||= mkEl()),
    addEventListener() {}, querySelector: () => mkEl(), querySelectorAll: () => [] },
  window: { innerWidth: 390, innerHeight: 780, scrollY: 0, addEventListener() {}, scrollTo() {}, location: '' },
  fetch: fetchStub, alert() {}, confirm: () => true, prompt: () => null,
};
ctx.window.document = ctx.document;
vm.createContext(ctx);
vm.runInContext(script, ctx);
await new Promise(r => setTimeout(r, 50));
let fail = 0;
const ok = (c, l) => { console.log((c ? 'PASS ' : 'FAIL ') + l); if (!c) fail++; };

// 序章：約1500字、捲動揭示、內嵌名字/性別
const proText = ctx.PROLOGUE.join('').split('{name}').join('旅人');
const proCount = proText.replace(/\s/g, '').length;
ok(proCount >= 1450 && proCount <= 1550, '序章字數1450-1550 (' + proCount + ')');
ok(els.app.innerHTML.includes('電子幻夢館'), '序章標題電子幻夢館');
ok(els.app.innerHTML.includes('繼 續') && els.app.innerHTML.includes('跳過序章'), '序章捲動揭示+跳過');
ok(!els.app.innerHTML.includes('class="reader"'), '序章唔再翻頁');
ctx.proNext();
ok(ctx.S.pro.shown === 2, '序章逐段揭示');
ctx.S.pro.shown = 7; ctx.render();
ok(els.app.innerHTML.includes('夢中名字') && els.app.innerHTML.includes('inlineCard'), '序章內嵌名字卡');
els.proName = { ...mkEl(), value: '測試旅人' };
ctx.proName();
ok(ctx.S.pro.named && els.app.innerHTML.includes('夢中形相'), '序章內嵌性別卡');
ctx.S.pro.gender = '不透露'; ctx.proGender();
ctx.S.pro.shown = 10; ctx.render();
ok(els.app.innerHTML.includes('推 開 第 一 扇 門'), '序章結尾夢門掣');
ok(els.app.innerHTML.includes('測試旅人'), '序章後段用返個名');

// 夢門派界卡
ctx.S.gate = { saveId: null, world: { id: 's01', name: '潮汐港的無名船', genre: '跨界冒險',
  hook: '退潮時醒來。', danger: 3, chapter1: { title: '入局·退潮碼頭', goal: '站穩腳跟。' } } };
ctx.S.view = 'gate'; ctx.render();
ok(els.app.innerHTML.includes('夢 門 已 為 你 選 定'), '夢門派界卡標題');
ok(els.app.innerHTML.includes('進 入 此 界') && els.app.innerHTML.includes('自己選擇世界'), '夢門進入/自己選擇雙掣');
ok(els.app.innerHTML.includes('主線共十二章') && !els.app.innerHTML.includes('站穩腳跟'), '夢門卡十二章、唔顯示章節目標劇透');

// 遊戲捲動流
ctx.S.save = { id: 'x', char_name: '測試旅人', gender: '不透露', world_name: '潮汐港的無名船',
  turn_count: 3, realm: 1, realm_name: '入夢',
  state: { money: 10, hp: 42, maxhp: 50, mp: 35, maxmp: 50, injury: '', location: '退潮碼頭', time: '第一日黃昏',
    stats: { body: 10, mind: 11, luck: 1, charm: 10 },
    virtues: { benevolence: 2, wrath: 0, fame: 1, secrecy: 3 },
    skills: [{ name: '辨潮步', level: 1, proficiency: 20, source: '學藝', rarity: '普通', mpCost: 5 }],
    items: [{ name: '粗繩', qty: 2, rarity: '普通', source: '拾取' }],
    companions: [], relations: [], quests: [], reputation: {}, knownChars: [],
    chapter: { worldId: 's01', idx: 1, turnsInWorld: 3, done: false },
    options: ['繼續觀察', '打聽消息', '主動出擊', '撤退'], arena: null } };
ctx.S.turns = [
  { n: 2, action: '我先觀察', narrative: '第一段舊事。\n\n第二段舊事。', check: {}, consequences: [] },
  { n: 3, action: '我沿碼頭走', narrative: '潮水退去，碼頭露出石階。\n\n遠處有人影晃動。\n\n你握緊拳頭慢慢向前。',
    check: { stat: '心智', difficulty: '中', result: '成功', reason: '做法具體' }, consequences: ['夢識 -5'] }];
ctx.S.hasMore = true; ctx.S.oldestN = 2; ctx.S.view = 'game'; ctx.S.reveal = null;
ctx.render();
ok(els.app.innerHTML.includes('第一段舊事') && els.app.innerHTML.includes('潮水退去'), '捲動流歷史+新回合同流');
ok(els.app.innerHTML.includes('載入更早回合'), '載入更早掣');
ok(els.app.innerHTML.includes('actionCard'), '行動卡');
for (const k of ['體魄','心智','機運','魅力','正義','暴力','名聲','隱密','血量','氣脈','狀態'])
  ok(els.app.innerHTML.includes(k), '行動卡有' + k);
ok(els.app.innerHTML.includes('jumpBtns') && els.app.innerHTML.includes('data-act="jumpTurn" data-arg="-1"'), '上下捷徑掣');
ok(els.app.innerHTML.includes('toBottom') && els.app.innerHTML.includes('回到底部'), '回到底部pill');
ok(els.app.innerHTML.includes('charCount') && els.app.innerHTML.includes('0/500'), '輸入字數顯示');
ok(els.app.innerHTML.includes('optFab') && els.app.innerHTML.includes('選項'), '浮動選項掣');
ok(!els.app.innerHTML.includes('class="reader"'), '遊戲唔再翻頁');

// 行動卡摺疊
ctx.toggleCard(3, true);
ok(!els.app.innerHTML.includes('statGrid'), '行動卡摺疊收起八格');
ok(els.app.innerHTML.includes('血量') && els.app.innerHTML.includes('氣脈') && els.app.innerHTML.includes('狀態'), '摺疊保留狀態標題+雙bar');
ok(!/夢氣|夢識|仁德|戾氣|隱秘/.test(els.app.innerHTML), '行動卡無舊名殘留（舊後果自動換新名）');
ok(els.app.innerHTML.includes('氣脈 -5'), '舊後果夢識顯示為氣脈');
ok(/血量<\/span><div class="bar hp">[\s\S]*?<span>42<\/span>/.test(els.app.innerHTML), '血量bar係hp數值42');
ok(/氣脈<\/span><div class="bar mp">[\s\S]*?<span>35<\/span>/.test(els.app.innerHTML), '氣脈bar係mp數值35');
ok(els.topbar.innerHTML.includes('🌙') && els.topbar.innerHTML.includes('aria-label="閱讀背景：墨色（黑）'), '主題掣🌙墨色+aria');
ctx.cycleTheme(); ok(els.topbar.innerHTML.includes('☀️'), '主題循環到☀️宣紙');
ctx.cycleTheme(); ok(els.topbar.innerHTML.includes('⭐️'), '主題循環到⭐️青灰');
ctx.cycleTheme(); ok(els.topbar.innerHTML.includes('🌙'), '主題循環返🌙墨色');
ctx.toggleCard(3, true);
ok(els.app.innerHTML.includes('statGrid'), '行動卡展開八格');

// 逐段 reveal
ctx.startReveal(3); ctx.render();
ok(els.app.innerHTML.includes('潮水退去') && !els.app.innerHTML.includes('握緊拳頭'), '新正文逐段reveal');
ok(els.app.innerHTML.includes('顯示全部正文') && els.app.innerHTML.includes('data-act="revealAll"'), 'reveal顯示全部掣(鍵盤可達)');
ctx.revealAll();
ok(els.app.innerHTML.includes('握緊拳頭') && els.app.innerHTML.includes('actionCard'), 'reveal完成出行動卡');

// 選項面板編號即送
ctx.S.optSheet = true; ctx.renderLayers();
ok(els.layers.innerHTML.includes('點選一項即送出') && els.layers.innerHTML.includes('<b>1</b>'), '選項面板編號即送');
ctx.S.optSheet = false;

// 送出中：樂觀行動+載入+禁用
ctx.S.pendingTurn = true;
ctx.S.turns.push({ n: 4, action: '我跳起', narrative: '', pending: true, check: {}, consequences: [] });
ctx.render();
ok(els.app.innerHTML.includes('我跳起') && els.app.innerHTML.includes('夢境編織中'), '送出即顯示行動+載入指示');
ok(els.app.innerHTML.includes('disabled'), '送出中輸入禁用');
ctx.S.turns.pop(); ctx.S.pendingTurn = false; ctx.render();

// 角色卡 / 背包卡
ctx.S.panel = 'char'; ctx.renderLayers();
ok(els.layers.innerHTML.includes('角色卡') && els.layers.innerHTML.includes('忘記'), '角色卡+忘記掣');
ctx.S.panel = 'bag'; ctx.renderLayers();
ok(els.layers.innerHTML.includes('背包卡') && els.layers.innerHTML.includes('丟掉'), '背包卡+丟掉掣');
ctx.S.panel = 'reset'; ctx.S.resetFor = 'x'; ctx.renderLayers();
ok(els.layers.innerHTML.includes('重置遊戲') && els.layers.innerHTML.includes('連序章一併重置'), '重置確認面板');

// 齒輪事務選單 / 送出掣 / 浮動掣美化
ctx.render();
ok(els.topbar.innerHTML.includes('gearBtn') && els.topbar.innerHTML.includes('事務選單'), '右上角齒輪開事務選單');
ok(!els.app.innerHTML.includes('>事務</button>') && !els.app.innerHTML.includes('class="affair"'), '底部無事務文字掣');
ok(els.app.innerHTML.includes('>送出</button>') && els.app.innerHTML.includes('inputWrap'), '送出掣+輸入欄同行對齊結構');
ok(APP_CSS.includes('.optFab{') && APP_CSS.includes('white-space:nowrap') && APP_CSS.includes('width:60px;height:60px') && HTML.includes('/assets/app.css') && HTML.includes('/assets/app.js'), '選項掣橫排唔斷行CSS');
ok(APP_CSS.includes('.jumpBtns button{width:40px;height:40px') && APP_CSS.includes('backdrop-filter:blur(8px)'), '上下捷徑40px毛玻璃');
ok(APP_CSS.includes('bottom:calc(var(--dockH,98px) + 82px'), '回到底部pill跟輸入高度聯動唔壓行動卡');
ok(els.app.innerHTML.includes('主線第1/12章'), '行動卡顯示主線第X/12章');
// 事務抽屜：存檔管理 + 匯出自訂幻夢條件顯示
ctx.S.drawer = true; ctx.S.panel = null; ctx.renderLayers();
ok(els.layers.innerHTML.includes('存檔管理'), '事務抽屜有存檔管理');
ok(!els.layers.innerHTML.includes('匯出自訂幻夢'), '官方世界唔顯示匯出自訂幻夢');
ctx.S.save.custom_world_id = 'c1';
ctx.S.customs = [{ id: 'c1', name: '霧海燈塔鎮', genre: '恐怖', brief: '濃霧小鎮。', seed: 'abc' }];
ctx.renderLayers();
ok(els.layers.innerHTML.includes('匯出自訂幻夢'), '遊玩自訂世界顯示匯出自訂幻夢');
ok(!els.layers.innerHTML.includes('私人界域') && !els.layers.innerHTML.includes('擂台'), '事務抽屜無私人界域/擂台入口');
ctx.S.save.custom_world_id = null; ctx.S.drawer = false;
// 存檔管理面板
ctx.S.panel = 'savemgr'; ctx.renderLayers();
ok(els.layers.innerHTML.includes('本地自動存檔') && els.layers.innerHTML.includes('匯出存檔') && els.layers.innerHTML.includes('匯入存檔'), '存檔管理面板三功能');
ctx.S.panel = null;
// 圖鑑無劇透入口
ctx.S.worlds = [{ id: 's01', name: '潮汐港的無名船', domain: '起始', genre: '跨界冒險', hook: '退潮時醒來。', danger: 3, starter: true }];
ctx.S.profile = { name: '測試旅人', gender: '不透露', completed_worlds: [], advanced_unlocked: false, custom_unlocked: false };
ctx.S.view = 'atlas'; ctx.S.atlasTab = 'starter'; ctx.render();
ok(!els.app.innerHTML.includes('世界觀') || els.app.innerHTML.includes('唔劇透'), '圖鑑唔顯示世界觀劇透');
ok(!els.app.innerHTML.includes('角色名錄') && !els.app.innerHTML.includes('主線三章'), '圖鑑無角色名錄/主線章節入口');
ok(els.app.innerHTML.includes('id="atlasTop"') && els.app.innerHTML.includes('data-act="scrollTop"') && els.app.innerHTML.includes('aria-label="回到頁頂"'), '圖鑑有回頁頂浮動掣');
ok(els.app.innerHTML.includes('<img src="/img/world/s01?v=3"') && els.app.innerHTML.includes('loading="lazy"') && els.app.innerHTML.includes('data-remove-on-error'), '圖鑑卡有世界圖lazy載入+漸變fallback');
ctx.S.detail = { world: ctx.S.worlds[0], completed: false }; ctx.S.view = 'detail'; ctx.render();
ok(!els.app.innerHTML.includes('劇透') && !els.app.innerHTML.includes('秘密：'), '世界詳情無劇透內容');
// 自訂世界門檻提示
ctx.S.view = 'custom'; ctx.render();
ok(els.app.innerHTML.includes('自訂世界尚未開啟') && els.app.innerHTML.includes('進階世界'), '自訂世界尚未開啟顯示條件');
// 本地自動存檔寫入（localStorage fallback）
ctx.S.view = 'game';
await ctx.saveLocalSnapshot();
const savedLocal = ctx.localStorage.store['ddt:save:x'];
ok(!!savedLocal && JSON.parse(savedLocal).payload.format === 'ddt-save', '本地自動存檔寫入');
ok(JSON.parse(savedLocal).payload.recent_turns.length <= 30, '本地存檔最近30回合封頂');

// 故事生成設定面板 + 記憶卷
ctx.S.view = 'game'; ctx.S.drawer = true; ctx.S.panel = null; ctx.renderLayers();
ok(els.layers.innerHTML.includes('故事生成設定') && els.layers.innerHTML.includes('記憶卷'), '齒輪抽屜有故事生成設定+記憶卷');
ctx.S.drawer = false; ctx.S.panel = 'storyset'; ctx.renderLayers();
ok(els.layers.innerHTML.includes('極短 · 約 250 字') && els.layers.innerHTML.includes('短篇 · 約 500 字') && els.layers.innerHTML.includes('長篇 · 約 1000 字'), '設定面板極短/短/長三選一');
ok(!els.layers.innerHTML.includes('Neurons') && !els.layers.innerHTML.includes('成本') &&
   !els.layers.innerHTML.includes('55–70'), '設定面板無成本說明');
ok(els.topbar.innerHTML.includes('額度'), '頂欄額度顯示保留');
ctx.setStoryLen('long');
ok(ctx.localStorage.store['hm_story_len'] === 'long' && els.layers.innerHTML.includes('長篇 · 約 1000 字 ✓'), '切換長篇即時生效+localStorage');
ctx.setStoryLen('short');
ok(ctx.localStorage.store['hm_story_len'] === 'short', '切換返短篇');
ctx.setStoryLen('mini');
ok(ctx.localStorage.store['hm_story_len'] === 'mini' && els.layers.innerHTML.includes('極短 · 約 250 字 ✓'), '切換極短即時生效+localStorage');
ctx.setStoryLen('short');
ctx.S.memoryData = { capsule: '身份：測試旅人\n技能：辨潮步Lv1',
  chapter_summaries: ['第1章：站穩碼頭'],
  memory: { ledger: [{ id: 'm1', text: '答應阿婆不再進入霧港', tags: ['阿婆'], kind: '承諾', turn: 5, player: false },
                     { id: 'm2', text: '不要相信銀面具人', tags: [], kind: '備忘', turn: 6, player: true }],
    segmentSummaries: [], pastWorlds: [{ id: 's02', name: '青嵐山門外', line: '青嵐山門外：主線十二章完成。' }] } };
ctx.S.panel = 'memory'; ctx.renderLayers();
ok(els.layers.innerHTML.includes('記憶帳本（2）') && els.layers.innerHTML.includes('答應阿婆不再進入霧港'), '記憶卷顯示帳本');
ok(els.layers.innerHTML.includes('玩家備忘') && els.layers.innerHTML.includes('跨世界紀錄') &&
   els.layers.innerHTML.includes('記 下') && els.layers.innerHTML.includes('刪除') &&
   !els.layers.innerHTML.includes('分層') && !els.layers.innerHTML.includes('點記法'), '記憶卷備忘/紀錄/加刪，無設計說明');
ok(els.layers.innerHTML.includes('走過的世界') && els.layers.innerHTML.includes('章節與段落摘要'), '記憶卷摘要+舊界');
ctx.S.panel = null;

// 捲動錨點：停喺行動/新故事開頭，唔跳到底
let lastScroll = null;
ctx.window.scrollTo = o => { lastScroll = o; if (o && o.top === 2000) console.log('SCROLLBOTTOM STACK', new Error().stack.split('\n').slice(0,6).join(' | ')); };
ctx.S.view = 'game'; ctx.S.reveal = null; ctx.S.pendingTurn = false;
els['turn-3'] = { ...mkEl(), offsetTop: 1000 };
ctx.S.anchorTurn = 3; ctx.render();
ok(lastScroll && lastScroll.top === 930, '錨點捲到回合開頭(offsetTop-70=930)唔係scrollHeight (' + (lastScroll && lastScroll.top) + ')');
// 新故事pill提示
ctx.S.reveal = { n: 3, idx: 1, total: 3 }; ctx.S.atBottom = false; ctx.updatePill();
ok(els.toBottom.textContent === '新故事 ↓', '揭示期間pill顯示新故事↓');
ctx.S.reveal = null; ctx.updatePill();
ok(els.toBottom.textContent === '回到底部 ↓', '平時pill顯示回到底部');
// 提交行動：錨點=新回合，唔stickBottom
ctx.fetch = url => String(url).includes('/api/version') ? Promise.resolve({ok:true,json:async()=>({version:APP_VERSION})}) : new Promise(() => {});
els['turn-4'] = { ...mkEl(), offsetTop: 1600 };
ctx.S.save.turn_count = 3; lastScroll = null;
ctx.submitAct('測試行動錨點');
await new Promise(r => setTimeout(r, 20));
ok(ctx.S.turns.at(-1).pending === true && lastScroll && lastScroll.top === 1530,
   '提交後停喺玩家行動行(1530)，唔跳最底部');
ok(ctx.S.stickBottom === false, '提交唔stickBottom');
ctx.S.turns.pop(); ctx.S.pendingTurn = false;
// 逐段揭示期間唔自動碌（先排走序章舊timeout）
await new Promise(r => setTimeout(r, 120));
ctx.S.atBottom = true; lastScroll = null;
ctx.startReveal(3);
await new Promise(r => setTimeout(r, 650));
ok(lastScroll === null, '逐段揭示期間唔自動捲動 ' + JSON.stringify(lastScroll) + ' stick=' + ctx.S.stickBottom + ' anchor=' + ctx.S.anchorTurn + ' scrollTurn=' + ctx.S.scrollTurn);
ctx.revealAll();
ok(lastScroll === null, '顯示全部唔跳底');

// 齒輪選單底部：繁簡選擇 + 登出
ctx.S.view = 'game'; ctx.S.drawer = true; ctx.S.panel = null; ctx.renderLayers();
ok(els.layers.innerHTML.includes('繁體') && els.layers.innerHTML.includes('簡體') &&
   els.layers.innerHTML.includes('登出'), '齒輪選單底部有繁簡選擇+登出');
ok(els.layers.innerHTML.indexOf('登出') > els.layers.innerHTML.indexOf('重溫序章'), '登出在選單底部');
// 繁簡轉換：對照表覆蓋、樣本句、還原、用戶輸入不轉
ok(Object.keys(ctx.T2S).length >= 2500, '繁簡對照表>=2500字 (' + Object.keys(ctx.T2S).length + ')');
ctx.scriptMode = 'hans';
ok(ctx.conv('電子幻夢館，繁體中文測試，選擇世界與記憶') === '电子幻梦馆，繁体中文测试，选择世界与记忆', '繁轉簡樣本句');
ctx.scriptMode = 'hant';
ok(ctx.conv('電子幻夢館，繁體中文測試') === '電子幻夢館，繁體中文測試', '繁體模式不轉換（還原）');
ctx.setScript('hans');
ok(ctx.localStorage.store['hm_script'] === 'hans', '簡體選擇存localStorage');
ctx.setScript('hant');
ok(ctx.localStorage.store['hm_script'] === 'hant', '繁體還原存localStorage');
// 教學無系統說明
ctx.S.drawer = false; ctx.S.view = 'guide'; ctx.render();
ok(!els.app.innerHTML.includes('Neurons') && !els.app.innerHTML.includes('額度') &&
   !els.app.innerHTML.includes('分層') && !els.app.innerHTML.includes('Cloudflare'), '教學無系統/額度說明');
// 介面無粵語口語字（繁簡對照表數據行除外）
const uiText = HTML.split('\n').filter(l => !l.includes('T2S_PAIRS=')).join('\n');
ok(!/[唔冇咗嘅啲俾揀撳喺佢哋嚟咁乜仲晒啦喇囉喎啩嘢嗰啱]/.test(uiText), '介面無粵語口語字');
ok(!uiText.includes('Neurons') && !uiText.includes('成本估計'), '介面無Neurons/成本字眼（頂欄額度除外）');
// 教學字串抽出粵語檢查（唔俾對照表掩蓋）
const guideHtml = ctx.viewGuide();
ok(!/[唔冇咗嘅啲俾揀撳喺佢哋嚟咁乜晒啦喇囉喎啩嘢嗰啱掣]/.test(guideHtml) &&
   !guideHtml.includes('點按') && !guideHtml.includes('私人界域') && !guideHtml.includes('擂台'),
   '新手教學全書面語、無私人界域擂台');
ok((guideHtml.match(/<p class="narr">/g) || []).length === 9, '新手教學九段');
// 紀事重讀緊湊化：500回合分組摺疊、初始渲染封頂50行、顯示更多、搜尋、展開全文
ctx.S.view = 'game';
ctx.S.hist = { entries: Array.from({ length: 500 }, (_, i) => ({
    n: i + 1, action: '行動' + (i + 1) + (i === 499 ? ' 銀面具人' : ''), snippet: '敘事首句' + (i + 1),
    world_id: 's01', world_name: '潮汐港的無名船', chapter: i < 400 ? Math.floor(i / 50) + 1 : 9 })),
  open: {}, shown: {}, q: '', expanded: null, cache: {}, searchShown: 50 };
const histGroups = ctx.histGroups(ctx.S.hist.entries);
ctx.S.hist.open[histGroups.length - 1] = true;
let histHtml = ctx.viewHistory();
ok(histGroups.length === 9, '紀事按世界+章節分組 (' + histGroups.length + '組)');
ok((histHtml.match(/class="histRow"/g) || []).length === 50,
   '紀事500回合初始渲染封頂50行 (' + (histHtml.match(/class="histRow"/g) || []).length + ')');
ok(histHtml.includes('histHead') && histHtml.includes('顯示更多'), '紀事分組標題+顯示更多');
ctx.histMore(histGroups.length - 1);
ok((els.histList.innerHTML.match(/class="histRow"/g) || []).length === 100, '紀事顯示更多加50行');
ctx.toggleHistGroup(histGroups.length - 1);
ok((els.histList.innerHTML.match(/class="histRow"/g) || []).length === 0, '紀事摺疊後零行');
ctx.histSearch('銀面具人');
ok((els.histList.innerHTML.match(/class="histRow"/g) || []).length === 1 &&
   els.histList.innerHTML.includes('找到 1 回合'), '紀事搜尋過濾');
ctx.histSearch('');
ctx.fetch = async () => ({ ok: true, json: async () => ({ turn: { n: 500, action: '行動500', narrative: '全文第一段。\n\n全文第二段。' } }) });
ctx.S.hist.open[histGroups.length - 1] = true;
await ctx.toggleHistTurn(500);
await new Promise(r => setTimeout(r, 20));
ok(els.histList.innerHTML.includes('全文第一段') && els.histList.innerHTML.includes('histFull'), '紀事撳一行展開全文');
ctx.S.hist = null;
// 登出流程：確認後清cookie回登入畫面，本地存檔保留
ctx.fetch = async () => ({ ok: true, json: async () => ({ ok: true }) });
ctx.S.view = 'game';
await ctx.logout();
ok(ctx.S.view === 'login' && ctx.S.save === null, '登出回登入畫面');
ok(!!ctx.localStorage.store['ddt:save:x'], '登出後本地存檔保留');

// 技能50/背包100擴容
ok(script.includes('/ 50）') && script.includes('/ 100 格）') && script.includes('技能上限為五十個，背包上限為一百格'), '技能50背包100顯示與教學同步');


// 粗體/對白/技能/道具/主角分色渲染 + XSS escape
ctx.S.save = { char_name: 'MKAA', npc_names: ['范拾光', '林道生'], state: { skills: [{ name: '辨潮步' }], items: [{ name: '無字船票' }], options: [], knownChars: ['老鬼'], companions: [], relations: [] } };
const richHtml = ctx.rich('范拾光與林道生看著MKAA握著無字船票，施展辨潮步，遠處**聽泉派**的人說：「走吧。」<script>alert(1)</' + 'script>');
ok(richHtml.includes('<strong>聽泉派</strong>'), '粗體渲染');
ok(richHtml.includes('class="dlg"') && richHtml.includes('「走吧。」'), '對白分色');
ok(richHtml.includes('class="skillName">辨潮步<'), '技能名分色');
ok(richHtml.includes('class="itemName">無字船票<'), '道具名分色');
ok(richHtml.includes('class="heroName">MKAA<'), '主角名分色');
ok(richHtml.includes('class="npcName">范拾光<') && richHtml.includes('class="npcName">林道生<'), 'NPC名分色');
ok(ctx.rich('老鬼笑了。').includes('class="npcName">老鬼<'), '已知角色名分色');
ok(!richHtml.includes('<script>'), 'rich XSS escape');
// 輸入清除 + 浮動掣避讓 CSS/JS
ok(script.includes('S.clearInput=true') && script.includes("cc.textContent='0/500'"), '成功送出清輸入欄+字數歸零');
ok(script.includes('S.pendingAction=action'), '生成失敗保留輸入');
ok(APP_CSS.includes('var(--dockH,98px)') && script.includes("setProperty('--dockH'"), '浮動掣跟輸入高度聯動避讓');
ok(APP_CSS.includes('--dlg:') && APP_CSS.includes('--skill:') && APP_CSS.includes('--item:') && APP_CSS.includes('--npc:'), '三主題分色變數');


// 登入頁移除自定API/教學掣 + BYOK表單(後端保留) + 頂欄額度 + 登出清除token
ctx.S.mode = 'pin'; ctx.S.view = 'login'; ctx.render();
ok(els.app.innerHTML.includes('使用 Cloudflare 登入') && els.app.innerHTML.includes('data-act="startOAuth"')
   && els.app.innerHTML.includes('館主入口') && els.app.innerHTML.includes('id="pin"')
   && els.app.innerHTML.includes('請念開門咒語') && !els.app.innerHTML.includes('輸入 6 位 PIN')
   && !els.app.innerHTML.includes('inputmode="numeric"'),
  '登入頁主打OAuth+PIN收埋館主入口+開門咒語一般鍵盤');
ok(!els.app.innerHTML.includes('使用自己的 Cloudflare API') && !els.app.innerHTML.includes('如何取得 API Key')
   && !els.app.innerHTML.includes('/tutorial-api') && els.app.innerHTML.includes('ko-fi.com/mkaaa'),
  '登入頁已移除自定API及教學掣，Ko-fi保留');
ctx.openByok();
ok(els.app.innerHTML.includes('Account ID') && els.app.innerHTML.includes('byokToken')
   && els.app.innerHTML.includes('驗證並入館') && els.app.innerHTML.includes('存檔只存這部裝置'),
  '自定API表單Account ID+Token+本地存檔說明');
ok(els.app.innerHTML.includes('type="password"'), 'Token欄password');
ctx.localStorage.store['hm_byok'] = JSON.stringify({ account_id: 'a'.repeat(32), token: 'valid-token-1234567890' });
ctx.S.mode = 'byok'; ctx.S.usage = { byok: true }; ctx.renderTop();
ok(APP_JS.includes('ownUsageToday') && APP_JS.includes('約 '), 'BYOK/OAuth頂欄顯示自己額度估算');
ok(APP_JS.includes('usage:r.usage||{oauth:true') && APP_JS.includes('usage:r.usage||{byok:true') && APP_JS.includes('idempotent_replay:!!r.idempotent_replay'), '回合估算欄位前端有接（唔再顯示0）');
await ctx.logout();
ok(ctx.S.mode === 'pin' && ctx.S.view === 'login' && !ctx.localStorage.store['hm_byok'],
  'BYOK登出清除本地token回PIN頁');
ok(script.includes("localStorage.setItem('hm_oauth'") && script.includes("authorization='Bearer '")
   && script.includes("cache:'no-store'") && script.includes('history.replaceState') && !script.includes('/api/oauth/claim'),
   'OAuth blob存localStorage+Authorization header+清fragment，唔經伺服器claim');
ok(script.includes('hm_oauth_diag') && script.includes('oauthDiagText') && script.includes('oauthMemBlob')
   && script.includes('S.loginErr') && script.includes('/oauth/login?t='),
   'OAuth診斷碼顯示+記憶體blob後備+登入錯誤唔靜默');
ctx.localStorage.store['hm_oauth_diag'] = JSON.stringify({ frag: 0, blobLen: 0, storedLen: 0, meStatus: 401, meCode: 'OAUTH-NOCOOKIE', boot: 'me-fail' });
ctx.S.view = 'login'; ctx.S.loginErr = ''; ctx.S.showDiag = false; ctx.render();
ok(!els.app.innerHTML.includes('診斷：'), '未登入/登出後唔顯示OAuth診斷字串');
ctx.S.loginErr = 'Cloudflare 登入交接失敗（OAUTH-ME-401），請重新登入。'; ctx.S.showDiag = true; ctx.render();
ok(els.app.innerHTML.includes('診斷：') && els.app.innerHTML.includes('OAUTH-NOCOOKIE'), '授權失敗先顯示錯誤+診斷');
ctx.S.loginErr = ''; ctx.S.showDiag = false; ctx.location = { search: '?debug=1' }; ctx.render();
ok(els.app.innerHTML.includes('診斷：'), '?debug=1顯示OAuth診斷');
delete ctx.location;
ok(script.includes('Cloudflare 登入已完成，但遊戲載入失敗') && script.includes('idb timeout'),
   'OAuth boot失敗唔靜默回PIN登入+本地儲存逾時fallback');
ok(script.includes('正在入館…') && script.includes('enterOverlay') && script.includes('showEntering')
   && script.includes('hideEntering') && script.includes('正在確認授權…')
   && script.includes('正在讀取你的存檔…') && script.includes('正在推開夢門…')
   && script.includes('勿重複按下登入'),
   'OAuth授權後全屏載入畫面+階段提示');
ok(script.includes('function startOAuth') && script.includes('oauthBusy')
   && script.includes("btn.disabled=true") && script.includes('正在前往授權…')
   && script.includes('ev.persisted'),
   '登入掣按下disabled防重複+bfcache返回回復');
// 第一輪優化/debug 回歸：本地淨化、OAuth合併、雙擊防護、段數文案
{
  const evilDb = { profile: { name: '<b>x</b>', completed_worlds: 'x' }, saves: [{
    id: 'evil1', char_name: '旅人', world_name: '潮汐港', world_id: 's01', turn_count: '9',
    state: { money: '<img src=x onerror=alert(1)>', hp: 'x', skills: {}, items: 'x',
      stats: { body: '<svg>', evil: 'EVILMARKER' }, virtues: { evil: 'EVILMARKER' },
      blob: 'EVILMARKER', train: { x: 'EVILMARKER' }, chapter: 'x', options: 'x' },
    turns: 'x', bookmarks: [{ id: 'bm1', label: 'x', turn_n: '<b>1</b>', state: { money: 'y' } }] }],
    customs: 'x' };
  ctx.sanitizeLocalIds(evilDb);
  const es = evilDb.saves[0];
  ok(es.state.money === 0 && typeof es.state.stats.body === 'number' && Array.isArray(es.state.skills)
     && Array.isArray(es.turns) && es.bookmarks[0].turn_n === 0 && Array.isArray(evilDb.customs)
     && Array.isArray(evilDb.profile.completed_worlds),
     '惡意存檔數值/型別淨化，唔入HTML注入');
  ok(!('blob' in es.state) && !('evil' in es.state.stats) && !('evil' in es.state.virtues)
     && typeof es.state.train.x === 'number', '本地存檔未知欄位白名單丟棄');
  const merged = ctx.mergeLocalDb(
    { profile: { completed_worlds: ['s01'], custom_unlocked: true },
      saves: [{ id: 'a', updated_at: 200 }, { id: 'local-only', updated_at: 100 }], customs: [] },
    { profile: { completed_worlds: ['s02'] },
      saves: [{ id: 'a', updated_at: 100 }, { id: 'cloud-only', updated_at: 100 }], customs: [] });
  const ids = merged.db.saves.map(x => x.id).sort().join();
  ok(ids === 'a,cloud-only,local-only' && merged.db.saves.find(x => x.id === 'a').updated_at === 200
     && merged.db.profile.completed_worlds.length === 2 && merged.dirty,
     'OAuth雲端本地合併取較新+獨有保留+完成清單union');
  const fakeBtn = { disabled: false };
  ok(ctx.guardMutating(fakeBtn, 'undoTurn') && fakeBtn.disabled
     && !ctx.guardMutating({ disabled: false }, 'openSave'),
     '變異操作雙擊防護disable');
  ok(script.includes('6–8 段') && script.includes('8–12 段'), '故事長度段數文案同prompt一致');
  ok(script.includes("S.mode==='byok'||S.mode==='oauth'"), 'OAuth模式本地存檔路徑同BYOK一致');
}

// 第二輪：fragment固定防護、回合中變異守衛、刪除墓碑、引用中自訂世界、逾時
{
  ok(typeof ctx.oauthPendingSet === 'function' && typeof ctx.oauthPendingTake === 'function',
     'OAuth登入意圖標記函數存在');
  if (typeof ctx.oauthPendingSet === 'function') {
    ctx.oauthPendingSet();
    ok(ctx.oauthPendingTake() === true && ctx.oauthPendingTake() === false,
       'OAuth fragment只喺本分頁發起登入後先接受（一次性）');
  }
  ok(script.includes('oauthPendingTake()'), 'fragment ingest檢查登入意圖唔俾連結固定session');
  ctx.S.pendingTurn = true;
  ok(typeof ctx.pendingGuard === 'function' && ctx.pendingGuard('delSave')
     && ctx.pendingGuard('forgetSkill') && !ctx.pendingGuard('go'),
     '回合生成中變異操作守衛（導航放行）');
  ctx.S.pendingTurn = false;
  const tomb = ctx.mergeLocalDb(
    { profile: { completed_worlds: [] }, saves: [], customs: [],
      deleted_saves: [{ id: 'gone', at: 500 }], deleted_customs: [{ id: 'cw-gone', at: 500 }] },
    { profile: { completed_worlds: [] },
      saves: [{ id: 'gone', updated_at: 100 }, { id: '__proto__', updated_at: 100 }],
      customs: [{ id: 'cw-gone', updated_at: 100 }] });
  ok(!tomb.db.saves.some(x => x.id === 'gone') && !tomb.db.customs.length
     && tomb.db.saves.some(x => x.id === '__proto__') && tomb.dirty,
     '刪除墓碑合併唔復活+__proto__ id唔遺失');
  ctx.BYOKDB = { profile: { name: '', gender: '', prologue_done_at: 1, completed_worlds: [],
      advanced_unlocked: true, custom_unlocked: true, last_world_id: '', story_length: 'short' },
    saves: [{ id: 's1', custom_world_id: 'cw1', updated_at: 1, state: {}, turns: [], bookmarks: [] }],
    customs: [{ id: 'cw1', name: '引用界', genre: '其他', brief: 'x'.repeat(30), seed: 'abc' }],
    deleted_saves: [], deleted_customs: [] };
  ctx.S.mode = 'byok';
  let delErr = '';
  try { await ctx.byokApi('/api/custom-worlds/cw1', 'DELETE', {}); } catch (e) { delErr = e.message; }
  ok(!!delErr && ctx.BYOKDB.customs.length === 1, 'BYOK引用中自訂世界刪除被拒唔做孤兒');
  ok(script.includes('AbortController') && script.includes('連線逾時'), '前端fetch逾時唔無限pending');
}

// 第三輪：boot一請求、turn套用回應唔refetch、BYOK壞匯入、OAuth同步失敗提示
{
  ok(script.includes("api('/api/boot')") && !script.includes("api('/api/saves')"),
     'boot/refresh改用/api/boot聚合');
  ok(!script.includes("localSet('latest'"), '本地快照唔再寫無人讀嘅latest副本');
  ctx.S.mode = 'pin'; ctx.S.view = 'game'; ctx.S.pendingTurn = false; ctx.S.reveal = null;
  ctx.S.save = { id: 'x', char_name: '測試旅人', gender: '不透露', world_name: '潮汐港',
    turn_count: 3, realm: 1, realm_name: '入夢',
    state: { money: 10, hp: 42, maxhp: 50, mp: 35, maxmp: 50, injury: '', location: '碼頭', time: '黃昏',
      stats: { body: 10, mind: 11, luck: 1, charm: 10 },
      virtues: { benevolence: 0, wrath: 0, fame: 0, secrecy: 0 },
      skills: [], items: [], companions: [], relations: [], quests: [], reputation: {}, knownChars: [],
      chapter: { worldId: 's01', idx: 1, turnsInWorld: 3, done: false },
      options: ['繼續', '觀察', '交涉', '撤退'], arena: null } };
  ctx.S.turns = [{ n: 3, action: '舊行動', narrative: '舊敘事。', check: {}, consequences: [] }];
  const urls = [];
  const newSave = JSON.parse(JSON.stringify(ctx.S.save)); newSave.turn_count = 4;
  ctx.fetch = async url => { urls.push(String(url));
    if (String(url).includes('/api/version')) return { ok: true, json: async () => ({ version: APP_VERSION }) };
    return { ok: true, json: async () => ({ ok: true, turn_count: 4, usage: { neurons: 1, cap: 8000 },
      save: newSave, turn: { n: 4, action: '新行動', narrative: '新敘事第一段。', check: {}, consequences: [] } }) }; };
  ctx.submitAct('新行動');
  await new Promise(r => setTimeout(r, 80));
  ok(urls.filter(u=>u.includes('/turn')).length === 1 && urls.some(u=>u.includes('/api/version'))
     && ctx.S.turns.filter(t => t.n === 4).length === 1 && ctx.S.save.turn_count === 4,
     'turn成功直接套用save+turn，唔再GET存檔 (urls=' + urls.join(',') + ')');
  ctx.revealAll();
  // BYOK壞匯入唔建槽唔派解鎖
  ctx.S.mode = 'byok'; ctx.S.worlds = [{ id: 's01', starter: true }];
  ctx.BYOKDB = { profile: { name: '旅人', gender: '', prologue_done_at: 1, completed_worlds: [],
      advanced_unlocked: false, custom_unlocked: false, last_world_id: '', story_length: 'short' },
    saves: [], customs: [], deleted_saves: [], deleted_customs: [] };
  let impErr = '';
  try { await ctx.byokApi('/api/saves/import', 'POST', { payload: {
    format: 'ddt-save', version: 1, profile: { completed_worlds: ['w81'], custom_unlocked: true },
    save: { char_name: '壞', world_id: 'x99', custom_world: null, turn_count: 0,
      state: { worldId: 'x99', options: ['繼續'] } }, recent_turns: [], bookmarks: [] } });
  } catch (e) { impErr = e.message; }
  ok(!!impErr && ctx.BYOKDB.saves.length === 0
     && ctx.BYOKDB.profile.completed_worlds.length === 0,
     'BYOK無效世界匯入被拒，唔建壞槽唔派解鎖');
  // OAuth雲端同步失敗唔靜默（提示一次）
  const alerts = []; ctx.alert = m => alerts.push(m);
  ctx.S.mode = 'oauth'; ctx.S.syncErr = false; ctx.S.syncErrShown = false;
  ctx.fetch = async () => ({ ok: false, status: 413, json: async () => ({ error: '存檔太大' }) });
  await ctx.byokPersist(); await ctx.byokPersist();
  ok(ctx.S.syncErr === true && alerts.length === 1, 'OAuth同步失敗有提示且只提示一次');
  ctx.S.mode = 'pin';
}

// 第四輪：長存檔瘦身/書架分頁/profile union/態度顯示/跨分頁鎖
{
  const bigState = { worldId: 's01', money: 5, options: ['繼續'],
    skills: [{ name: '辨潮步' }], items: [{ name: '粗繩', qty: 1 }],
    chapter: { worldId: 's01', idx: 2, turnsInWorld: 30, turnsInChapter: 3, done: false, version: 12 } };
  const db = { profile: {}, customs: [], saves: [{
    id: 'long1', char_name: '長篇旅人', world_name: '潮汐港', world_id: 's01',
    turn_count: 30, state: bigState,
    turns: Array.from({ length: 30 }, (_, i) => ({ n: i + 1, action: '行動' + (i + 1),
      narrative: '第' + (i + 1) + '回合首句。後續內容繼續。', check: {}, consequences: [],
      state: bigState })),
    bookmarks: Array.from({ length: 60 }, (_, i) => ({ id: 'bm' + i, label: '籤' + i,
      turn_n: 1, state: bigState, summary: '' })) }] };
  ctx.sanitizeLocalIds(db);
  const sv = db.saves[0];
  ok(sv.turns.filter(t => t.state).length === 12
     && sv.turns[0].meta && sv.turns[0].meta.chapter === 2
     && sv.turns[0].meta.snippet.includes('首句')
     && sv.bookmarks.length === 50 && sv.bookmarks[0].label === '籤10',
     '長存檔只留最近12回合快照+meta，書籤保留最新50');
  const cloudSv = JSON.parse(JSON.stringify(sv));
  ctx.pruneTurnSnapshots(cloudSv, 3);
  ok(cloudSv.turns.filter(t => t.state).length === 3, 'OAuth雲端快照只留最近3回合');
  ok(!('state' in ctx.byokMeta(sv)) && ctx.byokMeta(sv).id === 'long1',
     '書架列表metadata-only唔帶完整state');
  ctx.S.profile = { completed_worlds: [], custom_unlocked: false };
  ctx.S.saves = Array.from({ length: 35 }, (_, i) => ({ id: 'sv' + i, char_name: '旅人' + i,
    world_name: '潮汐港', turn_count: i, realm: 1, note: '', updated_at: Date.now() }));
  ctx.S.shelfShown = 30;
  const shelfHtml = ctx.viewShelf();
  ok((shelfHtml.match(/續玩/g) || []).length === 30 && shelfHtml.includes('顯示更多存檔'),
     '書架分頁渲染30+顯示更多');
  ctx.S.customs = Array.from({ length: 35 }, (_, i) => ({ id: 'cw' + i, name: '界' + i,
    genre: '其他', brief: '簡介' }));
  ctx.S.customShown = 30; ctx.S.save = null;
  const customHtml = ctx.viewCustom();
  ok((customHtml.match(/>開局</g) || []).length === 30 && customHtml.includes('顯示更多自訂世界'),
     '自訂世界分頁渲染30+顯示更多');
  const profDb = { profile: { name: '旅人', completed_worlds: ['s01'],
    endings: { s01: [{ id: 'ending-a', name: '甲結局' }] }, custom_unlocked: false } };
  ctx.mergeTurnProfile(profDb, { name: '旅人', completed_worlds: ['s02'],
    endings: { s01: [{ id: 'ending-b', name: '乙結局' }] }, custom_unlocked: true });
  ok(profDb.profile.completed_worlds.length === 2
     && profDb.profile.endings.s01.length === 2 && profDb.profile.custom_unlocked,
     '回合profile套用union收藏唔覆寫其他分頁進度');
  ctx.S.save = { id: 'x', char_name: '旅人', gender: '不透露', world_name: '潮汐港',
    turn_count: 5, realm: 1, realm_name: '入夢',
    state: { money: 0, hp: 50, maxhp: 50, mp: 50, maxmp: 50, companions: [], relations: [],
      knownChars: ['甲'], chapter: { worldId: 's01', idx: 1 },
      charStates: { 's01|甲': { attitude: 42, event: '救了他一命', turn: 4 },
        'w01|乙': { attitude: -90, event: '別界舊事', turn: 1 } } } };
  const peopleHtml = ctx.viewPeople();
  ok(peopleHtml.includes('此界人物態度') && peopleHtml.includes('+42')
     && !peopleHtml.includes('-90'), '人物頁顯示此界態度唔串界');
  ok(script.includes('navigator.locks') && script.includes('reloadByokDbIfNewer')
     && script.includes('replaceTurnSection') && script.includes('base_turn_count'),
     '跨分頁鎖+重讀/reveal局部更新/冪等base綁定已接入');
}

// 版本號：事務抽屜右下角細字，語意化版本 vX.Y.Z（唔再用年月日）
ok(/class="verTag">v\d+\.\d+\.\d+</.test(APP_JS) && APP_CSS.includes('.drawer .verTag'),
   '事務抽屜右下角有語意化版本號');
ok(!/v\d{8}\.\d+/.test(APP_JS), '版本號唔再用年月日格式');
ok(APP_JS.includes('v' + APP_VERSION) && APP_JS.includes("APP_VERSION='" + APP_VERSION + "'"), '版本號=APP_VERSION單一來源');
ok(APP_JS.includes("checkForUpdate") && APP_JS.includes('/api/version?ts=')
   && APP_JS.includes('有新版本，請重載遊戲') && APP_JS.includes('稍後再說')
   && APP_JS.includes('hm_action_draft') && APP_JS.includes('proceedSubmitAct'),
   '新版本通知：送出前查版本+重載/稍後+草稿保留');
ctx.S.updateVersion='9.9.9';ctx.S.updatePendingAction=null;ctx.renderLayers();
ok(els.layers.innerHTML.includes('有新版本，請重載遊戲') && els.layers.innerHTML.includes('v9.9.9')
   && els.layers.innerHTML.includes('data-act="reloadUpdate"') && els.layers.innerHTML.includes('data-act="dismissUpdate"'),
   '新版本通知彈窗渲染');
ctx.S.updateVersion='';ctx.renderLayers();
ctx.localStorage.setItem('hm_action_draft',JSON.stringify({saveId:ctx.S.save?ctx.S.save.id:'',text:'草稿行動',t:Date.now()}));
ok(ctx.readActionDraft()==='草稿行動','行動草稿可讀回恢復');
ok(APP_JS.includes('🌙 墨色、☀️ 宣紙、⭐️ 青灰') && !APP_JS.includes('🌙 夜'), '教學主題名墨色/宣紙/青灰');
ok(APP_CSS.includes('overflow-wrap:anywhere'), '長字串overflow-wrap唔橫溢');

// 登入頁：私隱/條款提示（新頁開啟）+ 免費防騙小字
ctx.S.view = 'login'; ctx.S.loginErr = ''; ctx.render();
ok(els.app.innerHTML.includes('登入即表示同意')
   && els.app.innerHTML.includes('href="https://dreamtavern.party/privacy" target="_blank" rel="noopener noreferrer"')
   && els.app.innerHTML.includes('href="https://dreamtavern.party/terms" target="_blank" rel="noopener noreferrer"'),
   '登入掣下方私隱政策/使用條款連結新頁開啟');
ok(els.app.innerHTML.includes('本遊戲免費遊玩，除自願打賞外，館主並無其他收費渠道，敬請提防受騙。'),
   '登入頁底部免費防騙小字');

// 本地快照唔造假書籤 state；summary 由 pendingNotes 重建
ctx.S.save = { id: 'x1', char_name: '旅人', gender: '不透露', note: '', world_id: 's01',
  custom_world_id: null, turn_count: 3,
  state: { worldId: 's01', chapter: { worldId: 's01' }, memory: { pendingNotes: ['甲事', '乙事'] } } };
ctx.S.turns = [{ n: 3, action: '行', narrative: '文', check: {}, consequences: [] }];
ctx.S.bookmarks = [{ label: '舊書籤', turn_n: 1 }];
ctx.S.customs = []; ctx.S.profile = { name: '旅人', gender: '', completed_worlds: [], endings: {} };
const lp = ctx.localPayload();
ok(lp.bookmarks_omitted === true && lp.bookmarks.length === 0
   && lp.save.summary === '甲事 乙事' && lp.recent_turns[0].state === ctx.S.save.state,
   '本地快照書籤省略唔造假+summary重建');
ok(APP_JS.includes('結局收藏') && APP_JS.includes('endingsOf'), '圖鑑結局收藏顯示');
ok(!APP_JS.includes('玩法 ·') , '狀態欄隱藏玩法指標唔劇透');

// 第四輪：無障礙/窄屏/死碼
{
  const { APP_CSS: css } = await import('../src/static.js');
  ok(!css.includes('.loreToc') && !css.includes('.charRow') && !css.includes('.affair')
     && !APP_JS.includes('detailTab'), '死CSS/殘留狀態已清');
  ok(css.includes('prefers-reduced-motion') && css.includes(':focus-visible')
     && css.includes('.pill{min-width:0') && css.includes('.row>*{min-width:0}'),
     'reduced-motion/focus-visible/窄屏溢出守衛');
  // 青灰主題 mut/goldink 對 card 對比 >= 4.5
  const fog = css.match(/data-theme="fog"\]\{([^}]*)\}/)[1];
  const varOf = n => fog.match(new RegExp('--' + n + ':(#[0-9a-f]{6})'))[1];
  const lum = h => { const c = [1,3,5].map(i => parseInt(h.slice(i,i+2),16)/255)
    .map(x => x <= 0.03928 ? x/12.92 : ((x+0.055)/1.055)**2.4);
    return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2]; };
  const cr = (a,b) => (Math.max(lum(a),lum(b))+0.05)/(Math.min(lum(a),lum(b))+0.05);
  ok(cr(varOf('mut'), varOf('card')) >= 4.5 && cr(varOf('goldink'), varOf('card')) >= 4.5
     && cr(varOf('red'), varOf('card')) >= 4.5,
     '青灰主題文字對比>=4.5 (mut ' + cr(varOf('mut'),varOf('card')).toFixed(2) + ')');
  ok((APP_JS.match(/<label for=/g) || []).length >= 14
     && APP_JS.includes('aria-label="搜尋世界"') && APP_JS.includes('aria-label="寫下你的行動或按選項抉擇"') && APP_JS.includes('placeholder="寫下你的行動或按選項抉擇"')
     && APP_JS.includes('role="alert"'), 'label關聯+搜尋/行動aria+錯誤live region');
  ok(APP_JS.includes('<button type="button" class="cardHead" aria-expanded=')
     && APP_JS.includes('role="dialog" aria-modal="true"'),
     '狀態卡掣aria-expanded+面板dialog角色');
  // Esc 關最上層：aa > optSheet > panel > drawer
  ctx.S.drawer = true; ctx.S.panel = 'storyset'; ctx.S.aaOpen = true; ctx.S.optSheet = false;
  ok(ctx.closeTopLayer() && !ctx.S.aaOpen && ctx.S.panel === 'storyset', 'Esc先關字號面板');
  ok(ctx.closeTopLayer() && !ctx.S.panel && ctx.S.drawer, 'Esc再關面板');
  ok(ctx.closeTopLayer() && !ctx.S.drawer, 'Esc最後關選單');
  ok(!ctx.closeTopLayer(), '無層時Esc無動作');
  ctx.render();
  ok(els.topbar.innerHTML.includes('aria-label="字號與行距" aria-expanded="false"')
     && els.topbar.innerHTML.includes('aria-label="事務選單" aria-expanded="false"'),
     '頂欄掣aria-expanded同步');
}

// 選項持久化：重載清洗唔洗走選項/已知角色/已完成世界；舊存檔選項已空由最後回合快照恢復
{
  const mkState = opts => ({ worldId: 's01', money: 0, options: opts,
    knownChars: ['范拾光', '林道生'], completedWorlds: ['s02'],
    chapter: { worldId: 's01', idx: 1, turnsInWorld: 4, turnsInChapter: 4, done: false, version: 12 } });
  const db1 = { profile: {}, customs: [], saves: [{ id: 'opt1', char_name: '旅人',
    world_id: 's01', turn_count: 4, state: mkState(['去武館', '觀察', '交涉', '撤退']),
    turns: [{ n: 4, action: '行', narrative: '文。', check: {}, consequences: [],
      state: mkState(['去武館', '觀察', '交涉', '撤退']) }], bookmarks: [] }] };
  ctx.sanitizeLocalIds(db1);
  ok(JSON.stringify(db1.saves[0].state.options) === JSON.stringify(['去武館', '觀察', '交涉', '撤退'])
     && db1.saves[0].state.knownChars.length === 2
     && db1.saves[0].state.completedWorlds.length === 1,
     '重載清洗保留選項/已知角色/已完成世界');
  const db2 = { profile: {}, customs: [], saves: [{ id: 'opt2', char_name: '旅人',
    world_id: 's01', turn_count: 4, state: mkState([]),
    turns: [{ n: 4, action: '行', narrative: '文。', check: {}, consequences: [],
      state: mkState(['恢復選項甲', '恢復選項乙']) }], bookmarks: [] }] };
  ctx.sanitizeLocalIds(db2);
  ok(JSON.stringify(db2.saves[0].state.options) === JSON.stringify(['恢復選項甲', '恢復選項乙']),
     '舊存檔選項已空由最後回合快照恢復');
  ok(ctx.byokTurnPublic(db2.saves[0].turns[0]).options.length === 2,
     '本地回合公開帶選項供重入恢復');
}

console.log(fail ? `frontend-extra FAIL (${fail})` : 'frontend-extra ALL PASS');
console.log(fail ? `frontend FAIL (${fail})` : 'frontend ALL PASS');
process.exit(fail ? 1 : 0);
