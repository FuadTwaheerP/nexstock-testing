# Stage H - corrections

- All live campaigns ran serially under the shared lock, with no automatic mutation retries. The 31-case H denominator retains the 29 original checks plus H11/H12 added before cycle 2. Partial and blocked cases were not removed.

- Cleanup verified ledger-owned IDs/SKUs and QA branches, compensated owned stock to zero, then used the same status-only archive PUT as the native UI. Cancellation retained persisted invoice line IDs; final independent closure checks passed.

- 79 local safety/assessment tests and two H dispatch guards passed. All native and summary PDF pages were rendered/reviewed; portable hashes, links and sensitive-value exclusions were checked. Backend CI counts were not independently reproduced.

- Before cycle 2, coverage review added H11 Cash-credit drawer/X-Z reconciliation and H12 Credit/Debit Classic secondary-brand/letterhead print output. The original cases remained and both repeated critical-journey implementations were unchanged.

- Matching Firefox/WebKit engines were installed into ignored test-results. The final H08 cold run passed all three desktop engine smokes and the Chromium mobile-width observation. H90 ran afterward. Full browser/device acceptance remains partial without the agreed complete matrix and alternate-engine journeys.

- H03 initially changed an extraneous total field to 201 while leaving the native totalAmount at 200. HTTP 201 was correct; fresh readback confirmed draft total 200. The initial oversized-credit finding was rejected. Run 3 used totalAmount 201/231 and both correctly returned 422.

- H02 initially used the undeclared /recurring-invoices URL, whose Not Found page correctly failed the company guard. The script switched to the declared /recurring-invoices/new route and recorded every attempted route. All 22 module reads and 19 routes passed from the beginning in run 3.

- H11 setup omitted required status and correctly received 422 status required. The request now specifies draft. Its complete paid-source, issued-credit, native Cash-refund and X/Z path passed from fresh records in run 4.

- H04/H11 referenced writeScope without importing it. H04 stopped before exporting, and H11 could not submit the native refund when reaching that step. The import was corrected. Both complete controls passed cold in run 4, including positive report data and final smoke.

- H08 had a replacement character in the literal ellipsis of its POS placeholder. The page loaded; the selector was wrong. It now uses the unique observed ASCII prefix. All three engine smokes passed in run 4; no current browser-compatibility failure was reproduced.
