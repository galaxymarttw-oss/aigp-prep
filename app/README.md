# AIGP 治理者法典｜公開展示版（無題庫、無授權、無行銷）

Copyright @Chen Yu, Chu

**這一版是可以放心公開的乾淨版本。** 完整題庫、商業卷冊、授權機制、私鑰、內部工具，以及所有價格、支付、兌換與促銷文案全部不在包內。站台為純靜態展示，解壓即可本機預覽。

## 本機預覽

```bash
cd aigp-web
python3 -m http.server 8080
```

開啟 `http://localhost:8080/index.html`。其餘入口：`cn.html`（簡體）、`en/index.html`（英文）、`flowchart.html`（總流程圖）、`mock-court.html`（模擬法庭，免費公開）、`author.html`、`book.html`（公開本）、`fanli.html`（凡例試讀本）、`checklist.html`。

## 保留了什麼（22 個頁面）

三語首頁、總流程圖、模擬法庭（繁／簡／英）、作者頁、404 頁、語言入口、備考打卡清單、治理者法典公開本與凡例試讀本，以及全部配圖、七段記憶影片、Noto Serif TC 子集字型與樣式表。原創文案、記憶口訣、版權燒錄圖片維持原樣。

## 移除的內容（不能給別人看的）

| 類別 | 項目 |
| --- | --- |
| 完整題庫 | 三大主頁內嵌的 主頁內嵌的題庫物件（250 道題目、73 張翻卡、案例卡）；`data/bank.json`、`en/data/bank-en.json`、`en/data/bank.json` |
| 商業卷冊 | `book-full.html`、`book-full_cn.html`（商業卷冊）、`framework*.html`（13 指標 IPO × Tool 對照）、`memory-palace*.html`（記憶宮殿） |
| 驗證與簽章機制 | `gate.js`、`paygate.js`、`license-pub.js`、`billing.js`／`cn-billing.js`／`en/billing.js`、`paywall.js`／`cn-paywall.js`／`en/paywall.js`、`devpanel.js`／`cn-devpanel.js`／`en/devpanel.js` |
| 交易流程 | `paid.html`、`alipay.png`、行銷漏斗 `aigp-funnel.js`、彩蛋卡 `aigp-secret-card.js`（含 `secret74.jpg` 等未使用彩蛋圖） |
| 題庫功能 | `exam-shell.js`、`mascot.js`、`aegis-coins.js`、`cyber-home.js` 及主頁全部內嵌功能腳本（共 86 個 script 區塊） |
| 私鑰與買碼 | `gate_keys/`、`gate_keys.zip`、`private拷貝.pem`、`gate_tool.mjs`、`gate.template.js`、`gate_config.json`、`issued.jsonl`、`content.key`（原本就不在公開包內） |
| 私版教材／中繼 | `aigp-web-private/`、`aigp_zhihui/`、`*.bak_1209`、`.backup_*`、`.slidep/`、`.venv-img/`、`output/`、建置腳本、批次題庫 JSON、推廣素材包、推廣配圖產生器 |
| 行銷文案 | 價格與幣別、支付管道與 QR、兌換與回報流程、時效承諾、商業卷冊促銷句、七段記憶的解鎖導引、入卷邀請與彈窗、商業授權洽詢、結構化資料中的優惠（Offer）物件、授權相關標籤與樣式註解；共 85+ 處 |

主頁只保留 `app-shell.js`（純導覽外殼）。指向已移除頁面的連結改為 `#` 或移除，文字維持原樣；`sitemap.xml` 與 `robots.txt` 也同步清理，因此沒有死連結。

保留的是品牌名、備考內容、記憶口訣、案例解說、公開本說明、作者介紹與版權宣告；「限時模考」「進入卷首」與檔名 `banner-1200x675.png` 中的數字屬內容或尺寸，非行銷用語。

## 這版的限制

- 因為題庫與功能腳本已移除，翻卡、練習題、模考、錯題本、解鎖等**互動功能不會運作**；首頁、影片、流程圖、模擬法庭案例解說等靜態內容正常顯示。
- 模擬法庭案例中的「正確答案：B」等字樣是法庭案例的公開解說，不屬於題庫。
- 行銷文案已全數清除，站台內不再出現任何商業、解鎖或驗證相關字眼；七段影片與段落標題保留，但原本的上鎖標記與提示已移除。
- 圖片與影片為先前壓到 25MB 時的輕量編碼，畫質略低於原始母檔；正式對外的高畫質素材以原專案為準。

## 驗證結果

- 題庫資料／授權簽章／私鑰內容掃描：乾淨
- 已排除頁面與檔案殘留：無
- 本機資產引用 279 筆，缺檔 0（唯一例外為 `en/app-shell.js` 內的語系判斷字串 `cn.html`，非檔案引用）
- 本機起站抽測 12 個頁面與資產，全數 HTTP 200

---

整理日期：2026-12-14
