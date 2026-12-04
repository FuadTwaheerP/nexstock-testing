# NexStock - Confirmed bugs remaining after production fix retest

Retest: **25-26 November 2026**, Indian/Mauritius. Production: https://nexstock.stylotech.mu/app. QA company: **Nexstock QA Company**. Source scope: the 28 unique tickets in the previous detailed remaining-bug list, from the 24 November retest.

**3 unique confirmed open tickets** (2 carried forward and 1 newly confirmed). Fully passed tickets are excluded and recorded in [the ticket status register](RETEST-STATUS.md). Only confirmed remaining failures appear here. Coverage-only PARTIAL results are recorded in the status register, not reported as bugs.

Each entry records what was actually exercised and failed. Missing workflows are reported as availability failures; blocked downstream checks and corrected automation are not additional application bugs. Evidence is from this retest, not copied as a new reproduction from the earlier campaign.

## P3-EXP-003 - 7 - Shelf Life

### Title

Expired-stock disposal fails with a server error

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 25 November 2026. Requirements: F07-e.

### Priority

Medium

### Step-by-step

**Test performed:** NOV25 EXP-003 expired disposal approval stock value ledger and duplicate prevention

1. Create an owned expiry-enabled product with five units in the QA branch and record five units expiring yesterday.
2. Open Shelf Life > Expired > Dispose for that batch.
3. Enter quantity 2, reason Expired and confirm Dispose now as the QA owner.
4. Inspect the captured valid POST response and fresh branch stock; successful disposal ledger/value checks cannot be reached after the server error.

### Expected Result

A valid manager disposal returns success, records the approved disposal and writes off exactly two units.

### Actual Result

**Retest: FAIL.** Native disposal returned HTTP 500 with {"message":"Server Error"}; stock before=5, after=5.

### Attachment

- [Live screenshot](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/shelf-life-2/artifacts/shelf-life-nov25-retest.ui-f99a6-er-and-duplicate-prevention-phase3-shelf-life/P3-EXP-003.png)
- [Recorded retest evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/shelf-life-2/results.json)

### Comment

Oversize quantity 6 was correctly rejected with 422. The valid native request matches the deployed request contract. The fixture is recovered; no physical printer or external service is involved. Inspect the production exception for the captured valid POST /inventory/expiry-batches/{batch}/disposals. Ledger creation/value and duplicate-approval checks were not reached after the server error; no backend root cause is inferred.

**Reviewed result:** Native disposal returned HTTP 500 with {"message":"Server Error"}; stock before=5, after=5. Oversize quantity 6 was correctly rejected with 422. The valid native request matches the deployed request contract. The fixture is recovered; no physical printer or external service is involved. Disposal ledger creation/value, duplicate approval and staff-to-manager workflow were not reached after the 500 response.

---

## RET-CANVAS-001 - 22 - Document Design

### Title

Canvas PDF omits previously saved customer custom text

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 26 November 2026. Requirements: F22-e.

### Priority

High

### Step-by-step

**Test performed:** NOV25 DOC-001 native canvas text drag save reload merge fields and invoice quotation PDFs

1. Open QA Invoice 312 (INV-QZKMJB) and Quotation 42 (QUO-V9FAGW), each containing QA Engraving and QA Signature customer fields with independently selected Regular/Italic fonts.
2. Switch Document Builder to Canvas: its default Items table remains in the layout.
3. Add and drag a text element, save and reload the canvas.
4. Download both document PDFs and compare their item descriptions with the saved customer text.

### Expected Result

Both customer-text values remain in the item table of the Invoice and Quotation Canvas PDFs alongside the added canvas element.

### Actual Result

**Retest: FAIL.** Both `QAREGMWUWZOC5 Émile & Co <b>QA</b>` and `QAITALICMWUWZOC5 Personalised gift & <tag>` are absent from each Canvas PDF. The item name, quantity/total and the newly added QA25CANVAS literal/merge element still render. The same stored values remain visible with their selected fonts in the Modern/Classic control PDFs.

### Attachment

- [Live screenshot](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/document-design-2/artifacts/document-design-nov25-rete-c76da--and-invoice-quotation-PDFs-phase3-document-design/RET-CANVAS-001.png)
- [Recorded retest evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/document-design-2/results.json)
- [Application PDF: canvas-invoices.pdf](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/document-design-2/artifacts/document-design-nov25-rete-c76da--and-invoice-quotation-PDFs-phase3-document-design/attachments/canvas-invoices-9205450b4b0e4bc74fc1f994ddedd996a7231029.pdf)
- [Application PDF: canvas-quotations.pdf](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/document-design-2/artifacts/document-design-nov25-rete-c76da--and-invoice-quotation-PDFs-phase3-document-design/attachments/canvas-quotations-9f3a8d8226129d3b870389213847e5cb2ede43ff.pdf)
- [Rendered PDF page](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/pdf-visual-review/2c5e0d31258f-canvas-invoices-1.png)
- [Rendered PDF page](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/pdf-visual-review/753194f0168b-canvas-quotations-1.png)

### Comment

The default Items table is explicitly verified present before export. Modern and Classic positive controls are tested separately; no saved document content or font catalogue is changed. Suggested correction: render saved custom fields inside the Canvas Items table with the same escaping and tenant-font ownership rules used by the preset item rows. Retest both document types with two independently selected fonts and literal tags. The backend source is unavailable here, so no exact backend file or root cause is asserted.

**Reviewed result:** Canvas adds, drags, saves/reloads and prints the added literal/merge text, but its default Items table omits both saved customer-text values in Invoice 312 (INV-QZKMJB) and Quotation 42 (QUO-V9FAGW). Both markers remain present and paint with the selected fonts in all four Modern/Classic PDF controls.

---

## P3-HELP-001 - 30 - Help Center

### Title

Video guide tab is implemented but no playable guides are published

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 26 November 2026. Requirements: F30-d.

### Priority

Medium

### Step-by-step

**Test performed:** NOV25 HELP-001 video guide support and actual playable content

1. Open Help Center and select Video guides.
2. Inspect the catalogue and try to open a video walkthrough.

### Expected Result

At least one accessible playable video guide supports the video-guide requirement.

### Actual Result

**Retest: PARTIAL.** The tab displays No video guides yet and offers no video player or linked walkthrough.

### Attachment

- [Live screenshot](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/help-2/artifacts/help-nov25-retest.ui-NOV25-26259-and-actual-playable-content-phase3-help/P3-HELP-001.png)
- [Recorded retest evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/help-2/results.json)

### Comment

Partially implemented: the tab and empty-state support exist. The developer explicitly states the videos are still to be recorded. This is an outstanding content dependency, not a regression in the new player support.

**Reviewed result:** Video guides tab/empty-state support is implemented, but the catalogue says No video guides yet and publishes no player/link. Developer acknowledges the guides are still to be recorded. Actual playback is therefore untested; this is a content dependency, not a confirmed player regression.

---

