# Stage B - release smoke summary

**29 November 2026. Stage B only.** Existing production Nexstock QA Company; Chromium/Windows at 1920 x 1080. Stages C-H were not executed.

Nine functional smoke checks: **8 PASS, 0 PARTIAL, 0 APPLICATION FAIL, 1 BLOCKED**. 2 setup/recovery checks are counted separately. 0 current confirmed application ticket(s).

## Every-check result

| Check | Result | Evidence |
| --- | --- | --- |
| B01 login QA company and protected-route reload | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-b-2026-11-29/run-2/results.json) |
| B02 critical pages and required data load | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-b-2026-11-29/run-3/results.json) |
| B03 owned fixture setup and lowercase product customer search | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-b-2026-11-29/run-2/results.json) |
| B04 one native cash sale receipt and stock movement | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-b-2026-11-29/run-2/results.json) |
| B05 native invoice draft then issue with customer custom text font | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-b-2026-11-29/run-2/results.json) |
| B06 native invoice PDF identity totals custom text and selected font | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-b-2026-11-29/run-2/results.json) |
| B07 fresh stock invoice and customer balance reconciliation | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-b-2026-11-29/run-2/results.json) |
| B08 restricted identity forbidden-action denial | **BLOCKED** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-b-2026-11-29/run-2/results.json) |
| B09 own logout protected UI and ended-session API denial | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-b-2026-11-29/run-2/results.json) |

## What was verified

- Authenticated QA-company dashboard survives reload and returns HTTP 200.
- Ten critical pages render and return their specific required data endpoints with successful envelopes; no uncaught page errors or server errors in the accepted page-load check.
- Lowercase native invoice pickers find owned product 301 and customer 102, both absent from the captured first 15 records.
- One native Rs 10 cash sale (invoice 332) has paid=10, due=0, a receipt/print invocation and stock 3 to 2 in the owned branch.
- Invoice 333 saves as Draft at Rs 10 with no stock withdrawal, then native issue leaves stock 2 and amount due 10.
- The native invoice PDF retains its identity, total, accented/literal-tag customer text and the actual selected Vera Regular face; both generated invoice PDFs were rendered and visually reviewed.
- Fresh product, invoice and customer-statement reads reconcile sale due 0, issued invoice due 10 and customer closing balance 10.
- Native logout returns the protected page to login and the ended session / anonymous API controls return 401.

## Failures, blockers and limits

- B08 is BLOCKED: no dedicated activated restricted QA identity is available. No role change, invitation, mock authorization or Stage C account provisioning was performed.
- Chromium desktop smoke only; physical printing/scanning, other browsers and legacy standalone API suites remain outside this execution.
- Cash is recorded synthetic QA tender; no real payment-provider charge or external dispatch.
- This focused Stage B smoke does not certify Stage C-H security matrices, full journeys, scheduled jobs, concurrency/load or a launch stability percentage.
- GitHub CI was not executed. Its local workflow wiring now points to Stage B with explicit authorization, declared PDF dependencies and redacted/visual-only artifact upload.

## Automation corrections

- B02 initially expected the Reports heading rather than the deployed Reports & Analytics heading. The locator was corrected and the rerun verifies each critical page's specific required API response, successful envelope and rendered heading.
- B04 initially asserted an optional branch_id in the POS request. The native payload legitimately omits it. The check now uses independently read physical stock in the owned branch and the invoice/movement oracle; no sale write was blindly retried.
- The strengthened B02 check encountered a punctuation-encoding mismatch in the POS placeholder. It now matches the observed stable placeholder wording without depending on the ellipsis glyph. This is a locator correction, not a page/data failure.
- Report-generation syntax and evidence-manifest redaction errors were corrected before delivery. Final document, portable-link, SHA-256 and ZIP-integrity checks validate the delivered artifacts; these were reporting-tool issues, not application failures.

## Recovery

- Both transaction attempts were recovered using their owned records: products 298-301 archived with zero branch stock; customers 101/102 inactive with zero statement balances; invoices 331/333 cancelled.
- Two synthetic paid cash-sale invoices remain as QA audit history, along with their compensating stock adjustments and cancelled invoice history. No real payment or external dispatch occurred.
- Full document-template and company-settings baselines match fresh reads; canonical product 4 branch stock is unchanged. A final read-only campaign-history audit checks both earlier owned customers/invoices again.

## Execution/automation boundaries

- The suite runs only through the dedicated Stage B configuration, one worker, no automatic retries, and the shared-state lock.
- POS is a synthetic cash recording; browser print invocation is observed without physical paper. No external dispatch, role provisioning, security-factor mutation, schedules, stress testing or later-stage journey was run.
- 79 local checks passed. Test collection is not a business acceptance result.
- Existing generic Firefox/WebKit/mobile/API projects are not certified by this Chromium smoke run.
- [Detailed confirmed application bugs](APPLICATION-BUGS.md)
- [Blocked checks](BLOCKED-CHECKS.md)
- [Automation corrections](AUTOMATION-CORRECTIONS.md)
- [Execution index](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-b-2026-11-29/execution-index.json)
