# Stage D remaining-fix production retest

**3 December 2026 | Nexstock QA Company | Production Windows / Chromium**

All four original failure paths PASS within the exercised production QA scope. No confirmed current application bugs remain from this retest. Full Stage D and whole-application sign-off remain incomplete because the listed coverage limits still apply.

**18 functional checks: 15 PASS, 3 PARTIAL, 0 APPLICATION FAIL, 0 BLOCKED. 3 support/discovery checks PASS. 0 confirmed application bug(s).**

## Four-ticket breakdown

| Original ticket | Result | Evidence and scope |
| --- | --- | --- |
| RDF-FIN-CREDIT-EXEMPT | **PASS (scope)** | 200 exempt line rejects 201/231; coherent 200 issues/refunds correctly. Effective company/product tax boundaries verified at 0%, 10% and 15%. Unsupported contradictory standard/non-taxable flag remains unverified. |
| RDF-REGISTER-REFUND | **PASS (scope)** | Native Cash, cash, CASH and a cash-typed renamed label reach the owner drawer. Bank refund has no cash effect. X/Z: four cash refunds, 75 total, expected/counted 435, variance 0; A4/80 mm PDFs verified. |
| RDF-REPORT-EXTRA-PDF | **PASS (scope)** | All three native panels download CSV and PDF with positive data: expense 12.34, AR 13.37, AP 17.43. Net-margin PDF retains selected dates; ageing uses catalogue generation. |
| RDF-SECONDARY-PRINT | **PASS (scope)** | Six Credit/Debit browser-print PDFs contain #c026d3 after template load under Modern/Classic/Canvas settings. Configured company/address present in preset layouts; fake address absent. Physical print remains skipped. |

## What was verified

- Exempt line 200 in an unregistered company now rejects totals 201 and 231 with HTTP 422. A coherent 200 credit can be issued and its exact balance refunded using synthetic bank tender.
- Unregistered standard, registered exempt, registered zero-rated and registered standard products use the effective VAT ceiling: 200 without tax, 230 at 15%, 220 at 10%. Above-ceiling requests are rejected; coherent ceiling requests persist.
- Native Cash refund 60 from a partially allocated 100 credit subtracts 60 from the refunding owner drawer. Lowercase cash, uppercase CASH and a renamed cash-typed method without Cash in its label each subtract another 5. Bank Transfer refund 5 leaves drawer cash unchanged.
- Independent drawer oracle: 500 opening + 20 cash in - 10 cash out - 75 refunds = 435. X and Z show four cash refunds totaling 75; counted 435 gives zero variance. JSON plus A4 and 80 mm PDF downloads verified.
- Profit/net-margin native CSV and PDF preserve the selected date range and seeded expense 12.34. AR/AP ageing exports include distinct owned customer 13.37 and supplier 17.43 in both formats. All three new PDF routes complete successfully.
- Secondary colour #c026d3 persists through reload and appears in six Invoice/Quotation server PDF controls across Modern, Classic and Canvas. Restoring the unset colour removes the temporary accent from the next invoice PDF.
- Credit/Debit print templates now show the saved magenta table band and total rule. All six fully loaded outputs contain the accent; preset company name/address are present and the old placeholder address is absent. Native print actions were observed before Chromium PDF capture.

## Not tested / remaining limits

- This is a four-ticket production fix retest, not a fresh rerun of all Stage D or Phase 1/2/3 requirements. Stages E-H were not executed. Existing complex accounting-policy limits remain unresolved.
- Physical printer/cash drawer/scanner output was skipped as requested. 80 mm PDF width and Chromium software print output are verified; physical output is not.
- No activated restricted-user identity or second disposable company was available. Cross-tenant VAT isolation, restricted-role gates and priority selection among drawers belonging to different users were not verified.
- The API normalizes standard tax class with taxable=false to taxable=true. That independent contradictory combination could not be established and is PARTIAL; supported exempt and zero-rated non-taxable cases were exercised.
- This sample verifies credit-note cash payouts. Mixed POS till refunds plus credit-note payouts in one shift, concurrent payouts, insufficient-drawer races and every historical cash method were not rerun.
- No controlled email/SMS/webhook receiver or payment provider was used. External delivery and real payment transactions remain unverified. Other browsers/mobile, load and disaster recovery are outside this retest.
- Canvas Credit/Debit checks test the reported print accent path under the saved canvas setting; they do not certify arbitrary custom canvas elements or all other platform PDF families.

## Recovery

- 32 owned journal records checkpointed across this campaign. Three QA customers inactivated with zero closing balances; one supplier inactivated. Four owned products archived at zero stock.
- Owned shift 18 closed with expected/counted cash 435 and zero variance. Temporary cash-method name, VAT settings and document template/layout restored. Final settings equal the baseline; template content equal excluding updated_at; canonical product 4 stock unchanged.
- Owned report bill, expense and expense category deleted; owned unpaid invoices cancelled or remaining partial balances settled. Draft/settled financial and export/audit history remains intentionally. No real payments or supplier transmissions were sent.
- Final support teardown passed; authentication sessions ended; no unexpected writes were recorded. The final readback is included in portable evidence.

## Automation corrections and verification

- Zero-rated fixture corrected to the API canonical taxable=false value, then rerun successfully. Standard/non-taxable normalization remains an explicit unverified precondition rather than a confirmed defect.
- The first note-print attempt rendered before the asynchronous template query finished and produced default teal PDFs. Corrected the script to await that specific successful response and observe the applied #c026d3 DOM variables before invoking the native print action. All six outputs pass on rerun. RD3-SECONDARY-PRINT was reclassified as an automation timing issue and is excluded from developer bugs.
- No automatic mutation retries were used. Live execution was serial under the shared state lock with explicit write scopes, owned-record journals and independent arithmetic oracles. Corrected or superseded attempts remain historical evidence and do not count as final passes.

All 79 local safety/assessment checks passed. Developer PHPUnit, migrations, static-analysis and frontend suite counts were not independently reproduced in this QA-only repository.

## Every-check result

| Check | Result | Reviewed execution |
| --- | --- | --- |
| C01 RDF-REGISTER-REFUND native Cash partial-credit payout reaches refunding drawer | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| C02-cash RDF-REGISTER-REFUND method recognition and noncash isolation | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| C02-CASH RDF-REGISTER-REFUND method recognition and noncash isolation | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| C02-typed-name RDF-REGISTER-REFUND cash-typed company method without Cash in its name | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| C03 RDF-REGISTER-REFUND X Z totals and A4 roll PDFs after all cash payouts | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| B01 SD-DOC-001 native secondary colour persistence preview and preset PDFs | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| B02 SD-DOC-001 credit and debit browser-print families in preset and canvas layouts | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-4/execution-summary.json) |
| B03 SD-DOC-001 restored unset secondary colour does not leak into later PDFs | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| F-unregistered-exempt RDF-FIN-CREDIT-EXEMPT effective company VAT ceiling | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| F-unregistered-standard RDF-FIN-CREDIT-EXEMPT effective company VAT ceiling | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| F-registered-exempt RDF-FIN-CREDIT-EXEMPT effective company VAT ceiling | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| F-registered-zero-rated RDF-FIN-CREDIT-EXEMPT effective company VAT ceiling | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| F-registered-non-taxable RDF-FIN-CREDIT-EXEMPT effective company VAT ceiling | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| F-registered-standard-15 RDF-FIN-CREDIT-EXEMPT effective company VAT ceiling | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| F-registered-standard-10 RDF-FIN-CREDIT-EXEMPT effective company VAT ceiling | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| R-net-margin RDF-REPORT-EXTRA-PDF native PDF CSV and positive data parity | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| R-receivablesAging RDF-REPORT-EXTRA-PDF native PDF CSV and positive data parity | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |
| R-payablesAging RDF-REPORT-EXTRA-PDF native PDF CSV and positive data parity | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/execution-summary.json) |

The portable ZIP includes redacted JSON, screenshots, native PDFs and CSVs with SHA-256 hashes. Raw credentials, authentication states, traces, console logs and private recovery ledgers are excluded. No later stage, commit or push was performed.
