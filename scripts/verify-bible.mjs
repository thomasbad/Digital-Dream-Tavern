// 世界聖經 verifier：95界字數/50角色/deterministic/查重/context長度。
import { createHash } from 'node:crypto';
import { WORLDS } from '../src/worlds.js';
import { getWorldBible, bibleContext, __clearBibleCache, getCustomBible, genderOfName, judgeWorldEnding } from '../src/bible.js';

let fail = 0;
const counts = [], hashes = new Set();
let maxDup = 0, totalChars = 0, maxContext = 0;
for (const w of WORLDS) {
  const b = getWorldBible(w);
  counts.push(b.charCount); totalChars += b.characters.length;
  if (b.charCount < 10000) { console.error(`FAIL ${w.id} ${w.name} 字數 ${b.charCount} < 10000`); fail++; }
  if (b.characters.length !== 50) { console.error(`FAIL ${w.id} 角色 ${b.characters.length} != 50`); fail++; }
  if (new Set(b.characters.map(c => c.name)).size !== 50) { console.error(`FAIL ${w.id} 角色名重複`); fail++; }
  for (const c of b.characters) {
    if (!['男','女'].includes(c.gender)) { console.error(`FAIL ${w.id} ${c.name} 無 gender`); fail++; }
    // 明顯男女名必須同 gender 一致（中性名 hash 定性/標誌NPC跟立繪除外不查）
    const g = genderOfName(c.name);
    const iconic = c === (b.characters.find(x => x.mainline.includes('引路人')) || b.characters[0]);
    if (!iconic && g !== c.gender) { console.error(`FAIL ${w.id} ${c.name} 名性別${g} != ${c.gender}`); fail++; }
    if (c.gender === '女' && c.role === '神父') { console.error(`FAIL ${w.id} ${c.name} 女神父`); fail++; }
    if (c.gender === '男' && (c.role === '媒婆' || c.role === '宮女總管')) { console.error(`FAIL ${w.id} ${c.name} 男${c.role}`); fail++; }
    for (const f of ['desire','fear','speech','manner','bottomLine','weakness','signature','startRelation'])
      if (!c[f]) { console.error(`FAIL ${w.id} ${c.name} 缺性格欄 ${f}`); fail++; }
    if (!(c.age >= 18 && c.age <= 80)) { console.error(`FAIL ${w.id} ${c.name} 年齡 ${c.age}`); fail++; }
    if (!Array.isArray(c.relations) || c.relations.length !== 2) { console.error(`FAIL ${w.id} ${c.name} 關係網 != 2`); fail++; }
    for (const rel of c.relations || []) {
      if (!b.characters.some(x => x.name === rel.name) || rel.name === c.name || !rel.type)
        { console.error(`FAIL ${w.id} ${c.name} 關係引用無效 ${rel.name}`); fail++; }
    }
  }
  if (b.places.length < (w.starter ? 12 : 8)) { console.error(`FAIL ${w.id} 地點 ${b.places.length}`); fail++; }
  if (b.mainline.length !== 12) { console.error(`FAIL ${w.id} 主線 != 12`); fail++; }
  for (const ch of b.mainline) for (const n of ch.keyCharacters)
    if (!b.characters.some(c => c.name === n)) { console.error(`FAIL ${w.id} 主線關鍵人物 ${n} 不在名錄`); fail++; }
  if (!b.fullText.includes(w.hook) || !b.fullText.includes(w.rule) || !b.fullText.includes(w.cost)) {
    console.error(`FAIL ${w.id} hook/rule/cost 未入文`); fail++;
  }
  const hash = createHash('sha256').update(b.fullText).digest('hex');
  if (hashes.has(hash)) { console.error(`FAIL ${w.id} 文本與他界相同`); fail++; }
  hashes.add(hash);
  const sentences = b.fullText.split(/[。！？；\n]/).map(s => s.trim()).filter(s => s.length >= 8);
  const dup = sentences.length - new Set(sentences).size;
  const ratio = sentences.length ? dup / sentences.length : 0;
  if (ratio > maxDup) maxDup = ratio;
  if (ratio >= 0.02) { console.error(`FAIL ${w.id} 重複句比例 ${(ratio * 100).toFixed(2)}%`); fail++; }
  const ctx = bibleContext(w, { chapterIdx: 7, location: b.places[1].name, action: '去找' + b.characters[5].name, knownNames: [b.characters[6].name] });
  if (ctx.length > maxContext) maxContext = ctx.length;
  if (ctx.length > 2600) { console.error(`FAIL ${w.id} context ${ctx.length} > 2600`); fail++; }
  if (!ctx.includes('慾望：') || !ctx.includes('招牌：') || !ctx.includes('關係網：')) { console.error(`FAIL ${w.id} context 缺角色卡欄位`); fail++; }
  const sys = b.systems;
  if (!sys?.playStyle?.type || !sys.playStyle.metric || sys.taboos.length !== 3
    || !sys.resourceCycle.valuable || !sys.timePressure.cycle
    || sys.factions.length < 3 || sys.factions.length > 5
    || sys.events.length !== 12 || sys.endings.length !== 12
    || new Set(sys.endings.map(e => e.id)).size !== 12
    || new Set(sys.endings.map(e => e.name)).size !== 12)
    { console.error(`FAIL ${w.id} 世界系統欄位不齊`); fail++; }
  for (const f of sys.factions)
    if (!sys.factions.some(x => x.name === f.rival) || f.rival === f.name || !f.stance || !f.conflict)
      { console.error(`FAIL ${w.id} 勢力 ${f.name} 動態無效`); fail++; }
  if (!ctx.includes('此界玩法：') || !ctx.includes('禁忌：') || !ctx.includes('資源循環：')
    || !ctx.includes('勢力動態：') || !ctx.includes('world_updates'))
    { console.error(`FAIL ${w.id} context 缺世界系統注入`); fail++; }
}

// 命名合世界觀：逐 genre 抽查格式
const byGenre = {};
for (const w of WORLDS) if (!byGenre[w.genre]) byGenre[w.genre] = getWorldBible(w).characters.map(c => c.name);
const nameChecks = [
  ['科幻機甲', n => !n.includes('·') && !n.includes('代號'), 50], // 名不要稱號/代號
  ['賽博末世', n => !n.includes('·'), 50], // 名不要 callsign 稱號
  ['全息困境', n => !n.includes('·'), 50], // 名不要暱稱稱號
  ['西方奇幻', n => n.includes('·'), 38],
  ['神秘恐怖', n => n.includes('·'), 38],
  ['海洋奇幻', n => /^[潮汐浪濤珊瑚珠貝鯨海瀾漪沫]/.test(n), 38],
  ['鄉土日常', n => !n.includes('·') && !n.includes('代號'), 50],
  ['都市奇譚', n => !n.includes('·') && !n.includes('代號'), 50],
];
for (const [genre, test, min] of nameChecks) {
  const hits = (byGenre[genre] || []).filter(test).length;
  if (hits < min) { console.error(`FAIL ${genre} 命名格式 ${hits}/50 < ${min}`); fail++; }
}
console.log('naming samples:', Object.entries(byGenre).map(([g, ns]) => g + '=' + ns[0]).join(' '));

// deterministic：清 cache 重新生成，hash 必須一致
const before = WORLDS.map(w => createHash('sha256').update(getWorldBible(w).fullText).digest('hex'));
__clearBibleCache();
const after = WORLDS.map(w => createHash('sha256').update(getWorldBible(w).fullText).digest('hex'));
if (JSON.stringify(before) !== JSON.stringify(after)) { console.error('FAIL deterministic'); fail++; }

const BRIEF = '一座被濃霧包圍的海邊小鎮，燈塔每晚只亮三次，第三次亮起時海裡會有人敲門。鎮民靠交換記憶維生，忘記越多活得越久，記得太多的人會被霧帶走。';
const custom = getCustomBible({ id: 'verify', name: '霧海燈塔鎮', genre: '恐怖', brief: BRIEF });
console.log(`custom charCount=${custom.bible.charCount} characters=${custom.bible.characters.length} chapters=${custom.bible.mainline.length}`);
if (custom.bible.charCount < 10000 || custom.bible.characters.length !== 50 || custom.bible.mainline.length !== 12
  || custom.bible.systems.endings.length !== 12 || custom.bible.systems.events.length !== 12)
  { console.error('FAIL 自訂世界未達官方規格'); fail++; }
__clearBibleCache();
const custom2 = getCustomBible({ id: 'other-id', name: '霧海燈塔鎮', genre: '恐怖', brief: BRIEF });
if (custom.bible.fullText !== custom2.bible.fullText) { console.error('FAIL 自訂世界 deterministic'); fail++; }
// 第三輪：已知角色再多，章節關鍵角色唔可以俾 slice 切走
for (const w of WORLDS) {
  const b = getWorldBible(w);
  const allKnown = b.characters.map(c => c.name);
  for (let idx = 1; idx <= 12; idx++) {
    const ctx = bibleContext(w, { chapterIdx: idx, knownNames: allKnown });
    for (const n of b.mainline[idx - 1].keyCharacters)
      if (!ctx.includes(n)) { console.error(`FAIL ${w.id} ch${idx} 關鍵角色 ${n} 唔喺context`); fail++; }
  }
}

const allAges = WORLDS.flatMap(w => getWorldBible(w).characters.map(c => c.age));
const elderRatio = allAges.filter(a => a >= 66).length / allAges.length;
console.log(`elder66+ ratio=${(elderRatio * 100).toFixed(1)}%`);
if (elderRatio > 0.08) { console.error('FAIL 老人比例過高'); fail++; }
{ // 態度演變注入 context
  const w = WORLDS[0], b = getWorldBible(w), target = b.characters[30];
  const ctx = bibleContext(w, { chapterIdx: 1, action: '找' + target.name,
    charStates: { [target.name]: { attitude: 35, event: '救過他一命' } } });
  if (!ctx.includes(target.name) || !ctx.includes('對主角態度+35') || !ctx.includes('救過他一命'))
    { console.error('FAIL 態度/最近事件未注入context'); fail++; }
}
{ // 世界事件觸發 + 12結局判定
  const w = WORLDS[0], b = getWorldBible(w), sys = b.systems;
  const holder = {};
  const ctx = bibleContext(w, { chapterIdx: 3, turnsInChapter: 5, turnsInWorld: 9,
    worldProgress: { factionRep: { [sys.factions[0].name]: 20 }, playMetric: 40, eventsSeen: [] },
    returnEvent: holder });
  if (!holder.event || !ctx.includes('世界事件觸發') || !ctx.includes(holder.event.title)
    || !ctx.includes('聲望20') || !ctx.includes('目前40/100'))
    { console.error('FAIL 世界事件/勢力/玩法指標未注入'); fail++; }
  const baseState = { virtues: {}, charStates: {}, companions: [] };
  const factionEnding = judgeWorldEnding(sys, baseState,
    { factionRep: { [sys.factions[1].name]: 45 }, playMetric: 0, choiceTags: {}, tabooBroken: 0 });
  if (factionEnding.id !== 'ending-faction-2') { console.error('FAIL 勢力結局判定'); fail++; }
  const balance = judgeWorldEnding(sys, baseState,
    { factionRep: Object.fromEntries(sys.factions.map(f => [f.name, 15])), playMetric: 0, choiceTags: {}, tabooBroken: 0 });
  if (balance.id !== 'ending-balance') { console.error('FAIL 隱藏四方皆安判定'); fail++; }
  const taboo = judgeWorldEnding(sys, baseState,
    { factionRep: {}, playMetric: 0, choiceTags: { '真相': 3 }, tabooBroken: 2 });
  if (taboo.id !== 'ending-taboo') { console.error('FAIL 隱藏禁忌結局判定'); fail++; }
  const mastery = judgeWorldEnding(sys, baseState,
    { factionRep: {}, playMetric: 90, choiceTags: {}, tabooBroken: 0 });
  if (mastery.id !== 'ending-mastery') { console.error('FAIL 玩法結局判定'); fail++; }
  // 第5輪結局邊界：達標優先過未達標（標籤刷量唔可以蓋過已達標勢力）
  const qualFirst = judgeWorldEnding(sys,
    { virtues: { benevolence: 29 }, charStates: {}, companions: [] },
    { factionRep: { [sys.factions[0].name]: 30 }, playMetric: 0,
      choiceTags: { '慈悲': 99 }, tabooBroken: 0 });
  if (qualFirst.id !== 'ending-faction-1') { console.error('FAIL 結局達標優先/標籤封頂'); fail++; }
  // 未達標時按相對進度：玩法79/80 近達標贏勢力29/30
  const nearMastery = judgeWorldEnding(sys, baseState,
    { factionRep: { [sys.factions[0].name]: 29 }, playMetric: 79, choiceTags: {}, tabooBroken: 0 });
  if (nearMastery.id !== 'ending-mastery') { console.error('FAIL 結局未達標相對進度'); fail++; }
  // 有同伴即羈絆達標，贏未達標玩法79
  const bondQual = judgeWorldEnding(sys,
    { virtues: {}, charStates: {}, companions: [{ name: '同伴甲' }] },
    { factionRep: {}, playMetric: 79, choiceTags: {}, tabooBroken: 0 });
  if (bondQual.id !== 'ending-bond') { console.error('FAIL 羈絆達標優先'); fail++; }
}
counts.sort((a, b) => a - b);
const avg = Math.round(counts.reduce((a, b) => a + b, 0) / counts.length);
console.log(`worlds=${WORLDS.length} charCount min=${counts[0]} avg=${avg} max=${counts[counts.length - 1]}`);
console.log(`characters total=${totalChars} maxDupSentenceRatio=${(maxDup * 100).toFixed(3)}% maxContextChars=${maxContext}`);
console.log(fail ? `verify-bible FAIL (${fail})` : 'verify-bible ALL PASS');
process.exit(fail ? 1 : 0);
