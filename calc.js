/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.atMietKautionCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('at-miet-kaution: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "at-mrg-16b-kaution-2026",
    region: "AT",
    taxYear: 2026,
    effectiveFrom: "2026-01-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "Österreich.gv.at & Arbeiterkammer Österreich (MRG § 16b / OGH)",
    officialUrl: "https://www.oesterreich.gv.at/themen/bauen_und_wohnen/wohnen/3/Seite.210231.html",
    currency: "EUR",
    timeZone: "Europe/Vienna"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'at-miet-kaution-state-v2',
    mirrorV2: 'at-miet-kaution-mirror-v2',
    optIn: 'at-miet-kaution-optin-v2',
    optInGen: 'at-miet-kaution-optingen-v2',
    lang: 'at-miet-kaution-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "grossMonthlyRentEur": "1000.00",
  "depositEur": "3000.00",
  "annualInterestRatePct": "2.00",
  "yearsHeld": "1.00",
  "claimedDeductionEur": "0.00",
  "deductionType": "none"
});

  const PRESETS = Object.freeze({
  "standard3m": {
    "grossMonthlyRentEur": "1000.00",
    "depositEur": "3000.00",
    "annualInterestRatePct": "2.00",
    "yearsHeld": "1.00",
    "claimedDeductionEur": "0.00",
    "deductionType": "none"
  },
  "excessCap": {
    "grossMonthlyRentEur": "1200.00",
    "depositEur": "8000.00",
    "annualInterestRatePct": "1.50",
    "yearsHeld": "2.00",
    "claimedDeductionEur": "0.00",
    "deductionType": "none"
  },
  "normalWear": {
    "grossMonthlyRentEur": "1000.00",
    "depositEur": "3000.00",
    "annualInterestRatePct": "2.00",
    "yearsHeld": "3.00",
    "claimedDeductionEur": "450.00",
    "deductionType": "normal_wear"
  },
  "validDamage": {
    "grossMonthlyRentEur": "1500.00",
    "depositEur": "4500.00",
    "annualInterestRatePct": "2.50",
    "yearsHeld": "4.00",
    "claimedDeductionEur": "600.00",
    "deductionType": "beyond_normal_wear"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeAtMietKaution: evaluate,
    evaluateRuntimeWithDrafts
  });
});
