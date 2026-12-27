# at-miet-kaution 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes at-miet-kaution`，核對收件匣和適用範圍。無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（**必先完整讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」，絕不擅改真人原話與憲法**）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。討論定案、出現隱性技術取捨、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮；使用者說「`收尾`」時依共用庫標準收尾 SOP 一次完成交接、知識更新、未提交盤點、釋鎖與共通規範建議。新偏好依共用流程維護，不在多個專案重複改寫。
- App 交付內容修改後先核對 `origin/main`，第一次預覽前執行 `node tools/prepare-preview.mjs` 編版並建置 `offline.html`，再跑 `node --test tools/verify.mjs`、`stability-lint.mjs`、`stability-smoke.mjs` 確認全部通過。
- 公開收錄的工具發布前填妥 `tools/directory-names.json` 的 18 語系名稱，繁簡中文均須含中文，並在 README 放入公開目錄連結。

## 本專案特有需求

- **地區與法規分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 `data-region="AT"`（Austria）。
- **Beta 雙語豁免（R127）**：`v001 · Beta` 階段採雙語 `[de, en]`（首選不支援時自動回退 `en`），`#language` 收折於「？」彈窗頂端，`<header>` 維持單行 `≤ 56px`。摘除 `Beta` 轉正式版前必補齊全 18 語 UI（保留 `tools/directory-names.json` 全 18 語）。
- **法規常數與跨年度黃條（R130）**：`calc.js` 匯出 `LAW_META`（`region: 'AT'`, `taxYear: '2025-2026'`, `effectiveFrom: '2026-04-01'`, `reviewDue: '2027-04-01'`）。每年 4 月 1 日應依 Statistik Austria 與 5. MILG / MieWeG 檢核最新 9 邦 Richtwert 數值；超過 `reviewDue` 自動顯示低調黃條提醒但不鎖死試算。
- **核心演算法底線**：金額全面採整數歐分（integer Euro cents）運算確保零尾差守恆；§ 21 MRG 營運費用結算與法規逾期判定全面使用 `Date.UTC()` 避免夏令時間 ±1 天誤差。
