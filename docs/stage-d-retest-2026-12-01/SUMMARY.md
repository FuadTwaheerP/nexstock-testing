# Stage D production fix retest

**Live evidence: 1 December 2026. Report finalized: 2 December 2026. Production Nexstock QA Company, Windows/Chromium. Amended Stage D fixes only.**

35 functional checks: 23 PASS, 7 PARTIAL, 4 APPLICATION FAIL, 1 BLOCKED. 3 support/discovery checks counted separately. 4 confirmed application bugs.

**Acceptance: FAILED / INCOMPLETE.** This is a scoped fix retest; it does not certify the whole application or later Stages E–H.

## Eleven-ticket breakdown

| Original ticket | Retest result | Verified / remaining scope |
| --- | --- | --- |
| SD-FIN-001 | **FAIL** | Other document arithmetic guards pass; exempt 200-line credits still save/issue 201 or 231 balances (RDF-FIN-CREDIT-EXEMPT). |
| SD-REG-001 | **FAIL** | Cash In/Out reasons and over-drawer cap pass; native Cash refund 60 is omitted from expected cash (RDF-REGISTER-REFUND). |
| SD-REG-002 | **FAIL (shared)** | X/Z JSON and A4/80 mm PDFs work. The same refund omission gives expected 510 instead of 450 and Z variance -60. |
| SD-CN-003 | **PASS (scoped)** | Return destination persists; draft has no stock effect; issue adds only to selected QA branch; duplicate issue refused. |
| SD-CN-004 | **PASS (scoped)** | Allocate 40/refund 60 from credit 100; invoice/statement/aging and collected-cash exclusion agree; exhausted balance cannot be reused. |
| SD-GRN-003 | **PASS (scoped)** | Minimum no-PO receipt, stock, validation and manual serial/lot batch creation pass; cross-company numbering remains untested. |
| SD-REP-001 | **PASS (scoped)** | Native custom date/cashier/payment method filters combine in successful live queries. Independent second-cashier attribution is untested. |
| SD-REP-004 | **PASS (scoped)** | Known standard/zero/exempt sales, input VAT, linked-credit reversal and net-liability deltas pass. Complex policy cases remain unverified. |
| SD-REP-006 | **FAIL** | Eight generator report types export PDF/CSV; net-margin and AR/AP aging panels remain CSV-only (RDF-REPORT-EXTRA-PDF). |
| SD-DASH-001 | **PASS (scoped)** | Four saved profit cards match source/report, with a 37.50 expense distinguishing gross/net. Restricted-role denial is untested. |
| SD-DOC-001 | **FAIL (partial fix)** | Setting/preview, six Invoice/Quotation PDFs and unset control pass. Six Credit/Debit native print PDFs ignore it (RDF-SECONDARY-PRINT). |

Six original failure paths cleared within the exercised scope; five original tickets remain affected by four grouped bugs. A scoped PASS does not certify the entire feature or its unavailable boundaries.

## Verified results

- Invoices, quotations, debit notes, recurring schedules and POS rejected inconsistent totals and accepted coherent controls. Credit notes rejected a 1,000 total but still failed the smaller exempt-line ceiling; that failure is separate.
- Exact-cent exclusive/inclusive VAT invoice arithmetic, a 20 discount and line-versus-subtotal rejection controls passed. Recurring schedule fixtures were future-dated and removed; nightly generation was not run.
- Native Cash In 20 and Cash Out 10 with reasons worked; Cash Out 511 against expected 510 was rejected without changing movements. X/Z JSON and downloaded A4/80 mm (paper=roll) PDFs worked; refund accounting remains defective.
- Returned-stock branch selection persisted. Draft saved without stock movement; issue added one unit only to the selected QA branch; a repeated issue was rejected without another stock increase.
- Allocating 40 of a 100 credit left invoice due 160 and credit remaining 60. Statement and aging net balance were both 100 (160 current less 60 unapplied credit). Collected cash did not increase. Allocation/refund exhaustion guards passed; later settlement left the customer statement at zero.
- Standalone receiving accepted only supplier/product/quantity, increased owned stock correctly and gave distinct same-company receipt numbers. Missing supplier/product and zero/negative quantities were rejected without stock movement. A manual serial and manufacturer lot created the expected serial/Shelf Life batch.
- Native sales filters combined custom dates, cashier and payment method in successful live requests. Waiting for hydrated choices and the matching response removed the initial automation misclassification.
- Under a temporary matching 15% QA VAT context, independent deltas were: standard net 200/VAT 30, zero-rated net 100, exempt net 200, input VAT 15, linked-credit VAT -15 and net-liability change 0. Persisted line classes/tax were read back; original settings were restored.
- PDF and CSV generation/download passed for eight standard generator types. Their output was rendered and visually reviewed. The native VAT report PDF selector/Compile & Export flow also passed and its downloaded net liability (45.00) matched the same-day report source.
- All four saved profit widgets matched the native source and the explicitly matched date/branch net-margin report. With a removable 37.50 expense: gross profit 4,588.00, net profit 4,550.50, gross margin 98.45% and net margin 97.65%. Component arithmetic and returned periods agreed.
- Secondary colour saved/reloaded and appeared in Invoice and Quotation Modern/Classic/Canvas PDFs (six controls). Restoring secondary_color=null cleared the field and removed the accent from a later invoice PDF. Credit/Debit native print output failed separately.

## Remaining limits

- This is the amended Stage D fix retest, not certification of all Phase 1/2/3 features or the whole launch. Stages E-H were not executed. Browser coverage here is Windows/Chromium at 1920 x 1080.
- Physical printers, receipt printing, barcode scanners and the cash drawer were skipped as requested because no devices are available. Manual serial entry, downloaded PDFs, paper dimensions and Chromium print-engine output are software checks only.
- No second disposable QA company or activated restricted staff/manager/security account was available. Cross-company first-of-day PO/GRN numbering and restricted-role denial were not passed. Same-company receipt uniqueness and owner-positive access do not establish these boundaries.
- No controlled email/SMS inbox or webhook receiver was available. External delivery, invoice.paid webhook reception and provider payments were not exercised. Positive loyalty earning/reversal through credit settlement was not independently demonstrated; ledger/statement/aging settlement controls do not prove that integration.
- An approved rule set is still absent for mixed-tax rounding, discount stacking, FX recognition, inventory costing, credit-limit boundaries and broader credit allocation/refund policy. These policy-dependent cases remain unverified; the prior acknowledgment was not treated as an accounting specification. Simple configured arithmetic is not accounting sign-off.
- The developer-reported PHPUnit 1266 on SQLite/PostgreSQL, migration/static-analysis/web-build/Jest results were not independently rerun from this QA-only repository. Deployed frontend assets were observed, but an exact backend revision/database constraint audit is not established.
- Concurrent row-lock behavior, load/stress, disaster recovery and other browser/mobile journeys were not run in this scoped retest. Recurring schedule arithmetic was tested, not a nightly job execution.
- Secondary-colour coverage includes the four sales document families and tested layouts only. Other platform PDF families such as purchase orders, supplier statements and work orders were not inferred to pass. The known Credit/Debit print failures already prevent full branding sign-off.

## Every-check result

| Check | Result | Reviewed execution |
| --- | --- | --- |
| F03 SD-FIN-001 tax-exempt credit balance ceiling with persisted readback | **APPLICATION FAIL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/execution-summary.json) |
| F00 SD-FIN-001 native invoice quotation credit and debit positive controls | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-2/execution-summary.json) |
| F01-invoice SD-FIN-001 arithmetic rejection and coherent positive control | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-2/execution-summary.json) |
| F01-quotation SD-FIN-001 arithmetic rejection and coherent positive control | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-2/execution-summary.json) |
| F01-credit-note SD-FIN-001 arithmetic rejection and coherent positive control | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-4/execution-summary.json) |
| F01-debit-note SD-FIN-001 arithmetic rejection and coherent positive control | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-2/execution-summary.json) |
| F01-recurring SD-FIN-001 arithmetic rejection and coherent positive control | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-4/execution-summary.json) |
| F01-pos SD-FIN-001 arithmetic rejection and coherent positive control | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-2/execution-summary.json) |
| F02 SD-FIN-001 inclusive exclusive VAT discount and subtotal boundary controls | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-2/execution-summary.json) |
| B01 SD-DOC-001 native secondary colour persistence preview and preset PDFs | **PARTIAL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/execution-summary.json) |
| B02 SD-DOC-001 credit and debit browser-print families in preset and canvas layouts | **APPLICATION FAIL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/execution-summary.json) |
| B03 SD-DOC-001 restored unset secondary colour does not leak into later PDFs | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/execution-summary.json) |
| O01 SD-GRN-003 native minimum standalone receipt validation stock and same-company numbering | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/execution-summary.json) |
| O02 SD-GRN-003 standalone receiving manual serial and lot contracts | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/execution-summary.json) |
| O03 SD-CN-004 native partial credit allocation invoice settlement and collected exclusion | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/execution-summary.json) |
| O04 SD-REG-001 native cash movements cap and allocated credit cash refund | **APPLICATION FAIL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/execution-summary.json) |
| O05 SD-REG-002 X Z JSON A4 and 80mm PDFs after movement and refund | **PARTIAL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/execution-summary.json) |
| O06 SD-CN-003 native returned-stock branch persistence issue and duplicate refusal | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/execution-summary.json) |
| LIMIT cross-company PO GRN first-number uniqueness and gated identities | **BLOCKED** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/execution-summary.json) |
| O07 SD-CN-004 allocation and refund cannot reuse exhausted credit balance | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/execution-summary.json) |
| R01 SD-REP-001 custom dates cashier and payment method native combined filters | **PARTIAL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/execution-summary.json) |
| R02 SD-REP-004 VAT return positive output exempt credit and net identities | **PARTIAL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/execution-summary.json) |
| R03-stockMovement SD-REP-006 generated standard report PDF and CSV | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/execution-summary.json) |
| R03-lowStockSummary SD-REP-006 generated standard report PDF and CSV | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/execution-summary.json) |
| R03-storeComparison SD-REP-006 generated standard report PDF and CSV | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/execution-summary.json) |
| R03-categoryValuation SD-REP-006 generated standard report PDF and CSV | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/execution-summary.json) |
| R03-salesByProduct SD-REP-006 generated standard report PDF and CSV | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/execution-summary.json) |
| R03-productProfitability SD-REP-006 generated standard report PDF and CSV | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/execution-summary.json) |
| R03-salesSummary SD-REP-006 generated standard report PDF and CSV | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/execution-summary.json) |
| R03-vatReturn SD-REP-006 generated standard report PDF and CSV | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/execution-summary.json) |
| R04 SD-REP-006 margin and aging native export availability | **APPLICATION FAIL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/execution-summary.json) |
| R05 SD-DASH-001 four profit stat cards and same-source net margin | **PARTIAL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/execution-summary.json) |
| R06 SD-DASH-001 saved profit cards reconcile the native profit source and net margin | **PARTIAL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-9/execution-summary.json) |
| R07 SD-REP-004 controlled VAT classes linked credit input VAT and liability deltas | **PARTIAL** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/execution-summary.json) |
| R09 SD-REP-006 native PDF format selection compiles and downloads a readable report | **PASS** | [Evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-9/execution-summary.json) |

## Recovery

- Only owned QA contacts/products/documents/registers, marked QA branches and explicitly journaled temporary settings were mutated. Unrelated contacts, sessions, shifts and stock were preserved.
- Unpaid owned invoices were cancelled; partially paid balances were settled with synthetic recorded payments. Issued credit balances were cleared with record-only refunds. Draft credits/quotes/debits and settled/cancelled audit history remain; unissued draft balances are not represented as spendable outstanding credit.
- Future recurring schedules were deleted. Owned received stock was zeroed/archived, serials written off as needed and owned lot batches removed. Canonical product 4 branch stock was checked against the original baseline.
- Temporary VAT settings were exactly restored. Template content was restored, excluding the expected updated_at audit timestamp. Temporary dashboard layout keys were restored; owned input-VAT bills and profit-control expenses/categories were removed.
- Owned customers were inactivated with zero statement closing balances; owned suppliers were inactivated. Owned shifts were closed; the observed -60 variance from the cash-refund defect remains as synthetic audit evidence.
- Final setup and teardown passed; recovery flags are clear and the owned shift is closed. Synthetic financial/stock/report-export history remains in the QA company, so report totals are not rolled back to pre-test amounts. No real provider transfer or physical cash operation was performed.

## Automation and validation

- A sandbox DNS failure prevented run-3 functional execution. The authorized network-capable rerun authenticated, executed and recovered successfully; this was not an application outage.
- Recurring fixtures now use valid net30 terms. The earlier validation_failed response came from an invalid fixture and was removed from the developer bug list after the corrected arithmetic test passed.
- Secondary-colour input selection now distinguishes the text field from the colour picker. Receiving uses the deployed Select a product label; the return-branch control is selected after adding a physical item, as required by the actual UI.
- Sales filters use named Cashier/Payment method controls, wait for asynchronous option hydration and wait for a response containing both filters. The earlier format-index/stale-response candidate is reclassified as automation.
- The 80 mm register control sends paper=roll, not paper=80mm. Corrected dimensions passed. Negative-variance close confirmation was handled explicitly for the owned shift; the real missing-refund variance was preserved, not accepted as correct accounting.
- PDF colour inspection uses bundled pdfplumber instead of unavailable PyMuPDF. Credit and Debit have different native print button labels; their actual handlers were invoked before Chromium print rendering. Painted-colour parsing and visual QA confirmed the real remaining branding failure.
- VAT fixtures now create the intended tax/class lines at POST time, with matching owned product classes and a temporary QA VAT context. Changing a request object while issuing an existing draft did not replace its saved lines; that early VAT candidate was a fixture error. The corrected independent-delta case passed.
- The isolated shared-balance fixture explicitly uses a matching owned billing-correction service, avoiding inherited return-stock fields from another case. A nonzero removable expense distinguishes gross/net widget bindings. Native report date parameters are mapped explicitly and returned periods are checked.
- The native report horizon label is Today Only. The PDF-download test was corrected to that label and selects the first of two equivalent Compile & Export buttons. The original timeout happened before report generation.
- Earlier credit-overstatement evidence is consolidated under the stronger saved/issued exempt-credit ticket. Rejecting a total of 1,000 did not close the confirmed 201/231 balance defect.
- Recovery uses durable ownership records and checkpoints only after a completed audit. Setup recovers unfinished owned state before new work; paid financial history is retained. Default projects exclude this opt-in suite, and the fixed runner rejects unauthorized/configuration-override invocations offline.
- 79 local checks passed; authorization and configuration guards rejected unsafe runner invocations offline.

The portable evidence ZIP contains reviewed results and redacted JSON/PNG/PDF artifacts. Raw auth states, console logs, traces, environment files and private recovery ledgers are excluded.
