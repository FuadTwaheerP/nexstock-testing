# Stage D - confirmed application bugs

29 November 2026. Confirmed current application tickets only. Automation corrections and blocked prerequisites are separate.
**11 confirmed current ticket(s).**

## SD-DASH-001

### Title

Dashboard Stat Card still omits gross profit and net margin

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

Medium

### Step-by-step

1. Open Dashboard in the QA company.
2. Customize, Add Widget, Stat Card.
3. Inspect all available metrics without saving layout.

### Expected Result

Both gross profit and net margin can be configured as dashboard KPIs.

### Actual Result

Available metrics: Total Stock Value

On hand, valued at cost

Total Products

Products in the catalogue

Low Stock Items

At or below their reorder point

Total Suppliers

Registered suppliers

Total Customers

Customers on file, excluding walk-in

Total Orders

Issued invoices

Revenue

Total of issued invoices

Payments Received

Money received in the period

New Customers

Customers added in the period

Active Stores

Active branches

Pending Transfers

Inter-branch transfers awaiting dispatch

Inventory Value

Stock on hand at cost

Avg. Order Value

Revenue per issued invoice

Conversion Rate

Quotations converted to invoices

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D01-P2-DASH--0aa02-net-margin-KPI-availability-chromium-stage-d/SD-DASH-001.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D01-P2-DASH--0aa02-net-margin-KPI-availability-chromium-stage-d/attachments/stat-card-options-0ed0fca1168cfb88350f78ac77b3b66c068ac1d1.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Historical ticket: P2-DASH-001. Reproduced historical capability gap; a previously passed fix is not claimed to have regressed.

---

## SD-REG-001

### Title

Active register still has no cash in/out workflow

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

Medium

### Step-by-step

1. Open the closed register with QA marker and synthetic opening float 100.
2. Inspect the active register controls.

### Expected Result

Cash In and Cash Out accept amount and reason and update the cash ledger.

### Actual Result

Active register action buttons: Close register

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D03-P2-REG-0-da73a-gister-cash-in-out-controls-chromium-stage-d/SD-REG-001.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D03-P2-REG-0-da73a-gister-cash-in-out-controls-chromium-stage-d/attachments/open-owned-register-4776b3d0e2b2ce1180389a17c4540108318735cb.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Historical ticket: P2-REG-001. Reproduced historical capability gap; a previously passed fix is not claimed to have regressed.

---

## SD-REG-002

### Title

Register still lacks X and Z reports

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

Medium

### Step-by-step

1. Open one owned synthetic shift.
2. Inspect mid-shift report controls.
3. Close the owned shift at expected cash with zero variance.
4. Inspect closed-shift report/history controls.

### Expected Result

Generate and print a mid-shift X report and closed-shift Z report.

### Actual Result

X actions=0; Z actions=0.

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D04-P2-REG-0-476a8-d-shift-X-Z-report-controls-chromium-stage-d/SD-REG-002.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D04-P2-REG-0-476a8-d-shift-X-Z-report-controls-chromium-stage-d/attachments/active-x-report-surface-385b2927041dcb80445ac0f27fddf91ba3595908.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D04-P2-REG-0-476a8-d-shift-X-Z-report-controls-chromium-stage-d/attachments/closed-owned-shift-f018668e36d6fd104e8228d2e3e1cec989a48750.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D04-P2-REG-0-476a8-d-shift-X-Z-report-controls-chromium-stage-d/attachments/closed-z-report-surface-b76e682f567397a1b3818a3ef9224f1d220b0ae0.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Historical ticket: P2-REG-002. Reproduced historical capability gap; a previously passed fix is not claimed to have regressed.

---

## SD-CN-003

### Title

Linked credit editor lacks returned-stock location selection

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

High

### Step-by-step

1. Create and issue only the owned physical-product QA invoice; settle it with synthetic cash.
2. Create Credit Note and select its customer and exact issued invoice.
3. Choose Product return and add the physical product.
4. Inspect receiving warehouse/branch and restock controls without saving a credit.

### Expected Result

The linked product-return workflow allows the required receiving stock location.

### Actual Result

No restock or receiving branch/warehouse selector exists even for a selected paid physical-product source invoice and Product return reason.

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D05-P2-CN-00-dae99-it-return-location-controls-chromium-stage-d/SD-CN-003.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D05-P2-CN-00-dae99-it-return-location-controls-chromium-stage-d/attachments/native-draft-dfa60e52932b60ef2b92066bb5ffb372a9083b15.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D05-P2-CN-00-dae99-it-return-location-controls-chromium-stage-d/attachments/linked-physical-return-editor-dab93f3665363da2d015eef5114e07a750c56b3f.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D05-P2-CN-00-dae99-it-return-location-controls-chromium-stage-d/attachments/linked-return-source-ef649484c484e52aef22e0e2b4640d3ea5ccd7d1.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Historical ticket: P2-CN-003. Reproduced historical capability gap; a previously passed fix is not claimed to have regressed. Product-return reason selection exists. This ticket is limited to the still-missing optional receiving-location choice under the original P2-CN-003 expected result; no regression of reason-based automatic restock is claimed.

---

## SD-CN-004

### Title

Issued credit detail still has no invoice-allocation action

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

High

### Step-by-step

1. Sign in to Nexstock QA Company with the approved QA account.
2. Open Credit Notes and view explicitly owned QA credit ID 20 (/app/credit-notes/20), or an equivalent issued QA credit with remaining balance 100.
3. Confirm that the credit is issued/open and has positive remaining balance.
4. Inspect its detail actions for Allocate / Apply credit to invoice. Record refund and Print / Save as PDF are present, but allocation is absent.

### Expected Result

An eligible issued credit can be allocated to a customer invoice; refund recording is a separate action.

### Actual Result

Credit 20 has balance 100; actions: Credit Notes; Record refund; Print / Save as PDF. No allocation action exists.

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D06-P2-CN-00-bd590-refund-history-availability-chromium-stage-d/SD-CN-004.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D06-P2-CN-00-bd590-refund-history-availability-chromium-stage-d/attachments/owned-issued-credit-allocation-surface-e34cc75d76a47001de9f91f83f3d15eb186b6b20.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D06-P2-CN-00-bd590-refund-history-availability-chromium-stage-d/attachments/owned-credit-allocation-controls-a2f7c58fc30d077835970e42a288b099af1890ed.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Historical ticket: P2-CN-004. Reproduced historical capability gap; a previously passed fix is not claimed to have regressed. The observed eligible credit is explicitly owned historical credit 20 with a remaining balance of 100. This is an unavailable UI workflow, not a failed allocation calculation; no refund or allocation was submitted.

---

## SD-GRN-003

### Title

Standalone supplier goods receipt without PO remains unavailable

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

High

### Step-by-step

1. Inspect Purchase Orders, Suppliers and Store Inventory navigation/actions.
2. Look for a separate supplier receipt form without a purchase order.

### Expected Result

Create a separate GRN using supplier, product and quantity only; all other inputs optional (confirmed project contract).

### Actual Result

No standalone GRN entry is exposed on the inspected purchasing, supplier or inventory surfaces. PO receipt and Restock are different workflows.

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D07-P2-GRN-0-113fd--goods-receipt-availability-chromium-stage-d/SD-GRN-003.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D07-P2-GRN-0-113fd--goods-receipt-availability-chromium-stage-d/attachments/standalone-grn-1-39d7adf28f0f121b6e3f2250acff712d2e4ca5aa.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D07-P2-GRN-0-113fd--goods-receipt-availability-chromium-stage-d/attachments/standalone-grn-2-a423fe870c186a5502052aacb1c7d9abc208343e.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D07-P2-GRN-0-113fd--goods-receipt-availability-chromium-stage-d/attachments/standalone-grn-3-26881279e2b57012ca21c40a013e8c7a591fc557.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D07-P2-GRN-0-113fd--goods-receipt-availability-chromium-stage-d/attachments/restock-is-not-supplier-grn-5cbd7e2eed6d436994f0a61f6378f1eb13be9e81.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D07-P2-GRN-0-113fd--goods-receipt-availability-chromium-stage-d/attachments/restock-receipt-fields-f98c1de0e6aa8454455929f274e5b922afe6ca93.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D07-P2-GRN-0-113fd--goods-receipt-availability-chromium-stage-d/attachments/standalone-grn-discovery-0d16deff702331878c2f7df1a26b06e97238297a.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Historical ticket: P2-GRN-003. Reproduced historical capability gap; a previously passed fix is not claimed to have regressed.

---

## SD-REP-001

### Title

Standard sales report lacks required combined filters

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

Medium

### Step-by-step

1. Open Reports & Analytics.
2. Inspect standard sales report filters.

### Expected Result

Combine custom date range, cashier and payment method on the standard sales report.

### Actual Result

The settled standard-report UI exposes Report Focus, Reporting Horizon and Store / Branch selectors. No cashier or payment-method filter is exposed, so the required combined filter cannot be used. Custom-date behavior was not independently certified by this missing-filter check.

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D08-P2-REP-0-e80fd-payment-filter-availability-chromium-stage-d/SD-REP-001.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D08-P2-REP-0-e80fd-payment-filter-availability-chromium-stage-d/attachments/standard-sales-report-7c1f8271fa0e37fea3386f8d6f1ce7114c5a81e2.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Historical ticket: P2-REP-001. Reproduced historical capability gap; a previously passed fix is not claimed to have regressed.

---

## SD-REP-004

### Title

Standard fiscal reporting still lacks zero-rated and net VAT breakdown

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

Medium

### Step-by-step

1. Open Reports & Analytics.
2. Inspect report-focus options.
3. Select Business & Sales and inspect its actual tax/fiscal content.

### Expected Result

Fiscal reporting distinguishes collected VAT, zero-rated sales and net tax liability.

### Actual Result

Available report-focus options: Stock Movement; Low Stock Summary; Store Comparison; Business & Sales; Category Valuation; Product Performance. No zero-rated sales/net-tax-liability breakdown or dedicated fiscal report is exposed. Aggregate tax-collected text alone does not satisfy the requirement.

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D09-P2-REP-0-69a5a--fiscal-report-availability-chromium-stage-d/SD-REP-004.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D09-P2-REP-0-69a5a--fiscal-report-availability-chromium-stage-d/attachments/vat-report-surface-225157281c70617210a90001da657a6fa29f6034.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D09-P2-REP-0-69a5a--fiscal-report-availability-chromium-stage-d/attachments/business-sales-fiscal-content-9240d42838823de7940a85a11e7253a51e93dfa4.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D09-P2-REP-0-69a5a--fiscal-report-availability-chromium-stage-d/attachments/standard-fiscal-content-c91dee4e416e1e59691af4c0788fcbe0a2931c6a.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Historical ticket: P2-REP-004. Reproduced historical capability gap; a previously passed fix is not claimed to have regressed.

---

## SD-REP-006

### Title

Standard reports offer CSV but no PDF export

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

Medium

### Step-by-step

1. Open Reports & Analytics and wait for the report UI.
2. Visit all six reports in the report selector.
3. Inspect the active report export button and the Custom Report Generator format badge.
4. The deployed Compile & Export handler is also inspected read-only: it generates a CSV file.

### Expected Result

Each required standard report offers a native PDF export.

### Actual Result

All six report-focus variants use the CSV-only generator. Five panels also offer Export CSV; Business & Sales uses the generic Compile & Export action. The generator badge is CSV (.csv), the deployed handler saves .csv, and no PDF export choice is exposed.

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D10-P2-REP-0-07866-ort-across-standard-reports-chromium-stage-d/SD-REP-006.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D10-P2-REP-0-07866-ort-across-standard-reports-chromium-stage-d/attachments/report-export-surface-433873368ba35e5927fbf5cef729f9384befa265.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D10-P2-REP-0-07866-ort-across-standard-reports-chromium-stage-d/attachments/all-standard-report-export-actions-77efa97e35489ddf0a4db5252cd8e3c0f6f2a5f9.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-3/artifacts/boundaries.ui-D10-P2-REP-0-07866-ort-across-standard-reports-chromium-stage-d/attachments/settled-report-export-controls-aad0f29b10a5819c5ecf9fedd08e8c0e21c9495f.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/report-export-handler-evidence.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Historical ticket: P2-REP-006. Reproduced historical capability gap; a previously passed fix is not claimed to have regressed.

---

## SD-DOC-001

### Title

Document Builder still has no secondary brand colour setting

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

Medium

### Step-by-step

1. Open Document Builder.
2. Inspect brand colour controls without saving changes.

### Expected Result

Configure and preserve both primary and secondary company brand colours.

### Actual Result

Only primary brand colour is exposed; no named secondary colour control.

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D11-P2-DOC-0-05ef1--brand-colour-configuration-chromium-stage-d/SD-DOC-001.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D11-P2-DOC-0-05ef1--brand-colour-configuration-chromium-stage-d/attachments/document-brand-controls-6d987882f47c4c892d1b958af1df6be044b03667.json)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D11-P2-DOC-0-05ef1--brand-colour-configuration-chromium-stage-d/attachments/brand-colour-inputs-fead80749f3776c20bd2e36d52ad14aa8137a88b.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Historical ticket: P2-DOC-001. Reproduced historical capability gap; a previously passed fix is not claimed to have regressed.

---

## SD-FIN-001

### Title

Invoice creation accepts document total 1 for a line worth 200

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 29 November 2026.

### Priority

High

### Step-by-step

1. Authenticate to the approved QA company and create an owned active customer and tax-exempt service product priced at 200.
2. Capture a valid native draft request to POST /app/api/v1/sales/invoices.
3. Submit a new request with one item: quantity 1, price 200, line total 200; document subtotal 200, tax 0, discount 0, shipping 0, but total 1. Use only the owned customer/product IDs.
4. Observe HTTP 201 and record the new draft ID. GET /app/api/v1/sales/invoices/{id} and compare its document total with its item total.

### Expected Result

HTTP 422 for inconsistent arithmetic, or canonicalized total 200. A draft must not persist mutually inconsistent line/document amounts.

### Actual Result

HTTP 201; saved total=1; line total=200

### Attachment

- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D19-invoice--732b6-consistent-total-validation-chromium-stage-d/SD-FIN-001.png)
- [Live evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-2026-11-29/run-2/artifacts/boundaries.ui-D19-invoice--732b6-consistent-total-validation-chromium-stage-d/attachments/inconsistent-total-control-773093d9800d9a9056cd138af55191604d31b0b4.json)

### Comment

Fresh Stage D observation, 29 November 2026. All three feature phases remain in launch scope. No missing capability was treated as an approved exclusion. Only QA-company records; accounting-policy dependencies are separate. Reproduced in two separate owned drafts. Scope: authenticated draft creation and fresh persisted readback. Issued-ledger impact was not exercised. Retained QA examples are drafts 340 and 347, both cancelled during recovery. Exact sanitized request/response evidence is attached.

---

