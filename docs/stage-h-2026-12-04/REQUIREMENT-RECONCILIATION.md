# Stage H - all-phase requirement reconciliation

All 177 launch entries remain in scope (51 Phase 1, 65 Phase 2, 61 Phase 3). The 31 Stage H functional cases form a bounded regression campaign. This table preserves the remaining full-feature acceptance coverage. This record explicitly distinguishes requirements with scoped fresh evidence, blocked extensions, physical skips and features not functionally retested in H. No entry is certified as complete from a related journey alone. H02 read/navigation checks do not close a feature. Historical source evidence remains historical.

## Phase 1

51 entries: 29 SCOPED CURRENT EVIDENCE / INCOMPLETE; 16 NOT FUNCTIONALLY RETESTED IN H; 3 PHYSICAL SKIPPED / SOFTWARE SCOPE ONLY; 3 BLOCKED OR PARTIAL EXTENSION.

## Phase 2

65 entries: 29 NOT FUNCTIONALLY RETESTED IN H; 31 SCOPED CURRENT EVIDENCE / INCOMPLETE; 5 BLOCKED OR PARTIAL EXTENSION.

## Phase 3

61 entries: 23 NOT FUNCTIONALLY RETESTED IN H; 19 SCOPED CURRENT EVIDENCE / INCOMPLETE; 16 BLOCKED OR PARTIAL EXTENSION; 3 PHYSICAL SKIPPED / SOFTWARE SCOPE ONLY.

## Every launch entry

| ID | Phase | Feature | Current disposition | Evidence / remaining limit |
| --- | --- | --- | --- | --- |
| F01-a | 2 | Dashboard & Executive Analytics: KPI Metric Cards | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F01-b | 2 | Dashboard & Executive Analytics: Revenue & Sales Velocity Charts | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F01-c | 2 | Dashboard & Executive Analytics: Top-Selling & Fast-Moving Products | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F01-d | 2 | Dashboard & Executive Analytics: Low Stock Alert Panel | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F01-e | 2 | Dashboard & Executive Analytics: Recent Transaction Feed | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F01-f | 2 | Dashboard & Executive Analytics: Multi-Branch Scope Switcher | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F02-a | 1 | Products & Catalog Management: Add Product | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 fixture creation, tax setup and owned archive recovery |
| F02-b | 1 | Products & Catalog Management: Edit Product | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 fixture creation, tax setup and owned archive recovery |
| F02-c | 1 | Products & Catalog Management: Delete / Archive Product | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 fixture creation, tax setup and owned archive recovery |
| F02-d | 1 | Products & Catalog Management: Product Variants & Attributes | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F02-e | 1 | Products & Catalog Management: Categories & Organization | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F02-f | 1 | Products & Catalog Management: Barcode Scanning & Management | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F02-g | 1 | Products & Catalog Management: Units of Measure (UOM) | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F02-h | 1 | Products & Catalog Management: Pricing Rules & Taxes | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 fixture creation, tax setup and owned archive recovery |
| F02-i | 1 | Products & Catalog Management: Media & Product Photography | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F02-j | 2 | Products & Catalog Management: Bulk Catalog Operations | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F02-k | 3 | Products & Catalog Management: Product Bundles & Kits (BOM / Composite Items) | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F02-l | 3 | Products & Catalog Management: Custom Category Fields | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F03-a | 1 | Stores & Branches (Multi-Location): Add Branch / Store / Warehouse | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F03-b | 1 | Stores & Branches (Multi-Location): Edit Branch Settings | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F03-c | 1 | Stores & Branches (Multi-Location): Independent Branch Stock Levels | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 stock setup, independent branch reads and movement reconciliation; G04 final-unit probe |
| F03-d | 1 | Stores & Branches (Multi-Location): Switch Active Branch | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F03-e | 2 | Stores & Branches (Multi-Location): Branch Staff Assignment | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F03-f | 2 | Stores & Branches (Multi-Location): Deactivate / Close Branch | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F03-g | 3 | Stores & Branches (Multi-Location): Comparative Branch Performance Analytics | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F04-a | 1 | Stock Adjustments: Create Stock Adjustment | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 stock setup, independent branch reads and movement reconciliation; G04 final-unit probe |
| F04-b | 1 | Stock Adjustments: Reason Code Tracking | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 stock setup, independent branch reads and movement reconciliation; G04 final-unit probe |
| F04-c | 1 | Stock Adjustments: Inventory Valuation Impact | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F04-d | 1 | Stock Adjustments: Adjustment History & Audit Trail | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 stock setup, independent branch reads and movement reconciliation; G04 final-unit probe |
| F04-e | 3 | Stock Adjustments: Multi-Item Batch Adjustment Vouchers | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F05-a | 2 | Stock Transfers (Inter-Branch): Create Transfer Request | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E5 transfer/discrepancy/dispute/PDF chain; monetary/independent-manager limits retained |
| F05-b | 2 | Stock Transfers (Inter-Branch): In-Transit Workflow Tracking | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E5 transfer/discrepancy/dispute/PDF chain; monetary/independent-manager limits retained |
| F05-c | 2 | Stock Transfers (Inter-Branch): Receiving Stock Transfer | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E5 transfer/discrepancy/dispute/PDF chain; monetary/independent-manager limits retained |
| F05-d | 2 | Stock Transfers (Inter-Branch): Transfer Ledger & Audit History | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E5 transfer/discrepancy/dispute/PDF chain; monetary/independent-manager limits retained |
| F05-e | 3 | Stock Transfers (Inter-Branch): Printable Dispatch Manifests & Delivery Slips | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E5 transfer/discrepancy/dispute/PDF chain; monetary/independent-manager limits retained |
| F05-f | 3 | Stock Transfers (Inter-Branch): Transit Damage & Discrepancy Dispute Logging | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E5 transfer/discrepancy/dispute/PDF chain; monetary/independent-manager limits retained |
| F06-a | 2 | Stock Counts (Physical Inventory Audits): Physical Stock Count Entry | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F06-b | 2 | Stock Counts (Physical Inventory Audits): Discrepancy & Variance Calculation | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F06-c | 2 | Stock Counts (Physical Inventory Audits): One-Click Reconciliation | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F06-d | 3 | Stock Counts (Physical Inventory Audits): Scheduled Cycle Count Audits by Category | BLOCKED OR PARTIAL EXTENSION | H07 / Stage F: actual scheduler or controlled delivery/receiver resources unavailable |
| F06-e | 3 | Stock Counts (Physical Inventory Audits): Live Barcode Scanner Count Auditing | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F07-a | 3 | Shelf Life & Expiry Tracking (Batches & Lots): Batch / Lot Number Assignment | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E6 received lots, sale allocation and owner disposal; natural ageing/two-actor limits retained |
| F07-b | 3 | Shelf Life & Expiry Tracking (Batches & Lots): Expiry Date Tracking | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E6 received lots, sale allocation and owner disposal; natural ageing/two-actor limits retained |
| F07-c | 3 | Shelf Life & Expiry Tracking (Batches & Lots): Expiry Warning System | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F07-d | 3 | Shelf Life & Expiry Tracking (Batches & Lots): FIFO / FEFO Inventory Rules | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E6 received lots, sale allocation and owner disposal; natural ageing/two-actor limits retained |
| F07-e | 3 | Shelf Life & Expiry Tracking (Batches & Lots): Expired Stock Disposal Workflow | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E6 received lots, sale allocation and owner disposal; natural ageing/two-actor limits retained |
| F08-a | 1 | Point of Sale (POS) & Checkout: High-Speed Barcode Scanning & Search | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 native search/cart, one discount/tax/split-tender/change control |
| F08-b | 1 | Point of Sale (POS) & Checkout: Visual Product Grid | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 native search/cart, one discount/tax/split-tender/change control |
| F08-c | 1 | Point of Sale (POS) & Checkout: Cart Operations | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 native search/cart, one discount/tax/split-tender/change control |
| F08-d | 1 | Point of Sale (POS) & Checkout: Customer Linking | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F08-e | 1 | Point of Sale (POS) & Checkout: Discounts & Promotions | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 native search/cart, one discount/tax/split-tender/change control |
| F08-f | 1 | Point of Sale (POS) & Checkout: Tax Engine | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 native search/cart, one discount/tax/split-tender/change control |
| F08-g | 1 | Point of Sale (POS) & Checkout: Multi-Tender Payments | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 native search/cart, one discount/tax/split-tender/change control |
| F08-h | 1 | Point of Sale (POS) & Checkout: Change Calculator | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 native search/cart, one discount/tax/split-tender/change control |
| F08-i | 1 | Point of Sale (POS) & Checkout: Thermal Receipt Printing | PHYSICAL SKIPPED / SOFTWARE SCOPE ONLY | Explicit user physical-device skip; software PDFs/print dispatch are separate evidence |
| F08-j | 2 | Point of Sale (POS) & Checkout: Park / Hold Orders | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F08-k | 2 | Point of Sale (POS) & Checkout: Cash Sale vs Invoice Conversion | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F08-l | 3 | Point of Sale (POS) & Checkout: Offline Resilience (IndexedDB) | SCOPED CURRENT EVIDENCE / INCOMPLETE | Stage G G01-G03 adjacent fresh offline/replay evidence; not a repeated H feature pass |
| F08-m | 3 | Point of Sale (POS) & Checkout: Customer Loyalty Points Redemptions at POS | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F09-a | 2 | Cash Register & Shift Management: Open Register / Shift | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 shift movements, reconciliation and software X/Z PDFs; physical output excluded |
| F09-b | 2 | Cash Register & Shift Management: Cash In / Cash Out (Pay-Ins & Pay-Outs) | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 shift movements, reconciliation and software X/Z PDFs; physical output excluded |
| F09-c | 2 | Cash Register & Shift Management: Close Register / Shift | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 shift movements, reconciliation and software X/Z PDFs; physical output excluded |
| F09-d | 2 | Cash Register & Shift Management: Thermal X-Reports & Z-Reports | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 shift movements, reconciliation and software X/Z PDFs; physical output excluded |
| F09-e | 2 | Cash Register & Shift Management: Shift Reconciliation History | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 shift movements, reconciliation and software X/Z PDFs; physical output excluded |
| F10-a | 3 | Orders Queue (Workshop / Kitchen Processing): Live Order Queue Display | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E7 processing sale/queue/assignment/history/software ticket; distinct technician/physical output unverified |
| F10-b | 3 | Orders Queue (Workshop / Kitchen Processing): Ticket Assignment | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E7 processing sale/queue/assignment/history/software ticket; distinct technician/physical output unverified |
| F10-c | 3 | Orders Queue (Workshop / Kitchen Processing): Kitchen / Work Order Thermal Printing | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E7 processing sale/queue/assignment/history/software ticket; distinct technician/physical output unverified |
| F11-a | 2 | Quotations & Cost Estimates: Create Quotation | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3 quotation/font/PDF/status/conversion, plus Stage G G05 duplicate conversion |
| F11-b | 2 | Quotations & Cost Estimates: Negotiated Pricing & Commercial Terms | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F11-c | 2 | Quotations & Cost Estimates: Branded PDF Generation & Printing | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3 quotation/font/PDF/status/conversion, plus Stage G G05 duplicate conversion |
| F11-d | 2 | Quotations & Cost Estimates: Status Pipeline | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3 quotation/font/PDF/status/conversion, plus Stage G G05 duplicate conversion |
| F11-e | 2 | Quotations & Cost Estimates: One-Click Conversion | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3 quotation/font/PDF/status/conversion, plus Stage G G05 duplicate conversion |
| F12-a | 1 | Invoicing & Commercial Sales Billing: Create Tax Invoice | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3/E4 native drafts, issue, collections, custom text/font and PDF |
| F12-b | 1 | Invoicing & Commercial Sales Billing: Installment & Partial Payments | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3/E4 native drafts, issue, collections, custom text/font and PDF |
| F12-c | 1 | Invoicing & Commercial Sales Billing: Due Dates & Commercial Payment Terms | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3/E4 native drafts, issue, collections, custom text/font and PDF |
| F12-d | 1 | Invoicing & Commercial Sales Billing: Invoice Lifecycle Tracking | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3/E4 native drafts, issue, collections, custom text/font and PDF |
| F12-e | 1 | Invoicing & Commercial Sales Billing: Branded PDF Export & Print | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3/E4 native drafts, issue, collections, custom text/font and PDF |
| F12-f | 3 | Invoicing & Commercial Sales Billing: Automated Recurring Invoicing | BLOCKED OR PARTIAL EXTENSION | H07 / Stage F: actual scheduler or controlled delivery/receiver resources unavailable |
| F12-g | 3 | Invoicing & Commercial Sales Billing: Multi-Currency Billing | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F12-h | 3 | Invoicing & Commercial Sales Billing: Automated Overdue Payment Email Reminders | BLOCKED OR PARTIAL EXTENSION | H07 / Stage F: actual scheduler or controlled delivery/receiver resources unavailable |
| F13-a | 2 | Credit Notes: Issue Credit Note | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E4 return/credit/restock/allocation/refund; H03 exempt ceiling and Stage G G06 issue overlap |
| F13-b | 2 | Credit Notes: Return Reason Logging | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E4 return/credit/restock/allocation/refund; H03 exempt ceiling and Stage G G06 issue overlap |
| F13-c | 2 | Credit Notes: Inventory Restock Integration | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E4 return/credit/restock/allocation/refund; H03 exempt ceiling and Stage G G06 issue overlap |
| F13-d | 2 | Credit Notes: Credit Allocation | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E4 return/credit/restock/allocation/refund; H03 exempt ceiling and Stage G G06 issue overlap |
| F13-e | 2 | Credit Notes: Credit Note PDF Export & Print | SCOPED CURRENT EVIDENCE / INCOMPLETE | H12 Credit/Debit Classic software print secondary colour/letterhead only; H11 native Cash refund drawer/X-Z control complements E4 |
| F13-f | 3 | Credit Notes: Standalone Credit Notes without Invoice Link | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E4 return/credit/restock/allocation/refund; H03 exempt ceiling and Stage G G06 issue overlap |
| F14-a | 3 | Debit Notes: Issue Debit Note | BLOCKED OR PARTIAL EXTENSION | H-C1/H-C2 E3B: draft exercised; issued accounting/dispatch/policy extension blocked |
| F14-b | 3 | Debit Notes: Invoice Reference Linking | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3B linked service debit draft/software PDF only; issued/dispatch extension blocked |
| F14-c | 3 | Debit Notes: PDF Generation & Dispatch | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3B linked service debit draft/software PDF only; issued/dispatch extension blocked |
| F15-a | 2 | Purchasing & Purchase Orders (PO): Create Purchase Order | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained |
| F15-b | 2 | Purchasing & Purchase Orders (PO): Status Lifecycle | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained |
| F15-c | 2 | Purchasing & Purchase Orders (PO): Purchase Order PDF Export | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F15-d | 2 | Purchasing & Purchase Orders (PO): Fulfillment Tracking | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained |
| F15-e | 3 | Purchasing & Purchase Orders (PO): Automated Low-Stock Reordering | BLOCKED OR PARTIAL EXTENSION | H07 / Stage F: actual scheduler or controlled delivery/receiver resources unavailable |
| F15-f | 3 | Purchasing & Purchase Orders (PO): Direct Supplier Email Transmission | BLOCKED OR PARTIAL EXTENSION | H07 / Stage F: actual scheduler or controlled delivery/receiver resources unavailable |
| F16-a | 2 | Goods Receipt Notes (GRN): Receive Goods | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained |
| F16-b | 2 | Goods Receipt Notes (GRN): Partial Shipment Support | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained |
| F16-c | 2 | Goods Receipt Notes (GRN): Automatic Inventory Increment | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained |
| F16-d | 2 | Goods Receipt Notes (GRN): Damage & Shortage Logging | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F16-e | 3 | Goods Receipt Notes (GRN): Batch & Expiry Capture at Ingestion | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained |
| F17-a | 2 | Bills & Accounts Payable (AP): Create Vendor Bill | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained |
| F17-b | 2 | Bills & Accounts Payable (AP): Record Bill Payments | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained |
| F17-c | 2 | Bills & Accounts Payable (AP): Payables Aging & Due Dates | SCOPED CURRENT EVIDENCE / INCOMPLETE | H04 native net-margin/AR/AP-aging PDF action/download/parse only; full numerical parity not repeated |
| F17-d | 3 | Bills & Accounts Payable (AP): 3-Way Reconciliation (PO vs GRN vs Bill) | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained |
| F18-a | 1 | Suppliers & Vendor Management: Add Supplier | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1 owned supplier/history/statement PDF and recovery |
| F18-b | 1 | Suppliers & Vendor Management: Edit / Deactivate Supplier | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1 owned supplier/history/statement PDF and recovery |
| F18-c | 1 | Suppliers & Vendor Management: Credit Terms & Payment Conditions | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F18-d | 2 | Suppliers & Vendor Management: Supplier Transaction History | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1 owned supplier/history/statement PDF and recovery |
| F18-e | 3 | Suppliers & Vendor Management: Supplier Product Catalogs & Preferred Vendor SKUs | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F18-f | 3 | Suppliers & Vendor Management: Supplier Account Statement Export | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E1 owned supplier/history/statement PDF and recovery |
| F19-a | 1 | Customers & Accounts Receivable (AR): Add Customer | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 owned customer/collections/statement and inactive-zero recovery |
| F19-b | 1 | Customers & Accounts Receivable (AR): Edit / Archive Customer | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 owned customer/collections/statement and inactive-zero recovery |
| F19-c | 1 | Customers & Accounts Receivable (AR): Outstanding Balances & Statements | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 owned customer/collections/statement and inactive-zero recovery |
| F19-d | 1 | Customers & Accounts Receivable (AR): Complete Purchase History | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F19-e | 3 | Customers & Accounts Receivable (AR): Customer Groups & Tiers (Retail, Wholesale, VIP) | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F19-f | 3 | Customers & Accounts Receivable (AR): Strict Credit Limit Blocking | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F20-a | 2 | Reports & Business Intelligence: Sales Summary Reports | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F20-b | 2 | Reports & Business Intelligence: Product Sales Performance Reports | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F20-c | 2 | Reports & Business Intelligence: Inventory Valuation Reports | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F20-d | 2 | Reports & Business Intelligence: Low Stock & Stockout Reports | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F20-e | 2 | Reports & Business Intelligence: Tax & Fiscal VAT Reports | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F20-f | 2 | Reports & Business Intelligence: Data Export Formats | SCOPED CURRENT EVIDENCE / INCOMPLETE | H04 native net-margin/AR/AP-aging PDF action/download/parse only; full numerical parity not repeated |
| F20-g | 3 | Reports & Business Intelligence: Gross Profit & Net Margin Deep-Dive | SCOPED CURRENT EVIDENCE / INCOMPLETE | H04 native net-margin/AR/AP-aging PDF action/download/parse only; full numerical parity not repeated |
| F20-h | 3 | Reports & Business Intelligence: Stock Movement & Velocity Ledger | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F20-i | 3 | Reports & Business Intelligence: Customer & Supplier Aging Debtors/Creditors Analysis | SCOPED CURRENT EVIDENCE / INCOMPLETE | H04 native net-margin/AR/AP-aging PDF action/download/parse only; full numerical parity not repeated |
| F21-a | 3 | Custom Report Builder & Scheduled Delivery: Visual Custom Report Builder | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F21-b | 3 | Custom Report Builder & Scheduled Delivery: Saved Report Templates | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F21-c | 3 | Custom Report Builder & Scheduled Delivery: Automated Scheduled Reports via Cron Email | BLOCKED OR PARTIAL EXTENSION | H07 / Stage F: actual scheduler or controlled delivery/receiver resources unavailable |
| F22-a | 2 | Document Builder & Visual Template Designer: Brand Theme Customization | SCOPED CURRENT EVIDENCE / INCOMPLETE | H12 Credit/Debit Classic software print secondary colour/letterhead only; H11 native Cash refund drawer/X-Z control complements E4 |
| F22-b | 2 | Document Builder & Visual Template Designer: Header & Footer Notes | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F22-c | 2 | Document Builder & Visual Template Designer: Standard Template Presets | SCOPED CURRENT EVIDENCE / INCOMPLETE | H12 Credit/Debit Classic software print secondary colour/letterhead only; H11 native Cash refund drawer/X-Z control complements E4 |
| F22-d | 2 | Document Builder & Visual Template Designer: Real-Time Document Preview | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F22-e | 3 | Document Builder & Visual Template Designer: Drag-and-Drop Visual Canvas Designer | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F22-f | 3 | Document Builder & Visual Template Designer: Custom Font Upload & Management | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E3 select an existing uploaded font and inspect painted PDF face; new upload/management not repeated |
| F23-a | 2 | Users, Roles & Access Control (RBAC): Invite / Add Users | BLOCKED OR PARTIAL EXTENSION | H06: isolated identities/tenant/security recovery resources unavailable |
| F23-b | 2 | Users, Roles & Access Control (RBAC): Edit User Profiles & Password Reset | BLOCKED OR PARTIAL EXTENSION | H06: isolated identities/tenant/security recovery resources unavailable |
| F23-c | 2 | Users, Roles & Access Control (RBAC): Deactivate / Revoke User Access | BLOCKED OR PARTIAL EXTENSION | H06: isolated identities/tenant/security recovery resources unavailable |
| F23-d | 2 | Users, Roles & Access Control (RBAC): Built-In Predefined Roles | BLOCKED OR PARTIAL EXTENSION | H06: isolated identities/tenant/security recovery resources unavailable |
| F23-e | 2 | Users, Roles & Access Control (RBAC): Branch-Level Scoping | BLOCKED OR PARTIAL EXTENSION | H06: isolated identities/tenant/security recovery resources unavailable |
| F23-f | 3 | Users, Roles & Access Control (RBAC): Granular Custom Permission Matrix Builder | BLOCKED OR PARTIAL EXTENSION | H06: isolated identities/tenant/security recovery resources unavailable |
| F24-a | 1 | Security, Sessions & Authentication: Secure Authentication & Password Policies | SCOPED CURRENT EVIDENCE / INCOMPLETE | H05 own login/reload/logout/ended-token/anonymous denial; full password policy and inactivity clock not repeated |
| F24-b | 1 | Security, Sessions & Authentication: Password Reset & Update | BLOCKED OR PARTIAL EXTENSION | H06: isolated identities/tenant/security recovery resources unavailable |
| F24-c | 1 | Security, Sessions & Authentication: Session Inactivity Timeout | SCOPED CURRENT EVIDENCE / INCOMPLETE | H05 own login/reload/logout/ended-token/anonymous denial; full password policy and inactivity clock not repeated |
| F24-d | 3 | Security, Sessions & Authentication: Two-Factor Authentication (2FA / TOTP) | BLOCKED OR PARTIAL EXTENSION | H06: isolated identities/tenant/security recovery resources unavailable |
| F24-e | 3 | Security, Sessions & Authentication: Backup Recovery Codes | BLOCKED OR PARTIAL EXTENSION | H06: isolated identities/tenant/security recovery resources unavailable |
| F24-f | 3 | Security, Sessions & Authentication: Remote Active Session Revocation | BLOCKED OR PARTIAL EXTENSION | H06: isolated identities/tenant/security recovery resources unavailable |
| F25-a | 2 | Audit Logs & System Activity: Comprehensive Activity Stream | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F25-b | 2 | Audit Logs & System Activity: Filtering & Search | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F25-c | 3 | Audit Logs & System Activity: Before-and-After Value Diffs | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F25-d | 3 | Audit Logs & System Activity: Compliance Export (CSV/JSON) | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F26-a | 3 | Integrations, REST API & Webhooks: API Key Management | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F26-b | 3 | Integrations, REST API & Webhooks: Scoped Permissions per Key | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F26-c | 3 | Integrations, REST API & Webhooks: Full RESTful API Documentation | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F26-d | 3 | Integrations, REST API & Webhooks: Real-Time Webhooks | BLOCKED OR PARTIAL EXTENSION | H07 / Stage F: actual scheduler or controlled delivery/receiver resources unavailable |
| F26-e | 3 | Integrations, REST API & Webhooks: Webhook Delivery Logs & Manual Retries | BLOCKED OR PARTIAL EXTENSION | H07 / Stage F: actual scheduler or controlled delivery/receiver resources unavailable |
| F27-a | 1 | Hardware & Printer Configuration: Browser-Based Thermal Printing | PHYSICAL SKIPPED / SOFTWARE SCOPE ONLY | Explicit user physical-device skip; software PDFs/print dispatch are separate evidence |
| F27-b | 1 | Hardware & Printer Configuration: Barcode Scanner Compatibility | PHYSICAL SKIPPED / SOFTWARE SCOPE ONLY | Explicit user physical-device skip; software PDFs/print dispatch are separate evidence |
| F27-c | 3 | Hardware & Printer Configuration: Direct ESC/POS Network & Serial Drivers | PHYSICAL SKIPPED / SOFTWARE SCOPE ONLY | Explicit user physical-device skip; software PDFs/print dispatch are separate evidence |
| F27-d | 3 | Hardware & Printer Configuration: Cash Drawer RJ11 Auto-Kick Pulse | PHYSICAL SKIPPED / SOFTWARE SCOPE ONLY | Explicit user physical-device skip; software PDFs/print dispatch are separate evidence |
| F27-e | 3 | Hardware & Printer Configuration: Adhesive Barcode Label Roll Printers | PHYSICAL SKIPPED / SOFTWARE SCOPE ONLY | Explicit user physical-device skip; software PDFs/print dispatch are separate evidence |
| F28-a | 1 | System Settings & Localization: Company Profile & Legal Identity | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F28-b | 1 | System Settings & Localization: Currency & Financial Formatting | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F28-c | 1 | System Settings & Localization: Fiscal Tax Settings | SCOPED CURRENT EVIDENCE / INCOMPLETE | H-C1/H-C2 E2 one controlled VAT setting/sale; H03 unregistered exempt credit ceiling |
| F28-d | 1 | System Settings & Localization: Theme Settings | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F28-e | 1 | System Settings & Localization: Multi-Language Support (i18n) | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F28-f | 3 | System Settings & Localization: Automated Database Backup & JSON Dump Export | BLOCKED OR PARTIAL EXTENSION | H07: database backup/restore unverified; Stage F JSON export control is separate |
| F29-a | 2 | Notifications & Alerts Center: In-App Notification Center | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F29-b | 2 | Notifications & Alerts Center: Low Stock & Out-of-Stock Alerts | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F29-c | 2 | Notifications & Alerts Center: Overdue Invoice Alerts | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F29-d | 3 | Notifications & Alerts Center: Outgoing Email & SMS Gateway Delivery | BLOCKED OR PARTIAL EXTENSION | H07 / Stage F: actual scheduler or controlled delivery/receiver resources unavailable |
| F30-a | 1 | Help Center, Legal & Compliance: Terms of Service | BLOCKED OR PARTIAL EXTENSION | H09: approved legal-content acceptance unavailable |
| F30-b | 1 | Help Center, Legal & Compliance: Privacy Policy | BLOCKED OR PARTIAL EXTENSION | H09: approved legal-content acceptance unavailable |
| F30-c | 1 | Help Center, Legal & Compliance: System Version & Build Information | SCOPED CURRENT EVIDENCE / INCOMPLETE | H01 visible Help/Advanced metadata and frontend hashes; authoritative backend release comparison absent |
| F30-d | 3 | Help Center, Legal & Compliance: Interactive Searchable Knowledge Base & Video Guides | BLOCKED OR PARTIAL EXTENSION | H09: video/content acceptance not established |
| F30-e | 3 | Help Center, Legal & Compliance: System Changelog & Release Notes Feed | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F01-b-P3 | 3 | Dashboard & Executive Analytics: Period-over-period comparative analytics | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
| F02-a-P3 | 3 | Products & Catalog Management: Complex assemblies and serialized units | NOT FUNCTIONALLY RETESTED IN H | Historical evidence only. H02 module reads/navigation do not establish this functional requirement. |
