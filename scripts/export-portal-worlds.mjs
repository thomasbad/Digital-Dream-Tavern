// 匯出入口網站「星海諸界」95 界卡片資料：世界觀簡介 + 最標誌性 NPC。
// 用法：node scripts/export-portal-worlds.mjs -> portal/worlds-data.json
//
// 簡介去重覆（2026-12-31 用戶指出句式重覆）：
// 世界簡介 24 種結構、NPC 介紹 18 種結構，按序號乘質數輪換，
// 相鄰世界永遠唔同款，每款約佔 4/95；開頭、切入角度（場景／
// 規矩／代價／危機／反差）、句數長短都輪換，唔用固定套語。
import { writeFileSync } from 'node:fs';
import { WORLDS } from '../src/worlds.js';
import { getWorldBible } from '../src/bible.js';

const trim = s => s.replace(/[。！？；]+$/, '');

// 每個結構收 {h:hook, r:rule, c:cost}（已去句末標點）
const INTRO_FORMS = [
  ({h, r, c}) => `${h}。${r}；只是${c}。`,
  ({h, r, c}) => `${h}。想在這裡立足，先要明白：${r}。代價方面，${c}。`,
  ({h, r, c}) => `${r}——這是此界不變的底層邏輯。${h}。而${c}。`,
  ({h, r, c}) => `${h}。${c}，所以每一步都要算清楚；畢竟${r}。`,
  ({h, r, c}) => `故事從一場意外開始：${h}。${r}。至於代價，${c}。`,
  ({h, r, c}) => `${h}。表面上${r}，暗地裡${c}。`,
  ({h, r, c}) => `若問此界最危險之處，答案不在刀光劍影，而在規矩本身：${r}。${h}。更麻煩的是，${c}。`,
  ({h, r, c}) => `${h}。${r}，這一點無人能改；能改的只有你付出代價的方式——${c}。`,
  ({h, r, c}) => `${c}。聽起來苛刻，卻是這裡人人默認的交換。${h}，而${r}。`,
  ({h, r, c}) => `${h}。${r}。聽著公平，直到你發現${c}。`,
  ({h, r, c}) => `先說結論：${c}。再說緣起——${h}。此界運轉的方式，是${r}。`,
  ({h, r, c}) => `${h}；${r}；${c}。三件事湊在一起，就是你要在這裡活下去的全部功課。`,
  ({h, r, c}) => `${r}。${h}。你很快會學懂另一件事：${c}。`,
  ({h, r, c}) => `${h}。這裡的人不怕強敵，怕的是算不清帳——${c}。因為${r}。`,
  ({h, r, c}) => `踏入此界的第一課：${r}。第二課來得更快，${h}。而學費從不打折，${c}。`,
  ({h, r, c}) => `${h}。${r}，機會與陷阱同源。${c}，這句話在這裡不是警告，是日常。`,
  ({h, r, c}) => `有人說這裡是機會之地，也有人說是泥沼。${h}。真相是${r}，而${c}。`,
  ({h, r, c}) => `${h}。${c}——正因如此，本地人行事自有一套分寸：${r}。`,
  ({h, r, c}) => `${r}，聽上去像天條，執行起來卻全是人情世故。${h}。記住，${c}。`,
  ({h, r, c}) => `${h}。要活得長久，先適應${r}；要活得體面，還得躲開那條鐵律：${c}。`,
  ({h, r, c}) => `危機往往披著日常的外衣。${h}。${r}。而${c}，從來不會提前通知。`,
  ({h, r, c}) => `${h}。${r}。${c}。三句話說完此界，剩下的要靠你親身去撞。`,
  ({h, r, c}) => `別被表象騙了：${r}。${h}，不過是冰山一角。真正的帳在後頭——${c}。`,
  ({h, r, c}) => `${h}。從那一刻起，你便被捲入一套自有邏輯的秩序：${r}。代價亦隨之而來，${c}。`,
];

// NPC 介紹結構：{f:faction, role, place, pers, goal, p:pronoun}
const NPC_FORMS = [
  ({f, role, place, pers, goal, p}) => `${f}的${role}，多在${place}一帶走動。${pers}。${p}放不下的，是${goal}。`,
  ({f, role, place, pers, goal, p}) => `在${place}，提起${f}的這位${role}，人人都會先笑一下。${pers}。${p}真正想要的，是${goal}。`,
  ({f, role, place, pers, goal, p}) => `${pers}——這是${place}一帶對${p}的評價。身為${f}的${role}，${p}心裡另有一盤棋：${goal}。`,
  ({f, role, place, pers, goal, p}) => `${f}的${role}，落腳在${place}。${pers}，行事卻自有分寸。${goal}，是${p}一直未了的心事。`,
  ({f, role, place, pers, goal, p}) => `若在${place}遇上麻煩，本地人多半會指你去找這位${f}的${role}。${pers}。${p}所求不多，不過是${goal}。`,
  ({f, role, place, pers, goal, p}) => `${pers}。${f}的${role}，常駐${place}。別看${p}表面淡然，${goal}這件事，${p}記了很久。`,
  ({f, role, place, pers, goal, p}) => `${place}的常客，${f}的${role}。${pers}。驅動${p}走到今天的，是${goal}。`,
  ({f, role, place, pers, goal, p}) => `身在${f}，做的是${role}，人卻總在${place}。${pers}。${p}有個不輕易示人的念頭：${goal}。`,
  ({f, role, place, pers, goal, p}) => `${pers}，這話放在${p}身上半點不誇張。${f}的${role}，盤踞${place}一帶，圖的是${goal}。`,
  ({f, role, place, pers, goal, p}) => `${f}的${role}，${place}是${p}的地盤。${pers}。至於${p}為何如此執著——${goal}。`,
  ({f, role, place, pers, goal, p}) => `初見只覺${pers}，久了才知${p}另有打算。這位${f}的${role}守著${place}，等的是${goal}。`,
  ({f, role, place, pers, goal, p}) => `${place}一帶的風雲人物，${f}的${role}。${pers}。${goal}，是${p}給自己定的期限。`,
  ({f, role, place, pers, goal, p}) => `${pers}。${p}在${f}擔任${role}，出沒於${place}，一步一步往${goal}的方向走。`,
  ({f, role, place, pers, goal, p}) => `要找${p}，去${place}準沒錯。${f}的${role}，${pers}。${p}這輩子認準了一件事：${goal}。`,
  ({f, role, place, pers, goal, p}) => `${f}的${role}，名聲傳遍${place}。${pers}。知情人都說，${p}所做的一切，都是為了${goal}。`,
  ({f, role, place, pers, goal, p}) => `${pers}，偏偏又最重承諾。${p}是${f}的${role}，長年留在${place}，只為${goal}。`,
  ({f, role, place, pers, goal, p}) => `在${f}，${role}這個位置不好坐，${p}卻坐得穩。${place}的人都認得${p}：${pers}。${p}的目標始終如一——${goal}。`,
  ({f, role, place, pers, goal, p}) => `${pers}。${f}的${role}，以${place}為據點。${goal}，是${p}不肯放手的理由。`,
];

// 進階界 hook 多為通用模板（同一句重覆二十多次），入口簡介唔照抄，
// 改用該界地點／勢力合成場景句，20 款輪換。
const GENERIC_HOOKS = new Set(WORLDS.map(w => w.hook)
  .filter((h, _, all) => all.filter(x => x === h).length > 3));
const SCENE_FORMS = [
  (w, place, faction) => `${place}的燈火徹夜不熄，${faction}的人在暗處盯著每一個新面孔`,
  (w, place, faction) => `初到${w.name}的人，多半先在${place}落腳，然後才發現${faction}早已把目光投了過來`,
  (w, place, faction) => `${place}表面熱鬧，${faction}與各方勢力的角力卻從未停過`,
  (w, place, faction) => `在${w.name}，消息比金銀更值錢，${place}正是消息交匯之處`,
  (w, place, faction) => `${faction}盤踞多年，${place}的每條巷子都寫著他們的規矩`,
  (w, place, faction) => `你落腳的${place}看似平靜，${faction}的探子卻已記下你的來歷`,
  (w, place, faction) => `${w.name}的日常由${place}的喧鬧與${faction}的沉默拼湊而成`,
  (w, place, faction) => `想在${place}站穩，先要過${faction}這一關`,
  (w, place, faction) => `${place}的告示牆上貼滿懸賞與尋人，${faction}的名字出現得最多`,
  (w, place, faction) => `外來者在${w.name}向來惹眼，尤其當${faction}放出風聲要找一個人`,
  (w, place, faction) => `${place}的夜晚屬於${faction}，白天才輪到普通人討生活`,
  (w, place, faction) => `從${place}望出去，${w.name}的繁華與危險一覽無遺`,
  (w, place, faction) => `${faction}的旗號插遍${place}，新來者的一舉一動都有人匯報`,
  (w, place, faction) => `在${place}，一句話說錯便可能惹上${faction}，一句話說對也能換來立足之地`,
  (w, place, faction) => `${w.name}的人不問來歷，只問你能帶來什麼——${place}的${faction}更是如此`,
  (w, place, faction) => `${place}人來人往，${faction}卻能一眼認出誰不屬於這裡`,
  (w, place, faction) => `踏進${place}的那一刻，你已經走進${faction}布下的局`,
  (w, place, faction) => `${w.name}的秩序由${faction}維持，${place}的平靜只是表象`,
  (w, place, faction) => `${place}的老人常說，在${w.name}活得久的人，都懂得避開${faction}的鋒芒`,
  (w, place, faction) => `你抵達${place}時，${faction}正為一件大事忙得不可開交，沒人顧得上盤問外來者`,
];

const out = WORLDS.map((w, i) => {
  const b = getWorldBible(w);
  const npc = b.characters.find(c => c.mainline.includes('引路人')) || b.characters[0];
  const hook = GENERIC_HOOKS.has(w.hook)
    ? SCENE_FORMS[(i * 11) % SCENE_FORMS.length](
        w, b.places[i % b.places.length].name, npc.faction)
    : trim(w.hook);
  // 質數步長輪換：相鄰唔同款，每款分佈平均
  // 剝走 81 界共用嘅規矩尾巴，唔喺入口簡介重覆
  const rule = trim(w.rule.replace(/。?外來者的本事可以保留，但要先適應本地規矩。?$/, ''));
  const intro = INTRO_FORMS[(i * 7) % INTRO_FORMS.length](
    {h: hook, r: rule, c: trim(w.cost)});
  const npcIntro = NPC_FORMS[(i * 5) % NPC_FORMS.length]({
    f: npc.faction, role: npc.role, place: npc.firstPlace,
    pers: trim(npc.personality), goal: trim(npc.goal),
    p: npc.gender === '女' ? '她' : '他',
  });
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
