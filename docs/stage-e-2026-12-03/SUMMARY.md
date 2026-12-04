# Stage E linked-journey production test

**Live testing: 3 December 2026 | Finalized: 4 December 2026 | Nexstock QA Company | Production Windows / Chromium**

All seven core journeys completed their available linked business paths. No confirmed application bugs were reproduced. Stage E acceptance remains INCOMPLETE: six cases retain coverage limits and two prerequisite-dependent extensions are blocked. Latest reviewed results are combined across serial runs 1-4; each cleared core journey completed from its beginning on the same owned records. Stage F and later were not executed.

**9 functional checks: 1 PASS, 6 PARTIAL, 0 APPLICATION FAIL, 2 BLOCKED. 3 support/discovery checks PASS. 0 confirmed application bug(s).**

## Journey breakdown

| Journey | Result | Evidence and scope |
| --- | --- | --- |
| E1 | **PARTIAL** | PO 4 x 25; receipts 1+3; stock 0/1/4; exact bill match 100; payments 40+60; supplier balance 60/0; statement PDF. Owner approval only; no real bank/delivery. |
| E2 | **PARTIAL** | 100 less 10%, VAT 13.50, total 103.50; Card 60/Cash applied 43.50/change 6.50; stock -1; drawer 153.50, variance 0. X PDF before close; Z afterward. Physical/provider checks excluded. |
| E3 | **PASS** | Custom text and selected uploaded font persist in quotation and converted invoice/PDFs. One conversion, duplicate refused; stock 3 to 2; collections 50+150; due/customer balance 150 then 0. |
| E3B | **BLOCKED** | Linked freight 25 + labour 50 draft/PDF verified; draft balance unchanged. Issued debit accounting/settlement unverified: dispatch destination and approved policy unavailable. |
| E4 | **PARTIAL** | Paid sale of two units; one-unit return to another QA branch. Draft no restock; issue once. Credit 200 allocated 50/refunded 150; extra refund refused; customer balance 0. No real bank/concurrency proof. |
| E5 | **PARTIAL** | Transfer 3: source 5 to 2, destination 0 to 1; good/damaged/short 1 each; ledger and stage PDFs; one dispute, duplicate refused, resolved. Separate manager and monetary loss recognition unverified. |
| E6 | **PARTIAL** | Same PO/product: receive 3 fresh, sell 1, receive 2 expired, dispose 2. Physical/fresh quantity 2; expired lot exhausted; oversize/re-approval/extra disposal rejected. Natural ageing/two-actor limits remain. |
| E6B | **BLOCKED** | No activated separate QA staff/manager accounts for staff request followed by different-manager approval/rejection. Owner disposal is covered in E6. |
| E7 | **PARTIAL** | Processing sale links to queue; technician/station/instructions/history persist; required/completed 1; in_progress/ready/delivered; ticket print dispatch observed. Separate technician and physical print unverified. |

## What was verified

- Purchasing: the same supplier, product, PO, receipts and bill reconcile through both instalments. The supplier statement shows billed 100, paid 100 and closing balance zero.
- POS: the native discount/tax/split-tender sale reconciles stock and payments. Opening 100 + cash applied 43.50 + cash in 20 - cash out 10 = 153.50; counted value 153.50 gives zero software variance. Native receipt view, invoice PDF and 80 mm X/Z PDFs verified.
- Quotation conversion: exact literal engraving text including accented and HTML-like characters survives the quotation and invoice; PDF marker inspection confirms the selected Bitstream Vera regular font. Duplicate conversion is rejected; customer collections reconcile to zero.
- Returns: selling two units and returning one changes only the selected return branch on issue. Allocation 50 and synthetic bank refund 150 exhaust one 200 credit; duplicate issue and further refund are rejected.
- Transfers: draft/pending/transit/completed delivery slips and discrepancy history persist. Ledger out -3/in +3/damage -1/short -1 agrees with final source 2/destination 1; fresh compensating cleanup deltas corroborate those physical balances.
- Perishables: receipt-linked lots, sale allocation and approved disposal reconcile. A zero-balance lot is omitted from the default catalogue; the recorded disposal and rejection of another unit confirm exhaustion while fresh stock remains 2.
- Processing: the sold invoice links to one queue item with persisted assignment, instructions and status history. Required/completed quantity is 1 at delivered; software print dispatch was observed. The available linked freight/service debit draft/PDF also passed before its unverified issuance extension was marked blocked.

## Not tested / remaining limits

- E3B covers the available linked freight/service debit draft and software PDF; issued accounting/settlement is BLOCKED without a controlled destination for the native Save & Dispatch Email path and an approved posting/settlement and allocation/refund policy. Draft and ordinary invoice evidence do not certify issued debit accounting.
- E6B is BLOCKED: no additional activated staff/manager identities are available. Owner immediate disposal cannot prove a staff request followed by a different manager approval/rejection, or the related denials.
- Physical printers, scanners and cash drawer were skipped per the user instruction. Native downloads, software print observations and 80 mm PDFs are distinct from physical-device acceptance.
- E6 uses a fresh received lot for the sale and an already-expired received counterpart of the same product/PO for disposal. Natural clock ageing of a freshly received lot was not simulated or awaited.
- Owner-positive PO approval, dispute resolution and queue assignment are assessed. Separate restricted identities, second-company isolation and all alternate-branch/role combinations remain unverified.
- The journeys combine native browser actions and authenticated API setup, selected billing/payment/status operations and independent readbacks. Passing a chain does not mean every gesture or every edge case in each module was automated natively.
- Existing licensed uploaded tenant fonts are selected in E3. New font upload was not repeated in this stage; the selected text, family persistence and actual PDF marker font are checked through conversion.
- No real bank/card transaction, supplier transmission, controlled email/SMS/webhook delivery or physical print was attempted. Scheduler execution, offline/replay/concurrency, load, backup restoration and final release regression belong to later stages and were not executed.
- Only the controlled simple tax/discount examples are used. Mixed-tax rounding, discount stacking, acquisition/loss valuation and other unresolved accounting policies are not certified.
- Windows/Chromium is the exercised browser. Backend source/CI and authoritative backend revision are unavailable in this QA-only repository; developer test counts are not independently verified. Stage E results do not establish whole Phase 1/2/3 completion or a stability probability.

## Recovery

- All 36 journaled records checkpointed across the campaign; all 20 owned catalogue products archived at zero physical stock. Two QA customers are inactive with zero statement balances; two suppliers are inactive with zero statement balances.
- Owned shifts 19, 20 and 21 are closed. The two valid POS arithmetic runs closed at 153.50 with zero variance; the interrupted first shift was reconciled through recovery. These are software/synthetic cash counts, not physical drawer counts.
- Temporary VAT settings are restored exactly. Document template content and canonical product 4 branch stock agree with the baseline. No shared live-run lock remains; final authentication sessions ended and no unexpected writes were recorded.
- Four owned lot metadata records were removed; owned processing/station assignments are terminal or cleared and stations removed; transfers are terminal with disputes resolved. Unpaid owned draft invoices were cancelled and balances settled through supported operations.
- Paid/draft/cancelled financial documents, receiving, disposal, transfer and audit history remain intentionally. Financial report history was not rolled back. No real payment, supplier transmission or physical output was performed.

## Automation corrections and verification

- Corrected the bill payment method from unsupported bank to the observed native bank_transfer value. The original 422 was validation of an automation payload, not an application defect; the complete E1 rerun passed.
- Corrected POS VAT setup to the actual taxRegistered/taxPercentage/pricesIncludeTax fields and added fresh precondition assertions. The original cart total 90 followed an unregistered-company fixture; it is not a tax-engine defect.
- Corrected the quantity selector to the line Quantity wrapper. The initial generic first spinbutton selected the disabled FX rate; no source invoice was saved on that failed attempt. The complete E4 rerun passed.
- Moved shared catalogue cleanup out of the transfer/processing case finally blocks into durable campaign teardown. The first transfer and processing cases completed business assertions but timed out during shared archival. Both complete reruns and the final campaign recovery passed.
- The first E6 reached correct receiving, lot allocation and approved disposal, but its final lookup assumed a depleted lot remains in the default positive-balance catalogue. Corrected that assumption: reconcile initial 2 minus approved disposal 2, untouched fresh quantity/physical stock 2, and refusal of another unit from the exhausted lot. The whole E6 rerun passed.
- The corrected POS sale, stock, X/Z amounts and close reconciled at 153.50, but the script requested the X PDF after closure and the server correctly rejected that order with 422. Moved X PDF capture before closing and Z PDF capture after closing; the full POS rerun and final recovery passed.
- Live requests run serially under the shared lock with no automatic mutation retries. Every owned record is journaled before dependent checks, and interrupted work is recovered before another campaign selection. Raw failed attempts remain historical evidence; only the reviewed latest case result counts.

All 79 local safety/assessment checks passed. Developer PHPUnit, migrations, static-analysis and frontend suite counts were not independently reproduced in this QA-only repository.

## Every-check result

| Check | Result | Reviewed execution |
| --- | --- | --- |
| E1 supplier PO approval partial final receiving bill match installments statement | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-e-2026-12-03/run-3/execution-summary.json) |
| E2 open shift taxable discounted split-tender sale receipt movements X Z closure | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-e-2026-12-03/run-4/execution-summary.json) |
| E3 customised quotation selected font acceptance conversion installments customer statement | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-e-2026-12-03/run-2/execution-summary.json) |
| E3B debit-accounting posting allocation and refund-policy extension | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-e-2026-12-03/run-3/execution-summary.json) |
| E4 paid sale partial return draft issue eligible restock credit allocation refund balance | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-e-2026-12-03/run-3/execution-summary.json) |
| E5 transfer approval dispatch discrepancy receipt stage PDFs dispute resolution | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-e-2026-12-03/run-3/execution-summary.json) |
| E6 perishable PO lots receiving sale allocation expired counterpart disposal ledger | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-e-2026-12-03/run-3/execution-summary.json) |
| E6B staff disposal request separate manager approval rejection authority | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-e-2026-12-03/run-3/execution-summary.json) |
| E7 processing product sale linked queue technician station progression work order | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-e-2026-12-03/run-3/execution-summary.json) |

The portable ZIP includes redacted JSON, screenshots, native PDFs with SHA-256 hashes. Raw credentials, authentication states, traces, console logs and private recovery ledgers are excluded. No later stage, commit or push was performed.
