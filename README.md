# 電子幻夢館

一款部署在 Cloudflare 上的免費 AI 文字角色扮演遊戲。玩家在暗網論壇發現《電子幻夢館》，把潛意識接入夢境，在 95 個原創世界之間穿行：14 個起始世界、81 個進階世界，完成一個起始世界的主線後才解鎖進階世界。

## 玩法

- 固定序章（約 1,500 字）：暗網論壇、潛意識接入教學、失蹤的玩家，故事途中選擇夢中名字與性別。
- 過序章或重置遊戲時，系統隨機派一個起始世界，也可以自己選擇。
- 連續捲動的小說式閱讀：每回合點選編號選項，或自由打字（上限 500 字）寫下行動；粗體宣告想達成的結果，由系統按實力與處境裁決。
- 權威狀態引擎：夢氣（血量）、夢識（氣）、體魄／心智／機運／魅力、仁德／戾氣／名聲／隱秘、界幣、物品、技能、同伴、恩怨、任務、地點與時間，每回合輸出行動卡與後果清單。
- 每個世界有固定生成的世界觀（逾一萬字）與 20 名固定角色，敘事必須沿用其中的人名、地名與規則，避免故事跳脫。
- 進入世界時不能預設技能或道具；技能與物品只能在遊玩過程中按玩家的編寫學習、拾取或打造，並附來源驗證。角色卡可以忘記技能，背包卡可以丟掉物品。
- 多存檔、書籤回溯、匯出紀錄、自訂世界、私人界域、擂台、諸界圖鑑。
- 閱讀主題一鍵循環：夜（黑）／醒（白）／霧（灰），字號與行距可調。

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

## 測試

- `node scripts/verify-bible.mjs`：驗證 95 界世界觀字數、每界 20 名角色、生成一致性。
- `node scripts/test-mock.mjs`：後端流程測試（mock AI，不耗額度）。
- `node scripts/test-frontend.mjs`：前端介面測試。

## 說明

本遊戲為原創作品：世界、角色與文本均為原創或程式生成。遊玩消耗的是部署者自己 Cloudflare 帳戶的 Workers AI 免費額度，額度用完當日停 AI 回合，翌日 00:00 UTC 重置，不會自動收費（Workers 免費計劃為硬上限）。
