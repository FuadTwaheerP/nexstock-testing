# Remaining coverage limits

- The user confirmed on 4 December that no additional controlled QA inbox, SMS destination/provider evidence, webhook receiver/event logs, scheduler/job-host access or separate restore target is available. Ten actual Stage F end-to-end cases F05-F14 remain BLOCKED and stay in the denominator.

- F05-F07: no attributable nightly recurring/reorder/count execution, missed-period catch-up, overlapping scheduler protection or host failure recovery was observed. Synchronous creation/manual controls cannot establish those results. No company-wide reorder activation or run was attempted.

- F08-F11: no external email or SMS was sent. Provider acceptance, received message body/attachments, reminders, delivery delays, retries, duplicate suppression, failure alerts and recovery remain unverified. Opening an email composer is not delivery evidence.

- F12: event choices and endpoint form are available, but no endpoint was registered and no webhook-producing test or retry was triggered. Actual signed payload receipt, HMAC correctness, event delivery history, retries/backoff and duplicate handling remain unverified.

- F13-F14: no scheduled database backup, artifact integrity/retention or isolated restore was tested. Database/schema/relationship reconciliation, restored application operation, RPO and RTO remain unknown. The company JSON export does not substitute for those checks.

- Physical devices remain skipped as instructed. Restricted-role identities, second disposable tenant, load/concurrency/offline replay, real financial providers and whole-application release regression are outside this Stage F run. Stages G/H were not executed.

- This repository contains QA automation and a historical source snapshot, not the deployed backend source/job host. Developer suite counts, deployment commit and infrastructure configuration were not independently reproduced or certified.
