# Stage D remaining-fix retest runbook

Scope: RDF-FIN-CREDIT-EXEMPT, RDF-REGISTER-REFUND, RDF-REPORT-EXTRA-PDF and RDF-SECONDARY-PRINT, production QA company only. Do not run later stages without user authorization.

Offline collection: `node scripts/run-stage-d-dec3.mjs --list`.

Authorized live execution: `node scripts/run-stage-d-dec3.mjs --authorized-stage-d-dec3`. The fixed configuration uses one worker, no automatic retries, shared live-state lock, explicit write scopes and durable owned-record recovery. Set PLAYWRIGHT_BROWSERS_PATH to the installed browser directory. Do not launch overlapping live suites.

Private state is `test-results/stage-d-dec3-current.json`. Never publish credentials, .env, auth states, traces, raw console logs or this recovery ledger. Setup recovers unfinished owned work before tests; teardown restores temporary settings/template, closes only owned drawers, settles or cancels owned balances, archives zero-stock owned products and inactivates owned contacts. Financial/audit history remains.

Assessment: `node scripts/assess-stage-d-dec3.mjs`. Review every error and partial annotation; do not classify transport, selector, fixture or timing errors as application defects. Final publication scripts require explicit reviewed input at `data/stage-d-dec3-2026-12-03-review.json`.

Publication: bundled Python runs `scripts/write-stage-d-dec3-report.py`, `scripts/build-stage-d-dec3-summary.py`, then `scripts/package-stage-d-dec3.py`. Render and visually review native and summary PDFs. Verify recovery, links, exact eight-section developer bug format, secret exclusions and ZIP hashes before delivery.
