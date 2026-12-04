# Stage D fix retest — corrected automation and environment issues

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

These are not developer application tickets.
