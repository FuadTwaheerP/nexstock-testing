# Stage A - historical unclosed scope and observations

No application behavior was freshly tested in Stage A. The following are retained launch requirements with missing closure evidence, not newly reproduced software failures. All remain in scope.

| Historical ticket | Requirement(s) | Why it stays on the checklist |
| --- | --- | --- |
| P2-DASH-001 | F01-a | Original dashboard profit/net-margin KPI scope; later margin reports do not independently certify these cards. |
| P2-DASH-002 | F01-b | Original dashboard daily/weekly/monthly period scope; later comparison controls overlap but no exact ticket closure is recorded. |
| P2-REG-001 | F09-b | Cash in/out workflow has no documented closure. |
| P2-REG-002 | F09-d | Shift X/Z reports have no documented closure. |
| P2-CN-003 | F13-c | Original linked-credit restock/location choice is not closed by the standalone-credit return-reason test. |
| P2-CN-004 | F13-d | Record-only refunds passed; invoice-credit allocation and refund method/date history are not certified. |
| P2-GRN-003 | F16-a, F16-b, F16-c, F16-d | Separate no-PO supplier GRN with only supplier/product/quantity mandatory; PO lot receipt is not this workflow. |
| P2-REP-001 | F20-a | Standard sales custom-date/cashier/payment filters are not closed by the separate custom report builder. |
| P2-REP-004 | F20-e | Standard VAT/fiscal report has no documented closure. |
| P2-REP-006 | F20-f | CSV and specific document PDFs do not certify PDF exports of all standard reports. |
| P2-DOC-001 | F22-a | Secondary brand colour has no documented closure; primary colour/contrast/Canvas fixes do not close it. |

## Current content dependency

P3-HELP-001: the 28 November settled Video guides catalogue had no playable content. Playback awaits approved recording/publication. This is a carried-forward content dependency, not a new Stage A software bug. See [docs/retest-2026-11-28/REMAINING-BUGS.md](C:/Users/amiirah/Documents/Projects/nexstock-testing/docs/retest-2026-11-28/REMAINING-BUGS.md).

## Missing evidence is not a confirmed failure

- Automated backup schedule/retention/restore is unverified. Absence of tenant UI is not proof that platform backups are absent.
- Transfer movement unit_cost=0 requires the intended cost policy and independent valuation/profit controls before a monetary bug can be asserted.
- Effective restricted roles, second-company isolation and credit-limit checkout enforcement remain unverified despite passing configuration/UI checks.
- Old COVERAGE.md/feature-matrix status text is a historical snapshot. Later ticket passes supersede only the same checked behavior; they do not close broader limits.

Source: [docs/release-verification-2026-11-04/README.md](C:/Users/amiirah/Documents/Projects/nexstock-testing/docs/release-verification-2026-11-04/README.md), [docs/PARTIAL-TICKETS-DEVELOPER-HANDOFF-2026-11-13.md](C:/Users/amiirah/Documents/Projects/nexstock-testing/docs/PARTIAL-TICKETS-DEVELOPER-HANDOFF-2026-11-13.md), [data/retest-2026-11-25-review.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/data/retest-2026-11-25-review.json).
