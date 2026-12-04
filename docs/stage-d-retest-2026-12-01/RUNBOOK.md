# Stage D fix retest runbook

This suite is an opt-in production QA retest of the eleven Stage D fixes. It does not authorize later stages. Use the existing private `.env`; never put credentials in reports or command arguments.

Offline collection:

```powershell
node scripts/run-stage-d-retest.mjs --list
```

Only with the user's Stage D authorization:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH='C:\Users\amiirah\AppData\Local\ms-playwright'
node scripts/run-stage-d-retest.mjs --authorized-stage-d-retest
```

The fixed configuration runs one worker without retries, holds the shared live-run lock, archives each attempt separately and runs recovery teardown. Do not overlap another production runner. A focused invocation may add a test filename and `--grep`; retain setup and teardown dependencies.

Before another live attempt, review the last recovery outcome. The durable ownership/baseline ledger is private `test-results/stage-d-retest-current.json`. Recovery cancels unpaid owned invoices, settles synthetic outstanding balances, refunds issued owned credits with record-only bank entries, removes future recurring schedules, closes only the owned register shift, zeros/archives owned stock, inactivates owned contacts, restores company settings/template and checks canonical product 4 stock. Synthetic financial/stock audit history remains.

No physical devices, external delivery or provider transactions are exercised. Same-company uniqueness does not establish cross-company numbering isolation. Owner access does not establish restricted-role gates. Developer backend test/CI claims remain independently unverified in this QA-only repository.

Review candidates before publishing a developer ticket. `findings.json` and the provisional `PHASE3-BUGS.md` can contain superseded automation failures; the final reviewed `APPLICATION-BUGS.md` is authoritative. Maintain the eight sections and separators required by root `AGENTS.md`.

Raw auth states, console logs, Playwright results/traces and private recovery ledgers are excluded from deliverables. Use the redacted execution index and portable evidence package.
