'use strict';

const messages = {
  de: {
    title: 'Mietkaution & MRG § 16b Rechner (Österreich 2026)',
    skipToMain: 'Zum Rechner springen',
    appName: 'Mietkaution AT 2026',
    appSub: 'MRG § 16b · OGH 6× Obergrenze · Zinsen abzgl. 25 % KESt · 0 € normale Abnutzung',
    langLabel: 'Sprache',
    offlineSave: 'Offline-Version',
    offlineTitle: 'Eigenständige Offline-HTML-Datei herunterladen',
    about: 'Über',
    close: 'Schließen',
    lawBadge: 'MRG § 16b (AT 2026): OGH-Obergrenze 6 Bruttomonatsmieten · Pflichtveranlagung (25 % KESt) · 0 € Abzug bei gewöhnlicher Abnutzung',
    msRefund: 'Rückzahlung',
    msCap: '6× OGH-Limit',
    msNetInterest: 'Nettozinsen',
    inputsHeading: 'Miete, Kaution, Zinsen & Abzüge (2026)',
    resetBtn: 'Zurücksetzen',
    presetStandard: 'Standard 3 BMM (2 %)',
    presetExcess: 'Überhöht 8.000 €',
    presetNormalWear: 'Normale Abnutzung',
    presetValidDamage: 'Schaden 600 €',
    lblGrossRent: 'Bruttomonatsmiete (€)',
    hintGrossRent: 'Gesamtmiete inkl. Betriebskosten & USt (0,01–50.000 €, ohne Tausenderpunkt). Basis für das 6× OGH-Limit.',
    lblDeposit: 'Kaution (€)',
    hintDeposit: 'Geforderte oder hinterlegte Kaution (0–300.000 €). Üblich sind 3 BMM; OGH-Obergrenze liegt bei 6 BMM.',
    lblInterestRate: 'Sparzinssatz p. a. (%)',
    hintInterestRate: 'Jährlicher Habenzinssatz am getrennten Kautionskonto nach § 16b MRG (0,00–20,00 %).',
    lblYearsHeld: 'Veranlagungsdauer (Jahre)',
    hintYearsHeld: 'Miet- bzw. Anlagedauer der Kaution in Jahren (0,00–50,00, z. B. 1.00 oder 2.50).',
    lblClaimedDeduction: 'Geforderter Abzug (€)',
    hintClaimedDeduction: 'Vom Vermieter bei Auszug geltend gemachter Einbehalt (0–300.000 €).',
    lblDeductionType: 'Art des Abzugs',
    dedNone: 'Kein Abzug',
    dedNormalWear: 'Gewöhnliche Abnutzung',
    dedBeyondWear: 'Übermäßiger Schaden',
    hintDeductionType: 'Gewöhnliche Abnutzung (z. B. Ausmalen, normale Spuren) = 0 € abzugsfähig (§ 1109 ABGB / OGH). Nur nachgewiesene Schäden oder Mietrückstände sind abziehbar.',
    saveToggle: 'In diesem Browser speichern',
    clearSaved: 'Gespeicherte Daten löschen',
    confirmClear: 'Löschen bestätigen?',
    cancelBtn: 'Abbrechen',
    resultsHeading: 'Kautionsprüfung & Rückzahlung',
    copyBtn: 'Kopieren',
    csvBtn: 'CSV-Export',
    shareBtn: 'Teilen',
    printBtn: 'A4 drucken',
    kpiRefund: 'Geschätzte Rückzahlung',
    kpiCap: 'OGH-Obergrenze (6× BMM)',
    kpiNetInterest: 'Nettozinsen (nach 25 % KESt)',
    kpiExcess: 'Unzulässiger Überhang',
    breakdownHeading: 'Gesetzliche Berechnung (§ 16b MRG / OGH)',
    rowRatio: 'Kautionsfaktor (BMM)',
    rowTypical3m: 'Marktübliche Kaution (3× BMM)',
    rowMaxCap6m: 'OGH-Obergrenze (6× BMM)',
    rowCapStatus: 'Prüfung 6× OGH-Limit',
    rowExcess: 'Unzulässiger Betrag über 6× Limit',
    rowGrossInterest: 'Bruttozinsen (§ 16b MRG)',
    rowKest: 'Abzug 25 % KESt (Sparzinsen)',
    rowNetInterest: 'Nettozinsen für Mieter:in',
    rowNormalWear: 'Gesetzl. Abzug gewöhnliche Abnutzung',
    rowDisallowed: 'Unzulässiger Abzug (zurückzuweisen)',
    rowValidDeduction: 'Zulässiger Schadensabzug',
    rowRefundTotal: 'Auszahlungsbetrag gesamt',
    valCapOk: 'Zulässig (≤ 6 BMM)',
    valCapExceeds: 'Überschreitet 6× OGH-Limit',
    stCompliant: 'Zulässig: Kaution liegt innerhalb der OGH-Obergrenze von 6 Bruttomonatsmieten; Nettozinsen nach 25 % KESt stehen Mieter:innen zu.',
    stExcessCap: 'Warnung (OGH-Limit überschritten): Die Kaution übersteigt 6 Bruttomonatsmieten — ohne außergewöhnliches Sicherungsinteresse unzulässig.',
    stNormalWearBlocked: 'Abzug unzulässig: Für gewöhnliche Abnutzung dürfen 0,00 € einbehalten werden. Der geforderte Abzug wurde vollständig zurückgewiesen.',
    stValidDamageApplied: 'Zulässiger Abzug berücksichtigt: Nachgewiesener Schaden über normale Abnutzung hinaus wurde vom Rückzahlungsbetrag abgezogen.',
    stZeroDeposit: 'Kaution 0,00 €: Keine Kaution hinterlegt — keine Zinsen oder Rückzahlung fällig.',
    errInvalidInput: 'Bitte markiertes Feld prüfen (nicht-negative Zahl mit Punkt als Dezimalzeichen, ohne Tausendertrennzeichen).',
    sourcesHeading: 'Rechtsgrundlagen (AT 2026) & Hinweise',
    caveatText: 'Unverbindlicher Offline-Rechner auf Basis von § 16b MRG (getrennte verzinsliche Veranlagung, 25 % KESt auf Sparzinsen, unverzügliche Rückzahlung) sowie OGH-Rechtsprechung und Arbeiterkammer-Praxis (Obergrenze 6 Bruttomonatsmieten; 0 € Abzug für gewöhnliche Abnutzung). Verwendet einfache Jahresverzinsung ohne Zinseszins und ersetzt keine Rechtsberatung.',
    aboutBody: '100 % lokaler Offline-Rechner für österreichische Mietkautionen (§ 16b MRG): prüft die 6× OGH-Obergrenze, berechnet Zinsen abzüglich 25 % KESt und schützt gegen unzulässige Abzüge für gewöhnliche Abnutzung. Alle Daten bleiben auf Ihrem Gerät.',
    manualCopyLabel: 'Zwischenablage blockiert — Text unten markieren und kopieren:',
    copied: 'Zusammenfassung kopiert.',
    shared: 'Link kopiert.',
    copyFailed: 'Manuelles Kopierfeld geöffnet.',
    csvDone: 'CSV-Datei exportiert.',
    undoNotice: 'Änderung übernommen. Rückgängig möglich.',
    undoBtn: 'Rückgängig',
    browserUpdates: 'Automatische Online-Updates',
    checkUpdate: 'Nach Updates suchen',
    checking: 'Prüfe…',
    latest: 'Aktuell',
    updated: 'Update bereit',
    updateFailed: 'Update-Prüfung fehlgeschlagen',
    conflictNotice: 'Gespeicherte Daten wurden in einem anderen Tab geändert.',
    reloadLatest: 'Neu laden',
    overwriteSaved: 'Überschreiben',
    corruptNotice: 'Beschädigter lokaler Speicher erkannt.',
    recoverDefaults: 'Wiederherstellen',
    clearCorruptOnly: 'Nur Speicher löschen',
    resetInputsToo: 'Löschen & zurücksetzen',
    clearFailedNotice: 'Browser-Speicher konnte nicht gelöscht werden.',
    retryClear: 'Erneut versuchen',
    shareApp: "Diese App teilen"
  },
  en: {
    title: 'AT Rent Kaution & MRG § 16b Calculator (Austria 2026)',
    skipToMain: 'Skip to calculator',
    appName: 'AT Mietkaution 2026',
    appSub: 'MRG § 16b · OGH 6× Cap · Interest Less 25% KESt · €0 Normal-Wear Guard',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML file',
    about: 'About',
    close: 'Close',
    lawBadge: 'MRG § 16b (AT 2026): OGH Cap 6× Gross Monthly Rent · Interest-Bearing Escrow (25% KESt) · €0 Normal-Wear Deduction',
    msRefund: 'Est. Refund',
    msCap: '6× OGH Cap',
    msNetInterest: 'Net Interest',
    inputsHeading: 'Rent, Deposit, Interest & Deductions (2026)',
    resetBtn: 'Reset',
    presetStandard: 'Standard 3× (2%)',
    presetExcess: 'Excess €8,000',
    presetNormalWear: 'Normal Wear €450',
    presetValidDamage: 'Valid Damage €600',
    lblGrossRent: 'Gross Monthly Rent (€)',
    hintGrossRent: 'Bruttomonatsmiete incl. operating costs & VAT (€0.01–€50,000, ungrouped). Basis for 6× OGH cap.',
    lblDeposit: 'Deposit Demanded / Held (€)',
    hintDeposit: 'Kaution demanded or held (€0–€300,000). Market practice is 3× rent; OGH upper cap is 6× rent.',
    lblInterestRate: 'Annual Savings Rate (%)',
    hintInterestRate: 'Annual interest rate on the separated § 16b MRG escrow account (0.00–20.00%).',
    lblYearsHeld: 'Years Held',
    hintYearsHeld: 'Duration deposit is held in separated interest-bearing escrow (0.00–50.00 years).',
    lblClaimedDeduction: 'Claimed Deduction (€)',
    hintClaimedDeduction: 'Move-out deduction claimed by landlord (€0–€300,000).',
    lblDeductionType: 'Deduction Category',
    dedNone: 'No Deduction',
    dedNormalWear: 'Normal Wear & Tear',
    dedBeyondWear: 'Beyond Normal Wear',
    hintDeductionType: 'Normal wear and tear (gewöhnliche Abnutzung) = €0 statutory deduction. Only documented damage beyond normal wear or unpaid rent may be deducted.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Deposit Audit & Refund Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiRefund: 'Estimated Refund Total',
    kpiCap: 'OGH Maximum Cap (6× Rent)',
    kpiNetInterest: 'Net Interest (After 25% KESt)',
    kpiExcess: 'Unlawful Cap Excess',
    breakdownHeading: 'Statutory Calculation Breakdown (MRG § 16b / OGH)',
    rowRatio: 'Deposit-to-Rent Ratio (BMM)',
    rowTypical3m: 'Standard Practice (3× Rent)',
    rowMaxCap6m: 'OGH Upper Cap (6× Rent)',
    rowCapStatus: '6× OGH Cap Compliance',
    rowExcess: 'Unlawful Excess Above 6× Cap',
    rowGrossInterest: 'Gross Accrued Interest (§ 16b)',
    rowKest: '25% KESt Withholding Tax',
    rowNetInterest: 'Net Interest Due to Tenant',
    rowNormalWear: 'Statutory Normal-Wear Deduction',
    rowDisallowed: 'Disallowed Deduction Claim',
    rowValidDeduction: 'Valid Damage Deduction',
    rowRefundTotal: 'Net Refund Due to Tenant',
    valCapOk: 'Within 6× OGH cap',
    valCapExceeds: 'Exceeds 6× OGH cap',
    stCompliant: 'Compliant: Deposit is within the OGH 6-month gross rent cap; accrued interest net of 25% KESt belongs to the tenant.',
    stExcessCap: 'Warning (OGH Cap Exceeded): Deposit exceeds 6× gross monthly rent — unlawful absent extraordinary security interest.',
    stNormalWearBlocked: 'Deduction Disallowed: Normal wear and tear carries €0 statutory deduction. The claimed amount has been rejected in full.',
    stValidDamageApplied: 'Valid Deduction Applied: Documented damage beyond normal wear has been deducted from the refund balance.',
    stZeroDeposit: 'Zero Deposit: Enter a deposit above €0.00 to calculate interest accrual and refund.',
    errInvalidInput: 'Check the highlighted input (ungrouped non-negative numbers within valid range).',
    sourcesHeading: 'Legal Basis (Austria 2026) & Scope Limits',
    caveatText: 'Offline indicative calculator based on Austria MRG § 16b (mandatory separate interest-bearing escrow, 25% KESt on savings interest, prompt refund) and OGH / Arbeiterkammer guidance (6× gross monthly rent cap; €0 deduction for normal wear and tear). Uses simple annual interest and does not constitute legal advice.',
    aboutBody: '100% local offline calculator for Austria residential rental deposits (MRG § 16b): verifies the OGH 6× gross rent cap, calculates escrow interest net of 25% KESt, and enforces the €0 normal-wear deduction rule. No data leaves your device.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    copied: 'Summary copied.',
    shared: 'Link copied.',
    copyFailed: 'Manual copy box opened.',
    csvDone: 'CSV exported.',
    undoNotice: 'Change applied. You can undo.',
    undoBtn: 'Undo',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Up to date',
    updated: 'Update ready',
    updateFailed: 'Update check failed',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite',
    corruptNotice: 'Corrupted local storage detected.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear storage only',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Unable to clear browser storage.',
    retryClear: 'Retry',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '奧地利租屋押金與 MRG § 16b 試算 (2026)',
    skipToMain: '跳至試算表',
    appName: '奧地利租屋押金 2026',
    appSub: 'MRG § 16b · OGH 6 倍上限 · 利息扣 25% KESt · 正常耗損 €0 扣款',
    langLabel: '語言',
    offlineSave: '離線版本',
    offlineTitle: '下載可完全離線使用的單檔 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: 'MRG § 16b（奧地利 2026）：OGH 最高 6 倍毛月租上限 · 強制計息專戶（25% KESt）· 正常耗損 €0 扣款',
    msRefund: '預估退還',
    msCap: '6 倍上限',
    msNetInterest: '稅後淨息',
    inputsHeading: '租金、押金、專戶利息與扣款 (2026)',
    resetBtn: '重設',
    presetStandard: '標準 3 個月 (2%)',
    presetExcess: '超收 €8,000',
    presetNormalWear: '正常耗損 €450',
    presetValidDamage: '實質損壞 €600',
    lblGrossRent: '毛月租金 Bruttomonatsmiete (€)',
    hintGrossRent: '含營運費與加值稅之毛月租金（0.01–50,000 €，勿加千分位逗號），作為 6 倍 OGH 上限基準。',
    lblDeposit: '要求或已繳押金 Kaution (€)',
    hintDeposit: '房東要求或保管之押金（0–300,000 €）。市場慣例為 3 個月，OGH 最高上限為 6 個月。',
    lblInterestRate: '年儲蓄利率 (%)',
    hintInterestRate: '依 § 16b MRG 專戶計息之年利率（0.00–20.00%）。',
    lblYearsHeld: '保管年數 (年)',
    hintYearsHeld: '押金存放於計息專戶之年數（0.00–50.00 年，可填小數如 1.50）。',
    lblClaimedDeduction: '房東主張扣款 (€)',
    hintClaimedDeduction: '退租時房東主張自押金扣除之金額（0–300,000 €）。',
    lblDeductionType: '扣款性質分類',
    dedNone: '無扣款主張',
    dedNormalWear: '正常使用耗損',
    dedBeyondWear: '超出正常耗損之損壞',
    hintDeductionType: '正常使用耗損（gewöhnliche Abnutzung）法定可扣金額為 €0；僅具憑證之過度損壞或欠租始得扣除。',
    saveToggle: '儲存在此瀏覽器',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '押金合規檢核與退還試算',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiRefund: '預估退還總額',
    kpiCap: 'OGH 法定上限 (6× 毛月租)',
    kpiNetInterest: '稅後淨利息（扣 25% KESt）',
    kpiExcess: '超收不法金額',
    breakdownHeading: '法定計算明細（MRG § 16b / OGH）',
    rowRatio: '押金倍數（毛月租 BMM）',
    rowTypical3m: '市場慣例參考（3× 毛月租）',
    rowMaxCap6m: 'OGH 最高上限（6× 毛月租）',
    rowCapStatus: '6 倍上限合規檢核',
    rowExcess: '超出 6 倍上限之不法金額',
    rowGrossInterest: '專戶稅前利息（§ 16b MRG）',
    rowKest: '資本利得稅 25% KESt',
    rowNetInterest: '歸屬房客之稅後淨利息',
    rowNormalWear: '正常耗損法定可扣金額',
    rowDisallowed: '依法駁回之不當扣款',
    rowValidDeduction: '合法損壞扣款金額',
    rowRefundTotal: '房客實領退還總額',
    valCapOk: '符合 6 倍上限',
    valCapExceeds: '超出 6 倍 OGH 上限',
    stCompliant: '符合規範：押金未超出 OGH 6 倍毛月租上限；專戶利息扣除 25% KESt 後全數歸屬房客。',
    stExcessCap: '警告（超出 OGH 上限）：押金已超過 6 倍毛月租，除非房東有特殊擔保利益，否則超出部分不具合法性。',
    stNormalWearBlocked: '扣款不合法：正常使用耗損之法定扣款為 €0.00，已全額駁回房東之不當扣款主張。',
    stValidDamageApplied: '已計入合法扣款：超出正常耗損之實質損壞金額已自退還總額中扣除。',
    stZeroDeposit: '押金為 €0.00：請輸入大於 €0.00 之押金以試算利息與退還金額。',
    errInvalidInput: '請檢查標示欄位（請輸入有效範圍內、無千分位逗號之非負數值）。',
    sourcesHeading: '法規依據（奧地利 2026）與適用範圍',
    caveatText: '本工具為離線參考試算器，依據奧地利《租賃法》MRG § 16b（獨立計息專戶、儲蓄利息課徵 25% KESt、退租即時返還）與 OGH／勞工總會（Arbeiterkammer）實務（6 倍毛月租上限、正常使用耗損 €0 扣款）編製。採單利估算且不構成正式法律意見。',
    aboutBody: '100% 本機離線運作的奧地利租屋押金試算工具（MRG § 16b）：檢核 OGH 6 倍毛月租上限、計算專戶利息並扣除 25% KESt，同時提供正常使用耗損 €0 扣款保護。所有資料皆不離開您的裝置。',
    manualCopyLabel: '剪貼簿存取受限 — 請手動選取並複製下方文字：',
    copied: '已複製試算摘要。',
    shared: '已複製分享連結。',
    copyFailed: '已開啟手動複製視窗。',
    csvDone: '已匯出 CSV 檔案。',
    undoNotice: '已套用變更，可復原。',
    undoBtn: '復原',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版',
    updated: '新版本已就緒',
    updateFailed: '檢查更新失敗',
    conflictNotice: '其他分頁已更新儲存資料。',
    reloadLatest: '重新載入',
    overwriteSaved: '覆蓋儲存',
    corruptNotice: '偵測到本機儲存資料損毀。',
    recoverDefaults: '復原處理',
    clearCorruptOnly: '僅清除儲存資料',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存資料。',
    retryClear: '重試',
    shareApp: "分享這個 App"
  }
};

function matchLanguage(tag) {
  if (!tag || typeof tag !== 'string') return null;
  const norm = tag.trim().toLowerCase();
  if (norm === 'de' || norm.startsWith('de-')) return 'de';
  if (norm === 'zh-tw' || norm === 'zh-hant' || norm.startsWith('zh-hant-') || norm === 'zh-hk') return 'zh-TW';
  if (norm === 'en' || norm.startsWith('en-')) return 'en';
  return null;
}

function detectLanguage(list) {
  if (Array.isArray(list)) {
    for (const item of list) {
      const m = matchLanguage(item);
      if (m) return m;
    }
  }
  return 'de';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module === 'object' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}
