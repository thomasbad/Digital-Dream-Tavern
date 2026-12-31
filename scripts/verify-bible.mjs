// 世界聖經 verifier：95界字數/20角色/deterministic/查重/context長度。
import { createHash } from 'node:crypto';
import { WORLDS } from '../src/worlds.js';
import { getWorldBible, bibleContext, __clearBibleCache, getCustomBible, genderOfName } from '../src/bible.js';

let fail = 0;
const counts = [], hashes = new Set();
let maxDup = 0, totalChars = 0, maxContext = 0;
for (const w of WORLDS) {
  const b = getWorldBible(w);
  counts.push(b.charCount); totalChars += b.characters.length;
  if (b.charCount < 10000) { console.error(`FAIL ${w.id} ${w.name} 字數 ${b.charCount} < 10000`); fail++; }
  if (b.characters.length !== 20) { console.error(`FAIL ${w.id} 角色 ${b.characters.length} != 20`); fail++; }
  if (new Set(b.characters.map(c => c.name)).size !== 20) { console.error(`FAIL ${w.id} 角色名重複`); fail++; }
  for (const c of b.characters) {
    if (!['男','女'].includes(c.gender)) { console.error(`FAIL ${w.id} ${c.name} 無 gender`); fail++; }
    // 明顯男女名必須同 gender 一致（中性名 hash 定性/標誌NPC跟立繪除外不查）
    const g = genderOfName(c.name);
    const iconic = c === (b.characters.find(x => x.mainline.includes('引路人')) || b.characters[0]);
    if (!iconic && g !== c.gender) { console.error(`FAIL ${w.id} ${c.name} 名性別${g} != ${c.gender}`); fail++; }
    if (c.gender === '女' && c.role === '神父') { console.error(`FAIL ${w.id} ${c.name} 女神父`); fail++; }
    if (c.gender === '男' && (c.role === '媒婆' || c.role === '宮女總管')) { console.error(`FAIL ${w.id} ${c.name} 男${c.role}`); fail++; }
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
  if (ctx.length > 1500) { console.error(`FAIL ${w.id} context ${ctx.length} > 1500`); fail++; }
}

// 命名合世界觀：逐 genre 抽查格式
const byGenre = {};
for (const w of WORLDS) if (!byGenre[w.genre]) byGenre[w.genre] = getWorldBible(w).characters.map(c => c.name);
const nameChecks = [
  ['科幻機甲', n => !n.includes('·') && !n.includes('代號'), 20], // 名不要稱號/代號
  ['賽博末世', n => !n.includes('·'), 20], // 名不要 callsign 稱號
  ['全息困境', n => !n.includes('·'), 20], // 名不要暱稱稱號
  ['西方奇幻', n => n.includes('·'), 15],
  ['神秘恐怖', n => n.includes('·'), 15],
  ['海洋奇幻', n => /^[潮汐浪濤珊瑚珠貝鯨海瀾漪沫]/.test(n), 15],
  ['鄉土日常', n => !n.includes('·') && !n.includes('代號'), 20],
  ['都市奇譚', n => !n.includes('·') && !n.includes('代號'), 20],
];
for (const [genre, test, min] of nameChecks) {
  const hits = (byGenre[genre] || []).filter(test).length;
  if (hits < min) { console.error(`FAIL ${genre} 命名格式 ${hits}/20 < ${min}`); fail++; }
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
if (custom.bible.charCount < 10000 || custom.bible.characters.length !== 20 || custom.bible.mainline.length !== 12) { console.error('FAIL 自訂世界未達官方規格'); fail++; }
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

counts.sort((a, b) => a - b);
const avg = Math.round(counts.reduce((a, b) => a + b, 0) / counts.length);
console.log(`worlds=${WORLDS.length} charCount min=${counts[0]} avg=${avg} max=${counts[counts.length - 1]}`);
console.log(`characters total=${totalChars} maxDupSentenceRatio=${(maxDup * 100).toFixed(3)}% maxContextChars=${maxContext}`);
console.log(fail ? `verify-bible FAIL (${fail})` : 'verify-bible ALL PASS');
process.exit(fail ? 1 : 0);
