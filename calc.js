'use strict';

// Austria Tenancy Audit Engine:
// 1. Kaution (§ 16b MRG & OGH 3–6 Bruttomonatsmieten ceiling)
// 2. Bestellerprinzip (§ 17a MakG, effective 2023-07-01 & IMV § 20 caps)
// 3. MRG Richtwertmiete & Betriebskosten (§§ 16, 21 MRG, 5. MILG / MieWeG)
// All monetary calculations use integer Euro cents to prevent rounding drift.
// All statutory dates use Date.UTC() to prevent DST ±1 day errors.

const LAW_META = Object.freeze({
  region: 'AT',
  taxYear: '2025-2026',
  effectiveFrom: '2026-04-01',
  reviewDue: '2027-04-01',
  authority: 'BMJ / Statistik Austria (§§ 16, 16b, 21 MRG, § 17a MakG, 5. MILG)',
  officialUrl: 'https://www.oesterreich.gv.at/themen/bauen_und_wohnen/wohnen/3.html'
});

const MAX_CENTS = 1_000_000_000; // €10,000,000.00
const MAX_SQM = 2000;

// Official Austrian Richtwerte in integer Euro cents per m² Nutzfläche/month.
// 2026_04 reflects 5. MILG (+1% statutory cap effective 2026-04-01).
// 2023_04 reflects the 2023-04-01 to 2026-03-31 period.
const RICHTWERTE_CENTS = Object.freeze({
  '2026_04': Object.freeze({
    W: 674,
    B: 615,
    K: 789,
    NOE: 692,
    OOE: 730,
    S: 931,
    ST: 930,
    T: 822,
    V: 1035
  }),
  '2023_04': Object.freeze({
    W: 667,
    B: 609,
    K: 781,
    NOE: 685,
    OOE: 723,
    S: 922,
    ST: 921,
    T: 814,
    V: 1025
  })
});

const BUNDESLAENDER = Object.freeze(['W', 'B', 'K', 'NOE', 'OOE', 'S', 'ST', 'T', 'V']);

const DEFAULT_STATE = Object.freeze({
  netRentEur: '320,00',
  bkEur: '165,00',
  heatingEur: '0,00',
  vatRatePct: 10,
  kautionDemandedEur: '1500,00',
  hasSeparateAccount: true,
  whoOrdered: 'landlord',
  wasAdvertised: true,
  economicTie: false,
  leaseTermType: 'up_to_3y',
  brokerDemandedEur: '0,00',
  mrgScope: 'voll',
  bundesland: 'W',
  richtwertPeriod: '2026_04',
  areaSqm: '65',
  isFixedTerm: true,
  adjEurPerSqm: '0,00',
  bkYear: 2025,
  bkBilledEur: '1980,00',
  bkPrepaidEur: '1980,00',
  checks: {
    depositReceipt: true,
    moveInPhotos: true,
    brokerDoc: true,
    energyCert: true,
    writtenFixedTerm: true,
    bkReceipts: false
  }
});

function parseEurToCents(raw, fallback = 0, minCents = 0) {
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw)) return fallback;
    return Math.min(MAX_CENTS, Math.max(minCents, Math.round(raw * 100)));
  }
  const str = String(raw ?? '').trim().replace(/€/g, '').replace(/\s+/g, '');
  if (!str) return fallback;
  let normalized = str;
  const hasComma = normalized.includes(',');
  const hasDot = normalized.includes('.');
  if (hasComma && hasDot) {
    if (normalized.lastIndexOf(',') > normalized.lastIndexOf('.')) {
      normalized = normalized.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = normalized.replace(/,/g, '');
    }
  } else if (hasComma) {
    normalized = normalized.replace(',', '.');
  }
  const num = Number(normalized);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(MAX_CENTS, Math.max(minCents, Math.round(num * 100)));
}

function parseSqm(raw, fallback = 65) {
  const str = String(raw ?? '').trim().replace(',', '.');
  if (!str) return fallback;
  const num = Number(str);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(MAX_SQM, Math.max(1, Math.round(num * 100) / 100));
}

function formatCents(cents, lang = 'de') {
  const safe = Number.isFinite(cents) ? Math.round(cents) : 0;
  const abs = Math.abs(safe);
  const euros = Math.floor(abs / 100);
  const rem = String(abs % 100).padStart(2, '0');
  const sign = safe < 0 ? '−' : '';
  const grouped = String(euros).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'de' ? '.' : ',');
  return lang === 'de' ? `${sign}${grouped},${rem} €` : `${sign}€${grouped}.${rem}`;
}

function isLawReviewDue(now = new Date()) {
  const d = now instanceof Date ? now : new Date(now);
  if (Number.isNaN(d.getTime())) return false;
  const todayUtc = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const [y, m, day] = LAW_META.reviewDue.split('-').map(Number);
  const dueUtc = Date.UTC(y, m - 1, day);
  return todayUtc > dueUtc;
}

function normalizeInput(input = {}) {
  const netRentCents = parseEurToCents(input.netRentEur, 0, 0);
  const bkCents = parseEurToCents(input.bkEur, 0, 0);
  const heatingCents = parseEurToCents(input.heatingEur, 0, 0);
  const vatRatePct = Number(input.vatRatePct) === 0 ? 0 : 10;
  const kautionDemandedCents = parseEurToCents(input.kautionDemandedEur, 0, 0);
  const hasSeparateAccount = input.hasSeparateAccount !== false;
  const whoOrdered = input.whoOrdered === 'tenant_unadvertised' ? 'tenant_unadvertised' : 'landlord';
  const wasAdvertised = Boolean(input.wasAdvertised);
  const economicTie = Boolean(input.economicTie);
  const leaseTermType = input.leaseTermType === 'indefinite_or_over3y' ? 'indefinite_or_over3y' : 'up_to_3y';
  const brokerDemandedCents = parseEurToCents(input.brokerDemandedEur, 0, 0);
  const mrgScope = input.mrgScope === 'teil_frei' ? 'teil_frei' : 'voll';
  const bundesland = BUNDESLAENDER.includes(input.bundesland) ? input.bundesland : 'W';
  const richtwertPeriod = Object.hasOwn(RICHTWERTE_CENTS, input.richtwertPeriod) ? input.richtwertPeriod : '2026_04';
  const areaSqm = parseSqm(input.areaSqm, 65);
  const isFixedTerm = Boolean(input.isFixedTerm);
  const adjCentsPerSqm = parseEurToCents(input.adjEurPerSqm, 0, -2000);
  const rawYear = Number(input.bkYear);
  const bkYear = Number.isInteger(rawYear) && rawYear >= 2018 && rawYear <= 2035 ? rawYear : 2025;
  const bkBilledCents = parseEurToCents(input.bkBilledEur, 0, 0);
  const bkPrepaidCents = parseEurToCents(input.bkPrepaidEur, 0, 0);

  return {
    netRentCents,
    bkCents,
    heatingCents,
    vatRatePct,
    kautionDemandedCents,
    hasSeparateAccount,
    whoOrdered,
    wasAdvertised,
    economicTie,
    leaseTermType,
    brokerDemandedCents,
    mrgScope,
    bundesland,
    richtwertPeriod,
    areaSqm,
    isFixedTerm,
    adjCentsPerSqm,
    bkYear,
    bkBilledCents,
    bkPrepaidCents
  };
}

function evaluateTenancy(rawInput = {}, now = new Date()) {
  const cfg = normalizeInput(rawInput);

  // 1. Gross Monthly Rent (Bruttomonatsmiete) in exact integer cents
  const rentBkVatCents = Math.round((cfg.netRentCents + cfg.bkCents) * cfg.vatRatePct / 100);
  const heatingVatCents = Math.round(cfg.heatingCents * 20 / 100);
  const totalVatCents = rentBkVatCents + heatingVatCents;
  const grossRentCents = cfg.netRentCents + cfg.bkCents + cfg.heatingCents + totalVatCents;

  // 2. Kaution (§ 16b MRG & OGH 3–6 Bruttomonatsmieten)
  const standard3BmmCents = grossRentCents * 3;
  const oghMax6BmmCents = grossRentCents * 6;
  const kautionMonths = grossRentCents > 0 ? cfg.kautionDemandedCents / grossRentCents : 0;
  const excessOver3Cents = Math.max(0, cfg.kautionDemandedCents - standard3BmmCents);
  const excessOver6Cents = Math.max(0, cfg.kautionDemandedCents - oghMax6BmmCents);
  let kautionStatus = 'ok';
  if (grossRentCents === 0 && cfg.kautionDemandedCents > 0) {
    kautionStatus = 'violation';
  } else if (cfg.kautionDemandedCents > oghMax6BmmCents) {
    kautionStatus = 'violation';
  } else if (cfg.kautionDemandedCents > standard3BmmCents || !cfg.hasSeparateAccount) {
    kautionStatus = 'warn';
  }

  // 3. Bestellerprinzip (§ 17a MakG) & IMV § 20 cap
  const tenantBrokerExempt = cfg.whoOrdered === 'landlord' || cfg.wasAdvertised || cfg.economicTie;
  const imvMonths = cfg.leaseTermType === 'up_to_3y' ? 1 : 2;
  const commissionBaseCents = cfg.netRentCents + cfg.bkCents;
  const legalMaxBrokerCents = tenantBrokerExempt
    ? 0
    : Math.round(commissionBaseCents * imvMonths * 120 / 100);
  const unlawfulBrokerCents = Math.max(0, cfg.brokerDemandedCents - legalMaxBrokerCents);
  const brokerStatus = cfg.brokerDemandedCents > legalMaxBrokerCents ? 'violation' : 'ok';

  // 4. MRG Richtwertmiete (§ 16 MRG, § 16 Abs 7 Befristungsabschlag, 5. MILG)
  const baseRateCentsPerSqm = RICHTWERTE_CENTS[cfg.richtwertPeriod][cfg.bundesland];
  const effectiveRateCentsPerSqm = Math.max(0, baseRateCentsPerSqm + cfg.adjCentsPerSqm);
  const rawRichtwertCents = Math.round(effectiveRateCentsPerSqm * cfg.areaSqm);
  const befristungDiscountCents = cfg.isFixedTerm ? Math.round(rawRichtwertCents * 25 / 100) : 0;
  const legalRichtwertLimitCents = rawRichtwertCents - befristungDiscountCents;
  const mrgOverchargeMonthlyCents = cfg.mrgScope === 'voll'
    ? Math.max(0, cfg.netRentCents - legalRichtwertLimitCents)
    : 0;
  const mrgStatus = cfg.mrgScope !== 'voll'
    ? 'exempt'
    : (cfg.netRentCents > legalRichtwertLimitCents ? 'violation' : 'ok');

  // 5. Operating Costs (§ 21 MRG) Date.UTC() deadline & delta
  const d = now instanceof Date ? now : new Date(now);
  const todayUtcMs = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const bkDueUtcMs = Date.UTC(cfg.bkYear + 1, 5, 30); // June 30
  const bkForfeitUtcMs = Date.UTC(cfg.bkYear + 1, 11, 31); // Dec 31
  const daysToBkDue = Math.round((bkDueUtcMs - todayUtcMs) / 86400000);
  const daysToBkForfeit = Math.round((bkForfeitUtcMs - todayUtcMs) / 86400000);
  const bkDeltaCents = cfg.bkBilledCents - cfg.bkPrepaidCents;

  // Overall status
  let overallStatus = 'ok';
  if (kautionStatus === 'violation' || brokerStatus === 'violation' || mrgStatus === 'violation') {
    overallStatus = 'violation';
  } else if (kautionStatus === 'warn') {
    overallStatus = 'warn';
  }

  return {
    lawMeta: LAW_META,
    reviewDue: isLawReviewDue(d),
    config: cfg,
    rent: {
      netRentCents: cfg.netRentCents,
      bkCents: cfg.bkCents,
      heatingCents: cfg.heatingCents,
      rentBkVatCents,
      heatingVatCents,
      totalVatCents,
      grossRentCents
    },
    kaution: {
      demandedCents: cfg.kautionDemandedCents,
      standard3BmmCents,
      oghMax6BmmCents,
      months: kautionMonths,
      excessOver3Cents,
      excessOver6Cents,
      hasSeparateAccount: cfg.hasSeparateAccount,
      status: kautionStatus
    },
    broker: {
      tenantExempt: tenantBrokerExempt,
      imvMonths,
      legalMaxCents: legalMaxBrokerCents,
      demandedCents: cfg.brokerDemandedCents,
      unlawfulCents: unlawfulBrokerCents,
      status: brokerStatus
    },
    mrg: {
      scope: cfg.mrgScope,
      bundesland: cfg.bundesland,
      period: cfg.richtwertPeriod,
      baseRateCentsPerSqm,
      effectiveRateCentsPerSqm,
      rawRichtwertCents,
      befristungDiscountCents,
      legalLimitCents: legalRichtwertLimitCents,
      overchargeMonthlyCents: mrgOverchargeMonthlyCents,
      overchargeAnnualCents: mrgOverchargeMonthlyCents * 12,
      status: mrgStatus
    },
    bkAudit: {
      year: cfg.bkYear,
      dueIso: `${cfg.bkYear + 1}-06-30`,
      forfeitIso: `${cfg.bkYear + 1}-12-31`,
      daysToDue: daysToBkDue,
      daysToForfeit: daysToBkForfeit,
      billedCents: cfg.bkBilledCents,
      prepaidCents: cfg.bkPrepaidCents,
      deltaCents: bkDeltaCents
    },
    summary: {
      overallStatus,
      immediateOverchargeCents: excessOver6Cents + unlawfulBrokerCents,
      annualMrgOverchargeCents: mrgOverchargeMonthlyCents * 12
    }
  };
}

const ATTenancyCalc = {
  LAW_META,
  RICHTWERTE_CENTS,
  BUNDESLAENDER,
  DEFAULT_STATE,
  parseEurToCents,
  parseSqm,
  formatCents,
  isLawReviewDue,
  normalizeInput,
  evaluateTenancy
};

if (typeof module !== 'undefined') {
  module.exports = ATTenancyCalc;
}
