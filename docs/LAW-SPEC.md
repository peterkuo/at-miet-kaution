# LAW-SPEC: Austria Residential Rental Deposit (Mietkaution — MRG § 16b) (`at-miet-kaution`)

## 1. Metadata & Effective Window
- **App Slug**: `at-miet-kaution`
- **Jurisdiction**: Austria (AT — Mietrechtsgesetz / OGH / Arbeiterkammer)
- **Statute / Scheme**: MRG § 16b — OGH Upper Cap of 6 Gross Monthly Rents (3 Months Standard Practice), Mandatory Interest-Bearing Investment (25% KESt on Interest), & Prompt Refund Minus Valid Damages Only
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Österreich.gv.at | Kaution bei Mietverträgen (§ 16b MRG — Veranlagung, Verzinsung, Rückzahlung) | https://www.oesterreich.gv.at/themen/bauen_und_wohnen/wohnen/3/Seite.210231.html |
| S2 | Arbeiterkammer Österreich | Mietkaution — OGH-Obergrenze 6 Bruttomonatsmieten & gewöhnliche Abnutzung | https://www.arbeiterkammer.at/beratung/konsument/bauenundwohnen/miete/Kaution.html |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossMonthlyRentEur` | number | `> 0` | `1000` | Gross monthly rent (*Bruttomonatsmiete* incl. Betriebskosten & VAT) in EUR. |
| `depositEur` | number | `>= 0` | `3000` | Deposit demanded or held by landlord. |
| `annualInterestRatePct` | number | `>= 0` | `2.0` | Annual savings account interest rate (%) for § 16b investment accrual. |
| `yearsHeld` | number | `>= 0` | `1` | Years deposit is held in separated interest-bearing account. |

### 3.2 Core Statutory Constants (MRG § 16b / OGH, S1, S2)
1. **OGH Maximum Cap**: **`6 × grossMonthlyRentEur`** (standard market practice: `3 × grossMonthlyRentEur`; `> 6` unlawful absent extraordinary security interest).
2. **Interest & KESt**: Accrued interest belongs to tenant; savings interest subject to **`25%` KESt** (`netInterest = grossInterest * 0.75`).
3. **Deductions**: Normal wear and tear (*gewöhnliche Abnutzung*) = **`€0`** deductible.

### 3.3 Exact Calculation Algorithm
```text
maxDepositCapEur = round2(grossMonthlyRentEur * 6)
unlawfulExcessEur = round2(max(0, depositEur - maxDepositCapEur))
grossInterestEur = round2(depositEur * (annualInterestRatePct / 100) * yearsHeld)
netInterestEur = round2(grossInterestEur * 0.75)
refundTotalEur = round2(depositEur + netInterestEur)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (€1,000/mo gross rent -> OGH 6-month cap €6,000, typical 3-month €3,000)**: `grossMonthlyRentEur=1000, maxDepositCapEur=6000` (S2).
2. **Case 2 (€1,200/mo gross rent, €8,000 demanded > €7,200 cap -> unlawful excess €800.00)**: `grossMonthlyRentEur=1200, depositEur=8000, maxDepositCapEur=7200, unlawfulExcessEur=800` (S2).
3. **Case 3 (€3,000 deposit @ 2% for 1 yr -> €60 gross interest, 25% KESt -> €45 net interest -> refund €3,045.00)**: `depositEur=3000, annualInterestRatePct=2.0, yearsHeld=1, netInterestEur=45, refundTotalEur=3045` (S1).
4. **Case 4 (€1,500/mo gross rent -> OGH 6-month cap €9,000)**: `grossMonthlyRentEur=1500, maxDepositCapEur=9000` (S2).
5. **Case 5 (Normal wear and tear deduction -> €0 statutory deduction)**: `normalWearDeductionEur=0` (S2).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `HIGH`): `calc.js` (lines 177-185) matches the 6× OGH cap (`€6,000`, `€800` excess, `€9,000` for Cases 1, 2, 4), but `calc.js` and `app.js` omit § 16b interest accrual (`annualInterestRatePct`, `yearsHeld`, 25% KESt, Case 3 `€45` net / `€3,045` refund) and Case 5 normal-wear deduction (`€0`).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Austria MRG § 16b rental deposit rules (OGH 6-month gross cap, mandatory interest-bearing investment less 25% KESt, zero normal-wear deduction) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): calc.js matches 6x OGH cap (Cases 1,2,4) but omits § 16b interest accrual / 25% KESt (Case 3) and normal-wear deduction check (Case 5). | S1, S2 |
