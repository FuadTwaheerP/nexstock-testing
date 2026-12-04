# Stage D fix retest — unverified limits

- This is the amended Stage D fix retest, not certification of all Phase 1/2/3 features or the whole launch. Stages E-H were not executed. Browser coverage here is Windows/Chromium at 1920 x 1080.

- Physical printers, receipt printing, barcode scanners and the cash drawer were skipped as requested because no devices are available. Manual serial entry, downloaded PDFs, paper dimensions and Chromium print-engine output are software checks only.

- No second disposable QA company or activated restricted staff/manager/security account was available. Cross-company first-of-day PO/GRN numbering and restricted-role denial were not passed. Same-company receipt uniqueness and owner-positive access do not establish these boundaries.

- No controlled email/SMS inbox or webhook receiver was available. External delivery, invoice.paid webhook reception and provider payments were not exercised. Positive loyalty earning/reversal through credit settlement was not independently demonstrated; ledger/statement/aging settlement controls do not prove that integration.

- An approved rule set is still absent for mixed-tax rounding, discount stacking, FX recognition, inventory costing, credit-limit boundaries and broader credit allocation/refund policy. These policy-dependent cases remain unverified; the prior acknowledgment was not treated as an accounting specification. Simple configured arithmetic is not accounting sign-off.

- The developer-reported PHPUnit 1266 on SQLite/PostgreSQL, migration/static-analysis/web-build/Jest results were not independently rerun from this QA-only repository. Deployed frontend assets were observed, but an exact backend revision/database constraint audit is not established.

- Concurrent row-lock behavior, load/stress, disaster recovery and other browser/mobile journeys were not run in this scoped retest. Recurring schedule arithmetic was tested, not a nightly job execution.

- Secondary-colour coverage includes the four sales document families and tested layouts only. Other platform PDF families such as purchase orders, supplier statements and work orders were not inferred to pass. The known Credit/Debit print failures already prevent full branding sign-off.
