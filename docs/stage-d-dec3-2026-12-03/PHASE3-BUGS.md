# NexStock - Cumulative application retest bugs
Campaign: 3 December 2026. Updated after each confirmed finding. Application bugs only; automation corrections, blocked dependencies and user-requested physical skips are tracked separately.

## RD3-SECONDARY-PRINT - Feature Stage D production fix retest

### Title

Credit/debit print branding or letterhead still disagrees with the saved template

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 3 December 2026. Requirements: B02.

### Priority

High

### Step-by-step

1. Save secondary colour #c026d3.
2. Open owned credit and debit notes in Modern, Classic and Canvas layouts.
3. Render the native browser print styles to PDF and inspect colours.

### Expected Result

Each tested print family contains the secondary accent.

### Actual Result

Colour presence: [{"layout":"modern","kind":"credit-note","found":false,"letterheadOK":true,"noPlaceholder":true},{"layout":"modern","kind":"debit-note","found":false,"letterheadOK":true,"noPlaceholder":true},{"layout":"classic","kind":"credit-note","found":false,"letterheadOK":true,"noPlaceholder":true},{"layout":"classic","kind":"debit-note","found":false,"letterheadOK":true,"noPlaceholder":true},{"layout":"canvas","kind":"credit-note","found":false,"letterheadOK":true,"noPlaceholder":true},{"layout":"canvas","kind":"debit-note","found":false,"letterheadOK":true,"noPlaceholder":true}]

### Attachment

- [Live screenshot](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3/artifacts/documents.ui-B02-SD-DOC-00-b42ac-n-preset-and-canvas-layouts-chromium-stage-d/RD3-SECONDARY-PRINT.png)
- Execution: `C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-d-dec3-2026-12-03/run-3` (JSON/HTML report contains the live page snapshot).

### Comment

3 December 2026. Retest of SD-DOC-001. Approved production QA company; owned synthetic records only. Physical output/external delivery/restricted-user/foreign-company checks are separate limits.

---

