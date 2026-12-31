'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "at-miet-kaution",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "AT",
    "jurisdiction": "Austria (MRG § 16b / OGH / Arbeiterkammer)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Österreich.gv.at & Arbeiterkammer Österreich (MRG § 16b / OGH)",
    "officialUrl": "https://www.oesterreich.gv.at/themen/bauen_und_wohnen/wohnen/3/Seite.210231.html",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Vienna",
    "sources": [
      "Österreich.gv.at — Kaution bei Mietverträgen (§ 16b MRG): mandatory separate interest-bearing escrow investment, accrued interest belongs to tenant less 25% KESt, prompt refund after lease end.",
      "Arbeiterkammer Österreich — Mietkaution: OGH upper cap of 6 gross monthly rents (3 months standard practice), zero deduction allowed for normal wear and tear (gewöhnliche Abnutzung)."
    ],
    "exclusions": [
      "Does not model annual compounding of savings interest or fluctuating bank interest rates over multi-year tenancies (uses simple annual statutory rate).",
      "Does not adjudicate disputed damage valuations, depreciation schedules (Zeitwert), or extraordinary landlord security interests above 6 gross monthly rents."
    ],
    "assumptions": [
      "All EUR amounts are rounded half-up to 2 decimal places (cents).",
      "Austrian KESt (Kapitalertragsteuer) on savings deposit interest is modeled at the statutory 25% rate for Sparbuch / bank deposit interest."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "at-mrg-16b-kaution-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "at2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "grossMonthlyRentEur",
      "type": "money",
      "min": "1",
      "max": "5000000",
      "default": "1000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "depositEur",
      "type": "money",
      "min": "0",
      "max": "30000000",
      "default": "3000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "annualInterestRatePct",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "2000",
      "default": "2.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "yearsHeld",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "5000",
      "default": "1.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "claimedDeductionEur",
      "type": "money",
      "min": "0",
      "max": "30000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "deductionType",
      "type": "enum",
      "options": [
        "none",
        "normal_wear",
        "beyond_normal_wear"
      ],
      "default": "none",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "at2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "three": "3",
      "six": "6",
      "seventyFive": "75",
      "hundred": "100",
      "oneMillion": "1000000",
      "validDeductionTypeTable": {
        "none": "1",
        "normal_wear": "1",
        "beyond_normal_wear": "1"
      },
      "deductionTypeCodeTable": {
        "none": "0",
        "normal_wear": "1",
        "beyond_normal_wear": "2"
      }
    }
  },
  "nodes": [
    {
      "id": "guardRent",
      "op": "round.clamp",
      "args": [
        "$in.grossMonthlyRentEur"
      ],
      "hardMin": "1",
      "hardMax": "5000000",
      "errorField": "grossMonthlyRentEur"
    },
    {
      "id": "guardDeposit",
      "op": "round.clamp",
      "args": [
        "$in.depositEur"
      ],
      "hardMin": "0",
      "hardMax": "30000000",
      "errorField": "depositEur"
    },
    {
      "id": "guardRate",
      "op": "round.clamp",
      "args": [
        "$in.annualInterestRatePct"
      ],
      "hardMin": "0",
      "hardMax": "2000",
      "errorField": "annualInterestRatePct"
    },
    {
      "id": "guardYears",
      "op": "round.clamp",
      "args": [
        "$in.yearsHeld"
      ],
      "hardMin": "0",
      "hardMax": "5000",
      "errorField": "yearsHeld"
    },
    {
      "id": "guardClaimedDeduction",
      "op": "round.clamp",
      "args": [
        "$in.claimedDeductionEur"
      ],
      "hardMin": "0",
      "hardMax": "30000000",
      "errorField": "claimedDeductionEur"
    },
    {
      "id": "deductionTypeValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validDeductionTypeTable",
        "$in.deductionType"
      ]
    },
    {
      "id": "guardDeductionType",
      "op": "round.clamp",
      "args": [
        "$n.deductionTypeValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "deductionType"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "typicalDepositEur",
      "op": "math.mul",
      "args": [
        "$in.grossMonthlyRentEur",
        "$p.three"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "maxDepositCapEur",
      "op": "math.mul",
      "args": [
        "$in.grossMonthlyRentEur",
        "$p.six"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "depositMonthsBps",
      "op": "math.mulDivRound",
      "args": [
        "$in.depositEur",
        "$p.hundred",
        "$in.grossMonthlyRentEur"
      ],
      "requires": [
        "$n.guardRent",
        "$n.guardDeposit"
      ]
    },
    {
      "id": "rawExcessEur",
      "op": "math.sub",
      "args": [
        "$in.depositEur",
        "$n.maxDepositCapEur"
      ],
      "requires": [
        "$n.guardDeposit"
      ]
    },
    {
      "id": "unlawfulExcessEur",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.rawExcessEur"
      ]
    },
    {
      "id": "exceedsOghCap",
      "op": "logic.gt",
      "args": [
        "$in.depositEur",
        "$n.maxDepositCapEur"
      ],
      "requires": [
        "$n.guardDeposit"
      ]
    },
    {
      "id": "rateTimesYears",
      "op": "math.mul",
      "args": [
        "$in.annualInterestRatePct",
        "$in.yearsHeld"
      ],
      "requires": [
        "$n.guardRate",
        "$n.guardYears"
      ]
    },
    {
      "id": "grossInterestEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.depositEur",
        "$n.rateTimesYears",
        "$p.oneMillion"
      ],
      "requires": [
        "$n.guardDeposit"
      ]
    },
    {
      "id": "netInterestEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.grossInterestEur",
        "$p.seventyFive",
        "$p.hundred"
      ]
    },
    {
      "id": "kestTaxEur",
      "op": "math.sub",
      "args": [
        "$n.grossInterestEur",
        "$n.netInterestEur"
      ]
    },
    {
      "id": "grossRefundBeforeDeductionEur",
      "op": "math.add",
      "args": [
        "$in.depositEur",
        "$n.netInterestEur"
      ],
      "requires": [
        "$n.guardDeposit"
      ]
    },
    {
      "id": "deductionTypeCode",
      "op": "lookup.exact",
      "args": [
        "$p.deductionTypeCodeTable",
        "$in.deductionType"
      ],
      "requires": [
        "$n.guardDeductionType"
      ]
    },
    {
      "id": "isNormalWear",
      "op": "logic.eq",
      "args": [
        "$n.deductionTypeCode",
        "$p.one"
      ]
    },
    {
      "id": "isBeyondNormalWear",
      "op": "logic.eq",
      "args": [
        "$n.deductionTypeCode",
        "$p.two"
      ]
    },
    {
      "id": "normalWearDeductionEur",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "cappedClaimedDeduction",
      "op": "math.min",
      "args": [
        "$in.claimedDeductionEur",
        "$n.grossRefundBeforeDeductionEur"
      ],
      "requires": [
        "$n.guardClaimedDeduction"
      ]
    },
    {
      "id": "validDeductionEur",
      "op": "logic.if",
      "args": [
        "$n.isBeyondNormalWear",
        "$n.cappedClaimedDeduction",
        "$n.zeroVal"
      ]
    },
    {
      "id": "disallowedDeductionEur",
      "op": "logic.if",
      "args": [
        "$n.isNormalWear",
        "$in.claimedDeductionEur",
        "$n.zeroVal"
      ],
      "requires": [
        "$n.guardClaimedDeduction"
      ]
    },
    {
      "id": "refundTotalEur",
      "op": "math.sub",
      "args": [
        "$n.grossRefundBeforeDeductionEur",
        "$n.validDeductionEur"
      ]
    }
  ],
  "outputs": [
    {
      "id": "typicalDepositEur",
      "ref": "$n.typicalDepositEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "maxDepositCapEur",
      "ref": "$n.maxDepositCapEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "depositMonthsBps",
      "ref": "$n.depositMonthsBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "unlawfulExcessEur",
      "ref": "$n.unlawfulExcessEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "exceedsOghCap",
      "ref": "$n.exceedsOghCap",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "grossInterestEur",
      "ref": "$n.grossInterestEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "kestTaxEur",
      "ref": "$n.kestTaxEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "netInterestEur",
      "ref": "$n.netInterestEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "normalWearDeductionEur",
      "ref": "$n.normalWearDeductionEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "validDeductionEur",
      "ref": "$n.validDeductionEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "disallowedDeductionEur",
      "ref": "$n.disallowedDeductionEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "refundTotalEur",
      "ref": "$n.refundTotalEur",
      "type": "money",
      "primary": true
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
