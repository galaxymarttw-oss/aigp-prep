# AIGP 備考系統｜治理者法典

Copyright @Chen Yu, Chu

依 IAPP **AIGP BoK v2.1（2026 年 2 月生效）** 整理的中文 AI 治理備考資源，由朱貞佑 Chen Yu, Chu（PMP、ACP）原創。**非 IAPP 官方教材，與 IAPP 無隸屬或背書關係。**

## 線上入口

| 入口 | 說明 |
| --- | --- |
| [完整備考系統](https://aigp-exam-prep.app.workbuddy.host/?sharecode=GKWM77F4DJ) | 250 題解析、73 張翻面卡、53 案例題、100 題模擬考、能力成績單、錯題本、三語介面（進階方案 RMB 1,200，人工 24 小時內發碼） |
| [備考指南（繁／簡／英）](https://aigp-guide.app.workbuddy.host/?sharecode=AV2J3PJ43U) |  可被搜尋引擎收錄的三語公開介紹頁 |
| [GitHub Pages 首頁](https://galaxymarttw-oss.github.io/aigp-prep/) | 可被搜尋引擎收錄的公開入口與專文 |
| [免費公開展示版](https://galaxymarttw-oss.github.io/aigp-prep/app/aigp-web/) | 純靜態展示，無題庫、無授權、無行銷 |
| [免費模擬法庭](https://galaxymarttw-oss.github.io/aigp-prep/app/aigp-web/mock-court.html) | 真實情境裁決練習，永久免費 |

## 本倉庫檔案

- `SPEC.md` / `SPEC-EN.md`：系統規格書（能力成績單五公式、郭靖／小龍女評語、免費與進階區分）
- `ability-framework.md`：五項能力指標框架
- `aigp-governor-codex-public-20261214.zip`：可安心公開的乾淨展示包（19.34 MiB），解壓後詳見 `app/README.md`
- `articles/`：搜尋友善的備考專文（AIGP 值不值得考、6 週計畫、框架辨析、證照比較）
- `llms.txt`：給 AI 搜尋引用的結構化摘要

## 內容特色

- **以 BoK v2.1 四大領域為骨架**，串起 NIST AI RMF、EU AI Act、ISO/IEC 42001、OECD AI 原則
- **能力成績單**：治理基礎、實作決策、記憶鞏固、法規應用、案例判斷五項各 20%，自動串接最弱項練習
- **郭靖與小龍女**：金庸武俠角色、動畫與記憶口訣帶入 AI 治理
- **繁中／簡中／英文三語**並存，術語與法規原名對照

## 本機預覽公開版

```bash
unzip aigp-governor-codex-public-20261214.zip -d app
cd app/aigp-web && python3 -m http.server 8080
```

## 免責聲明

本專案為獨立原創備考工具，非 IAPP 官方出版品、培訓或授權合作夥伴。IAPP、AIGP 為 IAPP 之商標；NIST、ISO、EU AI Act 等名稱僅用於說明公開標準，均未獲其背書。法規與考試資訊請以 IAPP 與各主管機關之最新原始文件為準。
