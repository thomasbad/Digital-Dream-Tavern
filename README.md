# 電子幻夢館

一款部署在 Cloudflare 上的免費 AI 文字角色扮演遊戲。玩家在暗網論壇發現《電子幻夢館》，把潛意識接入夢境，在 95 個原創世界之間穿行：14 個起始世界、81 個進階世界，完成一個起始世界的十二章主線後才解鎖進階世界，完成一個進階世界後再解鎖自訂世界。

## 玩法

- 固定序章（約 1,500 字）：暗網論壇、潛意識接入教學、失蹤的玩家，故事途中選擇夢中名字與性別。
- 過序章或重置遊戲時，系統隨機派一個起始世界，也可以自己選擇。
- 連續捲動的小說式閱讀：每回合點選編號選項，或自由打字（上限 500 字）寫下行動；粗體宣告想達成的結果，由系統按實力與處境裁決。送出行動後畫面停在剛選的選擇與新故事開頭，不會跳到最底部；新內容在錨點下方逐段出現，點「新故事 ↓」才落到底。
- 故事生成設定（齒輪選單）：短篇約 500 字（450–550 字，6–8 段、每段不超過約 120 字，估計約 55–70 Neurons／回合）或長篇約 1000 字（900–1100 字，8–12 段、每段不超過約 150 字，估計約 85–110 Neurons／回合）；段落避免過長，server 後處理會把超過 180 字的段落按句號拆段，即時生效並存入帳戶設定，預設短篇；每日 8,000 Neurons 上限約玩 120／75 回合（估計）。遊戲介面不顯示成本與系統說明，頂欄只保留額度用量顯示。
- 分層長期記憶：權威狀態（數值／技能／物品／同伴／任務）之外，另有記憶帳本（承諾、恩怨、伏筆、地點事實、物品來歷，60 字內短句加標籤，封頂 120 條）、章節與每 10 回合段落摘要（本地壓縮，不加 AI 呼叫）、最近 3 回合要點、跨世界膠囊（身份性格、技能物品同伴、走過的世界各一行）。每回合只按地點、在場角色與行動關鍵詞檢索相關條目注入，記憶上下文硬封頂 1,800 字，不隨回合數增長；已定事實清單明令敘事不可更改或矛盾。齒輪選單「記憶卷」可查看帳本、刪除記錯條目、手動加備忘（注入優先）。舊存檔的累積摘要會自動遷移入帳本；存檔匯出匯入包含新記憶結構，舊格式存檔仍可匯入。
- 權威狀態引擎：血量、氣脈、體魄／心智／機運／魅力、正義／暴力／名聲／隱密、界幣、物品、技能、同伴、恩怨、任務、地點與時間，每回合輸出行動卡與後果清單。
- 每個世界有固定生成的世界觀（逾一萬字）、20 名固定角色與十二章主線；角色命名按該界題材的世界觀方式生成（武俠江湖綽號、修仙道號、科幻代號與音譯、奇幻異族名、現代都市名、鄉土名、海洋名等），新出場角色亦須跟隨該界命名方式，舊存檔已認識的角色名保留不改（起承轉合，每章至少歷練兩個回合，完成全界至少 24 回合），敘事必須沿用其中的人名、地名與規則，避免故事跳脫。諸界圖鑑只顯示簡介、題材與危險度，不劇透世界觀、角色與主線內容。
- 自訂世界：完成至少一個進階世界後開放。只需輸入世界名稱與簡短世界觀（建議 50–500 字），系統以內容雜湊為種子，按官方規格確定性生成逾一萬字世界觀、20 名固定角色與十二章主線；只儲存種子與輸入，讀取時重新生成。遊玩自訂世界時可在事務選單（右上角齒輪）匯出 `.dreamworld` 檔或匯出碼分享，其他玩家匯入後會生成同一個世界；匯入文本只作世界設定數據，不會被當成指令執行。
- 本地存檔與匯出匯入：每次行動完成後自動存一份到裝置（IndexedDB，備援 localStorage）；存檔管理可匯出 `.ddt-save` 檔（gzip 壓縮 JSON，含角色完整狀態、章節摘要、最近 30 回合與書籤快照，長期遊玩仍保持細小）或匯入存檔做新存檔槽並同步到 D1，本地與伺服器進度不一致時由玩家選擇，不會靜默覆蓋。
- 親密情節以隱義方式淡出過場，不描寫露骨細節，也不彈出警告打斷故事；涉及未成年、非自願或暴力侵害的內容改以故事內轉折避開。
- 進入世界時不能預設技能或道具；技能與物品只能在遊玩過程中按玩家的編寫學習、拾取或打造，並附來源驗證。技能上限 50 個、背包上限 100 格；角色卡可以忘記技能，背包卡可以丟掉物品。
- 多存檔、書籤回溯、匯出紀錄、諸界圖鑑；右上角齒輪為事務選單，右下浮動掣為故事選項。紀事重讀按世界與章節分組摺疊，每回合一行摘要，初始只渲染最近一組首 50 行，可逐批顯示更多、搜尋過濾、按下展開全文，長篇進度也不會令列表過長。
- 界幣經濟：故事中的委託、交易與劇情增減之外，每完成一章主線固定獎勵 30 + 該界危險度 × 10 界幣（約夠一至兩程跨界船資，船資為 20 + 危險度 × 5），完成整個世界再額外獎勵 100 界幣；獎勵與章節推進綁定，重新生成或回溯不會重複派發。血量歸零時角色昏迷，醒來時身處就近的安全處並回復部分血量與氣脈。
- 諸界圖鑑每界有一張世界圖（1024×576 電影感繪畫風）：每界一個獨一無二的標誌地標綁定其題材與規則，構圖多樣化（三分法、框景、倒影、仰望、俯瞰、剪影逆光、對角線等，置中對稱只佔少數），每界專屬色調；圖存 D1 的 `world_images` 表，經 `/img/world/:id` 長快取供應；沒有圖時自動退回漸變底圖，自訂世界暫用漸變底圖。
- 閱讀渲染：`**粗體**` 宣告正確顯示為粗體；對白、技能名、道具名與主角名各以易讀顏色區分（三個主題各有專屬色值）。成功送出行動即清空輸入欄並把字數歸零，生成失敗才保留輸入供重試；輸入欄撐高時右下浮動鍵（選項、上下跳、回到底部）自動上移，不會遮住送出鍵。
- 閱讀主題一鍵循環：🌙 夜（黑）／☀️ 醒（白）／⭐️ 霧（灰），字號與行距可調。
- 文筆與介面文字：敘事 prompt 明令去除 AI 味（具體感官細節、展示而非告知、對白潛台詞與人物腔調、長短句節奏、禁用套話清單、選項具體有代價），server 後處理再清理殘留套話短語並記錄次數，不令整回合失敗。遊戲介面一律書面語，不出現粵語口語，也不加入運行原理、成本或記憶設計等說明文字（頂欄額度顯示除外）。
- 自定 Cloudflare API（BYOK）：登入頁已移除「使用自己的 Cloudflare API」與「如何取得 API Key」兩個入口，後端 BYOK 路由保留。玩家填入自己 Cloudflare 帳戶的 Account ID 與 API Token（權限只需 Account → Workers AI → Read + Edit），驗證後故事生成經 Worker 無狀態 proxy 使用玩家自己帳戶的 Workers AI 免費額度（每日 10,000 Neurons），不消耗館主額度、不計館主每日上限，頂欄額度顯示為「自定 API」。Token 只存玩家瀏覽器 localStorage，經 HTTPS 傳入即時使用，伺服器不儲存、不記錄；登出時清除 Token。此模式所有存檔只存裝置本地（IndexedDB，備援 localStorage），不寫館主 D1；新人生、繼續、重置、跨界、書籤、記憶卷、自訂世界與存檔匯出匯入均在本地運作，換裝置前須先匯出存檔。`/tutorial-api` 為圖文教學頁（註冊、複製 Account ID、建立最小權限 Token、貼回遊戲，附 SVG 示意圖並標明以官方介面為準）。
- 繁體／簡體與登出：齒輪選單底部有繁體／簡體選擇與登出鍵。簡體為前端即時文字轉換（內嵌 2,920 對繁簡對照表，TreeWalker 轉換文字節點與 placeholder／title／aria-label，MutationObserver 處理新生成內容，用戶輸入框內容不轉換），不另行生成簡體版本；選擇存 localStorage，切回繁體即重新渲染原文。登出需確認，清 session cookie 回登入畫面，本地存檔保留。

## 架構

- Cloudflare Worker（`src/index.js` 後端、`src/static.js` 前端、`src/worlds.js` 95 界資料、`src/bible.js` 世界觀與角色生成器）
- Cloudflare D1 存檔（`schema.sql`）
- Workers AI 敘事（預設 `@cf/zai-org/glm-4.7-flash`，短篇估計約 55–70 Neurons／回合、長篇約 85–110；每日免費額度 10,000 Neurons，遊戲內設每日上限，預設 8,000）
- PIN 登入保護（失敗鎖定＋全域限流，後端支援最長 256 字元的長咒語，不限數字），避免公開網址被他人消耗額度；全站 security headers（CSP 無 `unsafe-inline`：JS/CSS 抽成同源外部資產 `/assets/`、無 inline handler/style；HSTS／nosniff／防 iframe 嵌入）、跨站請求拒絕、請求大小上限與 JSON 深度上限、未登入端點限流（原子計數、fail-closed）、`__Host-` session cookie、館主回合限流與每日額度原子預留（防平行回合繞過 cap）；AI 回合帶冪等鍵（idempotency key），雙擊或網絡重試同鍵同請求只回放已完成結果，不重複消耗額度（館主模式記錄存館主 D1、OAuth 模式存玩家自己 D1、BYOK 模式回應加密暫存館主 D1，記錄 24 小時後過期）

## 部署到自己的 Cloudflare

需要自己的 Cloudflare 帳戶（Workers 免費計劃即可）。

1. 建立 D1 資料庫（例如名為 `qianjie-mengxing`），把 `schema.sql` 套用到資料庫。
2. 建立 Worker，綁定 D1（binding 名 `DB`）與 Workers AI（binding 名 `AI`）。
3. 設定環境變數 `MODEL`（可選）與 `DAILY_NEURON_CAP`（可選，預設 8000）。
4. 設定兩個 secret：`GAME_PIN`（館主開門咒語，建議用長咒語而非短數字，最長 256 字元，自己定）與 `SESSION_SECRET`（任意長隨機字串）。
5. 把 `src/` 四個模組部署為 Worker（主模組 `index.js`）並綁定自訂域名；部署腳本預設停用 workers.dev 子網域（正式環境只經自訂域名），首次部署或無自訂域名時可加 `--enable-workers-dev` 開啟。

`scripts/deploy.py` 是作者環境的部署腳本（透過 Muse 的 Cloudflare 連接器部署，首次部署自動生成 PIN 與 secret，之後保留不變）；用 Wrangler 部署的話按上面步驟手動設定即可，`wrangler.toml` 已附基本設定（D1 的 `database_id` 需填自己的）。

## 世界圖生成

95 張世界圖不在 GitHub 倉庫內（避免二進位檔膨脹），存於部署者自己的 D1。重新生成需要 Modal 帳戶與已部署的 Z-Image 模型（`muse-models` app 的 `ZImageModel`，CyberRealistic Z-Image Turbo v10，L4，9 steps，不開 LoRA）：

1. `scripts/gen-world-images-v3.py` 生成 14 個起始世界、`scripts/gen-world-images-v3-advanced.py` 生成 81 個進階世界：同一個程序 warm batch 連續生成（1024×576，種子由世界 id 確定性推導，每界標誌地標 brief 與構圖分配寫在腳本內，構圖輪換確保相鄰世界不同、置中對稱只佔約一成），轉 WebP 存 `assets/world-images-v3/`，逐張寫 checkpoint manifest（合併為 95 界）；有估算用量上限保護（進階批預設估算到 US$0.80 即停），失敗或偵測到 letterbox／pillarbox 黑白邊每張最多重生一次，不用模糊填充交貨。`--contact-sheets` 出對照圖檢查。
2. `scripts/upload-world-images.py`：把 `assets/world-images-v3/` 的 WebP 以 base64 上傳入 D1 `world_images` 表覆蓋舊圖。腳本會生成一次性上傳 token、以 secret 形式部署 Worker（保留原有 PIN／session secret）、逐張 POST 到 `/api/admin/world-image`、完成後即刪除 token secret 停用該端點；token 不落盤、不列印。用 Wrangler 的話自行把圖片寫入同一張表即可，欄位見 `schema.sql`。

## 測試

- `node scripts/verify-bible.mjs`：驗證 95 界世界觀字數、每界 20 名角色與十二章主線、自訂世界生成規格與一致性。
- `node scripts/test-mock.mjs`：後端流程測試（mock AI，不耗額度）。
- `node scripts/test-frontend.mjs`：前端介面測試。
- `node scripts/test-security.mjs`：資安回歸測試（headers、CSRF、限流、XSS escape、fail-closed，mock 不耗額度）。

## 入口網站

`portal/` 是獨立的入口網站（Cyberpunk 霓虹加九龍風水風格）：`template.html` 為頁面源碼，`worlds-data.json` 為 95 界卡片數據（由 `scripts/export-portal-worlds.mjs` 從世界資料與世界觀生成：世界觀簡介與該界最標誌性 NPC 的名字、身份與介紹；簡介與 NPC 介紹各有多種句式結構輪換生成，相鄰世界不同款，不用固定套語，進階界通用 hook 改以該界地點與勢力合成場景句），`scripts/build-portal.py` 把數據注入模板生成 `index.html`；`assets/` 為主視覺（窗邊床上戴電子儀器入睡、窗外雨夜香港式霓虹城市）、含「電子幻夢館」標題的完整 logo、全站雨夜霓虹背景與星海諸界圖（WebP 為部署用，JPG/PNG 為原圖），四張圖經上傳腳本同批存入遊戲 D1，由 `/img/portal/:name` 供應，`deploy.py` 只部署頁面 HTML 為獨立 Worker（單次呼叫）；玩法與特色各六項，按「體驗電子幻夢」跳轉遊戲入口。「星海諸界」段落為電子全息電路風格，95 界逐界卡片（世界觀簡介、標誌性 NPC 與半身立繪），可按起步十四界／星海八十一界／全部九十五界分頁與搜尋，卡片分批渲染、立繪 lazy load。NPC 名字只用人名本身，不加稱號、綽號、callsign、代號或道號神號前後綴（生成時統一剝除、去重保同界唯一，西式名·姓全名保留），新出場角色命名指示同步。NPC 性別一致性：角色帶性別欄（明顯男女名跟名、中性名定性、標誌性 NPC 跟立繪性別、名與立繪不合者改名不重生圖），入口介紹代詞與敘事角色卡跟性別走，性別化身份稱呼（神父／修女等）同步調整。95 張 NPC 半身立繪由 `scripts/gen-npc-portraits-v2.py` 以 Modal Z-Image 生成（832×1024 WebP、逐界按 NPC 身份與世界觀設計各異服裝造型、頭後不加光環或圓環、年齡以青年中年為主老人只佔約一成（身份本身為長輩者除外）、背景為該界場景、checkpoint manifest 與用量上限保護、`--contact-sheets` 出對照圖），不在 GitHub 倉庫內，經 `scripts/upload-world-images.py npc-portraits-v2 npc-` 上傳入遊戲 D1 `world_images` 表（id 為 `npc-<世界id>`），由遊戲 Worker 的 `/img/npc/:id` 長快取供應，入口網站卡片直接引用。正式域名為 dreamtavern.party（入口網站），遊戲入口為 play.dreamtavern.party，「體驗電子幻夢」按鈕與入口圖片均指向遊戲子域名；workers.dev 子網域已停用，只經自訂域名存取。

## 說明

本遊戲為原創作品：世界、角色與文本均為原創或程式生成。遊玩消耗的是部署者自己 Cloudflare 帳戶的 Workers AI 免費額度，額度用完當日停 AI 回合，翌日 00:00 UTC 重置，不會自動收費（Workers 免費計劃為硬上限）。

入口網站設有返回頂部浮動按鈕（捲動後於右下出現）；入口底部、遊戲登入頁下方與事務選單登出按鈕下方設有 Ko-fi 打賞連結「請館主喝杯咖啡」，新頁開啟。

## Cloudflare OAuth 登入

登入頁主按鈕為「使用 Cloudflare 登入」（Authorization Code + PKCE S256，callback 為 `https://play.dreamtavern.party/oauth/callback`，權限 Workers AI Read/Edit、D1 Read/Edit、User Details Read、Memberships Read（`memberships.read`，讀取玩家帳戶列表必需，OAuth client 須勾選此權限））；登入頁不再顯示自定 API 與教學入口（後端 BYOK 路由保留），PIN 收在「館主入口」摺疊內作後備。OAuth state 只存玩家瀏覽器 cookie（加密、15 分鐘）；授權端回傳錯誤（如 client 未勾選所請求權限）時顯示 OAUTH-AUTH 錯誤碼，不會誤報 state 失敗；登入狀態只存玩家瀏覽器：加密 session blob 存 localStorage，請求以 Authorization header 帶上，伺服器 stateless 解密驗證，不寫館主資料庫、不記錄明文，登入有 30 日絕對到期（refresh 不延長，舊登入由首次見到起計 30 日），登出即向 Cloudflare 撤銷 refresh／access token 並清除本地狀態，換裝置或清除瀏覽器資料後需重新登入；按下登入後按鈕即停用並顯示處理中，授權返回後即顯示全屏「正在入館…」載入畫面與階段提示（確認授權、讀取存檔、推開夢門），進入序章或書架才消失，避免誤以為登入失敗而重複嘗試；平時、登出後與未登入時登入頁不顯示診斷字串；只有剛授權失敗時才顯示錯誤與非敏感診斷行（fragment 有無、blob 長度、me 狀態碼／錯誤碼，不含 token），或在網址加 `?debug=1` 主動顯示，callback 跳轉帶版本參數避免手機快取舊頁；故事生成消耗玩家自己帳戶額度，存檔存入玩家自己帳戶內的專用 D1 資料庫（`dreamtavern-saves`，首次同步時自動建立），本地亦保留副本。部署者須在 Worker 設定 secret `OAUTH_CLIENT_SECRET`（Cloudflare 後台 Workers & Pages → qianjie-mengxing → Settings → Variables and Secrets → Add → Secret），未設定時 OAuth 登入會顯示友善錯誤頁，其餘登入方式照常。OAuth client 在公開給其他帳戶使用前，須在 Manage Account → OAuth clients 完成域名驗證並改為 public。入口網站另設 `/privacy` 私隱政策與 `/terms` 使用條款頁，footer 有連結。
