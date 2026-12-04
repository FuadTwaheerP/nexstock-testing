# Stage F runbook

Scope is frozen in CASE-MANIFEST.md. User confirmed no additional inbox/SMS/receiver/job-host/restore resources on 4 December 2026. No Stages G/H, uncontrolled dispatch, company-wide reorder activation or production restore.

Offline collection: `node scripts/run-stage-f.mjs --list`.

Live execution only when authorized: `node scripts/run-stage-f.mjs --authorized-stage-f`. Fixed configuration, serial shared lock, one worker, no automatic mutation retries. Do not overlap other live suites.

Private ledger: `test-results/stage-f-current.json`. Recovery discovers any generated invoice from owned schedule history, deletes only owned schedules/reports, cancels only owned unpaid generated invoices, archives the owned service at zero stock and inactivates its customer at zero balance. Settings/template/canonical stock/register remain unchanged. Export job audit remains; raw downloaded JSON stays private under ignored test-results and must not be packaged as public evidence.

Authentication states, .env, signing secrets, raw export files, traces and console logs are excluded from deliverables. Review every automation error before classifying application bugs; use the exact project eight-section Markdown bug format. Final summary is rendered/visually inspected and packaged with redacted evidence and hashes. Stop after Stage F.

Final reviewed execution (4 December): discovery run 1, full run 2, corrected F02/recovery run 3. Assess with `node scripts/assess-stage-f.mjs`; independently audit with `node scripts/audit-stage-f-closure.mjs`; build/report/package/verify using the dedicated Stage F Python scripts. Final outcome: 4 PASS, 10 BLOCKED, no confirmed application bugs, three support/discovery PASS. Future live runs require renewed stage instruction; resource-blocked delivery/scheduler/restore checks remain pending.
