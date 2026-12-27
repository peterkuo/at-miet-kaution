'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'at-miet-kaution.language';
const stateStorageKey = 'at-miet-kaution.state';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

let toastTimer = 0;
let undoSnapshot = null;

const {
  formatCents: fmtCents,
  evaluateTenancy: evalTenancy
} = ATTenancyCalc;

function cloneDefaultState() {
  return {
    ...DEFAULT_STATE,
    checks: { ...DEFAULT_STATE.checks }
  };
}

function loadSavedState() {
  const base = cloneDefaultState();
  try {
    const raw = localStorage.getItem(stateStorageKey);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      ...base,
      ...parsed,
      checks: { ...base.checks, ...(parsed.checks || {}) }
    };
  } catch {
    return base;
  }
}

let state = loadSavedState();
let activeTab = 'kaution';
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function saveState() {
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify(state));
  } catch {}
}

function showToast(message, undoState = null, durationMs = 2600) {
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  undoSnapshot = undoState ? JSON.parse(JSON.stringify(undoState)) : null;
  const effectiveDuration = undoSnapshot && durationMs < 4000 ? 4000 : durationMs;
  toastText.textContent = String(message ?? '');
  if (undoBtn) undoBtn.hidden = !undoSnapshot;
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    undoSnapshot = null;
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, effectiveDuration);
}

if (undoBtn) {
  undoBtn.onclick = () => {
    if (!undoSnapshot) return;
    state = undoSnapshot;
    undoSnapshot = null;
    undoBtn.hidden = true;
    clearTimeout(toastTimer);
    toast.classList.remove('show');
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    syncInputsFromState();
    saveState();
    render();
  };
}

el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function setPressed(id, pressed) {
  const node = el(id);
  if (node) node.setAttribute('aria-pressed', pressed ? 'true' : 'false');
}

function syncInputsFromState() {
  el('netRentEur').value = state.netRentEur;
  el('bkEur').value = state.bkEur;
  el('heatingEur').value = state.heatingEur;
  el('kautionDemandedEur').value = state.kautionDemandedEur;
  el('hasSeparateAccount').checked = Boolean(state.hasSeparateAccount);
  el('brokerDemandedEur').value = state.brokerDemandedEur;
  el('wasAdvertised').checked = Boolean(state.wasAdvertised);
  el('economicTie').checked = Boolean(state.economicTie);
  el('bundesland').value = state.bundesland;
  el('richtwertPeriod').value = state.richtwertPeriod;
  el('areaSqm').value = state.areaSqm;
  el('isFixedTerm').checked = Boolean(state.isFixedTerm);
  el('adjEurPerSqm').value = state.adjEurPerSqm;
  el('bkYear').value = String(state.bkYear);
  el('bkBilledEur').value = state.bkBilledEur;
  el('bkPrepaidEur').value = state.bkPrepaidEur;

  setPressed('vat10Btn', Number(state.vatRatePct) !== 0);
  setPressed('vat0Btn', Number(state.vatRatePct) === 0);
  setPressed('orderLandlordBtn', state.whoOrdered !== 'tenant_unadvertised');
  setPressed('orderTenantBtn', state.whoOrdered === 'tenant_unadvertised');
  setPressed('termUpTo3yBtn', state.leaseTermType !== 'indefinite_or_over3y');
  setPressed('termOver3yBtn', state.leaseTermType === 'indefinite_or_over3y');
  setPressed('scopeVollBtn', state.mrgScope !== 'teil_frei');
  setPressed('scopeTeilBtn', state.mrgScope === 'teil_frei');

  for (const key of Object.keys(DEFAULT_STATE.checks)) {
    const id = 'chk' + key[0].toUpperCase() + key.slice(1);
    const box = el(id);
    if (box) box.checked = Boolean(state.checks[key]);
  }
}

function setStatusClass(node, status) {
  if (!node) return;
  node.classList.remove('is-ok', 'is-warn', 'is-violation', 'is-muted');
  if (status === 'violation') node.classList.add('is-violation');
  else if (status === 'warn') node.classList.add('is-warn');
  else if (status === 'muted') node.classList.add('is-muted');
  else node.classList.add('is-ok');
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = evalTenancy(state, new Date());

  // Review due yellow banner (R130)
  const banner = el('lawReviewBanner');
  if (banner) banner.hidden = !res.reviewDue;

  // Overall status
  const statusText = res.summary.overallStatus === 'violation'
    ? t.statusViolation
    : (res.summary.overallStatus === 'warn' ? t.statusWarn : t.statusOk);

  const badge = el('verdictBadge');
  badge.textContent = statusText;
  setStatusClass(badge, res.summary.overallStatus);

  const stripStatus = el('stripStatus');
  stripStatus.textContent = statusText;
  setStatusClass(stripStatus, res.summary.overallStatus);

  // KPIs
  const grossStr = fmtCents(res.rent.grossRentCents, code);
  const bmmStr = `${res.kaution.months.toFixed(2)} ${t.bmmUnit}`;
  el('kpiGrossVal').textContent = grossStr;
  el('stripGross').textContent = grossStr;
  el('kpiKautionVal').textContent = bmmStr;
  el('stripKaution').textContent = bmmStr;
  el('kpiBrokerVal').textContent = fmtCents(res.broker.legalMaxCents, code);
  el('kpiRichtwertVal').textContent = res.mrg.scope === 'voll'
    ? fmtCents(res.mrg.legalLimitCents, code)
    : t.freeRentLabel;

  // Audit breakdown rows
  const kautionRow = el('auditKautionRow');
  setStatusClass(kautionRow, res.kaution.status);
  let kMsg = t.detailKautionOk;
  if (res.kaution.status === 'violation') {
    kMsg = `${t.detailKautionViolation} (+${fmtCents(res.kaution.excessOver6Cents, code)})`;
  } else if (res.kaution.status === 'warn') {
    kMsg = t.detailKautionWarn;
  }
  el('auditKautionText').textContent = kMsg;

  const brokerRow = el('auditBrokerRow');
  setStatusClass(brokerRow, res.broker.status);
  el('auditBrokerText').textContent = res.broker.status === 'violation'
    ? `${t.detailBrokerViolation} (+${fmtCents(res.broker.unlawfulCents, code)})`
    : t.detailBrokerOk;

  const mrgRow = el('auditMrgRow');
  setStatusClass(mrgRow, res.mrg.status === 'exempt' ? 'muted' : res.mrg.status);
  el('auditMrgText').textContent = res.mrg.status === 'exempt'
    ? t.detailMrgExempt
    : (res.mrg.status === 'violation'
      ? `${t.detailMrgViolation} (+${fmtCents(res.mrg.overchargeMonthlyCents, code)}${t.perMonthShort})`
      : t.detailMrgOk);

  const bkRow = el('auditBkRow');
  setStatusClass(bkRow, 'muted');
  const deadlineStr = t.bkDeadlineNote
    .replace('{due}', res.bkAudit.dueIso)
    .replace('{forfeit}', res.bkAudit.forfeitIso);
  const deltaStr = res.bkAudit.deltaCents > 0
    ? t.bkDeltaOver.replace('{amt}', fmtCents(res.bkAudit.deltaCents, code))
    : (res.bkAudit.deltaCents < 0
      ? t.bkDeltaCredit.replace('{amt}', fmtCents(Math.abs(res.bkAudit.deltaCents), code))
      : '');
  el('auditBkText').textContent = deltaStr ? `${deadlineStr} ${deltaStr}` : deadlineStr;

  // Checklist score
  const checkKeys = Object.keys(DEFAULT_STATE.checks);
  const doneCount = checkKeys.filter(k => Boolean(state.checks[k])).length;
  el('checklistScore').textContent = `${doneCount} / ${checkKeys.length}`;

  // Print sheet sync
  const printRows = [
    [t.verdictTitle, statusText],
    [t.kpiGrossRent, grossStr],
    [t.kautionDemandedLabel, `${fmtCents(res.kaution.demandedCents, code)} (${bmmStr})`],
    [t.brokerDemandedLabel, `${fmtCents(res.broker.demandedCents, code)} (Max: ${fmtCents(res.broker.legalMaxCents, code)})`],
    [t.bundeslandLabel, t['st' + res.mrg.bundesland]],
    [t.kpiRichtwert, res.mrg.scope === 'voll' ? fmtCents(res.mrg.legalLimitCents, code) : t.freeRentLabel],
    [t.bkYearLabel, `${res.bkAudit.year} (${res.bkAudit.dueIso})`]
  ];
  const tbody = el('printTableBody');
  if (tbody) {
    tbody.replaceChildren(...printRows.map(([k, v]) => {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      const td = document.createElement('td');
      th.textContent = k;
      td.textContent = v;
      tr.append(th, td);
      return tr;
    }));
  }
  const printList = el('printChecklist');
  if (printList) {
    printList.replaceChildren(...checkKeys.map(k => {
      const li = document.createElement('li');
      const labelKey = 'chk' + k[0].toUpperCase() + k.slice(1);
      li.textContent = `${state.checks[k] ? '[OK]' : '[ ]'} ${t[labelKey]}`;
      return li;
    }));
  }
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (t[key] !== undefined) node.textContent = t[key];
  }
  for (const st of ATTenancyCalc.BUNDESLAENDER) {
    const opt = el('bundesland')?.querySelector(`option[value="${st}"]`);
    if (opt && t['st' + st]) opt.textContent = t['st' + st];
  }
  const lawLine = el('lawMetaLine');
  if (lawLine) {
    lawLine.textContent = `${LAW_META.region} · ${LAW_META.taxYear} · ${LAW_META.authority}`;
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'at-miet-kaution', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

function switchTab(tab) {
  activeTab = tab;
  const map = {
    kaution: ['tabKaution', 'panelKaution'],
    mrg: ['tabMrg', 'panelMrg'],
    report: ['tabReport', 'panelReport']
  };
  for (const [key, [tabId, panelId]] of Object.entries(map)) {
    const active = key === tab;
    const tBtn = el(tabId);
    const pSec = el(panelId);
    if (tBtn) tBtn.setAttribute('aria-selected', active ? 'true' : 'false');
    if (pSec) pSec.classList.toggle('is-active', active);
  }
}

el('tabKaution').onclick = () => switchTab('kaution');
el('tabMrg').onclick = () => switchTab('mrg');
el('tabReport').onclick = () => switchTab('report');

// Input bindings
const textBindings = [
  ['netRentEur', 'netRentEur'],
  ['bkEur', 'bkEur'],
  ['heatingEur', 'heatingEur'],
  ['kautionDemandedEur', 'kautionDemandedEur'],
  ['brokerDemandedEur', 'brokerDemandedEur'],
  ['areaSqm', 'areaSqm'],
  ['adjEurPerSqm', 'adjEurPerSqm'],
  ['bkBilledEur', 'bkBilledEur'],
  ['bkPrepaidEur', 'bkPrepaidEur']
];

for (const [domId, field] of textBindings) {
  const input = el(domId);
  if (input) {
    input.oninput = () => {
      state[field] = input.value;
      saveState();
      render();
    };
  }
}

el('bkYear').oninput = () => {
  state.bkYear = Number(el('bkYear').value) || 2025;
  saveState();
  render();
};

el('bundesland').onchange = () => {
  state.bundesland = el('bundesland').value;
  saveState();
  render();
};

el('richtwertPeriod').onchange = () => {
  state.richtwertPeriod = el('richtwertPeriod').value;
  saveState();
  render();
};

for (const [domId, field] of [
  ['hasSeparateAccount', 'hasSeparateAccount'],
  ['wasAdvertised', 'wasAdvertised'],
  ['economicTie', 'economicTie'],
  ['isFixedTerm', 'isFixedTerm']
]) {
  el(domId).onchange = () => {
    state[field] = el(domId).checked;
    saveState();
    render();
  };
}

for (const key of Object.keys(DEFAULT_STATE.checks)) {
  const id = 'chk' + key[0].toUpperCase() + key.slice(1);
  el(id).onchange = () => {
    state.checks[key] = el(id).checked;
    saveState();
    render();
  };
}

el('vat10Btn').onclick = () => {
  state.vatRatePct = 10;
  syncInputsFromState();
  saveState();
  render();
};
el('vat0Btn').onclick = () => {
  state.vatRatePct = 0;
  syncInputsFromState();
  saveState();
  render();
};

el('orderLandlordBtn').onclick = () => {
  state.whoOrdered = 'landlord';
  syncInputsFromState();
  saveState();
  render();
};
el('orderTenantBtn').onclick = () => {
  state.whoOrdered = 'tenant_unadvertised';
  syncInputsFromState();
  saveState();
  render();
};

el('termUpTo3yBtn').onclick = () => {
  state.leaseTermType = 'up_to_3y';
  syncInputsFromState();
  saveState();
  render();
};
el('termOver3yBtn').onclick = () => {
  state.leaseTermType = 'indefinite_or_over3y';
  syncInputsFromState();
  saveState();
  render();
};

el('scopeVollBtn').onclick = () => {
  state.mrgScope = 'voll';
  syncInputsFromState();
  saveState();
  render();
};
el('scopeTeilBtn').onclick = () => {
  state.mrgScope = 'teil_frei';
  syncInputsFromState();
  saveState();
  render();
};

el('loadSampleBtn').onclick = () => {
  const prev = JSON.parse(JSON.stringify(state));
  state = {
    ...cloneDefaultState(),
    netRentEur: '980,00',
    bkEur: '190,00',
    heatingEur: '0,00',
    vatRatePct: 10,
    kautionDemandedEur: '8200,00',
    hasSeparateAccount: false,
    whoOrdered: 'landlord',
    wasAdvertised: true,
    economicTie: false,
    leaseTermType: 'up_to_3y',
    brokerDemandedEur: '1404,00',
    mrgScope: 'voll',
    bundesland: 'W',
    richtwertPeriod: '2026_04',
    areaSqm: '62',
    isFixedTerm: true,
    adjEurPerSqm: '0,00',
    bkYear: 2025,
    bkBilledEur: '2450,00',
    bkPrepaidEur: '2280,00',
    checks: {
      depositReceipt: false,
      moveInPhotos: true,
      brokerDoc: false,
      energyCert: false,
      writtenFixedTerm: true,
      bkReceipts: false
    }
  };
  syncInputsFromState();
  saveState();
  render();
  showToast(messages[currentLang()].sampleLoaded, prev);
};

el('resetBtn').onclick = () => {
  const prev = JSON.parse(JSON.stringify(state));
  state = cloneDefaultState();
  syncInputsFromState();
  saveState();
  render();
  showToast(messages[currentLang()].resetToast, prev);
};

el('printBtn').onclick = () => {
  if (typeof window.print === 'function') window.print();
};

function sanitizeCsvCell(value) {
  const str = String(value ?? '');
  const escaped = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${escaped.replace(/"/g, '""')}"`;
}

el('csvBtn').onclick = () => {
  const code = currentLang();
  const t = messages[code];
  const res = evalTenancy(state, new Date());
  const rows = [
    ['Metric', 'Value', 'Legal Reference'],
    [t.kpiGrossRent, fmtCents(res.rent.grossRentCents, code), 'HMZ + BK + USt'],
    [t.kautionDemandedLabel, fmtCents(res.kaution.demandedCents, code), `§ 16b MRG (${res.kaution.months.toFixed(2)} BMM)`],
    [t.kpiBroker, fmtCents(res.broker.legalMaxCents, code), '§ 17a MakG / IMV § 20'],
    [t.brokerDemandedLabel, fmtCents(res.broker.demandedCents, code), res.broker.status],
    [t.kpiRichtwert, res.mrg.scope === 'voll' ? fmtCents(res.mrg.legalLimitCents, code) : t.freeRentLabel, '§ 16 MRG / 5. MILG'],
    [t.bkYearLabel, `${res.bkAudit.year} (Due ${res.bkAudit.dueIso})`, '§ 21 Abs 3 MRG']
  ];
  const csv = '\uFEFF' + rows.map(r => r.map(sanitizeCsvCell).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('download', 'at-miet-kaution-audit.csv');
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t.csvExported);
};

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langStorageKey, choice);
    else localStorage.removeItem(langStorageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();
document.addEventListener('keydown', e => {
  if (e.key !== '?' || e.ctrlKey || e.metaKey || e.altKey || dialog.open) return;
  const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
  e.preventDefault();
  dialog.showModal();
});

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

syncInputsFromState();
translate();
