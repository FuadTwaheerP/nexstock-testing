# Stage F jobs, delivery and recovery production test

**Live testing: 4 December 2026 | Finalized: 4 December 2026 | Nexstock QA Company | Production Windows / Chromium**

Stage F execution is finished for the available environment, but Stage F acceptance remains INCOMPLETE: four bounded supporting controls passed and all ten actual scheduled-delivery/backup-restore checks are blocked by unavailable resources. No confirmed application bug was reproduced in the exercised controls. This is not Stage F end-to-end completion or launch sign-off. Stages G/H were not executed.

**14 functional checks: 4 PASS, 0 PARTIAL, 0 APPLICATION FAIL, 10 BLOCKED. 3 support/discovery checks PASS. 0 confirmed application bug(s).**

## Check breakdown

| Check | Result | Evidence and scope |
| --- | --- | --- |
| F01 | **PASS** | Native JSON export completed; exact job downloaded and parsed; digest and QA company identifiers checked. Not a database backup. |
| F02 | **PASS** | Due-on-create draft 100, one generated period; sequential run adds no invoice; customer balance zero. No nightly attribution. |
| F03 | **PASS** | Inactive future category count schedule created, updated and read back; invalid weekday/categories rejected with 422. |
| F04 | **PASS** | Native saved report persisted and ran with visible output; email scheduling form inspected without activation. |
| F05 | **BLOCKED** | Nightly recurring trigger, catch-up and scheduled duplicate prevention: no scheduler/job-host access. |
| F06 | **BLOCKED** | Automatic reorder settings/history inspected; scheduled execution unverified. No company-wide run. |
| F07 | **BLOCKED** | Count schedule catalogue inspected; nightly/missed-run behavior needs scheduler evidence. |
| F08 | **BLOCKED** | Report schedules/form inspected; cron email, received attachment and retries need job history and inbox. |
| F09 | **BLOCKED** | Owned PO email composer inspected without sending; supplier/customer document receipt needs a controlled inbox. |
| F10 | **BLOCKED** | Notification delivery settings inspected; overdue email/reminders need controlled inbox and trigger history. |
| F11 | **BLOCKED** | SMS preferences inspected; provider acceptance, received content and retry need controlled destination/logs. |
| F12 | **BLOCKED** | Required webhook event catalogue and endpoint form inspected; no receiver for signatures, actual events/logs/retries. |
| F13 | **BLOCKED** | Export/backup surface inspected; no database backup artifact, retention or platform-job evidence. |
| F14 | **BLOCKED** | No isolated restore target/approved backup; data reconciliation and recovery timing unverified. No production restore. |

## What was verified

- F01 followed the native Export JSON action through a newly attributable completed job to its own native download. Valid nonempty JSON, SHA-256 digest, recognizable QA data and populated company identifiers were inspected privately. Raw export content is excluded from deliverables. This is bounded export correctness, not exhaustive field completeness or full cross-tenant isolation.
- F02 used an owned active customer and zero-stock service. The creation response itself generated the due period as a draft of MUR 100 and ended the one-occurrence schedule. The history and invoice were read back, then a sequential run request was checked for no second generated occurrence and zero customer statement balance. This is application-path evidence, not cron evidence.
- F03 created and updated an inactive future weekly count schedule limited to the QA category. Inactive status, category and weekday persisted; a second invalid weekday/empty-category request was rejected with 422. No count was generated.
- F04 created a report through the browser, read its saved filters, ran it with native Run now and checked visible result columns. The email-schedule form opened and was cancelled. No active email report schedule was created.
- Fresh prerequisite inspection covered reorder settings/run history, recurring/count/report catalogues, an owned PO composer, notification channels, the required order.created/stock.low/invoice.paid webhook choices, endpoint form and security export surface. These inspections do not pass delivery/recovery acceptance.

## Not tested / remaining limits

- The user confirmed on 4 December that no additional controlled QA inbox, SMS destination/provider evidence, webhook receiver/event logs, scheduler/job-host access or separate restore target is available. Ten actual Stage F end-to-end cases F05-F14 remain BLOCKED and stay in the denominator.
- F05-F07: no attributable nightly recurring/reorder/count execution, missed-period catch-up, overlapping scheduler protection or host failure recovery was observed. Synchronous creation/manual controls cannot establish those results. No company-wide reorder activation or run was attempted.
- F08-F11: no external email or SMS was sent. Provider acceptance, received message body/attachments, reminders, delivery delays, retries, duplicate suppression, failure alerts and recovery remain unverified. Opening an email composer is not delivery evidence.
- F12: event choices and endpoint form are available, but no endpoint was registered and no webhook-producing test or retry was triggered. Actual signed payload receipt, HMAC correctness, event delivery history, retries/backoff and duplicate handling remain unverified.
- F13-F14: no scheduled database backup, artifact integrity/retention or isolated restore was tested. Database/schema/relationship reconciliation, restored application operation, RPO and RTO remain unknown. The company JSON export does not substitute for those checks.
- Physical devices remain skipped as instructed. Restricted-role identities, second disposable tenant, load/concurrency/offline replay, real financial providers and whole-application release regression are outside this Stage F run. Stages G/H were not executed.
- This repository contains QA automation and a historical source snapshot, not the deployed backend source/job host. Developer suite counts, deployment commit and infrastructure configuration were not independently reproduced or certified.

## Recovery

- All nine owned journal records are checkpointed across discovery, full execution and the focused corrected rerun. Own recurring schedules 3/4, inactive count schedule 2 and saved report 8 were deleted; final recovery is true and the shared live lock is released.
- Generated invoices 396/397 were cancelled unpaid, with their saved item IDs preserved on update. Own customers 117/118 were inactivated with zero statement balances. Both owned service products 349/350 were archived at zero stock. Completed export job 3 and synthetic invoice audit history remain intentionally.
- Settings, document template content, canonical product 4 branch stock and the register snapshot equal their fresh baselines. No external destination, email schedule, webhook endpoint, SMS send or production restore was created. Owned authentication sessions ended.
- Final reviewed outcomes combine serial runs 1-3: run 1 discovery, run 2 full controls/prerequisites, run 3 corrected F02 plus successful setup/recovery. The independent closure audit checks export metadata, recurring uniqueness/value/balance, count validation, report output and recovery checkpoints.

## Automation corrections and verification

- Corrected recurring-control assumption: the run-2 creation response already had occurrencesGenerated=1, status ended and a generated draft. The script incorrectly waited for a manual-run button that correctly disappears on an ended schedule. The corrected control inspects creation history and runs sequential repeat verification; F02 reran from fresh owned records. No application bug is inferred from the timeout.
- Corrected generated-invoice cleanup payload: editing saved invoice items requires their persistent item IDs. The initial recovery got 422 items.0.id required. Recovery now reads the invoice and includes its line IDs; setup recovers interrupted fixtures before the next control and teardown verifies cancellation. This validation rejection is not an application bug.
- Live campaigns run serially under the shared lock, one worker and no automatic mutation retries. All 17 frozen cases must have reviewed outcomes, including all ten resource-blocked cases. Historical raw failures remain in the private archive; the final latest-case composite replaces superseded automation errors.
- 79 existing local safety/assessment tests passed; two offline Stage F dispatch guards reject missing authorization and alternate-stage configuration before any live execution. An initial typo in the one-off guard-check expression was corrected; the guard checks then passed.
- The PDF uses the established report style and PDF skill render-and-inspect workflow. Portable packaging allowlists reviewed JSON/screenshots, removes credentials/JWTs and excludes raw export content, auth states, traces, console logs and private recovery ledgers. Hashes, report links, results and final recovery are checked before delivery.

All 79 local safety/assessment checks passed. Developer PHPUnit, migrations, static-analysis and frontend suite counts were not independently reproduced in this QA-only repository.

## Every-check result

| Check | Result | Reviewed execution |
| --- | --- | --- |
| F01 CONTROL native JSON export job completion and exact-job download | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F02 CONTROL current-period recurring draft generation history and sequential repeat refusal | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-3/execution-summary.json) |
| F03 CONTROL inactive future count schedule persistence update and invalid weekday | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F04 CONTROL native saved-report persistence manual run and email-schedule form | **PASS** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F05 E2E nightly recurring execution catch-up and scheduled duplicate protection | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F06 E2E automatic reorder scheduled trigger and run history | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F07 E2E recurring count nightly execution and missed-run uniqueness | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F08 E2E scheduled report cron email attachment and retries | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F09 E2E supplier and customer document email transmission and acceptance | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F10 E2E overdue reminder and notification email delivery | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F11 E2E outgoing SMS provider acceptance delivered content and retry | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F12 E2E webhook events signed payload receipt logs and manual retry | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F13 E2E scheduled database backup artifact retention and job history | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |
| F14 E2E isolated backup restoration record reconciliation and recovery timing | **BLOCKED** | [execution-summary.json](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-f-2026-12-04/run-2/execution-summary.json) |

The portable ZIP includes redacted JSON and screenshots with SHA-256 hashes. Raw credentials, authentication states, traces, console logs and private recovery ledgers are excluded. No Stage G/H or later stage, commit or push was performed.
