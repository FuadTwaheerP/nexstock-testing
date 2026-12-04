# Stage D production fix retest — confirmed application bugs

Live evidence: 1 December 2026. Report finalized: 2 December 2026. Current confirmed failures from that retest only. Corrected automation and untested prerequisites are documented separately.
**4 confirmed application ticket(s).**

## RDF-FIN-CREDIT-EXEMPT

### Title

An exempt 200-line credit can be issued with an allocatable balance of 231 (SD-FIN-001 remains open)

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows / Chromium / Playwright 1.62.1; 1920 × 1080; 1 December 2026. Owner account; owned synthetic QA records only.

### Priority

High

### Step-by-step

1. Create an active owned QA customer and a service priced 200, taxable=false, vat_class=exempt. Verify company taxRegistered=false and taxPercentage=0.
2. Use the native credit-note editor to capture a coherent draft: billing correction, one product, quantity 1, price 200 and line total 200. No linked invoice, tax, shipping or other lines.
3. POST /app/api/v1/sales/credit-notes with the same native request, changing only totalAmount to 201. Repeat separately with totalAmount=231.
4. GET each saved credit by its returned ID; compare document total and remainingBalance with the 200 exempt line.
5. POST /app/api/v1/sales/credit-notes/{231-credit-id}/issue and GET the resource again.

### Expected Result

Reject excess totals with HTTP 422 sales.totals_inconsistent; do not persist or issue credit above the tax-exempt 200 line. A coherent 200 credit remains accepted.

### Actual Result

Both 201 and 231 requests returned HTTP 201 and persisted those totals/remaining balances against a 200 line. In the repeated run, credit 38 (CN-S3HBZM) issued with HTTP 200: status=open, total=231, remainingBalance=231, allocatable=true, while quantity=1, price=200 and line total=200. A much larger total of 1,000 was correctly rejected, so the guard exists but does not enforce this exempt-line boundary.

### Attachment

- [exempt-credit-ceiling.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/artifacts/arithmetic.ui-F03-SD-FIN-0-077a5-ing-with-persisted-readback-chromium-stage-d/exempt-credit-ceiling.json)
- [overstated-credit-issue.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/artifacts/arithmetic.ui-F03-SD-FIN-0-077a5-ing-with-persisted-readback-chromium-stage-d/overstated-credit-issue.json)
- [overstated-credit-immediate-recovery.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/artifacts/arithmetic.ui-F03-SD-FIN-0-077a5-ing-with-persisted-readback-chromium-stage-d/overstated-credit-immediate-recovery.json)

### Comment

Confirmed by saved-resource readback and issuance, not HTTP success alone. The issued synthetic balance was immediately cleared through a record-only bank refund; no provider transaction occurred. Group the earlier credit-note excess-total candidate under this ticket. Derive allowable VAT from the effective tax class/company context; the exact erroneous upper threshold and backend implementation are not established by this QA repository.

---

## RDF-REGISTER-REFUND

### Title

Native Cash credit-note refund settles the credit but is omitted from drawer cash and X report (SD-REG-001/002)

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows / Chromium / Playwright 1.62.1; 1920 × 1080; 1 December 2026. Owner account; owned synthetic QA records only.

### Priority

High

### Step-by-step

1. Create and settle an owned 200 invoice. Create and issue a linked billing-correction credit for 100 for the same QA customer.
2. Apply 40 of that credit to another owned unpaid 200 invoice; verify credit remainingBalance=60 and invoice due=160.
3. Open a dedicated QA register with opening float 500 and no sales in the shift. Record Cash In 20 (Float top-up) and Cash Out 10 (Petty cash). Confirm expected cash=510.
4. Open the credit details page, select Record refund, amount 60 and native method Cash. Submit once.
5. Reload the credit, GET /app/api/v1/pos/register and GET /app/api/v1/pos/register/{owned-id}/x-report.

### Expected Result

The credit settles with allocatedAmount=40, refundedAmount=60 and remainingBalance=0. The active drawer and X report record cash refunds of 60 and expected cash 500+20−10−60=450.

### Actual Result

The native request {amount:60,method:"Cash"} returned HTTP 201 and correctly settled the credit, but the active register still reported expected_cash=510 and cash_refunds=0. X report refunds count/total/cash and cash.cash_refunds were all 0, with cash.expected=510. In the first reproduction this was credit 35 (CN-FO694X), register 15; movements contained only the 20 in and 10 out. The later Z report reproduced the omitted refund: expected cash 510 versus counted 450, variance -60; A4 and correctly requested 80 mm (paper=roll) artifacts generated successfully.

### Attachment

- [allocated-credit-cash-refund.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/artifacts/operations.ui-O04-SD-REG-0-4c8da-llocated-credit-cash-refund-chromium-stage-d/allocated-credit-cash-refund.json)
- [refund-drawer-oracle.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/artifacts/operations.ui-O04-SD-REG-0-4c8da-llocated-credit-cash-refund-chromium-stage-d/refund-drawer-oracle.json)
- [x-report-json.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-5/artifacts/operations.ui-O05-SD-REG-0-cb361-s-after-movement-and-refund-chromium-stage-d/x-report-json.json)
- [z-report-json.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/artifacts/operations.ui-O05-SD-REG-0-cb361-s-after-movement-and-refund-chromium-stage-d/z-report-json.json)
- [x-report-roll.pdf](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/artifacts/operations.ui-O05-SD-REG-0-cb361-s-after-movement-and-refund-chromium-stage-d/x-report-roll.pdf)
- [z-report-a4.pdf](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/artifacts/operations.ui-O05-SD-REG-0-cb361-s-after-movement-and-refund-chromium-stage-d/z-report-a4.pdf)

### Comment

One refund-accounting defect affects the register and its reports; do not raise duplicate X/Z tickets for the same missing refund. Valid cash movements and a Cash Out exceeding drawer cash were independently verified. The native method value is capitalized Cash; normalization/current-shift attribution should be reviewed, but QA has not established the backend root cause. All tender/refund entries were synthetic; physical drawer operation was skipped.

---

## RDF-REPORT-EXTRA-PDF

### Title

Profit/net-margin and AR/AP aging standard reports still offer CSV only (SD-REP-006 partially fixed)

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows / Chromium / Playwright 1.62.1; 1920 × 1080; 1 December 2026. Owner account; owned synthetic QA records only.

### Priority

Medium

### Step-by-step

1. Open Reports & Analytics as the QA company owner.
2. Select Profit & net margin; wait for the report panel and inspect its export actions.
3. Repeat for Accounts receivable aging and Accounts payable aging.
4. Compare with the report-focus generator, which now offers PDF/CSV for the other standard report types.

### Expected Result

Every standard report exposes a native PDF export as well as CSV, including the profit/net-margin and AR/AP aging reports, as stated in the amended fix.

### Actual Result

All three loaded native report panels exposed a single Export CSV action and no PDF export. The generic report-focus options do not offer these three report types as an alternative. In contrast, PDF and CSV generation/download passed for stockMovement, lowStockSummary, storeComparison, categoryValuation, salesByProduct, productProfitability, salesSummary and vatReturn.

### Attachment

- [margin-aging-export-controls.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/artifacts/reporting.ui-R04-SD-REP-00-ca7ca--native-export-availability-chromium-stage-d/margin-aging-export-controls.json)
- [export-1.png](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/artifacts/reporting.ui-R04-SD-REP-00-ca7ca--native-export-availability-chromium-stage-d/export-1.png)
- [export-2.png](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/artifacts/reporting.ui-R04-SD-REP-00-ca7ca--native-export-availability-chromium-stage-d/export-2.png)
- [export-3.png](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-6/artifacts/reporting.ui-R04-SD-REP-00-ca7ca--native-export-availability-chromium-stage-d/export-3.png)

### Comment

Group these three identical missing PDF capabilities in one ticket. This does not claim the newly added eight generator PDF types are broken. QA verified the native owner-facing panels and inspected their deployed CSV-only handlers; undocumented backend PDF routes were not guessed or treated as failures. Add the native actions and verify that PDF filters/data match CSV.

---

## RDF-SECONDARY-PRINT

### Title

Credit-note and debit-note native Print/PDF output ignores the saved secondary brand colour (SD-DOC-001 partially fixed)

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows / Chromium / Playwright 1.62.1; 1920 × 1080; 1 December 2026. Owner account; owned synthetic QA records only. Current account theme: dark. PDF background graphics enabled; no physical printer.

### Priority

Medium

### Step-by-step

1. In Document Builder save secondary_color=#c026d3. Confirm it persists through a fresh template GET and reload.
2. Select Modern preset, retaining that secondary colour; reload an owned Credit Note details page.
3. Click its native Print / Save as PDF action and render the resulting print styles to PDF.
4. Reload an owned Debit Note details page and click its native PDF action, which invokes browser print. Render the same print styles to PDF.
5. Repeat both document types with Classic selected and then the saved Canvas layout. Confirm saved template settings before each pair.
6. Compare the six resulting PDFs with the Invoice/Quotation PDF controls using the same accent.

### Expected Result

The saved secondary colour is applied to the customer-facing native Credit Note and Debit Note PDF/print output in each supported selected layout, matching the amended every-PDF-family claim.

### Actual Result

All six Credit Note/Debit Note print PDFs lacked the saved #c026d3 accent. The credit-note output retained a teal banner/total and the debit-note output retained its teal heading/icon; the appearance remained the legacy view when Modern, Classic and Canvas preferences changed. Fresh template resources confirmed secondary_color=#c026d3 and the selected layout before each pair. Native actions were invoked and the print observer incremented. All six server Invoice/Quotation controls contained the saved accent, so saving/configuration itself works. Other teal/green colours printed, so this was not a monochrome or disabled-background setting.

### Attachment

- [secondary-credit-debit-print-colours.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/artifacts/documents.ui-B02-SD-DOC-00-b42ac-n-preset-and-canvas-layouts-chromium-stage-d/secondary-credit-debit-print-colours.json)
- [print-template-modern.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/artifacts/documents.ui-B02-SD-DOC-00-b42ac-n-preset-and-canvas-layouts-chromium-stage-d/print-template-modern.json)
- [print-template-classic.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/artifacts/documents.ui-B02-SD-DOC-00-b42ac-n-preset-and-canvas-layouts-chromium-stage-d/print-template-classic.json)
- [print-template-canvas.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/artifacts/documents.ui-B02-SD-DOC-00-b42ac-n-preset-and-canvas-layouts-chromium-stage-d/print-template-canvas.json)
- [modern-credit-note-browser-print.pdf](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/artifacts/documents.ui-B02-SD-DOC-00-b42ac-n-preset-and-canvas-layouts-chromium-stage-d/modern-credit-note-browser-print.pdf)
- [modern-debit-note-browser-print.pdf](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/artifacts/documents.ui-B02-SD-DOC-00-b42ac-n-preset-and-canvas-layouts-chromium-stage-d/modern-debit-note-browser-print.pdf)
- [canvas-credit-note-browser-print.pdf](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/artifacts/documents.ui-B02-SD-DOC-00-b42ac-n-preset-and-canvas-layouts-chromium-stage-d/canvas-credit-note-browser-print.pdf)
- [canvas-debit-note-browser-print.pdf](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-8/artifacts/documents.ui-B02-SD-DOC-00-b42ac-n-preset-and-canvas-layouts-chromium-stage-d/canvas-debit-note-browser-print.pdf)
- [modern-invoice.pdf](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-retest-2026-12-01/run-7/artifacts/documents.ui-B01-SD-DOC-00-10c03-nce-preview-and-preset-PDFs-chromium-stage-d/modern-invoice.pdf)

### Comment

Group both affected native print families and their repeated layouts under this missing branding binding. This does not claim the server Invoice/Quotation PDF controls failed. The native Debit Note PDF button invokes window.print; no undocumented backend PDF route was guessed. PDFs were rendered with Chromium print media and background graphics, parsed for painted colours and visually inspected. Original template settings were restored in finally; subsequent unset-colour PDF control passed. Physical print-device output remains skipped.

---

