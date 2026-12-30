# 電子幻夢館

一款部署在 Cloudflare 上的免費 AI 文字角色扮演遊戲。玩家在暗網論壇發現《電子幻夢館》，把潛意識接入夢境，在 95 個原創世界之間穿行：14 個起始世界、81 個進階世界，完成一個起始世界的十二章主線後才解鎖進階世界，完成一個進階世界後再解鎖自訂世界。

## 玩法

- 固定序章（約 1,500 字）：暗網論壇、潛意識接入教學、失蹤的玩家，故事途中選擇夢中名字與性別。
- 過序章或重置遊戲時，系統隨機派一個起始世界，也可以自己選擇。
- 連續捲動的小說式閱讀：每回合點選編號選項，或自由打字（上限 500 字）寫下行動；粗體宣告想達成的結果，由系統按實力與處境裁決。
- 權威狀態引擎：血量、氣脈、體魄／心智／機運／魅力、正義／暴力／名聲／隱密、界幣、物品、技能、同伴、恩怨、任務、地點與時間，每回合輸出行動卡與後果清單。
- 每個世界有固定生成的世界觀（逾一萬字）、20 名固定角色與十二章主線（起承轉合，每章至少歷練兩個回合，完成全界至少 24 回合），敘事必須沿用其中的人名、地名與規則，避免故事跳脫。諸界圖鑑只顯示簡介、題材與危險度，不劇透世界觀、角色與主線內容。
- 自訂世界：完成至少一個進階世界後開放。只需輸入世界名稱與簡短世界觀（建議 50–500 字），系統以內容雜湊為種子，按官方規格確定性生成逾一萬字世界觀、20 名固定角色與十二章主線；只儲存種子與輸入，讀取時重新生成。遊玩自訂世界時可在事務選單（右上角齒輪）匯出 `.dreamworld` 檔或匯出碼分享，其他玩家匯入後會生成同一個世界；匯入文本只作世界設定數據，不會被當成指令執行。
- 本地存檔與匯出匯入：每次行動完成後自動存一份到裝置（IndexedDB，備援 localStorage）；存檔管理可匯出 `.ddt-save` 檔（gzip 壓縮 JSON，含角色完整狀態、章節摘要、最近 30 回合與書籤快照，長期遊玩仍保持細小）或匯入存檔做新存檔槽並同步到 D1，本地與伺服器進度不一致時由玩家選擇，不會靜默覆蓋。
- 親密情節以隱義方式淡出過場，不描寫露骨細節，也不彈出警告打斷故事；涉及未成年、非自願或暴力侵害的內容改以故事內轉折避開。
- 進入世界時不能預設技能或道具；技能與物品只能在遊玩過程中按玩家的編寫學習、拾取或打造，並附來源驗證。角色卡可以忘記技能，背包卡可以丟掉物品。
- 多存檔、書籤回溯、匯出紀錄、私人界域、擂台、諸界圖鑑；右上角齒輪為事務選單，右下浮動掣為故事選項。
- 諸界圖鑑每界有一張世界圖（1024×576 電影感繪畫風）：每界一個獨一無二的標誌地標綁定其題材與規則，構圖多樣化（三分法、框景、倒影、仰望、俯瞰、剪影逆光、對角線等，置中對稱只佔少數），每界專屬色調；圖存 D1 的 `world_images` 表，經 `/img/world/:id` 長快取供應；沒有圖時自動退回漸變底圖，自訂世界暫用漸變底圖。
- 閱讀主題一鍵循環：🌙 夜（黑）／☀️ 醒（白）／⭐️ 霧（灰），字號與行距可調。

## 架構

- Cloudflare Worker（`src/index.js` 後端、`src/static.js` 前端、`src/worlds.js` 95 界資料、`src/bible.js` 世界觀與角色生成器）
- Cloudflare D1 存檔（`schema.sql`）
- Workers AI 敘事（預設 `@cf/zai-org/glm-4.7-flash`，每回合約 30–42 Neurons；每日免費額度 10,000 Neurons，遊戲內設每日上限，預設 8,000）
- PIN 登入保護，避免公開網址被他人消耗額度

## 部署到自己的 Cloudflare

需要自己的 Cloudflare 帳戶（Workers 免費計劃即可）。

1. 建立 D1 資料庫（例如名為 `qianjie-mengxing`），把 `schema.sql` 套用到資料庫。
2. 建立 Worker，綁定 D1（binding 名 `DB`）與 Workers AI（binding 名 `AI`）。
3. 設定環境變數 `MODEL`（可選）與 `DAILY_NEURON_CAP`（可選，預設 8000）。
4. 設定兩個 secret：`GAME_PIN`（6 位數字登入 PIN，自己定）與 `SESSION_SECRET`（任意長隨機字串）。
5. 把 `src/` 四個模組部署為 Worker（主模組 `index.js`），開啟 workers.dev 子網域即可遊玩。

`scripts/deploy.py` 是作者環境的部署腳本（透過 Muse 的 Cloudflare 連接器部署，首次部署自動生成 PIN 與 secret，之後保留不變）；用 Wrangler 部署的話按上面步驟手動設定即可，`wrangler.toml` 已附基本設定（D1 的 `database_id` 需填自己的）。

## 世界圖生成

95 張世界圖不在 GitHub 倉庫內（避免二進位檔膨脹），存於部署者自己的 D1。重新生成需要 Modal 帳戶與已部署的 Z-Image 模型（`muse-models` app 的 `ZImageModel`，CyberRealistic Z-Image Turbo v10，L4，9 steps，不開 LoRA）：

1. `scripts/gen-world-images-v3.py` 生成 14 個起始世界、`scripts/gen-world-images-v3-advanced.py` 生成 81 個進階世界：同一個程序 warm batch 連續生成（1024×576，種子由世界 id 確定性推導，每界標誌地標 brief 與構圖分配寫在腳本內，構圖輪換確保相鄰世界不同、置中對稱只佔約一成），轉 WebP 存 `assets/world-images-v3/`，逐張寫 checkpoint manifest（合併為 95 界）；有估算用量上限保護（進階批預設估算到 US$0.80 即停），失敗或偵測到 letterbox／pillarbox 黑白邊每張最多重生一次，不用模糊填充交貨。`--contact-sheets` 出對照圖檢查。
2. `scripts/upload-world-images.py`：把 `assets/world-images-v3/` 的 WebP 以 base64 上傳入 D1 `world_images` 表覆蓋舊圖。腳本會生成一次性上傳 token、以 secret 形式部署 Worker（保留原有 PIN／session secret）、逐張 POST 到 `/api/admin/world-image`、完成後即刪除 token secret 停用該端點；token 不落盤、不列印。用 Wrangler 的話自行把圖片寫入同一張表即可，欄位見 `schema.sql`。

## 測試

- `node scripts/verify-bible.mjs`：驗證 95 界世界觀字數、每界 20 名角色與十二章主線、自訂世界生成規格與一致性。
- `node scripts/test-mock.mjs`：後端流程測試（mock AI，不耗額度）。
- `node scripts/test-frontend.mjs`：前端介面測試。

## 說明

本遊戲為原創作品：世界、角色與文本均為原創或程式生成。遊玩消耗的是部署者自己 Cloudflare 帳戶的 Workers AI 免費額度，額度用完當日停 AI 回合，翌日 00:00 UTC 重置，不會自動收費（Workers 免費計劃為硬上限）。
