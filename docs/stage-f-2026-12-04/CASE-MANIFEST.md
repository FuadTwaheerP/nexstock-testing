# Stage F frozen scope and case denominator

4 December 2026. User authorized Stage F only and explicitly confirmed no additional resources. Four bounded supporting controls and ten end-to-end cases; three support/discovery checks are counted separately. Stages G/H are not authorized.

| Case | Scope | Prerequisite / acceptance |
| --- | --- | --- |
| F01 CONTROL | Native company JSON export job and exact-job download | Completed attributable job, valid recognizable QA JSON, hash/shape/company-ID metadata; raw file stays private. This is not a database backup/restore pass. |
| F02 CONTROL | Current-period recurring draft and sequential repeat | One owned service/customer, one draft of 100, one generated period, no extra invoice/history on repeat, zero customer statement balance. Creation may generate the due period synchronously; a completed one-occurrence schedule has no manual button. Not proof of nightly execution. |
| F03 CONTROL | Inactive future category count schedule CRUD/validation | Future inactive configuration persists/updates; weekday 9 rejected. No count or cron run is triggered. |
| F04 CONTROL | Native saved report/manual run/schedule form | Owned report persists and runs with visible columns; schedule form inspected. No active email schedule or actual send. |
| F05 E2E | Nightly recurring/catch-up/scheduled uniqueness | BLOCKED without job-host/clock-controlled execution and history. |
| F06 E2E | Scheduled automatic reorder | Read settings/history only; BLOCKED without attributable scheduler run. No company-wide reorder executed. |
| F07 E2E | Nightly recurring counts/missed runs | BLOCKED without scheduler evidence. Inactive F03 configuration is separate. |
| F08 E2E | Cron report email/attachment/retry | BLOCKED without controlled inbox and scheduler evidence. |
| F09 E2E | Supplier/customer document dispatch/receipt | Read-only owned PO composer inspection; BLOCKED without controlled inbox. No dispatch clicked. |
| F10 E2E | Overdue reminders/notification email | Preference controls only; BLOCKED without controlled inbox/job evidence. No overdue trigger seeded. |
| F11 E2E | SMS submission/receipt/content/retry | BLOCKED without controlled number/provider evidence. No SMS sent. |
| F12 E2E | Webhook events/signature/receipt/log/retry | Required event choices checked; BLOCKED without controlled receiver/secret/event log. No endpoint, producer or retry created. |
| F13 E2E | Automatic database backup/retention/history | BLOCKED without platform backup artifacts/job access. An absent UI control is not a confirmed infrastructure defect. |
| F14 E2E | Isolated restore/data reconciliation/recovery time | BLOCKED without separate target and approved backup. Never restore over production. JSON parse is not restore evidence. |

Known physical-device checks remain skipped per user instruction. BLOCKED and failed controls remain in the frozen denominator. Only fresh evidence is treated as current; historical successes do not become scheduled-job passes.
