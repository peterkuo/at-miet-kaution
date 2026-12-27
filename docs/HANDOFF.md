# at-miet-kaution 接手紀錄

## 專案定位與發布狀態
- **專案 Slug**：`at-miet-kaution`（顯示名稱：`AT Rent Kaution & MRG`／奧地利租屋押金與 Bestellerprinzip）
- **分類與地區標記**：**(A) 類硬法規／硬格式地區限定 App**，`data-region="AT"`（Austria）
- **當前版本**：**`v001 · Beta`**（`version.js`: `const RELEASE = 'v001';`）
- **發布狀態**：已完成本機開發、硬防線與獨立評審團 2.1 驗收並完成乾淨本機 `git commit`（無遠端倉），**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**。

## 硬防線與獨立評審團 2.1 驗收結果（2026-12-27）
- `node tools/prepare-preview.mjs`：`Preview v001`（`offline.html` 同步生成）
- `node --test tools/verify.mjs`：**19/19 Pass**（0 skipped；含 `LAW_META`、整數歐分守恆、`Date.UTC()`、`reviewDue` 黃條、18 語 `directory-names.json`、雙語 `[de, en]` 回退、離線白名單、SW 一致性）
- `node ../webapp-kit/tools/stability-lint.mjs . --strict`：**0 error / 0 warn**
- `node ../webapp-kit/tools/stability-smoke.mjs .`：**8/8 gates PASS**
- **獨立唯讀「評審團 2.1」最終評分**：**93 / 100 · PASS（零 P0 / 零 P1）**
  - 合規底線燈號全綠：R105 / R110 / R099 / R053 / R127 / R130 / R137 全數 Pass。
  - 實測幾何：桌機 `1280×800` `shRatio = 1.00`（預設）/ `1.02`（違規範例），手機 `390×844` `<header>` 高度 `44px`（≤ 56px）、3 分頁 `shRatio = 1.29 / 1.00 / 1.50`、零水平溢位。
  - 留待未來 v002／轉正順手打磨的 3 項 P2 建議：
    1. 桌機違規態 `.right-col` `max-height` 可微調為 `calc(100dvh - 76px)` 消除 20–30px 輕微外層捲軸。
    2. 手機 `.check-row` / `.sub-details summary` 可微調至 `min-height: 44px`。
    3. 轉正補齊 18 語時於輸入框 `placeholder` 補充德／英文千分位格式提示。

## 公開清單 18 語系一句話自然簡介草稿（R040）
- `en`: Audit Austrian rental deposits (3–6 BMM), Bestellerprinzip broker rules, and MRG Richtwert limits offline.
- `de`: Mietkaution (3–6 BMM), Bestellerprinzip (§ 17a MakG) und MRG-Richtwerte samt BK-Fristen lokal prüfen.
- `zh-TW`: 奧地利租屋押金 3–6 個月上限、Bestellerprinzip 免仲介費原則與 MRG 基準租金離線檢查工具。
- `zh-CN`: 奥地利租房押金 3–6 个月上限、Bestellerprinzip 免中介费原则与 MRG 基准租金离线核查工具。
- `ja`: オーストリアの賃貸敷金（3〜6か月）、仲介手数料原則・MRG基準家賃をオフライン点検。
- `ko`: 오스트리아 임대 보증금(3~6개월), 중개수수료 면제 원칙 및 MRG 기준 임대료 오프라인 점검기.
- `es`: Revisa sin conexión fianzas de alquiler (3–6 meses), Bestellerprinzip y límites MRG en Austria.
- `pt`: Verifique offline caução de aluguel (3–6 meses), Bestellerprinzip e limites MRG na Áustria.
- `fr`: Vérifiez hors ligne dépôt de garantie (3–6 mois), Bestellerprinzip et plafonds MRG en Autriche.
- `it`: Controlla offline cauzione (3–6 mesi), Bestellerprinzip e limiti MRG per gli affitti in Austria.
- `ru`: Офлайн-проверка залога (3–6 мес.), принципа Bestellerprinzip и ставок MRG при аренде в Австрии.
- `tr`: Avusturya kira depozitosunu (3–6 ay), Bestellerprinzip komisyon kuralını ve MRG sınırlarını çevrimdışı denetleyin.
- `ar`: فحص تأمين الإيجار (3–6 أشهر) ومبدأ عدم دفع الوسيط وحدود MRG في النمسا دون إنترنت.
- `hi`: ऑस्ट्रिया किराया जमानत (3–6 माह), ब्रोकर शुल्क छूट (Bestellerprinzip) और MRG सीमा ऑफ़लाइन जांचें।
- `bn`: অস্ট্রিয়ায় ভাড়া জামানত (৩–৬ মাস), ব্রোকার ফি নিয়ম ও MRG সীমা অফলাইনে যাচাই করুন।
- `id`: Cek deposit sewa Austria (3–6 bulan), aturan komisi Bestellerprinzip, dan batas MRG secara luring.
- `vi`: Kiểm tra ngoại tuyến tiền cọc thuê (3–6 tháng), nguyên tắc miễn phí môi giới và trần giá thuê MRG tại Áo.
- `th`: ตรวจสอบเงินมัดจำเช่า (3–6 เดือน) กฎค่านายหน้า Bestellerprinzip และเพดาน MRG ในออสเตรียแบบออฟไลน์

## 法規年度與維護備忘（R130）
- `LAW_META`: `{ region: 'AT', taxYear: '2025-2026', effectiveFrom: '2026-04-01', reviewDue: '2027-04-01', authority: 'BMJ / Statistik Austria (§§ 16, 16b, 21 MRG, § 17a MakG, 5. MILG)' }`
- 下次法規更新檢核日：`2027-04-01`（5. MILG / MieWeG 每年 4 月 1 日調整 Richtwerte，2027 年上限 2%）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T17:37:16.101Z
- **GitHub 儲存庫**：https://github.com/peterkuo/at-miet-kaution（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/at-miet-kaution/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs at-miet-kaution --sync --queue` 投遞至 `webApps` 待合批收錄。
