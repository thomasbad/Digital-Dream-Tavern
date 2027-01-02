// 版本單一來源：改版只改呢度；README/portal 由 scripts/cf_common.py 對照檢查。
export const APP_VERSION = '1.3.19';
export const APP_CSS = `
:root{--fs:19px;--lh:1.9}
html[data-theme="night"]{--bg:#12100e;--paper:#1b1815;--card:#221e1a;--card2:#2a251f;--ink:#e9e2d4;--mut:#a79c8a;--gold:#c9a45c;--goldink:#d8b878;--red:#c96a5a;--grn:#93b06e;--line:#3a332a;--input:#171410;--barbg:#100e0c;--shadow:rgba(0,0,0,.5);--dlg:#e8c87a;--skill:#7fd4c9;--item:#c9a7eb;--hero:#f0a868;--npc:#9ecbff}
html[data-theme="fog"]{--bg:#4e4f53;--paper:#5a5b60;--card:#636468;--card2:#6d6e73;--ink:#f4f1e9;--mut:#f0ead9;--gold:#e0bc7a;--goldink:#f7e3b0;--red:#ffe0d1;--grn:#e2f0c2;--line:#7c7d82;--input:#48494e;--barbg:#3f4045;--shadow:rgba(0,0,0,.35);--dlg:#ffe9b0;--skill:#b8f2e6;--item:#f0e2ff;--hero:#ffe0ba;--npc:#cfe6ff}
html[data-theme="day"]{--bg:#f5f0e4;--paper:#fffdf6;--card:#ffffff;--card2:#faf5e9;--ink:#2c2620;--mut:#7d7263;--gold:#9a742f;--goldink:#8a6420;--red:#b04a3a;--grn:#5c7a3e;--line:#ddd0b8;--input:#ffffff;--barbg:#e8dfca;--shadow:rgba(90,70,30,.18);--dlg:#8a5a10;--skill:#0f6f63;--item:#6d3fa0;--hero:#b3541e;--npc:#1d5fa8}
*{box-sizing:border-box}
body{overflow-wrap:anywhere;margin:0;background:var(--bg);color:var(--ink);font-family:"Noto Serif TC","Songti TC","PMingLiU",serif;font-size:var(--fs);line-height:var(--lh);transition:background .25s,color .25s}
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
.stat>span{min-width:0}.stat{display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px dashed var(--line);padding:4px 0;font-size:15px}
.stat:last-child{border-bottom:none}
.grid{display:grid;grid-template-columns:1fr;gap:12px}
.world{cursor:pointer;padding:0;overflow:hidden;text-align:left;width:100%}
.art{position:relative;aspect-ratio:16/9;overflow:hidden}
.world .art{height:150px;aspect-ratio:auto}
.art svg{position:absolute;inset:0;width:100%;height:100%}
.art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.world .meta{padding:12px 16px}
.pin{text-align:center;font-size:30px;letter-spacing:.6em}
.loginAlt{margin-top:14px;display:flex;flex-direction:column;gap:10px}
.loginAlt button{width:100%;padding:13px;letter-spacing:.12em}
.loginAlt .mut{text-align:center}
.loginAlt a.kofiBtn,.drawer a.kofiItem{text-decoration:none}
.loginAlt a.kofiBtn{display:block;text-align:center;width:100%;padding:13px;letter-spacing:.12em;border:1px solid var(--gold);border-radius:10px;color:var(--goldink);background:var(--card2);box-sizing:border-box}
.drawer a.kofiItem{display:flex;justify-content:space-between;align-items:center;width:100%;border-bottom:1px solid var(--line);color:var(--goldink);font-size:18px;letter-spacing:.2em;padding:13px 2px;box-sizing:border-box}
.byokNote{font-size:14px;color:var(--mut);line-height:1.7}
.loginLegal{text-align:center;font-size:12px;color:var(--mut);line-height:1.7;margin-top:8px}
.loginLegal a{color:var(--goldink)}
.loginFoot{text-align:center;font-size:12px;color:var(--mut);line-height:1.7;margin-top:16px}
.err{color:var(--red);min-height:1.4em;text-align:center}
.fixed{position:fixed;left:0;right:0;bottom:0;z-index:45;background:var(--paper);border-top:1px solid var(--line);padding:10px 12px calc(10px + env(safe-area-inset-bottom))}
.fixed .in{max-width:760px;margin:0 auto;display:flex;gap:8px;align-items:stretch}
.inputWrap{flex:1;position:relative;min-width:0}
.fixed textarea{margin:0;resize:none;height:54px;width:100%;border-radius:27px;padding:13px 56px 13px 18px;line-height:1.45}
.fixed .submit{border-radius:27px;padding:0;width:78px;flex:0 0 78px;height:54px;letter-spacing:.25em;text-indent:.25em;font-size:17px;align-self:stretch}
.optFab{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(var(--dockH,98px) + 22px + env(safe-area-inset-bottom));z-index:46;width:60px;height:60px;border-radius:50%;background:color-mix(in srgb,var(--card2) 88%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid var(--gold);color:var(--goldink);font-size:15px;letter-spacing:.08em;white-space:nowrap;box-shadow:0 4px 16px var(--shadow);padding:0}
.overlay{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.45)}
.drawer{position:fixed;top:0;right:0;bottom:0;z-index:51;width:min(340px,86vw);background:var(--paper);border-left:1px solid var(--line);overflow-y:auto;padding:18px 20px 40px;box-shadow:-6px 0 24px var(--shadow)}
.drawer h3{letter-spacing:.4em;margin:4px 0 10px}
.drawer .grp{color:var(--mut);font-size:13px;letter-spacing:.35em;margin:20px 0 6px}
.segRow{display:flex;gap:8px;margin:6px 0 4px}.segRow .seg{flex:1;padding:9px 0;font-size:16px;letter-spacing:.3em}.segRow .seg.on{background:var(--gold);color:#1a1409;font-weight:700}.drawer .logoutItem{margin-top:18px;border-top:1px solid var(--line)}
.drawer .item{display:flex;justify-content:space-between;align-items:center;width:100%;background:none;border:none;border-bottom:1px solid var(--line);color:var(--ink);font-size:18px;letter-spacing:.2em;padding:13px 2px;text-align:left;cursor:pointer;font-family:inherit}
.drawer .verTag{text-align:right;color:var(--mut);font-size:12px;letter-spacing:.15em;margin-top:22px}
.sheet{position:fixed;left:0;right:0;bottom:0;z-index:51;background:var(--paper);border-top:1px solid var(--line);border-radius:18px 18px 0 0;padding:16px 18px calc(18px + env(safe-area-inset-bottom));max-height:72vh;overflow-y:auto;box-shadow:0 -6px 24px var(--shadow)}
.sheet .in{max-width:760px;margin:0 auto}
.opt{display:block;width:100%;text-align:left;margin:8px 0;line-height:1.55;padding:13px 16px}
.panel{position:fixed;inset:0;z-index:51;background:var(--bg);overflow-y:auto;padding:70px 18px 60px}
.panel .in{max-width:760px;margin:0 auto}
.aaPop{position:fixed;top:56px;left:52px;z-index:52;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;box-shadow:0 8px 28px var(--shadow);width:min(330px,88vw)}
.aaPop .row{align-items:center;margin:8px 0}
.aaPop button{flex:1;padding:8px 4px}
.aaPop button.on{border-color:var(--gold);color:var(--goldink);font-weight:700}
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
.histGroup{border:1px solid var(--line);border-radius:10px;margin:8px 0;overflow:hidden;background:var(--card)}
.histHead{display:flex;justify-content:space-between;align-items:center;width:100%;background:var(--card2);border:none;border-radius:0;padding:10px 14px;font-size:15px;text-align:left}
.histRow{display:flex;gap:10px;align-items:baseline;width:100%;background:none;border:none;border-top:1px dashed var(--line);border-radius:0;padding:7px 14px;font-size:14.5px;text-align:left;line-height:1.5}
.histRow .hn{color:var(--goldink);flex:0 0 auto;font-size:13px}
.histRow .hs{color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.histFull{border-top:1px dashed var(--line);padding:10px 14px;font-size:15.5px}
.histFull .narr{font-size:1em}
.histMore{display:block;width:100%;background:none;border:none;border-top:1px dashed var(--line);border-radius:0;padding:9px;color:var(--goldink);font-size:14px}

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
.jumpBtns{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(var(--dockH,98px) + 88px + env(safe-area-inset-bottom));z-index:41;display:flex;flex-direction:column;gap:8px}
.jumpBtns button{width:40px;height:40px;border-radius:50%;background:color-mix(in srgb,var(--card) 78%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid var(--line);color:var(--mut);font-size:16px;box-shadow:0 3px 12px var(--shadow);padding:0;opacity:.92}
.toBottom{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--dockH,98px) + 82px + env(safe-area-inset-bottom));z-index:42;background:var(--gold);color:#1a1409;border:none;border-radius:99px;padding:7px 18px;font-size:14px;font-weight:700;white-space:nowrap;box-shadow:0 4px 16px var(--shadow);display:none}
.atlasTop{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom));z-index:41;width:48px;height:48px;border-radius:50%;background:color-mix(in srgb,var(--card2) 88%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid var(--gold);color:var(--goldink);font-size:20px;box-shadow:0 4px 16px var(--shadow);padding:0;display:none}
.atlasSpacer{height:76px}
.actionCard .cardHead{cursor:pointer;display:flex;justify-content:space-between;align-items:center}
.actionCard .fold{color:var(--mut);font-size:15px}
.loadEarlier{display:block;margin:6px auto 14px}
.gateCard{text-align:center;padding:26px 20px}
.gateCard .worldName{font-size:27px;letter-spacing:.12em;color:var(--goldink);margin:8px 0}
.proPara{font-size:1.06em}
.proPara p{margin:0 0 1em;text-indent:2em}
.inlineCard{border:1px solid var(--gold);background:var(--card);border-radius:12px;padding:16px;margin:16px 0;box-shadow:0 3px 14px var(--shadow)}
.charCount{position:absolute;right:14px;bottom:7px;font-size:11px;color:var(--mut);pointer-events:none}
.fixed .in{align-items:stretch}
.optHead{color:var(--mut);font-size:14px;letter-spacing:.15em;margin-bottom:4px}
.opt b{color:var(--goldink);margin-right:10px}
.narr strong,.playerAct strong,.histFull strong{color:var(--goldink);font-weight:800}
.dlg{color:var(--dlg)}
.skillName{color:var(--skill);font-weight:700}
.itemName{color:var(--item);font-weight:700}
.heroName{color:var(--hero);font-weight:700}
.npcName{color:var(--npc);font-weight:700}
/* 入館載入畫面 */
.enterOverlay{position:fixed;inset:0;z-index:60;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;text-align:center;animation:fadeUp .35s ease both}
.enterOverlay .ring{width:64px;height:64px;border-radius:50%;border:2px solid var(--line);border-top-color:var(--gold);border-right-color:var(--goldink);animation:enterSpin 1s linear infinite;position:relative}
.enterOverlay .ring:after{content:'';position:absolute;inset:10px;border-radius:50%;border:1px dashed var(--gold);opacity:.55;animation:enterSpin 2.6s linear infinite reverse}
@keyframes enterSpin{to{transform:rotate(360deg)}}
.enterOverlay .enterTitle{font-size:26px;letter-spacing:.4em;text-indent:.4em;color:var(--goldink)}
.enterOverlay .enterStep{color:var(--mut);font-size:15px;letter-spacing:.18em;min-height:1.6em}
.enterOverlay .enterBar{width:min(260px,70vw);height:3px;background:var(--barbg);border-radius:99px;overflow:hidden}
.enterOverlay .enterBar>i{display:block;height:100%;width:38%;background:var(--gold);border-radius:99px;animation:enterSlide 1.4s ease-in-out infinite}
@keyframes enterSlide{0%{transform:translateX(-110%)}100%{transform:translateX(280%)}}
.enterOverlay .enterHint{color:var(--mut);font-size:13px;letter-spacing:.1em}

/* utility classes (CSP: no style attributes) */
.storyOpt{width:100%;text-align:left}.storyOptOn{border-color:var(--gold)}
.u1{width:100%;padding:15px;letter-spacing:.12em}
.u2{text-align:center;margin-top:10px}
.u3{text-align:center;font-size:12px;margin-top:6px}
.u4{margin-top:14px;text-align:center}
.u5{cursor:pointer;font-size:13px}
.u6{margin-top:0}
.u7{width:100%;padding:13px;letter-spacing:.2em}
.u8{display:flex;justify-content:space-between;align-items:center}
.u9{font-size:19px}
.u10{white-space:pre-wrap}
.u11{width:100%}
.u12{text-align:center;letter-spacing:.4em}
.u13{text-align:center;margin:14px 0}
.u14{padding:12px 44px;letter-spacing:.3em}
.u15{text-align:center}
.u16{width:100%;padding:12px;letter-spacing:.3em}
.u17{margin-top:10px}
.u18{width:100%;padding:15px;letter-spacing:.35em;font-size:18px}
.u19{text-align:center;margin-top:14px}
.u20{width:100%;padding:14px;letter-spacing:.3em}
.u21{text-align:center;margin:6px 0 12px}
.u22{text-align:center;margin-top:8px}
.u23{display:block;margin:14px 0}
.u24{width:auto}
.u25{width:100%;padding:13px;letter-spacing:.25em}
.u26{text-align:center;margin-top:12px}
.u27{letter-spacing:.35em}
.u28{flex:1}
.u29{padding:0;overflow:hidden}
.u30{padding:14px 16px}
.u31{font-size:22px}
.u32{width:100%;margin-top:8px}
.u33{margin:10px 0}
.u34{text-align:right;margin-top:8px}
.u35{margin-top:8px}
.u36{float:right}
.u37{display:flex;gap:8px;align-items:center}

button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid var(--goldink);outline-offset:2px}
.btn-sm{min-height:36px}
.themeBtn,.aaBtn{min-width:40px;min-height:40px}
.pill{min-width:0;overflow:hidden;text-overflow:ellipsis}
.row>*{min-width:0}
.stat>button{flex:0 0 auto}
.stat .tag{white-space:nowrap}
.histHead>span{min-width:0}
.histHead>span:last-child{white-space:nowrap;flex:0 0 auto}
.actionCard .cardHead{width:100%;background:none;border:none;padding:0;font:inherit;color:inherit;text-align:left}
@media (prefers-reduced-motion:reduce){.revealP,.enterOverlay,.enterOverlay .ring,.enterOverlay .ring:after,.enterOverlay .enterBar>i,.loading .dot{animation:none}body{transition:none}}
.oauthErrPage{background:#0b0e14;color:#e8e2d4;font-family:sans-serif;padding:40px 22px;line-height:1.8}.oauthErrPage h1{font-size:22px;text-align:left;letter-spacing:.1em;text-indent:0}.oauthErrPage a{color:#f5c542}
`;
export const APP_JS = `
var APP_VERSION='${APP_VERSION}';
var S={view:'login',saves:[],worlds:[],customs:[],save:null,turns:[],bookmarks:[],usage:null,profile:null,
 drawer:false,panel:null,optSheet:false,aaOpen:false,atlasTab:'starter',pendingAction:'',pro:null,
 detail:null,completedMsg:'',gate:null,resetFor:null,pendingReset:null,
 hasMore:false,oldestN:null,updateVersion:'',updatePendingAction:null,updateChecking:false,updateSnoozeUntil:0,shelfShown:30,customShown:30,pendingTurn:false,atBottom:true,cardOpen:{},reveal:null,scrollTurn:null,stickBottom:false,localMeta:null,localConflict:null,importMsg:'',anchorTurn:null,memoryData:null,hist:null,mode:'pin',byokErr:'',loginErr:'',showDiag:false};
var BYOKDB=null;
function byokCredsStored(){try{var v=JSON.parse(localStorage.getItem('hm_byok')||'null');return v&&v.account_id&&v.token?v:null}catch(e){return null}}
var oauthMemBlob='';
function oauthBlob(){try{return localStorage.getItem('hm_oauth')||oauthMemBlob}catch(e){return oauthMemBlob}}
function oauthStore(j){if(j&&j.session_blob){oauthMemBlob=j.session_blob;try{localStorage.setItem('hm_oauth',j.session_blob)}catch(e){}}}
function oauthDiagSet(d){try{var old=JSON.parse(localStorage.getItem('hm_oauth_diag')||'{}');
 localStorage.setItem('hm_oauth_diag',JSON.stringify(Object.assign(old,d,{t:Date.now()})))}catch(e){}}
function oauthDiagText(){try{var d=JSON.parse(localStorage.getItem('hm_oauth_diag')||'null');
 if(!d)return '';return '診斷：fragment '+(d.frag?'有':'無')+' · blob '+(d.blobLen||0)
 +' · 已存 '+(d.storedLen||0)+' · me '+(d.meStatus||'-')+(d.meCode?' '+d.meCode:'')
 +' · save '+(d.saveStatus||'-')+' · boot '+(d.boot||'-')}catch(e){return ''}}
function oauthDiagVisible(){try{if(/[?&]debug=1(?:&|$)/.test(location.search||''))return true}catch(e){}
 return !!(S.showDiag&&S.loginErr)}
function oauthHeaders(h){h=h||{};var b=oauthBlob();if(b)h.authorization='Bearer '+b;return h}
var oauthBusy=false;
function newIdemKey(){try{if(crypto.randomUUID)return crypto.randomUUID()}catch(e){}
 return 'idem-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,14)+Math.random().toString(36).slice(2,14)}
function showEntering(step){
 var o=document.getElementById('enterOverlay');
 if(!o){o=document.createElement('div');o.id='enterOverlay';o.className='enterOverlay';
  o.setAttribute('role','status');o.setAttribute('aria-live','polite');
  o.innerHTML='<div class="ring"></div><div class="enterTitle">正在入館…</div>'
   +'<div class="enterStep" id="enterStep"></div><div class="enterBar"><i></i></div>'
   +'<div class="enterHint">夢門正在開啟，請稍候，勿重複按下登入。</div>';
  document.body.appendChild(o)}
 var s=document.getElementById('enterStep');if(s)s.textContent=step||'正在確認授權…';
 o.style.display='flex'}
function hideEntering(){var o=document.getElementById('enterOverlay');if(o)o.style.display='none'}
function oauthPendingSet(){try{sessionStorage.setItem('hm_oauth_pending',String(Date.now()))}catch(e){
 try{localStorage.setItem('hm_oauth_pending',String(Date.now()))}catch(e2){}}}
function oauthPendingTake(){
 var v=null;try{v=sessionStorage.getItem('hm_oauth_pending');
  sessionStorage.removeItem('hm_oauth_pending')}catch(e){}
 if(!v){try{v=localStorage.getItem('hm_oauth_pending');
  localStorage.removeItem('hm_oauth_pending')}catch(e){}}
 return !!v&&Date.now()-Number(v)<900000}
function startOAuth(btn){
 if(oauthBusy)return;oauthBusy=true;oauthPendingSet();
 if(btn){btn.disabled=true;btn.textContent='正在前往授權…'}
 showEntering('正在前往 Cloudflare 授權…');
 location.href='/oauth/login?t='+Date.now()}
window.addEventListener('pageshow',function(ev){
 if(!ev.persisted)return;
 /* 由授權頁返回（bfcache）時回復登入掣，避免永久停在處理中 */
 oauthBusy=false;hideEntering();
 var b=document.getElementById('oauthBtn');
 if(b&&S.view==='login'){b.disabled=false;b.textContent='使用 Cloudflare 登入'}});

/* CSP: no inline event handlers; all dynamic HTML uses data-act/data-input delegation. */
function dispatchAct(act,arg,arg2,elx){
 var num=function(v){return Number(v)};
 switch(act){
  case 'toggleAa':S.aaOpen=!S.aaOpen;renderLayers();renderTop();break;
  case 'openDrawer':S.drawer=true;renderLayers();renderTop();break;
  case 'closeDrawer':S.drawer=false;renderLayers();renderTop();break;
  case 'closeAa':S.aaOpen=false;renderLayers();renderTop();break;
  case 'closeOpt':S.optSheet=false;renderLayers();break;
  case 'openOpt':if(!S.pendingTurn){S.optSheet=true;renderLayers()}break;
  case 'reloadUpdate':reloadForUpdate();break;
  case 'dismissUpdate':dismissUpdate();break;
  case 'viewLogin':S.view='login';render();break;
  case 'closePanel':S.panel=null;render();break;
  case 'tutorial':location.href='/tutorial-api';break;
  case 'proShowAll':S.pro.shown=7;render();scrollBottom(true);break;
  case 'proGenderSelect':S.pro.gender=arg;render();break;
  case 'atlasStarter':S.atlasTab='starter';S.domain='全部';render();break;
  case 'atlasStar':S.atlasTab='star';render();break;
  case 'goSaveOrShelf':go(S.save?'game':'shelf');break;
  case 'completedAtlas':S.completedMsg='';go('atlas');break;
  case 'completedRender':S.completedMsg='';render();break;
  case 'startOAuth':startOAuth(elx);break;
  case 'setFont':setFont(arg);break;
  case 'setLh':setLh(arg);break;
  case 'openPanel':openPanel(arg);break;
  case 'go':go(arg);break;
  case 'setScript':setScript(arg);break;
  case 'setStoryLen':setStoryLen(arg);break;
  case 'deleteMemo':deleteMemo(arg);break;
  case 'proFinish':proFinish(arg==='true');break;
  case 'proposeGate':proposeGate(null);break;
  case 'openSave':openSave(arg);break;
  case 'noteSave':noteSave(arg);break;
  case 'resetSheet':resetSheet(arg);break;
  case 'delSave':delSave(arg);break;
  case 'domainSelect':S.domain=arg;render();break;
  case 'worldDetail':worldDetail(arg);break;
  case 'resetToWorld':resetToWorld(arg);break;
  case 'travel':travel(arg);break;
  case 'startCreate':startCreate(arg);break;
  case 'startCustom':startCustom(arg);break;
  case 'travelCustom':travelCustom(arg);break;
  case 'exportCustomById':exportCustomById(arg);break;
  case 'delCustom':delCustom(arg);break;
  case 'toggleCard':toggleCard(num(arg),arg2==='true');break;
  case 'resolveConflict':resolveConflict(arg==='true');break;
  case 'jumpTurn':jumpTurn(num(arg));break;
  case 'scrollBottom':scrollBottom(true);break;
  case 'scrollTop':window.scrollTo({top:0,behavior:'smooth'});break;
  case 'doOption':doOption(num(arg));break;
  case 'forgetSkill':forgetSkill(num(arg));break;
  case 'dropItem':dropItem(num(arg));break;
  case 'toggleHistTurn':toggleHistTurn(num(arg));break;
  case 'jumpToTurn':jumpToTurn(num(arg));break;
  case 'toggleHistGroup':toggleHistGroup(num(arg));break;
  case 'histMore':histMore(num(arg));break;
  case 'shelfMore':S.shelfShown=(S.shelfShown||30)+30;render();break;
  case 'customMore':S.customShown=(S.customShown||30)+30;render();break;
  case 'rewind':rewind(arg);break;
  case 'delMark':delMark(arg);break;
  default:
   var fn={cycleTheme:cycleTheme,clearByokCreds:clearByokCreds,login:login,submitByok:submitByok,
    exportCustomWorld:exportCustomWorld,rewatchPrologue:rewatchPrologue,logout:logout,addMemo:addMemo,
    proNext:proNext,proName:proName,proGender:proGender,enterGate:enterGate,gateChooseSelf:gateChooseSelf,
    doReset:doReset,resetChooseSelf:resetChooseSelf,createSave:createSave,saveCustom:saveCustom,
    importCustomWorld:importCustomWorld,revealAll:revealAll,regen:regen,undoTurn:undoTurn,
    loadEarlier:loadEarlier,doAct:doAct,histSearchMore:histSearchMore,exportTxt:exportTxt,
    addMark:addMark,exportSaveFile:exportSaveFile,importSaveFile:importSaveFile}[act];
   if(fn)fn();
 }
}
var MUTATING_ACTS={undoTurn:1,regen:1,rewind:1,delMark:1,addMark:1,delSave:1,delCustom:1,
 forgetSkill:1,dropItem:1,deleteMemo:1,addMemo:1,createSave:1,doReset:1,resetToWorld:1,
 travel:1,travelCustom:1,enterGate:1,proFinish:1,importSaveFile:1,importCustomWorld:1,
 saveCustom:1,login:1,logout:1,resolveConflict:1,noteSave:1};
function guardMutating(t,act){
 if(!t||!MUTATING_ACTS[act])return false;
 t.disabled=true;
 setTimeout(function(){t.disabled=false},4000);
 return true}
function pendingGuard(act){return !!(S.pendingTurn&&MUTATING_ACTS[act])}
document.addEventListener('click',function(ev){
 var t=ev.target&&ev.target.closest?ev.target.closest('[data-act]'):null;
 if(!t||t.disabled)return;
 var act=t.getAttribute('data-act');
 if(pendingGuard(act)){alert(conv('這一回合正在生成，請等完成後再操作，免得進度被覆寫。'));return}
 guardMutating(t,act);
 dispatchAct(act,t.getAttribute('data-arg')||'',t.getAttribute('data-arg2')||'',t);
});
function closeTopLayer(){
 if(S.updateVersion){dismissUpdate();return true}
 if(S.aaOpen){S.aaOpen=false;renderLayers();renderTop();return true}
 if(S.optSheet){S.optSheet=false;renderLayers();return true}
 if(S.panel){S.panel=null;render();return true}
 if(S.drawer){S.drawer=false;renderLayers();renderTop();return true}
 return false}
document.addEventListener('keydown',function(ev){
 if(ev.key==='Escape')closeTopLayer()});
document.addEventListener('input',function(ev){
 var t=ev.target;if(!t||!t.getAttribute)return;
 var kind=t.getAttribute('data-input');if(!kind)return;
 if(kind==='autoGrow'){autoGrow(t);saveActionDraft(t.value)}
 else if(kind==='histSearch'){var hv=t.value;clearTimeout(S.histTimer);
  S.histTimer=setTimeout(function(){histSearch(hv)},120)}
 else if(kind==='worldSearch'){S.q=t.value;clearTimeout(S.searchTimer);
  S.searchTimer=setTimeout(function(){render();
   var i=document.querySelector('input[data-input="worldSearch"]');
   if(i){i.focus();try{i.setSelectionRange(i.value.length,i.value.length)}catch(e){}}},150)}
});
document.addEventListener('error',function(ev){
 var t=ev.target;
 if(t&&t.getAttribute&&t.getAttribute('data-remove-on-error'))t.remove();
},true);

var THEMES=[['night','🌙','墨色','黑'],['day','☀️','宣紙','白'],['fog','⭐️','青灰','灰']];
var theme=localStorage.getItem('hm_theme')||'night';
if(!THEMES.some(function(t){return t[0]===theme}))theme='night';
var fontKey=localStorage.getItem('hm_font')||'m';
var lhKey=localStorage.getItem('hm_lh')||'m';
var FONTS={s:16,m:19,l:22,xl:26}, LHS={tight:1.55,m:1.9,loose:2.3};
var storyLen=(function(v){return v==='mini'||v==='long'?v:'short'})(localStorage.getItem('hm_story_len'));
/* ---------- 繁體／簡體（前端即時轉換，不另行生成） ---------- */
var scriptMode=localStorage.getItem('hm_script')==='hans'?'hans':'hant';
var T2S_PAIRS='丟丢並并乾干亂乱亙亘亞亚佇伫佈布佔占併并來来侖仑侶侣侷局俁俣係系俔伣俠侠俥伡俬私倀伥倆俩倈俫倉仓個个們们倖幸倫伦倲㑈偉伟偑㐽側侧偵侦偽伪傌㐷傑杰傖伧傘伞備备傢家傭佣傯偬傳传傴伛債债傷伤傾倾僂偻僅仅僉佥僑侨僕仆僞伪僥侥僨偾僱雇價价儀仪儁俊儂侬億亿儈侩儉俭儎傤儐傧儔俦儕侪儘尽償偿優优儲储儷俪儸㑩儺傩儻傥儼俨兇凶兌兑兒儿兗兖內内兩两冊册冑胄冪幂凈净凍冻凜凛凱凯別别刪删剄刭則则剋克剎刹剗刬剛刚剝剥剮剐剴剀創创剷铲劃划劇剧劉刘劊刽劌刿劍剑劏㓥劑剂劚㔉勁劲動动務务勛勋勝胜勞劳勢势勩勚勱劢勳勋勵励勸劝勻匀匭匦匯汇匱匮區区協协卹恤卻却卽即厙厍厠厕厤历厭厌厲厉厴厣參参叄叁叢丛吒咤吳吴吶呐呂吕咼呙員员唄呗唸念問问啓启啞哑啟启啢唡喎㖞喚唤喪丧喫吃喬乔單单喲哟嗆呛嗇啬嗊唝嗎吗嗚呜嗩唢嗶哔嘆叹嘍喽嘓啯嘔呕嘖啧嘗尝嘜唛嘩哗嘮唠嘯啸嘰叽嘵哓嘸呒嘽啴噁恶噓嘘噚㖊噝咝噠哒噥哝噦哕噯嗳噲哙噴喷噸吨噹当嚀咛嚇吓嚌哜嚐尝嚕噜嚙啮嚥咽嚦呖嚨咙嚮向嚲亸嚳喾嚴严嚶嘤囀啭囁嗫囂嚣囅冁囈呓囉啰囌苏囑嘱囪囱圇囵國国圍围園园圓圆圖图團团垻坝埡垭埰采執执堅坚堊垩堖垴堝埚堯尧報报場场塊块塋茔塏垲塒埘塗涂塚冢塢坞塤埙塵尘塹堑墊垫墜坠墮堕墰坛墳坟墶垯墻墙墾垦壇坛壋垱壎埙壓压壘垒壙圹壚垆壜坛壞坏壟垄壠垅壢坜壩坝壪塆壯壮壺壶壼壸壽寿夠够夢梦夥伙夾夹奐奂奧奥奩奁奪夺奬奖奮奋奼姹妝妆姍姗姦奸娛娱婁娄婦妇婭娅媧娲媯妫媰㛀媼媪媽妈嫋袅嫗妪嫵妩嫺娴嫻娴嫿婳嬀妫嬃媭嬈娆嬋婵嬌娇嬙嫱嬡嫒嬤嬷嬪嫔嬰婴嬸婶孃娘孋㛤孌娈孫孙學学孿孪宮宫寀采寢寝實实寧宁審审寫写寬宽寵宠寶宝將将專专尋寻對对導导尷尴屆届屍尸屓屃屜屉屢屡層层屨屦屬属岡冈峯峰峴岘島岛峽峡崍崃崑昆崗岗崙仑崢峥崬岽嵐岚嵗岁嵾㟥嶁嵝嶄崭嶇岖嶔嵚嶗崂嶠峤嶢峣嶧峄嶨峃嶮崄嶸嵘嶺岭嶼屿嶽岳巋岿巒峦巔巅巖岩巰巯巹卺帥帅師师帳帐帶带幀帧幃帏幓㡎幗帼幘帻幟帜幣币幫帮幬帱幹干幾几庫库廁厕廂厢廄厩廈厦廎庼廕荫廚厨廝厮廟庙廠厂廡庑廢废廣广廩廪廬庐廳厅弒弑弔吊弳弪張张強强彆别彈弹彌弥彎弯彔录彙汇彠彟彥彦彫雕彲彨彿佛後后徑径從从徠徕復复徵征徹彻恆恒恥耻悅悦悞悮悵怅悶闷悽凄惡恶惱恼惲恽惻恻愛爱愜惬愨悫愴怆愷恺愾忾慄栗態态慍愠慘惨慚惭慟恸慣惯慤悫慪怄慫怂慮虑慳悭慶庆慺㥪慼戚慾欲憂忧憊惫憐怜憑凭憒愦憖慭憚惮憤愤憫悯憮怃憲宪憶忆懇恳應应懌怿懍懔懞蒙懟怼懣懑懤㤽懨恹懲惩懶懒懷怀懸悬懺忏懼惧懾慑戀恋戇戆戔戋戧戗戩戬戰战戱戯戲戏戶户拋抛挩捝挱挲挾挟捨舍捫扪捱挨捲卷掃扫掄抡掆㧏掗挜掙挣掛挂採采揀拣揚扬換换揮挥揯搄損损搖摇搗捣搵揾搶抢摑掴摜掼摟搂摯挚摳抠摶抟摺折摻掺撈捞撏挦撐撑撓挠撝㧑撟挢撣掸撥拨撫抚撲扑撳揿撻挞撾挝撿捡擁拥擄掳擇择擊击擋挡擓㧟擔担據据擠挤擣捣擬拟擯摈擰拧擱搁擲掷擴扩擷撷擺摆擻擞擼撸擽㧰擾扰攄摅攆撵攏拢攔拦攖撄攙搀攛撺攜携攝摄攢攒攣挛攤摊攪搅攬揽敎教敓敚敗败敘叙敵敌數数斂敛斃毙斆敩斕斓斬斩斷断於于旂旗旣既昇升時时晉晋晝昼暈晕暉晖暘旸暢畅暫暂曄晔曆历曇昙曉晓曏向曖暧曠旷曨昽曬晒書书會会朧胧朮术東东枴拐柵栅柺拐査查桿杆梔栀梘枧條条梟枭梲棁棄弃棊棋棖枨棗枣棟栋棡㭎棧栈棲栖棶梾椏桠椲㭏楊杨楓枫楨桢業业極极榘矩榦干榪杩榮荣榲榅榿桤構构槍枪槓杠槤梿槧椠槨椁槮椮槳桨槶椢槼椝樁桩樂乐樅枞樑梁樓楼標标樞枢樢㭤樣样樧榝樫㭴樳桪樸朴樹树樺桦樿椫橈桡橋桥機机橢椭橫横檁檩檉柽檔档檜桧檟槚檢检檣樯檮梼檯台檳槟檸柠檻槛櫃柜櫓橹櫚榈櫛栉櫝椟櫞橼櫟栎櫥橱櫧槠櫨栌櫪枥櫫橥櫬榇櫱蘖櫳栊櫸榉櫻樱欄栏欅榉權权欏椤欒栾欖榄欞棂欽钦歎叹歐欧歟欤歡欢歲岁歷历歸归歿殁殘残殞殒殤殇殨㱮殫殚殭僵殮殓殯殡殰㱩殲歼殺杀殻壳殼壳毀毁毆殴毿毵氂牦氈毡氌氇氣气氫氢氬氩氳氲氾泛汎泛汙污決决沒没沖冲況况泝溯洩泄洶汹浹浃涇泾涗涚涼凉淒凄淚泪淥渌淨净淩凌淪沦淵渊淶涞淺浅渙涣減减渢沨渦涡測测渾浑湊凑湞浈湧涌湯汤溈沩準准溝沟溫温溮浉溳涢溼湿滄沧滅灭滌涤滎荥滙汇滬沪滯滞滲渗滷卤滸浒滻浐滾滚滿满漁渔漊溇漚沤漢汉漣涟漬渍漲涨漵溆漸渐漿浆潁颍潑泼潔洁潙沩潚㴋潛潜潤润潯浔潰溃潷滗潿涠澀涩澆浇澇涝澐沄澗涧澠渑澤泽澦滪澩泶澮浍澱淀澾㳠濁浊濃浓濄㳡濕湿濘泞濚溁濛蒙濜浕濟济濤涛濧㳔濫滥濰潍濱滨濺溅濼泺濾滤瀂澛瀅滢瀆渎瀇㲿瀉泻瀋沈瀏浏瀕濒瀘泸瀝沥瀟潇瀠潆瀦潴瀧泷瀨濑瀰弥瀲潋瀾澜灃沣灄滠灑洒灕漓灘滩灝灏灡㳕灣湾灤滦灧滟灩滟災灾為为烏乌烴烃無无煉炼煒炜煙烟煢茕煥焕煩烦煬炀煱㶽熅煴熒荧熗炝熱热熲颎熾炽燁烨燈灯燉炖燒烧燙烫燜焖營营燦灿燬毁燭烛燴烩燶㶶燻熏燼烬燾焘爍烁爐炉爛烂爭争爲为爺爷爾尔牀床牆墙牘牍牽牵犖荦犛牦犢犊犧牺狀状狹狭狽狈猙狰猶犹猻狲獁犸獃呆獄狱獅狮獎奖獨独獪狯獫猃獮狝獰狞獱㺍獲获獵猎獷犷獸兽獺獭獻献獼猕玀猡現现琱雕琺珐琿珲瑋玮瑒玚瑣琐瑤瑶瑩莹瑪玛瑲玱璉琏璡琎璣玑璦瑷璫珰璯㻅環环璵玙璸瑸璽玺璿璇瓊琼瓏珑瓔璎瓚瓒甌瓯甕瓮產产産产甦苏甯宁畝亩畢毕畫画異异畵画當当疇畴疊叠痙痉痠酸痾疴瘂痖瘋疯瘍疡瘓痪瘞瘗瘡疮瘧疟瘮瘆瘲疭瘺瘘瘻瘘療疗癆痨癇痫癉瘅癒愈癘疠癟瘪癡痴癢痒癤疖癥症癧疬癩癞癬癣癭瘿癮瘾癰痈癱瘫癲癫發发皁皂皚皑皰疱皸皲皺皱盃杯盜盗盞盏盡尽監监盤盘盧卢盪荡眞真眥眦眾众睏困睜睁睞睐瞘眍瞜䁖瞞瞒瞶瞆瞼睑矇蒙矓眬矚瞩矯矫硃朱硜硁硤硖硨砗硯砚碕埼碩硕碭砀碸砜確确碼码碽䂵磑硙磚砖磠硵磣碜磧碛磯矶磽硗磾䃅礄硚礆硷礎础礙碍礦矿礪砺礫砾礬矾礱砻祕秘祿禄禍祸禎祯禕祎禡祃禦御禪禅禮礼禰祢禱祷禿秃秈籼稅税稈秆稏䅉稜棱稟禀種种稱称穀谷穇䅟穌稣積积穎颖穠秾穡穑穢秽穩稳穫获穭穞窩窝窪洼窮穷窯窑窵窎窶窭窺窥竄窜竅窍竇窦竈灶竊窃竪竖競竞筆笔筍笋筧笕筴䇲箇个箋笺箏筝節节範范築筑篋箧篔筼篠筿篤笃篩筛篳筚簀箦簍篓簑蓑簞箪簡简簣篑簫箫簹筜簽签簾帘籃篮籌筹籔䉤籙箓籛篯籜箨籟籁籠笼籤签籩笾籪簖籬篱籮箩籲吁粵粤糉粽糝糁糞粪糧粮糰团糲粝糴籴糶粜糹纟糾纠紀纪紂纣約约紅红紆纡紇纥紈纨紉纫紋纹納纳紐纽紓纾純纯紕纰紖纼紗纱紘纮紙纸級级紛纷紜纭紝纴紡纺紬䌷紮扎細细紱绂紲绁紳绅紵纻紹绍紺绀紼绋紿绐絀绌終终絃弦組组絅䌹絆绊絎绗結结絕绝絛绦絝绔絞绞絡络絢绚給给絨绒絰绖統统絲丝絳绛絶绝絹绢綁绑綃绡綆绠綈绨綉绣綌绤綏绥綐䌼綑捆經经綜综綞缍綠绿綢绸綣绻綫线綬绶維维綯绹綰绾綱纲網网綳绷綴缀綵彩綸纶綹绺綺绮綻绽綽绰綾绫綿绵緄绲緇缁緊紧緋绯緑绿緒绪緓绬緔绱緗缃緘缄緙缂線线緝缉緞缎締缔緡缗緣缘緦缌編编緩缓緬缅緯纬緱缑緲缈練练緶缏緹缇緻致緼缊縈萦縉缙縊缢縋缒縐绉縑缣縕缊縗缞縛缚縝缜縞缟縟缛縣县縧绦縫缝縭缡縮缩縱纵縲缧縳䌸縴纤縵缦縶絷縷缕縹缥總总績绩繃绷繅缫繆缪繒缯織织繕缮繚缭繞绕繡绣繢缋繩绳繪绘繫系繭茧繮缰繯缳繰缲繳缴繸䍁繹绎繼继繽缤繾缱繿䍀纇颣纈缬纊纩續续纍累纏缠纓缨纔才纖纤纘缵纜缆缽钵罃䓨罈坛罌罂罎坛罰罚罵骂罷罢羅罗羆罴羈羁羋芈羣群羥羟羨羡義义羶膻習习翫玩翬翚翹翘翽翙耬耧耮耢聖圣聞闻聯联聰聪聲声聳耸聵聩聶聂職职聹聍聽听聾聋肅肃脅胁脈脉脛胫脣唇脩修脫脱脹胀腎肾腖胨腡脶腦脑腫肿腳脚腸肠膃腽膕腘膚肤膞䏝膠胶膩腻膽胆膾脍膿脓臉脸臍脐臏膑臘腊臚胪臟脏臠脔臢臜臥卧臨临臺台與与興兴舉举舊旧舘馆艙舱艤舣艦舰艫舻艱艰艷艳芻刍苧苎茲兹荊荆莊庄莖茎莢荚莧苋華华菴庵菸烟萇苌萊莱萬万萴荝萵莴葉叶葒荭葤荮葦苇葯药葷荤蒐搜蒓莼蒔莳蒕蒀蒞莅蒼苍蓀荪蓆席蓋盖蓮莲蓯苁蓴莼蓽荜蔔卜蔘参蔞蒌蔣蒋蔥葱蔦茑蔭荫蕁荨蕆蒇蕎荞蕒荬蕓芸蕕莸蕘荛蕢蒉蕩荡蕪芜蕭萧蕷蓣薀蕰薈荟薊蓟薌芗薑姜薔蔷薘荙薟莶薦荐薩萨薳䓕薴苧薵䓓薹苔薺荠藍蓝藎荩藝艺藥药藪薮藭䓖藴蕴藶苈藹蔼藺蔺蘀萚蘄蕲蘆芦蘇苏蘊蕴蘋苹蘚藓蘞蔹蘢茏蘭兰蘺蓠蘿萝虆蔂處处虛虚虜虏號号虧亏虯虬蛺蛱蛻蜕蜆蚬蝕蚀蝟猬蝦虾蝨虱蝸蜗螄蛳螞蚂螢萤螮䗖螻蝼螿螀蟄蛰蟈蝈蟎螨蟣虮蟬蝉蟯蛲蟲虫蟶蛏蟻蚁蠁蚃蠅蝇蠆虿蠍蝎蠐蛴蠑蝾蠔蚝蠟蜡蠣蛎蠨蟏蠱蛊蠶蚕蠻蛮衆众衊蔑術术衕同衚胡衛卫衝冲袞衮裊袅裏里補补裝装裡里製制複复褌裈褘袆褲裤褳裢褸褛褻亵襇裥襉裥襏袯襖袄襝裣襠裆襤褴襪袜襬摆襯衬襲袭襴襕覈核見见覎觃規规覓觅視视覘觇覡觋覥觍覦觎親亲覬觊覯觏覲觐覷觑覺觉覽览覿觌觀观觴觞觶觯觸触訁讠訂订訃讣計计訊讯訌讧討讨訐讦訒讱訓训訕讪訖讫託托記记訛讹訝讶訟讼訢䜣訣诀訥讷訩讻訪访設设許许訴诉訶诃診诊註注証证詁诂詆诋詎讵詐诈詒诒詔诏評评詖诐詗诇詘诎詛诅詞词詠咏詡诩詢询詣诣試试詩诗詫诧詬诟詭诡詮诠詰诘話话該该詳详詵诜詼诙詿诖誄诔誅诛誆诓誇夸誌志認认誑诳誒诶誕诞誘诱誚诮語语誠诚誡诫誣诬誤误誥诰誦诵誨诲說说説说誰谁課课誶谇誹诽誼谊誾訚調调諂谄諄谆談谈諉诿請请諍诤諏诹諑诼諒谅論论諗谂諛谀諜谍諝谞諞谝諡谥諢诨諤谔諦谛諧谐諫谏諭谕諮咨諱讳諳谙諶谌諷讽諸诸諺谚諼谖諾诺謀谋謁谒謂谓謄誊謅诌謊谎謎谜謐谧謔谑謖谡謗谤謙谦謚谥講讲謝谢謠谣謡谣謨谟謫谪謬谬謭谫謳讴謹谨謾谩譁哗證证譎谲譏讥譖谮識识譙谯譚谭譜谱譟噪譫谵譭毁譯译議议譴谴護护譸诪譽誉譾谫讀读讅谉變变讋詟讌䜩讎雠讒谗讓让讕谰讖谶讚赞讜谠讞谳豈岂豎竖豐丰豔艳豬猪豶豮貓猫貙䝙貝贝貞贞貟贠負负財财貢贡貧贫貨货販贩貪贪貫贯責责貯贮貰贳貲赀貳贰貴贵貶贬買买貸贷貺贶費费貼贴貽贻貿贸賀贺賁贲賂赂賃赁賄贿賅赅資资賈贾賊贼賑赈賒赊賓宾賕赇賙赒賚赉賜赐賞赏賠赔賡赓賢贤賣卖賤贱賦赋賧赕質质賫赍賬账賭赌賰䞐賴赖賵赗賺赚賻赙購购賽赛賾赜贄贽贅赘贇赟贈赠贊赞贋赝贍赡贏赢贐赆贓赃贔赑贖赎贗赝贛赣贜赃赬赪趕赶趙赵趨趋趲趱跡迹踐践踰逾踴踊蹌跄蹕跸蹟迹蹠跖蹣蹒蹤踪蹺跷躂跶躉趸躊踌躋跻躍跃躎䟢躑踯躒跞躓踬躕蹰躚跹躡蹑躥蹿躦躜躪躏軀躯車车軋轧軌轨軍军軑轪軒轩軔轫軛轭軟软軤轷軫轸軲轱軸轴軹轵軺轺軻轲軼轶軾轼較较輅辂輇辁輈辀載载輊轾輒辄輓挽輔辅輕轻輛辆輜辎輝辉輞辋輟辍輥辊輦辇輩辈輪轮輬辌輯辑輳辏輸输輻辐輼辒輾辗輿舆轀辒轂毂轄辖轅辕轆辘轉转轍辙轎轿轔辚轟轰轡辔轢轹轤轳辦办辭辞辮辫辯辩農农迴回逕迳這这連连週周進进遊游運运過过達达違违遙遥遜逊遞递遠远遡溯適适遲迟遷迁選选遺遗遼辽邁迈還还邇迩邊边邏逻邐逦郟郏郵邮鄆郓鄉乡鄒邹鄔邬鄖郧鄧邓鄭郑鄰邻鄲郸鄴邺鄶郐鄺邝酇酂酈郦醃腌醖酝醜丑醞酝醟蒏醣糖醫医醬酱醱酦釀酿釁衅釃酾釅酽釋释釐厘釒钅釓钆釔钇釕钌釗钊釘钉釙钋針针釣钓釤钐釦扣釧钏釩钒釵钗釷钍釹钕釺钎釾䥺鈀钯鈁钫鈃钘鈄钭鈅钥鈈钚鈉钠鈍钝鈎钩鈐钤鈑钣鈒钑鈔钞鈕钮鈞钧鈡钟鈣钙鈥钬鈦钛鈧钪鈮铌鈰铈鈳钶鈴铃鈷钴鈸钹鈹铍鈺钰鈽钸鈾铀鈿钿鉀钾鉅巨鉆钻鉈铊鉉铉鉋铇鉍铋鉑铂鉕钷鉗钳鉚铆鉛铅鉞钺鉢钵鉤钩鉦钲鉬钼鉭钽鉳锫鉶铏鉸铰鉺铒鉻铬鉿铪銀银銃铳銅铜銍铚銑铣銓铨銖铢銘铭銚铫銛铦銜衔銠铑銣铷銥铱銦铟銨铵銩铥銪铕銫铯銬铐銱铞銳锐銷销銹锈銻锑銼锉鋁铝鋃锒鋅锌鋇钡鋌铤鋏铗鋒锋鋙铻鋝锊鋟锓鋣铘鋤锄鋥锃鋦锔鋨锇鋩铓鋪铺鋭锐鋮铖鋯锆鋰锂鋱铽鋶锍鋸锯鋼钢錁锞錄录錆锖錇锫錈锩錏铔錐锥錒锕錕锟錘锤錙锱錚铮錛锛錟锬錠锭錡锜錢钱錦锦錨锚錩锠錫锡錮锢錯错録录錳锰錶表錸铼錼镎鍀锝鍁锨鍃锪鍅钫鍆钔鍇锴鍈锳鍊炼鍋锅鍍镀鍔锷鍘铡鍚钖鍛锻鍠锽鍤锸鍥锲鍩锘鍬锹鍰锾鍵键鍶锶鍺锗鍼针鍾钟鎂镁鎄锿鎇镅鎊镑鎌镰鎔镕鎖锁鎘镉鎚锤鎛镈鎡镃鎢钨鎣蓥鎦镏鎧铠鎩铩鎪锼鎬镐鎭镇鎮镇鎰镒鎲镋鎳镍鎵镓鎶鿔鎸镌鎿镎鏃镞鏇旋鏈链鏌镆鏍镙鏐镠鏑镝鏗铿鏘锵鏜镗鏝镘鏞镛鏟铲鏡镜鏢镖鏤镂鏨錾鏰镚鏵铧鏷镤鏹镪鏺䥽鏽锈鐃铙鐋铴鐐镣鐒铹鐓镦鐔镡鐘钟鐙镫鐝镢鐠镨鐥䦅鐦锎鐧锏鐨镄鐫镌鐮镰鐯䦃鐲镯鐳镭鐵铁鐶镮鐸铎鐺铛鐿镱鑄铸鑊镬鑌镔鑑鉴鑒鉴鑔镲鑕锧鑞镴鑠铄鑣镳鑥镥鑭镧鑰钥鑱镵鑲镶鑷镊鑹镩鑼锣鑽钻鑾銮鑿凿钁镢钂镋長长門门閂闩閃闪閆闫閈闬閉闭開开閌闶閎闳閏闰閑闲閒闲間间閔闵閘闸閡阂閣阁閤合閥阀閨闺閩闽閫阃閬阆閭闾閱阅閲阅閶阊閹阉閻阎閼阏閽阍閾阈閿阌闃阒闆板闇暗闈闱闊阔闋阕闌阑闍阇闐阗闒阘闓闿闔阖闕阙闖闯關关闞阚闠阓闡阐闢辟闤阛闥闼陘陉陝陕陞升陣阵陰阴陳陈陸陆陽阳隉陧隊队階阶隕陨際际隨随險险隯陦隱隐隴陇隸隶隻只雋隽雖虽雙双雛雏雜杂雞鸡離离難难雲云電电霑沾霢霡霧雾霽霁靂雳靄霭靆叇靈灵靉叆靚靓靜静靝靔靦腼靨靥鞏巩鞝绱鞦秋鞽鞒韁缰韃鞑韆千韉鞯韋韦韌韧韍韨韓韩韙韪韜韬韝鞲韞韫韻韵響响頁页頂顶頃顷項项順顺頇顸須须頊顼頌颂頎颀頏颃預预頑顽頒颁頓顿頗颇領领頜颌頡颉頤颐頦颏頭头頮颒頰颊頲颋頴颕頷颔頸颈頹颓頻频頽颓顆颗題题額额顎颚顏颜顒颙顓颛顔颜願愿顙颡顛颠類类顢颟顥颢顧顾顫颤顬颥顯显顰颦顱颅顳颞顴颧風风颭飐颮飑颯飒颱台颳刮颶飓颸飔颺飏颻飖颼飕飀飗飄飘飆飙飈飚飛飞飠饣飢饥飣饤飥饦飩饨飪饪飫饫飭饬飯饭飱飧飲饮飴饴飼饲飽饱飾饰飿饳餃饺餄饸餅饼餈糍餉饷養养餌饵餎饹餏饻餑饽餒馁餓饿餕馂餖饾餘余餚肴餛馄餜馃餞饯餡馅館馆餬糊餱糇餳饧餵喂餶馉餷馇餺馎餼饩餾馏餿馊饁馌饃馍饅馒饈馐饉馑饊馓饋馈饌馔饑饥饒饶饗飨饜餍饞馋饢馕馬马馭驭馮冯馱驮馳驰馴驯馹驲駁驳駐驻駑驽駒驹駔驵駕驾駘骀駙驸駛驶駝驼駟驷駡骂駢骈駭骇駰骃駱骆駸骎駿骏騁骋騂骍騅骓騌骔騍骒騎骑騏骐騖骛騙骗騤骙騧䯄騫骞騭骘騮骝騰腾騶驺騷骚騸骟騾骡驀蓦驁骜驂骖驃骠驄骢驅驱驊骅驌骕驍骁驏骣驕骄驗验驚惊驛驿驟骤驢驴驤骧驥骥驦骦驪骊驫骉骯肮髏髅髒脏體体髕髌髖髋髮发鬆松鬍胡鬚须鬢鬓鬥斗鬧闹鬨哄鬩阋鬮阄鬱郁鬹鬶魎魉魘魇魚鱼魛鱽魢鱾魨鲀魯鲁魴鲂魷鱿魺鲄鮁鲅鮃鲆鮊鲌鮋鲉鮍鲏鮎鲇鮐鲐鮑鲍鮒鲋鮓鲊鮚鲒鮜鲘鮝鲞鮞鲕鮣䲟鮦鲖鮪鲔鮫鲛鮭鲑鮮鲜鮳鲓鮶鲪鮺鲝鯀鲧鯁鲠鯇鲩鯉鲤鯊鲨鯒鲬鯔鲻鯕鲯鯖鲭鯗鲞鯛鲷鯝鲴鯡鲱鯢鲵鯤鲲鯧鲳鯨鲸鯪鲮鯫鲰鯰鲶鯴鲺鯷鳀鯽鲫鯿鳊鰁鳈鰂鲗鰃鳂鰆䲠鰈鲽鰉鳇鰌䲡鰍鳅鰏鲾鰐鳄鰒鳆鰓鳃鰛鳁鰜鳒鰟鳑鰠鳋鰣鲥鰥鳏鰧䲢鰨鳎鰩鳐鰭鳍鰮鳁鰱鲢鰲鳌鰳鳓鰵鳘鰷鲦鰹鲣鰺鲹鰻鳗鰼鳛鰾鳔鱂鳉鱅鳙鱈鳕鱉鳖鱒鳟鱔鳝鱖鳜鱗鳞鱘鲟鱝鲼鱟鲎鱠鲙鱣鳣鱤鳡鱧鳢鱨鲿鱭鲚鱯鳠鱷鳄鱸鲈鱺鲡鳥鸟鳧凫鳩鸠鳬凫鳲鸤鳳凤鳴鸣鳶鸢鳾䴓鴆鸩鴇鸨鴉鸦鴒鸰鴕鸵鴛鸳鴝鸲鴞鸮鴟鸱鴣鸪鴦鸯鴨鸭鴯鸸鴰鸹鴴鸻鴷䴕鴻鸿鴿鸽鵁䴔鵂鸺鵃鸼鵐鹀鵑鹃鵒鹆鵓鹁鵜鹈鵝鹅鵠鹄鵡鹉鵪鹌鵬鹏鵮鹐鵯鹎鵰雕鵲鹊鵷鹓鵾鹍鶄䴖鶇鸫鶉鹑鶊鹒鶓鹋鶖鹙鶘鹕鶚鹗鶡鹖鶥鹛鶩鹜鶪䴗鶬鸧鶯莺鶲鹟鶴鹤鶹鹠鶺鹡鶻鹘鶼鹣鶿鹚鷀鹚鷁鹢鷂鹞鷄鸡鷉䴘鷊鹝鷓鹧鷖鹥鷗鸥鷙鸷鷚鹨鷥鸶鷦鹪鷫鹔鷯鹩鷲鹫鷳鹇鷴鹇鷸鹬鷹鹰鷺鹭鷽鸴鸂㶉鸇鹯鸊䴙鸌鹱鸏鹲鸕鸬鸘鹴鸚鹦鸛鹳鸝鹂鸞鸾鹵卤鹹咸鹺鹾鹼碱鹽盐麗丽麥麦麩麸麪面麫面麯曲麴曲麵面麼么麽么黃黄黌黉點点黨党黲黪黴霉黶黡黷黩黽黾黿鼋鼂鼌鼉鼍鼕冬鼴鼹齊齐齋斋齎赍齏齑齒齿齔龀齕龁齗龂齙龅齜龇齟龃齠龆齡龄齣出齦龈齧啮齪龊齬龉齲龋齶腭齷龌龍龙龎厐龐庞龑䶮龔龚龕龛龜龟鿁䜤鿓鿒';
var T2S={};for(var _ti=0;_ti<T2S_PAIRS.length;_ti+=2)T2S[T2S_PAIRS[_ti]]=T2S_PAIRS[_ti+1];
function conv(s){s=String(s==null?'':s);if(scriptMode!=='hans')return s;
 var o='';for(var i=0;i<s.length;i++)o+=T2S[s[i]]||s[i];return o}
var scriptApplying=false;

function applyDynamicStyles(root){
 var scope=root&&root.querySelectorAll?root:document;
 scope.querySelectorAll('[data-w]').forEach(function(e){
  var w=Math.max(0,Math.min(100,Number(e.getAttribute('data-w'))||0));e.style.width=w+'%'});
 scope.querySelectorAll('[data-bg1]').forEach(function(e){
  var ok=function(v){return /^#[0-9a-fA-F]{3,8}$/.test(v||'')?v:'#222'};
  e.style.background='linear-gradient(180deg,'+ok(e.getAttribute('data-bg2'))+','+
   ok(e.getAttribute('data-bg1'))+' 60%,'+ok(e.getAttribute('data-bg3'))+')'});
}
function applyScript(root){
 applyDynamicStyles(root);
 if(scriptMode!=='hans'||scriptApplying||!document.body||!document.createTreeWalker)return;
 scriptApplying=true;
 try{
  var scope0=root&&root.querySelectorAll?root:document;
  scope0.querySelectorAll('option').forEach(function(e){
   if(!e.getAttribute('value'))e.setAttribute('value',e.textContent)});
  var NF=(typeof NodeFilter!=='undefined')?NodeFilter.SHOW_TEXT:4;
  var walker=document.createTreeWalker(root||document.body,NF);
  var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(function(n){var p=n.parentNode;if(!p)return;var tag=p.tagName;
   if(tag==='TEXTAREA'||tag==='INPUT'||tag==='SCRIPT'||tag==='STYLE')return;
   var v=conv(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
  var scope=root&&root.querySelectorAll?root:document;
  scope.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function(e){
   ['placeholder','title','aria-label'].forEach(function(a){
    var v=e.getAttribute(a);if(v){var c=conv(v);if(c!==v)e.setAttribute(a,c)}})});
  document.title=conv(document.title);
  document.documentElement.setAttribute('lang','zh-Hans');
 }finally{scriptApplying=false}}
function setScript(m){scriptMode=m==='hans'?'hans':'hant';
 localStorage.setItem('hm_script',scriptMode);
 document.documentElement.setAttribute('lang',scriptMode==='hans'?'zh-Hans':'zh-Hant');
 document.title='電子幻夢館';
 render();renderLayers();applyScript(document.body)}
if(typeof MutationObserver!=='undefined'&&document.body){
 var scriptObserver=new MutationObserver(function(muts){
  if(scriptMode!=='hans'||scriptApplying)return;
  muts.forEach(function(mu){
   if(mu.type==='characterData'){var n=mu.target,p=n.parentNode;
    if(p&&p.tagName!=='TEXTAREA'&&p.tagName!=='INPUT'&&p.tagName!=='SCRIPT'&&p.tagName!=='STYLE'){
     var v=conv(n.nodeValue);
     if(v!==n.nodeValue){scriptApplying=true;n.nodeValue=v;scriptApplying=false}}}
   else mu.addedNodes.forEach(function(n){
    if(n.nodeType===1)applyScript(n);
    else if(n.nodeType===3){var p2=n.parentNode;
     if(p2&&p2.tagName!=='TEXTAREA'&&p2.tagName!=='INPUT'){
      var v2=conv(n.nodeValue);
      if(v2!==n.nodeValue){scriptApplying=true;n.nodeValue=v2;scriptApplying=false}}}});
  })});
 scriptObserver.observe(document.body,{childList:true,subtree:true,characterData:true});
}

function setStoryLen(v){storyLen=(v==='mini'||v==='long')?v:'short';
 localStorage.setItem('hm_story_len',storyLen);
 if(S.profile)S.profile.story_length=storyLen;
 api('/api/profile/story-length','POST',{length:storyLen}).catch(function(){});
 renderLayers()}
function syncStoryLen(){if(S.profile&&S.profile.story_length){
 storyLen=(S.profile.story_length==='mini'||S.profile.story_length==='long')?S.profile.story_length:'short';
 localStorage.setItem('hm_story_len',storyLen)}}
function applyPrefs(){document.documentElement.setAttribute('data-theme',theme);
 document.documentElement.style.setProperty('--fs',FONTS[fontKey]+'px');
 document.documentElement.style.setProperty('--lh',LHS[lhKey]);renderTop()}
function cycleTheme(){var i=0;THEMES.forEach(function(t,j){if(t[0]===theme)i=j});
 theme=THEMES[(i+1)%3][0];localStorage.setItem('hm_theme',theme);applyPrefs()}
function setFont(k){fontKey=k;localStorage.setItem('hm_font',k);applyPrefs();render()}
function setLh(k){lhKey=k;localStorage.setItem('hm_lh',k);applyPrefs();render()}
function disp(s){return String(s==null?'':s).replace(/夢氣/g,'血量').replace(/夢識/g,'氣脈').replace(/仁德/g,'正義').replace(/戾氣/g,'暴力').replace(/隱秘/g,'隱密')}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var richNamesCache={state:null,hero:'',skills:null,items:null,names:[]};
var richOutCache={names:null,map:new Map()};
function rich(text){
 var raw=disp(text);
 var names=[];
 if(S.save&&S.save.state){
  // 名錄按 state 物件快取：唔好每段每回合重掃 150 個技能/道具名
  var npcKey=[S.save.npc_names||[],S.save.state.knownChars||[],
   (S.save.state.companions||[]).map(function(c){return c.name}),
   (S.save.state.relations||[]).map(function(r){return r.name})].flat().join('\u0001');
  if(richNamesCache.state!==S.save.state||richNamesCache.hero!==S.save.char_name
   ||richNamesCache.skills!==S.save.state.skills||richNamesCache.items!==S.save.state.items
   ||richNamesCache.npcKey!==npcKey){
   var all=[],seenName=Object.create(null);
   var addName=function(n,cls){if(n&&n.length>=2&&!seenName[n]&&
    ['span','class','skillName','itemName','heroName','npcName','dlg','strong'].indexOf(n)<0){
    seenName[n]=1;all.push([n,cls])}};
   (S.save.state.skills||[]).forEach(function(k){addName(k.name,'skillName')});
   (S.save.state.items||[]).forEach(function(i){addName(i.name,'itemName')});
   addName(S.save.char_name,'heroName');
   // NPC：當前世界50固定角色＋已知/同伴/關係角色；技能/道具/主角同名優先（先登記）
   (S.save.npc_names||[]).forEach(function(n){addName(n,'npcName')});
   (S.save.state.knownChars||[]).forEach(function(n){addName(n,'npcName')});
   (S.save.state.companions||[]).forEach(function(c){addName(c.name,'npcName')});
   (S.save.state.relations||[]).forEach(function(r){addName(r.name,'npcName')});
   all.sort(function(a,b){return b[0].length-a[0].length});
   richNamesCache={state:S.save.state,hero:S.save.char_name,skills:S.save.state.skills,items:S.save.state.items,npcKey:npcKey,names:all};
  }
  names=richNamesCache.names.filter(function(pair){return raw.indexOf(pair[0])>=0});
 }
 // reveal 逐段重渲染成個 flow：同一段文字+同一名錄直接用快取，唔好每 520ms 重掃
 if(richOutCache.names!==richNamesCache.names)richOutCache={names:richNamesCache.names,map:new Map()};
 var cacheKey=names.map(function(pair){return pair[0]}).join('\u0001')+'\u0002'+raw;
 var hit=richOutCache.map.get(cacheKey);
 if(hit!==undefined)return hit;
 function markNames(seg){
  var out=esc(seg);
  names.forEach(function(pair){
   var needle=esc(pair[0]);
   if(out.indexOf(needle)>=0)out=out.split(needle).join('<span class="'+pair[1]+'">'+needle+'</span>');
  });
  return out;
 }
 // 先切粗體，再切對白，其餘片段先標技能/道具/主角名，避免誤染標籤
 var parts=raw.split(/(\\*\\*[^*]+\\*\\*)/g);
 var out=parts.map(function(part){
  if(/^\\*\\*[^*]+\\*\\*$/.test(part))return '<strong>'+markNames(part.slice(2,-2))+'</strong>';
  return part.split(/(「[^」]*」|『[^』]*』)/g).map(function(seg){
   if(/^(「[^」]*」|『[^』]*』)$/.test(seg))return '<span class="dlg">'+markNames(seg)+'</span>';
   return markNames(seg);
  }).join('');
 }).join('');
 if(richOutCache.map.size>=300)richOutCache.map.clear();
 richOutCache.map.set(cacheKey,out);
 return out;
}
function fetchTimeout(p,opts,ms){
 if(typeof AbortController==='undefined')return fetch(p,opts);
 var ctl=new AbortController();opts=opts||{};opts.signal=ctl.signal;
 var timer=setTimeout(function(){ctl.abort()},ms||30000);
 return fetch(p,opts).then(function(r){clearTimeout(timer);return r},
  function(e){clearTimeout(timer);
   if(e&&e.name==='AbortError')throw new Error('連線逾時，請檢查網絡後再試（未推進嘅回合可以原句重送，唔會重複消耗）。');
   throw e})}
function api(p,m,b){if(S.mode==='byok'||S.mode==='oauth')return byokApi(p,m,b);
 var slow=/\\/(turn|regenerate)$/.test(p);
 return fetchTimeout(p,{method:m||'GET',headers:{'content-type':'application/json'},body:b?JSON.stringify(b):undefined},slow?180000:30000).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||('HTTP '+r.status));return j})})}
function el(id){return document.getElementById(id)}
function unlocked(){return !!(S.profile&&S.profile.advanced_unlocked)}
function customUnlocked(){return !!(S.profile&&S.profile.custom_unlocked)}
function ownUsageToday(add){var day=new Date().toISOString().slice(0,10),o=null;
 try{o=JSON.parse(localStorage.getItem('hm_own_usage')||'null')}catch(e){}
 if(!o||o.day!==day)o={day:day,neurons:0};
 if(add>0){o.neurons+=add;try{localStorage.setItem('hm_own_usage',JSON.stringify(o))}catch(e){}}
 return Math.round(o.neurons)}
function renderTop(){var cur=THEMES[0];THEMES.forEach(function(t){if(t[0]===theme)cur=t});var label=cur[1];
 var money=S.save?S.save.state.money:'—';
 var byokMode=S.mode==='byok'||S.mode==='oauth';
 var ownEst=ownUsageToday(0),off=S.usage&&S.usage.official_neurons!=null?S.usage.official_neurons:null;
 var u=byokMode?(off!=null?Math.max(off,ownEst)+' / 10000':('約 '+ownEst+' / 10000')):(S.usage?Math.round(S.usage.neurons)+' / '+S.usage.cap:'—');
 el('topbar').innerHTML='<button class="themeBtn" title="閱讀背景：'+cur[2]+'（'+cur[3]+'），按下切換 🌙／☀️／⭐️" aria-label="閱讀背景：'+cur[2]+'（'+cur[3]+'），按下切換" data-act="cycleTheme">'+label+'</button>'
 +'<button class="aaBtn" data-act="toggleAa" aria-label="字號與行距" aria-expanded="'+(S.aaOpen?'true':'false')+'">Aa</button><div class="sp"></div>'
 +'<span class="pill">界幣 <b>'+money+'</b></span><span class="pill" title="'+(byokMode?(off!=null?'你自己 Cloudflare 帳戶今日官方用量（每日早上八時重置，官方數據或有數分鐘延遲）':'你自己 Cloudflare 今日用量估算（本裝置累計，每日早上八時重置）'):'今日額度用量，每日早上八時重置')+'">額度 <b>'+u+'</b></span>'
 +'<button class="gearBtn" title="事務選單" aria-label="事務選單" aria-expanded="'+(S.drawer?'true':'false')+'" data-act="openDrawer">'
 +'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h.01a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/></svg></button>'}
function head(){return '<h1>電子幻夢館</h1><div class="sub">九十五夢 · 自由潛入</div>'}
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
function updateAtlasTop(){var b=el('atlasTop');if(!b)return;
 b.style.display=(S.view==='atlas'&&(window.scrollY||0)>600)?'block':'none'}
window.addEventListener('scroll',function(){S.atBottom=nearBottom();updatePill();updateAtlasTop()},{passive:true});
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
 if(S.view==='login'){var saved=byokCredsStored();
  a.innerHTML=head()+'<div class="card">'
  +'<button class="btn-gold u1" id="oauthBtn" data-act="startOAuth">使用 Cloudflare 登入</button>'
  +'<div class="loginLegal">登入即表示同意《<a href="https://dreamtavern.party/privacy" target="_blank" rel="noopener noreferrer">私隱政策</a>》及《<a href="https://dreamtavern.party/terms" target="_blank" rel="noopener noreferrer">使用條款</a>》。</div>'
  +(S.loginErr?'<div class="err u2" role="alert">'+esc(S.loginErr)+'</div>':'')
  +(oauthDiagVisible()&&oauthDiagText()?'<div class="mut u3">'+esc(oauthDiagText())+'</div>':'')
  +'<div class="byokNote u2">使用你自己 Cloudflare 帳戶的免費額度遊玩，存檔存入你自己的帳戶。</div>'
  +'<div class="loginAlt">'
  +(saved?'<button class="btn-sm" data-act="clearByokCreds">清除已儲存的 API Token</button>':'')
  +'<a class="kofiBtn" href="https://ko-fi.com/mkaaa" target="_blank" rel="noopener">☕ 請館主喝杯咖啡</a>'
  +'<details class="u4"><summary class="mut u5">館主入口</summary>'
  +'<label for="pin">請念開門咒語</label><input id="pin" class="pin" type="password" autocomplete="off"><div class="err" id="err" role="alert"></div>'
  +'<button class="btn-sm" data-act="login">入館</button></details>'
  +'</div>'
  +'<div class="loginFoot">本遊戲免費遊玩，除自願打賞外，館主並無其他收費渠道，敬請提防受騙。</div>'
  +'</div>';renderLayers();applyScript(el('topbar'));applyScript(a);return}
 if(S.view==='byok'){var sv=byokCredsStored();
  a.innerHTML=head()+'<div class="card"><h3 class="u6">使用自己的 Cloudflare API</h3>'
  +'<div class="byokNote">故事生成會使用你自己 Cloudflare 帳戶的每日免費額度，不消耗館主額度。所有存檔只存這部裝置的瀏覽器，不會上傳；換裝置前請先在存檔管理匯出。Account ID 與 Token 只存這部裝置，登出時會清除 Token。</div>'
  +'<label for="byokAccount">Account ID</label><input id="byokAccount" autocomplete="off" spellcheck="false" placeholder="32 位英數字" value="'+esc(sv?sv.account_id:'')+'">'
  +'<label for="byokToken">API Token</label><input id="byokToken" type="password" autocomplete="off" placeholder="'+(sv?'已儲存，留白即沿用':'貼上你的 API Token')+'">'
  +'<div class="err" id="byokErr" role="alert">'+esc(S.byokErr||'')+'</div>'
  +'<button class="btn-gold u7" id="byokGo" data-act="submitByok">驗證並入館</button>'
  +'<div class="loginAlt"><button data-act="tutorial">如何取得 API Key</button>'
  +'<button data-act="viewLogin">返回 PIN 登入</button></div></div>';
  renderLayers();applyScript(el('topbar'));applyScript(a);return}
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
 a.innerHTML=h;renderLayers();updateAtlasTop();
 if(S.view==='game'){
  var ta=el('act');
  if(S.clearInput){S.clearInput=false;prevAct='';
   if(ta){ta.value='';var cc=el('charCount');if(cc)cc.textContent='0/500'}}
  if(ta&&prevAct&&!S.pendingAction){ta.value=prevAct;autoGrow(ta)}
  if(ta&&S.pendingAction){ta.value=S.pendingAction;S.pendingAction='';autoGrow(ta);if(!ta.disabled)ta.focus()}
  if(ta&&!ta.value&&!S.pendingTurn){var draft=readActionDraft();if(draft){ta.value=draft;autoGrow(ta)}}
  fitViewport();updateDockH();
  if(S.anchorTurn!=null){var an=S.anchorTurn;S.anchorTurn=null;scrollToAnchor(an)}
  else if(S.scrollTurn!=null){var sec=el('turn-'+S.scrollTurn);S.scrollTurn=null;
   if(sec)window.scrollTo({top:sec.offsetTop-70,behavior:'smooth'})}
  else if(S.stickBottom){S.stickBottom=false;setTimeout(function(){scrollBottom(true)},30)}
  S.atBottom=nearBottom();updatePill();
 }
 applyScript(el('topbar'));applyScript(a);
}
function renderLayers(){var h='';
 if(S.aaOpen){h+='<div class="overlay" data-act="closeAa"></div><div class="aaPop" role="dialog" aria-modal="true" aria-label="字號與行距">'
  +'<div class="row"><span class="mut">字號</span>'+[['s','小'],['m','中'],['l','大'],['xl','特大']].map(function(o){return '<button class="'+(fontKey===o[0]?'on':'')+'" data-act="setFont" data-arg="'+esc(o[0])+'">'+o[1]+'</button>'}).join('')+'</div>'
  +'<div class="row"><span class="mut">行距</span>'+[['tight','緊'],['m','中'],['loose','鬆']].map(function(o){return '<button class="'+(lhKey===o[0]?'on':'')+'" data-act="setLh" data-arg="'+esc(o[0])+'">'+o[1]+'</button>'}).join('')+'</div>'
  +'</div>'}
 if(S.drawer)h+=viewDrawer();
 if(S.panel)h+=viewPanel();
 if(S.optSheet&&S.save){h+='<div class="overlay" data-act="closeOpt"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="行動選項"><div class="in"><div class="optHead">點選一項即送出</div>'
  +(st().options||[]).map(function(o,i){return '<button class="opt" data-act="doOption" data-arg="'+i+'"><b>'+(i+1)+'</b>'+esc(o)+'</button>'}).join('')
  +'<div class="mut">或者關閉選項，在下方自行寫下行動。</div></div></div>'}
 if(S.updateVersion){h+='<div class="overlay"></div><div class="sheet" role="alertdialog" aria-modal="true" aria-label="新版本通知"><div class="in"><div class="optHead">有新版本，請重載遊戲</div>'
  +'<div class="mut">新版本 v'+esc(S.updateVersion)+' 已經推出。重載後會用最新版本繼續，已輸入的行動會保留在輸入欄。</div>'
  +'<div class="u35"><button class="btn-gold" data-act="reloadUpdate">重載遊戲</button> <button data-act="dismissUpdate">稍後再說</button></div></div></div>'}
 el('layers').innerHTML=h;applyScript(el('layers'))}
function viewDrawer(){function item(panel,label){return '<button class="item" data-act="openPanel" data-arg="'+esc(panel)+'"><span>'+label+'</span><span class="mut">◇</span></button>'}
 function navItem(view,label){return '<button class="item" data-act="go" data-arg="'+esc(view)+'"><span>'+label+'</span><span class="mut">◇</span></button>'}
 var inGame=!!S.save;
 return '<div class="overlay" data-act="closeDrawer"></div><div class="drawer" role="dialog" aria-modal="true" aria-label="事務選單">'
 +'<div class="u8"><h3>事 務</h3><button class="btn-sm" data-act="closeDrawer" aria-label="關閉事務選單">✕</button></div>'
 +'<div class="grp">設 定</div>'+item('storyset','故事生成設定')
 +(inGame?'<div class="grp">角 色</div>'+item('char','角色卡')+item('bag','背包卡')+item('quest','任務簿')+item('memory','記憶卷')
  +'<div class="grp">諸 界</div>'+navItem('atlas','諸界圖鑑')+item('people','紀事恩怨 · 同伴')+item('history','紀事重讀')
  +'<div class="grp">歲 月</div>'+item('mark','回溯書籤'):'')
 +(inGame&&S.save.custom_world_id?'<div class="grp">自 訂 幻 夢</div><button class="item" data-act="exportCustomWorld"><span>匯出自訂幻夢</span><span class="mut">◇</span></button>':'')
 +'<div class="grp">館 外</div>'+navItem('shelf','存檔書架')+navItem('custom','自訂世界')+item('savemgr','存檔管理')+navItem('guide','新手教學')
 +'<button class="item" data-act="rewatchPrologue"><span>重溫序章</span><span class="mut">◇</span></button>'
 +'<div class="grp">文 字</div>'
 +'<div class="segRow" role="group" aria-label="繁簡切換"><button class="seg'+(scriptMode==='hant'?' on':'')+'" aria-pressed="'+(scriptMode==='hant')+'" data-act="setScript" data-arg="hant">繁體</button>'
 +'<button class="seg'+(scriptMode==='hans'?' on':'')+'" aria-pressed="'+(scriptMode==='hans')+'" data-act="setScript" data-arg="hans">簡體</button></div>'
 +'<button class="item logoutItem" data-act="logout"><span>'+(S.mode==='byok'?'登出並清除 API Token':S.mode==='oauth'?'登出 Cloudflare':'登出')+'</span><span class="mut">◇</span></button>'
 +'<a class="kofiItem" href="https://ko-fi.com/mkaaa" target="_blank" rel="noopener"><span>☕ 請館主喝杯咖啡</span><span class="mut">◇</span></a>'
 +'<div class="verTag">v${APP_VERSION}</div>'
 +'</div>'}
function openPanel(p){S.panel=p;S.drawer=false;
 if(p==='history'&&S.save){S.hist={entries:null,open:{},shown:{},q:'',expanded:null,cache:{},searchShown:50};
  api('/api/saves/'+S.save.id+'/history').then(function(r){
   if(S.hist){S.hist.entries=r.entries||[];var g=histGroups(S.hist.entries);
    if(g.length)S.hist.open[g.length-1]=true;renderLayers()}})
  .catch(function(e){alert(conv(e.message))})}
 if(p==='memory'&&S.save){S.memoryData=null;
  api('/api/saves/'+S.save.id+'/memory').then(function(r){S.memoryData=r;renderLayers()})
  .catch(function(e){alert(conv(e.message))})}
 renderLayers()}
function viewPanel(){var titles={char:'角色卡',bag:'背包卡',people:'紀事恩怨 · 同伴',quest:'任務簿',mark:'回溯書籤',history:'紀事重讀',reset:'重置遊戲',savemgr:'存檔管理',storyset:'故事生成設定',memory:'記憶卷'};
 var body='';
 if(S.panel==='char')body=viewCharCard();else if(S.panel==='bag')body=viewBag();
 else if(S.panel==='people')body=viewPeople();else if(S.panel==='quest')body=viewQuest();
 else if(S.panel==='mark')body=viewMark();else if(S.panel==='history')body=viewHistory();else if(S.panel==='reset')body=viewReset();else if(S.panel==='savemgr')body=viewSaveMgr();
 else if(S.panel==='storyset')body=viewStorySettings();else if(S.panel==='memory')body=viewMemory();
 return '<div class="panel" role="dialog" aria-modal="true" aria-label="'+titles[S.panel]+'"><div class="in"><div class="u8"><h3>'+titles[S.panel]+'</h3><button data-act="closePanel">關閉</button></div>'+body+'</div></div>'}
function viewStorySettings(){
 function opt(v,title,desc){var on=storyLen===v;
  return '<button class="card storyOpt'+(on?' storyOptOn':'')+'" data-act="setStoryLen" data-arg="'+esc(v)+'">'
  +'<b class="gold u9">'+title+(on?' ✓':'')+'</b><div class="mut">'+desc+'</div></button>'}
 return '<div class="card"><b>每回合故事長度</b><div class="mut">選擇每回合故事的長度。</div></div>'
 +opt('mini','極短 · 約 250 字','220–280 字，3–5 段，只寫關鍵衝突與抉擇。')
 +opt('short','短篇 · 約 500 字','450–550 字，6–8 段，節奏明快。')
 +opt('long','長篇 · 約 1000 字','900–1100 字，8–12 段，場景、對話與心理寫得更完整。')
}
function viewMemory(){
 var d=S.memoryData;
 if(!d)return '<div class="card">記憶卷載入中…</div>';
 var mem=d.memory||{},ledger=mem.ledger||[];
 var h='';
 h+='<div class="card"><b>跨世界紀錄</b><div class="mut u10">'+esc(d.capsule||'')+'</div></div>';
 h+='<div class="card"><b>加一條備忘</b><div class="mut">自行寫下的備忘會被記住，故事不會與它矛盾（60 字內）。</div>'
 +'<input id="memoText" maxlength="60" aria-label="備忘內容" placeholder="例如：答應過阿婆不再進入霧港">'
 +'<button class="btn-gold u11" data-act="addMemo">記 下</button></div>';
 h+='<div class="card"><b>記憶帳本（'+ledger.length+'）</b>';
 if(!ledger.length)h+='<div class="mut">尚無條目，隨著故事推進會逐漸記下。</div>';
 ledger.slice().reverse().forEach(function(e){
  h+='<div class="stat"><span>'+(e.player?'<span class="tag">玩家備忘</span>':'<span class="tag">'+esc(e.kind)+'</span>')
  +esc(e.text)+'<div class="mut">第 '+e.turn+' 回合'+(e.tags&&e.tags.length?' · '+esc(e.tags.join('、')):'')+'</div></span>'
  +'<button class="btn-sm btn-red" data-act="deleteMemo" data-arg="'+esc(e.id)+'">刪除</button></div>'});
 h+='<div class="mut">記錯了便刪去，故事便不會再依從那一條。</div></div>';
 var sums=(d.chapter_summaries||[]).concat(mem.segmentSummaries||[]);
 if(sums.length)h+='<div class="card"><b>章節與段落摘要</b>'+sums.map(function(s){
  return '<div class="stat"><span>'+esc(s)+'</span></div>'}).join('')+'</div>';
 if(mem.pastWorlds&&mem.pastWorlds.length)h+='<div class="card"><b>走過的世界</b>'+mem.pastWorlds.map(function(w){
  return '<div class="stat"><span>'+esc(w.line)+'</span></div>'}).join('')+'</div>';
 return h}
function addMemo(){var v=el('memoText').value.trim();if(!v){alert(conv('備忘不可空白。'));return}
 api('/api/saves/'+S.save.id+'/memory/add','POST',{text:v}).then(function(r){
  if(S.memoryData)S.memoryData.memory=r.memory;
  if(S.save&&S.save.state)S.save.state.memory=r.memory;
  renderLayers();saveLocalSnapshot();
 }).catch(function(e){alert(conv(e.message))})}
function deleteMemo(id){if(!confirm(conv('刪除這一條記憶？故事之後不會再依從它。')))return;
 api('/api/saves/'+S.save.id+'/memory/delete','POST',{id:id}).then(function(r){
  if(S.memoryData)S.memoryData.memory=r.memory;
  if(S.save&&S.save.state)S.save.state.memory=r.memory;
  renderLayers();saveLocalSnapshot();
 }).catch(function(e){alert(conv(e.message))})}
function login(){S.mode='pin';api('/api/login','POST',{pin:el('pin').value}).then(boot).catch(function(e){el('err').textContent=e.message})}
function openByok(){S.byokErr='';S.view='byok';render()}
function clearByokCreds(){if(!confirm(conv('清除已儲存的 API Token？本地存檔會保留，之後要重新貼上 Token 才可入館。')))return;
 localStorage.removeItem('hm_byok');render()}
function rawApi(p,b){var h={'content-type':'application/json'};if(p.indexOf('/api/oauth/')===0)oauthHeaders(h);
 return fetchTimeout(p,{method:'POST',cache:'no-store',headers:h,body:JSON.stringify(b||{})},
  /\\/turn$/.test(p)?180000:60000)
 .then(function(r){return r.json().then(function(j){oauthStore(j);if(!r.ok)throw new Error(j.error||('HTTP '+r.status));return j})})}
function submitByok(){var saved=byokCredsStored();
 var account=(el('byokAccount').value||'').trim().toLowerCase();
 var token=(el('byokToken').value||'').trim()||(saved?saved.token:'');
 var errEl=el('byokErr'),go=el('byokGo');
 if(!account||!token){errEl.textContent=conv('請填寫 Account ID 與 API Token。');return}
 go.disabled=true;go.textContent=conv('驗證中…');errEl.textContent='';
 rawApi('/api/byok/verify',{account_id:account,token:token}).then(function(){
  localStorage.setItem('hm_byok',JSON.stringify({account_id:account,token:token}));
  S.mode='byok';S.byokErr='';return bootByok();
 }).catch(function(e){go.disabled=false;go.textContent=conv('驗證並入館');errEl.textContent=conv(e.message)})}
function bootByok(){return byokDb().then(function(db){
 return fetchTimeout('/api/public/worlds',{},30000).then(function(r){return r.json()}).then(function(w){
  S.worlds=w.worlds;S.saves=db.saves.map(byokMeta);S.customs=db.customs;
  S.profile=db.profile;S.usage={byok:true};syncStoryLen();
  if(!S.profile.prologue_done_at)startPrologue(false);else{S.view='shelf';render()}
 })})}
function logout(){
 if(S.mode==='oauth'){
  if(!confirm(conv('確定登出？存檔已存入你的 Cloudflare 帳戶，本地副本會保留。')))return;
  var logoutHeaders=oauthHeaders();
  return fetchTimeout('/api/oauth/logout',{method:'POST',headers:logoutHeaders},30000).catch(function(){}).then(function(){
   localStorage.removeItem('hm_oauth');oauthMemBlob='';try{localStorage.removeItem('hm_oauth_diag');localStorage.setItem('hm_oauth_checked','1')}catch(e){}
   S.mode='pin';S.view='login';S.loginErr='';S.showDiag=false;S.save=null;S.drawer=false;S.panel=null;S.usage=null;BYOKDB=null;render()})}
 if(S.mode==='byok'){
  if(!confirm(conv('確定登出並清除已儲存的 API Token？本地存檔會保留。')))return;
  localStorage.removeItem('hm_byok');S.mode='pin';S.view='login';S.save=null;S.drawer=false;S.panel=null;S.usage=null;render();return}
 if(!confirm(conv('確定登出？本地存檔會保留。')))return;
 return api('/api/logout','POST',{}).then(function(){S.view='login';S.save=null;S.drawer=false;S.panel=null;render()})}
function applyBoot(r){
 S.saves=r.saves;S.worlds=r.worlds;S.customs=r.customs;S.usage=r.usage;S.profile=r.profile;
 S.profile.completed_worlds=r.completed_worlds||S.profile.completed_worlds||[];
 S.profile.advanced_unlocked=r.advanced_unlocked;S.profile.custom_unlocked=r.custom_unlocked;
 syncStoryLen()}
function boot(){return api('/api/boot').then(function(r){applyBoot(r);
 if(!S.profile.prologue_done_at){startPrologue(false)}else{S.view='shelf';render()}
 }).catch(function(){S.view='login';render()})}
function refreshLists(){return api('/api/boot').then(function(r){applyBoot(r);render()})}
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
'{name}，九十五個世界在等你。夢門不會問你想去哪裡，它會先替你推開一扇起始世界的門——除非你自己伸手去選。記住版主最後的叮囑：先完成一個起始世界，才推得開進階世界的門；本事和器物不能預先設定，只能在故事裡一樣一樣賺回來。你看了一眼自己的雙手，十根手指，一根不多。門，開了。'];
/* 段落索引：0-6 故事 → 名字卡 → 7 → 性別卡 → 8-9 → 夢門 */
function startPrologue(replay){S.pro={shown:1,name:(S.profile&&S.profile.name)||'',gender:(S.profile&&S.profile.gender)||'',replay:replay,named:false,gendered:false};
 S.view='prologue';S.drawer=false;render();window.scrollTo(0,0)}
function rewatchPrologue(){startPrologue(true)}
function proText(t){return t.split('{name}').join(S.pro.name||'旅人')}
function proParas(from,to){var h='';
 for(var i=from;i<to;i++)h+='<div class="proPara revealP"><p>'+esc(proText(PROLOGUE[i]))+'</p></div>';
 return h}
function viewPrologue(){var p=S.pro;
 var h=head()+'<div class="mut u12">序 章</div>';
 h+=proParas(0,Math.min(p.shown,7));
 if(p.shown<7){
  h+='<div class="u13"><button class="btn-gold u14" data-act="proNext">繼 續</button></div>'
   +'<div class="u15"><button class="btn-sm" data-act="proShowAll">跳過序章</button></div>';
  return h}
 if(!p.named){
  h+='<div class="inlineCard"><div class="mut">版主的私訊停在那裡，像在等你打字。論壇要求留下夢中名字——這將會是你在九十五界行走的名字。</div>'
  +'<label for="proName">夢中名字（20字內）</label><input id="proName" maxlength="20" value="'+esc(p.name)+'" placeholder="例如：沈行舟">'
  +'<div class="err" id="proErr" role="alert"></div><button class="btn-gold u16" data-act="proName">留 下 名 字</button></div>';
  return h}
 h+=proParas(7,8);
 if(!p.gendered){
  h+='<div class="inlineCard"><label>夢中形相</label><div class="genderRow" role="group" aria-label="夢中形相">'+['男','女','不透露'].map(function(g){
    return '<button class="'+(p.gender===g?'on':'')+'" data-act="proGenderSelect" data-arg="'+esc(g)+'">'+g+'</button>'}).join('')+'</div>'
  +'<div class="err" id="proErr" role="alert"></div><button class="btn-gold u16" data-act="proGender">定 下 形 相</button></div>';
  return h}
 h+=proParas(8,Math.min(p.shown,10));
 if(p.shown<10){
  h+='<div class="u13"><button class="btn-gold u14" data-act="proNext">繼 續</button></div>';
 }else{
  h+='<div class="u13"><button class="btn-gold u14" data-act="proFinish">'+(p.replay?'返 回':'推 開 第 一 扇 門')+'</button></div>'
   +(p.replay?'<div class="u15"><button class="btn-sm" data-act="proFinish" data-arg="true">用新名字／形相更新</button></div>':'');
 }
 return h}
function proNext(){S.pro.shown++;render();setTimeout(function(){scrollBottom(true)},40)}
function proName(){var v=el('proName').value.trim();
 if(!v){el('proErr').textContent='名字不可空白，夢裡的人要靠它認你。';return}
 S.pro.name=v;S.pro.named=true;S.pro.shown=Math.max(S.pro.shown,8);render();
 setTimeout(function(){scrollBottom(true)},40)}
function proGender(){if(!S.pro.gender){el('proErr').textContent='請先選一個形相。';return}
 S.pro.gendered=true;S.pro.shown=Math.max(S.pro.shown,9);render();
 setTimeout(function(){scrollBottom(true)},40)}
function proFinish(update){var p=S.pro;
 if(p.replay&&!update){S.view=S.save?'game':'shelf';render();window.scrollTo(0,0);return}
 api('/api/profile/prologue','POST',{name:p.name,gender:p.gender}).then(function(r){
  S.profile.name=r.profile.name;S.profile.gender=r.profile.gender;S.profile.prologue_done_at=Date.now();
  var saveId=S.pendingReset;S.pendingReset=null;
  proposeGate(saveId);
 }).catch(function(e){alert(conv(e.message))})}
/* ---------- 夢門派界 ---------- */
function proposeGate(saveId,excludeId){
 return api('/api/start/propose','POST',{exclude_world_id:excludeId||''}).then(function(r){
  S.gate={world:r.world,saveId:saveId||null};S.view='gate';S.drawer=false;render();window.scrollTo(0,0);
 }).catch(function(e){alert(conv(e.message))})}
function viewGate(){var g=S.gate;if(!g)return '<div class="card">夢門編織中…</div>';
 var w=g.world;
 var h=head()+'<div class="mut u12">夢 門 已 為 你 選 定</div>'
 +'<div class="card gateCard"><div class="mut">起始世界 · '+esc(w.genre)+' · 危險 '+w.danger+'/9</div>'
 +'<div class="worldName">'+esc(w.name)+'</div><p>'+esc(w.hook)+'</p>'
 +'<div class="mut">主線共十二章，由第一章「'+esc(w.chapter1.title)+'」展開</div>'
 +'<div class="mut u17">零技能、空背包入界；本事與器物都在故事裡賺取。完成這個世界十二章主線（至少 24 回合），進階世界便會開啟。</div></div>'
 +'<button class="btn-gold u18" data-act="enterGate">進 入 此 界</button>'
 +'<div class="u19"><button data-act="gateChooseSelf">自己選擇世界</button></div>'
 +(g.saveId?'<div class="mut u2">重置：舊進度、技能、背包清零；已開啟的進階／自訂世界、名字、性別保留。</div>':'');
 return h}
function gateChooseSelf(){S.resetFor=S.gate?S.gate.saveId:null;S.atlasTab='starter';S.view='atlas';render();window.scrollTo(0,0)}
function enterGate(){var g=S.gate;if(!g)return;
 if(g.saveId){
  api('/api/saves/'+g.saveId+'/reset','POST',{world_id:g.world.id}).then(function(){
   S.gate=null;S.resetFor=null;refreshLists().then(function(){openSave(g.saveId,{reveal:true})});
  }).catch(function(e){alert(conv(e.message))});
 }else{
  api('/api/saves','POST',{world_id:g.world.id,char_name:(S.profile&&S.profile.name)||'',gender:(S.profile&&S.profile.gender)||'不透露'})
  .then(function(r){S.gate=null;refreshLists().then(function(){openSave(r.id,{reveal:true})})})
  .catch(function(e){alert(conv(e.message))});
 }}

/* ---------- 存檔書架 ---------- */
function viewShelf(){var h='<h3>存檔書架</h3>';
 var done=(S.profile&&S.profile.completed_worlds)||[];
 h+='<div class="card">'+(customUnlocked()
   ?'<b class="grn">進階世界與自訂世界已開啟</b><div class="mut">已完成 '+done.length+' 個世界主線。可以跨界前往 81 個進階世界，輸入簡短世界觀生成自訂世界，或匯入其他玩家的自訂幻夢。</div>'
   :unlocked()
   ?'<b class="grn">進階幻夢世界已開啟</b><div class="mut">已完成 '+done.length+' 個世界主線。完成至少一個進階世界十二章主線，自訂世界便會開啟。</div>'
   :'<b class="gold">先完成一個起始世界</b><div class="mut">第一次遊戲必須由 14 個起始世界開始，完成其中一個世界的十二章主線（至少 24 回合），81 個進階世界便會開啟；完成進階世界後，再開啟自訂世界。</div>')
  +'</div>';
 h+='<button class="btn-gold u20" data-act="proposeGate" data-arg="">新 人 生 · 夢 門 隨 機 派 界</button>'
  +'<div class="mut u21">夢門會隨機選一個起始世界給你；想自己選，前往諸界圖鑑。</div>';
 if(!S.saves.length)h+='<div class="card">尚無存檔。按下上方「新人生」，夢門便會選界開局。</div>';
 S.saves.slice(0,S.shelfShown||30).forEach(function(s){h+='<div class="card"><b class="gold">'+esc(s.char_name)+'</b> <span class="tag">'+esc(s.world_name)+'</span><span class="tag">第 '+s.turn_count+' 回合</span><span class="tag">境界 '+(s.realm||1)+'</span>'
  +'<div class="mut">'+esc(s.note||'')+' 更新：'+new Date(s.updated_at).toLocaleString('zh-HK')+'</div>'
  +'<div class="row"><button class="btn-gold" data-act="openSave" data-arg="'+esc(s.id)+'">續玩</button>'
  +'<button data-act="noteSave" data-arg="'+esc(s.id)+'">備註</button><button data-act="resetSheet" data-arg="'+esc(s.id)+'">重置遊戲</button>'
  +'<button class="btn-red" data-act="delSave" data-arg="'+esc(s.id)+'">刪除</button></div></div>'});
 if(S.saves.length>(S.shelfShown||30))h+='<button class="histMore" data-act="shelfMore">顯示更多存檔（尚有 '+(S.saves.length-(S.shelfShown||30))+' 個）</button>';
 h+='<div class="row"><button data-act="go" data-arg="atlas">諸界圖鑑</button><button data-act="go" data-arg="custom">自訂世界</button></div>'
  +'<div class="mut u22"></div>';
 return h}
function noteSave(id){var n=prompt(conv('存檔備註（30字內）'));if(n==null)return;api('/api/saves/'+id+'/note','POST',{note:n}).then(refreshLists).catch(function(e){alert(conv(e.message))})}
function delSave(id){if(!confirm(conv('確定刪除這個存檔？刪除後無法復原。')))return;api('/api/saves/'+id,'DELETE').then(function(){if(S.save&&S.save.id===id)S.save=null;refreshLists()}).catch(function(e){alert(conv(e.message))})}
function resetSheet(id){S.resetFor=id;S.panel='reset';renderLayers()}
function viewReset(){
 return '<div class="card"><h4>重置遊戲</h4>'
 +'<div class="mut">會清零：這個存檔的進度、技能、背包、同伴、恩怨、書籤。<br>會保留：已完成世界與已開啟的進階世界、你的夢中名字與性別（除非連序章一併重置）。<br>重置後夢門會隨機選一個起始世界給你，不會與上一界重複。</div>'
 +'<label class="u23"><input type="checkbox" id="resetPro" class="u24"> 連序章一併重置（重新留名、選形相）</label>'
 +'<button class="btn-gold u25" data-act="doReset">確認重置 · 夢門派界</button>'
 +'<div class="u26"><button data-act="resetChooseSelf">自己選擇起始世界重置</button></div></div>'}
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
 return '<div class="art" data-bg1="'+esc(c1)+'" data-bg2="'+esc(c2)+'" data-bg3="'+esc(c3)+'">'
 +'<svg viewBox="0 0 400 150" preserveAspectRatio="none">'
 +'<circle cx="'+moonX+'" cy="38" r="17" fill="rgba(245,235,210,.85)"/>'
 +'<circle cx="'+(moonX+90)+'" cy="24" r="2" fill="rgba(255,255,255,.8)"/><circle cx="'+(moonX-70)+'" cy="30" r="1.6" fill="rgba(255,255,255,.7)"/><circle cx="'+(moonX+150)+'" cy="52" r="1.8" fill="rgba(255,255,255,.6)"/>'
 +'<path d="M0,150 L70,'+peak+' L140,118 L215,'+(peak-18)+' L300,112 L400,64 L400,150 Z" fill="rgba(0,0,0,.42)"/>'
 +'<path d="M0,150 L110,'+(peak+34)+' L230,126 L400,96 L400,150 Z" fill="rgba(0,0,0,.55)"/>'
 +'<path d="M0,138 Q60,130 120,138 T240,138 T400,138 L400,150 L0,150 Z" fill="rgba(255,255,255,.10)"/>'
 +'</svg><img src="/img/world/'+w.id+'?v=3" alt="" loading="lazy" data-remove-on-error="1"></div>'}
function worldLocked(w){return !w.starter&&!unlocked()}
function endingsOf(id){var e=(S.profile&&S.profile.endings&&S.profile.endings[id])||[];return Array.isArray(e)?e:[]}
function viewAtlas(){var q=(S.q||''),d=S.domain||'全部',tab=S.atlasTab;
 var domains=['全部','星塵商路','古神邊境','劍與王冠','霓虹廢土','山海異聞','深海王庭','時鐘塔群','無主之地'];
 var list=S.worlds.filter(function(w){return (tab==='starter'?w.starter:!w.starter)&&(d==='全部'||w.domain===d)&&(!q||(w.name+w.genre+w.hook).indexOf(q)>=0)});
 var here=S.save?S.save.world_name:'';
 var done=(S.profile&&S.profile.completed_worlds)||[];
 var h='<h3 class="u27">諸 界 圖 鑑</h3>'
 +(here?'<div class="mut">● 所在　<b class="gold">'+esc(here)+'</b></div>':'')
 +'<div class="tabs"><button class="'+(tab==='starter'?'on':'')+'" aria-pressed="'+(tab==='starter')+'" data-act="atlasStarter">起始世界</button>'
 +'<button class="'+(tab==='star'?'on':'')+'" aria-pressed="'+(tab==='star')+'" data-act="atlasStar">進階幻夢世界</button>'
 +'<span class="u28"></span><button data-act="goSaveOrShelf">關閉</button></div>'
 +'<input type="search" aria-label="搜尋世界" placeholder="搜尋世界名／題材…" value="'+esc(q)+'" data-input="worldSearch">'
 +(tab==='star'?'<div class="nav">'+domains.map(function(x){return '<button class="'+(d===x?'on':'')+'" data-act="domainSelect" data-arg="'+esc(x)+'">'+x+'</button>'}).join('')+'</div>':'')
 +'<div class="mut">顯示 '+list.length+' 界 · '+(tab==='starter'?'完成任何一個起始世界十二章主線，進階世界便會開啟':'')
 +(tab==='star'&&!unlocked()?' · <span class="gold">尚未開啟：先完成一個起始世界</span>':'')+'</div><div class="grid">';
 list.forEach(function(w){var locked=worldLocked(w);
  h+='<button class="card world" data-act="worldDetail" data-arg="'+esc(w.id)+'">'+worldArt(w)
  +'<div class="meta"><b class="u9">'+esc(w.name)+'</b>'+(done.indexOf(w.id)>=0?' <span class="tag">已完成</span>':'')+(endingsOf(w.id).length?' <span class="tag">結局 '+endingsOf(w.id).length+'/12</span>':'')+'<br><span class="mut">'+esc(w.domain)+' · '+esc(w.genre)+' · 危險 '+w.danger+'/9'+(locked?' · 尚未開啟':'')+'</span>'
  +'<div class="mut">'+esc(w.hook)+'</div></div></button>'});
 return h+'</div><div class="atlasSpacer"></div>'
 +'<button class="atlasTop" id="atlasTop" data-act="scrollTop" aria-label="回到頁頂" title="回到頁頂">↑</button>'}
function worldDetail(id){S.view='detail';S.detail=null;render();
 api('/api/worlds/'+id).then(function(r){S.detail=r;render();window.scrollTo(0,0)})
 .catch(function(e){alert(conv(e.message));go('atlas')})}
function viewDetail(){if(!S.detail)return '<div class="card">載入中…</div>';
 var w=S.detail.world,locked=worldLocked(w);
 var canStart=!locked;
 var canTravel=S.save&&!locked&&S.save.state.worldId!==w.id;
 var h='<button class="btn-sm" data-act="go" data-arg="atlas">← 返回圖鑑</button>'
 +'<div class="card u29">'+worldArt(w)
 +'<div class="u30"><b class="u31">'+esc(w.name)+'</b>'
 +(S.detail.completed?' <span class="tag">主線已完成</span>':'')
 +'<div class="mut">'+esc(w.domain)+' · '+esc(w.genre)+' · 危險 '+w.danger+'/9 · 主線共十二章</div>'
 +'<p>'+esc(w.hook)+'</p>'
 +'<div class="mut">結局收藏 '+(((S.detail.endings||endingsOf(w.id)).length))+'/12'
 +(((S.detail.endings||endingsOf(w.id)).length)?'：'+(S.detail.endings||endingsOf(w.id)).map(function(e){return esc(e.name)}).join('、'):'（完成主線後按你的抉擇達成不同結局）')
 +'</div></div></div>';
 if(locked)h+='<div class="card"><b class="gold">進階世界尚未開啟</b><div class="mut">先完成一個起始世界十二章主線（至少 24 回合），才可入界或跨界前來。</div></div>';
 if(S.resetFor&&canStart)h+='<div class="card"><button class="btn-gold u11" data-act="resetToWorld" data-arg="'+esc(w.id)+'">重置到此界（清零重開）</button>'
  +'<div class="mut">你已選定這個起始世界重置，舊進度清零，已開啟的世界保留。</div></div>';
 if(canTravel&&!S.resetFor)h+='<div class="card">帶現有角色跨界前來：已學技能、背包物品、同伴、恩怨全部保留。船資 '+(20+w.danger*5)+' 界幣。'
  +'<button class="btn-gold u32" data-act="travel" data-arg="'+esc(w.id)+'">跨界前往（船資 '+(20+w.danger*5)+' 界幣）</button></div>';
 if(canStart&&!S.resetFor)h+='<div class="card"><button class="btn-gold u11" data-act="startCreate" data-arg="'+esc(w.id)+'">以新角色入此界</button>'
  +'<div class="mut">新角色零技能、空背包。技能與道具只能在故事裡獲得。</div></div>';
 return h}
function resetToWorld(worldId){var id=S.resetFor;if(!id)return;
 if(!confirm(conv('重置到這個世界？舊進度、技能、背包清零，已開啟的世界保留。')))return;
 api('/api/saves/'+id+'/reset','POST',{world_id:worldId}).then(function(){
  S.resetFor=null;refreshLists().then(function(){openSave(id,{reveal:true})});
 }).catch(function(e){alert(conv(e.message))})}
function startCreate(id){S.createWorld=S.worlds.filter(function(x){return x.id===id})[0];S.createCustom=null;S.view='create';render();window.scrollTo(0,0)}
function viewCreate(){var w=S.createWorld,c=S.createCustom;
 var title=c?('自訂世界：'+c.name):(w.name+'（'+w.domain+' · '+w.genre+'）');
 var info=c?('<p>'+esc(c.brief||c.intro||'')+'</p><div class="mut">題材 '+esc(c.genre)+' · 主線共十二章</div>')
  :worldArt(w)+'<p>'+esc(w.hook)+'</p><div class="mut">危險度 '+w.danger+'/9 · 主線共十二章</div>';
 var locked=c?!customUnlocked():worldLocked(w);
 var preName=(S.profile&&S.profile.name)||'',preGender=(S.profile&&S.profile.gender)||'不透露';
 return '<button class="btn-sm" data-act="go" data-arg="atlas">← 返回圖鑑</button><h3>建立角色</h3><div class="card"><b class="gold">'+esc(title)+'</b>'+info+'</div>'
 +(locked?'<div class="card"><b class="gold">尚未開啟</b><div class="mut">'+(c?'完成至少一個進階世界十二章主線，才可進入自訂世界。':'先完成一個起始世界十二章主線，才可進入進階世界。')+'</div></div>'
 :'<div class="card"><label for="cname">角色姓名</label><input id="cname" maxlength="20" value="'+esc(preName)+'" placeholder="留白用夢中名字">'
 +'<label for="cgender">性別</label><select id="cgender">'+['男','女','不透露'].map(function(g){return '<option'+(preGender===g?' selected':'')+'>'+g+'</option>'}).join('')+'</select>'
 +'<div class="card u33"><b>入界條件</b><div class="mut">不可預先設定技能、道具、身世或四維。新角色：體魄 10／心智 10／機運 0／魅力 10，正義／暴力／名聲／隱密 0，血量氣脈全滿，零技能、空背包、界幣 0。技能要在故事裡學藝、拜師、頓悟；道具要拾取、購買、打造或受贈。</div></div>'
 +'<div class="err" id="err" role="alert"></div><button class="btn-gold u11" data-act="createSave">入 此 界</button></div>')}
function createSave(){var body={world_id:S.createWorld?S.createWorld.id:null,custom_world_id:S.createCustom?S.createCustom.id:null,
  char_name:el('cname').value,gender:el('cgender').value};
 api('/api/saves','POST',body).then(function(r){S.resetFor=null;openSave(r.id,{reveal:true})}).catch(function(e){el('err').textContent=e.message})}
/* ---------- 自訂世界 ---------- */
function viewCustom(){var h='<h3>自訂世界</h3>';
 if(!customUnlocked())h+='<div class="card"><b class="gold">自訂世界尚未開啟</b><div class="mut">完成至少一個進階世界主線十二章，自訂世界便會開啟：輸入簡短世界觀生成新世界，亦可匯入其他玩家的自訂幻夢。'
  +(unlocked()?'進階世界已經開啟，先去完成一個。':'還要先完成起始世界，開啟進階世界。')+'</div></div>';
 S.customs.slice(0,S.customShown||30).forEach(function(c){h+='<div class="card"><b class="gold">'+esc(c.name)+'</b> <span class="tag">'+esc(c.genre)+'</span>'
 +'<div class="mut">'+esc(c.brief||c.intro||'')+'</div>'
 +'<div class="row"><button class="btn-gold" '+(customUnlocked()?'':'disabled')+' data-act="startCustom" data-arg="'+esc(c.id)+'">開局</button>'
 +'<button '+(customUnlocked()&&S.save?'':'disabled')+' data-act="travelCustom" data-arg="'+esc(c.id)+'">帶現有角色跨界</button>'
 +'<button data-act="exportCustomById" data-arg="'+esc(c.id)+'">匯出</button>'
 +'<button class="btn-red" data-act="delCustom" data-arg="'+esc(c.id)+'">刪除</button></div></div>'});
 if(S.customs.length>(S.customShown||30))h+='<button class="histMore" data-act="customMore">顯示更多自訂世界（尚有 '+(S.customs.length-(S.customShown||30))+' 個）</button>';
 h+='<div class="card"><b>創造新世界</b><div class="mut">只需寫下簡短世界觀，便會生成一個主線共十二章的新世界。</div>'
 +'<label for="wname">世界名稱</label><input id="wname" maxlength="40" '+(customUnlocked()?'':'disabled')+'>'
 +'<label for="wgenre">題材（可選）</label><select id="wgenre" '+(customUnlocked()?'':'disabled')+'>'
 +['其他','武俠','仙俠','奇幻','科幻','現代','校園','末日','宮廷','歷史','恐怖'].map(function(g){return '<option>'+g+'</option>'}).join('')+'</select>'
 +'<label for="wbrief">簡短世界觀（建議 50–500 字：背景、力量規則與代價、核心衝突）</label>'
 +'<textarea id="wbrief" maxlength="500" rows="5" '+(customUnlocked()?'':'disabled')+' placeholder="例如：一座被濃霧包圍的海邊小鎮，燈塔每晚只亮三次……"></textarea>'
 +'<div class="err" id="err" role="alert"></div><button class="btn-gold u11" '+(customUnlocked()?'':'disabled')+' data-act="saveCustom">生成自訂世界</button></div>'
 +'<div class="card"><b>匯入其他玩家的自訂幻夢</b><div class="mut">上傳 .dreamworld 檔，或者貼上匯出碼。</div>'
 +'<label for="impWorldFile">匯入檔案</label><input type="file" id="impWorldFile" accept=".dreamworld,.json" '+(customUnlocked()?'':'disabled')+'>'
 +'<label for="impWorldCode">或者貼上匯出碼</label><textarea id="impWorldCode" rows="3" '+(customUnlocked()?'':'disabled')+' placeholder="貼上匯出碼…"></textarea>'
 +'<div class="err" id="impErr" role="alert"></div><button class="u11" '+(customUnlocked()?'':'disabled')+' data-act="importCustomWorld">匯入自訂幻夢</button></div>'
 +'<div class="row"><button data-act="go" data-arg="shelf">存檔書架</button><button data-act="go" data-arg="atlas">諸界圖鑑</button></div>';
 return h}
function startCustom(id){S.createCustom=S.customs.filter(function(c){return c.id===id})[0];S.createWorld=null;S.view='create';render()}
function travelCustom(id){if(!S.save){alert(conv('先開啟一個存檔，或者以新角色入界。'));return}
 if(!confirm(conv('帶現有角色跨界前往這個自訂世界？技能、背包、同伴、恩怨保留，需付船資。')))return;
 api('/api/saves/'+S.save.id+'/travel-custom','POST',{custom_world_id:id})
 .then(function(){openSave(S.save.id,{reveal:true})}).catch(function(e){alert(conv(e.message))})}
function delCustom(id){if(!confirm(conv('刪除這個自訂世界？仍有存檔在該界進行中時會被拒絕，唔會整出孤兒存檔。')))return;api('/api/custom-worlds/'+id,'DELETE').then(refreshLists).catch(function(e){alert(conv(e.message))})}
function saveCustom(){var body={name:el('wname').value,genre:el('wgenre').value,brief:el('wbrief').value};
 api('/api/custom-worlds','POST',body).then(function(r){
  alert(conv('自訂世界「'+r.name+'」已生成。'));
  refreshLists()}).catch(function(e){el('err').textContent=e.message})}
function downloadFile(name,content,type){var blob=content instanceof Blob?content:new Blob([content],{type:type||'application/json'});
 var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400)}
function exportCustomById(id){api('/api/custom-worlds/'+id+'/export').then(function(r){
 downloadFile(r.payload.name+'.dreamworld',JSON.stringify(r.payload,null,2));
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(r.code).catch(function(){});
 alert(conv('已匯出「'+r.payload.name+'」.dreamworld 檔，匯出碼亦已複製，可以分享給其他玩家匯入。'));
}).catch(function(e){alert(conv(e.message))})}
function exportCustomWorld(){if(S.save&&S.save.custom_world_id)exportCustomById(S.save.custom_world_id)}
function readFileText(input){return new Promise(function(res,rej){
 var f=input.files&&input.files[0];if(!f)return res('');
 if(f.size>2*1024*1024)return rej(new Error('檔案太大。'));
 var rd=new FileReader();rd.onload=function(){res(String(rd.result||''))};
 rd.onerror=function(){rej(new Error('無法讀取檔案。'))};rd.readAsText(f)})}
function importCustomWorld(){var fileEl=el('impWorldFile'),code=el('impWorldCode').value.trim();
 readFileText(fileEl).then(function(text){
  var payload=null;
  if(text){try{payload=JSON.parse(text)}catch(e){throw new Error('檔案內容不正確。')}}
  return api('/api/custom-worlds/import','POST',payload?{payload:payload}:{code:code});
 }).then(function(r){alert(conv('已匯入自訂幻夢「'+r.name+'」'+(r.existed?'（你已經有這個世界）':'')+'，可以開局或者帶現有角色跨界。'));refreshLists()})
 .catch(function(e){var x=el('impErr');if(x)x.textContent=e.message;else alert(conv(e.message))})}
function viewGuide(){return '<h3>新手教學</h3><div class="card">'
 +'<p class="narr">第一，夢門選界。序章結束後，或重置遊戲時，夢門會隨機選定一個起始世界；按下「進入此界」即可開始。若希望自行選擇，可按下「自己選擇世界」，前往諸界圖鑑挑選。</p><p class="narr">'
 +'第二，起始世界。首次進入《電子幻夢館》，須先完成一個起始世界的十二章主線（至少二十四回合），八十一個進階幻夢世界才會開啟；完成一個進階世界後，自訂世界隨之開啟。完成每一章主線都會獲得界幣獎勵，完成整個世界另有額外獎勵。</p><p class="narr">'
 +'第三，捲動閱讀。序章與故事均以連續捲動方式呈現，較早的回合在上方，新的回合在下方。送出行動後，畫面會停留在所選的行動與新故事的開頭，新內容在下方逐段出現；按下「新故事 ↓」即可移至最下方。右側的上下按鈕可用於在回合之間跳轉。</p><p class="narr">'
 +'第四，每回合的行動方式。按下右下角「選項」，可開啟編號選項面板，選定一項即送出；也可以在底部輸入欄自行撰寫行動。行動寫得愈具體，效果愈佳：指出敵人的破綻、運用現場物件、以言語欺騙並同時暗中佈置，都有機會扭轉劣勢；空泛地正面硬拚，則須付出代價。以 ** 包住希望達成的結果，屬於粗體宣告，系統會按實力與處境裁決；宣告不能跳過章節，也不能憑空習得神功或取得神器。送出後，正文會逐段浮現，按下正文即可顯示全部。</p><p class="narr">'
 +'第五，技能與道具只能在故事中獲得。進入世界時不能預先設定能力與裝備，新角色沒有技能，背包亦為空。技能須經學藝、拜師或頓悟習得；道具須經拾取、購買、打造或受贈取得。技能上限為五十個，背包上限為一百格；達到上限時，須先在角色卡忘記技能，或在背包卡丟棄物品。</p><p class="narr">'
 +'第六，行動卡。每回合正文之後會顯示行動卡，內容包括狀態、血量、氣脈、地點與時間，以及體魄、心智、機運、魅力、正義、暴力、名聲、隱密八項數值；按下卡片頂部可以摺疊。施展技能會消耗氣脈，休息、調息與進食可以回復；血量歸零時角色會昏迷，醒來時身處就近的安全處。</p><p class="narr">'
 +'第七，介面按鈕。左上角按鈕可切換 🌙 墨色、☀️ 宣紙、⭐️ 青灰三種閱讀背景，Aa 用於調整字號與行距；右上角齒輪為事務選單，內含角色卡、背包卡、諸界圖鑑、紀事重讀、回溯書籤、存檔管理與重溫序章；右下角「選項」為故事選項。齒輪選單底部可以切換繁體與簡體，也可以登出。</p><p class="narr">'
 +'第八，故事長度與記憶卷。齒輪選單中的「故事生成設定」可選擇極短（約二百五十字）、短篇（約五百字）或長篇（約一千字）。「記憶卷」記錄承諾、恩怨與伏筆，可以查看、刪除錯誤的條目，也可以自行添加備忘。</p><p class="narr">'
 +'第九，自訂世界與存檔。完成進階世界後，輸入簡短的世界觀即可生成自訂世界，也可以匯入其他玩家的 .dreamworld 檔案；在自訂世界遊玩期間，事務選單會出現「匯出自訂幻夢」，可供分享。存檔管理可以匯出與匯入存檔，每次行動後也會自動保存本地存檔。親密情節會以隱義方式淡出過場。'
 +'</p></div><div class="row"><button data-act="go" data-arg="shelf">存檔書架</button><button data-act="go" data-arg="atlas">諸界圖鑑</button></div>'}
/* ---------- 遊戲（捲動小說流 + 行動卡） ---------- */
function openSave(id,opts){opts=opts||{};
 return api('/api/saves/'+id+'?limit=12').then(function(r){
  S.save=r.save;S.turns=r.turns;S.bookmarks=r.bookmarks;
  if(S.save&&S.save.state&&!(S.save.state.options||[]).length){
   for(var oi2=S.turns.length-1;oi2>=0;oi2--){var to=S.turns[oi2].options;
    if(Array.isArray(to)&&to.length){S.save.state.options=to.slice(0,5);break}}}
  S.hasMore=r.has_more;S.oldestN=r.oldest_n;
  S.view='game';S.panel=null;S.pendingTurn=false;
  if(S.mode==='byok'||S.mode==='oauth'){S.localConflict=null}
  else localGet('save:'+id).then(function(local){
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
  if(opts.anchor!=null){S.anchorTurn=(opts.reveal&&last&&opts.anchor!==last.n)?last.n:opts.anchor;S.stickBottom=false}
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
 }).catch(function(e){alert(conv(e.message))})}
function st(){return S.save.state}
function statGrid(x){var cells=[['體魄',x.stats.body],['心智',x.stats.mind],['機運',x.stats.luck],['魅力',x.stats.charm],
 ['正義',x.virtues.benevolence],['暴力',x.virtues.wrath],['名聲',x.virtues.fame],['隱密',x.virtues.secrecy]];
 return '<div class="statGrid">'+cells.map(function(c){
  return '<div class="statCell"><div class="k">'+c[0]+'</div><div class="v">'+c[1]+'</div></div>'}).join('')+'</div>'}
function actionCard(t,isLast){var s=S.save,x=st();
 var mp=x.mp==null?50:x.mp,maxmp=x.maxmp||50;
 var ch=x.chapter||{};
 var open=S.cardOpen[t.n];if(open===undefined)open=isLast;
 var h='<div class="actionCard"><button type="button" class="cardHead" aria-expanded="'+(open?'true':'false')+'" aria-label="狀態卡，'+(open?'按下摺疊':'按下展開')+'" data-act="toggleCard" data-arg="'+t.n+'" data-arg2="'+(isLast?'true':'false')+'">'
 +'<span><span class="realm">狀態</span></span>'
 +'<span class="fold">'+esc(s.char_name)+' · 境界 '+(s.realm||1)+' · 第 '+t.n+' 回合 '+(open?'▴':'▾')+'</span></button>'
 +'<div class="bars"><span>血量</span><div class="bar hp"><i data-w="'+Math.max(0,Math.min(100,x.hp/x.maxhp*100))+'"></i></div><span>'+x.hp+'</span>'
 +'<span>氣脈</span><div class="bar mp"><i data-w="'+Math.max(0,Math.min(100,mp/maxmp*100))+'"></i></div><span>'+mp+'</span></div>';
 if(open){
  h+='<div class="loc">• '+esc(x.location||s.world_name)+' · '+esc(x.time||'')+(x.injury?' · 傷勢：'+esc(x.injury):'')
  +(ch.worldId?' · 主線第'+ch.idx+'/12章（此界 '+ch.turnsInWorld+' 回合'+(ch.done?'，已完成':'')+'）':'')+'</div>'
  +statGrid(x)
  h+='<div class="mut u34">電子幻夢館 · 界幣 '+x.money+'</div>';
 }
 return h+'</div>'}
function replaceTurnSection(t,isLast){
 // 長存檔已載入好多回合時，揭示/摺疊只換該回合 section，唔全量重建 DOM
 try{var sec=el('turn-'+t.n);
  if(sec&&typeof sec.outerHTML==='string'){sec.outerHTML=turnHtml(t,isLast);
   var fresh=el('turn-'+t.n);if(fresh)applyScript(fresh);return true}}catch(e){}
 return false}
function toggleCard(n,isLast){var cur=S.cardOpen[n];if(cur===undefined)cur=isLast;
 S.cardOpen[n]=!cur;
 var t=S.turns.filter(function(x){return x.n===n})[0];
 if(!t||!replaceTurnSection(t,isLast))render()}
function turnHtml(t,isLast){
 var h='<section class="turn" id="turn-'+t.n+'">';
 if(t.action)h+='<div class="playerAct">'+rich(t.action)+'</div>';
 if(t.pending){
  h+='<div class="loading">夢境編織中<span class="dot">…</span></div></section>';
  return h}
 var ps=paras(t.narrative);
 var revealing=S.reveal&&S.reveal.n===t.n&&S.reveal.idx<ps.length;
 var show=revealing?ps.slice(0,S.reveal.idx):ps;
 h+='<div class="narr"'+(revealing?' data-act="revealAll" title="按下顯示全部"':'')+'>'
  +show.map(function(pp,i){return '<p'+(revealing&&i===show.length-1?' class="revealP"':'')+'>'+rich(pp)+'</p>'}).join('')+'</div>';
 if(revealing){h+='<div class="u15"><button class="btn-sm" data-act="revealAll">顯示全部正文</button></div></section>';return h}
 var hasCheck=t.check&&t.check.result,hasCons=t.consequences&&t.consequences.length;
 if(hasCheck||hasCons)h+='<details class="changes"'+(isLast?' open':'')+'><summary>本回合變動</summary>'
  +(hasCheck?'<div class="check">檢定：'+esc(t.check.stat||'')+(t.check.skill?' · '+esc(t.check.skill):'')+' · 難度 '+esc(t.check.difficulty||'')+' · <b class="gold">'+esc(t.check.result)+'</b><br>'+esc(disp(t.check.reason||''))+'</div>':'')
  +(hasCons?'<div class="cons">'+t.consequences.map(function(c){return esc(disp(c))}).join('；')+'</div>':'')+'</details>';
 h+=actionCard(t,isLast);
 if(isLast&&S.save.turn_count>=1&&!S.pendingTurn)
  h+='<div class="u15"><button class="btn-sm" data-act="regen">↻ 重新生成</button> <button class="btn-sm" data-act="undoTurn">換個行動重寫</button></div>';
 return h+'</section>'}
function viewGame(){var h='';
 if(S.localConflict)h+='<div class="doneBanner"><b class="gold">本地存檔與館中存檔不同</b><div class="mut">本地：第 '
  +(S.localConflict.payload.save.turn_count||0)+' 回合（'+new Date(S.localConflict.saved_at).toLocaleString('zh-HK')
  +'）；館中：第 '+(S.save.turn_count||0)+' 回合。請選用哪一個，不會擅自覆蓋。</div>'
  +'<div class="u35"><button class="btn-sm" data-act="resolveConflict" data-arg="true">用本地存檔</button> '
  +'<button class="btn-sm" data-act="resolveConflict" data-arg="false">用館中存檔</button></div></div>';
 if(S.completedMsg)h+='<div class="doneBanner"><b class="gold">'+esc(S.completedMsg)+'</b>'
  +'<div class="u35"><button class="btn-sm" data-act="completedAtlas">去諸界圖鑑跨界</button> '
  +'<button class="btn-sm" data-act="completedRender">留在這裡</button></div></div>';
 h+='<div class="flow" id="flow">';
 if(S.hasMore)h+='<button class="loadEarlier btn-sm" data-act="loadEarlier">載入更早回合</button>';
 S.turns.forEach(function(t,i){h+=turnHtml(t,i===S.turns.length-1&&!t.pending)});
 h+='</div>';
 h+='<div class="u13"><span class="mut">想帶這個角色去別的世界？</span> <button class="btn-sm" data-act="go" data-arg="atlas">打開諸界圖鑑</button></div>';
 var dis=S.pendingTurn?'disabled':'';
 h+='<div class="jumpBtns"><button data-act="jumpTurn" data-arg="-1" title="上一回合" aria-label="上一回合">⌃</button><button data-act="jumpTurn" data-arg="1" title="下一回合" aria-label="下一回合">⌄</button></div>'
 +'<button class="optFab" data-act="openOpt" aria-expanded="'+(S.optSheet?'true':'false')+'" '+dis+'>選項</button>'
 +'<button class="toBottom" id="toBottom" data-act="scrollBottom" data-arg="true">回到底部 ↓</button>'
 +'<div class="fixed" id="inputBar"><div class="in">'
 +'<div class="inputWrap"><textarea id="act" maxlength="500" aria-label="寫下你的行動或按選項抉擇" placeholder="寫下你的行動或按選項抉擇" '+dis+' data-input="autoGrow"></textarea>'
 +'<div class="charCount" id="charCount">0/500</div></div>'
 +'<button class="btn-gold submit" id="goBtn" '+dis+' data-act="doAct">'+(S.pendingTurn?'編織中':'送出')+'</button></div>'
 +'<div class="mut u15" id="actErr" role="alert"></div></div>';
 return h}
function autoGrow(ta){ta.style.height='auto';
 ta.style.height=Math.min(140,Math.max(54,ta.scrollHeight))+'px';
 var c=el('charCount');if(c)c.textContent=ta.value.length+'/500';
 updateDockH()}
function updateDockH(){var bar=el('inputBar');
 var h=bar?bar.offsetHeight:98;
 document.documentElement.style.setProperty('--dockH',h+'px')}
function startReveal(n){var t=S.turns.filter(function(x){return x.n===n})[0];
 if(!t)return;var total=paras(t.narrative).length;
 S.reveal={n:n,idx:Math.min(1,total),total:total};
 clearInterval(S.revealTimer);
 S.revealTimer=setInterval(function(){
  if(!S.reveal){clearInterval(S.revealTimer);return}
  S.reveal.idx++;
  if(S.reveal.idx>=S.reveal.total){S.reveal=null;clearInterval(S.revealTimer)}
  if(!replaceTurnSection(t,true))render();
  updatePill();
 },520)}
function revealAll(){if(S.reveal){clearInterval(S.revealTimer);
 var t=S.turns.filter(function(x){return x.n===S.reveal.n})[0];S.reveal=null;
 if(!t||!replaceTurnSection(t,true))render();updatePill()}}
function doOption(i){S.optSheet=false;submitAct(st().options[i])}
function doAct(){var v=el('act').value.trim();if(!v){el('actErr').textContent=conv('請先寫下行動，或者按下右下「選項」。');return}submitAct(v)}
function saveActionDraft(text){try{if(text)localStorage.setItem('hm_action_draft',JSON.stringify({saveId:S.save?S.save.id:'',text:String(text).slice(0,500),t:Date.now()}));else localStorage.removeItem('hm_action_draft')}catch(e){}}
function readActionDraft(){try{var d=JSON.parse(localStorage.getItem('hm_action_draft')||'null');
 if(d&&d.text&&(!d.saveId||!S.save||d.saveId===S.save.id))return String(d.text).slice(0,500)}catch(e){}return ''}
function clearActionDraft(){try{localStorage.removeItem('hm_action_draft')}catch(e){}}
function checkForUpdate(){return fetchTimeout('/api/version?ts='+Date.now(),{cache:'no-store'},3500)
 .then(function(r){return r.ok?r.json():null}).then(function(j){
  return j&&j.version&&j.version!==APP_VERSION?String(j.version):''}).catch(function(){return ''})}
function showUpdate(version,pendingAction){S.updateVersion=version;S.updatePendingAction=pendingAction||null;S.optSheet=false;renderLayers()}
function dismissUpdate(){var a=S.updatePendingAction;S.updateVersion='';S.updatePendingAction=null;S.updateSnoozeUntil=Date.now()+600000;renderLayers();
 if(a)proceedSubmitAct(a)}
function reloadForUpdate(){var ta=el('act');saveActionDraft((ta&&ta.value)||S.updatePendingAction||'');location.reload()}
function submitAct(action){if(S.pendingTurn||S.updateChecking)return;
 S.updateChecking=true;
 checkForUpdate().then(function(version){S.updateChecking=false;
  if(version)showUpdate(version,action);else proceedSubmitAct(action)})}
setInterval(function(){if(S.view!=='game'||S.pendingTurn||S.updateVersion||Date.now()<S.updateSnoozeUntil)return;
 checkForUpdate().then(function(version){if(version&&S.view==='game'&&!S.pendingTurn)showUpdate(version,null)})},600000);
function proceedSubmitAct(action){if(S.pendingTurn)return;
 var baseTurn=S.save.turn_count;
 if(!S.pendingIdem||S.pendingIdem.saveId!==S.save.id||S.pendingIdem.action!==action||S.pendingIdem.base!==baseTurn)
  S.pendingIdem={saveId:S.save.id,action:action,base:baseTurn,key:newIdemKey()};
 var idemKey=S.pendingIdem.key,turnSaveId=S.save.id;
 S.pendingTurn=true;S.optSheet=false;S.clearInput=true;
 var optimistic={n:S.save.turn_count+1,action:action,narrative:'',pending:true,check:{},consequences:[]};
 S.turns.push(optimistic);S.anchorTurn=optimistic.n;S.stickBottom=false;render();
 api('/api/saves/'+turnSaveId+'/turn','POST',{action:action,idempotency_key:idemKey,base_turn_count:baseTurn}).then(function(r){
  S.pendingIdem=null;clearActionDraft();S.usage=r.usage;if(r.usage&&r.usage.estimated&&!r.idempotent_replay)ownUsageToday(r.usage.neurons||0);S.pendingTurn=false;
  var realN=(r.turn_count!=null?r.turn_count:(r.turn&&r.turn.n!=null?r.turn.n:optimistic.n));
  if(!S.save||S.save.id!==turnSaveId){refreshLists();return}
  // 回應帶 save+turn 就直接套用，唔再 refetch 成個存檔；對唔上先 fallback openSave
  var applied=false;
  if(r.save&&r.turn&&r.turn.n===realN&&realN===optimistic.n){
   S.turns=S.turns.filter(function(t){return t!==optimistic});
   if(!S.turns.some(function(t){return t.n===realN}))S.turns.push(r.turn);
   S.save=r.save;S.anchorTurn=realN;S.stickBottom=false;applied=true;
   startReveal(realN);render();saveLocalSnapshot();
  }
  if(r.completed){S.completedMsg='完成「'+r.completed.world_name+'」主線十二章！'+(r.completed.ending?'達成結局「'+r.completed.ending.name+'」。':'')+(r.completed.custom_unlocked?'自訂世界已經開啟。':r.completed.advanced_unlocked?'進階幻夢世界已經開啟；完成進階世界後再開啟自訂世界。':'');
   if(applied)refreshLists().catch(function(){render()});
   else refreshLists().then(function(){openSave(turnSaveId,{reveal:true,anchor:realN})})}
  else if(!applied)openSave(turnSaveId,{reveal:true,anchor:realN});
 }).catch(function(e){
  S.pendingTurn=false;S.clearInput=false;
  S.turns=S.turns.filter(function(t){return t!==optimistic});
  S.pendingAction=action;render();
  var ae=el('actErr');if(ae)ae.textContent=conv(e.message+'（輸入已保留，這一回合尚未推進）')})}
function undoTurn(){if(!confirm(conv('回滾上一回合？狀態會還原，原行動會填回輸入框供你修改。')))return;
 api('/api/saves/'+S.save.id+'/undo','POST',{}).then(function(r){S.pendingAction=r.action||'';openSave(S.save.id)}).catch(function(e){alert(conv(e.message))})}
function regen(){if(S.pendingTurn)return;if(!confirm(conv('以同一個行動重新生成上一回合？')))return;
 if(!S.regenIdem||S.regenIdem.saveId!==S.save.id||S.regenIdem.turn!==S.save.turn_count)
  S.regenIdem={saveId:S.save.id,turn:S.save.turn_count,key:newIdemKey()};
 S.pendingTurn=true;var regenSaveId=S.save.id;
 api('/api/saves/'+regenSaveId+'/regenerate','POST',{idempotency_key:S.regenIdem.key,base_turn_count:S.save.turn_count})
  .then(function(r){S.regenIdem=null;S.pendingTurn=false;S.usage=r.usage;if(r.usage&&r.usage.estimated&&!r.idempotent_replay)ownUsageToday(r.usage.neurons||0);
   if(S.save&&S.save.id===regenSaveId&&r.save&&r.turn){
    S.turns=S.turns.filter(function(t){return t.n!==r.turn.n});S.turns.push(r.turn);
    S.save=r.save;startReveal(r.turn.n);render();saveLocalSnapshot();
    if(r.completed)refreshLists().catch(function(){});
   }else if(S.save&&S.save.id===regenSaveId)openSave(regenSaveId,{reveal:true});else refreshLists()})
  .catch(function(e){S.pendingTurn=false;render();alert(conv(e.message))})}
function travel(id){api('/api/saves/'+S.save.id+'/travel','POST',{world_id:id}).then(function(){openSave(S.save.id,{reveal:true})}).catch(function(e){alert(conv(e.message))})}

/* ---------- 角色卡 / 背包卡 ---------- */
function viewCharCard(){var s=S.save,x=st();
 var mp=x.mp==null?50:x.mp,maxmp=x.maxmp||50;
 var h='<div class="actionCard"><span class="realm">狀態</span>'
 +'<span class="mut u36">'+esc(s.char_name)+'（'+esc(s.gender)+'）· 境界 '+(s.realm||1)+' · '+esc(s.world_name)+'</span>'
 +'<div class="bars"><span>血量</span><div class="bar hp"><i data-w="'+Math.max(0,Math.min(100,x.hp/x.maxhp*100))+'"></i></div><span>'+x.hp+'/'+x.maxhp+'</span>'
 +'<span>氣脈</span><div class="bar mp"><i data-w="'+Math.max(0,Math.min(100,mp/maxmp*100))+'"></i></div><span>'+mp+'/'+maxmp+'</span></div>'
 +'<div class="loc">• '+esc(x.location||'')+' · '+esc(x.time||'')+' · 界幣 '+x.money+'</div>'
 +statGrid(x)+'</div>';
 h+='<div class="card"><h4>技能（'+x.skills.length+' / 50）</h4>';
 if(!x.skills.length)h+='<div class="mut">尚未學得任何技能。在故事裡學藝、拜師、頓悟，才學得到。</div>';
 x.skills.forEach(function(k,ki){h+='<div class="stat"><span><b>'+esc(k.name)+'</b> <span class="tag">'+esc(k.rarity||'普通')+'</span>'
  +'<div class="mut">Lv.'+k.level+' · 熟練度 '+(k.proficiency||0)+'/100 · 來源：'+esc(k.source||'—')+' · 氣脈消耗 '+(k.mpCost||0)+'</div></span>'
  +'<button class="btn-sm btn-red" data-act="forgetSkill" data-arg="'+ki+'">忘記</button></div>'});
 h+='<div class="mut">忘記技能不可逆。</div></div>';
 h+='<div class="card"><h4>聲望</h4>'+Object.keys(x.reputation||{}).map(function(k){
  return '<div class="stat"><span>'+esc(k)+'</span><span>'+x.reputation[k]+'</span></div>'}).join('')+'</div>';
 return h}
function forgetSkill(ki){var name=st().skills[ki].name;if(!confirm(conv('確定忘記「'+name+'」？不可逆，之後要重新學過。')))return;
 api('/api/saves/'+S.save.id+'/skills/forget','POST',{name:name}).then(function(r){
  S.save.state=r.state;render();S.panel='char';renderLayers()}).catch(function(e){alert(conv(e.message))})}
function viewBag(){var x=st();var h='<div class="card"><h4>背包（'+x.items.length+' / 100 格）</h4>';
 if(!x.items.length)h+='<div class="mut">空空如也。道具要在故事裡拾取、購買、打造或受贈。</div>';
 x.items.forEach(function(i,ii){h+='<div class="stat"><span><b>'+esc(i.name)+'</b> <span class="tag">'+esc(i.rarity||'普通')+'</span>'
  +(i.slot?' <span class="tag">'+esc(i.slot)+'</span>':'')
  +'<div class="mut">來源：'+esc(i.source||'—')+'</div></span>'
  +'<span>×'+(i.qty||1)+' <button class="btn-sm btn-red" data-act="dropItem" data-arg="'+ii+'">丟掉</button></span></div>'});
 h+='<div class="mut">寫行動時寫明如何使用哪件物品。不在背包裡的東西，無法憑空變出來。</div></div>';return h}
function dropItem(ii){var name=st().items[ii].name,qty=st().items[ii].qty||1;var n=qty;
 if(qty>1){var v=prompt(conv('丟掉多少件「'+name+'」？（1–'+qty+'，或者輸入 all 全部丟掉）'),'all');
  if(v==null)return;n=(v.trim().toLowerCase()==='all')?'all':parseInt(v);
  if(n!=='all'&&(!n||n<1||n>qty)){alert(conv('數量不正確。'));return}}
 if(!confirm(conv('確定丟掉「'+name+'」'+(n==='all'?'全部':n+' 件')+'？')))return;
 api('/api/saves/'+S.save.id+'/items/drop','POST',{name:name,qty:n}).then(function(r){
  S.save.state=r.state;render();S.panel='bag';renderLayers()}).catch(function(e){alert(conv(e.message))})}
function viewPeople(){var x=st();var h='<div class="card"><h4>同伴</h4>';
 if(!x.companions.length)h+='<div class="mut">暫時獨行。</div>';
 x.companions.forEach(function(c){h+='<div class="stat"><span>'+esc(c.name)+'</span><span class="mut">'+esc(c.note||'')+'</span></div>'});
 h+='</div><div class="card"><h4>紀事恩怨</h4>';
 if(!x.relations.length)h+='<div class="mut">未同人結怨，亦未受大恩。</div>';
 x.relations.forEach(function(r){var cs=(x.charStates||{})[((x.chapter&&x.chapter.worldId)||'')+'|'+r.name]||(x.charStates||{})[r.name];
  h+='<div class="stat"><span>'+esc(r.name)+(cs&&cs.event?' <span class="mut">'+esc(cs.event)+'</span>':'')+'</span><span>'+esc(r.stance||'')+' '+(r.score>0?'+':'')+r.score+'</span></div>'});
 var wid=(x.chapter&&x.chapter.worldId)||'';
 var atts=Object.keys(x.charStates||{}).filter(function(k){return wid&&k.indexOf(wid+'|')===0})
  .map(function(k){return{name:k.slice(wid.length+1),v:x.charStates[k]}})
  .sort(function(a,b){return Math.abs(b.v.attitude)-Math.abs(a.v.attitude)}).slice(0,50);
 h+='</div><div class="card"><h4>此界人物態度</h4>';
 if(!atts.length)h+='<div class="mut">此界人物對你的態度會隨恩怨改變，之後會記在這裡。</div>';
 atts.forEach(function(a){h+='<div class="stat"><span>'+esc(a.name)
  +(a.v.event?' <span class="mut">'+esc(a.v.event)+'</span>':'')+'</span><span>態度 '
  +(a.v.attitude>0?'+':'')+a.v.attitude+'</span></div>'});
 h+='</div><div class="card"><h4>已認識角色</h4><div class="mut">'+
  ((x.knownChars||[]).length?x.knownChars.map(esc).join('、'):'尚未認識任何角色，在故事裡遇見才會記下。')+'</div></div>';
 return h}
function histGroups(entries){
 var groups=[];
 (entries||[]).forEach(function(e){
  var last=groups[groups.length-1];
  if(last&&last.world_id===e.world_id&&last.chapter===e.chapter)last.items.push(e);
  else groups.push({world_id:e.world_id,world_name:e.world_name,chapter:e.chapter,items:[e]})});
 return groups}
function histRowHtml(e){
 var label=e.action||e.snippet||'開局';
 var h='<button class="histRow" data-act="toggleHistTurn" data-arg="'+e.n+'"><span class="hn">第 '+e.n+' 回合</span>'
  +'<span class="hs">'+esc(label.slice(0,30))+'</span></button>';
 if(S.hist&&S.hist.expanded===e.n){
  var t=S.hist.cache[e.n];
  h+='<div class="histFull">'+(t
   ?(t.action?'<div class="playerAct">'+rich(t.action)+'</div>':'')
    +'<div class="narr">'+paras(t.narrative).map(function(pp){return '<p>'+rich(pp)+'</p>'}).join('')+'</div>'
    +(S.turns.some(function(x){return x.n===e.n})
      ?'<button class="btn-sm" data-act="jumpToTurn" data-arg="'+e.n+'">跳回故事該處</button>':'')
   :'<div class="mut">載入中…</div>')+'</div>'}
 return h}
function histListHtml(){
 var H=S.hist;
 if(!H||!H.entries)return '<div class="card">紀事載入中…</div>';
 var q=(H.q||'').trim();
 if(q){
  var hits=H.entries.filter(function(e){
   return (e.action+' '+e.snippet+' '+e.world_name).indexOf(q)>=0});
  var shown=hits.slice(0,H.searchShown||50);
  var hh='<div class="mut">找到 '+hits.length+' 回合</div>';
  shown.forEach(function(e){hh+=histRowHtml(e)});
  if(hits.length>shown.length)
   hh+='<button class="histMore" data-act="histSearchMore">顯示更多（尚有 '+(hits.length-shown.length)+' 回合）</button>';
  return hh||'<div class="mut">沒有符合的紀事。</div>'}
 var groups=histGroups(H.entries);
 if(!groups.length)return '<div class="mut">尚無紀事。</div>';
 var h='';
 for(var gi=groups.length-1;gi>=0;gi--){
  var g=groups[gi],a=g.items[0].n,b=g.items[g.items.length-1].n;
  var open=!!H.open[gi];
  h+='<div class="histGroup"><button class="histHead" data-act="toggleHistGroup" data-arg="'+gi+'">'
   +'<span>'+esc(g.world_name)+' · 第'+g.chapter+'章</span>'
   +'<span class="mut">第 '+a+(a===b?'':'–'+b)+' 回合 '+(open?'▴':'▾')+'</span></button>';
  if(open){
   var cap=H.shown[gi]||50;
   g.items.slice(0,cap).forEach(function(e){h+=histRowHtml(e)});
   if(g.items.length>cap)
    h+='<button class="histMore" data-act="histMore" data-arg="'+gi+'">顯示更多（尚有 '+(g.items.length-cap)+' 回合）</button>'}
  h+='</div>'}
 return h}
function viewHistory(){
 return '<input id="histQ" type="search" aria-label="搜尋紀事" placeholder="搜尋紀事（行動、世界或關鍵詞）" data-input="histSearch">'
  +'<div id="histList">'+histListHtml()+'</div>'}
function refreshHistList(){var elx=el('histList');if(elx){elx.innerHTML=histListHtml();applyScript(elx)}}
function toggleHistGroup(gi){if(!S.hist)return;S.hist.open[gi]=!S.hist.open[gi];refreshHistList()}
function histMore(gi){if(!S.hist)return;S.hist.shown[gi]=(S.hist.shown[gi]||50)+50;refreshHistList()}
function histSearchMore(){if(!S.hist)return;S.hist.searchShown=(S.hist.searchShown||50)+50;refreshHistList()}
function histSearch(v){if(!S.hist)return;S.hist.q=v;S.hist.searchShown=50;refreshHistList()}
function toggleHistTurn(n){
 if(!S.hist)return;
 if(S.hist.expanded===n){S.hist.expanded=null;refreshHistList();return}
 S.hist.expanded=n;refreshHistList();
 if(!S.hist.cache[n])api('/api/saves/'+S.save.id+'/history/'+n).then(function(r){
  if(S.hist){S.hist.cache[n]=r.turn;
   var keys=Object.keys(S.hist.cache);
   while(keys.length>20){var drop=keys.shift();if(Number(drop)!==n)delete S.hist.cache[drop]}
   refreshHistList()}})
  .catch(function(e){alert(conv(e.message))})}
function jumpToTurn(n){S.panel=null;S.view='game';S.scrollTurn=n;render()}
function viewQuest(){var x=st();var h='<div class="card">';
 if(!x.quests.length)h+='<div class="mut">尚無任務，在故事裡接委託賺取界幣。</div>';
 x.quests.forEach(function(q){h+='<div class="stat"><span>'+esc(q.title)+'</span><span class="tag">'+esc(q.status)+'</span></div>'});
 h+='</div><div class="card"><h4>匯出紀錄</h4><label for="expn">最近幾回合（1–50）</label><input id="expn" type="number" value="20" min="1" max="50"><button data-act="exportTxt">下載 txt</button></div>';return h}
function exportTxt(){var n=parseInt(el('expn').value)||20;
 if(S.mode==='byok'||S.mode==='oauth'){byokDb().then(function(db){var s=byokFind(db,S.save.id);if(!s)return;
  var turns=s.turns.slice(-n);
  var text='《電子幻夢館》'+s.char_name+' · '+s.world_name+'\\n\\n'+turns.map(function(t){
   return '【第'+t.n+'回合】'+(t.action?'\\n你：'+t.action:'')+'\\n'+t.narrative}).join('\\n\\n');
  downloadFile('dianzi-huanmeng-export.txt',text,'text/plain;charset=utf-8')});return}
 window.location='/api/saves/'+S.save.id+'/export?n='+n}
function viewMark(){var h='<div class="card"><button class="btn-gold" data-act="addMark">存書籤（此刻）</button>';
 (S.bookmarks||[]).forEach(function(b){h+='<div class="stat"><span>'+esc(b.label)+'（第 '+b.turn_n+' 回合）</span><span><button class="btn-sm" data-act="rewind" data-arg="'+esc(b.id)+'">回溯</button> <button class="btn-sm btn-red" data-act="delMark" data-arg="'+esc(b.id)+'">刪</button></span></div>'});
 return h+'</div>'}
function addMark(){var l=prompt(conv('書籤名'),conv('岔路口'));if(l==null)return;api('/api/saves/'+S.save.id+'/bookmarks','POST',{label:l}).then(function(){openSave(S.save.id).then(function(){S.panel='mark';renderLayers()})}).catch(function(e){alert(conv(e.message))})}
function rewind(id){if(!confirm(conv('回溯到書籤？之後的回合會消失，狀態還原。')))return;api('/api/saves/'+S.save.id+'/bookmarks/'+id+'/rewind','POST',{}).then(function(){S.panel=null;openSave(S.save.id)}).catch(function(e){alert(conv(e.message))})}
function delMark(id){api('/api/saves/'+S.save.id+'/bookmarks/'+id,'DELETE').then(function(){openSave(S.save.id).then(function(){S.panel='mark';renderLayers()})}).catch(function(e){alert(conv(e.message))})}
/* ---------- 自定 Cloudflare API 模式：存檔全本地，Worker 只做無狀態 proxy ---------- */
function byokDefaultProfile(){return {name:'',gender:'',prologue_done_at:0,completed_worlds:[],
 advanced_unlocked:false,custom_unlocked:false,last_world_id:'',story_length:storyLen,endings:{}}}
function sanitizeLocalIds(db){
 // 匯入檔與 OAuth 雲端存檔不可信：id 唔合格式換新（防 URL/屬性注入）；
 // 數值欄位會直接入 HTML，必須強制轉數字；陣列/字串型別逐一淨化，
 // 唔好俾分享存檔做 HTML 注入或令介面崩潰。
 var safe=function(id){return /^[A-Za-z0-9_-]{1,64}$/.test(String(id||''))};
 var fresh=function(p){return p+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,10)};
 var num=function(v,d,lo,hi){var n=Number(v);if(!isFinite(n))n=d;
  return Math.max(lo,Math.min(hi,Math.round(n)))};
 var str=function(v,max){return String(v==null?'':v).slice(0,max)};
 var arr=function(v){return Array.isArray(v)?v:[]};
 var obj=function(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:{}};
  var cleanEndings=function(src){var out={};Object.keys(obj(src)).slice(0,160).forEach(function(k){
   if(k==='__proto__'||k==='constructor'||k==='prototype')return;
   var seen={},list=[];arr(src[k]).slice(0,12).forEach(function(e){e=obj(e);
    var id=str(e.id,40);if(!/^ending-[a-z0-9-]{1,32}$/.test(id)||seen[id]||!str(e.name,60))return;
    seen[id]=1;list.push({id:id,name:str(e.name,60),category:str(e.category||'結局',10)})});
   if(list.length)out[str(k,80)]=list});return out};
 function cleanState(st){
  st=obj(st);
  st.money=num(st.money,0,0,999999);
  st.maxhp=num(st.maxhp,50,1,500);st.hp=num(st.hp,st.maxhp,0,st.maxhp);
  st.maxmp=num(st.maxmp,50,1,500);st.mp=num(st.mp,st.maxmp,0,st.maxmp);
  var rawStats=obj(st.stats),rawVirtues=obj(st.virtues);
  st.stats={body:num(rawStats.body,10,0,40),mind:num(rawStats.mind,10,0,40),
   luck:num(rawStats.luck,0,0,40),charm:num(rawStats.charm,10,0,40)};
  st.virtues={benevolence:num(rawVirtues.benevolence,0,-100,100),
   wrath:num(rawVirtues.wrath,0,-100,100),fame:num(rawVirtues.fame,0,-100,100),
   secrecy:num(rawVirtues.secrecy,0,-100,100)};
  var train={};Object.keys(obj(st.train)).slice(0,60).forEach(function(k){
   if(k!=='__proto__'&&k!=='constructor'&&k!=='prototype')train[str(k,30)]=num(st.train[k],0,0,100000)});
  st.train=train;st.loopWarn=num(st.loopWarn,0,0,3);st.arena=null;
  st.skills=arr(st.skills).map(function(k){k=obj(k);return{name:str(k.name,30),
   level:num(k.level,1,1,12),proficiency:num(k.proficiency,0,0,99),source:str(k.source,20),
   rarity:str(k.rarity||'普通',10),mpCost:num(k.mpCost,5,0,30)}})
   .filter(function(k){return k.name}).slice(0,50);
  st.items=arr(st.items).map(function(i){i=obj(i);return{name:str(i.name,40),
   qty:num(i.qty,1,1,999999),slot:str(i.slot,10),rarity:str(i.rarity||'普通',10),
   source:str(i.source,20)}}).filter(function(i){return i.name}).slice(0,100);
  st.companions=arr(st.companions).slice(0,20).map(function(c){c=obj(c);
   return{name:str(c.name,30),note:str(c.note,80)}}).filter(function(c){return c.name});
  st.relations=arr(st.relations).slice(0,120).map(function(r){r=obj(r);
   return{name:str(r.name,30),stance:str(r.stance,10),score:num(r.score,0,-100,100)}})
   .filter(function(r){return r.name});
  st.quests=arr(st.quests).slice(0,40).map(function(q){q=obj(q);
   return{title:str(q.title,60),status:str(q.status,10)}}).filter(function(q){return q.title});
  var rep={};Object.keys(obj(st.reputation)).slice(0,12).forEach(function(k){
   if(k!=='__proto__'&&k!=='constructor'&&k!=='prototype')rep[str(k,20)]=num(st.reputation[k],0,-100,100)});
  st.reputation=rep;
  var rawKnown=arr(st.knownChars);st.knownChars=[];rawKnown.forEach(function(n){n=str(n,30);
   if(n&&st.knownChars.indexOf(n)<0&&st.knownChars.length<200)st.knownChars.push(n)});
  var cs={};Object.keys(obj(st.charStates)).slice(0,200).forEach(function(k){
   if(k==='__proto__'||k==='constructor'||k==='prototype')return;
   var v=obj(st.charStates[k]);cs[str(k,80)]={attitude:num(v.attitude,0,-100,100),
    event:str(v.event,60).replace(/[\\r\\n【】]/g,' '),turn:num(v.turn,0,0,100000)}});
  st.charStates=cs;
  var rawDone=arr(st.completedWorlds);st.completedWorlds=[];rawDone.forEach(function(n){n=str(n,40);
   if(n&&st.completedWorlds.indexOf(n)<0&&st.completedWorlds.length<120)st.completedWorlds.push(n)});
  var rawOpts=arr(st.options);st.options=[];rawOpts.forEach(function(o){
   var t=str(o,120).trim().replace(/^(?:選項\s*)?\d{1,2}\s*[.、:：)）]\s*/,'').trim();
   if(t&&st.options.indexOf(t)<0&&st.options.length<5)st.options.push(t)});
  st.location=str(st.location,60);st.time=str(st.time,40);st.injury=str(st.injury,60);
  st.chapterSummaries=arr(st.chapterSummaries).slice(-12).map(function(x){return str(x,200)});
  var ch=obj(st.chapter);
  st.chapter={worldId:ch.worldId?str(ch.worldId,64):null,idx:num(ch.idx,1,1,12),
   turnsInWorld:num(ch.turnsInWorld,0,0,100000),turnsInChapter:num(ch.turnsInChapter,0,0,100000),
   done:!!ch.done,version:12};
  if(st.chapter.done)st.chapter.idx=12;
  if(st.worldId!=null)st.worldId=str(st.worldId,64)||null;
  var mem=obj(st.memory);
  mem.ledger=arr(mem.ledger).slice(0,120).map(function(e){e=obj(e);return{
   id:safe(e.id)?e.id:fresh('m'),text:str(e.text,60),
   tags:arr(e.tags).slice(0,4).map(function(t){return str(t,16)}),
   kind:str(e.kind||'事實',10),turn:num(e.turn,0,0,100000),imp:num(e.imp,2,1,5),
   player:!!e.player}}).filter(function(e){return e.text});
  mem.segmentSummaries=arr(mem.segmentSummaries).slice(-12).map(function(x){return str(x,220)});
  mem.pastWorlds=arr(mem.pastWorlds).slice(-20).map(function(w){w=obj(w);
   return{id:str(w.id,40),name:str(w.name,40),line:str(w.line,80)}}).filter(function(w){return w.name});
  mem.persona=str(mem.persona,80);
  mem.pendingNotes=arr(mem.pendingNotes).slice(-12).map(function(x){return str(x,120)});
  st.memory={v:1,ledger:mem.ledger,segmentSummaries:mem.segmentSummaries,
   pastWorlds:mem.pastWorlds,persona:mem.persona,pendingNotes:mem.pendingNotes,
   seededSummary:!!mem.seededSummary};
  if(st.chapter.worldId){Object.keys(st.charStates).forEach(function(k){
   if(k.indexOf('|')>=0)return;
   var pk=st.chapter.worldId+'|'+k;
   if(!st.charStates[pk])st.charStates[pk]=st.charStates[k];
   delete st.charStates[k]})}
  var wp2={};Object.keys(obj(st.worldProgress)).slice(0,120).forEach(function(k){
   if(k==='__proto__'||k==='constructor'||k==='prototype')return;
   var v=obj(st.worldProgress[k]),fr={},ct={};
   Object.keys(obj(v.factionRep)).slice(0,8).forEach(function(x){if(x!=='__proto__'&&x!=='constructor'&&x!=='prototype')fr[str(x,40)]=num(v.factionRep[x],0,-100,100)});
   Object.keys(obj(v.choiceTags)).slice(0,24).forEach(function(x){if(x!=='__proto__'&&x!=='constructor'&&x!=='prototype')ct[str(x,10)]=num(v.choiceTags[x],0,0,999)});
   wp2[str(k,80)]={factionRep:fr,playMetric:num(v.playMetric,0,0,100),playType:str(v.playType,10),
    playLabel:str(v.playLabel,20),choiceTags:ct,tabooBroken:num(v.tabooBroken,0,0,999),
    eventsSeen:arr(v.eventsSeen).map(function(x){return str(x,40)})
     .filter(function(x,i,a){return x&&a.indexOf(x)===i}).slice(0,24),endingId:str(v.endingId,40),
    lastExit:['info_reveal','relationship_change','resource_change','crisis_escalate','location_change','mainline_advance'].indexOf(v.lastExit)>=0?v.lastExit:''}});
  st.worldProgress=wp2;
  st.endingCollection=cleanEndings(st.endingCollection);
  // 頂層白名單：匯入檔未知大欄位唔入本地存檔/雲端同步（同步有大小上限）
  return{worldId:st.worldId,money:st.money,hp:st.hp,maxhp:st.maxhp,mp:st.mp,
   maxmp:st.maxmp,injury:st.injury,stats:st.stats,virtues:st.virtues,skills:st.skills,
   items:st.items,companions:st.companions,relations:st.relations,quests:st.quests,
   reputation:st.reputation,options:st.options,train:st.train,knownChars:st.knownChars,
   charStates:st.charStates,worldProgress:st.worldProgress,
   endingCollection:st.endingCollection,completedWorlds:st.completedWorlds,
   chapter:st.chapter,chapterSummaries:st.chapterSummaries,location:st.location,
   time:st.time,arena:null,memory:st.memory,loopWarn:st.loopWarn}}
 db._rev=num(db._rev,0,0,4102444800000);
 db.profile=obj(db.profile);
 db.profile.name=str(db.profile.name,20);
 db.profile.gender=['男','女','不透露'].indexOf(db.profile.gender)>=0?db.profile.gender:'';
 db.profile.prologue_done_at=num(db.profile.prologue_done_at,0,0,4102444800000);
 db.profile.completed_worlds=arr(db.profile.completed_worlds).slice(0,120)
  .map(function(id){return str(id,20)}).filter(function(id){return /^[sw][0-9]{2}$/.test(id)});
 db.profile.custom_unlocked=!!db.profile.custom_unlocked;
 db.profile.endings=cleanEndings(db.profile.endings);
 db.profile.last_world_id=str(db.profile.last_world_id,20);
 db.saves=arr(db.saves).slice(0,200);
 db.saves.forEach(function(sv){
  if(!safe(sv.id))sv.id=fresh('local');
  if(sv.custom_world_id&&!safe(sv.custom_world_id))sv.custom_world_id=fresh('cw');
  sv.note=str(sv.note,30);sv.char_name=str(sv.char_name,20)||'旅人';
  sv.gender=['男','女','不透露'].indexOf(sv.gender)>=0?sv.gender:'不透露';
  sv.world_name=str(sv.world_name,40);
  if(sv.world_id!=null)sv.world_id=str(sv.world_id,20)||null;
  sv.turn_count=num(sv.turn_count,0,0,100000);
  sv.realm=num(sv.realm,1,1,9);sv.realm_name=str(sv.realm_name,10);
  sv.summary=str(sv.summary,1600);
  sv.created_at=num(sv.created_at,Date.now(),0,4102444800000);
  sv.updated_at=num(sv.updated_at,sv.created_at,0,4102444800000);
  sv.state=cleanState(sv.state);
  var turnByN={};
  arr(sv.turns).slice(-2000).forEach(function(t){t=obj(t);
   var tn=num(t.n,0,0,100000);
   if(tn>sv.turn_count)return;
   var chk=obj(t.check);
   // 長存檔瘦身：較舊回合唔再保存完整 state 快照，只留紀事 meta（世界/章/首句）；
   // 最近 12 回合先留快照俾回滾/重生成，書籤另有完整狀態。
   var rawMeta=obj(t.meta),rawSt=obj(t.state),rawCh=obj(rawSt.chapter);
   var first=String(t.narrative||'').split(/(?<=[。！？\\n])/)[0]||'';
   turnByN[tn]={n:tn,action:str(t.action,500),narrative:str(t.narrative,8000),
    check:{stat:str(chk.stat,30),skill:str(chk.skill,30),difficulty:str(chk.difficulty,30),
     result:str(chk.result,30),reason:str(chk.reason,200)},
    consequences:arr(t.consequences).slice(0,10).map(function(c){return str(c,160)}),
    meta:{wid:str(rawMeta.wid||rawCh.worldId||rawSt.worldId||sv.world_id||sv.custom_world_id||'',64),
     chapter:num(rawMeta.chapter||rawCh.idx,1,1,12),
     snippet:str(rawMeta.snippet||first.replace(/\\s+/g,' '),40)},
    _rawState:t.state||null}});
  var sortedTurns=Object.keys(turnByN).map(function(k){return turnByN[k]})
   .sort(function(a,b){return a.n-b.n});
  sortedTurns.forEach(function(t,i){
   if(i>=sortedTurns.length-12)t.state=t._rawState?cleanState(t._rawState):sv.state;
   delete t._rawState});
  sv.turns=sortedTurns;
  if(!sv.state.options.length){for(var oi=sortedTurns.length-1;oi>=0;oi--){
   var oSt=sortedTurns[oi].state;
   if(oSt&&Array.isArray(oSt.options)&&oSt.options.length){sv.state.options=oSt.options.slice(0,5);break}}}
  sv.bookmarks=arr(sv.bookmarks).slice(-50).map(function(bm){bm=obj(bm);return{
   id:safe(bm.id)?bm.id:fresh('bm'),label:str(bm.label,30),
   turn_n:num(bm.turn_n,0,0,sv.turn_count),state:cleanState(bm.state),
   summary:str(bm.summary,1600),created_at:num(bm.created_at,Date.now(),0,4102444800000)}});
  if(sv.custom_world){var cw=obj(sv.custom_world);
   sv.custom_world={format:'ddt-dreamworld',version:1,name:str(cw.name,40),
    genre:str(cw.genre||'其他',20),brief:str(cw.brief,500),seed:str(cw.seed,32),
    author:str(cw.author,30)}}
 });
 var cleanTombs=function(list){var byId=Object.create(null);
  arr(list).slice(-400).forEach(function(t){t=obj(t);
   if(safe(t.id))byId[t.id]=Math.max(byId[t.id]||0,num(t.at,0,0,4102444800000))});
  return Object.keys(byId).map(function(id){return{id:id,at:byId[id]}}).slice(-200)};
 db.deleted_saves=cleanTombs(db.deleted_saves);
 db.deleted_customs=cleanTombs(db.deleted_customs);
 db.customs=arr(db.customs).slice(0,200).map(function(c){c=obj(c);return{
  id:safe(c.id)?c.id:fresh('cw'),name:str(c.name,40),genre:str(c.genre||'其他',20),
  brief:str(c.brief,500),intro:str(c.intro,200),seed:str(c.seed,32),author:str(c.author,30),
  created_at:num(c.created_at,Date.now(),0,4102444800000),
  updated_at:num(c.updated_at,Date.now(),0,4102444800000)}});
 return db}
function mergeLocalDb(local,cloud){
 // OAuth 登入時合併雲端與本地：逐槽取較新，唔好成份覆寫冇咗未同步進度。
 // 回傳 {db,dirty}，dirty=本地有較新資料要回寫雲端。
 if(!cloud||typeof cloud!=='object')return{db:local,dirty:false};
 if(!local||typeof local!=='object')return{db:cloud,dirty:false};
 var dirty=false;
 function mergeTombs(a,b){
  var byId=Object.create(null);
  (Array.isArray(b)?b:[]).concat(Array.isArray(a)?a:[]).forEach(function(t){
   if(t&&t.id){var at=t.at||0;
    if(!(t.id in byId)||at>byId[t.id])byId[t.id]=at}});
  return Object.keys(byId).map(function(id){return{id:id,at:byId[id]}})}
 var delSaves=mergeTombs(local.deleted_saves,cloud.deleted_saves);
 var delCustoms=mergeTombs(local.deleted_customs,cloud.deleted_customs);
 function dropTombed(list,tombs){
  var map=Object.create(null);
  tombs.forEach(function(t){map[t.id]=t.at});
  return list.filter(function(x){
   if(x&&x.id in map&&(x.updated_at||0)<=map[x.id]){dirty=true;return false}
   return true})}
 function mergeById(a,b){
  var byId=Object.create(null),out=[];
  (Array.isArray(b)?b:[]).forEach(function(x){if(x&&x.id)byId[x.id]=x});
  (Array.isArray(a)?a:[]).forEach(function(x){
   if(!x||!x.id)return;
   var c=byId[x.id];
   if(!c||(x.updated_at||0)>=(c.updated_at||0)){byId[x.id]=x;if(c&&(x.updated_at||0)>(c.updated_at||0))dirty=true;if(!c)dirty=true}
  });
  Object.keys(byId).forEach(function(k){out.push(byId[k])});
  return out}
 var saves=dropTombed(mergeById(local.saves,cloud.saves),delSaves);
 var customs=dropTombed(mergeById(local.customs,cloud.customs),delCustoms);
 if(delSaves.length!==(cloud.deleted_saves||[]).length
    ||delCustoms.length!==(cloud.deleted_customs||[]).length)dirty=true;
 var lp=local.profile||{},cp=cloud.profile||{};
 var base=(cp.prologue_done_at||0)>=(lp.prologue_done_at||0)?cp:lp;
 var completed=(cp.completed_worlds||[]).slice();
 (lp.completed_worlds||[]).forEach(function(id){
  if(completed.indexOf(id)<0){completed.push(id);dirty=true}});
 var endings={};[cp.endings||{},lp.endings||{}].forEach(function(src){
  Object.keys(src).forEach(function(k){var cur=endings[k]||(endings[k]=[]);
   (src[k]||[]).forEach(function(e){if(e&&e.id&&!cur.some(function(x){return x.id===e.id})){cur.push(e);dirty=true}})} )});
 var profile=Object.assign({},base,{completed_worlds:completed,endings:endings,
  custom_unlocked:!!(lp.custom_unlocked||cp.custom_unlocked),
  last_world_id:base.last_world_id||lp.last_world_id||cp.last_world_id||''});
 return{db:{_rev:Math.max(local._rev||0,cloud._rev||0),profile:profile,saves:saves,customs:customs,deleted_saves:delSaves,deleted_customs:delCustoms},dirty:dirty}}
function byokDb(){if(BYOKDB)return Promise.resolve(BYOKDB);
 return localGet('byok:db').then(function(db){
  if(!db||typeof db!=='object')db={};
  db.profile=Object.assign(byokDefaultProfile(),db.profile||{});
  db.saves=Array.isArray(db.saves)?db.saves:[];
  db.customs=Array.isArray(db.customs)?db.customs:[];
  db.deleted_saves=Array.isArray(db.deleted_saves)?db.deleted_saves:[];
  db.deleted_customs=Array.isArray(db.deleted_customs)?db.deleted_customs:[];
  BYOKDB=sanitizeLocalIds(db);return BYOKDB})}
function turnMetaOf(t,fallbackWid){
 var st=t.state||{},ch=st.chapter||{};
 var first=String(t.narrative||'').split(/(?<=[。！？\\n])/)[0]||'';
 return {wid:(t.meta&&t.meta.wid)||ch.worldId||st.worldId||fallbackWid||'',
  chapter:(t.meta&&t.meta.chapter)||ch.idx||1,
  snippet:(t.meta&&t.meta.snippet)||first.replace(/\\s+/g,' ').slice(0,40)}}
function pruneTurnSnapshots(sv,keep){
 if(!sv||!Array.isArray(sv.turns))return sv;
 sv.turns.forEach(function(t,i){
  if(!t.meta)t.meta=turnMetaOf(t,sv.world_id||sv.custom_world_id);
  if(i<sv.turns.length-keep&&t.state)delete t.state});
 return sv}
function mergeTurnProfile(db,rp){
 if(!rp)return;
 var completed=(db.profile.completed_worlds||[]).slice();
 (rp.completed_worlds||[]).forEach(function(id){if(completed.indexOf(id)<0)completed.push(id)});
 var endings={};[db.profile.endings||{},rp.endings||{}].forEach(function(src){
  Object.keys(src).forEach(function(k){var cur=endings[k]||(endings[k]=[]);
   (src[k]||[]).forEach(function(e){if(e&&e.id&&!cur.some(function(x){return x.id===e.id}))cur.push(e)})})});
 db.profile=Object.assign({},db.profile,rp,{completed_worlds:completed,endings:endings,
  custom_unlocked:!!(db.profile.custom_unlocked||rp.custom_unlocked)})}
var persistChain=Promise.resolve(),persistQueued=null;
function byokPersist(){if(!BYOKDB)return Promise.resolve(false);
 BYOKDB._rev=Math.max(Date.now(),(BYOKDB._rev||0)+1);
 // 串行化+合併寫入：排隊未開始嘅舊 snapshot 俾最新取代，唔好逐個 snapshot 上傳雲端；
 // 所有等待者喺最新一份寫完先 resolve，舊 snapshot 永遠唔會後到覆寫。
 var snap=JSON.stringify(BYOKDB);
 if(persistQueued){persistQueued.snap=snap;
  return new Promise(function(res){persistQueued.waiters.push(res)})}
 var job={snap:snap,waiters:[]};persistQueued=job;
 var run=function(){
  if(persistQueued===job)persistQueued=null;
  var local=localSet('byok:db',JSON.parse(job.snap));
  var done;
  if(S.mode==='oauth'){
   var cloudDb=JSON.parse(job.snap);
   (cloudDb.saves||[]).forEach(function(sv){pruneTurnSnapshots(sv,3)});
   done=fetchTimeout('/api/oauth/save',{method:'POST',cache:'no-store',
    headers:oauthHeaders({'content-type':'application/json'}),body:JSON.stringify({db:cloudDb})},60000)
    .then(function(r){return r.json().then(function(j){
     if(!r.ok||(j&&j.error))throw new Error((j&&j.error)||('HTTP '+r.status));
     oauthStore(j);S.syncErr=false})})
    .catch(function(e){
     // 雲端同步失敗唔可以靜默：本地副本保留，但要話俾玩家知換裝置會唔見新進度
     S.syncErr=true;
     if(!S.syncErrShown){S.syncErrShown=true;
      alert(conv('存檔未能同步到你的 Cloudflare 帳戶，本地副本仍然保留。請檢查網絡，稍後再玩一回合會自動重試同步；同步成功前請勿清除瀏覽器資料。'))}})
    .then(function(){return local});
  }else done=local;
  return done.then(function(v){job.waiters.forEach(function(w){w(v)});return v},
   function(e){job.waiters.forEach(function(w){w(false)});throw e})};
 persistChain=persistChain.then(run,run);
 return persistChain}
function byokUnlocks(db){var done=db.profile.completed_worlds||[];
 db.profile.advanced_unlocked=done.some(function(id){var w=S.worlds.filter(function(x){return x.id===id})[0];return w&&w.starter});
 if(done.some(function(id){var w=S.worlds.filter(function(x){return x.id===id})[0];return w&&!w.starter}))
  db.profile.custom_unlocked=true;
 return db.profile}
function byokPublic(s){return {id:s.id,note:s.note||'',char_name:s.char_name,gender:s.gender,
 world_name:s.world_name,world_id:s.state?s.state.worldId:s.world_id,custom_world_id:s.custom_world_id,
 turn_count:s.turn_count,realm:s.realm||1,realm_name:s.realm_name||'入夢',state:s.state,
 npc_names:s.npc_names||[],
 updated_at:s.updated_at,created_at:s.created_at}}
function byokMeta(s){var m=byokPublic(s);delete m.state;return m}
function byokFind(db,id){return db.saves.filter(function(s){return s.id===id})[0]||null}
function byokErr(m){return Promise.reject(new Error(m))}
function byokSavePayload(s){return {id:s.id,note:s.note||'',char_name:s.char_name,gender:s.gender,
 world_id:s.world_id,custom_world_id:s.custom_world_id,custom_world:s.custom_world||null,
 turn_count:s.turn_count,summary:s.summary||'',state:s.state,
 created_at:s.created_at,updated_at:s.updated_at}}
function byokApplyServerSave(db,local,serverSave,turn){
 var merged=Object.assign({},local||{},serverSave);
 merged.turns=local&&local.turns?local.turns:[];
 merged.bookmarks=local&&local.bookmarks?local.bookmarks:[];
 if(turn){merged.turns=merged.turns.filter(function(t){return t.n!==turn.n});
  turn.meta=turnMetaOf(turn,merged.world_id||merged.custom_world_id);
  merged.turns.push(turn);
  merged.turns.sort(function(a,c){return a.n-c.n});
  pruneTurnSnapshots(merged,12)}
 merged.updated_at=Date.now();
 var i=db.saves.findIndex(function(s){return s.id===merged.id});
 if(i>=0)db.saves[i]=merged;else db.saves.push(merged);
 return merged}
function byokRecent(s){return s.turns.slice(-3).map(function(t){
 return {action:t.action||'',narrative:t.narrative||''}})}
function byokTurn(db,s,action,idemKey){
 if(S.mode==='oauth')
  return rawApi('/api/oauth/turn',{save:byokSavePayload(s),action:action,recent:byokRecent(s),idempotency_key:idemKey||'',
   story_length:storyLen,profile:db.profile}).then(function(r){
   mergeTurnProfile(db,r.profile);
   byokUnlocks(db);var mergedO=byokApplyServerSave(db,s,r.save,r.turn);
   return byokPersist().then(function(){
    return {ok:true,usage:r.usage||{oauth:true,neurons:0,cap:10000,estimated:true},idempotent_replay:!!r.idempotent_replay,turn_count:r.turn?r.turn.n:null,completed:r.completed||null,
     story_length:r.story_length,narrative_chars:r.narrative_chars,
     save:byokPublic(mergedO),turn:r.turn}})});
 var creds=byokCredsStored();
 if(!creds)return byokErr('未儲存 API Token，請登出後重新貼上。');
 return rawApi('/api/byok/turn',{account_id:creds.account_id,token:creds.token,
  save:byokSavePayload(s),action:action,recent:byokRecent(s),idempotency_key:idemKey||'',
  story_length:storyLen,profile:db.profile}).then(function(r){
  mergeTurnProfile(db,r.profile);
  byokUnlocks(db);
  var mergedB=byokApplyServerSave(db,s,r.save,r.turn);
  return byokPersist().then(function(){
   return {ok:true,usage:r.usage||{byok:true,neurons:0,cap:10000,estimated:true},idempotent_replay:!!r.idempotent_replay,turn_count:r.turn?r.turn.n:null,completed:r.completed||null,
    story_length:r.story_length,narrative_chars:r.narrative_chars,
    save:byokPublic(mergedB),turn:r.turn}})})}
function byokRestoreWorld(db,s){
 var st=s.state||{},wid=st.worldId;
 var w=wid?S.worlds.filter(function(x){return x.id===wid})[0]:null;
 if(w){s.world_id=w.id;s.custom_world_id=null;s.custom_world=null;s.world_name=w.name;return}
 var cid=st.chapter&&st.chapter.worldId;
 if(cid){var c=db.customs.filter(function(x){return x.id===cid})[0];
  s.world_id=null;s.custom_world_id=cid;
  if(c){s.world_name=c.name;s.custom_world={format:'ddt-dreamworld',version:1,name:c.name,
   genre:c.genre,brief:c.brief,seed:c.seed,author:c.author||''}}}}
function byokSummaryFromState(st){
 return (((st&&st.memory&&st.memory.pendingNotes)||[]).join(' ')).slice(-1600)}
function byokApiCore(p,m,b){m=m||'GET';b=b||{};
 return byokDb().then(function(db){
  var prof=byokUnlocks(db);
  if(p==='/api/boot')
   return fetchTimeout('/api/public/worlds',{},30000).then(function(r){return r.json()}).then(function(w){
    S.worlds=w.worlds;byokUnlocks(db);
    return {saves:db.saves.slice().sort(function(a,c){return c.updated_at-a.updated_at}).map(byokMeta),
     worlds:w.worlds,count:w.count,customs:db.customs,usage:{byok:true,neurons:0,cap:0},
     profile:prof,completed_worlds:prof.completed_worlds,
     advanced_unlocked:prof.advanced_unlocked,custom_unlocked:prof.custom_unlocked}});
  if(p==='/api/saves'&&m==='GET')
   return {saves:db.saves.slice().sort(function(a,c){return c.updated_at-a.updated_at}).map(byokMeta)};
  if(p==='/api/worlds')
   return fetchTimeout('/api/public/worlds',{},30000).then(function(r){return r.json()}).then(function(w){
    S.worlds=w.worlds;byokUnlocks(db);
    return {worlds:w.worlds,count:w.count,completed_worlds:prof.completed_worlds,
     advanced_unlocked:prof.advanced_unlocked,custom_unlocked:prof.custom_unlocked}});
  var mw=p.match(/^\\/api\\/worlds\\/([^/]+)$/);
  if(mw){var w=S.worlds.filter(function(x){return x.id===mw[1]})[0];
   if(!w)return byokErr('世界不存在。');
   return {world:w,completed:prof.completed_worlds.indexOf(w.id)>=0,endings:(prof.endings&&prof.endings[w.id])||[],endings_total:12,
    advanced_unlocked:prof.advanced_unlocked,custom_unlocked:prof.custom_unlocked}}
  if(p==='/api/usage')return {byok:true,neurons:0,cap:0};
  if(p==='/api/profile')return {profile:prof};
  if(p==='/api/profile/story-length'){prof.story_length=(b.length==='mini'||b.length==='long')?b.length:'short';
   return byokPersist().then(function(){return {ok:true,story_length:prof.story_length}})}
  if(p==='/api/profile/prologue'){
   if(!String(b.name||'').trim())return byokErr('夢中名字不可空白。');
   if(['男','女','不透露'].indexOf(b.gender)<0)return byokErr('請先選一個夢中形相。');
   prof.name=String(b.name).slice(0,20);prof.gender=b.gender;prof.prologue_done_at=Date.now();
   return byokPersist().then(function(){return {ok:true,profile:{name:prof.name,gender:prof.gender}}})}
  if(p==='/api/start/propose')
   return rawApi('/api/byok/propose',{exclude:[prof.last_world_id,b.exclude_world_id].filter(Boolean)});
  if(p==='/api/saves'&&m==='POST'){
   var custom=null;
   if(b.custom_world_id){custom=db.customs.filter(function(c){return c.id===b.custom_world_id})[0];
    if(!custom)return byokErr('自訂世界不存在。')}
   return rawApi('/api/byok/create',{world_id:b.world_id||null,
    custom_world:custom?{format:'ddt-dreamworld',version:1,name:custom.name,genre:custom.genre,
     brief:custom.brief,seed:custom.seed,author:custom.author||''}:null,
    custom_world_id:custom?custom.id:null,
    char_name:b.char_name||'',gender:b.gender||'',profile:prof}).then(function(r){
    var s=byokApplyServerSave(db,null,r.save,r.turn);
    if(r.save.world_id)prof.last_world_id=r.save.world_id;
    return byokPersist().then(function(){return {id:s.id,save:byokPublic(s)}})})}
  if(p==='/api/saves/import'){
   var pl=b.payload;
   if(!pl||pl.format!=='ddt-save'||pl.version!==1||!pl.save||!pl.save.state)
    return byokErr('存檔格式不正確：需要 .ddt-save 檔。');
   // 先驗證世界先好郁 profile/存檔：無效世界唔建立壞槽、唔順手派解鎖
   if(pl.save.custom_world){
    var cw0=pl.save.custom_world;
    if(!String(cw0.name||'').trim()||String(cw0.brief||'').trim().length<20)
     return byokErr('存檔的自訂世界資料不完整，無法匯入。');
   }else if(!S.worlds.some(function(x){return x.id===((pl.save.state&&pl.save.state.worldId)||pl.save.world_id)}))
    return byokErr('存檔的世界不存在，無法匯入。');
   (Array.isArray(pl.profile&&pl.profile.completed_worlds)?pl.profile.completed_worlds:[]).forEach(function(id){
    if(/^[sw][0-9]{2}$/.test(id)&&prof.completed_worlds.indexOf(id)<0)prof.completed_worlds.push(id)});
   if(pl.profile&&pl.profile.custom_unlocked)prof.custom_unlocked=true;
   prof.endings=prof.endings||{};
   [pl.profile&&pl.profile.endings,pl.save.state&&pl.save.state.endingCollection].forEach(function(src){
    if(!src||typeof src!=='object')return;
    Object.keys(src).slice(0,160).forEach(function(k){var cur=prof.endings[k]||(prof.endings[k]=[]);
     (Array.isArray(src[k])?src[k]:[]).slice(0,12).forEach(function(e){
      if(e&&/^ending-[a-z0-9-]{1,32}$/.test(e.id||'')&&e.name&&!cur.some(function(x){return x.id===e.id}))
       cur.push({id:e.id,name:String(e.name).slice(0,60),category:String(e.category||'結局').slice(0,10)})})})});
   var cw=null,cwId=null;
   if(pl.save.custom_world){cw=pl.save.custom_world;
    var exCw=db.customs.filter(function(c){return c.seed===cw.seed})[0];
    if(exCw)cwId=exCw.id;
    else{cwId='cw-'+(cw.seed||Date.now());
     db.customs.push({id:cwId,name:cw.name,genre:cw.genre||'其他',
      brief:cw.brief||'',intro:(cw.brief||'').slice(0,200),seed:cw.seed||'',author:cw.author||'',
      created_at:Date.now(),updated_at:Date.now()})}}
   var turns=(Array.isArray(pl.recent_turns)?pl.recent_turns:[]).slice(-30).map(function(t){t=t&&typeof t==='object'?t:{};return {n:t.n||0,action:t.action||'',
    narrative:t.narrative||'',check:t.check||{},consequences:t.consequences||[],
    state:t.state||pl.save.state}});
   if(!turns.length)turns=[{n:pl.save.turn_count||0,action:'',narrative:'（由匯入存檔繼續）',
    check:{},consequences:[],state:pl.save.state}];
   var wid=cw?null:((pl.save.state&&pl.save.state.worldId)||pl.save.world_id);
   var wname=cw?cw.name:((S.worlds.filter(function(x){return x.id===wid})[0]||{}).name||'');
   if(pl.save.state&&typeof pl.save.state==='object'){pl.save.state.worldId=wid;
    if(pl.save.state.chapter)pl.save.state.chapter.worldId=cwId||wid}
   var target=b.overwrite_id?byokFind(db,b.overwrite_id):null;
   var rec={id:target?target.id:'local-'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),
    note:pl.save.note||'',char_name:pl.save.char_name||prof.name||'旅人',
    gender:pl.save.gender||'不透露',world_id:wid,
    custom_world_id:cwId,custom_world:cw,world_name:wname,
    summary:pl.save.summary||'',turn_count:pl.save.turn_count||0,state:pl.save.state,
    realm:Math.min(9,1+Math.floor((pl.save.turn_count||0)/15)),realm_name:'入夢',
    turns:turns,bookmarks:pl.bookmarks_omitted&&target?target.bookmarks
     :(Array.isArray(pl.bookmarks)?pl.bookmarks:[]).slice(0,5).map(function(mk,i){mk=mk&&typeof mk==='object'?mk:{};
     return {id:'bm-'+Date.now()+'-'+i,label:mk.label||'書籤',turn_n:mk.turn_n||0,
      state:mk.state||pl.save.state,summary:mk.summary||'',created_at:Date.now()}}),
    created_at:target?target.created_at:Date.now(),updated_at:Date.now()};
   if(target)db.saves[db.saves.indexOf(target)]=rec;else db.saves.push(rec);
   sanitizeLocalIds(db);
   byokUnlocks(db);
   return byokPersist().then(function(){return {ok:true,id:rec.id,save:byokPublic(rec)}})}
  if(p==='/api/custom-worlds'&&m==='GET')
   return {custom_unlocked:prof.custom_unlocked,worlds:db.customs};
  if(p==='/api/custom-worlds'&&m==='POST')
   return rawApi('/api/byok/custom',{name:b.name,genre:b.genre,brief:b.brief,profile:prof})
    .then(function(r){return byokAddCustom(db,r)});
  if(p==='/api/custom-worlds/import')
   return rawApi('/api/byok/custom',{payload:b.payload,code:b.code,profile:prof})
    .then(function(r){return byokAddCustom(db,r)});
  var mc=p.match(/^\\/api\\/custom-worlds\\/([^/]+)(\\/export)?$/);
  if(mc&&mc[2]){var c=db.customs.filter(function(x){return x.id===mc[1]})[0];
   if(!c)return byokErr('自訂世界不存在。');
   var payload={format:'ddt-dreamworld',version:1,spec_version:1,name:c.name,genre:c.genre,
    brief:c.brief,seed:c.seed,author:c.author||''};
   var bin=new TextEncoder().encode(JSON.stringify(payload));
   var code=btoa(String.fromCharCode.apply(null,Array.from(bin)))
    .replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'');
   return {ok:true,payload:payload,code:code}}
  if(mc&&m==='DELETE'){
   if(db.saves.some(function(x){return x.custom_world_id===mc[1]}))
    return byokErr('仍有存檔在這個自訂世界進行中，先重置或刪除那些存檔，才可刪除此界。');
   db.customs=db.customs.filter(function(x){return x.id!==mc[1]});
   db.deleted_customs=(db.deleted_customs||[]).concat([{id:mc[1],at:Date.now()}]).slice(-200);
   return byokPersist().then(function(){return {ok:true}})}
  var ms=p.match(/^\\/api\\/saves\\/([^/?]+)(\\/[^?]*)?(\\?.*)?$/);
  if(ms){
   var s=byokFind(db,decodeURIComponent(ms[1]));
   if(!s)return byokErr('存檔不存在。');
   var sub=ms[2]||'',qs=ms[3]||'';
   if(sub===''&&m==='GET'){
    var limit=parseInt((qs.match(/limit=(\\d+)/)||[])[1])||12;
    var beforeM=qs.match(/before=(\\d+)/);
    var pool=beforeM?s.turns.filter(function(t){return t.n<parseInt(beforeM[1])}):s.turns;
    var slice=pool.slice(-limit);
    return {save:byokPublic(s),turns:slice.map(byokTurnPublic),
     bookmarks:s.bookmarks.map(function(x){return {id:x.id,label:x.label,turn_n:x.turn_n,created_at:x.created_at}}),
     has_more:pool.length>slice.length,
     oldest_n:slice.length?slice[0].n:null}}
   if(sub==='/history')return {ok:true,total:s.turns.length,entries:s.turns.map(function(t){
     var meta=t.meta||turnMetaOf(t,s.world_id||s.custom_world_id);
     var wid=meta.wid||s.world_id||s.custom_world_id;
     var ww=S.worlds.filter(function(x){return x.id===wid})[0];
     return {n:t.n,action:String(t.action||'').slice(0,60),
      snippet:meta.snippet||'',world_id:wid||'',
      world_name:ww?ww.name:(wid===s.custom_world_id?s.world_name:'未知世界'),
      chapter:meta.chapter||1}})};
   var mh=sub.match(/^\\/history\\/(\\d+)$/);
   if(mh){var ht=s.turns.filter(function(t){return t.n===parseInt(mh[1])})[0];
    if(!ht)return byokErr('找不到這一回合。');
    return {ok:true,turn:{n:ht.n,action:ht.action,narrative:ht.narrative}}}
   if(sub===''&&m==='DELETE'){db.saves=db.saves.filter(function(x){return x.id!==s.id});
    db.deleted_saves=(db.deleted_saves||[]).concat([{id:s.id,at:Date.now()}]).slice(-200);
    return byokPersist().then(function(){return {ok:true}})}
   if(sub==='/note'){s.note=String(b.note||'').slice(0,30);s.updated_at=Date.now();
    return byokPersist().then(function(){return {ok:true}})}
   if(sub==='/restart'||sub==='/reset')
    return rawApi('/api/byok'+sub,{save:byokSavePayload(s),world_id:b.world_id||null,profile:prof})
     .then(function(r){var ns=byokApplyServerSave(db,s,r.save,null);
      ns.turns=[r.turn];ns.bookmarks=[];
      if(r.save.world_id)prof.last_world_id=r.save.world_id;
      return byokPersist().then(function(){return {ok:true,world:r.world,save:byokPublic(ns)}})});
   if(sub==='/skills/forget'){
    var before=s.state.skills.length;
    s.state.skills=s.state.skills.filter(function(k){return k.name!==b.name});
    if(s.state.skills.length===before)return byokErr('找不到這個技能。');
    if(s.state.train)delete s.state.train[b.name];
    s.updated_at=Date.now();
    return byokPersist().then(function(){return {ok:true,state:s.state}})}
   if(sub==='/items/drop'){
    var it=s.state.items.filter(function(i){return i.name===b.name})[0];
    if(!it)return byokErr('背包裡沒有這件物品。');
    var qty=b.qty==='all'?it.qty:Math.max(1,Math.min(it.qty,parseInt(b.qty)||1));
    it.qty-=qty;
    if(it.qty<=0)s.state.items=s.state.items.filter(function(i){return i!==it});
    s.updated_at=Date.now();
    return byokPersist().then(function(){return {ok:true,state:s.state}})}
   if(sub==='/memory'&&m==='GET')
    return {ok:true,memory:s.state.memory||{ledger:[]},
     chapter_summaries:s.state.chapterSummaries||[],
     capsule:s.char_name+'（'+s.gender+'）· '+s.world_name
      +'\\n技能：'+(s.state.skills.map(function(k){return k.name}).join('、')||'未學')
      +'\\n背包：'+(s.state.items.map(function(i){return i.name}).join('、')||'空')};
   if(sub==='/memory/add'){
    var text=String(b.text||'').trim().slice(0,60);
    if(!text)return byokErr('備忘不可空白（60字內）。');
    s.state.memory=s.state.memory||{v:1,ledger:[],segmentSummaries:[],pastWorlds:[],persona:'',pendingNotes:[]};
    if(s.state.memory.ledger.length>=120){
     var dropIdx=s.state.memory.ledger.findIndex(function(e){return !e.player});
     if(dropIdx<0)return byokErr('記憶帳本已滿（120 條玩家備忘），請先刪去舊備忘。');
     s.state.memory.ledger.splice(dropIdx,1)}
    s.state.memory.ledger.push({id:'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),text:text,tags:[],kind:'備忘',
     turn:s.turn_count,imp:5,player:true});
    s.updated_at=Date.now();
    return byokPersist().then(function(){return {ok:true,memory:s.state.memory}})}
   if(sub==='/memory/delete'){
    var bl=(s.state.memory&&s.state.memory.ledger||[]).length;
    if(s.state.memory)s.state.memory.ledger=s.state.memory.ledger.filter(function(e){return e.id!==b.id});
    if(!s.state.memory||s.state.memory.ledger.length===bl)return byokErr('找不到這一條記憶。');
    s.updated_at=Date.now();
    return byokPersist().then(function(){return {ok:true,memory:s.state.memory}})}
   if(sub==='/turn'){
    var action=String(b.action||'').trim().slice(0,500);
    if(!action)return byokErr('行動不可空白。');
    return byokTurn(db,s,action,b.idempotency_key)}
   if(sub==='/undo'){
    if(s.turn_count<1||s.turns.length<2)return byokErr('未有回合可以回滾。');
    var prev=s.turns[s.turns.length-2];
    if(!prev||!prev.state)return byokErr('較早回合狀態已精簡保存，只能回滾最近回合；想回到更早進度，請用書籤回溯。');
    var last=s.turns.pop();
    s.state=JSON.parse(JSON.stringify(prev.state));s.turn_count=Math.max(0,s.turn_count-1);
    s.summary=byokSummaryFromState(s.state);byokRestoreWorld(db,s);s.updated_at=Date.now();
    return byokPersist().then(function(){return {ok:true,action:last.action||''}})}
   if(sub==='/regenerate'){
    if(s.turn_count<1||s.turns.length<2)return byokErr('未有回合可以重新生成。');
    var lastT=s.turns[s.turns.length-1],prevT=s.turns[s.turns.length-2];
    if(!lastT.action)return byokErr('找不到上一回合。');
    if(!prevT||!prevT.state)return byokErr('較早回合狀態已精簡保存，無法重新生成這一回合；請用書籤回溯。');
    var keepTurns=s.turns.slice(0,-1);
    var restore={state:s.state,turn_count:s.turn_count,turns:s.turns,summary:s.summary,
     world_id:s.world_id,custom_world_id:s.custom_world_id,custom_world:s.custom_world,
     world_name:s.world_name};
    s.state=JSON.parse(JSON.stringify(prevT.state));s.turn_count=Math.max(0,s.turn_count-1);s.turns=keepTurns;
    s.summary=byokSummaryFromState(s.state);byokRestoreWorld(db,s);
    return byokTurn(db,s,lastT.action,b.idempotency_key).catch(function(e){
     s.state=restore.state;s.turn_count=restore.turn_count;s.turns=restore.turns;
     s.summary=restore.summary;s.world_id=restore.world_id;
     s.custom_world_id=restore.custom_world_id;s.custom_world=restore.custom_world;
     s.world_name=restore.world_name;throw e})}
   if(sub==='/travel')
    return rawApi('/api/byok/travel',{save:byokSavePayload(s),world_id:b.world_id,profile:prof})
     .then(function(r){byokApplyServerSave(db,s,r.save,r.turn);
      prof.last_world_id=b.world_id;
      return byokPersist().then(function(){return {ok:true}})});
   if(sub==='/travel-custom'){
    var tc=db.customs.filter(function(c){return c.id===b.custom_world_id})[0];
    if(!tc)return byokErr('自訂世界不存在。');
    return rawApi('/api/byok/travel-custom',{save:byokSavePayload(s),
     custom_world:{format:'ddt-dreamworld',version:1,name:tc.name,genre:tc.genre,
      brief:tc.brief,seed:tc.seed,author:tc.author||''},
     custom_world_id:tc.id,profile:prof})
     .then(function(r){byokApplyServerSave(db,s,r.save,r.turn);
      return byokPersist().then(function(){return {ok:true}})})}
   if(sub==='/bookmarks'&&m==='POST'){
    if((s.bookmarks||[]).length>=50)return byokErr('書籤已達 50 個上限，請先刪除舊書籤再存新的。');
    var bm={id:'bm-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),
     label:String(b.label||'書籤').slice(0,30),turn_n:s.turn_count,
     state:JSON.parse(JSON.stringify(s.state)),summary:s.summary||'',created_at:Date.now()};
    s.bookmarks.push(bm);
    return byokPersist().then(function(){return {ok:true,id:bm.id}})}
   var mb=sub.match(/^\\/bookmarks\\/([^/]+)(\\/rewind)?$/);
   if(mb){var mark=s.bookmarks.filter(function(x){return x.id===mb[1]})[0];
    if(!mark)return byokErr('書籤不存在。');
    if(mb[2]){s.turns=s.turns.filter(function(t){return t.n<=mark.turn_n});
     s.state=JSON.parse(JSON.stringify(mark.state));s.summary=mark.summary||'';
     byokRestoreWorld(db,s);
     s.turn_count=mark.turn_n;s.updated_at=Date.now()}
    else s.bookmarks=s.bookmarks.filter(function(x){return x.id!==mark.id});
    return byokPersist().then(function(){return {ok:true}})}
   if(sub==='/export-save'){
    return {ok:true,payload:{format:'ddt-save',version:1,exported_at:Date.now(),
     profile:{name:prof.name,gender:prof.gender,completed_worlds:prof.completed_worlds,
      advanced_unlocked:prof.advanced_unlocked,custom_unlocked:prof.custom_unlocked,endings:prof.endings||{}},
     save:{char_name:s.char_name,gender:s.gender,note:s.note||'',world_id:(s.state&&s.state.worldId)||s.world_id,
      custom_world:s.custom_world||null,turn_count:s.turn_count,summary:s.summary||'',
      state:s.state,memory:s.state.memory},
     recent_turns:s.turns.slice(-30).map(function(t,i,arr){var o={n:t.n,action:t.action||'',
       narrative:t.narrative||'',check:t.check||{},consequences:t.consequences||[]};
       if(i===arr.length-1)o.state=t.state||s.state;return o}),
     bookmarks:s.bookmarks.slice(0,5).map(function(x){return {label:x.label,turn_n:x.turn_n,
       state:x.state,summary:x.summary||''}})}}}
  }
  return byokErr('找不到這個入口。');
 })}
function reloadByokDbIfNewer(){
 return localGet('byok:db').then(function(db){
  if(db&&typeof db==='object'&&(db._rev||0)>((BYOKDB&&BYOKDB._rev)||0)){
   db.profile=Object.assign(byokDefaultProfile(),db.profile||{});
   db.saves=Array.isArray(db.saves)?db.saves:[];
   db.customs=Array.isArray(db.customs)?db.customs:[];
   db.deleted_saves=Array.isArray(db.deleted_saves)?db.deleted_saves:[];
   db.deleted_customs=Array.isArray(db.deleted_customs)?db.deleted_customs:[];
   BYOKDB=sanitizeLocalIds(db)}
  return BYOKDB}).catch(function(){return BYOKDB})}
function byokApi(p,m,b){m=m||'GET';
 // 跨分頁一致性：變異操作用 Web Locks 串行化，入鎖後重讀另一分頁已保存嘅最新 DB，
 // 唔好用舊快取 state 生成再整份覆寫（額度照扣但進度遺失）。
 if(m==='GET')return byokApiCore(p,m,b);
 var run=function(){return reloadByokDbIfNewer().then(function(){return byokApiCore(p,m,b)})};
 try{
  if(typeof navigator!=='undefined'&&navigator.locks&&navigator.locks.request)
   return navigator.locks.request('ddt-byok-db',run);
 }catch(e){}
 return run()}
function byokTurnPublic(t){return {n:t.n,action:t.action||'',narrative:t.narrative||'',
 check:t.check||{},consequences:t.consequences||[],
 options:(t.state&&Array.isArray(t.state.options))?t.state.options.slice(0,5):[]}}
function byokAddCustom(db,r){
 var ex=db.customs.filter(function(c){return c.seed===r.seed})[0];
 if(ex)return {ok:true,id:ex.id,existed:true,name:ex.name};
 db.customs.push({id:r.id,name:r.name,genre:r.genre,brief:r.brief,
  intro:String(r.brief||'').slice(0,200),seed:r.seed,author:r.author||'',
  created_at:Date.now(),updated_at:Date.now()});
 return byokPersist().then(function(){return {ok:true,id:r.id,name:r.name,generated:r.generated}})}
/* ---------- 本地存檔（IndexedDB 優先，localStorage fallback） ---------- */
var idbPromise=null;
function idb(){if(idbPromise)return idbPromise;
 idbPromise=new Promise(function(res,rej){
  if(!window.indexedDB)return rej(new Error('no idb'));
  var rq=indexedDB.open('ddt-local',1);
  rq.onupgradeneeded=function(){rq.result.createObjectStore('kv')};
  rq.onsuccess=function(){var db=rq.result;
   db.onclose=function(){idbPromise=null};db.onversionchange=function(){idbPromise=null;db.close()};
   res(db)};
  rq.onerror=function(){idbPromise=null;rej(rq.error)}});
 return idbPromise}
var localSetChain=Promise.resolve();
function localSet(key,val){
 var run=function(){return Promise.race([idb(),new Promise(function(res,rej){setTimeout(function(){rej(new Error('idb timeout'))},2500)})]).then(function(db){return new Promise(function(res,rej){
  var tx=db.transaction('kv','readwrite');tx.objectStore('kv').put(val,key);
  tx.oncomplete=function(){res(true)};tx.onerror=function(){rej(tx.error)}})})
  .catch(function(){try{localStorage.setItem('ddt:'+key,JSON.stringify(val));return true}catch(e){return false}})};
 localSetChain=localSetChain.then(run,run);
 return localSetChain}
function localGet(key){return Promise.race([idb(),new Promise(function(res,rej){setTimeout(function(){rej(new Error('idb timeout'))},2500)})]).then(function(db){return new Promise(function(res,rej){
 var rq=db.transaction('kv').objectStore('kv').get(key);
 rq.onsuccess=function(){res(rq.result||null)};rq.onerror=function(){rej(rq.error)}})})
 .catch(function(){try{var v=localStorage.getItem('ddt:'+key);return v?JSON.parse(v):null}catch(e){return null}})}
function localPayload(){
 if(!S.save)return null;
 var recent=S.turns.slice(-30).map(function(t,i,arr){var o={n:t.n,action:t.action||'',narrative:t.narrative||'',
  check:t.check||{},consequences:t.consequences||[]};
  if(i===arr.length-1)o.state=S.save.state;return o});
 var custom=null;
 if(S.save.custom_world_id){var c=S.customs.filter(function(x){return x.id===S.save.custom_world_id})[0];
  if(c)custom={format:'ddt-dreamworld',version:1,spec_version:1,name:c.name,genre:c.genre,
   brief:c.brief||'',seed:c.seed||'',author:c.author||''}}
 return {format:'ddt-save',version:1,exported_at:Date.now(),
  profile:{name:(S.profile||{}).name||'',gender:(S.profile||{}).gender||'',
   completed_worlds:(S.profile||{}).completed_worlds||[],
   advanced_unlocked:unlocked(),custom_unlocked:customUnlocked(),endings:(S.profile||{}).endings||{}},
  save:{char_name:S.save.char_name,gender:S.save.gender,note:S.save.note||'',
   world_id:(S.save.state&&S.save.state.worldId)||S.save.world_id,custom_world:custom,
   turn_count:S.save.turn_count,
   summary:byokSummaryFromState(S.save.state),state:S.save.state},
  recent_turns:recent,bookmarks:[],bookmarks_omitted:true};
}
function saveLocalSnapshot(){
 if(S.mode==='byok'||S.mode==='oauth')return Promise.resolve(false);
 var payload=localPayload();if(!payload)return Promise.resolve(false);
 var rec={saved_at:Date.now(),save_id:S.save.id,turn_count:S.save.turn_count,payload:payload};
 S.localMeta={saved_at:rec.saved_at,turn_count:rec.turn_count};
 return localSet('save:'+S.save.id,rec);
}
function resolveConflict(useLocal){
 var local=S.localConflict;S.localConflict=null;
 if(!useLocal||!local){saveLocalSnapshot();render();return}
 api('/api/saves/import','POST',{payload:local.payload,overwrite_id:S.save.id})
 .then(function(r){return openSave(r.id,{reveal:true})})
 .catch(function(e){alert(conv(e.message));render()});
}
function gzipBlob(text){
 if(!window.CompressionStream)return Promise.resolve(new Blob([text],{type:'application/json'}));
 var stream=new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'));
 return new Response(stream).blob();
}
function gunzipText(buf){
 var bytes=new Uint8Array(buf);
 var CAP=3000000;
 if(bytes[0]!==0x1f||bytes[1]!==0x8b){
  if(buf.byteLength>CAP)return Promise.reject(new Error('存檔檔案太大。'));
  return Promise.resolve(new TextDecoder().decode(buf))}
 if(!window.DecompressionStream)return Promise.reject(new Error('此瀏覽器無法開啟這個存檔檔，請改用較新的瀏覽器。'));
 var stream=new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
 if(!stream.getReader)return new Response(stream).text().then(function(t){
  if(t.length>CAP)throw new Error('存檔檔案太大。');return t});
 var reader=stream.getReader(),chunks=[],total=0;
 function pump(){return reader.read().then(function(r){
  if(r.done){var out=new Uint8Array(total),off=0;
   chunks.forEach(function(c){out.set(c,off);off+=c.length});
   return new TextDecoder().decode(out)}
  total+=r.value.length;
  if(total>CAP){try{reader.cancel()}catch(e){}throw new Error('存檔檔案太大。')}
  chunks.push(r.value);return pump()})}
 return pump();
}
function exportSaveFile(){
 if(!S.save){alert(conv('先進入一個存檔。'));return}
 api('/api/saves/'+S.save.id+'/export-save').then(function(r){
  var text=JSON.stringify(r.payload);
  return gzipBlob(text).then(function(blob){
   downloadFile(r.payload.save.char_name+'-第'+r.payload.save.turn_count+'回合.ddt-save',blob,'application/gzip');
   alert(conv('已匯出存檔：角色紀錄、當前進度、最近 30 回合與書籤都在裡面。'));
  });
 }).catch(function(e){alert(conv(e.message))});
}
function importSaveFile(){
 var fileEl=el('impSaveFile'),code=el('impSaveCode').value.trim(),
     overwrite=el('impSaveOverwrite')&&el('impSaveOverwrite').checked&&S.save;
 var getText;
 if(fileEl.files&&fileEl.files[0]){
  var f=fileEl.files[0];
  if(f.size>2*1024*1024){alert(conv('存檔檔案太大。'));return}
  getText=f.arrayBuffer().then(gunzipText);
 }else if(code){
  if(code.length>4000000){alert(conv('存檔碼太大。'));return}
  getText=Promise.resolve().then(function(){
   var b64=code.replace(/-/g,'+').replace(/_/g,'/');
   var bin=atob(b64.padEnd(Math.ceil(b64.length/4)*4,'='));
   var bytes=Uint8Array.from(bin,function(ch){return ch.charCodeAt(0)});
   return gunzipText(bytes.buffer);
  });
 }else{alert(conv('請選一個 .ddt-save 檔，或者貼上存檔碼。'));return}
 getText.then(function(text){
  var payload=JSON.parse(text);
  return api('/api/saves/import','POST',{payload:payload,
   overwrite_id:overwrite?S.save.id:undefined});
 }).then(function(r){
  S.panel=null;S.drawer=false;
  alert(conv('存檔已匯入'+(overwrite?'並覆蓋當前存檔':'為新存檔')+'。'));
  refreshLists().then(function(){openSave(r.id,{reveal:true})});
 }).catch(function(e){alert(conv('匯入失敗：'+e.message))});
}
function viewSaveMgr(){
 var h='<div class="card"><b>'+(S.mode==='byok'?'存檔只存這部裝置':S.mode==='oauth'?'存檔存入你的 Cloudflare':'本地自動存檔')+'</b><div class="mut">'
 +(S.mode==='byok'?'自定 API 模式下，所有存檔只存這部裝置的瀏覽器，不會上傳。換裝置或清除瀏覽器資料前，請先匯出存檔。':S.mode==='oauth'?'存檔會同步到你自己 Cloudflare 帳戶的專用資料庫，這部裝置亦保留副本。':'每次行動完成後，這部裝置都會自動留下一份本地存檔。')
 +(S.localMeta?'<br>上次本地存檔：'+new Date(S.localMeta.saved_at).toLocaleString('zh-HK')+'（第 '+S.localMeta.turn_count+' 回合）':'<br>尚無本地存檔紀錄，進入存檔玩一回合便會自動留下。')
 +'</div></div>';
 if(S.save)h+='<div class="card"><b>匯出當前存檔</b><div class="mut">匯出檔案包含角色紀錄、技能背包、同伴恩怨、當前進度、最近 30 回合與書籤。</div>'
  +'<button class="btn-gold u32" data-act="exportSaveFile">匯出存檔（.ddt-save）</button></div>';
 h+='<div class="card"><b>匯入存檔</b><div class="mut">上傳 .ddt-save 檔，或者貼上存檔碼。預設匯入為新存檔，不覆蓋現有存檔。</div>'
 +'<label for="impSaveFile">存檔檔案</label><input type="file" id="impSaveFile" accept=".ddt-save,.json,.gz">'
 +'<label for="impSaveCode">或者貼上存檔碼</label><textarea id="impSaveCode" rows="3" placeholder="貼上存檔碼…"></textarea>'
 +(S.save?'<label class="u37"><input type="checkbox" id="impSaveOverwrite" class="u24">覆蓋當前存檔（不勾選則另開新存檔）</label>':'')
 +'<button class="u32" data-act="importSaveFile">匯入存檔</button></div>';
 return h;
}
applyPrefs();render();
(function(){
 var m=(typeof location!=='undefined'?(location.hash||''):'').match(/oauth=([^&]+)/);
 var blob='';
 if(m){
  // 只接受本分頁啱啱發起登入嘅 fragment：唔好俾人用連結將你固定入佢嘅帳戶
  if(oauthPendingTake()){
   try{blob=decodeURIComponent(m[1])}catch(e){blob=''}
   oauthMemBlob=blob;
   try{localStorage.setItem('hm_oauth',blob)}catch(e){}
  }else m=null;
  history.replaceState(null,'',location.pathname+(location.search||''));
 }
 var storedLen=0;try{storedLen=(localStorage.getItem('hm_oauth')||'').length}catch(e){}
 oauthDiagSet({frag:m?1:0,blobLen:blob.length,storedLen:storedLen,meStatus:'',meCode:'',saveStatus:'',boot:''});
 if(m||oauthBlob())showEntering('正在確認授權…');
 // 無 blob 又已確認過無舊版 cookie：唔使每 load 打一次 me（PIN/訪客直接 boot）
 var oauthChecked=false;try{oauthChecked=localStorage.getItem('hm_oauth_checked')==='1'}catch(e){}
 if(!m&&!oauthBlob()&&oauthChecked){boot();return}
 fetchTimeout('/api/oauth/me',{cache:'no-store',headers:oauthHeaders()},30000).then(function(r){
  return r.json().catch(function(){return {}}).then(function(j){
   oauthDiagSet({meStatus:r.status,meCode:j.code||''});
   if(!r.ok)throw new Error(j.code||('OAUTH-ME-'+r.status));
   return j})}).then(function(j){
  oauthStore(j);
  if(!j||j.mode!=='oauth')throw new Error('OAUTH-ME-MODE');
  S.mode='oauth';S.loginErr='';S.showDiag=false;var oauthUsage=j.usage||null;
  showEntering('正在讀取你的存檔…');
  return fetchTimeout('/api/oauth/save',{cache:'no-store',headers:oauthHeaders()},60000)
   .then(function(r){oauthDiagSet({saveStatus:r.status});return r.json()}).then(function(j){
    oauthStore(j);
    if(j&&j.db&&typeof j.db==='object')
     return localGet('byok:db').then(function(local){
      var merged=mergeLocalDb(local,j.db);
      S.oauthMergeDirty=merged.dirty;
      return localSet('byok:db',merged.db)});
   }).catch(function(e){oauthDiagSet({saveStatus:'err'})})
   .then(function(){showEntering('正在推開夢門…');return bootByok()}).then(function(){if(oauthUsage){S.usage=oauthUsage;render()}})
   .then(function(){if(S.oauthMergeDirty){S.oauthMergeDirty=false;byokPersist()}})
   .then(function(){oauthDiagSet({boot:'ok'});hideEntering()})
   .catch(function(e){
    oauthDiagSet({boot:'err'});hideEntering();
    S.view='login';
    S.loginErr='Cloudflare 登入已完成，但遊戲載入失敗，請重新載入。';S.showDiag=true;
    render();
   });
 }).catch(function(e){
  oauthDiagSet({boot:'me-fail'});hideEntering();
  if(m||oauthBlob()){S.view='login';
   S.loginErr='Cloudflare 登入交接失敗（'+(e.message||'未知')+'），請重新登入。';S.showDiag=true;render()}
  else{
   if(e&&e.message==='OAUTH-NOCOOKIE')
    try{localStorage.setItem('hm_oauth_checked','1')}catch(e2){}
   boot();
  }
 });
})();
`;
export const HTML = `<!DOCTYPE html><html lang="zh-Hant" data-theme="night"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>電子幻夢館</title><meta name="description" content="電子幻夢館：九十五個世界的文字角色扮演遊戲。">
<meta name="theme-color" content="#12100e"><link rel="icon" href="/img/portal/logo-full">
<link rel="stylesheet" href="/assets/app.css"></head><body>
<div class="topbar" id="topbar"></div>
<div class="wrap" id="app"><h1>電子幻夢館</h1><div class="sub">九十五夢 · 自由潛入</div><div class="card">載入中…</div></div>
<div id="layers"></div>
<script src="/assets/app.js" defer></script></body></html>`;

export const TUTORIAL_CSS = `
*{box-sizing:border-box}body{margin:0;background:#12100e;color:#e9e2d4;
font-family:"Noto Serif TC","Songti TC","PMingLiU",serif;line-height:1.85;font-size:17px}
.wrap{max-width:760px;margin:0 auto;padding:28px 18px 70px}
h1{font-size:27px;letter-spacing:.18em;color:#d8b878;text-align:center;margin:10px 0 4px}
.sub{text-align:center;color:#a79c8a;font-size:13px;letter-spacing:.25em;margin-bottom:20px}
.card{background:#221e1a;border:1px solid #3a332a;border-radius:12px;padding:18px;margin:14px 0}
.step{display:flex;gap:14px}.num{flex:0 0 38px;height:38px;border-radius:50%;background:#c9a45c;
color:#1a1409;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:18px}
h2{font-size:19px;color:#d8b878;margin:2px 0 6px;letter-spacing:.06em}
p{margin:6px 0}.mut{color:#a79c8a;font-size:14px}
a{color:#7fd4c9}code{background:#171410;border:1px solid #3a332a;border-radius:6px;padding:1px 7px;font-size:15px}
.fig{margin:12px 0 4px}.fig svg{width:100%;height:auto;display:block;border:1px solid #3a332a;border-radius:10px;background:#171410}
.cap{text-align:center;color:#a79c8a;font-size:13px;margin-top:4px}
.btn{display:block;text-align:center;background:#c9a45c;color:#1a1409;font-weight:700;
border-radius:10px;padding:14px;letter-spacing:.2em;text-decoration:none;margin:18px 0}
.warn{border-color:#c9a45c}
ul{margin:6px 0;padding-left:22px}
`;
export const TUTORIAL_HTML = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>如何取得 Cloudflare API Key · 電子幻夢館</title><meta name="theme-color" content="#12100e">
<link rel="icon" href="/img/portal/logo-full"><link rel="stylesheet" href="/assets/tutorial.css"></head><body><div class="wrap">
<h1>如何取得 API Key</h1><div class="sub">用你自己的 CLOUDFLARE 額度入館</div>
<div class="card"><p>《電子幻夢館》可以改用你自己 Cloudflare 帳戶的免費額度生成故事：每日 10,000 Neurons，免費計劃不會自動收費，額度用完當日暫停、翌日早上八時（香港時間）重置。存檔只存你這部裝置，不會上傳。</p>
<p>你需要兩樣東西：<b>Account ID</b> 與 <b>API Token</b>。以下步驟約需三分鐘，Cloudflare 介面偶有更新，如與圖示不同，以官方介面文字為準。</p></div>

<div class="card"><div class="step"><div class="num">1</div><div>
<h2>註冊或登入 Cloudflare</h2>
<p>前往 <a href="https://dash.cloudflare.com/sign-up" target="_blank" rel="noopener">dash.cloudflare.com/sign-up</a> 以電郵註冊（免費），或在 <a href="https://dash.cloudflare.com" target="_blank" rel="noopener">dash.cloudflare.com</a> 登入已有帳戶。不需要加入任何網站，也不需要付費計劃。</p>
<div class="fig"><svg viewBox="0 0 640 210" role="img" aria-label="示意圖：Cloudflare 登入頁">
<rect x="8" y="8" width="624" height="194" rx="10" fill="#1b1815"/>
<rect x="8" y="8" width="624" height="34" rx="10" fill="#2a251f"/>
<circle cx="30" cy="25" r="6" fill="#c96a5a"/><circle cx="52" cy="25" r="6" fill="#c9a45c"/><circle cx="74" cy="25" r="6" fill="#93b06e"/>
<text x="110" y="31" fill="#a79c8a" font-size="15">dash.cloudflare.com</text>
<rect x="190" y="62" width="260" height="34" rx="7" fill="#171410" stroke="#3a332a"/>
<text x="204" y="85" fill="#a79c8a" font-size="15">電郵地址</text>
<rect x="190" y="108" width="260" height="34" rx="7" fill="#171410" stroke="#3a332a"/>
<text x="204" y="131" fill="#a79c8a" font-size="15">密碼 ••••••••</text>
<rect x="190" y="154" width="260" height="36" rx="7" fill="#f6821f"/>
<text x="320" y="178" fill="#1a1409" font-size="16" font-weight="700" text-anchor="middle">登入 / 註冊</text>
</svg><div class="cap">示意圖：Cloudflare 登入頁</div></div>
</div></div></div>

<div class="card"><div class="step"><div class="num">2</div><div>
<h2>複製 Account ID</h2>
<p>登入後，在左側選單進入 <code>Workers &amp; Pages</code>，右側會顯示 <b>Account ID</b>（32 位英數字），按旁邊的複製圖示。也可以看瀏覽器網址：<code>dash.cloudflare.com/</code> 之後那串 32 位英數字就是 Account ID。</p>
<div class="fig"><svg viewBox="0 0 640 230" role="img" aria-label="示意圖：Workers and Pages 頁右側的 Account ID">
<rect x="8" y="8" width="624" height="214" rx="10" fill="#1b1815"/>
<rect x="8" y="8" width="150" height="214" fill="#2a251f"/>
<text x="26" y="52" fill="#a79c8a" font-size="15">Websites</text>
<text x="26" y="92" fill="#e9e2d4" font-size="15" font-weight="700">Workers &amp; Pages</text>
<text x="26" y="132" fill="#a79c8a" font-size="15">R2</text>
<text x="26" y="172" fill="#a79c8a" font-size="15">AI</text>
<rect x="380" y="48" width="228" height="96" rx="9" fill="#171410" stroke="#c9a45c" stroke-width="2"/>
<text x="398" y="80" fill="#a79c8a" font-size="14">Account ID</text>
<text x="398" y="110" fill="#d8b878" font-size="16">a1b2c3d4…（32 位）</text>
<rect x="552" y="88" width="38" height="30" rx="6" fill="#c9a45c"/>
<text x="571" y="109" fill="#1a1409" font-size="15" text-anchor="middle">複製</text>
<text x="196" y="190" fill="#a79c8a" font-size="14">右側欄位顯示 Account ID</text>
</svg><div class="cap">示意圖：在 Workers &amp; Pages 頁右側複製 Account ID</div></div>
</div></div></div>

<div class="card"><div class="step"><div class="num">3</div><div>
<h2>開啟 API Tokens 頁</h2>
<p>按右上角頭像，選 <code>My Profile</code>，再選左側 <code>API Tokens</code>，按 <code>Create Token</code>。也可以直接前往 <a href="https://dash.cloudflare.com/profile/api-tokens" target="_blank" rel="noopener">dash.cloudflare.com/profile/api-tokens</a>。</p>
<div class="fig"><svg viewBox="0 0 640 220" role="img" aria-label="示意圖：My Profile 的 API Tokens 頁">
<rect x="8" y="8" width="624" height="204" rx="10" fill="#1b1815"/>
<circle cx="592" cy="38" r="17" fill="#c9a45c"/>
<text x="592" y="44" fill="#1a1409" font-size="15" font-weight="700" text-anchor="middle">頭像</text>
<rect x="8" y="70" width="170" height="142" fill="#2a251f"/>
<text x="26" y="108" fill="#a79c8a" font-size="15">My Profile</text>
<text x="26" y="148" fill="#e9e2d4" font-size="15" font-weight="700">API Tokens</text>
<text x="26" y="188" fill="#a79c8a" font-size="15">Sessions</text>
<rect x="420" y="96" width="180" height="42" rx="8" fill="#f6821f"/>
<text x="510" y="123" fill="#1a1409" font-size="16" font-weight="700" text-anchor="middle">Create Token</text>
<text x="214" y="123" fill="#a79c8a" font-size="15">API Tokens 列表</text>
</svg><div class="cap">示意圖：My Profile → API Tokens → Create Token</div></div>
</div></div></div>

<div class="card"><div class="step"><div class="num">4</div><div>
<h2>建立自訂 Token，只給 Workers AI 權限</h2>
<p>在 <code>Create Custom Token</code> 按 <code>Get started</code>。名稱隨意，例如 <code>電子幻夢館</code>。在 <b>Permissions</b> 加入兩行（權限最小化，只給遊戲需要的）：</p>
<ul>
<li><code>Account</code> → <code>Workers AI</code> → <code>Read</code></li>
<li>按 <code>+ Add more</code> 再加一行：<code>Account</code> → <code>Workers AI</code> → <code>Edit</code></li>
</ul>
<p><b>Account Resources</b> 選 <code>Include</code> → 你自己的帳戶。其餘欄位不用改，按 <code>Continue to summary</code>，再按 <code>Create Token</code>。</p>
<div class="fig"><svg viewBox="0 0 640 270" role="img" aria-label="示意圖：Token 權限設定">
<rect x="8" y="8" width="624" height="254" rx="10" fill="#1b1815"/>
<text x="30" y="46" fill="#e9e2d4" font-size="16" font-weight="700">Permissions</text>
<rect x="30" y="62" width="150" height="38" rx="7" fill="#171410" stroke="#3a332a"/>
<text x="46" y="87" fill="#e9e2d4" font-size="15">Account</text>
<rect x="196" y="62" width="210" height="38" rx="7" fill="#171410" stroke="#c9a45c"/>
<text x="212" y="87" fill="#d8b878" font-size="15">Workers AI</text>
<rect x="422" y="62" width="120" height="38" rx="7" fill="#171410" stroke="#3a332a"/>
<text x="438" y="87" fill="#e9e2d4" font-size="15">Read</text>
<rect x="30" y="114" width="150" height="38" rx="7" fill="#171410" stroke="#3a332a"/>
<text x="46" y="139" fill="#e9e2d4" font-size="15">Account</text>
<rect x="196" y="114" width="210" height="38" rx="7" fill="#171410" stroke="#c9a45c"/>
<text x="212" y="139" fill="#d8b878" font-size="15">Workers AI</text>
<rect x="422" y="114" width="120" height="38" rx="7" fill="#171410" stroke="#3a332a"/>
<text x="438" y="139" fill="#e9e2d4" font-size="15">Edit</text>
<text x="30" y="192" fill="#a79c8a" font-size="15">Account Resources：Include → 你的帳戶</text>
<rect x="30" y="208" width="220" height="40" rx="8" fill="#f6821f"/>
<text x="140" y="234" fill="#1a1409" font-size="15" font-weight="700" text-anchor="middle">Continue to summary</text>
</svg><div class="cap">示意圖：只加入 Workers AI 的 Read 與 Edit 權限</div></div>
</div></div></div>

<div class="card"><div class="step"><div class="num">5</div><div>
<h2>複製 Token（只顯示一次）</h2>
<p>建立成功後頁面會顯示 Token 本身，按複製。這個 Token 之後不會再顯示，遺失便要在同一頁重新建立一個。</p>
<div class="fig"><svg viewBox="0 0 640 190" role="img" aria-label="示意圖：複製新建的 Token">
<rect x="8" y="8" width="624" height="174" rx="10" fill="#1b1815"/>
<text x="30" y="52" fill="#93b06e" font-size="16" font-weight="700">Token 建立成功</text>
<rect x="30" y="70" width="440" height="42" rx="7" fill="#171410" stroke="#3a332a"/>
<text x="46" y="97" fill="#a79c8a" font-size="16">••••••••••••••••••••••••</text>
<rect x="486" y="70" width="110" height="42" rx="8" fill="#c9a45c"/>
<text x="541" y="97" fill="#1a1409" font-size="16" font-weight="700" text-anchor="middle">複製</text>
<text x="30" y="150" fill="#c96a5a" font-size="15">Token 只顯示一次，不要分享給任何人</text>
</svg><div class="cap">示意圖：複製新建的 Token</div></div>
</div></div></div>

<div class="card"><div class="step"><div class="num">6</div><div>
<h2>回到遊戲貼上，驗證入館</h2>
<p>回到《電子幻夢館》登入頁，按「使用自己的 Cloudflare API」，貼上 Account ID 與 Token，按「驗證並入館」。驗證只會確認 Token 有效並具備 Workers AI 權限，不消耗生成額度。</p>
</div></div></div>

<div class="card warn"><h2>注意事項</h2>
<ul>
<li>Token 等同你帳戶的鑰匙：不要分享、不要貼去其他網站或群組。懷疑外洩時，到 Cloudflare 的 API Tokens 頁刪除該 Token 即可即時失效。</li>
<li>Token 只存你這部裝置的瀏覽器，登出時會清除；遊戲伺服器不會儲存你的 Token。</li>
<li>免費額度每日 10,000 Neurons，約可玩一百多回合短篇；用完當日暫停生成，翌日早上八時重置，不會自動收費。</li>
<li>自定 API 模式下所有存檔只存這部裝置。換手機或清除瀏覽器資料前，先在齒輪選單「存檔管理」匯出存檔，到新裝置匯入。</li>
</ul></div>

<a class="btn" href="/">返回電子幻夢館</a>
</div></body></html>`;
