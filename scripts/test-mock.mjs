// Mock 後端全流程驗證（假 D1 + 假 AI，零額度）。
import worker from '../src/index.js';

const tables = { saves: [], turns: [], bookmarks: [], custom_worlds: [], usage: [], login_attempts: [], profile: [] };
let turnSeq = 0;
function stmt(sql, args = []) {
  return {
    bind(...a) { return stmt(sql, a); },
    async run() { exec(sql, args); return { success: true }; },
    async first() { return query(sql, args)[0] || null; },
    async all() { return { results: query(sql, args) }; },
  };
}
function parseInsert(sql, args) {
  const m = sql.match(/INSERT INTO (\w+)\(([^)]+)\) VALUES\(([^)]+)\)/);
  const cols = m[2].split(',').map(s => s.trim());
  const vals = m[3].split(',').map(s => s.trim());
  const row = {}; let ai = 0;
  cols.forEach((c, i) => { row[c] = vals[i] === '?' ? args[ai++] : (vals[i] === 'NULL' ? null : Number(vals[i])); });
  return { table: m[1], row };
}
function exec(sql, args) {
  sql = sql.replace(/\s+/g, ' ').trim();
  if (/^(CREATE|ALTER)/.test(sql)) return;
  if (sql.startsWith('INSERT INTO usage')) {
    const r = tables.usage.find(x => x.day === args[0]);
    if (r) { r.neurons += args[1]; r.calls += 1; } else tables.usage.push({ day: args[0], neurons: args[1], calls: 1 });
    return;
  }
  if (sql.startsWith('INSERT INTO profile')) {
    const { row } = parseInsert(sql, args);
    const ex = tables.profile.find(x => x.id === 1);
    if (ex) Object.assign(ex, row); else tables.profile.push({ name: '', gender: '', prologue_done_at: 0, completed_worlds_json: '[]', last_world_id: '', ...row });
    return;
  }
  if (sql.startsWith('INSERT INTO login_attempts')) {
    const ex = tables.login_attempts.find(x => x.ip === args[0]);
    if (ex) { ex.fails = args[3]; ex.locked_until = args[4]; }
    else tables.login_attempts.push({ ip: args[0], fails: args[1], locked_until: args[2] });
    return;
  }
  if (sql.startsWith('INSERT INTO')) {
    const { table, row } = parseInsert(sql, args);
    if (table === 'turns') row.id = ++turnSeq;
    tables[table].push(row); return;
  }
  if (sql.startsWith('UPDATE saves SET state_json=?, summary=?, turn_count=?')) {
    const s = tables.saves.find(x => x.id === args[4]);
    Object.assign(s, { state_json: args[0], summary: args[1], turn_count: args[2], updated_at: args[3] }); return;
  }
  if (sql.startsWith('UPDATE saves SET state_json=?, updated_at=?')) {
    const s = tables.saves.find(x => x.id === args[2]);
    Object.assign(s, { state_json: args[0], updated_at: args[1] }); return;
  }
  if (sql.startsWith('UPDATE saves SET note=?')) { tables.saves.find(x => x.id === args[1]).note = args[0]; return; }
  if (sql.startsWith('UPDATE saves SET world_id=?, custom_world_id=NULL, state_json=?')) {
    const s = tables.saves.find(x => x.id === args[4]);
    Object.assign(s, { world_id: args[0], custom_world_id: null, state_json: args[1], summary: args[2], turn_count: 0, updated_at: args[3] }); return;
  }
  if (sql.startsWith('UPDATE saves SET world_id=?')) {
    const s = tables.saves.find(x => x.id === args[1]); s.world_id = args[0]; s.custom_world_id = null; return;
  }
  if (sql.startsWith('UPDATE custom_worlds')) {
    const c = tables.custom_worlds.find(x => x.id === args[9]);
    const cols = ['name','intro','genre','doc','event_freq','time_system','protagonist_card','npc_cards_json','updated_at'];
    cols.forEach((k, i) => c[k] = args[i]); return;
  }
  let m;
  if ((m = sql.match(/^DELETE FROM (\w+) WHERE save_id=\? AND n>\?/))) {
    tables[m[1]] = tables[m[1]].filter(x => !(x.save_id === args[0] && x.n > args[1])); return;
  }
  if ((m = sql.match(/^DELETE FROM (\w+) WHERE save_id=\? AND n=\?/))) {
    tables[m[1]] = tables[m[1]].filter(x => !(x.save_id === args[0] && x.n === args[1])); return;
  }
  if ((m = sql.match(/^DELETE FROM (\w+) WHERE save_id=\?/))) {
    tables[m[1]] = tables[m[1]].filter(x => x.save_id !== args[0]); return;
  }
  if ((m = sql.match(/^DELETE FROM (\w+) WHERE id=\?/))) {
    tables[m[1]] = tables[m[1]].filter(x => x.id !== args[0]); return;
  }
  if (sql.startsWith('DELETE FROM login_attempts')) {
    tables.login_attempts = tables.login_attempts.filter(x => x.ip !== args[0]); return;
  }
  throw new Error('mock exec unhandled: ' + sql);
}
function query(sql, args) {
  sql = sql.replace(/\s+/g, ' ').trim();
  if (sql.includes('FROM usage')) return tables.usage.filter(x => x.day === args[0]);
  if (sql.includes('FROM login_attempts')) return tables.login_attempts.filter(x => x.ip === args[0]);
  if (sql.includes('FROM profile')) return tables.profile;
  if (sql.startsWith('SELECT id FROM saves')) return [...tables.saves].sort((a, b) => b.updated_at - a.updated_at);
  if (sql.startsWith('SELECT * FROM saves')) return tables.saves.filter(x => x.id === args[0]);
  if (sql.startsWith('SELECT name FROM custom_worlds')) return tables.custom_worlds.filter(x => x.id === args[0]);
  if (sql.startsWith('SELECT * FROM custom_worlds WHERE')) return tables.custom_worlds.filter(x => x.id === args[0]);
  if (sql.startsWith('SELECT * FROM custom_worlds')) return tables.custom_worlds;
  if (sql.includes('FROM turns') && sql.includes('n<>?'))
    return tables.turns.filter(x => x.save_id === args[0] && x.n !== args[1]).sort((a, b) => b.n - a.n).slice(0, 3);
  if (sql.includes('FROM turns') && sql.includes('AND n=?'))
    return tables.turns.filter(x => x.save_id === args[0] && x.n === args[1]);
  if (sql.includes('FROM turns') && sql.includes('AND n<?'))
    return tables.turns.filter(x => x.save_id === args[0] && x.n < args[1]).sort((a, b) => b.n - a.n).slice(0, args[2]);
  if (sql.includes('FROM turns') && sql.includes('LIMIT ?'))
    return tables.turns.filter(x => x.save_id === args[0]).sort((a, b) => b.n - a.n).slice(0, args[1]);
  if (sql.includes('FROM turns')) return tables.turns.filter(x => x.save_id === args[0]).sort((a, b) => a.n - b.n);
  if (sql.includes('FROM bookmarks') && sql.includes('WHERE id=?'))
    return tables.bookmarks.filter(x => x.id === args[0] && x.save_id === args[1]);
  if (sql.includes('FROM bookmarks')) return tables.bookmarks.filter(x => x.save_id === args[0]);
  throw new Error('mock query unhandled: ' + sql);
}
const DB = { prepare: sql => stmt(sql), batch: async ss => { for (const s of ss) await s.run(); } };

function aiResult(action) {
  const base = { narrative: '你按計劃行事，局勢起了變化，旁人目光跟住你移動，下一幕已經逼近。'.repeat(3),
    options: ['繼續', '觀察', '交涉', '撤退'],
    check: { stat: '心智', skill: '', difficulty: '中', result: '成功', reason: '做法具體' },
    deltas: { money: 0, hp: 0, mp: 0, stats: {}, virtues: {}, reputation: {} },
    items_add: [], items_remove: [], skills_add: [], skills_used: [], relations: [],
    characters_met: [], companions_add: [], quests: [], milestone: { chapter_complete: false, note: '' },
    location: '', time: '', consequences: [], memory_note: '' };
  if (action.includes('NOSOURCE')) {
    base.skills_add = [{ name: '絕世神功', rarity: '傳說' }];
    base.items_add = [{ name: '神器寶劍', qty: 1, rarity: '傳說' }];
    base.deltas.virtues = { benevolence: 99, wrath: -99 };
  }
  if (action.includes('LEARN')) {
    base.skills_add = [{ name: '辨潮步', source: '學藝', rarity: '普通', mp_cost: 5 }];
    base.items_add = [{ name: '粗繩', qty: 1, source: '拾取', rarity: '普通' }];
    base.deltas.money = 300;
  }
  if (action.includes('MILESTONE')) { base.milestone = { chapter_complete: true, note: '目標達成' }; base.deltas.money = 300; }
  return base;
}
const env = { DB, GAME_PIN: '000000', SESSION_SECRET: 'mock-secret', MODEL: 'mock', DAILY_NEURON_CAP: '8000',
  AI: { run: async (model, opts) => {
    const user = opts.messages[opts.messages.length - 1].content;
    const action = (user.match(/【玩家行動】([^\n]*)/) || [])[1] || '';
    return { response: JSON.stringify(aiResult(action)), usage: { neurons: 35, prompt_tokens: 2000, completion_tokens: 600 } };
  } } };

let cookie = '';
async function call(path, method = 'GET', body) {
  const res = await worker.fetch(new Request('https://x' + path, { method,
    headers: { 'content-type': 'application/json', cookie },
    body: body ? JSON.stringify(body) : undefined }), env);
  const sc = res.headers.get('set-cookie');
  if (sc) cookie = sc.split(';')[0];
  const text = await res.text();
  let j; try { j = JSON.parse(text); } catch { j = { text }; }
  return { status: res.status, j };
}
let fail = 0;
const ok = (cond, label) => { console.log((cond ? 'PASS ' : 'FAIL ') + label); if (!cond) fail++; };

ok((await call('/api/worlds')).status === 401, '未登入401');
ok((await call('/api/login', 'POST', { pin: '999999' })).status === 401, '錯PIN401');
ok((await call('/api/login', 'POST', { pin: '000000' })).status === 200, '登入');
await call('/api/profile/prologue', 'POST', { name: '測試旅人', gender: '不透露' });

const detail = await call('/api/worlds/s01');
ok(detail.j.bible.char_count >= 10000, 's01世界觀字數>=10000 (' + detail.j.bible.char_count + ')');
ok(detail.j.bible.characters.length === 20, 's01角色20');
ok(detail.j.bible.mainline.length === 3, 's01主線三章');

const adv = await call('/api/saves', 'POST', { world_id: 'w01', char_name: '測試旅人', gender: '不透露' });
ok(adv.status === 403, '未完成起始世界開進階被拒403');
const cw = await call('/api/custom-worlds', 'POST', { name: '測試界', doc: '世界觀'.repeat(50) });
const cust = await call('/api/saves', 'POST', { custom_world_id: cw.j.id, char_name: '測試旅人' });
ok(cust.status === 403, '未完成起始世界開自訂被拒403');

const created = await call('/api/saves', 'POST', { world_id: 's01', char_name: '測試旅人', gender: '不透露',
  stats: [16,16,16,16], skill: '神功', item: '神器', background: '王子' });
ok(created.status === 200, '起始世界開局');
const saveId = created.j.id;
let st = created.j.save.state;
ok(st.skills.length === 0 && st.items.length === 0 && st.money === 0, '新角色零技能空背包零界幣（忽略傳入設定）');
ok(st.stats.body === 10 && st.stats.mind === 10 && st.stats.luck === 0 && st.stats.charm === 10, '四維10/10/0/10');
ok(st.virtues.benevolence === 0 && st.hp === 50 && st.mp === 50, '仁德戾氣名聲隱秘0，夢氣夢識50');

let r = await call(`/api/saves/${saveId}/turn`, 'POST', { action: 'NOSOURCE 我宣告學會絕世神功執到神器' });
let got = await call(`/api/saves/${saveId}`);
st = got.j.save.state;
ok(st.skills.length === 0 && st.items.length === 0, '無來源技能道具被拒');
ok(got.j.turns.at(-1).consequences.join('').includes('不構成來源'), '後果清單講明無來源');
ok(st.virtues.benevolence === 5 && st.virtues.wrath === -5, '仁德戾氣每回合clamp±5');

r = await call(`/api/saves/${saveId}/turn`, 'POST', { action: 'LEARN 跟船工學辨潮步，拾起粗繩' });
got = await call(`/api/saves/${saveId}`); st = got.j.save.state;
ok(st.skills.length === 1 && st.skills[0].source === '學藝', '有來源技能授予入DB');
ok(st.items.length === 1 && st.items[0].source === '拾取', '有來源物品授予入DB');

r = await call(`/api/saves/${saveId}/skills/forget`, 'POST', { name: '辨潮步' });
ok(r.j.state.skills.length === 0, '忘記技能');
r = await call(`/api/saves/${saveId}/items/drop`, 'POST', { name: '粗繩', qty: 'all' });
ok(r.j.state.items.length === 0, '丟掉物品');

// 章節推進：每回合最多一章，結局要該界>=12回合
let completed = null;
for (let i = 0; i < 14 && !completed; i++) {
  r = await call(`/api/saves/${saveId}/turn`, 'POST', { action: 'MILESTONE 完成章節目標' });
  if (r.j.completed) completed = r.j.completed;
  got = await call(`/api/saves/${saveId}`); st = got.j.save.state;
  if (i === 0) ok(st.chapter.idx === 2, '第一回合只推進一章（入局→轉折）');
  if (i === 1) ok(st.chapter.idx === 3, '第二回合推進到結局章');
  if (i === 2) ok(!st.chapter.done && st.chapter.turnsInWorld < 12, '未夠12回合結局被hold');
}
ok(!!completed && completed.world_id === 's01', '完成起始世界');
ok(completed.advanced_unlocked === true, '進階解鎖通知');
const prof = await call('/api/profile');
ok(prof.j.profile.advanced_unlocked && prof.j.profile.completed_worlds.includes('s01'), 'profile completed_worlds');

const trav = await call(`/api/saves/${saveId}/travel`, 'POST', { world_id: 'w01' });
ok(trav.status === 200, '解鎖後跨界進階成功');
got = await call(`/api/saves/${saveId}`); st = got.j.save.state;
ok(st.worldId === 'w01' && st.chapter.idx === 1 && st.chapter.turnsInWorld === 0, '跨界章節重置');

// 舊存檔 migrate
tables.saves.push({ id: 'old1', note: '', world_id: 's02', custom_world_id: null, char_name: '舊旅人',
  gender: '男', background: '', opening: '', summary: '', turn_count: 20, created_at: 1, updated_at: 2,
  state_json: JSON.stringify({ worldId: 's02', money: 60, hp: 70, maxhp: 80,
    stats: { body: 12, mind: 9, luck: 8, bond: 14 },
    skills: [{ name: '引氣訣', level: 3 }], items: [{ name: '溫玉簡', qty: 1, slot: '底牌' }],
    companions: [], relations: [], quests: [], reputation: {}, location: '山門', time: '第一日', options: [] }) });
got = await call('/api/saves/old1'); st = got.j.save.state;
ok(st.stats.charm === 14 && st.stats.bond === undefined, '舊身心運緣migrate魅力');
ok(st.virtues && st.virtues.fame === 0 && st.mp === 50, '舊存檔補仁德戾氣名聲隱秘+夢識');
ok(st.skills[0].source === '舊存檔' && st.items[0].name === '溫玉簡', '舊技能物品保留');

// 回合分批載入
let page = await call(`/api/saves/${saveId}?limit=2`);
ok(page.j.turns.length === 2 && page.j.has_more === true, '回合分批：最新2回合+has_more');
let earlier = await call(`/api/saves/${saveId}?limit=2&before=${page.j.oldest_n}`);
ok(earlier.j.turns.length === 2 && earlier.j.turns.at(-1).n < page.j.oldest_n, '載入更早回合');

// 夢門隨機派界：只出起始、唔重複上一界、唔郁進行中存檔
const beforeWorld = (await call(`/api/saves/${saveId}`)).j.save.state.worldId;
tables.profile[0].last_world_id = 's02';
let allStarter = true, noRepeat = true;
for (let i = 0; i < 30; i++) {
  const prop = await call('/api/start/propose', 'POST', {});
  if (!prop.j.world.starter || !/^s\d+$/.test(prop.j.world.id)) allStarter = false;
  if (prop.j.world.id === 's02') noRepeat = false;
  if (!prop.j.world.chapter1 || !prop.j.world.chapter1.goal) allStarter = false;
}
ok(allStarter, '隨機派界只出14起始世界+主線第一章');
ok(noRepeat, '隨機派界唔重複上一界');
ok((await call(`/api/saves/${saveId}`)).j.save.state.worldId === beforeWorld, '派界唔郁進行中存檔');

// 重置遊戲：隨機起始、清零、解鎖保留、固定開場4選項
tables.profile[0].last_world_id = 's03';
const rst = await call(`/api/saves/${saveId}/reset`, 'POST', {});
ok(rst.status === 200 && rst.j.world.starter && rst.j.world.id !== 's03', '重置隨機派起始世界（唔重複上一界）');
got = await call(`/api/saves/${saveId}`); st = got.j.save.state;
ok(got.j.save.turn_count === 0 && st.skills.length === 0 && st.items.length === 0 && st.money === 0, '重置清零零技能空背包');
ok(got.j.turns.length === 1 && got.j.save.state.options.length === 4, '重置固定開場+4起始選項');
ok((await call('/api/profile')).j.profile.advanced_unlocked === true, '重置保留進階解鎖');
ok((await call('/api/profile')).j.profile.last_world_id === rst.j.world.id, 'profile記錄上一界');
const rst2 = await call(`/api/saves/${saveId}/reset`, 'POST', { world_id: 's05' });
ok(rst2.status === 200 && rst2.j.world.id === 's05', '自己揀起始世界重置');

const worlds = await call('/api/worlds');
ok(worlds.j.count === 95 && worlds.j.advanced_unlocked, '95界+解鎖狀態');
console.log(fail ? `mock FAIL (${fail})` : 'mock ALL PASS');
process.exit(fail ? 1 : 0);
