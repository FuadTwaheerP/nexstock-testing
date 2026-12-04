# NexStock testing

<!-- GH-CAMPAIGN-STATUS -->
## Stage G and H completed execution - 4 December 2026

Stage G ran first: **10 functional checks: 6 PASS, 2 PARTIAL, 2 BLOCKED, 0 APPLICATION FAIL; three support/discovery PASS.** Offline queue/reconnect, lost acknowledgement recovery, duplicate replay, last-unit concurrency, quotation conversion, credit issue and invalid-total rejection were exercised. Cold offline bootstrap, workload/SLA and disruptive recovery remain uncertified. [Summary](docs/stage-g-2026-12-04/SUMMARY.md), [application bug disposition](docs/stage-g-2026-12-04/APPLICATION-BUGS.md), [three-page PDF](output/stage-g-2026-12-04/NexStock-Stage-G-Resilience-Summary-2026-12-04.pdf), [verified portable evidence](output/stage-g-2026-12-04/NexStock-Stage-G-Resilience-Evidence-2026-12-04.zip).

Stage H followed: **31 functional checks: 8 PASS, 15 PARTIAL, 8 BLOCKED, 0 APPLICATION FAIL; three support/discovery PASS.** Seven available core business chains ran twice on fresh owned records. Targeted credit ceiling, Cash refund/drawer/X-Z, report exports, custom text/fonts, note print colours and session controls were checked. Chromium, Firefox and Windows WebKit received bounded read-only smoke; this does not certify native Safari or full alternate-browser journeys. [Summary](docs/stage-h-2026-12-04/SUMMARY.md), [application bug disposition](docs/stage-h-2026-12-04/APPLICATION-BUGS.md), [four-page PDF](output/stage-h-2026-12-04/NexStock-Stage-H-Release-Regression-Summary-2026-12-04.pdf), [verified portable evidence](output/stage-h-2026-12-04/NexStock-Stage-H-Release-Regression-Evidence-2026-12-04.zip).

**No confirmed application bugs in either exercised stage; full release acceptance remains INCOMPLETE.** Corrected automation failures were rerun and are documented separately. The [177-entry Phase 1/2/3 reconciliation](docs/stage-h-2026-12-04/REQUIREMENT-RECONCILIATION.md) retains 68 entries not functionally retested within H, 79 with related scoped evidence, 24 with blocked/partial extensions and six with physical/software-only limits. These are coverage dispositions, not whole-feature passes or a stability percentage. Restricted identities, a second QA company, external delivery/job/restore resources, approved complex policies and authoritative backend/deployment provenance remain unavailable. Physical checks were skipped as requested. Unchanged frontend assets do not establish an unchanged backend release.

Recovery independently verified: G 10 journal checkpoints/eight archived zero-stock products; H 64 checkpoints/26 archived zero-stock products, five customers and three suppliers inactive with zero balances, four owned shifts closed. Settings/template/canonical stock restored, own sessions ended and live lock released. Synthetic financial, stock and audit history remains intentionally. PDFs were rendered and visually reviewed; portable ZIP hashes, links and sensitive-data exclusions passed. Progress records: `data/stage-g-2026-12-04-progress.json`, `data/stage-h-2026-12-04-progress.json`. Private recovery ledgers stay excluded from delivery. Earlier uncommitted work was preserved. **Stopped after H; no later testing, deployment, commit or push performed.** Older entries below are historical.
<!-- /GH-CAMPAIGN-STATUS -->

## Stage F jobs, delivery and recovery - 4 December 2026

**Latest: 14 functional checks: 4 PASS, 10 BLOCKED, 0 APPLICATION FAIL; 3 support/discovery PASS. No confirmed application bugs in the exercised controls. Stage F acceptance remains INCOMPLETE.** The native JSON export job/download, creation-triggered recurring draft/sequential repeat, inactive count-schedule configuration/validation and native saved-report run passed. All ten actual scheduler/delivery/backup/restore cases remain blocked: the user confirmed no additional controlled inbox, SMS/provider evidence, webhook receiver/logs, job-host access or isolated restore target. Manual/configuration controls do not certify those end-to-end paths. Physical devices remain skipped. Stages G/H were not executed.

Read the [reviewed summary](docs/stage-f-2026-12-04/SUMMARY.md), [application bug disposition](docs/stage-f-2026-12-04/APPLICATION-BUGS.md), [blocked coverage](docs/stage-f-2026-12-04/BLOCKED-CHECKS.md), [automation corrections](docs/stage-f-2026-12-04/AUTOMATION-CORRECTIONS.md), [frozen cases](docs/stage-f-2026-12-04/CASE-MANIFEST.md), [runbook](docs/stage-f-2026-12-04/RUNBOOK.md), [three-page PDF](output/stage-f-2026-12-04/NexStock-Stage-F-Delivery-Recovery-Summary-2026-12-04.pdf) and [portable redacted evidence ZIP](output/stage-f-2026-12-04/NexStock-Stage-F-Delivery-Recovery-Evidence-2026-12-04.zip).

Recurring-control and saved-line-ID recovery errors were corrected and the affected control reran on fresh owned records. Final composite spans serial runs 1-3; no unresolved automation errors. All 79 local checks, two Stage F dispatch guards, independent export/control/recovery assertions, rendered PDF review and ZIP hashes/links/secret checks passed. Nine owned journal records checkpointed; recurring schedules 3/4, count schedule 2 and report 8 removed; drafts 396/397 cancelled unpaid; products 349/350 archived at zero; customers 117/118 inactive with zero balances. Settings/template/canonical product 4 stock/register equal baselines. Export job 3 and synthetic audit history remain; the raw downloaded export stays private and is excluded from deliverables.

Review input: `data/stage-f-2026-12-04-review.json`; ignored final composite: `blob-report/archive/stage-f-2026-12-04/execution-index.json`; private state: `test-results/stage-f-current.json` recovered=true. Do not publish credentials, auth states, raw exports, traces, console logs or private ledgers. Preserve earlier uncommitted work. No commit/push or later-stage testing was performed. Older entries below are historical.

---

## Stage E linked journeys - live 3 December, finalized 4 December 2026

**Latest: nine functional checks: 1 PASS, 6 PARTIAL, 2 BLOCKED; three support/discovery PASS. No confirmed application bugs in the exercised Stage E paths.** Seven core chains completed their available paths: purchasing/settlement, taxable discounted POS split-tender shift, customised quotation/font conversion/collections, returns/credit/refund/allocation, transfer discrepancies/disputes, perishable lots/sale/disposal, processing sale/queue/work ticket/completion. Six retain coverage limits. Issued debit accounting/settlement and staff-request/different-manager disposal decisions remain blocked. Physical devices were skipped. Stage E is not fully signed off; Stage F and later were not executed.

Read the [summary](docs/stage-e-2026-12-03/SUMMARY.md), [bug disposition](docs/stage-e-2026-12-03/APPLICATION-BUGS.md), [coverage limits](docs/stage-e-2026-12-03/BLOCKED-CHECKS.md), [automation corrections](docs/stage-e-2026-12-03/AUTOMATION-CORRECTIONS.md), [frozen cases](docs/stage-e-2026-12-03/CASE-MANIFEST.md), [runbook](docs/stage-e-2026-12-03/RUNBOOK.md), [three-page PDF](output/stage-e-2026-12-03/NexStock-Stage-E-Journeys-Summary-2026-12-03.pdf) and [portable evidence ZIP](output/stage-e-2026-12-03/NexStock-Stage-E-Journeys-Evidence-2026-12-03.zip).

Automation payload/selector, VAT fixture, shared-cleanup timeout, depleted-lot lookup and X/Z PDF order errors were corrected; affected full journeys reran. Latest-case composite spans serial runs 1-4; historical script failures are not application tickets. All 79 local checks and independent stock/balance closure assertions pass. Eleven unique native PDFs (13 pages) and the report were rendered/reviewed; 80 mm widths and actual custom-text font evidence checked; portable hashes/links/secrets verified.

Recovery: all 36 journal entries checkpointed; all 20 owned catalogue products archived at zero stock; two customers and two suppliers inactive/zero statement balances; owned shifts 19/20/21 closed; lot metadata/stations removed, assignments cleared and transfers/disputes terminal. VAT settings, template content and canonical product 4 stock restored. Synthetic financial/receiving/disposal/transfer/audit history remains intentionally. Private state `test-results/stage-e-current.json` has recovered=true and clear restore flags. Review input: `data/stage-e-2026-12-03-review.json`; ignored final composite: `blob-report/archive/stage-e-2026-12-03/execution-index.json`. Preserve private recovery ledgers and earlier uncommitted work. No commit/push or later-stage test was performed. Further live work requires the user's next instruction. Older sections below are historical.

---

## Stage D remaining-fix retest — 3 December 2026

**Latest: all four original failure paths PASS within the exercised scope. 18 functional checks: 15 PASS, 3 PARTIAL, 0 APPLICATION FAIL, 0 BLOCKED; 3 support/discovery PASS. No confirmed current application bugs from this retest.** Credit VAT ceiling, cash refund drawer/X-Z accounting, three native report PDF exports and fully loaded Credit/Debit print secondary branding pass. This does not certify all Stage D or Phase 1/2/3 coverage.

Read the [reviewed summary](docs/stage-d-dec3-2026-12-03/SUMMARY.md), [bug disposition](docs/stage-d-dec3-2026-12-03/APPLICATION-BUGS.md), [limits](docs/stage-d-dec3-2026-12-03/BLOCKED-CHECKS.md), [automation corrections](docs/stage-d-dec3-2026-12-03/AUTOMATION-CORRECTIONS.md), [two-page PDF](output/stage-d-dec3-2026-12-03/NexStock-Stage-D-Fix-Retest-Summary-2026-12-03.pdf), [portable evidence ZIP](output/stage-d-dec3-2026-12-03/NexStock-Stage-D-Fix-Retest-Evidence-2026-12-03.zip), and [runbook](docs/stage-d-dec3-2026-12-03/RUNBOOK.md).

A premature print attempt was corrected to await the template query; all six note PDFs then passed. Do not carry the superseded RD3-SECONDARY-PRINT candidate into developer bugs. Physical output remains skipped; restricted identities, second company, mixed till/credit refunds, concurrency and external delivery remain unverified. Final recovery passed: 32 owned journal records checkpointed; four owned products archived at zero, three QA customers inactive/zero balances, one supplier inactive, shift 18 closed at 435 with zero variance; settings/template/canonical stock restored. Synthetic financial/audit history remains. All 79 local checks and report/ZIP verification pass.

Review input: `data/stage-d-dec3-2026-12-03-review.json`. Final ignored composite: `blob-report/archive/stage-d-dec3-2026-12-03/execution-index.json`, runs 1–4. Private recovery: `test-results/stage-d-dec3-current.json`, recovered=true, restore flags clear. Never publish raw auth, console, trace or recovery files. No later stage or commit/push was performed. Preserve all earlier uncommitted work. Earlier entries below are historical.

---

Playwright + TypeScript starter grounded in the supplied `nexstock-staging` source snapshot and your three-phase feature specification. This is a separate QA repository; the application itself is not bundled.

## Stage D production-fix retest — live 1 December, finalized 2 December 2026

**Latest: 23 PASS, 7 PARTIAL, 4 APPLICATION FAIL, 1 BLOCKED across 35 functional checks; 3 support/discovery PASS. Six original failure paths cleared in the exercised scope; five of the eleven tickets remain affected by four grouped bugs. Stage D acceptance remains FAILED / INCOMPLETE.** Remaining: excess exempt credit balances (High), native Cash refunds missing from drawer/X-Z (High), net-margin/AR/AP aging PDF actions missing (Medium), and Credit/Debit native print PDFs ignoring secondary branding (Medium).

Read the [reviewed summary](docs/stage-d-retest-2026-12-01/SUMMARY.md), [new detailed developer bug list](docs/stage-d-retest-2026-12-01/APPLICATION-BUGS.md), [coverage limits](docs/stage-d-retest-2026-12-01/BLOCKED-CHECKS.md) and [automation corrections](docs/stage-d-retest-2026-12-01/AUTOMATION-CORRECTIONS.md). Deliverables: [four-page PDF](output/stage-d-retest-2026-12-01/NexStock-Stage-D-Fix-Retest-Summary-2026-12-01.pdf) and [portable redacted evidence ZIP](output/stage-d-retest-2026-12-01/NexStock-Stage-D-Fix-Retest-Evidence-2026-12-01.zip).

Final recovery passed: 82 journaled records processed/checkpointed; 16 owned products archived at zero stock, six customers inactive with zero statement balances, three suppliers inactive, own shifts closed, temporary settings/template/layout restored, temporary bills/expenses/categories removed and canonical product 4 stock preserved. Draft/settled financial and stock/export audit history remains intentionally. All 79 local checks pass. Physical devices were skipped; restricted identities, a second disposable company, external delivery and policy-dependent accounting boundaries remain unverified. No later stage, commit or push was performed.

The opt-in [runbook](docs/stage-d-retest-2026-12-01/RUNBOOK.md) uses `node scripts/run-stage-d-retest.mjs --list` offline. Live execution requires `--authorized-stage-d-retest` and user authorization. **Do not start further live work or Stages E-H without authorization.** Older entries below are historical.

## Stage D historical scope and boundaries - 29 November 2026

**Stage D only: 4 PASS, 4 PARTIAL, 11 APPLICATION FAIL, 7 BLOCKED across 26 functional checks; 2 support PASS. Acceptance FAILED / INCOMPLETE.** Ten historical capability gaps are reproduced; new High ticket SD-FIN-001 shows the invoice API persisting total 1 for a line/subtotal of 200 in two separate drafts. Cash change, split applied tenders, 50/150 invoice installments and invalid-payment rejection pass. Dashboard periods, explicit VAT persistence and zero-stock rejection have stated partial limits. Policy-dependent and restricted-user boundaries remain blocked. **Do not execute Stages E-H without authorization.** Earlier entries below are historical records.

Read the [Stage D summary](docs/stage-d-2026-11-29/SUMMARY.md), [single detailed developer bug list](docs/stage-d-2026-11-29/APPLICATION-BUGS.md), [blocked checks](docs/stage-d-2026-11-29/BLOCKED-CHECKS.md) and [automation corrections](docs/stage-d-2026-11-29/AUTOMATION-CORRECTIONS.md). The [four-page PDF](output/stage-d-2026-11-29/NexStock-Stage-D-Boundaries-Summary-2026-11-29.pdf) and [portable redacted evidence ZIP](output/stage-d-2026-11-29/NexStock-Stage-D-Boundaries-Evidence-2026-11-29.zip) are reviewed. Recovery audited all 15 owned invoices (7 cancelled, 8 settled paid), archived products 303-308 at zero stock and inactivated customers 103-105 with zero statement balances. Shared settings/template and canonical stock are unchanged; synthetic financial history is retained.

Use `node scripts/run-stage-d.mjs --list` offline; live execution requires `--authorized-stage-d` and current Stage D user authorization. The fixed configuration shares the live-state lock and runs one worker with no automatic retries. Default npm/CI wiring remains Stage B; GitHub CI was not run. Report scripts are `assess-stage-d.mjs`, `build-stage-d-summary.py`, `package-stage-d.py` and `verify-stage-d.py`. All 79 local checks pass. Hydration/cache/selector/payment/evidence/stock-fixture errors were corrected and rerun; SD-DASH-002 and SD-STOCK-001 candidates are excluded as automation assumptions. No Stage D commit/push was performed.

## Stage C security and access - 29 November 2026

**Stage C only: 4 PASS, 3 PARTIAL, 8 BLOCKED, zero confirmed application failures; both support checks PASS.** Anonymous/invalid-token rejection, own session refresh/revoke/logout, password UI validation, unused custom-role normalization and isolated API-key lifecycle/read-write controls were exercised. The user confirmed no additional QA resources are available; effective restricted-user/branch/tenant protection and isolated reset/PIN/TOTP/recovery/backend-password checks remain blocked. This is not complete security acceptance or launch sign-off. **Do not execute Stages D-H without authorization.** Earlier entries below are historical records.

Read the [Stage C summary](docs/stage-c-2026-11-29/SUMMARY.md), [application bug record](docs/stage-c-2026-11-29/APPLICATION-BUGS.md), [blocked checks](docs/stage-c-2026-11-29/BLOCKED-CHECKS.md) and [automation corrections](docs/stage-c-2026-11-29/AUTOMATION-CORRECTIONS.md). The [PDF](output/stage-c-2026-11-29/NexStock-Stage-C-Security-Summary-2026-11-29.pdf) and [portable redacted evidence ZIP](output/stage-c-2026-11-29/NexStock-Stage-C-Security-Evidence-2026-11-29.zip) were verified. Temporary role/key deleted, service product 302 archived at zero stock, new automation sessions ended; shared settings/membership/factors and unrelated sessions preserved.

Dedicated runner: `node scripts/run-stage-c.mjs --list` is offline; live execution requires `--authorized-stage-c` and current user authorization. Default npm/CI wiring remains the Stage B suite. The C runner shares the existing live-state lock, uses one worker and no automatic retries. Latest exact-case results use the corrected C05 rerun; explicit BLOCKED cases are raw Playwright failures, not software defects. All 79 local checks passed. Reporting tools: `scripts/assess-stage-c.mjs`, `scripts/build-stage-c-summary.py`, `scripts/package-stage-c.py`, `scripts/verify-stage-c.py`. No commit or push was performed for Stage C.

## Stage B baseline smoke - 29 November 2026

**Stage B only completed: 8 smoke checks PASS, B08 BLOCKED, zero confirmed application failures; both support checks PASS.** The blocked check needs a dedicated activated restricted QA identity; no role provisioning or Stage C-H execution was performed. This is an incomplete clean-smoke gate, not full release sign-off or a stability percentage.

Verified: QA login/reload; ten critical pages and their actual required data responses; lowercase product/customer searches beyond the captured first page; a native Rs 10 cash sale/receipt/print invocation; invoice draft/issue and custom text/font PDF; fresh stock/customer-balance reconciliation; logout and HTTP 401 controls. Locator/optional-payload mistakes were corrected and affected checks rerun. All 79 local checks pass. Final recovery confirms products 298-301 archived at zero stock, customers 101/102 inactive with zero balances, invoices 331/333 cancelled, and settings/template/canonical stock unchanged. Synthetic paid cash-sale history is retained.

Read [summary](docs/stage-b-2026-11-29/SUMMARY.md), [application-bug disposition](docs/stage-b-2026-11-29/APPLICATION-BUGS.md), [blocked check](docs/stage-b-2026-11-29/BLOCKED-CHECKS.md), [automation corrections](docs/stage-b-2026-11-29/AUTOMATION-CORRECTIONS.md), [PDF summary](output/stage-b-2026-11-29/NexStock-Stage-B-Smoke-Summary-2026-11-29.pdf) and [portable evidence ZIP](output/stage-b-2026-11-29/NexStock-Stage-B-Smoke-Evidence-2026-11-29.zip).

`npm test -- --list` now collects the populated dedicated Stage B suite (9 smoke + 2 support). Live execution is `npm test -- --authorized-stage-b` **only when the user has authorized Stage B**; ordinary `npm test` refuses before starting a browser. The runner uses the shared QA lock and guarded production opt-ins. The manual QA workflow is wired to this suite with explicit authorization and redacted/visual artifact uploads, but GitHub CI was not executed. Legacy standalone cross-browser/API projects are not certified. Assess with `node scripts/assess-stage-b.mjs`; reviewed reporting uses `--report`, `scripts/build-stage-b-summary.py`, `scripts/package-stage-b.py` and `scripts/verify-stage-b.py`. Keep private authentication/ownership/recovery files under ignored `test-results/`.

## Stage A scope/readiness assessment - 29 November 2026

The user confirmed **all feature Phases 1, 2 and 3** as launch scope and the **same production QA environment**. Stage A only is authorized; Stages B-H are not authorized or executed. The offline assessment reconciles **177 entries (51/65/61)**, preserves eleven historical Phase 2 unclosed ticket IDs, and records prerequisites, independent financial examples, fixture recovery and proposed release gates. Physical execution remains skipped under the existing instruction. This is not a fresh application acceptance result or stability percentage.

Read the [Stage A summary](docs/stage-a-2026-11-29/SUMMARY.md), [complete requirement register](docs/stage-a-2026-11-29/REQUIREMENT-REGISTER.md), [prerequisites/decisions](docs/stage-a-2026-11-29/PREREQUISITES-AND-DECISIONS.md), [future execution/recovery plan](docs/stage-a-2026-11-29/EXECUTION-AND-RECOVERY-PLAN.md), [historical unclosed scope](docs/stage-a-2026-11-29/OPEN-SCOPE-AND-OBSERVATIONS.md) and [detailed automation correction](docs/stage-a-2026-11-29/AUTOMATION-ISSUES.md).

Offline checks: **58 populated module/project collections pass; 79/79 local checks pass; zero live requests/tests**. A corrected base-config glob previously let Phase 1 Products collect six Phase 3 cases; original projects now exclude later phases, and dedicated configs still collect normally. Six generic smoke/API selections remain empty, so default `npm test`/the current QA smoke workflow is not release evidence; Stage B must implement the actual smoke suite after authorization. New application bugs: zero confirmed, because the app was not executed. Assessment complete; full execution readiness remains conditional on the listed resources/policies.

Reproduce offline only with `node scripts/audit-stage-a.mjs`, then `node scripts/build-stage-a.mjs` and `node scripts/verify-stage-a.mjs`. These commands do not start browser tests; preserve dated evidence if rerunning on a changed checkout. The latest live retest remains 28 November below.

## Latest production fix retest - 28 November 2026

Revisited all three findings from 25-26 November: **P3-EXP-003 PASS, RET-CANVAS-001 PASS, P3-HELP-001 PARTIAL**. The disposal HTTP 500 and Canvas customer-text omissions are cleared within the tested scope. Bounded overlapping disposal requests returned 201/422 without stock overdraw; overlapping transfer dispute requests returned 201/409 with one persisted dispute, then native manager resolution passed. Modern/Classic Invoice/Quotation text and selected-font controls passed. **No new confirmed software bug** was found; Help still has no published videos, an acknowledged content dependency.

Use the [detailed remaining finding](docs/retest-2026-11-28/REMAINING-BUGS.md), [ticket status register](docs/retest-2026-11-28/RETEST-STATUS.md), [summary and limits](docs/retest-2026-11-28/SUMMARY.md), [PDF summary](output/retest-2026-11-28/NexStock-Production-Fix-Retest-Summary-2026-11-28.pdf) and [portable evidence ZIP](output/retest-2026-11-28/NexStock-Production-Fix-Retest-2026-11-28.zip).

Current composite: **5 functional cases and 11 support checks across four domains**, with no unresolved automation errors; **69 local guard checks passed**. Final audit confirms all 134 cumulative catalogue-ledger products archived with zero stock, canonical product 4 unchanged, both owned transfers terminal with no open disputes, and the full document template restored. Physical checks remain skipped. Separate staff/manager approval, backend/CI's reported 1171 tests and the previous delivery/scheduler/permission/valuation coverage gaps are not certified. This focused retest does not establish whole-project or Phase 3 completion.

Run current `NOV28` cases serially using `PHASE3_ARCHIVE_ROOT=blob-report/archive/retest-2026-11-28`, `PHASE3_DOCS_ROOT=docs/retest-2026-11-28` and the actual `PHASE3_TEST_DATE`. Collect/inspect with `scripts/collect-nov28-retest.mjs` and `scripts/inspect-nov28-retest.mjs`; the reviewed decisions are in `data/retest-2026-11-28-review.json`. The build, PDF, packaging and delivery-verification scripts carry the same `nov28` date. Never delete the ignored ownership/recovery ledgers required by the final audit.

## Historical production fix retest - 25-26 November 2026

Reviewed the **28 tickets remaining after the 24 November retest**: **18 PASS, 9 PARTIAL, 1 FAIL**, with **one new regression**. Three unique open tickets remain: **P3-EXP-003** (valid expired disposal returns 500), **RET-CANVAS-001** (Canvas Invoice/Quotation PDFs omit saved customer text), and **P3-HELP-001** (video content still unpublished). Seven partial results are coverage limitations without a confirmed current failure. The strict completed-fix count is **18/28 (64.3%) for this list**, not whole-project completion.

Use the [new detailed developer bug list](docs/retest-2026-11-25/REMAINING-BUGS.md), [all-ticket status register](docs/retest-2026-11-25/RETEST-STATUS.md), [summary and methods](docs/retest-2026-11-25/SUMMARY.md), [unconfirmed observations](docs/retest-2026-11-25/OBSERVATIONS.md), [PDF summary](output/retest-2026-11-25/NexStock-Production-Fix-Retest-Summary-2026-11-26.pdf), and [portable evidence ZIP](output/retest-2026-11-25/NexStock-Production-Fix-Retest-2026-11-26.zip).

Current composite: **19 feature domains, 23 functional cases and 44 support checks**, with **zero unresolved automation errors**. All 69 local scope/settings guard checks pass. Physical checks were skipped at the user's request; delivery, nightly scheduling, effective restricted-role gates and the other stated coverage limits remain unverified. The read-only final audit confirms all 127 cumulative Phase 3 catalogue-ledger products archived with zero branch stock and restored configuration/baselines. Retained synthetic financial history and reproduction fonts are intentional.

Run only one live module at a time: the runner now enforces a shared-state lock. This campaign uses `PHASE3_ARCHIVE_ROOT=blob-report/archive/retest-2026-11-25`, `PHASE3_DOCS_ROOT=docs/retest-2026-11-25` and the actual `PHASE3_TEST_DATE`. Target cases begin `NOV25`; run with `node scripts/run-phase3.mjs <module> --grep NOV25`. Collect with `node scripts/collect-nov25-retest.mjs`, inspect with `node scripts/inspect-nov25-retest.mjs`, then review `data/retest-2026-11-25-review.json` before rebuilding reports. The shared `test-results/` ownership/authentication/recovery files remain ignored by Git. The final audit depends on those retained ownership ledgers.

## Historical production fix retest - 24 November 2026

All **32 unique tickets** from the 19â€“20 November remaining-bug list were revisited across 28 feature domains: **three passed, 28 failed and one remains unverified**. RET-FONT-001, RET-FONT-002 and P3-API-002 passed within their documented scope. The Invoice/Quotation custom-font workflow now preserves customer text through both PDF designs, quotation conversion and POS sales. Native long-note sales also passed; queue membership validation was only partially verifiable. Automated backups are an unconfirmed platform observation, separate from confirmed bugs.

Use the [detailed developer bug file](docs/retest-2026-11-24/REMAINING-BUGS.md), [all-ticket status register](docs/retest-2026-11-24/RETEST-STATUS.md), [retest summary](docs/retest-2026-11-24/SUMMARY.md) and [unconfirmed observation](docs/retest-2026-11-24/OBSERVATIONS.md). The [portable evidence package](output/retest-2026-11-24/NexStock-Production-Fix-Retest-2026-11-24.zip) includes the reports, screenshots, native PDFs and redacted diagnostics. Physical checks remain skipped; delivery, isolated-account, cross-tenant and platform checks retain explicit limits. This is not complete-phase acceptance.

Current composite: **57 functional cases and 59 setup/cleanup/recovery checks**, with zero unresolved automation errors. Use `PHASE3_ARCHIVE_ROOT=blob-report/archive/retest-2026-11-24`, `PHASE3_DOCS_ROOT=docs/retest-2026-11-24` and `PHASE3_TEST_DATE=24 November 2026` when running this campaign. `node scripts/inspect-fix-retest.mjs` rebuilds the execution index; `node scripts/build-nov24-retest.mjs` builds the final reports from `data/retest-2026-11-24-review.json` and refuses incomplete execution or unresolved automation errors. `scripts/package-nov24-retest.py` builds the portable handoff. Earlier dated totals below are historical.

## Historical production fix retest - 19-20 November 2026

All **46 unique tickets** in the combined developer handoff were revisited: **16 passed, one partially fixed and 29 still failed**. The developer's supplied fix notes explicitly address 17 of those tickets; 16 passed and the API-documentation ticket remains partial. Two additional confirmed bugs prevent the requested billing custom-font workflow: uploaded fonts are absent from the selectors, and submitted custom text is discarded from both Invoice and Quotation outputs. **32 unique open tickets** are documented; this is not full-phase acceptance.

Use the [new detailed developer bug file](docs/retest-2026-11-19/REMAINING-BUGS.md), [every-ticket status register](docs/retest-2026-11-19/RETEST-STATUS.md) and [retest summary](docs/retest-2026-11-19/SUMMARY.md). Physical checks remain skipped as requested; external delivery and isolated-account checks remain explicitly limited. Earlier dated campaign totals below are historical and have not been recalculated as whole-phase coverage.

The [portable developer evidence package](output/retest-2026-11-19/NexStock-Production-Fix-Retest-2026-11-19-20.zip) includes the three reports, screenshots, native diagnostic PDFs, redacted execution evidence and reproduction font fixtures. Current composite: **55 functional cases and 59 support/recovery checks**, with **zero unresolved automation errors**.

The retest uses `PHASE3_ARCHIVE_ROOT=blob-report/archive/retest-2026-11-19`, `PHASE3_DOCS_ROOT=docs/retest-2026-11-19` and the actual `PHASE3_TEST_DATE`. Review with `node scripts/inspect-fix-retest.mjs`; generate the reviewed reports with `node scripts/build-fix-retest-report.mjs`. The review ledger is `data/retest-2026-11-19-review.json`. The report generator refuses incomplete execution or unresolved automation errors. Running the original assessor without these retest paths rebuilds the historical November 17 assessment instead.

## Historical Phase 3 QA status - 17 November 2026

Phase 3 has a reviewed disposition for **28 feature domains / 61 requirement entries**. It is **not 100% complete**: 5 fully passed, 7 partial, 41 failed, 6 blocked and 2 physical requirements skipped. The strict unweighted acceptance count is **5/61 (8.2%)**, not a development-effort estimate. There are **43 unique confirmed application tickets** and no unresolved automation errors in the current composite.

Use the [combined developer bug file](docs/DEVELOPER-BUGS-COMBINED.md) for the complete handoff: **46 unique tickets**, covering all 43 Phase 3 tickets and all five remaining MVP findings, with two duplicates merged. Each ticket identifies the test performed, dated failure and evidence. Rebuild this document with `node scripts/build-combined-developer-bugs.mjs` after rebuilding its source reports.

The [Phase 3 summary](docs/phase3/SUMMARY.md), [Phase 3 source bug report](docs/phase3/PHASE3-BUGS.md), [requirement register](docs/phase3/REQUIREMENT-STATUS.md) and [methods/corrections](docs/phase3/REVIEW-NOTES.md) retain the original campaign scope. The PDF is `output/pdf/NexStock-Phase-3-QA-Summary-2026-11-17.pdf`; the curated archive under `output/phase3/` is the earlier Phase 3-only handoff.

Live modules run serially using `node scripts/run-phase3.mjs <module>` or `node scripts/run-phase3-campaign.mjs <modules...>`. Rebuild the current reviewed assessment with `node scripts/check-phase3-collection.mjs` followed by `node scripts/assess-phase3.mjs`. Account/delivery dependencies and user-requested physical skips remain explicit.

## Historical MVP status - 13 November 2026

Final MVP regression and the requested custom-font investigation are complete: **106/109 core functional checks pass**, with three failing cases. The three additional font-workflow cases fail at prerequisites; selected-font output remains blocked. Six failing cases group into five confirmed tickets. All 30 final support checks and 79 offline checks pass. Phase 3 remains paused except this specific font request.

Use [the final MVP summary](docs/final-mvp-2026-11-13/README.md), [confirmed bugs](docs/final-mvp-2026-11-13/remaining-bugs.md) and [project handover](docs/PROJECT-HANDOVER.md). The bootstrap notes below preserve the original setup state and do not describe current execution or Git status.

## Original bootstrap status (historical)

- GitHub clone was attempted, but the remote required authentication unavailable in this workspace. These are newly created project files, **not a checkout of the remote's existing contents**. Nothing was pushed.
- 175 subfeature entries are tracked in `docs/COVERAGE.md`, including 51 Phase 1 subfeatures. `docs/PHASE1-CASES.md` contains 63 detailed Phase 1 cases.
- 22 unique anonymous UI checks run across four browser/device projects; 5 API read checks and 9 API write scenarios are implemented. These are a starting subset, not automation of all 175 features.
- Test collection and six local safety checks were validated. Application tests have **not** been run against a configured Nexstock environment. No business transactions were created by this work.
- Source baseline: staging archive commit `6e90a52f7e4dbaf07bb96bfca5d069ddd6b7f31e`. The deployed commit remains unknown. Update selectors/contracts against your current app before interpreting failures as defects.

## 1. Put this project on Windows

Use PowerShell with Git and Node.js 22 or newer available. `MyDocuments` handles a Documents folder redirected to OneDrive.

```powershell
$projects = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'projects'
New-Item -ItemType Directory -Force $projects | Out-Null
Set-Location $projects
git clone https://github.com/FuadTwaheerP/nexstock-testing.git
Set-Location nexstock-testing
git switch -c qa/phase1-bootstrap
```

If the repository is already cloned, use that folder instead and check `git status` before copying. Extract the delivered ZIP elsewhere, then copy its project files into this checkout. Review any same-named existing files before replacing them. The ZIP intentionally excludes `.git`, dependencies, reports and credentials. Complete GitHub authentication through Git Credential Manager if prompted.

```powershell
npm ci
npx playwright install chromium
npm run test:guard
npm run test:list
```

The dependency is pinned to the Playwright version used for local validation. A portable npm lockfile is included. Do not copy machine-specific dependency symlinks.

## 2. First run: anonymous production smoke

This visits login and protected routes in fresh anonymous browser contexts. It does not log in, reset passwords, create accounts or send mutations. Non-GET/HEAD/OPTIONS browser requests and non-allowlisted hosts are blocked. An app depending on external assets may require explicitly adding its known asset origins.

```powershell
$env:BASE_URL = 'https://nexstock.stylotech.mu/app'
$env:TARGET_ENV = 'production'
$env:ALLOWED_ORIGINS = 'https://nexstock.stylotech.mu'
npm test
npm run report
```

`BASE_URL` includes `/app` on the deployed site; local Vite usually has no `/app`. The helper retains this prefix. The default `npm test` runs Chromium UI only; it never silently selects API writes.

## 3. API read checks

Use a dedicated QA account and a short-lived token supplied through your local environment or CI secret manager. Do not put passwords, tokens or browser storage-state files in Git. The project does not harvest tokens or log in automatically.

Set these values to your actual environment; no staging hostname is assumed:

```powershell
$env:API_URL = 'http://localhost:8080/api/v1/'
$env:BASE_URL = 'http://localhost:3000'
$env:ALLOWED_ORIGINS = 'http://localhost:3000,http://localhost:8080'
$env:TARGET_ENV = 'local'
$env:BUSINESS_ID = '<dedicated QA business id>'
$env:BRANCH_ID = '<QA branch id>'
# Set API_TOKEN securely in this process; do not paste it into shared commands/logs.
npm run test:api
```

The `.env.example` is a reference only: this project does not implicitly load `.env`. Use PowerShell environment variables, your IDE launch configuration or CI secrets. An expired token should fail visibly with 401 rather than be treated as a passing empty list.

## 4. Phase 1 write tests â€” isolated local/staging only

Prerequisites: matching deployed code; disposable QA business; owner/admin test token; active sales-enabled branch; an enabled cash payment method; spare branch quota; email/SMS/webhook delivery disabled or routed to sandbox sinks. Use a fresh database snapshot or dedicated tenant for each run. No real payment gateway is invoked by these tests, but application listeners may fire.

```powershell
$env:ALLOW_WRITES = 'true'
$env:DISPOSABLE_BUSINESS_ID = $env:BUSINESS_ID
$env:CASH_METHOD_ID = '<enabled QA cash payment method id>'
npm run test:writes
```

Writes are rejected on `nexstock.stylotech.mu`, on unknown origins, outside `local`/`staging`, without explicit opt-in or when the disposable business ID differs. Do not relabel a production copy as staging. API redirects are not followed. The suite runs one worker, with no automatic retry, to avoid multiplying transactions after partial failures.

Tests create uniquely named `QA-*` records and intentionally do not delete stock/payment history. Record created objects from the test environment if investigating failures. Reset the disposable database/tenant using your normal controlled reset process before the next run. This suite does not call a wipe/reset endpoint.

## 5. Browser coverage

```powershell
npx playwright install firefox webkit
npm run test:cross-browser
```

Mobile is viewport/browser emulation, not a physical iPhone and not the Flutter app. Hardware receipt/scanner checks are manual. HTML and JUnit reports are generated; failure screenshots may contain environment data. Traces/video are off by default to avoid recording tokens and business data. Review report artifacts before sharing.

## 6. Extend one feature at a time

1. Pick a Phase 1 case ID in `docs/PHASE1-CASES.md` and agree any unresolved rule in `docs/GAPS.md`.
2. Seed only the minimum data in the disposable business.
3. Inspect the real UI and use `getByRole`, `getByLabel` or agreed `data-testid` attributes. Avoid guessed XPath and fixed sleeps.
4. Add a UI workflow test with a business assertion (stock, persisted customer, invoice balance), not merely a visible heading.
5. Link the test ID to its requirement ID in `docs/AUTOMATION-MAP.md`; record execution result separately.
6. Run the small changed suite first, then Phase 1 smoke. Promote stable scenarios into CI.

Read-only API checks validate availability/envelope, not full CRUD or tenant isolation. Anonymous route redirects validate route guards, not role authorization. Add multi-role/multi-tenant tests before sign-off even though full user administration is Phase 2.

## CI and Git

`.github/workflows/qa.yml` is manual-dispatch only and runs anonymous Chromium smoke. Configure `QA_BASE_URL` and `QA_ALLOWED_ORIGINS` repository variables. No write suite is enabled in CI. After reviewing locally, commit the files on your QA branch and open a PR. No push or PR was performed here.

## Fastest practical order

Auth â†’ business/branch context â†’ products and contacts â†’ stock adjustments â†’ POS cash/split/retry â†’ invoicing/partial payments/PDF â†’ settings/language/legal access â†’ physical printer/scanner acceptance. See `docs/TEST-PLAN.md` for completion criteria.
