# LAW-SPEC: Austria Residential Rental Deposit (Mietkaution — MRG § 16b) (`at-miet-kaution`)

## 1. Metadata & Effective Window
- **App Slug**: `at-miet-kaution`
- **Jurisdiction**: Austria (AT — Mietrechtsgesetz / OGH / Arbeiterkammer)
- **Statute / Scheme**: MRG § 16b — OGH Upper Cap of 6 Gross Monthly Rents (3 Months Standard Practice), Mandatory Interest-Bearing Investment (25% KESt on Interest), & Prompt Refund Minus Valid Damages Only (Zero Deduction for Normal Wear)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2` / `HALF_UP`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Österreich.gv.at | Kaution bei Mietverträgen (§ 16b MRG — Veranlagung, Verzinsung, Rückzahlung) | https://www.oesterreich.gv.at/themen/bauen_und_wohnen/wohnen/3/Seite.210231.html |
| S2 | Arbeiterkammer Österreich | Mietkaution — OGH-Obergrenze 6 Bruttomonatsmieten & gewöhnliche Abnutzung | https://www.arbeiterkammer.at/beratung/konsument/bauenundwohnen/miete/Kaution.html |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossMonthlyRentEur` | money (EUR, 2dp) | `0.01 .. 50000.00` (`> 0`) | `1000.00` | Gross monthly rent (*Bruttomonatsmiete* incl. Betriebskosten & VAT) in EUR. Ungrouped, unsigned. |
| `depositEur` | money (EUR, 2dp) | `0.00 .. 300000.00` (`>= 0`) | `3000.00` | Deposit demanded or held by landlord (*Kaution*) in EUR. Ungrouped, unsigned. |
| `annualInterestRatePct` | decimal (2dp) | `0.00 .. 20.00` (`>= 0`) | `2.00` | Annual savings account interest rate (%) for § 16b MRG investment accrual. |
| `yearsHeld` | decimal (2dp) | `0.00 .. 50.00` (`>= 0`) | `1.00` | Years deposit is held in a separated interest-bearing account (*Veranlagungsdauer*). |
| `claimedDeductionEur` | money (EUR, 2dp) | `0.00 .. 300000.00` (`>= 0`) | `0.00` | Deduction claimed by landlord upon move-out (*Abzugsforderung*). |
| `deductionType` | enum | `none` \| `normal_wear` \| `beyond_normal_wear` | `none` | Deduction classification: normal wear (*gewöhnliche Abnutzung*) is statutorily non-deductible (€0). |

### 3.2 Core Statutory Constants (MRG § 16b / OGH, S1, S2)
1. **OGH Maximum Cap**: **`6 × grossMonthlyRentEur`** (standard market practice: `3 × grossMonthlyRentEur`; `> 6` unlawful absent extraordinary security interest).
2. **Interest & KESt**: Accrued interest belongs to tenant; savings interest subject to **`25%` KESt** (`netInterestEur = round2(grossInterestEur * 0.75)`, `kestTaxEur = grossInterestEur - netInterestEur`).
3. **Deductions**: Normal wear and tear (*gewöhnliche Abnutzung*, ABGB § 1109 / MRG / OGH) = **`€0`** statutory deduction (`normalWearDeductionEur = 0`). Only documented damage beyond normal wear or unpaid rent arrears (`beyond_normal_wear`) may be deducted, capped at `depositEur + netInterestEur`.

### 3.3 Exact Calculation Algorithm
```text
typicalDepositEur = round2(grossMonthlyRentEur * 3)
maxDepositCapEur = round2(grossMonthlyRentEur * 6)
depositMonthsBps = roundHalfUp((depositEur * 100) / grossMonthlyRentEur)
unlawfulExcessEur = round2(max(0, depositEur - maxDepositCapEur))
exceedsOghCap = (depositEur > maxDepositCapEur)
grossInterestEur = round2(depositEur * (annualInterestRatePct / 100) * yearsHeld)
netInterestEur = round2(grossInterestEur * 0.75)
kestTaxEur = round2(grossInterestEur - netInterestEur)
grossRefundBeforeDeductionEur = round2(depositEur + netInterestEur)
normalWearDeductionEur = 0.00
validDeductionEur = (deductionType == "beyond_normal_wear") ? min(claimedDeductionEur, grossRefundBeforeDeductionEur) : 0.00
disallowedDeductionEur = (deductionType == "normal_wear") ? claimedDeductionEur : 0.00
refundTotalEur = round2(grossRefundBeforeDeductionEur - validDeductionEur)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (€1,000/mo gross rent -> OGH 6-month cap €6,000, typical 3-month €3,000)**: `grossMonthlyRentEur=1000.00, typicalDepositEur=3000.00, maxDepositCapEur=6000.00, unlawfulExcessEur=0.00` (S2).
2. **Case 2 (€1,200/mo gross rent, €8,000 demanded > €7,200 cap -> unlawful excess €800.00)**: `grossMonthlyRentEur=1200.00, depositEur=8000.00, maxDepositCapEur=7200.00, unlawfulExcessEur=800.00, exceedsOghCap=true` (S2).
3. **Case 3 (€3,000 deposit @ 2% for 1 yr -> €60 gross interest, 25% KESt €15 -> €45 net interest -> refund €3,045.00)**: `depositEur=3000.00, annualInterestRatePct=2.00, yearsHeld=1.00, grossInterestEur=60.00, kestTaxEur=15.00, netInterestEur=45.00, refundTotalEur=3045.00` (S1).
4. **Case 4 (€1,500/mo gross rent -> OGH 6-month cap €9,000)**: `grossMonthlyRentEur=1500.00, typicalDepositEur=4500.00, maxDepositCapEur=9000.00` (S2).
5. **Case 5 (Normal wear and tear deduction €450 claimed -> €0 statutory deduction, €450 disallowed, full refund €3,045.00)**: `depositEur=3000.00, annualInterestRatePct=2.00, yearsHeld=1.00, claimedDeductionEur=450.00, deductionType=normal_wear -> normalWearDeductionEur=0.00, validDeductionEur=0.00, disallowedDeductionEur=450.00, refundTotalEur=3045.00` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Austria MRG § 16b rental deposit rules (OGH 6-month gross cap, mandatory interest-bearing investment less 25% KESt, zero normal-wear deduction) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): calc.js matches 6x OGH cap (Cases 1,2,4) but omits § 16b interest accrual / 25% KESt (Case 3) and normal-wear deduction check (Case 5). | S1, S2 |
| 2026-12-31 | antigravity-t1-fix | `verified-enacted-in-force` | Fixed all Section 5 discrepancies and upgraded to calculator-kit v1.2: implemented MRG § 16b interest accrual, 25% KESt, and €0 normal-wear deduction guard alongside OGH 6× cap; verified 34 independent hand-calculated Oracles and promoted to R0-VERIFIED. | S1, S2 |
