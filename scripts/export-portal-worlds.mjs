// 匯出入口網站「星海諸界」95 界卡片資料：世界觀簡介 + 最標誌性 NPC。
// 用法：node scripts/export-portal-worlds.mjs -> portal/worlds-data.json
import { writeFileSync } from 'node:fs';
import { WORLDS } from '../src/worlds.js';
import { getWorldBible } from '../src/bible.js';

const out = WORLDS.map(w => {
  const b = getWorldBible(w);
  // 最標誌性 NPC：主線引路人優先，否則名錄第一位（deterministic）
  const npc = b.characters.find(c => c.mainline.includes('引路人')) || b.characters[0];
  const intro = `${w.hook}此界的規矩是：${w.rule}而代價寫得很清楚：${w.cost}`;
  const pronoun = npc.gender === '女' ? '她' : '他';
  const npcIntro = `${npc.faction}的${npc.role}，常在${npc.firstPlace}一帶出現。${npc.personality}。${pronoun}心裡惦記著一件事：${npc.goal}。`;
  return {
    id: w.id, name: w.name, domain: w.domain, genre: w.genre, danger: w.danger,
    starter: !!w.starter, intro,
    npc: { name: npc.name, gender: npc.gender, role: npc.role, faction: npc.faction, intro: npcIntro },
  };
});
writeFileSync(new URL('../portal/worlds-data.json', import.meta.url),
  JSON.stringify(out, null, 1));
console.log(`exported ${out.length} worlds, starters=${out.filter(w => w.starter).length}`);
console.log(out[0].name, '|', out[0].npc.name, out[0].npc.role);
console.log(out[50].name, '|', out[50].npc.name, out[50].npc.role);
