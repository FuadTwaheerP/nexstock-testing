# Stage G - Resilience and Bounded Concurrency

**Live evidence and report: 4 December 2026 | Nexstock QA Company | Production | Chromium / Windows**

Stage G finished before Stage H. Six functional cases PASS, two PARTIAL and two BLOCKED; three support/discovery checks PASS. No confirmed application bugs were reproduced. The offline guard error was corrected and G01/G03 reran successfully. Stage G acceptance remains INCOMPLETE for offline cold bootstrap, agreed performance and unavailable infrastructure/failure-recovery evidence.

**10 functional cases: 6 PASS, 2 PARTIAL, 0 APPLICATION FAIL, 2 BLOCKED. 3 support/discovery PASS. 0 confirmed application bug(s).**

## Every-check result

| Check | Result | Evidence |
| --- | --- | --- |
| G01 offline sale durable outbox reload reconnect sequential replay | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-g-2026-12-04/run-2/execution-summary.json) |
| G02 committed sale lost response durable retry produces no duplicate | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-g-2026-12-04/run-1/execution-summary.json) |
| G03 two overlapping identical POS references return one committed sale | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-g-2026-12-04/run-2/execution-summary.json) |
| G04 two new POS references compete for one final stock unit | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-g-2026-12-04/run-1/execution-summary.json) |
| G05 two overlapping quotation conversions yield one invoice withdrawal | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-g-2026-12-04/run-1/execution-summary.json) |
| G06 two overlapping credit-note issues restock one returned unit | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-g-2026-12-04/run-1/execution-summary.json) |
| G07 rejected inconsistent document leaves owned stock and balance unchanged | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-g-2026-12-04/run-1/execution-summary.json) |
| G08 bounded sequential read latency baseline without invented SLA | **PARTIAL** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-g-2026-12-04/run-1/execution-summary.json) |
| G09 after-commit rollback webhook delivery and worker fault recovery prerequisites | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-g-2026-12-04/run-1/execution-summary.json) |
| G10 disruptive interruption sustained load and broader concurrency prerequisites | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-g-2026-12-04/run-1/execution-summary.json) |

## Verified behavior

- G01: one native MUR 10 cash sale was durably queued in IndexedDB while offline, with server stock unchanged at 3. Pending data survived a failed offline page bootstrap; reconnection synchronized it once. A sequential replay returned the same committed sale; stock was 2 and one payment of 10 existed. Online reload retained synced state.
- G02: a real native POS POST reached the server and committed, then its browser acknowledgement was deliberately dropped. The app queued that reference and recovered it on reload; a fresh replay returned the same invoice. Stock changed 3 to 2 and invoice total/paid/due were 10/10/0 with one payment.
- G03: paired existing-reference replays returned the original G01 invoice unchanged. Two first submissions sharing one new reference produced one additional invoice identity; sequential replay agreed. Fresh stock moved by one additional unit only, from 2 to 1, with one payment on that new invoice.
- G04: with negative stock disabled, two overlapping sales with distinct references competed for one available unit. Exactly one succeeded and one returned 422; stock was zero. Concurrency was two requests only.
- G05/G06: paired quotation conversions produced one invoice/withdrawal, while paired credit-note issue requests produced exactly one returned-unit restock. Each was verified with fresh product/document reads and recorded dispatch timings.
- G07: a draft request with subtotal/lines 200 but total 1 returned 422. The owned customer statement balance and selected product stock were unchanged. G08 all ten sequential authenticated read responses were successful.

## Remaining limits and blocked checks

- G01 distinguishes a durably queued offline sale surviving a reload/reconnection from cold-start offline application bootstrap. The latter has no agreed support requirement and remains an observation rather than a confirmed software bug. The interception-based QA guard disables normal HTTP caching, so this is not proof of ordinary browser cold-start-offline behavior.
- Two-request probes record client dispatch overlap, result identity and fresh balances. They do not prove database lock contention, all interleavings, stress capacity or every concurrent refund/allocation/credit-limit policy.
- G08 measures ten sequential API reads with mandatory client pacing included. No approved latency/SLA, workload, volume or isolated load target is available; these observations cannot pass performance/capacity acceptance.
- G09 is blocked without a controlled webhook receiver/event log and worker access. After-commit delivery versus rollback suppression, retry and worker-fault recovery remain unverified.
- G10 is blocked without a separate disposable failure/load target and approved workload. Production server/process termination, DB/queue outages and sustained load were not attempted.
- No additional roles, second disposable tenant, physical devices or provider destinations were supplied. Physical checks remain skipped; no real bank/gateway charge or uncontrolled email/SMS/webhook dispatch was attempted.

## Automation corrections

- Initial G01 hit the QA company guard after offline reload removed the workspace header. The corrected script establishes one narrow owned-POS write scope before going offline and keeps it through reload/reconnect. G01 and the dependent G03 must rerun after teardown; the timeout is an automation error, not a software ticket.
- Concurrency is explicitly bounded to two authenticated requests against owned records with zero automatic mutation retries. API requests, dispatch start/end offsets, unique business IDs and fresh stock/money reads are preserved. No broad parallel live suites run.
- 79 local safety/assessment checks passed. Raw auth, credentials, console logs/traces and private recovery ledgers are excluded; report pages are rendered/inspected and portable package links/hashes/secrets checked.
- The focused rerun also verifies the faster owned-only cleanup path: fresh zero-stock checks and the same status-only archive PUT as the native UI, identified in the deployed frontend asset. No cleanup validation or baseline differences remain.

## Fixture recovery

- Final recovery passed after both serial runs. All 10 owned document/contact journal records are checkpointed; all eight Stage G products are archived at zero stock. The owned customer is inactive with zero statement balance; unpaid owned invoices are cancelled and the issued credit is exhausted through a synthetic recorded refund. Paid cash-sale and stock/audit histories are retained.
- Settings, document-template content and canonical product 4 stock equal the captured baselines. No physical-device, provider charge, real delivery, production restore, server/worker kill or sustained load was attempted. Owned sessions ended and the shared live lock is released.
- The final latest-case composite spans runs 1-2. G01 and dependent G03 reran after correcting scope handling; the new-reference first-submission probe also passed. Independent closure assertions, 79 local checks and two dispatch guards passed.

79 local safety/assessment tests pass; dedicated stage dispatch guards and portable artifact checks are recorded separately. Developer backend/CI counts were not independently reproduced. Credentials, auth states, raw traces/console logs and private recovery ledgers are excluded from the evidence package. No deployment, commit or push was performed. No work beyond the authorized G then H sequence is authorized.
