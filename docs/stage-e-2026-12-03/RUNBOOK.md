# Stage E linked journeys runbook

Authorized scope: E1 purchasing through supplier settlement; E2 one POS shift; E3 customised quotation conversion and collections plus a dedicated debit-accounting policy extension; E4 partial return/credit/refund/allocation; E5 transfer discrepancy and dispute; E6 perishable lot intake/sale/disposal plus a separate-actor prerequisite; E7 processing sale through work-order completion. Stage F and later remain unauthorized.

Frozen selection: nine functional checks (seven core journeys + E3B debit policy + E6B separate staff/manager), three support/discovery checks. Missing prerequisites are BLOCKED, never removed to improve the denominator. Known physical-device checks stay skipped by user instruction.

Offline collection: `node scripts/run-stage-e.mjs --list`.

Live: only with user Stage E authorization, `node scripts/run-stage-e.mjs --authorized-stage-e`. Fixed config, one worker, zero automatic retries, shared live-state lock. Never overlap other live suites. Owned products/contacts/documents/POs/lots/transfers/stations are journaled. Settings are temporarily restored, own drawer closed, unfinished own shipments/processing cancelled or completed, own balances reconciled, stock zeroed and products archived. Posted histories remain; no real provider transaction, supplier email, webhook delivery or production restore.

Private recovery state: `test-results/stage-e-current.json`; shared catalogue ownership: `test-results/phase3-catalog-recovery.json`. Credentials, auth states, raw traces/logs and private ledgers must never be published. Durable recovery runs before new work if interrupted and in teardown.

Result assessment: `node scripts/assess-stage-e.mjs`. Inspect all errors against requests/readbacks and correct automation before classifying application defects. Final publication uses explicit review data, exact eight-section bug Markdown, PDF rendering and portable redacted evidence with SHA-256 hashes.
