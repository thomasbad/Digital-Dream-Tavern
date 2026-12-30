export const HTML = `<!DOCTYPE html><html lang="zh-Hant" data-theme="night"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>電子幻夢館</title><style>
:root{--fs:19px;--lh:1.9}
html[data-theme="night"]{--bg:#12100e;--paper:#1b1815;--card:#221e1a;--card2:#2a251f;--ink:#e9e2d4;--mut:#a79c8a;--gold:#c9a45c;--goldink:#d8b878;--red:#c96a5a;--grn:#93b06e;--line:#3a332a;--input:#171410;--barbg:#100e0c;--shadow:rgba(0,0,0,.5)}
html[data-theme="fog"]{--bg:#4e4f53;--paper:#5a5b60;--card:#636468;--card2:#6d6e73;--ink:#f4f1e9;--mut:#d3cfc4;--gold:#e0bc7a;--goldink:#eed09a;--red:#e08a7a;--grn:#b5cc96;--line:#7c7d82;--input:#48494e;--barbg:#3f4045;--shadow:rgba(0,0,0,.35)}
html[data-theme="day"]{--bg:#f5f0e4;--paper:#fffdf6;--card:#ffffff;--card2:#faf5e9;--ink:#2c2620;--mut:#7d7263;--gold:#9a742f;--goldink:#8a6420;--red:#b04a3a;--grn:#5c7a3e;--line:#ddd0b8;--input:#ffffff;--barbg:#e8dfca;--shadow:rgba(90,70,30,.18)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Noto Serif TC","Songti TC","PMingLiU",serif;font-size:var(--fs);line-height:var(--lh);transition:background .25s,color .25s}
.topbar{position:fixed;top:0;left:0;right:0;z-index:40;background:var(--paper);border-bottom:1px solid var(--line);padding:8px 12px;display:flex;align-items:center;gap:10px}
.topbar .sp{flex:1}
.themeBtn{font-size:21px;background:none;border:none;color:var(--goldink);cursor:pointer;padding:4px 8px;font-family:inherit}
.aaBtn{font-size:19px;background:none;border:none;color:var(--ink);cursor:pointer;padding:4px 6px;font-family:inherit}
.pill{border:1px solid var(--line);border-radius:99px;padding:3px 10px;font-size:13px;background:var(--card);color:var(--mut);white-space:nowrap}
.gearBtn{width:38px;height:38px;flex:0 0 38px;border-radius:50%;background:var(--card);border:1px solid var(--line);color:var(--goldink);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
.gearBtn svg{width:20px;height:20px}
@media(max-width:480px){.topbar{gap:6px;padding:8px 8px}.pill{font-size:11.5px;padding:2px 7px}.themeBtn{font-size:19px;padding:4px}.aaBtn{font-size:16px;padding:4px 2px}}
.pill b{color:var(--goldink)}
.wrap{max-width:760px;margin:0 auto;padding:70px 18px 130px}
h1{font-size:32px;letter-spacing:.35em;color:var(--goldink);text-align:center;margin:16px 0 2px;text-indent:.35em}
.sub{text-align:center;color:var(--mut);font-size:13px;letter-spacing:.25em;margin-bottom:16px}
h3{letter-spacing:.15em}h4{margin:8px 0}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;margin:10px 0;box-shadow:0 2px 10px var(--shadow)}
button{background:var(--card2);color:var(--ink);border:1px solid var(--gold);border-radius:9px;padding:10px 14px;font:inherit;font-size:15px;cursor:pointer}
button:active{opacity:.75}button:disabled{opacity:.4}
.btn-gold{background:var(--gold);color:#1a1409;font-weight:700}
.btn-sm{padding:5px 10px;font-size:13px}.btn-red{border-color:var(--red);color:var(--red)}
input,textarea,select{width:100%;background:var(--input);color:var(--ink);border:1px solid var(--line);border-radius:9px;padding:10px;font:inherit;font-size:16px;margin:4px 0 10px}
label{font-size:13px;color:var(--mut);letter-spacing:.1em}
.row{display:flex;gap:8px;flex-wrap:wrap}.row>*{flex:1}
.nav{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
.nav button{flex:0 1 auto;padding:7px 12px;font-size:14px}
.nav button.on{background:var(--gold);color:#1a1409;font-weight:700}
.narr{white-space:pre-wrap;text-indent:2em;margin:0 0 1.1em}
.prose{white-space:pre-wrap;text-indent:2em;font-size:1.05em}
.playerAct{margin:1.2em 0 1.2em 16%;padding:2px 0 2px 16px;border-left:2px solid var(--gold);color:var(--goldink);text-align:right;white-space:pre-wrap}
details.changes{border:1px solid var(--line);border-radius:10px;padding:8px 14px;margin:10px 0;background:var(--paper);font-size:15px}
details.changes summary{cursor:pointer;color:var(--mut);letter-spacing:.1em}
.check{font-size:14px;color:var(--mut);margin:6px 0}
.cons{font-size:15px;color:var(--goldink)}
.tag{display:inline-block;border:1px solid var(--line);border-radius:99px;padding:0 9px;font-size:12px;color:var(--goldink);margin:2px 3px 2px 0}
.mut{color:var(--mut);font-size:13px}.gold{color:var(--goldink)}.red{color:var(--red)}.grn{color:var(--grn)}
.bar{height:7px;background:var(--barbg);border-radius:99px;overflow:hidden;flex:1;min-width:60px}
.bar>i{display:block;height:100%}
.bar.mp>i{background:linear-gradient(90deg,#a44a3c,#d98a76)}
.bar.hp>i{background:linear-gradient(90deg,#6d7488,#b9becd)}
.stat{display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px dashed var(--line);padding:4px 0;font-size:15px}
.stat:last-child{border-bottom:none}
.grid{display:grid;grid-template-columns:1fr;gap:12px}
.world{cursor:pointer;padding:0;overflow:hidden;text-align:left;width:100%}
.art{position:relative;aspect-ratio:16/9;overflow:hidden}
.world .art{height:150px;aspect-ratio:auto}
.art svg{position:absolute;inset:0;width:100%;height:100%}
.art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.world .meta{padding:12px 16px}
.pin{text-align:center;font-size:30px;letter-spacing:.6em}
.err{color:var(--red);min-height:1.4em;text-align:center}
.fixed{position:fixed;left:0;right:0;bottom:0;z-index:40;background:var(--paper);border-top:1px solid var(--line);padding:10px 12px calc(10px + env(safe-area-inset-bottom))}
.fixed .in{max-width:760px;margin:0 auto;display:flex;gap:8px;align-items:stretch}
.inputWrap{flex:1;position:relative;min-width:0}
.fixed textarea{margin:0;resize:none;height:54px;width:100%;border-radius:27px;padding:13px 56px 13px 18px;line-height:1.45}
.fixed .affair{border:none;background:none;color:var(--mut);font-size:16px;letter-spacing:.2em}
.fixed .submit{border-radius:27px;padding:0;width:78px;flex:0 0 78px;height:54px;letter-spacing:.25em;text-indent:.25em;font-size:17px;align-self:stretch}
.optFab{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(98px + env(safe-area-inset-bottom));z-index:41;width:60px;height:60px;border-radius:50%;background:color-mix(in srgb,var(--card2) 88%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid var(--gold);color:var(--goldink);font-size:15px;letter-spacing:.08em;white-space:nowrap;box-shadow:0 4px 16px var(--shadow);padding:0}
.overlay{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.45)}
.drawer{position:fixed;top:0;right:0;bottom:0;z-index:51;width:min(340px,86vw);background:var(--paper);border-left:1px solid var(--line);overflow-y:auto;padding:18px 20px 40px;box-shadow:-6px 0 24px var(--shadow)}
.drawer h3{letter-spacing:.4em;margin:4px 0 10px}
.drawer .grp{color:var(--mut);font-size:13px;letter-spacing:.35em;margin:20px 0 6px}
.drawer .item{display:flex;justify-content:space-between;align-items:center;width:100%;background:none;border:none;border-bottom:1px solid var(--line);color:var(--ink);font-size:18px;letter-spacing:.2em;padding:13px 2px;text-align:left;cursor:pointer;font-family:inherit}
.sheet{position:fixed;left:0;right:0;bottom:0;z-index:51;background:var(--paper);border-top:1px solid var(--line);border-radius:18px 18px 0 0;padding:16px 18px calc(18px + env(safe-area-inset-bottom));max-height:72vh;overflow-y:auto;box-shadow:0 -6px 24px var(--shadow)}
.sheet .in{max-width:760px;margin:0 auto}
.opt{display:block;width:100%;text-align:left;margin:8px 0;line-height:1.55;padding:13px 16px}
.panel{position:fixed;inset:0;z-index:51;background:var(--bg);overflow-y:auto;padding:70px 18px 60px}
.panel .in{max-width:760px;margin:0 auto}
.aaPop{position:fixed;top:56px;left:52px;z-index:52;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;box-shadow:0 8px 28px var(--shadow);width:min(330px,88vw)}
.aaPop .row{align-items:center;margin:8px 0}
.aaPop button{flex:1;padding:8px 4px}
.aaPop button.on{border-color:var(--gold);color:var(--goldink);font-weight:700}
.dots{text-align:center;color:var(--mut);letter-spacing:.5em;margin:14px 0}
.genderRow{display:flex;gap:10px;margin:14px 0}
.genderRow button{flex:1;padding:16px 0;font-size:19px;letter-spacing:.3em}
.genderRow button.on{background:var(--gold);color:#1a1409;font-weight:700}
.tabs{display:flex;gap:22px;border-bottom:1px solid var(--line);margin:8px 0 14px;flex-wrap:wrap}
.tabs button{background:none;border:none;color:var(--mut);font-size:18px;letter-spacing:.15em;padding:8px 2px;cursor:pointer;font-family:inherit}
.tabs button.on{color:var(--goldink);border-bottom:2px solid var(--gold)}
/* 行動卡 */
.actionCard{background:linear-gradient(180deg,var(--card2),var(--card));border:1px solid var(--line);border-radius:8px;padding:16px;margin:14px 0;box-shadow:0 3px 14px var(--shadow)}
.actionCard .realm{color:var(--goldink);letter-spacing:.35em;font-size:19px;border-bottom:1px solid var(--gold);display:inline-block;padding-bottom:2px}
.actionCard .bars{display:flex;align-items:center;gap:10px;margin:14px 0 8px;font-size:15px;flex-wrap:wrap}
.actionCard .loc{color:var(--mut);font-size:14px;margin:6px 0 12px}
.statGrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.statCell{background:var(--input);border:1px solid var(--line);border-radius:8px;padding:9px 14px}
.statCell .k{color:var(--mut);font-size:13px;letter-spacing:.15em}
.statCell .v{font-size:24px;line-height:1.35}
.doneBanner{border:1px solid var(--gold);background:var(--card2);border-radius:12px;padding:14px;margin:12px 0;text-align:center}
.charRow{width:100%;text-align:left;margin:6px 0}

/* 捲動小說流 */
.flow{padding-bottom:10px}
.turn{margin:0 0 8px;scroll-margin-top:76px}
.turn .narr{font-size:1.06em}
.turn .narr p{margin:0 0 1em;text-indent:2em}
.revealP{animation:fadeUp .55s ease both}
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.loading{color:var(--mut);letter-spacing:.25em;margin:16px 0}
.loading .dot{animation:blink 1.2s infinite}
@keyframes blink{0%,100%{opacity:.25}50%{opacity:1}}
.jumpBtns{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(172px + env(safe-area-inset-bottom));z-index:41;display:flex;flex-direction:column;gap:8px}
.jumpBtns button{width:40px;height:40px;border-radius:50%;background:color-mix(in srgb,var(--card) 78%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid var(--line);color:var(--mut);font-size:16px;box-shadow:0 3px 12px var(--shadow);padding:0;opacity:.92}
.toBottom{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(166px + env(safe-area-inset-bottom));z-index:42;background:var(--gold);color:#1a1409;border:none;border-radius:99px;padding:7px 18px;font-size:14px;font-weight:700;white-space:nowrap;box-shadow:0 4px 16px var(--shadow);display:none}
.actionCard .cardHead{cursor:pointer;display:flex;justify-content:space-between;align-items:center}
.actionCard .fold{color:var(--mut);font-size:15px}
.loadEarlier{display:block;margin:6px auto 14px}
.gateCard{text-align:center;padding:26px 20px}
.gateCard .worldName{font-size:27px;letter-spacing:.12em;color:var(--goldink);margin:8px 0}
.proPara{font-size:1.06em}
.proPara p{margin:0 0 1em;text-indent:2em}
.inlineCard{border:1px solid var(--gold);background:var(--card);border-radius:12px;padding:16px;margin:16px 0;box-shadow:0 3px 14px var(--shadow)}
.loreToc{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
.loreSec{scroll-margin-top:76px}
.loreSec h4{color:var(--goldink);letter-spacing:.2em;margin:20px 0 6px}
.loreSec p{margin:0 0 1em;text-indent:2em;white-space:pre-wrap}
.charCount{position:absolute;right:14px;bottom:7px;font-size:11px;color:var(--mut);pointer-events:none}
.fixed .in{align-items:stretch}
.optHead{color:var(--mut);font-size:14px;letter-spacing:.15em;margin-bottom:4px}
.opt b{color:var(--goldink);margin-right:10px}
</style></head><body>
<div class="topbar" id="topbar"></div>
<div class="wrap" id="app"><h1>電子幻夢館</h1><div class="sub">九十五界 · 自由落筆</div><div class="card">載入中…</div></div>
<div id="layers"></div>
<script>
var S={view:'login',saves:[],worlds:[],customs:[],save:null,turns:[],bookmarks:[],usage:null,profile:null,
 drawer:false,panel:null,optSheet:false,aaOpen:false,atlasTab:'starter',pendingAction:'',pro:null,
 detail:null,detailTab:'lore',charOpen:null,completedMsg:'',gate:null,resetFor:null,pendingReset:null,
 hasMore:false,oldestN:null,pendingTurn:false,atBottom:true,cardOpen:{},reveal:null,scrollTurn:null,stickBottom:false,localMeta:null,localConflict:null,importMsg:'',anchorTurn:null,memoryData:null};
var THEMES=[['night','🌙','夜','黑'],['day','☀️','醒','白'],['fog','⭐️','霧','灰']];
var theme=localStorage.getItem('hm_theme')||'night';
if(!THEMES.some(function(t){return t[0]===theme}))theme='night';
var fontKey=localStorage.getItem('hm_font')||'m';
var lhKey=localStorage.getItem('hm_lh')||'m';
var FONTS={s:16,m:19,l:22,xl:26}, LHS={tight:1.55,m:1.9,loose:2.3};
var storyLen=localStorage.getItem('hm_story_len')==='long'?'long':'short';
function setStoryLen(v){storyLen=v==='long'?'long':'short';
 localStorage.setItem('hm_story_len',storyLen);
 if(S.profile)S.profile.story_length=storyLen;
 api('/api/profile/story-length','POST',{length:storyLen}).catch(function(){});
 renderLayers()}
function syncStoryLen(){if(S.profile&&S.profile.story_length){
 storyLen=S.profile.story_length==='long'?'long':'short';
 localStorage.setItem('hm_story_len',storyLen)}}
function applyPrefs(){document.documentElement.setAttribute('data-theme',theme);
 document.documentElement.style.setProperty('--fs',FONTS[fontKey]+'px');
 document.documentElement.style.setProperty('--lh',LHS[lhKey]);renderTop()}
function cycleTheme(){var i=0;THEMES.forEach(function(t,j){if(t[0]===theme)i=j});
 theme=THEMES[(i+1)%3][0];localStorage.setItem('hm_theme',theme);applyPrefs()}
function setFont(k){fontKey=k;localStorage.setItem('hm_font',k);applyPrefs();render()}
function setLh(k){lhKey=k;localStorage.setItem('hm_lh',k);applyPrefs();render()}
function disp(s){return String(s==null?'':s).replace(/夢氣/g,'血量').replace(/夢識/g,'氣脈').replace(/仁德/g,'正義').replace(/戾氣/g,'暴力').replace(/隱秘/g,'隱密')}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function api(p,m,b){return fetch(p,{method:m||'GET',headers:{'content-type':'application/json'},body:b?JSON.stringify(b):undefined}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||('HTTP '+r.status));return j})})}
function el(id){return document.getElementById(id)}
function unlocked(){return !!(S.profile&&S.profile.advanced_unlocked)}
function customUnlocked(){return !!(S.profile&&S.profile.custom_unlocked)}
function renderTop(){var cur=THEMES[0];THEMES.forEach(function(t){if(t[0]===theme)cur=t});var label=cur[1];
 var money=S.save?S.save.state.money:'—';
 var u=S.usage?Math.round(S.usage.neurons)+' / '+S.usage.cap:'—';
 el('topbar').innerHTML='<button class="themeBtn" title="閱讀背景：'+cur[2]+'（'+cur[3]+'），撳切換 🌙／☀️／⭐️" aria-label="閱讀背景：'+cur[2]+'（'+cur[3]+'），撳切換" onclick="cycleTheme()">'+label+'</button>'
 +'<button class="aaBtn" onclick="S.aaOpen=!S.aaOpen;renderLayers()">Aa</button><div class="sp"></div>'
 +'<span class="pill">界幣 <b>'+money+'</b></span><span class="pill" title="今日遊戲額度用量，08:00 HKT 重置">額度 <b>'+u+'</b></span>'
 +'<button class="gearBtn" title="事務選單" aria-label="事務選單" onclick="S.drawer=true;renderLayers()">'
 +'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h.01a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/></svg></button>'}
function head(){return '<h1>電子幻夢館</h1><div class="sub">九十五界 · 自由落筆 · 無付費牆</div>'}
function go(v){S.view=v;S.drawer=false;S.panel=null;S.resetFor=null;render();window.scrollTo(0,0)}
/* ---------- 捲動流工具 ---------- */
function paras(text){return String(text||'').split(/\\n{2,}/).map(function(x){return x.replace(/^\\n+|\\n+$/g,'')}).filter(Boolean)}
function nearBottom(){var d=document.documentElement;
 return (window.innerHeight+(window.scrollY||0))>=(d.scrollHeight-420)}
function scrollBottom(smooth){window.scrollTo({top:document.documentElement.scrollHeight,behavior:smooth?'smooth':'auto'})}
function updatePill(){var b=el('toBottom');if(!b)return;
 b.textContent=(S.pendingTurn||S.reveal)?'新故事 ↓':'回到底部 ↓';
 b.style.display=(S.view==='game'&&!S.atBottom&&S.turns.length)?'block':'none'}
function scrollToAnchor(n){var sec=el('turn-'+n);if(!sec)return false;
 window.scrollTo({top:Math.max(0,sec.offsetTop-70),behavior:'auto'});
 S.atBottom=nearBottom();updatePill();return true}
window.addEventListener('scroll',function(){S.atBottom=nearBottom();updatePill()},{passive:true});
function jumpTurn(dir){var secs=document.querySelectorAll('.turn');if(!secs.length)return;
 var y=window.scrollY+90,target=null;
 for(var i=0;i<secs.length;i++){var top=secs[i].offsetTop;
  if(dir>0&&top>y+4){target=secs[i];break}
  if(dir<0&&top<y-4)target=secs[i]}
 if(target)window.scrollTo({top:target.offsetTop-70,behavior:'smooth'});
 else if(dir>0)scrollBottom(true);else window.scrollTo({top:0,behavior:'smooth'})}
function fitViewport(){var vv=window.visualViewport;if(!vv)return;
 var bar=el('inputBar');if(!bar)return;
 var off=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);
 bar.style.bottom=off+'px'}
if(window.visualViewport){window.visualViewport.addEventListener('resize',fitViewport);
 window.visualViewport.addEventListener('scroll',fitViewport)}
function render(){renderTop();var a=el('app');
 if(S.view==='login'){a.innerHTML=head()+'<div class="card"><label>輸入 6 位 PIN 入館</label><input id="pin" class="pin" inputmode="numeric" maxlength="6" type="password" autocomplete="off"><div class="err" id="err"></div><button class="btn-gold" style="width:100%" onclick="login()">入 館</button><div class="mut" style="text-align:center;margin-top:8px">私人遊戲，PIN 唔好俾人，費事俾人燒額度。</div></div>';renderLayers();return}
 var h='';
 if(S.view==='prologue')h=viewPrologue();
 else if(S.view==='gate')h=viewGate();
 else if(S.view==='shelf')h=head()+viewShelf();
 else if(S.view==='atlas')h=viewAtlas();
 else if(S.view==='detail')h=viewDetail();
 else if(S.view==='custom')h=head()+viewCustom();
 else if(S.view==='guide')h=head()+viewGuide();
 else if(S.view==='create')h=viewCreate();
 else if(S.view==='game')h=viewGame();
 var prevAct=el('act')?el('act').value:'';
 a.innerHTML=h;renderLayers();
 if(S.view==='game'){
  var ta=el('act');
  if(ta&&prevAct&&!S.pendingAction){ta.value=prevAct;autoGrow(ta)}
  if(ta&&S.pendingAction){ta.value=S.pendingAction;S.pendingAction='';autoGrow(ta);if(!ta.disabled)ta.focus()}
  fitViewport();
  if(S.anchorTurn!=null){var an=S.anchorTurn;S.anchorTurn=null;scrollToAnchor(an)}
  else if(S.scrollTurn!=null){var sec=el('turn-'+S.scrollTurn);S.scrollTurn=null;
   if(sec)window.scrollTo({top:sec.offsetTop-70,behavior:'smooth'})}
  else if(S.stickBottom){S.stickBottom=false;setTimeout(function(){scrollBottom(true)},30)}
  S.atBottom=nearBottom();updatePill();
 }
}
function renderLayers(){var h='';
 if(S.aaOpen){h+='<div class="overlay" onclick="S.aaOpen=false;renderLayers()"></div><div class="aaPop">'
  +'<div class="row"><span class="mut">字號</span>'+[['s','小'],['m','中'],['l','大'],['xl','特大']].map(function(o){return '<button class="'+(fontKey===o[0]?'on':'')+'" onclick="setFont(\\''+o[0]+'\\')">'+o[1]+'</button>'}).join('')+'</div>'
  +'<div class="row"><span class="mut">行距</span>'+[['tight','緊'],['m','中'],['loose','鬆']].map(function(o){return '<button class="'+(lhKey===o[0]?'on':'')+'" onclick="setLh(\\''+o[0]+'\\')">'+o[1]+'</button>'}).join('')+'</div>'
  +'<div class="mut">左上角 🌙（夜／黑）／☀️（醒／白）／⭐️（霧／灰）一個掣切換閱讀背景。字號行距即時生效。</div></div>'}
 if(S.drawer)h+=viewDrawer();
 if(S.panel)h+=viewPanel();
 if(S.optSheet&&S.save){h+='<div class="overlay" onclick="S.optSheet=false;renderLayers()"></div><div class="sheet"><div class="in"><div class="optHead">點一項就送出，唔使打字</div>'
  +(st().options||[]).map(function(o,i){return '<button class="opt" onclick="doOption('+i+')"><b>'+(i+1)+'</b>'+esc(o)+'</button>'}).join('')
  +'<div class="mut">或者關閉選項，喺下面自己打字出手。</div></div></div>'}
 el('layers').innerHTML=h}
function viewDrawer(){function item(panel,label){return '<button class="item" onclick="openPanel(\\''+panel+'\\')"><span>'+label+'</span><span class="mut">◇</span></button>'}
 function navItem(view,label){return '<button class="item" onclick="go(\\''+view+'\\')"><span>'+label+'</span><span class="mut">◇</span></button>'}
 var inGame=!!S.save;
 return '<div class="overlay" onclick="S.drawer=false;renderLayers()"></div><div class="drawer">'
 +'<div style="display:flex;justify-content:space-between;align-items:center"><h3>事 務</h3><button class="btn-sm" onclick="S.drawer=false;renderLayers()">✕</button></div>'
 +'<div class="grp">設 定</div>'+item('storyset','故事生成設定')
 +(inGame?'<div class="grp">角 色</div>'+item('char','角色卡')+item('bag','背包卡')+item('quest','任務簿')+item('memory','記憶卷')
  +'<div class="grp">諸 界</div>'+navItem('atlas','諸界圖鑑')+item('people','紀事恩怨 · 同伴')+item('history','紀事重讀')
  +'<div class="grp">歲 月</div>'+item('mark','回溯書籤')+item('domain','私人界域')+item('arena','擂台'):'')
 +(inGame&&S.save.custom_world_id?'<div class="grp">自 訂 幻 夢</div><button class="item" onclick="exportCustomWorld()"><span>匯出自訂幻夢</span><span class="mut">◇</span></button>':'')
 +'<div class="grp">館 外</div>'+navItem('shelf','存檔書架')+navItem('custom','自訂世界')+item('savemgr','存檔管理')+navItem('guide','新手教學')
 +'<button class="item" onclick="rewatchPrologue()"><span>重溫序章</span><span class="mut">◇</span></button>'
 +'<button class="item" onclick="logout()"><span>登出</span><span class="mut">◇</span></button>'
 +'</div>'}
function openPanel(p){S.panel=p;S.drawer=false;if(p==='history')S.histTurn=null;
 if(p==='memory'&&S.save){S.memoryData=null;
  api('/api/saves/'+S.save.id+'/memory').then(function(r){S.memoryData=r;renderLayers()})
  .catch(function(e){alert(e.message)})}
 renderLayers()}
function viewPanel(){var titles={char:'角色卡',bag:'背包卡',people:'紀事恩怨 · 同伴',quest:'任務簿',domain:'私人界域',arena:'擂台',mark:'回溯書籤',history:'紀事重讀',reset:'重置遊戲',savemgr:'存檔管理',storyset:'故事生成設定',memory:'記憶卷'};
 var body='';
 if(S.panel==='char')body=viewCharCard();else if(S.panel==='bag')body=viewBag();
 else if(S.panel==='people')body=viewPeople();else if(S.panel==='quest')body=viewQuest();
 else if(S.panel==='domain')body=viewDomain();else if(S.panel==='arena')body=viewArena();
 else if(S.panel==='mark')body=viewMark();else if(S.panel==='history')body=viewHistory();else if(S.panel==='reset')body=viewReset();else if(S.panel==='savemgr')body=viewSaveMgr();
 else if(S.panel==='storyset')body=viewStorySettings();else if(S.panel==='memory')body=viewMemory();
 return '<div class="panel"><div class="in"><div style="display:flex;justify-content:space-between;align-items:center"><h3>'+titles[S.panel]+'</h3><button onclick="S.panel=null;render()">關閉</button></div>'+body+'</div></div>'}
function viewStorySettings(){
 function opt(v,title,desc){var on=storyLen===v;
  return '<button class="card" style="width:100%;text-align:left;'+(on?'border-color:var(--gold)':'')+'" onclick="setStoryLen(\\''+v+'\\')">'
  +'<b class="gold" style="font-size:19px">'+title+(on?' ✓ 使用中':'')+'</b><div class="mut">'+desc+'</div></button>'}
 return '<div class="card"><b>每回合故事長度</b><div class="mut">即時生效，存入你嘅帳戶設定，換裝置都跟住。預設短篇。</div></div>'
 +opt('short','短篇 · 約 500 字','450–550 字，4–6 段，節奏明快。成本估計約 55–70 Neurons／回合，每日 8,000 上限約玩 120 回合。')
 +opt('long','長篇 · 約 1000 字','900–1100 字，7–10 段，場景對話心理寫足。成本估計約 85–110 Neurons／回合，每日 8,000 上限約玩 75 回合。')
 +'<div class="card"><div class="mut">以上係估計，實際用量以頂欄額度顯示為準；每回合後果清單會寫明正文實際字數。故事記憶唔受長度影響：帳本、章節摘要同跨界膠囊照樣記住前文，唔會因為玩得長而燒多額度。</div></div>'}
function viewMemory(){
 var d=S.memoryData;
 if(!d)return '<div class="card">記憶卷載入中…</div>';
 var mem=d.memory||{},ledger=mem.ledger||[];
 var h='<div class="card"><b>點記法</b><div class="mut">分層記憶：權威狀態記數值技能物品；帳本記承諾、恩怨、伏筆、地點事實（封頂 120 條）；章節同每 10 回合壓成摘要；跨界帶住膠囊。每回合只揀相關記憶俾故事引擎，玩幾耐都唔會失憶、唔會燒多額度。</div></div>';
 h+='<div class="card"><b>跨世界膠囊</b><div class="mut" style="white-space:pre-wrap">'+esc(d.capsule||'')+'</div></div>';
 h+='<div class="card"><b>加一條備忘</b><div class="mut">你親手寫嘅備忘注入時優先，故事唔准同佢矛盾（60 字內）。</div>'
 +'<input id="memoText" maxlength="60" placeholder="例如：答應過阿婆唔再入霧港">'
 +'<button class="btn-gold" style="width:100%" onclick="addMemo()">記 低</button></div>';
 h+='<div class="card"><b>記憶帳本（'+ledger.length+' / 120）</b>';
 if(!ledger.length)h+='<div class="mut">未有帳本條目，玩落去會自動記。</div>';
 ledger.slice().reverse().forEach(function(e){
  h+='<div class="stat"><span>'+(e.player?'<span class="tag">玩家備忘</span>':'<span class="tag">'+esc(e.kind)+'</span>')
  +esc(e.text)+'<div class="mut">第 '+e.turn+' 回合'+(e.tags&&e.tags.length?' · '+esc(e.tags.join('、')):'')+'</div></span>'
  +'<button class="btn-sm btn-red" onclick="deleteMemo(\\''+e.id+'\\')">刪除</button></div>'});
 h+='<div class="mut">記錯咗就刪，刪咗故事就唔會再跟嗰條。</div></div>';
 var sums=(d.chapter_summaries||[]).concat(mem.segmentSummaries||[]);
 if(sums.length)h+='<div class="card"><b>章節與段落摘要</b>'+sums.map(function(s){
  return '<div class="stat"><span>'+esc(s)+'</span></div>'}).join('')+'</div>';
 if(mem.pastWorlds&&mem.pastWorlds.length)h+='<div class="card"><b>走過的世界</b>'+mem.pastWorlds.map(function(w){
  return '<div class="stat"><span>'+esc(w.line)+'</span></div>'}).join('')+'</div>';
 return h}
function addMemo(){var v=el('memoText').value.trim();if(!v){alert('備忘唔可以空白。');return}
 api('/api/saves/'+S.save.id+'/memory/add','POST',{text:v}).then(function(r){
  if(S.memoryData)S.memoryData.memory=r.memory;
  if(S.save&&S.save.state)S.save.state.memory=r.memory;
  renderLayers();saveLocalSnapshot();
 }).catch(function(e){alert(e.message)})}
function deleteMemo(id){if(!confirm('刪除呢條記憶？故事之後唔會再跟佢。'))return;
 api('/api/saves/'+S.save.id+'/memory/delete','POST',{id:id}).then(function(r){
  if(S.memoryData)S.memoryData.memory=r.memory;
  if(S.save&&S.save.state)S.save.state.memory=r.memory;
  renderLayers();saveLocalSnapshot();
 }).catch(function(e){alert(e.message)})}
function login(){api('/api/login','POST',{pin:el('pin').value}).then(boot).catch(function(e){el('err').textContent=e.message})}
function logout(){api('/api/logout','POST',{}).then(function(){S.view='login';S.save=null;S.drawer=false;render()})}
function boot(){return Promise.all([api('/api/saves'),api('/api/worlds'),api('/api/custom-worlds'),api('/api/usage'),api('/api/profile')]).then(function(r){
 S.saves=r[0].saves;S.worlds=r[1].worlds;S.customs=r[2].worlds;S.usage=r[3];S.profile=r[4].profile;
 S.profile.completed_worlds=r[1].completed_worlds||S.profile.completed_worlds||[];
 S.profile.advanced_unlocked=r[1].advanced_unlocked;S.profile.custom_unlocked=r[1].custom_unlocked;
 syncStoryLen();
 if(!S.profile.prologue_done_at){startPrologue(false)}else{S.view='shelf';render()}
 }).catch(function(){S.view='login';render()})}
function refreshLists(){return Promise.all([api('/api/saves'),api('/api/custom-worlds'),api('/api/usage'),api('/api/worlds'),api('/api/profile')]).then(function(r){
 S.saves=r[0].saves;S.customs=r[1].worlds;S.usage=r[2];S.worlds=r[3].worlds;S.profile=r[4].profile;
 S.profile.completed_worlds=r[3].completed_worlds||[];S.profile.advanced_unlocked=r[3].advanced_unlocked;S.profile.custom_unlocked=r[3].custom_unlocked;syncStoryLen();render()})}
/* ---------- 序章（捲動揭示，約1500字） ---------- */
var PROLOGUE=[
'凌晨三點十七分，你還沒有睡。你順著一串早就失效的連結往下點，繞過三個跳轉頁，點到一個連搜尋引擎都找不到的地方。那是一個沒有名字的論壇，版面黑得像一口井，只有白字一行一行往上爬。沒有廣告，沒有註冊按鈕，訪客欄永遠顯示：一個人正在閱讀。你想退出，手指卻比理智慢了一拍。',
'置頂帖只有一行標題：《電子幻夢館》接入須知。帖文說，這不是一款需要下載的遊戲，沒有官網，沒有伺服器，也沒有人知道是誰寫的。它只在人睡著之後運行，夢就是登入畫面，潛意識就是帳號。你在那邊學過的本事、欠下的恩怨、走過的路，醒來後都不會歸零。帖文最後寫著：想清楚再進來，門只從外面開，進去的人自己找路回來。',
'教學帖寫得很認真，像在教人游泳。第一，睡前默念一句只有自己知道的錨點句，念到呼吸慢下來，慢到能聽見自己的心跳。第二，入夢後先看自己的雙手，手指數目對了，代表你真的醒在夢裡；數目不對，就閉眼再數一次。第三，不要急著跑，先記住你站在哪裡、誰在看你、腳下是什麼地面。回帖的人補充：第一次接入，多半會站在一片門前，門後是九十五個世界，怕的不是選錯，是不敢選。',
'有人把接入步驟抄成口訣，貼在帖文二樓：燈全關，手機放遠，錨點句念三遍，第三遍只念一半，留半句在夢裡接。還有人提醒，接入前不要喝酒，不要帶著怒氣睡，夢會把情緒放大，放大到你分不清哪邊是真。你看著看著，下意識跟著調整呼吸，房間忽然安靜得不像話，連冰箱的嗡鳴都像退到了很遠的地方。',
'經驗分享區熱鬧得不像暗網。有人在雪原世界學了三年劍，醒來後切菜的手勢都變了；有人在海港世界開小店，欠債的客人跨了兩個世界來還錢；也有人警告，千萬不要在夢裡隨口許諾，那邊的人記性比現實好，恩會記，仇更會記。還有人曬出一張手繪地圖，說是某個世界的碼頭，底下回帖全是去過的人在補地名，像在共同維護一座不存在的城市。你一頁一頁往下翻，窗外天色漸亮，你卻只想立刻睡著。',
'翻到最後一頁，氣氛忽然變了。一個帳號三個月前留下一句話：今晚不要叫醒我，我去把欠她的東西還完。之後他再沒有發過帖。有人說他現實裡睡得很沉，怎麼叫都不醒，家人每天替他翻身；也有人說，那個帳號偶爾會在凌晨上線幾秒，什麼都不寫，只在別人的帖文下回一個字：到。還有人翻出他更早的帖，他說那邊有個人等了他很多年，等到頭髮都白了。版主鎖了那帖，理由是：他還在路上，不要催。',
'你準備關掉頁面時，右下角彈出私訊，發件人是版主，頭像一片空白。他說：你看了整晚還沒有走，說明門已經認得你了。這個論壇不是給人看的，是給人選的。進去之前，先把名字留下。現實的名字不要用，夢裡的人只認你在夢裡的名字，叫錯一次，路就會歪一次；名字一旦留下，恩怨簿上就會有你一頁。',
'名字留下的那一刻，私訊又跳出一行字：好，{name}。還差最後一步，夢要先知道你以什麼形相站在門前。不要想太久，第一個浮上來的答案，通常就是潛意識替你選好的。選定之後，睡前默念錨點句，呼吸放慢，記得在夢裡先看雙手。如果聽見有人叫你的名字，不要回頭，先數手指；手指對了，才可以應。',
'當晚你躺下，房間安靜得只剩下心跳。你默念錨點句，一遍，兩遍，第三遍只念一半，呼吸像退潮一樣慢下去。意識沉到底之前，你彷彿又看見那個論壇，在線人數從一個變成了兩個，版主的頭像閃了一下，像在目送。然後霧漫上來，腳下是冰涼的石面，面前立著一排望不到盡頭的門，每扇門後都有不同的風聲：潮聲、劍鳴、雨聲、鐘聲，還有不知哪裡傳來的市集人聲。',
'{name}，九十五個世界在等你。夢門不會問你想去哪裡，它會先替你推開一扇起始世界的門——除非你自己伸手去選。記住版主最後的叮囑：先走完一個起始世界，先推得開進階世界的門；本事和器物不能預先設定，只能在故事裡一樣一樣賺回來。你看了一眼自己的雙手，十根手指，一根不多。門，開了。'];
/* 段落索引：0-6 故事 → 名字卡 → 7 → 性別卡 → 8-9 → 夢門 */
function startPrologue(replay){S.pro={shown:1,name:(S.profile&&S.profile.name)||'',gender:(S.profile&&S.profile.gender)||'',replay:replay,named:false,gendered:false};
 S.view='prologue';S.drawer=false;render();window.scrollTo(0,0)}
function rewatchPrologue(){startPrologue(true)}
function proText(t){return t.split('{name}').join(S.pro.name||'旅人')}
function proParas(from,to){var h='';
 for(var i=from;i<to;i++)h+='<div class="proPara revealP"><p>'+esc(proText(PROLOGUE[i]))+'</p></div>';
 return h}
function viewPrologue(){var p=S.pro;
 var h=head()+'<div class="mut" style="text-align:center;letter-spacing:.4em">序 章</div>';
 h+=proParas(0,Math.min(p.shown,7));
 if(p.shown<7){
  h+='<div style="text-align:center;margin:14px 0"><button class="btn-gold" style="padding:12px 44px;letter-spacing:.3em" onclick="proNext()">繼 續</button></div>'
   +'<div style="text-align:center"><button class="btn-sm" onclick="S.pro.shown=7;render();scrollBottom(true)">跳過序章</button></div>';
  return h}
 if(!p.named){
  h+='<div class="inlineCard"><div class="mut">版主的私訊停在那裡，像在等你打字。論壇要求留低夢中名字——這將會是你在九十五界行走的名字。</div>'
  +'<label>夢中名字（20字內）</label><input id="proName" maxlength="20" value="'+esc(p.name)+'" placeholder="例如：沈行舟">'
  +'<div class="err" id="proErr"></div><button class="btn-gold" style="width:100%;padding:12px;letter-spacing:.3em" onclick="proName()">留 下 名 字</button></div>';
  return h}
 h+=proParas(7,8);
 if(!p.gendered){
  h+='<div class="inlineCard"><label>夢中形相</label><div class="genderRow">'+['男','女','不透露'].map(function(g){
    return '<button class="'+(p.gender===g?'on':'')+'" onclick="S.pro.gender=\\''+g+'\\';render()">'+g+'</button>'}).join('')+'</div>'
  +'<div class="err" id="proErr"></div><button class="btn-gold" style="width:100%;padding:12px;letter-spacing:.3em" onclick="proGender()">定 下 形 相</button></div>';
  return h}
 h+=proParas(8,Math.min(p.shown,10));
 if(p.shown<10){
  h+='<div style="text-align:center;margin:14px 0"><button class="btn-gold" style="padding:12px 44px;letter-spacing:.3em" onclick="proNext()">繼 續</button></div>';
 }else{
  h+='<div style="text-align:center;margin:14px 0"><button class="btn-gold" style="padding:12px 44px;letter-spacing:.3em" onclick="proFinish()">'+(p.replay?'返 回':'推 開 第 一 扇 門')+'</button></div>'
   +(p.replay?'<div style="text-align:center"><button class="btn-sm" onclick="proFinish(true)">用新名字／形相更新</button></div>':'');
 }
 return h}
function proNext(){S.pro.shown++;render();setTimeout(function(){scrollBottom(true)},40)}
function proName(){var v=el('proName').value.trim();
 if(!v){el('proErr').textContent='名字唔可以空白，夢裡的人要靠它認你。';return}
 S.pro.name=v;S.pro.named=true;S.pro.shown=Math.max(S.pro.shown,8);render();
 setTimeout(function(){scrollBottom(true)},40)}
function proGender(){if(!S.pro.gender){el('proErr').textContent='揀一個形相先。';return}
 S.pro.gendered=true;S.pro.shown=Math.max(S.pro.shown,9);render();
 setTimeout(function(){scrollBottom(true)},40)}
function proFinish(update){var p=S.pro;
 if(p.replay&&!update){S.view=S.save?'game':'shelf';render();window.scrollTo(0,0);return}
 api('/api/profile/prologue','POST',{name:p.name,gender:p.gender}).then(function(r){
  S.profile.name=r.profile.name;S.profile.gender=r.profile.gender;S.profile.prologue_done_at=Date.now();
  var saveId=S.pendingReset;S.pendingReset=null;
  proposeGate(saveId);
 }).catch(function(e){alert(e.message)})}
/* ---------- 夢門派界 ---------- */
function proposeGate(saveId,excludeId){
 return api('/api/start/propose','POST',{exclude_world_id:excludeId||''}).then(function(r){
  S.gate={world:r.world,saveId:saveId||null};S.view='gate';S.drawer=false;render();window.scrollTo(0,0);
 }).catch(function(e){alert(e.message)})}
function viewGate(){var g=S.gate;if(!g)return '<div class="card">夢門編織中…</div>';
 var w=g.world;
 var h=head()+'<div class="mut" style="text-align:center;letter-spacing:.4em">夢 門 已 為 你 揀 選</div>'
 +'<div class="card gateCard"><div class="mut">起始世界 · '+esc(w.genre)+' · 危險 '+w.danger+'/9</div>'
 +'<div class="worldName">'+esc(w.name)+'</div><p>'+esc(w.hook)+'</p>'
 +'<div class="mut">主線共十二章，由第一章「'+esc(w.chapter1.title)+'」展開</div>'
 +'<div class="mut" style="margin-top:10px">零技能、空背包入界；本事同器物喺故事入面賺。完成呢個世界十二章主線（至少 24 回合），先解鎖進階世界。</div></div>'
 +'<button class="btn-gold" style="width:100%;padding:15px;letter-spacing:.35em;font-size:18px" onclick="enterGate()">進 入 此 界</button>'
 +'<div style="text-align:center;margin-top:14px"><button onclick="gateChooseSelf()">自己揀世界</button></div>'
 +(g.saveId?'<div class="mut" style="text-align:center;margin-top:10px">重置：舊進度、技能、背包清零；已解鎖嘅進階／自訂世界、名字、性別保留。</div>':'');
 return h}
function gateChooseSelf(){S.resetFor=S.gate?S.gate.saveId:null;S.atlasTab='starter';S.view='atlas';render();window.scrollTo(0,0)}
function enterGate(){var g=S.gate;if(!g)return;
 if(g.saveId){
  api('/api/saves/'+g.saveId+'/reset','POST',{world_id:g.world.id}).then(function(){
   S.gate=null;S.resetFor=null;refreshLists().then(function(){openSave(g.saveId,{reveal:true})});
  }).catch(function(e){alert(e.message)});
 }else{
  api('/api/saves','POST',{world_id:g.world.id,char_name:(S.profile&&S.profile.name)||'',gender:(S.profile&&S.profile.gender)||'不透露'})
  .then(function(r){S.gate=null;refreshLists().then(function(){openSave(r.id,{reveal:true})})})
  .catch(function(e){alert(e.message)});
 }}

/* ---------- 存檔書架 ---------- */
function viewShelf(){var h='<h3>存檔書架</h3>';
 var done=(S.profile&&S.profile.completed_worlds)||[];
 h+='<div class="card">'+(customUnlocked()
   ?'<b class="grn">進階世界與自訂世界已解鎖</b><div class="mut">已完成 '+done.length+' 個世界主線。可以跨界去 81 個進階世界，輸入簡短世界觀生成自訂世界，或匯入其他玩家嘅自訂幻夢。</div>'
   :unlocked()
   ?'<b class="grn">進階幻夢世界已解鎖</b><div class="mut">已完成 '+done.length+' 個世界主線。完成至少一個進階世界十二章主線，再解鎖自訂世界（創造／匯入）。</div>'
   :'<b class="gold">先完成一個起始世界</b><div class="mut">第一次遊戲必須由 14 個起始世界開始，走完其中一個世界十二章主線（至少 24 回合），先解鎖 81 個進階世界；完成進階世界後，再解鎖自訂世界。圖鑑只顯示簡介，世界觀同角色唔劇透。</div>')
  +'</div>';
 h+='<button class="btn-gold" style="width:100%;padding:14px;letter-spacing:.3em" onclick="proposeGate(null)">新 人 生 · 夢 門 隨 機 派 界</button>'
  +'<div class="mut" style="text-align:center;margin:6px 0 12px">夢門會隨機揀一個起始世界俾你；想自己揀，去諸界圖鑑。</div>';
 if(!S.saves.length)h+='<div class="card">未有存檔。撳上面「新人生」，夢門即刻派界開局。</div>';
 S.saves.forEach(function(s){h+='<div class="card"><b class="gold">'+esc(s.char_name)+'</b> <span class="tag">'+esc(s.world_name)+'</span><span class="tag">第 '+s.turn_count+' 回合</span><span class="tag">境界 '+(s.realm||1)+'</span>'
  +'<div class="mut">'+esc(s.note||'')+' 更新：'+new Date(s.updated_at).toLocaleString('zh-HK')+'</div>'
  +'<div class="row"><button class="btn-gold" onclick="openSave(\\''+s.id+'\\')">續玩</button>'
  +'<button onclick="noteSave(\\''+s.id+'\\')">備註</button><button onclick="resetSheet(\\''+s.id+'\\')">重置遊戲</button>'
  +'<button class="btn-red" onclick="delSave(\\''+s.id+'\\')">刪除</button></div></div>'});
 h+='<div class="row"><button onclick="go(\\'atlas\\')">諸界圖鑑</button><button onclick="go(\\'custom\\')">自訂世界</button></div>'
  +'<div class="mut" style="text-align:center;margin-top:8px">右上角齒輪係事務選單：角色卡、背包、存檔管理都在那裡。</div>';
 return h}
function noteSave(id){var n=prompt('存檔備註（30字內）');if(n==null)return;api('/api/saves/'+id+'/note','POST',{note:n}).then(refreshLists)}
function delSave(id){if(!confirm('真係刪除呢個存檔？冇得復原。'))return;api('/api/saves/'+id,'DELETE').then(function(){if(S.save&&S.save.id===id)S.save=null;refreshLists()})}
function resetSheet(id){S.resetFor=id;S.panel='reset';renderLayers()}
function viewReset(){
 return '<div class="card"><h4>重置遊戲</h4>'
 +'<div class="mut">會清零：呢個存檔嘅進度、技能、背包、同伴、恩怨、書籤。<br>會保留：已完成世界同進階解鎖、你嘅夢中名字同性別（除非連序章一齊重置）。<br>重置後夢門隨機派一個起始世界俾你，唔會同上一界重複；除非你主動自己揀，系統唔會再亂跳界。</div>'
 +'<label style="display:block;margin:14px 0"><input type="checkbox" id="resetPro" style="width:auto"> 連序章一齊重置（重新留名、揀形相）</label>'
 +'<button class="btn-gold" style="width:100%;padding:13px;letter-spacing:.25em" onclick="doReset()">確認重置 · 夢門派界</button>'
 +'<div style="text-align:center;margin-top:12px"><button onclick="resetChooseSelf()">自己揀起始世界重置</button></div></div>'}
function doReset(){var id=S.resetFor;var withPro=el('resetPro')&&el('resetPro').checked;
 S.panel=null;
 if(withPro){S.pendingReset=id;startPrologue(false)}
 else proposeGate(id)}
function resetChooseSelf(){S.panel=null;S.atlasTab='starter';S.view='atlas';render();window.scrollTo(0,0)}
/* ---------- 圖鑑與世界詳情 ---------- */
var DOMAIN_HUE={'起步十四界':[36,30],'星塵商路':[45,55],'古神邊境':[265,30],'劍與王冠':[210,35],'霓虹廢土':[320,45],'山海異聞':[150,35],'深海王庭':[195,55],'時鐘塔群':[28,45],'無主之地':[12,40]};
function worldArt(w){var dh=DOMAIN_HUE[w.domain]||[36,30],hue=dh[0],sat=dh[1];
 var seed=0;for(var i=0;i<w.id.length;i++)seed+=w.id.charCodeAt(i)*(i+3);
 var moonX=60+(seed%260),peak=70+(seed%50);
 var c1='hsl('+hue+','+sat+'%,'+(16+seed%10)+'%)',c2='hsl('+((hue+40)%360)+','+(sat+15)+'%,'+(34+seed%14)+'%)',c3='hsl('+hue+','+sat+'%,10%)';
 return '<div class="art" style="background:linear-gradient(180deg,'+c2+','+c1+' 60%,'+c3+')">'
 +'<svg viewBox="0 0 400 150" preserveAspectRatio="none">'
 +'<circle cx="'+moonX+'" cy="38" r="17" fill="rgba(245,235,210,.85)"/>'
 +'<circle cx="'+(moonX+90)+'" cy="24" r="2" fill="rgba(255,255,255,.8)"/><circle cx="'+(moonX-70)+'" cy="30" r="1.6" fill="rgba(255,255,255,.7)"/><circle cx="'+(moonX+150)+'" cy="52" r="1.8" fill="rgba(255,255,255,.6)"/>'
 +'<path d="M0,150 L70,'+peak+' L140,118 L215,'+(peak-18)+' L300,112 L400,64 L400,150 Z" fill="rgba(0,0,0,.42)"/>'
 +'<path d="M0,150 L110,'+(peak+34)+' L230,126 L400,96 L400,150 Z" fill="rgba(0,0,0,.55)"/>'
 +'<path d="M0,138 Q60,130 120,138 T240,138 T400,138 L400,150 L0,150 Z" fill="rgba(255,255,255,.10)"/>'
 +'</svg><img src="/img/world/'+w.id+'?v=3" alt="" loading="lazy" onerror="this.remove()"></div>'}
function worldLocked(w){return !w.starter&&!unlocked()}
function viewAtlas(){var q=(S.q||''),d=S.domain||'全部',tab=S.atlasTab;
 var domains=['全部','星塵商路','古神邊境','劍與王冠','霓虹廢土','山海異聞','深海王庭','時鐘塔群','無主之地'];
 var list=S.worlds.filter(function(w){return (tab==='starter'?w.starter:!w.starter)&&(d==='全部'||w.domain===d)&&(!q||(w.name+w.genre+w.hook).indexOf(q)>=0)});
 var here=S.save?S.save.world_name:'';
 var done=(S.profile&&S.profile.completed_worlds)||[];
 var h='<h3 style="letter-spacing:.35em">諸 界 圖 鑑</h3>'
 +(here?'<div class="mut">● 所在　<b class="gold">'+esc(here)+'</b></div>':'')
 +'<div class="tabs"><button class="'+(tab==='starter'?'on':'')+'" onclick="S.atlasTab=\\'starter\\';S.domain=\\'全部\\';render()">起始世界</button>'
 +'<button class="'+(tab==='star'?'on':'')+'" onclick="S.atlasTab=\\'star\\';render()">進階幻夢世界</button>'
 +'<span style="flex:1"></span><button onclick="go(S.save?\\'game\\':\\'shelf\\')">關閉</button></div>'
 +'<input placeholder="搜尋世界名／題材…" value="'+esc(q)+'" oninput="S.q=this.value;render();var i=document.querySelector(\\'input\\');i.focus();i.setSelectionRange(i.value.length,i.value.length)">'
 +(tab==='star'?'<div class="nav">'+domains.map(function(x){return '<button class="'+(d===x?'on':'')+'" onclick="S.domain=\\''+x+'\\';render()">'+x+'</button>'}).join('')+'</div>':'')
 +'<div class="mut">顯示 '+list.length+' 界 · '+(tab==='starter'?'完成任何一個起始世界十二章主線，解鎖進階世界':'每界有固定世界觀與角色，圖鑑唔劇透，入界先慢慢探索')
 +(tab==='star'&&!unlocked()?' · <span class="gold">未解鎖：先完成一個起始世界</span>':'')+'</div><div class="grid">';
 list.forEach(function(w){var locked=worldLocked(w);
  h+='<button class="card world" onclick="worldDetail(\\''+w.id+'\\')">'+worldArt(w)
  +'<div class="meta"><b style="font-size:19px">'+esc(w.name)+'</b>'+(done.indexOf(w.id)>=0?' <span class="tag">已完成</span>':'')+'<br><span class="mut">'+esc(w.domain)+' · '+esc(w.genre)+' · 危險 '+w.danger+'/9'+(locked?' · 未解鎖':'')+'</span>'
  +'<div class="mut">'+esc(w.hook)+'</div></div></button>'});
 return h+'</div>'}
function worldDetail(id){S.view='detail';S.detail=null;S.detailTab='lore';S.charOpen=null;render();
 api('/api/worlds/'+id).then(function(r){S.detail=r;render();window.scrollTo(0,0)})
 .catch(function(e){alert(e.message);go('atlas')})}
function viewDetail(){if(!S.detail)return '<div class="card">載入中…</div>';
 var w=S.detail.world,locked=worldLocked(w);
 var canStart=!locked;
 var canTravel=S.save&&!locked&&S.save.state.worldId!==w.id;
 var h='<button class="btn-sm" onclick="go(\\'atlas\\')">← 返圖鑑</button>'
 +'<div class="card" style="padding:0;overflow:hidden">'+worldArt(w)
 +'<div style="padding:14px 16px"><b style="font-size:22px">'+esc(w.name)+'</b>'
 +(S.detail.completed?' <span class="tag">主線已完成</span>':'')
 +'<div class="mut">'+esc(w.domain)+' · '+esc(w.genre)+' · 危險 '+w.danger+'/9 · 主線共十二章</div>'
 +'<p>'+esc(w.hook)+'</p>'
 +'<div class="mut">世界觀、角色同主線內容唔喺圖鑑劇透，入界之後喺故事入面慢慢探索。</div></div></div>';
 if(locked)h+='<div class="card"><b class="gold">未解鎖進階世界</b><div class="mut">要先完成一個起始世界十二章主線（至少 24 回合），先可以入界或跨界過嚟。</div></div>';
 if(S.resetFor&&canStart)h+='<div class="card"><button class="btn-gold" style="width:100%" onclick="resetToWorld(\\''+w.id+'\\')">重置到此界（清零重開）</button>'
  +'<div class="mut">你主動揀咗呢個起始世界重置，舊進度清零，解鎖保留。</div></div>';
 if(canTravel&&!S.resetFor)h+='<div class="card">帶現有角色跨界嚟呢度：已學技能、背包物品、同伴、恩怨全部保留，入界唔可以重新設定本事。船資 '+(20+w.danger*5)+' 界幣。'
  +'<button class="btn-gold" style="width:100%;margin-top:8px" onclick="travel(\\''+w.id+'\\')">跨界前往（船資 '+(20+w.danger*5)+' 界幣）</button></div>';
 if(canStart&&!S.resetFor)h+='<div class="card"><button class="btn-gold" style="width:100%" onclick="startCreate(\\''+w.id+'\\')">以新角色入此界</button>'
  +'<div class="mut">新角色零技能、空背包，體魄10／心智10／機運0／魅力10。技能道具只能喺故事入面學同賺。</div></div>';
 return h}
function resetToWorld(worldId){var id=S.resetFor;if(!id)return;
 if(!confirm('重置到呢個世界？舊進度、技能、背包清零，解鎖保留。'))return;
 api('/api/saves/'+id+'/reset','POST',{world_id:worldId}).then(function(){
  S.resetFor=null;refreshLists().then(function(){openSave(id,{reveal:true})});
 }).catch(function(e){alert(e.message)})}
function startCreate(id){S.createWorld=S.worlds.filter(function(x){return x.id===id})[0];S.createCustom=null;S.view='create';render();window.scrollTo(0,0)}
function viewCreate(){var w=S.createWorld,c=S.createCustom;
 var title=c?('自訂世界：'+c.name):(w.name+'（'+w.domain+' · '+w.genre+'）');
 var info=c?('<p>'+esc(c.brief||c.intro||'')+'</p><div class="mut">題材 '+esc(c.genre)+' · 已生成官方規格：逾一萬字世界觀、20 個固定角色、十二章主線（唔劇透）</div>')
  :worldArt(w)+'<p>'+esc(w.hook)+'</p><div class="mut">危險度 '+w.danger+'/9 · 主線共十二章，世界觀同角色入界先探索，圖鑑唔劇透</div>';
 var locked=c?!customUnlocked():worldLocked(w);
 var preName=(S.profile&&S.profile.name)||'',preGender=(S.profile&&S.profile.gender)||'不透露';
 return '<button class="btn-sm" onclick="go(\\'atlas\\')">← 返圖鑑</button><h3>建立角色</h3><div class="card"><b class="gold">'+esc(title)+'</b>'+info+'</div>'
 +(locked?'<div class="card"><b class="gold">未解鎖</b><div class="mut">'+(c?'完成至少一個進階世界十二章主線，先可以進入自訂世界。':'先完成一個起始世界十二章主線，先可以進入進階世界。')+'</div></div>'
 :'<div class="card"><label>角色姓名</label><input id="cname" maxlength="20" value="'+esc(preName)+'" placeholder="留白用夢中名字">'
 +'<label>性別</label><select id="cgender">'+['男','女','不透露'].map(function(g){return '<option'+(preGender===g?' selected':'')+'>'+g+'</option>'}).join('')+'</select>'
 +'<div class="card" style="margin:10px 0"><b>入界條件</b><div class="mut">唔可以預先設定技能、道具、身世或四維。新角色：體魄 10／心智 10／機運 0／魅力 10，正義／暴力／名聲／隱密 0，血量氣脈全滿，零技能、空背包、界幣 0。技能要喺故事入面學藝、拜師、頓悟；道具要拾取、購買、打造或受贈。</div></div>'
 +'<div class="err" id="err"></div><button class="btn-gold" style="width:100%" onclick="createSave()">入 此 界</button></div>')}
function createSave(){var body={world_id:S.createWorld?S.createWorld.id:null,custom_world_id:S.createCustom?S.createCustom.id:null,
  char_name:el('cname').value,gender:el('cgender').value};
 api('/api/saves','POST',body).then(function(r){S.resetFor=null;openSave(r.id,{reveal:true})}).catch(function(e){el('err').textContent=e.message})}
/* ---------- 自訂世界 ---------- */
function viewCustom(){var h='<h3>自訂世界</h3>';
 if(!customUnlocked())h+='<div class="card"><b class="gold">未解鎖自訂世界</b><div class="mut">完成至少一個進階世界主線十二章，先開放自訂世界：輸入簡短世界觀生成官方規格世界，亦可以匯入其他玩家嘅自訂幻夢。'
  +(unlocked()?'你已解鎖進階世界，去完成一個先啦。':'你仲要先完成起始世界解鎖進階。')+'</div></div>';
 S.customs.forEach(function(c){h+='<div class="card"><b class="gold">'+esc(c.name)+'</b> <span class="tag">'+esc(c.genre)+'</span>'
 +'<div class="mut">'+esc(c.brief||c.intro||'')+'</div>'
 +'<div class="row"><button class="btn-gold" '+(customUnlocked()?'':'disabled')+' onclick="startCustom(\\''+c.id+'\\')">開局</button>'
 +'<button '+(customUnlocked()&&S.save?'':'disabled')+' onclick="travelCustom(\\''+c.id+'\\')">帶現有角色跨界</button>'
 +'<button onclick="exportCustomById(\\''+c.id+'\\')">匯出</button>'
 +'<button class="btn-red" onclick="delCustom(\\''+c.id+'\\')">刪除</button></div></div>'});
 h+='<div class="card"><b>創造新世界</b><div class="mut">只需簡短世界觀，系統會參照官方夢世界規格生成：逾一萬字世界觀、20 個固定角色、十二章主線、力量規則與代價。生成內容唔喺圖鑑劇透。</div>'
 +'<label>世界名稱</label><input id="wname" maxlength="40" '+(customUnlocked()?'':'disabled')+'>'
 +'<label>題材（可選）</label><select id="wgenre" '+(customUnlocked()?'':'disabled')+'>'
 +['其他','武俠','仙俠','奇幻','科幻','現代','校園','末日','宮廷','歷史','恐怖'].map(function(g){return '<option>'+g+'</option>'}).join('')+'</select>'
 +'<label>簡短世界觀（建議 50–500 字：背景、力量規則與代價、核心衝突）</label>'
 +'<textarea id="wbrief" maxlength="500" rows="5" '+(customUnlocked()?'':'disabled')+' placeholder="例如：一座被濃霧包圍的海邊小鎮，燈塔每晚只亮三次……"></textarea>'
 +'<div class="err" id="err"></div><button class="btn-gold" style="width:100%" '+(customUnlocked()?'':'disabled')+' onclick="saveCustom()">生成自訂世界</button></div>'
 +'<div class="card"><b>匯入其他玩家嘅自訂幻夢</b><div class="mut">上傳 .dreamworld 檔，或者貼上匯出碼。匯入後會生成同一個世界，加入你嘅自訂世界列表。</div>'
 +'<label>匯入檔案</label><input type="file" id="impWorldFile" accept=".dreamworld,.json" '+(customUnlocked()?'':'disabled')+'>'
 +'<label>或者貼上匯出碼</label><textarea id="impWorldCode" rows="3" '+(customUnlocked()?'':'disabled')+' placeholder="貼上匯出碼…"></textarea>'
 +'<div class="err" id="impErr"></div><button style="width:100%" '+(customUnlocked()?'':'disabled')+' onclick="importCustomWorld()">匯入自訂幻夢</button></div>'
 +'<div class="row"><button onclick="go(\\'shelf\\')">存檔書架</button><button onclick="go(\\'atlas\\')">諸界圖鑑</button></div>';
 return h}
function startCustom(id){S.createCustom=S.customs.filter(function(c){return c.id===id})[0];S.createWorld=null;S.view='create';render()}
function travelCustom(id){if(!S.save){alert('先開一個存檔，或者用「開局」以新角色入界。');return}
 if(!confirm('帶現有角色跨界去呢個自訂世界？技能、背包、同伴、恩怨保留，要俾船資。'))return;
 api('/api/saves/'+S.save.id+'/travel-custom','POST',{custom_world_id:id})
 .then(function(){openSave(S.save.id,{reveal:true})}).catch(function(e){alert(e.message)})}
function delCustom(id){if(!confirm('刪除呢個自訂世界？進行中存檔唔會被刪，但之後入唔返呢界。'))return;api('/api/custom-worlds/'+id,'DELETE').then(refreshLists)}
function saveCustom(){var body={name:el('wname').value,genre:el('wgenre').value,brief:el('wbrief').value};
 api('/api/custom-worlds','POST',body).then(function(r){
  alert('自訂世界「'+r.name+'」已生成：世界觀 '+r.generated.char_count.toLocaleString()+' 字、'+r.generated.characters+' 個固定角色、'+r.generated.chapters+' 章主線。');
  refreshLists()}).catch(function(e){el('err').textContent=e.message})}
function downloadFile(name,content,type){var blob=content instanceof Blob?content:new Blob([content],{type:type||'application/json'});
 var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400)}
function exportCustomById(id){api('/api/custom-worlds/'+id+'/export').then(function(r){
 downloadFile(r.payload.name+'.dreamworld',JSON.stringify(r.payload,null,2));
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(r.code).catch(function(){});
 alert('已匯出「'+r.payload.name+'」.dreamworld 檔，匯出碼亦已複製（如果瀏覽器容許），可以分享俾其他玩家匯入。');
}).catch(function(e){alert(e.message)})}
function exportCustomWorld(){if(S.save&&S.save.custom_world_id)exportCustomById(S.save.custom_world_id)}
function readFileText(input){return new Promise(function(res,rej){
 var f=input.files&&input.files[0];if(!f)return res('');
 if(f.size>2*1024*1024)return rej(new Error('檔案太大（上限 2MB）。'));
 var rd=new FileReader();rd.onload=function(){res(String(rd.result||''))};
 rd.onerror=function(){rej(new Error('讀唔到檔案。'))};rd.readAsText(f)})}
function importCustomWorld(){var fileEl=el('impWorldFile'),code=el('impWorldCode').value.trim();
 readFileText(fileEl).then(function(text){
  var payload=null;
  if(text){try{payload=JSON.parse(text)}catch(e){throw new Error('檔案唔係有效 JSON。')}}
  return api('/api/custom-worlds/import','POST',payload?{payload:payload}:{code:code});
 }).then(function(r){alert('已匯入自訂幻夢「'+r.name+'」'+(r.existed?'（你已經有呢個世界）':'')+'，可以開局或者帶現有角色跨界。');refreshLists()})
 .catch(function(e){var x=el('impErr');if(x)x.textContent=e.message;else alert(e.message)})}
function viewGuide(){return '<h3>新手教學</h3><div class="card">'
 +'<p class="narr">第一，夢門派界。過完序章，或者重置遊戲嗰陣，夢門會隨機揀一個起始世界俾你，顯示「夢門已為你揀選」卡，撳「進入此界」即刻開局；想自己揀，先撳「自己揀世界」去圖鑑。除非你主動換世界，系統唔會亂跳界。</p><p class="narr">'
 +'第二，起始世界。第一次入《電子幻夢館》，要先走完一個起始世界十二章主線（至少 24 回合），先解鎖 81 個進階幻夢世界；完成進階世界後，再解鎖自訂世界。每個世界都有固定一萬字世界觀同 20 個固定角色，但圖鑑唔劇透，入界先慢慢探索。</p><p class="narr">'
 +'第三，捲動閱讀。序章同故事都係連續捲動嘅小說流，舊回合喺上、新回合喺下；送出行動之後畫面會停喺你啱啱揀嘅選擇同新故事開頭，唔會跳到底要你碌返上去，新內容喺下面逐段出現，撳「新故事 ↓」先至落到底。右邊上下掣跳回合。</p><p class="narr">'
 +'第四，每回合兩種玩法。點右下「選項」開編號面板，點一項即送出；或者喺底部自己打字出手，寫得越具體越著數——指出敵人破綻、用現場物件、講大話同時暗算，都有機會越階翻盤。齋寫「我打佢」，就係硬拚食虧。用 ** 包住想達成嘅結果係粗體宣告，系統按實力裁決，唔可以跳章、唔可以憑空學神功執神器。送出後正文會逐段浮現，撳一下顯示全部。</p><p class="narr">'
 +'第五，技能道具只能玩出嚟。入界唔可以預先設定本事同裝備，新角色零技能空背包。技能要學藝、拜師、頓悟；道具要拾取、購買、打造、受贈。技能上限 12 個、背包 40 格，滿咗要去角色卡忘記技能、背包卡丟掉物品。</p><p class="narr">'
 +'第六，行動卡。每回合正文之後會出行動卡：狀態、血量、氣脈、地點時間，同體魄／心智／機運／魅力、正義／暴力／名聲／隱密八格，撳卡頭可以摺疊。施展技能消耗氣脈，休息同私人界域回復；血量歸零會昏迷，喺私人界域醒來。</p><p class="narr">'
 +'第七，左上角一個掣切換 🌙 夜、☀️ 醒、⭐️ 霧三種閱讀背景，Aa 調字號行距，右上角齒輪係事務選單，有角色卡、背包卡、諸界圖鑑、紀事重讀、書籤回溯、擂台、存檔管理同重溫序章；右下「選項」掣係故事選項。</p><p class="narr">'
 +'第八，故事長度同記憶。齒輪選單「故事生成設定」可以揀短篇約 500 字或長篇約 1000 字，即時生效。故事用分層記憶記住前文：帳本記承諾恩怨伏筆、章節摘要、跨界膠囊，玩超長篇章或者跨世界都唔會失憶，亦唔會因為前文長而燒多額度；齒輪選單「記憶卷」可以睇、刪記錯嘅條目，仲可以親手加備忘。'
 +'第九，自訂世界同存檔。完成進階世界後，輸入簡短世界觀就可以生成自訂世界，亦可以匯入其他玩家嘅 .dreamworld；遊玩自訂世界嗰陣，事務選單有「匯出自訂幻夢」分享俾人。存檔管理可以匯出／匯入存檔，每次行動亦會自動本地存檔。親密情節會以隱義方式淡出過場，唔會出警告打斷故事。第十，額度。每回合用 Cloudflare 免費額度，遊戲每日上限 8,000 Neurons，朝早八點重置，唔使俾錢。'
 +'</p></div><div class="row"><button onclick="go(\\'shelf\\')">存檔書架</button><button onclick="go(\\'atlas\\')">諸界圖鑑</button></div>'}
/* ---------- 遊戲（捲動小說流 + 行動卡） ---------- */
function openSave(id,opts){opts=opts||{};
 return api('/api/saves/'+id+'?limit=12').then(function(r){
  S.save=r.save;S.turns=r.turns;S.bookmarks=r.bookmarks;
  S.hasMore=r.has_more;S.oldestN=r.oldest_n;
  S.view='game';S.panel=null;S.pendingTurn=false;
  localGet('save:'+id).then(function(local){
   if(local&&local.payload&&local.payload.save){
    var lt=local.payload.save.turn_count||0,st=S.save.turn_count||0;
    if(lt>st||(lt===st&&local.saved_at>(S.save.updated_at||0)+60000&&
       JSON.stringify(local.payload.save.state)!==JSON.stringify(S.save.state))){
     S.localConflict=local;render();return;
    }
   }
   S.localConflict=null;saveLocalSnapshot();
  }).catch(function(){saveLocalSnapshot()});
  var last=S.turns[S.turns.length-1];
  if(opts.reveal&&last)startReveal(last.n);else S.reveal=null;
  if(opts.anchor!=null){S.anchorTurn=opts.anchor;S.stickBottom=false}
  else if(opts.reveal&&last){S.anchorTurn=last.n;S.stickBottom=false}
  else S.stickBottom=true;
  render();
 })}
function loadEarlier(){if(!S.hasMore||S.oldestN==null)return;
 var keepY=window.scrollY,keepH=document.documentElement.scrollHeight;
 api('/api/saves/'+S.save.id+'?limit=12&before='+S.oldestN).then(function(r){
  S.turns=r.turns.concat(S.turns);S.hasMore=r.has_more;S.oldestN=r.oldest_n;
  render();
  window.scrollTo(0,keepY+(document.documentElement.scrollHeight-keepH));
 }).catch(function(e){alert(e.message)})}
function st(){return S.save.state}
function statGrid(x){var cells=[['體魄',x.stats.body],['心智',x.stats.mind],['機運',x.stats.luck],['魅力',x.stats.charm],
 ['正義',x.virtues.benevolence],['暴力',x.virtues.wrath],['名聲',x.virtues.fame],['隱密',x.virtues.secrecy]];
 return '<div class="statGrid">'+cells.map(function(c){
  return '<div class="statCell"><div class="k">'+c[0]+'</div><div class="v">'+c[1]+'</div></div>'}).join('')+'</div>'}
function actionCard(t,isLast){var s=S.save,x=st();
 var mp=x.mp==null?50:x.mp,maxmp=x.maxmp||50;
 var ch=x.chapter||{};
 var open=S.cardOpen[t.n];if(open===undefined)open=isLast;
 var h='<div class="actionCard"><div class="cardHead" onclick="toggleCard('+t.n+','+(isLast?'true':'false')+')">'
 +'<span><span class="realm">狀態</span></span>'
 +'<span class="fold">'+esc(s.char_name)+' · 境界 '+(s.realm||1)+' · 第 '+t.n+' 回合 '+(open?'▴':'▾')+'</span></div>'
 +'<div class="bars"><span>血量</span><div class="bar hp"><i style="width:'+Math.max(0,x.hp/x.maxhp*100)+'%"></i></div><span>'+x.hp+'</span>'
 +'<span>氣脈</span><div class="bar mp"><i style="width:'+Math.max(0,mp/maxmp*100)+'%"></i></div><span>'+mp+'</span></div>';
 if(open){
  h+='<div class="loc">• '+esc(x.location||s.world_name)+' · '+esc(x.time||'')+(x.injury?' · 傷勢：'+esc(x.injury):'')
  +(ch.worldId?' · 主線第'+ch.idx+'/12章（此界 '+ch.turnsInWorld+' 回合'+(ch.done?'，已完成':'')+'）':'')+'</div>'
  +statGrid(x)
  +'<div class="mut" style="text-align:right;margin-top:8px">電子幻夢館 · 界幣 '+x.money+'</div>';
 }
 return h+'</div>'}
function toggleCard(n,isLast){var cur=S.cardOpen[n];if(cur===undefined)cur=isLast;
 S.cardOpen[n]=!cur;render()}
function turnHtml(t,isLast){
 var h='<section class="turn" id="turn-'+t.n+'">';
 if(t.action)h+='<div class="playerAct">'+esc(t.action)+'</div>';
 if(t.pending){
  h+='<div class="loading">夢境編織中<span class="dot">…</span></div></section>';
  return h}
 var ps=paras(t.narrative);
 var revealing=S.reveal&&S.reveal.n===t.n&&S.reveal.idx<ps.length;
 var show=revealing?ps.slice(0,S.reveal.idx):ps;
 h+='<div class="narr"'+(revealing?' onclick="revealAll()" title="撳一下顯示全部"':'')+'>'
  +show.map(function(pp,i){return '<p'+(revealing&&i===show.length-1?' class="revealP"':'')+'>'+esc(disp(pp))+'</p>'}).join('')+'</div>';
 if(revealing){h+='<div class="mut" style="text-align:center">撳正文顯示全部</div></section>';return h}
 var hasCheck=t.check&&t.check.result,hasCons=t.consequences&&t.consequences.length;
 if(hasCheck||hasCons)h+='<details class="changes"'+(isLast?' open':'')+'><summary>本回合變動</summary>'
  +(hasCheck?'<div class="check">檢定：'+esc(t.check.stat||'')+(t.check.skill?' · '+esc(t.check.skill):'')+' · 難度 '+esc(t.check.difficulty||'')+' · <b class="gold">'+esc(t.check.result)+'</b><br>'+esc(disp(t.check.reason||''))+'</div>':'')
  +(hasCons?'<div class="cons">'+t.consequences.map(function(c){return esc(disp(c))}).join('；')+'</div>':'')+'</details>';
 h+=actionCard(t,isLast);
 if(isLast&&S.save.turn_count>=1&&!S.pendingTurn)
  h+='<div style="text-align:center"><button class="btn-sm" onclick="regen()">↻ 重新生成（用額度）</button> <button class="btn-sm" onclick="undoTurn()">換個行動重寫</button></div>';
 return h+'</section>'}
function viewGame(){var h='';
 if(S.localConflict)h+='<div class="doneBanner"><b class="gold">本地存檔同伺服器唔同</b><div class="mut">本地：第 '
  +(S.localConflict.payload.save.turn_count||0)+' 回合（'+new Date(S.localConflict.saved_at).toLocaleString('zh-HK')
  +'）；伺服器：第 '+(S.save.turn_count||0)+' 回合。揀用邊個，唔會靜靜雞覆蓋。</div>'
  +'<div style="margin-top:8px"><button class="btn-sm" onclick="resolveConflict(true)">用本地存檔（覆蓋伺服器）</button> '
  +'<button class="btn-sm" onclick="resolveConflict(false)">用伺服器存檔</button></div></div>';
 if(S.completedMsg)h+='<div class="doneBanner"><b class="gold">'+esc(S.completedMsg)+'</b>'
  +'<div style="margin-top:8px"><button class="btn-sm" onclick="S.completedMsg=\\'\\';go(\\'atlas\\')">去諸界圖鑑跨界</button> '
  +'<button class="btn-sm" onclick="S.completedMsg=\\'\\';render()">留喺呢度</button></div></div>';
 h+='<div class="flow" id="flow">';
 if(S.hasMore)h+='<button class="loadEarlier btn-sm" onclick="loadEarlier()">載入更早回合</button>';
 S.turns.forEach(function(t,i){h+=turnHtml(t,i===S.turns.length-1&&!t.pending)});
 h+='</div>';
 h+='<div style="text-align:center;margin:14px 0"><span class="mut">想帶呢個角色去別的世界？</span> <button class="btn-sm" onclick="go(\\'atlas\\')">打開諸界圖鑑</button></div>';
 var dis=S.pendingTurn?'disabled':'';
 h+='<div class="jumpBtns"><button onclick="jumpTurn(-1)" title="上一回合" aria-label="上一回合">⌃</button><button onclick="jumpTurn(1)" title="下一回合" aria-label="下一回合">⌄</button></div>'
 +'<button class="optFab" onclick="if(!S.pendingTurn){S.optSheet=true;renderLayers()}" '+dis+'>選項</button>'
 +'<button class="toBottom" id="toBottom" onclick="scrollBottom(true)">回到底部 ↓</button>'
 +'<div class="fixed" id="inputBar"><div class="in">'
 +'<div class="inputWrap"><textarea id="act" maxlength="500" placeholder="寫下你的行動…" '+dis+' oninput="autoGrow(this)"></textarea>'
 +'<div class="charCount" id="charCount">0/500</div></div>'
 +'<button class="btn-gold submit" id="goBtn" '+dis+' onclick="doAct()">'+(S.pendingTurn?'編織中':'送出')+'</button></div>'
 +'<div class="mut" style="text-align:center" id="actErr"></div></div>';
 return h}
function autoGrow(ta){ta.style.height='auto';
 ta.style.height=Math.min(140,Math.max(54,ta.scrollHeight))+'px';
 var c=el('charCount');if(c)c.textContent=ta.value.length+'/500'}
function startReveal(n){var t=S.turns.filter(function(x){return x.n===n})[0];
 if(!t)return;var total=paras(t.narrative).length;
 S.reveal={n:n,idx:Math.min(1,total),total:total};
 clearInterval(S.revealTimer);
 S.revealTimer=setInterval(function(){
  if(!S.reveal){clearInterval(S.revealTimer);return}
  S.reveal.idx++;
  if(S.reveal.idx>=S.reveal.total){S.reveal=null;clearInterval(S.revealTimer)}
  render();updatePill();
 },520)}
function revealAll(){if(S.reveal){clearInterval(S.revealTimer);S.reveal=null;render();updatePill()}}
function doOption(i){S.optSheet=false;submitAct(st().options[i])}
function doAct(){var v=el('act').value.trim();if(!v){el('actErr').textContent='打啲嘢先，或者點右下「選項」。';return}submitAct(v)}
function submitAct(action){if(S.pendingTurn)return;
 S.pendingTurn=true;S.optSheet=false;
 var optimistic={n:S.save.turn_count+1,action:action,narrative:'',pending:true,check:{},consequences:[]};
 S.turns.push(optimistic);S.anchorTurn=optimistic.n;S.stickBottom=false;render();
 api('/api/saves/'+S.save.id+'/turn','POST',{action:action,arena:!!(st().arena&&st().arena.active)}).then(function(r){
  S.usage=r.usage;S.pendingTurn=false;
  if(r.completed){S.completedMsg='完成「'+r.completed.world_name+'」主線十二章！'+(r.completed.custom_unlocked?'自訂世界已經解鎖。':r.completed.advanced_unlocked?'進階幻夢世界已經解鎖；完成進階世界後再解鎖自訂世界。':'');
   refreshLists().then(function(){openSave(S.save.id,{reveal:true,anchor:optimistic.n})})}
  else openSave(S.save.id,{reveal:true,anchor:optimistic.n});
 }).catch(function(e){
  S.pendingTurn=false;
  S.turns=S.turns.filter(function(t){return t!==optimistic});
  S.pendingAction=action;render();
  var ae=el('actErr');if(ae)ae.textContent=e.message+'（輸入保留咗，唔扣回合）'})}
function undoTurn(){if(!confirm('回滾上一回合？狀態會還原，原行動會填返入輸入框俾你改。'))return;
 api('/api/saves/'+S.save.id+'/undo','POST',{}).then(function(r){S.pendingAction=r.action||'';openSave(S.save.id)}).catch(function(e){alert(e.message)})}
function regen(){if(!confirm('用同一個行動重新生成上一回合？會再用約 '+(storyLen==='long'?'85–110':'55–70')+' Neurons 額度（估計）。'))return;
 api('/api/saves/'+S.save.id+'/regenerate','POST',{}).then(function(r){S.usage=r.usage;openSave(S.save.id,{reveal:true})}).catch(function(e){alert(e.message)})}
function travel(id){api('/api/saves/'+S.save.id+'/travel','POST',{world_id:id}).then(function(){openSave(S.save.id,{reveal:true})}).catch(function(e){alert(e.message)})}

/* ---------- 角色卡 / 背包卡 ---------- */
function viewCharCard(){var s=S.save,x=st();
 var mp=x.mp==null?50:x.mp,maxmp=x.maxmp||50;
 var h='<div class="actionCard"><span class="realm">狀態</span>'
 +'<span class="mut" style="float:right">'+esc(s.char_name)+'（'+esc(s.gender)+'）· 境界 '+(s.realm||1)+' · '+esc(s.world_name)+'</span>'
 +'<div class="bars"><span>血量</span><div class="bar hp"><i style="width:'+Math.max(0,x.hp/x.maxhp*100)+'%"></i></div><span>'+x.hp+'/'+x.maxhp+'</span>'
 +'<span>氣脈</span><div class="bar mp"><i style="width:'+Math.max(0,mp/maxmp*100)+'%"></i></div><span>'+mp+'/'+maxmp+'</span></div>'
 +'<div class="loc">• '+esc(x.location||'')+' · '+esc(x.time||'')+' · 界幣 '+x.money+'</div>'
 +statGrid(x)+'</div>';
 h+='<div class="card"><h4>技能（'+x.skills.length+' / 12）</h4>';
 if(!x.skills.length)h+='<div class="mut">未學任何技能。喺故事入面學藝、拜師、頓悟，先學得到。</div>';
 x.skills.forEach(function(k,ki){h+='<div class="stat"><span><b>'+esc(k.name)+'</b> <span class="tag">'+esc(k.rarity||'普通')+'</span>'
  +'<div class="mut">Lv.'+k.level+' · 熟練度 '+(k.proficiency||0)+'/100 · 來源：'+esc(k.source||'—')+' · 氣脈消耗 '+(k.mpCost||0)+'</div></span>'
  +'<button class="btn-sm btn-red" onclick="forgetSkill('+ki+')">忘記</button></div>'});
 h+='<div class="mut">忘記技能不可逆，唔食額度。跨界保留技能原名。</div></div>';
 h+='<div class="card"><h4>聲望</h4>'+Object.keys(x.reputation||{}).map(function(k){
  return '<div class="stat"><span>'+esc(k)+'</span><span>'+x.reputation[k]+'</span></div>'}).join('')+'</div>';
 return h}
function forgetSkill(ki){var name=st().skills[ki].name;if(!confirm('真係忘記「'+name+'」？不可逆，之後要重新學過。'))return;
 api('/api/saves/'+S.save.id+'/skills/forget','POST',{name:name}).then(function(r){
  S.save.state=r.state;render();S.panel='char';renderLayers()}).catch(function(e){alert(e.message)})}
function viewBag(){var x=st();var h='<div class="card"><h4>背包（'+x.items.length+' / 40 格）</h4>';
 if(!x.items.length)h+='<div class="mut">空空如也。道具要喺故事入面拾取、購買、打造或受贈。</div>';
 x.items.forEach(function(i,ii){h+='<div class="stat"><span><b>'+esc(i.name)+'</b> <span class="tag">'+esc(i.rarity||'普通')+'</span>'
  +(i.slot?' <span class="tag">'+esc(i.slot)+'</span>':'')
  +'<div class="mut">來源：'+esc(i.source||'—')+'</div></span>'
  +'<span>×'+(i.qty||1)+' <button class="btn-sm btn-red" onclick="dropItem('+ii+')">丟掉</button></span></div>'});
 h+='<div class="mut">寫行動時寫明點用邊件嘢，系統會認。冇寫喺背包嘅嘢，憑空變唔出嚟。丟掉唔食額度。</div></div>';return h}
function dropItem(ii){var name=st().items[ii].name,qty=st().items[ii].qty||1;var n=qty;
 if(qty>1){var v=prompt('丟掉幾多件「'+name+'」？（1–'+qty+'，或者打 all 全部丟）','all');
  if(v==null)return;n=(v.trim().toLowerCase()==='all')?'all':parseInt(v);
  if(n!=='all'&&(!n||n<1||n>qty)){alert('數量唔啱。');return}}
 if(!confirm('真係丟掉「'+name+'」'+(n==='all'?'全部':n+' 件')+'？'))return;
 api('/api/saves/'+S.save.id+'/items/drop','POST',{name:name,qty:n}).then(function(r){
  S.save.state=r.state;render();S.panel='bag';renderLayers()}).catch(function(e){alert(e.message)})}
function viewPeople(){var x=st();var h='<div class="card"><h4>同伴</h4>';
 if(!x.companions.length)h+='<div class="mut">暫時獨行。</div>';
 x.companions.forEach(function(c){h+='<div class="stat"><span>'+esc(c.name)+'</span><span class="mut">'+esc(c.note||'')+'</span></div>'});
 h+='</div><div class="card"><h4>紀事恩怨</h4>';
 if(!x.relations.length)h+='<div class="mut">未同人結怨，亦未受大恩。</div>';
 x.relations.forEach(function(r){h+='<div class="stat"><span>'+esc(r.name)+'</span><span>'+esc(r.stance||'')+' '+(r.score>0?'+':'')+r.score+'</span></div>'});
 h+='</div><div class="card"><h4>已認識角色</h4><div class="mut">'+
  ((x.knownChars||[]).length?x.knownChars.map(esc).join('、'):'未認識固定角色，喺故事入面遇見先會記低。')+'</div></div>';
 return h}
function viewHistory(){
 var h='<div class="card"><div class="mut">撳回合跳返主流水位重讀。更早回合喺主流程頂部「載入更早回合」。</div>';
 S.turns.forEach(function(t){h+='<button class="charRow" onclick="jumpToTurn('+t.n+')">'
  +'<b>第 '+t.n+' 回合</b> <span class="mut">'+esc((t.action||'開局').slice(0,40))+'</span></button>'});
 return h+'</div>'}
function jumpToTurn(n){S.panel=null;S.view='game';S.scrollTurn=n;render()}
function viewQuest(){var x=st();var h='<div class="card">';
 if(!x.quests.length)h+='<div class="mut">未有任務，喺故事入面接委託賺界幣。</div>';
 x.quests.forEach(function(q){h+='<div class="stat"><span>'+esc(q.title)+'</span><span class="tag">'+esc(q.status)+'</span></div>'});
 h+='</div><div class="card"><h4>匯出紀錄</h4><label>最近幾回合（1–50）</label><input id="expn" type="number" value="20" min="1" max="50"><button onclick="exportTxt()">下載 txt</button></div>';return h}
function exportTxt(){window.location='/api/saves/'+S.save.id+'/export?n='+(parseInt(el('expn').value)||20)}
function viewDomain(){var x=st();var mp=x.mp==null?50:x.mp;
 return '<div class="card"><div class="mut">脫戰後免費返回，唔食 AI 額度。血量 '+x.hp+'/'+x.maxhp+' · 氣脈 '+mp+'/'+(x.maxmp||50)+'</div>'
 +'<div class="row"><button onclick="domainAct(\\'rest\\')">休息療傷（回血量氣脈）</button><button onclick="domainAct(\\'tidy\\')">整理背包</button></div>'
 +(x.skills.length?'<label>演武技能（消耗 10 氣脈，提升熟練度）</label><select id="trainSkill">'+x.skills.map(function(k){return '<option>'+esc(k.name)+'</option>'}).join('')+'</select>'
 +'<button style="width:100%" onclick="domainAct(\\'train\\')">演武</button>'
 :'<div class="mut">未有技能可演武。先喺故事入面學藝。</div>')
 +'<div class="mut" id="domMsg"></div></div>'}
function domainAct(kind){api('/api/saves/'+S.save.id+'/domain','POST',{kind:kind,skill:el('trainSkill')?el('trainSkill').value:''}).then(function(r){
 S.save.state=r.state;render();S.panel='domain';renderLayers();var m=el('domMsg');if(m)m.textContent=r.message}).catch(function(e){alert(e.message)})}
function viewArena(){var x=st(),a=x.arena;
 if(a&&a.active)return '<div class="card"><h4>擂台：'+esc(a.name)+'</h4>'
  +'<div class="stat"><span>對手血量</span><div class="bar hp"><i style="width:'+Math.max(0,a.hp/a.maxhp*100)+'%"></i></div><span>'+a.hp+'/'+a.maxhp+'</span></div>'
  +'<div class="stat"><span>對手氣勢</span><span>'+a.morale+'</span></div>'
  +'<div class="mut">第 '+a.round+' 招。返去故事，點「選項」或者喺底部打字拆招；施展技能會消耗氣脈。</div>'
  +'<button class="btn-gold" style="width:100%" onclick="S.panel=null;renderLayers()">返去拆招</button></div>';
 return '<div class="card"><div class="mut">同 NPC 逐回合拆招，贏咗有界幣，輸咗血量見底要療傷。對手強度跟你境界。</div><button class="btn-gold" style="width:100%" onclick="startArena()">上擂台</button></div>'}
function startArena(){api('/api/saves/'+S.save.id+'/arena/start','POST',{}).then(function(){S.panel=null;openSave(S.save.id,{reveal:true})}).catch(function(e){alert(e.message)})}
function viewMark(){var h='<div class="card"><button class="btn-gold" onclick="addMark()">存書籤（而家呢一刻）</button>';
 (S.bookmarks||[]).forEach(function(b){h+='<div class="stat"><span>'+esc(b.label)+'（第 '+b.turn_n+' 回合）</span><span><button class="btn-sm" onclick="rewind(\\''+b.id+'\\')">回溯</button> <button class="btn-sm btn-red" onclick="delMark(\\''+b.id+'\\')">刪</button></span></div>'});
 return h+'</div>'}
function addMark(){var l=prompt('書籤名','岔路口');if(l==null)return;api('/api/saves/'+S.save.id+'/bookmarks','POST',{label:l}).then(function(){openSave(S.save.id).then(function(){S.panel='mark';renderLayers()})})}
function rewind(id){if(!confirm('回溯到書籤？之後嘅回合會消失，狀態還原。'))return;api('/api/saves/'+S.save.id+'/bookmarks/'+id+'/rewind','POST',{}).then(function(){S.panel=null;openSave(S.save.id)})}
function delMark(id){api('/api/saves/'+S.save.id+'/bookmarks/'+id,'DELETE').then(function(){openSave(S.save.id).then(function(){S.panel='mark';renderLayers()})})}
/* ---------- 本地存檔（IndexedDB 優先，localStorage fallback） ---------- */
function idb(){return new Promise(function(res,rej){
 if(!window.indexedDB)return rej(new Error('no idb'));
 var rq=indexedDB.open('ddt-local',1);
 rq.onupgradeneeded=function(){rq.result.createObjectStore('kv')};
 rq.onsuccess=function(){res(rq.result)};rq.onerror=function(){rej(rq.error)}})}
function localSet(key,val){return idb().then(function(db){return new Promise(function(res,rej){
 var tx=db.transaction('kv','readwrite');tx.objectStore('kv').put(val,key);
 tx.oncomplete=function(){res(true)};tx.onerror=function(){rej(tx.error)}})})
 .catch(function(){try{localStorage.setItem('ddt:'+key,JSON.stringify(val));return true}catch(e){return false}})}
function localGet(key){return idb().then(function(db){return new Promise(function(res,rej){
 var rq=db.transaction('kv').objectStore('kv').get(key);
 rq.onsuccess=function(){res(rq.result||null)};rq.onerror=function(){rej(rq.error)}})})
 .catch(function(){try{var v=localStorage.getItem('ddt:'+key);return v?JSON.parse(v):null}catch(e){return null}})}
function localPayload(){
 if(!S.save)return null;
 var recent=S.turns.slice(-30).map(function(t){return {n:t.n,action:t.action||'',narrative:t.narrative||'',
  check:t.check||{},consequences:t.consequences||[]}});
 var custom=null;
 if(S.save.custom_world_id){var c=S.customs.filter(function(x){return x.id===S.save.custom_world_id})[0];
  if(c)custom={format:'ddt-dreamworld',version:1,spec_version:1,name:c.name,genre:c.genre,
   brief:c.brief||'',seed:c.seed||'',author:c.author||''}}
 return {format:'ddt-save',version:1,exported_at:Date.now(),
  profile:{name:(S.profile||{}).name||'',gender:(S.profile||{}).gender||'',
   completed_worlds:(S.profile||{}).completed_worlds||[],
   advanced_unlocked:unlocked(),custom_unlocked:customUnlocked()},
  save:{char_name:S.save.char_name,gender:S.save.gender,note:S.save.note||'',
   world_id:S.save.world_id,custom_world:custom,turn_count:S.save.turn_count,
   summary:'',state:S.save.state},
  recent_turns:recent,
  bookmarks:(S.bookmarks||[]).slice(0,5).map(function(m){return {label:m.label,turn_n:m.turn_n,state:S.save.state,summary:''}})};
}
function saveLocalSnapshot(){
 var payload=localPayload();if(!payload)return Promise.resolve(false);
 var rec={saved_at:Date.now(),save_id:S.save.id,turn_count:S.save.turn_count,payload:payload};
 S.localMeta={saved_at:rec.saved_at,turn_count:rec.turn_count};
 return localSet('save:'+S.save.id,rec).then(function(){return localSet('latest',rec)});
}
function resolveConflict(useLocal){
 var local=S.localConflict;S.localConflict=null;
 if(!useLocal||!local){saveLocalSnapshot();render();return}
 api('/api/saves/import','POST',{payload:local.payload,overwrite_id:S.save.id})
 .then(function(r){return openSave(r.id,{reveal:true})})
 .catch(function(e){alert(e.message);render()});
}
function gzipBlob(text){
 if(!window.CompressionStream)return Promise.resolve(new Blob([text],{type:'application/json'}));
 var stream=new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'));
 return new Response(stream).blob();
}
function gunzipText(buf){
 var bytes=new Uint8Array(buf);
 if(bytes[0]!==0x1f||bytes[1]!==0x8b)return Promise.resolve(new TextDecoder().decode(buf));
 if(!window.DecompressionStream)return Promise.reject(new Error('呢個瀏覽器唔支援 gzip 解壓，請用新版瀏覽器匯入。'));
 var stream=new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
 return new Response(stream).text();
}
function exportSaveFile(){
 if(!S.save){alert('先入一個存檔。');return}
 api('/api/saves/'+S.save.id+'/export-save').then(function(r){
  var text=JSON.stringify(r.payload);
  return gzipBlob(text).then(function(blob){
   downloadFile(r.payload.save.char_name+'-第'+r.payload.save.turn_count+'回合.ddt-save',blob,'application/gzip');
   alert('已匯出存檔（'+Math.round(blob.size/1024)+' KB，gzip 壓縮 JSON）：角色紀錄、當前進度、最近 30 回合、章節摘要同書籤都在入面。');
  });
 }).catch(function(e){alert(e.message)});
}
function importSaveFile(){
 var fileEl=el('impSaveFile'),code=el('impSaveCode').value.trim(),
     overwrite=el('impSaveOverwrite')&&el('impSaveOverwrite').checked&&S.save;
 var getText;
 if(fileEl.files&&fileEl.files[0]){
  var f=fileEl.files[0];
  if(f.size>2*1024*1024){alert('存檔檔案太大（上限 2MB）。');return}
  getText=f.arrayBuffer().then(gunzipText);
 }else if(code){
  getText=Promise.resolve().then(function(){
   var b64=code.replace(/-/g,'+').replace(/_/g,'/');
   var bin=atob(b64.padEnd(Math.ceil(b64.length/4)*4,'='));
   var bytes=Uint8Array.from(bin,function(ch){return ch.charCodeAt(0)});
   return gunzipText(bytes.buffer);
  });
 }else{alert('揀一個 .ddt-save 檔，或者貼上存檔碼。');return}
 getText.then(function(text){
  var payload=JSON.parse(text);
  return api('/api/saves/import','POST',{payload:payload,
   overwrite_id:overwrite?S.save.id:undefined});
 }).then(function(r){
  S.panel=null;S.drawer=false;
  alert('存檔已匯入'+(overwrite?'並覆蓋當前存檔':'做新存檔槽')+'，已同步上伺服器，跨裝置可以繼續。');
  refreshLists().then(function(){openSave(r.id,{reveal:true})});
 }).catch(function(e){alert('匯入失敗：'+e.message)});
}
function viewSaveMgr(){
 var h='<div class="card"><b>本地自動存檔</b><div class="mut">每次行動完成後，遊戲會自動存一份喺呢部裝置（IndexedDB，唔支援就 localStorage）：角色完整狀態、當前世界章節回合、最近 30 回合、書籤快照。'
 +(S.localMeta?'<br>上次本地存檔：'+new Date(S.localMeta.saved_at).toLocaleString('zh-HK')+'（第 '+S.localMeta.turn_count+' 回合）':'<br>未有本地存檔紀錄，入存檔玩一回合就會自動存。')
 +'</div></div>';
 if(S.save)h+='<div class="card"><b>匯出當前存檔</b><div class="mut">.ddt-save 檔（gzip 壓縮 JSON）：長期遊玩都唔會過大，含角色紀錄、技能背包、同伴恩怨、章節摘要、最近 30 回合同書籤。</div>'
  +'<button class="btn-gold" style="width:100%;margin-top:8px" onclick="exportSaveFile()">匯出存檔（.ddt-save）</button></div>';
 h+='<div class="card"><b>匯入存檔</b><div class="mut">上傳 .ddt-save 檔，或者貼上存檔碼。預設匯入做新存檔槽並同步上伺服器，唔覆蓋現有存檔。</div>'
 +'<label>存檔檔案</label><input type="file" id="impSaveFile" accept=".ddt-save,.json,.gz">'
 +'<label>或者貼上存檔碼</label><textarea id="impSaveCode" rows="3" placeholder="貼上存檔碼…"></textarea>'
 +(S.save?'<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="impSaveOverwrite" style="width:auto">覆蓋當前存檔（唔勾就開新槽）</label>':'')
 +'<button style="width:100%;margin-top:8px" onclick="importSaveFile()">匯入存檔</button></div>';
 return h;
}
applyPrefs();render();boot();
</script></body></html>`;
