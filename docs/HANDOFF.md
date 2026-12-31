# HANDOFF — at-miet-kaution

- **Status**: `PUBLISHED_MAIN_V002` (T1-URGENT statutory discrepancies fixed, upgraded to `calculator-kit v1.2` on locked `v1.1.0-shell`, committed & pushed to `origin/main`)
- **Updated**: `2026-12-31`
- **Release**: `v002` (`version.js` & [tools/test-profile.json](../tools/test-profile.json) aligned)
- **Shell**: `calculator-kit v1.2` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: [docs/LAW-SPEC.md](LAW-SPEC.md) — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: [tools/test-profile.json](../tools/test-profile.json) (`R219 confirmed v002`)
- **Hard Gates**: All 8/8 gates PASS via `run-all-gates.mjs at-miet-kaution` (34/34 independent hand-calculated Oracles, 9 R230 probes, `stability-lint: 0 error(s), 0 warn(s)`, 5/5 CDP screenshots `validMetrics: true, overflow: false`)
- **Independent Jury 2.2 Audit**: **R1 PASS — `96 / 100` (`0 P0 / 0 P1 / 2 P2`)**

## T1-URGENT Remediation Summary (2026-12-31)
- Fixed all Section 5 discrepancies in `docs/LAW-SPEC.md`:
  1. Preserved **OGH 6× gross monthly rent cap** (`maxDepositCapEur`, `typicalDepositEur`, `depositMonthsBps`, `unlawfulExcessEur`, `exceedsOghCap`).
  2. Implemented **MRG § 16b interest accrual** (`annualInterestRatePct`, `yearsHeld`, `grossInterestEur`) and **25% Austrian KESt** withholding (`netInterestEur = round2(grossInterestEur * 0.75)`, `kestTaxEur = grossInterestEur - netInterestEur`).
  3. Implemented **€0 normal-wear deduction guard** (`normalWearDeductionEur = 0`, `deductionType`: `none` / `normal_wear` / `beyond_normal_wear`, `disallowedDeductionEur`, `validDeductionEur`, `refundTotalEur`).
- Upgraded to single-source-of-truth `calculator-kit v1.2` (`tools/calculator-kit/descriptor.json` -> `calc-descriptor.js` + compiled `calc.js`, `tools/oracles/compact.json` -> 34 Oracles + `r230-probes.json`, trilingual `de` / `en` / `zh-TW` with `de` default).
