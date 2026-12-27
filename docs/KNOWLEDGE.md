# at-miet-kaution 專案知識庫

> 最後壓縮日期：2026-12-27
> 本檔為 `at-miet-kaution` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手）。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 提供奧地利租客與房東 100% 離線、零上傳的租屋合規檢查工具，一屏算出 3–6 個月押金合規性、§ 17a MakG 免仲介費認定與 MRG Altbau 基準租金上限（含 5. MILG 1% 上限與 25% 定期租約減免）。

### 🏛️ 不可動憲法原則
- 歸類為 **(A) 類硬法規地區限定 App**（`data-region="AT"`），結果區與「？」彈窗必備免責三要素，`LAW_META` 過 `reviewDue` 顯示低調黃條但保持開放試算。
- Beta 採 `[de, en]` 雙語，依 **R127** 將 `#language` 與 `#share` 收折進「？」頂端，`#moreApps` 僅放「？」底部（R110）。
- 金額全採整數歐分、期限全採 `Date.UTC()`。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- **2026-12-27｜5. MILG 與 Richtwert 基準**：依 2025 年底通過之 5. MILG（MieWeG，2026-01-01 生效），奧地利 9 邦 Richtwert 自 2026 年起改為每年 4 月 1 日調整，2026 年漲幅上限 1%（如維也納由 6,67 € 調為 6,74 €/m²）、2027 年上限 2%。本工具內建 2023–2026 與 2026-04 兩期官方數值，Lagezuschlag（地段加價）因地塊個別差異改設為可摺疊選填欄位。
- **2026-12-27｜Beta 雙語與轉正條件**：現採 `[de, en]` 雙語省 Token 開發，但已補齊 `tools/directory-names.json` 18 語公開名稱；未來摘除 `Beta` 轉正式版前，需將 `locales.js` 補齊全部 18 語系 UI 並通過 `PERSONA-QA.md`。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- **2026-12-27｜預設範例改為合規綠燈（維也納 65 m² Altbau 320 €）**：最初預設 620 € 導致開頁即亮紅燈違規，評審視覺上缺乏正常基準對照；改為預設合規綠燈＋一鍵「Verstoß-Beispiel laden」切換紅燈違規與 4 秒 Undo Toast，對比度與教學感更佳。

### 踩坑與解法（防重踩）
- **2026-12-27｜全域腳本 `const LAW_META` 重複宣告**：`calc.js` 與 `app.js` 皆為瀏覽器全域 `<script defer>`，在 `app.js` 對 `ATTenancyCalc` 解構 `const { LAW_META }` 會觸發瀏覽器 `SyntaxError: Identifier 'LAW_META' has already been declared`（Node CJS 測試抓不到，靠 `stability-smoke.mjs` 實機瀏覽器抓出）；解法為 `app.js` 直接使用全域常數或以別名解構函式。
- **2026-12-27｜`#toast` 底部錨定遮擋操作列（R137）**：手機 `390×844` 若將 `#toast` 置於底部安全區會直接壓住 2×2 `.action-bar` 的 `#csvBtn` / `#resetBtn`；改錨定頂部安全區並精簡文案、設 `pointer-events: none`（僅 `#undoBtn` 設 `pointer-events: auto` 且 ≥ 44×44px）後即完全零遮擋。

### 🚫 故意不做／已否決方案（Anti-Patterns）
- 不串接外部房價／地段 API（堅守 100% 離線與零上傳隱私底線）；不把 `Lagezuschlag` 複雜計算硬塞首屏，改收入可展開的 Optional 區塊守住 80/20 主頁克制。

## 📥 第四層：近期討論收件區（待壓縮）

（無待壓縮項目）
