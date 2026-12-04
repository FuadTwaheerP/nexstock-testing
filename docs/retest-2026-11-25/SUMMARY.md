# NexStock - Production fix retest summary

**Retested 25-26 November 2026**, Indian/Mauritius. Production QA company only. **The complete bug list cannot be signed off as fixed.**

All **28 original unique tickets** have a disposition: **18 passed, 9 partial (fix or coverage incomplete), 1 failed, 0 blocked and 0 not tested**. 1 additional unique finding(s) were confirmed. The [remaining bug list](REMAINING-BUGS.md) contains 3 confirmed open tickets; the [status register](RETEST-STATUS.md) records every original ticket, its tested actions and evidence.

The supplied developer notes explicitly address **28 unique tickets**: 18 passed, 9 partial, 1 failed, 0 blocked and 0 not tested. All 28 tickets were explicitly included in this developer release claim. Counts refer to reported tickets, not percentage of development effort or whole-project acceptance.

Strict completed-fix count for this list: **18/28 (64.3%)**. Of the 9 partial results, 7 are coverage limits without a current confirmed failure. Other partial results refer to the pending Help content and the Canvas regression grouped under its new ID. This is not a whole-project completion percentage.

## Fixes verified

| Ticket | Verified result |
| --- | --- |
| P3-DASH-001 | Native previous-period selector and rendered comparison verified; independent current/prior queries reconcile revenue/deltas/percentages for company and branch, empty-period zero baseline and invalid range 422. |
| P3-PROD-001 | Tracked product receives three serials, including two entered natively with lot/expiry. Native POS sells unit 1; replay with a fresh valid reference returns 422 serials.not_available. Unit 2 appears on its native Invoice page, draft leaves physical stock unchanged, and issue consumes it. API adjustment writes off unit 3. Fresh statuses, receipt/sale/write-off trace references and serial search reconcile; stock ends at zero. |
| P3-PROD-005 | API-created parent text schema and child dropdown inherited by a natively created product; saved category value survives fresh read. Invalid empty dropdown schema returns 422. Owned hierarchy recovered. |
| P3-TRF-001 | Native Download delivery slip succeeds at draft, pending, in-transit and completed stages. All four PDFs retain product/branch identity; completed output includes received 1, damaged 1, short 1 and the dispute note. All pages visually reviewed. |
| P3-TRF-002 | Native receipt records received 1/damaged 1/short 1 from shipped 3, leaving source stock 2 and destination 1. Ledger contains transfer_in +3, transit_damage -1 and transit_shortage -1. Native manager resolution persists and displays its note. Loss monetary valuation is not certified. |
| P3-COUNT-002 | Native SKU scans increment 1/2, barcode increments 3, unknown scan leaves count unchanged and configured step adds 2. Save/reload retains 5 without moving stock; draft cancelled. Physical scanner skipped. |
| P3-GRN-001 | Native nonserial receipt saves lot number, quantity 1 and expiry 2030-01-01, creating a Shelf Life batch linked to its GRN. Legacy no-lot receipt is accepted through the API; lot/accepted quantity mismatch returns 422 without stock movement. Stock and lots recovered. Actual phone client not exercised. |
| P3-POS-001 | Offline cash sale persists in IndexedDB with pending panel, no pre-sync server stock move; reconnect synchronizes, repeated payload does not double-withdraw and synced state survives reload. |
| P3-POS-002 | Native 100 sale receives a 10% group discount: invoice 90 settles with points 10 plus cash 80. Ledger moves 30 - 10 + 80 = 100. Excessive redemption returns 422 loyalty.insufficient_points and leaves balance 100. Settings restored; customer made inactive and detached. Foreign-currency loyalty accrual remains unverified. |
| P3-QUEUE-001 | Native technician/station assignment persists with activity history. Invalid assignee/station IDs are rejected with 422 without changing the saved station. Owned order is cancelled, assignments cleared and station removed. Inactive/cross-tenant and restricted-user checks are unverified. |
| P3-QUEUE-002 | Native work-order ticket includes product, technician, station, reference and literal instructions. Print ticket calls the browser print function once in its actual print iframe. Physical thermal output remains skipped at user request. |
| P3-AP-001 | Exact three-way match reconciles three ordered/received/billed units at 25. Native New Bill pre-fills the received PO line; a bill at price 50 produces a 100% price variance against zero tolerance. Manager approval persists; native list displays variance and unpaid bill fixtures are deleted. Restricted non-manager denial is unverified. |
| P3-SUP-001 | Controlled overdue bill of MUR 100 reconciles supplier statement running/closing balance and AP 1–30 day bucket delta. Native statement/AP pages, CSV and PDF checked; deleting unpaid fixture restores balance. |
| P3-CUST-001 | API-created 10% customer group/membership is selected in native POS and automatically discounts 100 to 90. Forging only group_discount=99 on the otherwise valid native payload returns 422 pos.group_discount_mismatch with expected 10; no extra sale/points change. Owned group deleted after detaching its inactive customer. |
| P3-REP-001 | Expense 37.50 and native sale 100 at unit cost 3 reconcile net-margin arithmetic. Changing catalogue cost to 7 preserves recorded COGS 3; native report checked and expense restored. |
| P3-REP-002 | Controlled overdue bill of MUR 100 reconciles supplier statement running/closing balance and AP 1–30 day bucket delta. Native statement/AP pages, CSV and PDF checked; deleting unpaid fixture restores balance. |
| P3-RPT-001 | Whitelisted report schema and native Run produce rows/totals; arithmetic and CSV verified. Invalid dimension, metric, filter and sort rejected with 422. |
| P3-HW-001 | Native label dialog produces a two-copy Code128 PDF and Zebra ZPL through its actual buttons/downloads. Product, price, numeric barcode, two-page PDF, ZPL commands and invalid size/copy 422 checked. Physical printing/decoding skipped. |

## Partial and blocked components

| Ticket | Result | Verified portion and remaining limit |
| --- | --- | --- |
| P3-COUNT-001 | PARTIAL | Native category-scoped count produces a frozen category sheet. API-created future inactive weekly schedule saves/reloads and invalid weekday returns 422. Actual nightly generation, catch-up and scheduler idempotence are unverified. No confirmed current application failure. |
| P3-INV-001 | PARTIAL | API-created current business-date schedule creates one linked draft and records its next monthly date/history. Repeated runs preserve one occurrence and no duplicate. Actual nightly/catch-up execution is unverified; temporary schedule deleted. |
| P3-INV-002 | PARTIAL | Native USD invoice at rate 2.5 saves base total 250. Issuing adds exactly 250 to dashboard, unique product revenue and customer statement balance; attempted issued rate=0 edit leaves original rate/base unchanged. Other cross-invoice aggregates and FX boundaries remain unverified. |
| P3-PO-001 | PARTIAL | Manual API automatic run creates a supplier-grouped draft for the owned branch product, reorder point 2 and quantity 5. Repeat run creates none; history persists. Drafts cancelled and config restored. Actual nightly trigger remains unverified. |
| P3-PO-002 | PARTIAL | Native Email to supplier composer opens for an Ordered PO and invalid-address submission is rejected with 422. Actual valid transmission, sent/failed history, PDF in inbox and delivery remain unverified without a controlled inbox; no valid email dispatch was attempted. |
| P3-DOC-001 | PARTIAL | Native Canvas text addition/dragging, coordinate change, save/reload, default Items table and invoice/quotation literal/merge output pass. Customer-text regression remains, grouped once under new RET-CANVAS-001; the original missing Canvas capability is implemented. |
| P3-RBAC-001 | PARTIAL | Native unused custom role saves and reloads matrix. Attempted users/settings over-grants are normalized to false and remain false on fresh read. Effective server permission narrowing under an assigned restricted user is unverified. |
| P3-WEB-001 | PARTIAL | All three required event names (order.created, stock.low, invoice.paid) now appear and native New endpoint form opens. No endpoint registered; actual send/signature/retry/after-commit delivery remains unverified without a receiver. |
| P3-HELP-001 | PARTIAL | Video guides tab/empty-state support is implemented, but the catalogue says No video guides yet and publishes no player/link. Developer acknowledges the guides are still to be recorded. Actual playback is therefore untested; this is a content dependency, not a confirmed player regression. |

## Remaining failures

Use the [detailed developer bug file](REMAINING-BUGS.md) for exact reproduction steps, actual failures and attachments. Corrected portions of partially fixed tickets are stated explicitly in that file.

- **RET-CANVAS-001:** Canvas adds, drags, saves/reloads and prints the added literal/merge text, but its default Items table omits both saved customer-text values in Invoice 312 (INV-QZKMJB) and Quotation 42 (QUO-V9FAGW). Both markers remain present and paint with the selected fonts in all four Modern/Classic PDF controls.

## Additional amended changes

- **Protected custom-text and selected-font regression — PASS:** Invoice 312 and Quotation 42 retain the two saved markers in Modern and Classic PDFs. Per-marker actual PDF font oracles confirm Regular/Italic faces; all rendered pages visually reviewed. No new font upload or all-selector lifecycle is claimed by this supporting check. [Evidence 1](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/document-design-2/results.json), [Evidence 2](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/document-design-2/artifacts/document-design-nov25-rete-e7f71--in-both-preset-PDF-designs-phase3-document-design/attachments/modern-protected-invoices-8e224bfc47dc054937b96ba9d0f8260a25536f3b.pdf), [Evidence 3](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/document-design-2/artifacts/document-design-nov25-rete-e7f71--in-both-preset-PDF-designs-phase3-document-design/attachments/modern-protected-quotations-46d7297dbbd010ed37fb4f6ed3b65d1b33f0c8f7.pdf), [Evidence 4](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/document-design-2/artifacts/document-design-nov25-rete-e7f71--in-both-preset-PDF-designs-phase3-document-design/attachments/classic-protected-invoices-eba7d9998c86b70feef446912efd4280062c07d6.pdf), [Evidence 5](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/document-design-2/artifacts/document-design-nov25-rete-e7f71--in-both-preset-PDF-designs-phase3-document-design/attachments/classic-protected-quotations-40d51caee4fc01d7fea5b1436f28d69a55b19328.pdf)
- **Backend static-analysis change (154 to 116 findings) — NOT TESTED:** No backend source checkout or authorized CI run is available in this QA repository. The reported BelongsToCompany/Larastan improvement is not certified by browser/API results. 

## Execution and evidence

Reviewed **19 feature domains**. Current composite: **23 functional cases**, 44 setup/cleanup/recovery checks; **0 unresolved automation errors**. Functional dispositions: PASS: 11; PARTIAL: 8; APPLICATION FAIL: 3; BLOCKED: 1. Raw test-case passes are not acceptance percentages; availability checks can confirm a missing feature while its downstream flow remains unexercised.

Frontend: /app/assets/index-Bl_2NHW0.js, SHA-256 5e605f6c5f4fcf5aa198845d3d9359004addf86a518f0d7d591dc35a0ee4ad0f. Initial/final fingerprint matches. The backend source/deployed commit, migrations, OpenAPI diff and CI contract-test run are not directly accessible in this QA repository; live request/response behavior and production UI are the verification evidence.

Evidence: [current execution index](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/execution-index.json), [final recovery audit](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/help-3/results.json), [initial deployment fingerprint](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/deployment-initial.json) and [final deployment fingerprint](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/deployment-final.json).

## Unconfirmed observations

- **P3-BACKUP-002:** No backup infrastructure, retention policy or restoration environment is accessible in this QA repository. It is not confirmed missing or fixed by the deployed web UI. See [the separate observation register](OBSERVATIONS.md).
- **OBS-TRF-COST-001:** A zero movement field alone does not establish incorrect inventory valuation or profit/loss recognition. Those before/after valuation controls and the intended transfer-loss cost policy were not independently established. The original receipt/dispute quantity checks passed. See [the separate observation register](OBSERVATIONS.md).

## Not certified by this retest

- Physical printers, scanners, cash drawer and other device output skipped at user request. Software PDF/ZPL and keyboard scan checks are separate.
- No controlled email/SMS inbox or webhook receiver: actual PO delivery, attachments in inbox, webhook delivery/signatures/logs/retries and after-commit timing are unverified.
- No separate activated restricted member or authorized second tenant: effective-role denial, cross-tenant isolation, non-manager disposal/variance approval, inactive assignee and concurrent-user controls are unverified.
- No backend source, migration/CI results or scheduler-host access: actual nightly jobs, catch-up scheduling and production backend commit are unverified.
- FX checks sample dashboard, product revenue and customer statement; every cross-invoice aggregate and foreign-currency loyalty accrual are not exhaustively certified.
- This campaign exercises Chromium desktop at 1920 x 1080; mobile clients and other browsers were not rerun.
- Transfer receipt/loss quantities and dispute resolution pass; monetary loss valuation is not certified. Zero unit_cost fields are recorded separately as OBS-TRF-COST-001, not a confirmed bug.

## Automation corrections

- Scoped identical category labels to the first native matching category; selected request/category IDs are checked independently.
- Fixed a local JavaScript text-generation error before its test collection; no live business operation ran in that attempt.
- Stock count detail is a selection within the list page; removed an invented /stock-counts/{id} browser route and reran the actual list/sheet workflow.
- Permit normalized HTTP 200 for out-of-base role permissions when fresh reads prove every forbidden grant remains false; HTTP 422 is not itself the requirement.
- Used an issue date before the due date for the controlled overdue bill; invalid chronological input was correctly rejected.
- Normalized PDF extraction whitespace to allow visibly wrapped SKUs and branch names; native PDF visual inspection remains required.
- Aligned report tab and Run button selectors to deployed accessible names.
- Excluded overlapping transfer attempts transfers-3/transfers-4 and the interrupted products-2 attempt from acceptance. Stopped the duplicate process tree, resumed owned-fixture recovery, and added a single-runner lock around shared Phase 3 state.
- Extended the sale helper with an optional serial list; corrected its missing argument before rerunning the serial lifecycle and related normal-sale checks.
- Adjusted inherited-field selectors for their full accessible name, including the originating parent category.
- Used a numeric fixture barcode because the native product barcode editor normalizes input to digits; no application barcode-loss bug is inferred from the earlier alphanumeric fixture.
- Replaced a backdated recurring-schedule fixture after the live endpoint correctly rejected past start dates. Current-period generation/idempotence is tested; catch-up and nightly execution stay unverified.
- An issued Invoice update may ignore exchange-rate edits. Accept a successful response only when fresh reads preserve the original rate and base total; do not require a particular rejection status for an immutable field.
- Updated the POS customer-selection assertion after the selected-customer button changed its accessible name; native selection and cart identity are verified directly.
- Addressed the native queue editor textarea directly because its displayed Internal Notes label is not its accessible name; prior missing-instruction assertion ran without actually entering the note.
- Initialized the owned reorder fixture branch stock with +1/-1 before expecting a branch-based reorder; an uninitialized zero-stock product has no branch-stock row and was absent from the first run.
- Scoped Canvas palette list items by their actual visible text; listitem does not derive an accessible name from its contents.
- Opened PO supplier-email controls after approval/ordering, where the deployed action is offered.
- Continuation crossed midnight in Mauritius while the QA company uses UTC. Recurring generation uses the configured business date; monetary before/after controls use the full month to avoid assuming issue-date versus creation-date recognition across the midnight boundary.
- Allowed the transfer status cell to append its new Disputed/Resolved badge while independently verifying the completed API status; a combined badge is not a failed transfer.
- A socket reset interrupted serialized receiving recovery; only read-only GET transport retries are allowed. Business POST/PUT requests are never blindly replayed.
- Created a separate price-variance bill after removing the unpaid exact-match control. An undocumented attempt to replace existing bill lines through PUT returned unchanged matching; it is not treated as a failed matching calculation.
- The serial textbox placeholder disappears after its first value. Wait for the loaded control and enter the supported comma-separated serial list once; the corrected native receipt exposes and saves serials. No missing serial-entry application bug was confirmed.
- POS serial entry is in Complete Payment after Charge, rather than in the cart. Moved the serial helper to the actual payment-dialog control before completing payment; the earlier cart-locator timeout is an automation issue.
- The loyalty Points to redeem number input is in Complete Payment after Charge, alongside serial entry. The previous cart-scoped timeout came from its location; changed the flow and selected the separate 0.00 cash tender input.
- Loyalty points are payment tender: the discounted invoice is 90, settled by 10 in points plus 80 cash. Corrected the erroneous total=80 assertion; the ledger already proved 80 earned and ending balance 100. Group-tamper checks permit safe normalization only after fresh totals/discount/balance verification.
- Instrumented the work-order print iframe and waited for its asynchronous print call. The final check observes one call; an immediate counter of zero was not a valid dispatch oracle.
- The final read-only cleanup audit assumed every collection used data; the deployed Expenses collection uses items. Updated the envelope adapter, required an actual array and removed a duplicate count read before rerunning the audit.

Evidence: [Evidence 1](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/offline-verification.json), [Evidence 2](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/runner-lock-control.json).

## QA data and restoration

- Final read-only audit passed: all 127 cumulative Phase 3 catalogue-ledger products are archived, every archived branch balance is zero, canonical product 4 matches its captured all-branch baseline, owned lots are absent, counts cancelled and owned transfer disputes resolved.
- Synthetic QA invoices, POS sales (including points tender), recurring-generated drafts, GRNs/POs, transfers, serial histories and adjustment records are retained as audit history; they are not real customer transactions. Customer point balances from those synthetic sales are retained.
- Temporary matching/statement bills were unpaid and deleted; controlled statement balance returned to baseline. Expense fixtures/categories were deleted in their module cleanup.
- Automatic-reorder drafts were cancelled, supplier mapping detached, and original enabled/runTime configuration restored. Manual run timestamps/history are intentionally retained.
- Temporary customer groups, custom roles, count schedules, stations and empty diagnostic category hierarchies were removed. Counts were cancelled, orders/assignments cleared, and temporary loyalty customers made inactive and detached.
- Full document-template baseline (including preset/canvas mode and layout) and loyalty settings restored. Original MVP and diagnostic font families are preserved for reproducible documents.

This is confirmation/regression testing of the supplied bug list, with supporting module checks. It does not certify every Phase 1/2/3 requirement or production integration as complete. Physical skips and blocked delivery/account checks are not passes.
