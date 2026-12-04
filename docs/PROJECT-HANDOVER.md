# NexStock testing: reconstructed project handover

<!-- GH-CAMPAIGN-STATUS -->
## Stage G and H completed execution - 4 December 2026

Stage G ran first: **10 functional checks: 6 PASS, 2 PARTIAL, 2 BLOCKED, 0 APPLICATION FAIL; three support/discovery PASS.** Offline queue/reconnect, lost acknowledgement recovery, duplicate replay, last-unit concurrency, quotation conversion, credit issue and invalid-total rejection were exercised. Cold offline bootstrap, workload/SLA and disruptive recovery remain uncertified. [Summary](stage-g-2026-12-04/SUMMARY.md), [application bug disposition](stage-g-2026-12-04/APPLICATION-BUGS.md), [three-page PDF](../output/stage-g-2026-12-04/NexStock-Stage-G-Resilience-Summary-2026-12-04.pdf), [verified portable evidence](../output/stage-g-2026-12-04/NexStock-Stage-G-Resilience-Evidence-2026-12-04.zip).

Stage H followed: **31 functional checks: 8 PASS, 15 PARTIAL, 8 BLOCKED, 0 APPLICATION FAIL; three support/discovery PASS.** Seven available core business chains ran twice on fresh owned records. Targeted credit ceiling, Cash refund/drawer/X-Z, report exports, custom text/fonts, note print colours and session controls were checked. Chromium, Firefox and Windows WebKit received bounded read-only smoke; this does not certify native Safari or full alternate-browser journeys. [Summary](stage-h-2026-12-04/SUMMARY.md), [application bug disposition](stage-h-2026-12-04/APPLICATION-BUGS.md), [four-page PDF](../output/stage-h-2026-12-04/NexStock-Stage-H-Release-Regression-Summary-2026-12-04.pdf), [verified portable evidence](../output/stage-h-2026-12-04/NexStock-Stage-H-Release-Regression-Evidence-2026-12-04.zip).

**No confirmed application bugs in either exercised stage; full release acceptance remains INCOMPLETE.** Corrected automation failures were rerun and are documented separately. The [177-entry Phase 1/2/3 reconciliation](stage-h-2026-12-04/REQUIREMENT-RECONCILIATION.md) retains 68 entries not functionally retested within H, 79 with related scoped evidence, 24 with blocked/partial extensions and six with physical/software-only limits. These are coverage dispositions, not whole-feature passes or a stability percentage. Restricted identities, a second QA company, external delivery/job/restore resources, approved complex policies and authoritative backend/deployment provenance remain unavailable. Physical checks were skipped as requested. Unchanged frontend assets do not establish an unchanged backend release.

Recovery independently verified: G 10 journal checkpoints/eight archived zero-stock products; H 64 checkpoints/26 archived zero-stock products, five customers and three suppliers inactive with zero balances, four owned shifts closed. Settings/template/canonical stock restored, own sessions ended and live lock released. Synthetic financial, stock and audit history remains intentionally. PDFs were rendered and visually reviewed; portable ZIP hashes, links and sensitive-data exclusions passed. Progress records: `data/stage-g-2026-12-04-progress.json`, `data/stage-h-2026-12-04-progress.json`. Private recovery ledgers stay excluded from delivery. Earlier uncommitted work was preserved. **Stopped after H; no later testing, deployment, commit or push performed.** Older entries below are historical.
<!-- /GH-CAMPAIGN-STATUS -->

## Stage F jobs, delivery and recovery - 4 December 2026

**Latest: 14 functional checks: 4 PASS, 10 BLOCKED, 0 APPLICATION FAIL; 3 support/discovery PASS. No confirmed application bugs in the exercised controls. Stage F acceptance remains INCOMPLETE.** The native JSON export job/download, creation-triggered recurring draft/sequential repeat, inactive count-schedule configuration/validation and native saved-report run passed. All ten actual scheduler/delivery/backup/restore cases remain blocked: the user confirmed no additional controlled inbox, SMS/provider evidence, webhook receiver/logs, job-host access or isolated restore target. Manual/configuration controls do not certify those end-to-end paths. Physical devices remain skipped. Stages G/H were not executed.

Read the [reviewed summary](stage-f-2026-12-04/SUMMARY.md), [application bug disposition](stage-f-2026-12-04/APPLICATION-BUGS.md), [blocked coverage](stage-f-2026-12-04/BLOCKED-CHECKS.md), [automation corrections](stage-f-2026-12-04/AUTOMATION-CORRECTIONS.md), [frozen cases](stage-f-2026-12-04/CASE-MANIFEST.md), [runbook](stage-f-2026-12-04/RUNBOOK.md), [three-page PDF](../output/stage-f-2026-12-04/NexStock-Stage-F-Delivery-Recovery-Summary-2026-12-04.pdf) and [portable redacted evidence ZIP](../output/stage-f-2026-12-04/NexStock-Stage-F-Delivery-Recovery-Evidence-2026-12-04.zip).

Recurring-control and saved-line-ID recovery errors were corrected and the affected control reran on fresh owned records. Final composite spans serial runs 1-3; no unresolved automation errors. All 79 local checks, two Stage F dispatch guards, independent export/control/recovery assertions, rendered PDF review and ZIP hashes/links/secret checks passed. Nine owned journal records checkpointed; recurring schedules 3/4, count schedule 2 and report 8 removed; drafts 396/397 cancelled unpaid; products 349/350 archived at zero; customers 117/118 inactive with zero balances. Settings/template/canonical product 4 stock/register equal baselines. Export job 3 and synthetic audit history remain; the raw downloaded export stays private and is excluded from deliverables.

Review input: `data/stage-f-2026-12-04-review.json`; ignored final composite: `blob-report/archive/stage-f-2026-12-04/execution-index.json`; private state: `test-results/stage-f-current.json` recovered=true. Do not publish credentials, auth states, raw exports, traces, console logs or private ledgers. Preserve earlier uncommitted work. No commit/push or later-stage testing was performed. Older entries below are historical.

---

## Stage E linked journeys - live 3 December, finalized 4 December 2026

**Latest: nine functional checks: 1 PASS, 6 PARTIAL, 2 BLOCKED; three support/discovery PASS. No confirmed application bugs in the exercised Stage E paths.** Seven core chains completed their available paths: purchasing/settlement, taxable discounted POS split-tender shift, customised quotation/font conversion/collections, returns/credit/refund/allocation, transfer discrepancies/disputes, perishable lots/sale/disposal, processing sale/queue/work ticket/completion. Six retain coverage limits. Issued debit accounting/settlement and staff-request/different-manager disposal decisions remain blocked. Physical devices were skipped. Stage E is not fully signed off; Stage F and later were not executed.

Read the [summary](stage-e-2026-12-03/SUMMARY.md), [bug disposition](stage-e-2026-12-03/APPLICATION-BUGS.md), [coverage limits](stage-e-2026-12-03/BLOCKED-CHECKS.md), [automation corrections](stage-e-2026-12-03/AUTOMATION-CORRECTIONS.md), [frozen cases](stage-e-2026-12-03/CASE-MANIFEST.md), [runbook](stage-e-2026-12-03/RUNBOOK.md), [three-page PDF](../output/stage-e-2026-12-03/NexStock-Stage-E-Journeys-Summary-2026-12-03.pdf) and [portable evidence ZIP](../output/stage-e-2026-12-03/NexStock-Stage-E-Journeys-Evidence-2026-12-03.zip).

Automation payload/selector, VAT fixture, shared-cleanup timeout, depleted-lot lookup and X/Z PDF order errors were corrected; affected full journeys reran. Latest-case composite spans serial runs 1-4; historical script failures are not application tickets. All 79 local checks and independent stock/balance closure assertions pass. Eleven unique native PDFs (13 pages) and the report were rendered/reviewed; 80 mm widths and actual custom-text font evidence checked; portable hashes/links/secrets verified.

Recovery: all 36 journal entries checkpointed; all 20 owned catalogue products archived at zero stock; two customers and two suppliers inactive/zero statement balances; owned shifts 19/20/21 closed; lot metadata/stations removed, assignments cleared and transfers/disputes terminal. VAT settings, template content and canonical product 4 stock restored. Synthetic financial/receiving/disposal/transfer/audit history remains intentionally. Private state `test-results/stage-e-current.json` has recovered=true and clear restore flags. Review input: `data/stage-e-2026-12-03-review.json`; ignored final composite: `blob-report/archive/stage-e-2026-12-03/execution-index.json`. Preserve private recovery ledgers and earlier uncommitted work. No commit/push or later-stage test was performed. Further live work requires the user's next instruction. Older sections below are historical.

---

## Stage D remaining-fix retest — 3 December 2026

**Latest: all four original failure paths PASS within the exercised scope. 18 functional checks: 15 PASS, 3 PARTIAL, 0 APPLICATION FAIL, 0 BLOCKED; 3 support/discovery PASS. No confirmed current application bugs from this retest.** Credit VAT ceiling, cash refund drawer/X-Z accounting, three native report PDF exports and fully loaded Credit/Debit print secondary branding pass. This does not certify all Stage D or Phase 1/2/3 coverage.

Read the [reviewed summary](stage-d-dec3-2026-12-03/SUMMARY.md), [bug disposition](stage-d-dec3-2026-12-03/APPLICATION-BUGS.md), [limits](stage-d-dec3-2026-12-03/BLOCKED-CHECKS.md), [automation corrections](stage-d-dec3-2026-12-03/AUTOMATION-CORRECTIONS.md), [two-page PDF](../output/stage-d-dec3-2026-12-03/NexStock-Stage-D-Fix-Retest-Summary-2026-12-03.pdf), [portable evidence ZIP](../output/stage-d-dec3-2026-12-03/NexStock-Stage-D-Fix-Retest-Evidence-2026-12-03.zip), and [runbook](stage-d-dec3-2026-12-03/RUNBOOK.md).

A premature print attempt was corrected to await the template query; all six note PDFs then passed. Do not carry the superseded RD3-SECONDARY-PRINT candidate into developer bugs. Physical output remains skipped; restricted identities, second company, mixed till/credit refunds, concurrency and external delivery remain unverified. Final recovery passed: 32 owned journal records checkpointed; four owned products archived at zero, three QA customers inactive/zero balances, one supplier inactive, shift 18 closed at 435 with zero variance; settings/template/canonical stock restored. Synthetic financial/audit history remains. All 79 local checks and report/ZIP verification pass.

Review input: `data/stage-d-dec3-2026-12-03-review.json`. Final ignored composite: `blob-report/archive/stage-d-dec3-2026-12-03/execution-index.json`, runs 1–4. Private recovery: `test-results/stage-d-dec3-current.json`, recovered=true, restore flags clear. Never publish raw auth, console, trace or recovery files. No later stage or commit/push was performed. Preserve all earlier uncommitted work. Earlier entries below are historical.

---

**Latest completed work — Stage D production-fix retest. Live evidence: 1 December 2026; report finalized: 2 December 2026.** User authorized only the eleven amended Stage D tickets and related fixes. No further live work or Stages E-H is authorized by this handoff.

Reviewed outcome: **35 functional checks: 23 PASS, 7 PARTIAL, 4 APPLICATION FAIL, 1 BLOCKED; 3 support/discovery PASS. 79 local checks PASS.** Six original failure paths cleared within scope; five original tickets are still affected by four grouped confirmed bugs: RDF-FIN-CREDIT-EXEMPT (High, credit 231 against exempt line 200 issues as allocatable), RDF-REGISTER-REFUND (High, native Cash refund 60 leaves drawer/X-Z at 510 instead of 450), RDF-REPORT-EXTRA-PDF (Medium, net-margin/AR/AP aging remain CSV-only), RDF-SECONDARY-PRINT (Medium, native Credit/Debit print PDFs ignore the saved accent). Stage D remains incomplete; no launch or whole-feature completion percentage is inferred.

Authoritative current handoff: [summary](stage-d-retest-2026-12-01/SUMMARY.md), [developer MD](stage-d-retest-2026-12-01/APPLICATION-BUGS.md), [limits](stage-d-retest-2026-12-01/BLOCKED-CHECKS.md), [corrected automation](stage-d-retest-2026-12-01/AUTOMATION-CORRECTIONS.md), [PDF](../output/stage-d-retest-2026-12-01/NexStock-Stage-D-Fix-Retest-Summary-2026-12-01.pdf), [portable evidence](../output/stage-d-retest-2026-12-01/NexStock-Stage-D-Fix-Retest-Evidence-2026-12-01.zip), [runbook](stage-d-retest-2026-12-01/RUNBOOK.md). Review data: `data/stage-d-retest-2026-12-01-review.json`. Final composite: ignored `blob-report/archive/stage-d-retest-2026-12-01/execution-index.json`, runs 1-9. Never distribute raw console/trace/auth/recovery files; the ZIP is redacted and portable.

Final recovery passed: 82 owned journal entries checkpointed, 16 products archived at zero stock, six customers inactive with zero statement closing balances, three suppliers inactive, own shifts closed, future recurring schedule deleted, temporary batches/bills/expenses/categories removed. Settings exactly restored; template content restored excluding updated_at; canonical product 4 stock unchanged. Synthetic financial/stock/report history and the defect's -60 shift variance are retained. Private `test-results/stage-d-retest-current.json` has recovered=true, clear restore flags and closed shift. Preserve all earlier uncommitted work; no commit/push was requested/performed.

Only owner-positive Windows/Chromium paths and the stated simple arithmetic were verified. Physical devices skipped by user instruction. Dedicated restricted identities, second QA company, controlled external receivers and approved complex accounting policies remain unavailable; loyalty delivery/earning integration, concurrency/load/disaster recovery and other browsers/mobile were not certified. Backend PHPUnit/migration/static-analysis/web-build claims are developer-reported, not independently rerun here. Older records below remain historical.

**Previous execution, Stage D only, 29 November 2026:** user authorized Stage D and said not to proceed further. **Do not start Stages E-H or further live work without authorization.** Results: **4 PASS, 4 PARTIAL, 11 APPLICATION FAIL, 7 BLOCKED; 2 support PASS. Stage D acceptance FAILED / INCOMPLETE.** Ten historical capability gaps remain; new High SD-FIN-001 persists document total 1 with line/subtotal 200 (drafts 340/347, subsequently cancelled). All eleven tickets use the exact project eight-section Markdown format and map historical IDs. The absence of previously excluded capabilities is not described as a regression of passed fixes.

Authoritative handoff: [Stage D summary](stage-d-2026-11-29/SUMMARY.md), [developer bug list](stage-d-2026-11-29/APPLICATION-BUGS.md), [blocked checks](stage-d-2026-11-29/BLOCKED-CHECKS.md), [automation corrections](stage-d-2026-11-29/AUTOMATION-CORRECTIONS.md), [PDF](../output/stage-d-2026-11-29/NexStock-Stage-D-Boundaries-Summary-2026-11-29.pdf), [portable evidence ZIP](../output/stage-d-2026-11-29/NexStock-Stage-D-Boundaries-Evidence-2026-11-29.zip). Review input: `data/stage-d-2026-11-29-review.json`; raw private evidence: ignored `blob-report/archive/stage-d-2026-11-29/`. The latest exact-case composite excludes all corrected automation failures. All 79 local checks pass; no unresolved automation error remains.

Positive controls: cash 250 for total 200 gives change 50/payment 200; split Card 150 + Cash 100 applies 150/50; invoice 348 installments 50/150 leave 150/0 due; server 0/-1 payments are rejected with balances unchanged. Period windows, explicit VAT persistence and zero-stock rejection have partial limits. D20-D26 require accounting policies or dedicated staff/manager accounts; the user acknowledged proceeding but supplied no policy specification. No mocks counted, no real tender/delivery, and physical execution remains skipped. Not all 177 launch requirements or Phase 1/2/3 features were freshly rerun.

Recovery: all 15 owned documents freshly audited: 7 cancelled unpaid, 8 settled paid. Products 303-308 archived at zero stock; customers 103-105 inactive with statement balance zero; owned shifts closed; shared settings/template and canonical product 4 stock unchanged. A failed response-body capture after payment 50 on invoice 344 was compensated by a separately logged synthetic 150 settlement; it is not a business test pass. Accepted stock-control sale 346 was legitimate against one available unit and is retained; the zero-stock retry returned pos.insufficient_stock without stock/movement changes. Orphaned own cleanup session 833 was uniquely identified and revoked (200); later teardown always logs out in finally. Private state/prototypes/auth/metadata files under `test-results/` must never be published. Preserve shared recovery ledgers and prior uncommitted work.

Dedicated Stage D runner/config collect 28 cases (26 functional + 2 support); explicit authorization, serial lock and one worker/no retries apply. Default npm/CI route remains Stage B. No GitHub CI or commit/push was performed. Report/package/PDF/format/link/hash/secret checks are complete. Later-stage journeys remain unauthorized.

**Previous execution, Stage C only, 29 November 2026:** user authorized Stage C and explicitly prohibited proceeding further. No additional QA resources are available (user confirmed). **Do not start Stage D-H or additional live work without authorization.** Reviewed results: **4 PASS, 3 PARTIAL, 8 BLOCKED, zero confirmed application failures; 2 support PASS**. C01-C04 pass anonymous/invalid-token denial and newly owned session refresh/revoke/logout/replay controls. C05-C07 are partial: password UI only, unused custom-role normalization only, global API-key lifecycle/read/write only. C08-C15 need isolated restricted/security identities, a second disposable company, reset inbox and backend password evidence; none is certified by owner configuration. Physical checks remain skipped.

Stage C reports: [summary](stage-c-2026-11-29/SUMMARY.md), [application bugs](stage-c-2026-11-29/APPLICATION-BUGS.md), [blocked checks](stage-c-2026-11-29/BLOCKED-CHECKS.md), [automation corrections](stage-c-2026-11-29/AUTOMATION-CORRECTIONS.md). Reviewed audit: `data/stage-c-2026-11-29-review.json`; private raw evidence under ignored `blob-report/archive/stage-c-2026-11-29/`; verified PDF/ZIP under `output/stage-c-2026-11-29/`. All 79 local checks pass. C05 incorrectly assumed native HTML validation, then omitted field-level ARIA validation; final focused rerun passes using observed `aria-invalid`/inline errors and zero dispatched invalid submissions. An anchored grep initially selected no tests; corrected selection executed only C05 plus support. No application defect was inferred from those automation mistakes.

Recovery: unused role 3 and key 7 deleted; temporary product 302 restored and archived at zero stock; secondary sessions 825/826 and each executed run's setup/cleanup sessions ended. Fresh baseline comparisons preserve full settings, membership/invitations, stable identity/factor fields, prior role/key IDs and unrelated sessions. No shared password/PIN/TOTP/member changes, external dispatch or stock/money transaction. Current private recovery state is `test-results/stage-c-current.json`; never publish it or `test-results/stage-c-sensitive.json`. Stage C has a dedicated fixed config and runner with shared lock; default npm/CI route remains Stage B. Nothing was committed/pushed for this request.

**Previous execution, Stage B only, 29 November 2026:** user authorized Stage B and explicitly said not to execute more. **Do not start Stage C-H or any additional live test without authorization.** Reviewed smoke: **8 PASS, B08 BLOCKED, zero confirmed application failures; 2 support PASS.** Restricted-user denial cannot run without a dedicated activated identity; no role creation/invitation/mock was used to claim acceptance. All 79 local checks pass. Locators for Reports/POS and an optional POS branch-payload assumption were corrected and rerun; report/package tooling corrections were validated separately.

Current handoff: [summary](stage-b-2026-11-29/SUMMARY.md), [application-bug disposition](stage-b-2026-11-29/APPLICATION-BUGS.md), [blocked checks](stage-b-2026-11-29/BLOCKED-CHECKS.md), [automation corrections](stage-b-2026-11-29/AUTOMATION-CORRECTIONS.md), [PDF](../output/stage-b-2026-11-29/NexStock-Stage-B-Smoke-Summary-2026-11-29.pdf), [portable evidence](../output/stage-b-2026-11-29/NexStock-Stage-B-Smoke-Evidence-2026-11-29.zip). The suite covers login/reload, ten page/API loads, later-page lowercase searches, cash sale/receipt/print invocation, invoice draft/issue/text/font PDF, fresh stock/AR and logout/401 controls. This is a focused smoke with an unmet critical prerequisite, not release sign-off or full journeys.

Recovery: products 298-301 archived with zero branch stock, owned customers 101/102 inactive with zero statement balances, invoices 331/333 cancelled, settings/template and canonical product 4 stock unchanged. Paid POS invoices 330/332 and compensating history remain intentionally. The focused page-run setup session was ended through its own saved token as cleanup; no later-stage session-revocation test was started. Preserve private Stage B state/history and shared recovery ledgers in `test-results/`.

Default `npm test` now routes to `scripts/run-stage-b.mjs`; it requires `--authorized-stage-b` for live work, while `npm test -- --list` is offline. The dedicated config collects 11 cases. Original projects exclude `stage-b` to avoid accidental runs under the wrong fixture setup. Manual CI wiring and safe artifact paths were updated locally; CI itself was not run. Review data is `data/stage-b-2026-11-29-review.json`; raw evidence is `blob-report/archive/stage-b-2026-11-29/`. The assessor uses the latest completed exact case, keeping corrected failures separate. Stage A scope/prerequisite decisions below remain applicable.

**Latest planning assessment, Stage A only, 29 November 2026:** user confirmed all three feature phases in launch scope and the same production Nexstock QA Company environment. **Do not start Stages B-H without express user authorization.** Stage A made zero live application requests and ran no browsers. The offline checklist contains 177 entries (51 Phase 1, 65 Phase 2, 61 Phase 3 including two nested requirements), each with a future disposition/stage and historical references. No deferral is inferred; physical execution remains skipped per the existing instruction. Eleven older Phase 2 excluded/partial ticket IDs remain without exact closure evidence.

Use [Stage A summary](stage-a-2026-11-29/SUMMARY.md), [requirements](stage-a-2026-11-29/REQUIREMENT-REGISTER.md), [prerequisites/decisions](stage-a-2026-11-29/PREREQUISITES-AND-DECISIONS.md), [execution/recovery blueprint](stage-a-2026-11-29/EXECUTION-AND-RECOVERY-PLAN.md), [historical unclosed scope](stage-a-2026-11-29/OPEN-SCOPE-AND-OBSERVATIONS.md) and [automation detail](stage-a-2026-11-29/AUTOMATION-ISSUES.md). Data: `data/stage-a-2026-11-29-register.json`, `data/stage-a-2026-11-29-audit.json`, `data/stage-a-2026-11-29-verification.json`. Offline collectors/builders/verifier are the corresponding `scripts/*stage-a.mjs` files.

A-AUTO-001 was corrected: base project matchers no longer collect Phase 2/3 cases into original Phase 1 projects. All 58 populated collection selections pass and all 79 local checks pass. Six generic smoke/API projects remain empty; implement real release smoke under Stage B authorization before treating default `npm test` or the QA workflow as evidence. This is an automation capability gap, not an application defect or a passed check. No new software bug was confirmed in Stage A. Full readiness remains conditional on isolated identities/second company, destinations, platform/restore access, policy and provenance evidence. Prior approximate coverage/readiness percentages are not acceptance metrics.

**Latest production fix retest, 28 November 2026:** all three prior findings revisited: **2 PASS, 1 PARTIAL, 0 FAIL; no new confirmed software bug.** P3-EXP-003 passes native owner/manager disposal, stock/value/history controls, duplicate approval refusal and a bounded 201/422 quantity race. RET-CANVAS-001 passes Invoice/Quotation customer text, escaping and independently selected Regular/Italic PDF faces; Modern/Classic controls also pass. Related transfer receipt/PDF and overlapping dispute checks pass (201/409, one dispute), followed by native manager resolution. P3-HELP-001 remains the acknowledged unpublished-video content dependency.

Authoritative current handoff: [detailed remaining finding](retest-2026-11-28/REMAINING-BUGS.md), [every-ticket register](retest-2026-11-28/RETEST-STATUS.md), [methods/results/limits](retest-2026-11-28/SUMMARY.md), [PDF](../output/retest-2026-11-28/NexStock-Production-Fix-Retest-Summary-2026-11-28.pdf) and [portable evidence ZIP](../output/retest-2026-11-28/NexStock-Production-Fix-Retest-2026-11-28.zip). The bug Markdown retains the exact eight-section project format and separates pending content from software failures.

Current composite: **16 cases (5 functional, 11 support), four domains, zero unresolved automation errors; 69 local guards passed**. The accepted Help content case deliberately fails its playable-media assertion and is reviewed as PARTIAL, not a new regression. Early API transport, native write-scope, status-badge locator and loading-state mistakes were corrected and retained separately. Both pages of the final PDF and all native PDF evidence were visually reviewed; delivery validation passed.

Final live audit: all 134 cumulative Phase 3 catalogue-ledger products archived at zero branch stock, canonical product 4 unchanged, owned transfers 19/20 completed with no open disputes, no positive-stock QA expiry batches, full document-template baseline restored, and existing reproduction fonts retained. Synthetic disposal/transfer/adjustment history remains for audit. Separate staff/manager approval, the reported PostgreSQL CI/1171 PHPUnit results and prior delivery/scheduler/effective-permission/valuation gaps remain unverified. Physical work is skipped per the user's instruction. No whole-phase completion percentage is inferred.

Continue from `NOV28` cases and `data/retest-2026-11-28-review.json`; use the `nov28` collection, inspection, report, PDF, package and verification scripts. The current archive is `blob-report/archive/retest-2026-11-28/`. Live modules must remain serial under the shared-state lock. The template helper now accepts a dated recovery path; the cleanup restores both older and November 28 ledgers. Preserve private ignored ownership/authentication/recovery state under `test-results/`. Historical campaign totals below are not current acceptance percentages.

**Historical production fix retest, 25-26 November 2026:** all 28 previously remaining tickets were reviewed. **18 PASS, 9 PARTIAL, 1 FAIL; one new regression.** The three unique open tickets are P3-EXP-003 (expired disposal HTTP 500), RET-CANVAS-001 (both Canvas billing PDFs omit saved custom text), and P3-HELP-001 (unpublished video guides, acknowledged content dependency). Seven partial tickets have unverified components without a confirmed failure. **18/28 (64.3%) applies only to this fix list**, not whole-project completion.

Authoritative handoff: [detailed bugs](retest-2026-11-25/REMAINING-BUGS.md), [all 28 dispositions](retest-2026-11-25/RETEST-STATUS.md), [summary/methods/limits](retest-2026-11-25/SUMMARY.md), [separate unconfirmed observations](retest-2026-11-25/OBSERVATIONS.md), [PDF](../output/retest-2026-11-25/NexStock-Production-Fix-Retest-Summary-2026-11-26.pdf) and [portable evidence](../output/retest-2026-11-25/NexStock-Production-Fix-Retest-2026-11-26.zip). `PHASE3-BUGS.md` in the campaign folder mirrors the detailed bug list.

The final composite has 67 executed cases: 23 functional plus 44 support/recovery checks across 19 domains, with no unresolved automation errors. All 69 local guard checks pass. Physical checks remain skipped; live deliveries, scheduler execution, effective restricted-user permissions, exhaustive FX sums/foreign-currency loyalty and transfer-loss monetary valuation are not certified. The reported backend Larastan change is not verified without backend/CI access. The two unconfirmed observations are automated backups and transfer movement cost basis; neither is a confirmed bug.

Recovery audit passed: all 127 cumulative Phase 3 ledger products archived, all their branch stocks zero, canonical product 4 unchanged, temporary groups/roles/stations/schedules/expenses/categories removed, owned lots absent, counts cancelled, owned transfers terminal and disputes resolved. Loyalty/reorder configuration and the full document-template baseline are restored. Synthetic sale/invoice/receipt/adjustment history and existing reproduction fonts (including IDs 1, 2, 15 and 16) remain intentionally.

Continue using the `NOV25` cases under `tests/phase3/`, `data/retest-2026-11-25-review.json`, and the campaign evidence root `blob-report/archive/retest-2026-11-25/`. Live runs must remain serial; `scripts/run-phase3.mjs` now holds an exclusive shared-state lock. Reconcile fresh executions and review decisions before publishing a later report. Authentication/ownership/recovery files under `test-results/` are private workspace state and remain ignored by Git; the final audit relies on the retained ledgers. Earlier inventory/case totals below are dated historical snapshots, not current acceptance percentages.

**Historical production fix retest, 24 November 2026:** all 32 tickets from the 19â€“20 November remaining-bug file were revisited across 28 domains. **Three passed, 28 failed and one is unverified.** RET-FONT-001, RET-FONT-002 and P3-API-002 now pass within the tested scope. Custom customer text and independent uploaded fonts survive Invoice/Quotation create, both Modern/Classic native PDFs, quotation conversion and POS sales. Credit Note coverage is selector-only. Native long-note sales passed; active-owner/nonexistent-user queue controls passed, while inactive/cross-tenant validation remains unverified. P3-BACKUP-002 was reclassified as an unconfirmed platform observation because the specification does not require tenant-facing backup controls; this is not a backup pass.

Use the [28 confirmed bugs](retest-2026-11-24/REMAINING-BUGS.md), [all-ticket register](retest-2026-11-24/RETEST-STATUS.md), [summary and limitations](retest-2026-11-24/SUMMARY.md) and [separate observation](retest-2026-11-24/OBSERVATIONS.md). The portable handoff is `output/retest-2026-11-24/NexStock-Production-Fix-Retest-2026-11-24.zip`. Current composite: 57 functional cases and 59 support/recovery checks; zero unresolved automation errors. Corrected PDF reading-order and uppercase-label assertions are documented separately from application bugs. Physical checks remain skipped as requested; full Phase 1/2/3 sign-off is not inferred. Earlier dated updates below preserve history.

**Production fix retest, 19-20 November 2026:** all 46 unique combined-list tickets were revisited across 28 domains. **16 pass, one partial, 29 fail**; all 17 tickets explicitly addressed by the supplied developer notes have a disposition (16 pass, API-reference documentation partial). The new [developer bug file](retest-2026-11-19/REMAINING-BUGS.md) contains **32 confirmed open tickets**, including two newly confirmed cross-document font/custom-text defects. See [every original ticket](retest-2026-11-19/RETEST-STATUS.md) and [tested scope, automation corrections and limitations](retest-2026-11-19/SUMMARY.md). Native font upload, product field definitions, server-search lookups, inactive-customer rejection and Classic dark contrast now pass their original tickets; the complete custom-font billing workflow still fails at font selection and text retention. Physical skips and blocked delivery/account dependencies are not passes. Earlier dated requirement percentages remain historical; no 100% phase sign-off is inferred.

**Consolidated developer handoff, 17 November 2026:** use [the combined bug list](DEVELOPER-BUGS-COMBINED.md). It includes all 43 Phase 3 findings and all five remaining MVP findings as **46 unique tickets**, merging the duplicate font-upload and incomplete-picker findings. Each entry states the tested actions, observed failure, original verification date and evidence. This document consolidation did not run new live tests; the source campaign totals below remain unchanged.

**Phase 3 update, 17 November 2026:** resumed and reviewed all 28 Phase 3 domains / 61 entries. **No 100% sign-off:** 5 pass, 7 partial, 41 fail, 6 blocked, 2 physical skips. The strict unweighted acceptance count is 8.2%; 43 unique application findings are in one [developer MD](phase3/PHASE3-BUGS.md). See [the summary](phase3/SUMMARY.md), [requirement status](phase3/REQUIREMENT-STATUS.md) and [corrections/limits](phase3/REVIEW-NOTES.md). Current composite: 47 functional cases, 59 support checks, zero unresolved automation errors. Owned stock is zero across all owned archived fixtures; canonical stock baselines match, temporary fixtures/relations are removed and original MVP fonts remain. Synthetic financial history is retained. Earlier Phase 3 pause/backlog wording below is historical.

Reviewed on **12 November 2026**, Indian/Mauritius. This reference reconstructs the project from its local code, requirements, findings, execution registers and evidence. At reconstruction time the latest saved live retest was 5 November. No live application run, transaction, invitation, credential change, commit or push was performed during that reconstruction review.

**Latest live update, 13 November 2026:** [Final MVP and custom-font testing](final-mvp-2026-11-13/README.md) completed. Core regression: 106 passed / three application-failing cases from 109. Three additional font-workflow cases fail at prerequisites; selected-font Invoice/Quotation PDF output is blocked before selection. Six failing cases group into five tickets: MVP-FONT-001 (UI upload serialises file as JSON), MVP-FONT-002 (custom text definitions lost on product save/reload), MVP-LOOKUP-001 (initial customer/product page only), MVP-CUST-001 (inactive customer offered) and existing partial P2-DOC-004. Four previously closed fix tickets still pass. All 30 final support checks and 79 offline checks pass; baselines restored. Two diagnostic fonts and owned stockless product 163 remain for reproduction. See [detailed current bugs](final-mvp-2026-11-13/remaining-bugs.md). Phase 3 is paused except the explicitly requested font workflow; no complete-phase acceptance is inferred. This update supersedes the older latest-state wording below.

**Subsequent live update, 12 November 2026:** the user requested retesting all five developer-addressed Phase 1/Phase 2 findings. RET-002, RET-003, P2-QUOTE-002 and REL-DN-001 pass. P2-DOC-004 is partially fixed: branding now propagates, but the rendered dark text tint measures 2.991:1 against the actual surface, just below the new stated 3:1 minimum. Final composite: 19 functional passes, one application-failing case and ten support passes; all temporary QA baselines restored. Use [the latest retest](release-verification-2026-11-12/README.md) and [remaining bug](release-verification-2026-11-12/remaining-bugs.md) as the current status. The reconstruction details below preserve the earlier baseline/history.

## What this repository contains

This is the **QA automation and reporting repository**, not the NexStock application repository. The application is tested at `https://nexstock.stylotech.mu/app`, using the disposable **Nexstock QA Company**. Earlier source observations refer to a supplied staging archive at commit `6e90a52f7e4dbaf07bb96bfca5d069ddd6b7f31e`; that application source is not bundled here. No authoritative deployed application Git commit is established.

The scope register contains **175 subfeatures across 30 domains**: **51 Phase 1**, **65 Phase 2**, and **59 Phase 3**. There are **63 designed Phase 1 cases**. Current source contains **167 UI spec files**: 70 under Phase 1 and 97 under Phase 2. A spec file can declare several cases or generate cases from a loop; these counts are not feature acceptance counts.

The review indexed 388 project source/document/configuration files and parsed 189 Playwright `results.json` snapshots containing 1,350 attempt-level case entries, including collection records and repeated runs. These totals are an evidence inventory, not unique executed scenarios. Generated reports/screenshots and dependencies account for most of the directory size. See [the file map](PROJECT-FILE-MAP.md) for the component index.

| Location | Purpose |
| --- | --- |
| `docs/FEATURES.md` | User-supplied feature specification; detailed subfeature phases override the executive matrix. |
| `data/feature-matrix.json`, `docs/COVERAGE.md` | Requirement register and traceability. Some recorded statuses predate later release retests. |
| `data/phase1-cases.json`, `docs/PHASE1-CASES.md` | The original 63 case designs, with some later status updates. |
| `docs/TEST-PLAN.md`, `docs/GAPS.md`, `docs/VALIDATION.md` | Original strategy, source-derived questions and bootstrap validation. These are historical. |
| `tests/phase1/` | Onboarding and independent business-module UI suites, plus release regressions. |
| `tests/phase2/` | Eighteen module suites, shared fixtures, independent specs and integrated flows. |
| `helpers/`, `checks/` | Request guards, target validation, baseline rules and offline classification tests. |
| `scripts/` | Isolated runners, assessors, discovery/diagnostic utilities and PDF/Markdown report builders. |
| Root `*-failure-tickets.md` | Original module and consolidated findings. Their dates matter; later retests supersede older open-state descriptions. |
| `data/phase2-findings/`, `docs/phase2/bugs/` | Structured historical Phase 2 findings and separate detailed module reports. |
| `docs/release-verification-2026-11-04/` | Broad verification of the developer's addressed release claims. |
| `docs/release-verification-2026-11-05/` | Latest targeted retest of the five remaining release findings. |
| `blob-report/archive/` | Preserved attempts: execution metadata, JSON/JUnit/HTML, screenshots, downloads and safe journals. |
| `output/pdf/` | Three concise historical QA summaries, dated 24 October, 26 October and 4 November. |
| `test-results/`, `playwright/.auth/` | Shared authentication, fixtures, private baselines and compensation ledgers. Preserve them; do not share session state. |
| `playwright-report/`, `debug.log`, `tmp/` | Latest default report, diagnostic history and intermediate render/review assets. The default report is not the whole project history. |

## Which records determine status

Use the latest **completed, reviewed execution for the same case and scope**. Preserve historical failure evidence without treating all earlier failures as still open. A later narrow retest does not certify features it did not exercise.

1. [12 November five-finding fix retest](release-verification-2026-11-12/README.md), [remaining bug](release-verification-2026-11-12/remaining-bugs.md), and `blob-report/archive/release-verification-2026-11-12/verification-register.json` supersede the five-ticket verdicts below. New contrast-adapted text is allowed; exact borders and at least 3:1 on the actual dark surface are required.
2. [5 November targeted retest](release-verification-2026-11-05/README.md), [detailed remaining tickets](release-verification-2026-11-05/remaining-bugs.md), and `blob-report/archive/release-verification-2026-11-05/targeted-case-register.json`.
3. [4 November broad release verification](release-verification-2026-11-04/README.md), `data/release-verification-2026-11-04.json`, and that campaign's `verification-register.json`.
4. `blob-report/archive/phase1-round2-2026-10-26/verification-register.json` for the original seven failed Phase 1 cases and supplementary Help check.
5. [Phase 2 summary](phase2/SUMMARY.md), [work log](phase2/WORK-LOG.md), per-module findings, and `blob-report/archive/phase2-2026-10-25/*-assessment.json` for the original Phase 2 cycle.
6. Root module reports and the 24 October register for original findings and earlier release changes.

`README.md`, `docs/VALIDATION.md`, `docs/TEST-COLLECTION.txt` and portions of `docs/AUTOMATION-MAP.md` retain starter-era statements. For example, the README says live tests have not run and `.env` is not loaded; extensive later live evidence exists and `playwright.config.ts` now loads `.env` through Node's `loadEnvFile`.

## Work history

| Date | Work and evidence-backed outcome |
| --- | --- |
| 12 October | Bootstrap: requirements, case designs, Playwright framework, original anonymous/API strategy and local guards. Git history records an initial commit. |
| 16 October | Git commit adds onboarding and product coverage. Product findings include wholesale/service/archive/scanner/category/tax/media capabilities. |
| 17-21 October | Broader Phase 1 modules implemented and executed. Examples: POS 29 functional cases (10 pass/19 fail); invoices 26 (4/22); Customers 20 (10/10); Security 30 including support (20/10); Hardware 17 including support (8/9); Settings final composite 20 including support (10/10). These raw failures include dependencies and repeats, not one bug each. |
| 24 October | Broad post-deployment Phase 1 verification: 158 feature checks pass, seven failing cases group into RET-001 through RET-004; two policy observations and 16 support passes are separate. Many original missing features now work, with explicitly limited acceptance. |
| 25 October | Help continuation records HELP-001 plus three legal/build prerequisites. Its five application-failing cases share one bug. Phase 2 execution begins across all 18 modules. |
| 25-26 October | Original Phase 2 cycle reviewed: 80 live/setup/cleanup passes, 63 application-failing cases, 10 blocked cases, four mock passes and four mock observations. Failures group into 34 new Phase 2 IDs plus reused RET-002. No unresolved automation errors in the final composite. |
| 26 October | Separate no-PO supplier GRN requirement confirmed and tested for availability. Correct Phase 1 Round 2 retest: RET-001/004 fixed, RET-002 partial, RET-003 open. HELP-001 navigation fix passes. |
| 26 October, separate archive | `round2-retest-2026-10-26` was started under a superseded Phase 2 scope assumption and paused by the user because fixes were not deployed. It is not the completed Phase 1 Round 2 verdict. |
| 30 October | Release verification begins but is interrupted. Do not combine these attempts into the fresh 4 November closure counts. |
| 4 November | Completed broad verification: 58 functional passes, eight application-failing cases and 38 support passes; five confirmed issues. Of 24 addressed Phase 2 tickets, 21 are fixed and three partially fixed. Ten other Phase 2 tickets were explicitly excluded. |
| 5 November | Changed frontend fingerprint verified; targeted retest of the five remaining issues: 15 functional cases (seven pass/eight fail), ten support passes, zero blocked/skipped/unresolved automation errors. **Zero of the five tickets close.** |
| 12 November | Repository/context reconstruction only: offline checks and collection; no fresh live verdict. |

## Latest release findings

These are an index to existing detailed tickets, not new tickets or a complete project backlog. All five remained reproducible on **5 November**.

| Ticket | Latest remaining behavior | Verified working boundary |
| --- | --- | --- |
| RET-002 | Invoice PDF omits the saved Company Settings invoice header and bank/payment instructions. | Download, exact invoice identity, parties, product and amount work. Document Builder notes propagate through a different path. |
| RET-003 | Variant customization scroll content intercepts the normal Add to order click at 1920 x 1080 and 1440 x 900. | Enabled button and available stock were checked; no forced click or stylesheet patch was used. |
| P2-QUOTE-002 | Customer-facing quotation Notes disappear from the downloaded PDF. | Saved web Notes/terms, discounts, correct totals, status and conversion work; terms reach the PDF. |
| P2-DOC-004 | Classic dark invoice, quotation and credit-note views replace the chosen primary brand color with neutral styling. | Saved color/text, Modern display and native Classic PDF color work. The user explicitly requires color preservation. |
| REL-DN-001 | Debit-note web/print document shows `Item 4` and no SKU instead of the chosen product name/SKU. | Authenticated debit print route, reference, customer and amount work. This was additional to the original release ticket list. |

The latest frontend was `index-Dbz-Ri4a.js`, SHA-256 `f66c48267e535f00bad029f23fb7b53160d2b6b76ce82ff483badbbbeb28d746`. This establishes changed public frontend bytes, not an authoritative deployed Git commit or backend revision. The latest ticket register's 16 primary attachment paths were checked and exist locally.

## Explicitly undelivered Phase 2 scope

The following ten historical tickets were **not included in the developer's 4 November release claims**. They are not counted among the five remaining addressed-release findings, and are not marked fixed or freshly reproduced by the 5 November narrow run.

| IDs | Undelivered capability |
| --- | --- |
| P2-DASH-001, P2-DASH-002 | Gross profit/net margin dashboard metrics; daily/weekly/monthly period selection. |
| P2-REG-001, P2-REG-002 | Cash in/out workflow; X/Z shift reports. |
| P2-CN-003 | Optional credit-note inventory restock/location workflow. |
| P2-GRN-003 | Standalone supplier GRN without a PO. |
| P2-REP-001, P2-REP-004, P2-REP-006 | Custom-date/cashier/payment-method report filters; VAT/fiscal report; standard report PDF export. |
| P2-DOC-001 | Secondary brand color. |

**P2-CN-004 is also only partially delivered:** record-only refunds of 40 + 60 settle a 100 credit, balance persistence passes and over-refund is rejected; credit allocation is explicitly undelivered. Refund date/method history is not certified. It is separate from the five current release defects.

## Phase 1 modules and what was tested

The module READMEs/root tickets describe the first runs. The 24 October release register often contains the newer outcome. Preserve the listed scope limits.

| Module / UI specs | Automation and latest established boundary |
| --- | --- |
| Onboarding / 1 | Dedicated fresh account: plan/trial, company, contact, Mauritius/MUR/language/BRN-proof/VAT and Finish setup. Needs a separate onboarding account. Existing completed QA onboarding is not a reusable fresh-state fixture; PIN onboarding is unverified. |
| Products / 11 | Create/edit/archive/restore, category/unit fixtures, SKU/barcode, variants, prices/tax, service items, PNG upload and integrated flow. Later release checks add clearing description/barcode and inclusive VAT persistence. Hierarchy depth/cycles, tag grouping persistence, historical sold relations, full mixed-tax arithmetic and all image variants remain broader than proven coverage. |
| Stores / 4 | Types/contact/code, edits, branch tax/receipt settings, matrix and +1/-1 branch-stock isolation. Original branch tax/receipt gaps later improved. Assigned registers were deferred; first/storeless-company bootstrap and inherited-tax propagation matrix remain unverified. Five-branch quota affects fixture creation. |
| Stock adjustments / 5 | Positive/negative/zero/overdraw, branch isolation, five reasons, cost-based valuation, actor/time/status, notes and detailed signed SKU movements. SA-001/002 original retrieval gaps pass in the release retest. Compensating adjustments retain history. |
| POS / 13 | Search/leading-zero keyboard barcode, categories, cart/override/clear, existing and quick-add customer, discounts/VAT/exemption, recorded Cash/Card/Juice/Bank Transfer, split/change, receipt and full sale. Extra regressions cover beyond-page-one products, service sales and till-specific receipt content. RET-001 later fixed; RET-003 remains. Physical devices/provider settlement and non-admin permissions are unverified. |
| Invoicing / 8 | Required fields/arithmetic, draft/paid saves, commercial terms/date boundaries, partial payments/status/cancel/reference retention, PDFs/print; extra quotation-save and non-zero AR cases. Original creation blocker fixed. Controlled AR proves invoice 200 less payment 50 gives 150 due and excludes a cancelled/draft 777 record. RET-002 still affects configured PDF text. |
| Suppliers / 5 | Unique create/edit/clear/status/reactivation, optional separate BRN/Tax ID, credit periods/limits and read-only order eligibility. RET-004 now fixed, including inactive-vendor API rejection with a valid positive control. Configured credit period versus negative overdue days remains a semantics observation; over-limit enforcement was not required. |
| Customers / 5 | Individual/corporate identity/contact/address, validation/cancel, clearing/archive/reactivation and invoice eligibility, history/AR/statement surfaces. CUST-001/003 improve in release retest. Non-zero AR is exercised by invoice regressions; original empty-profile observations alone do not prove missing financial behavior. Duplicate-name binding and all aging boundaries remain open coverage. |
| Security / 4 | Login/anonymous guards, logout/back/shared-tab access, one wrong-password attempt, safe credential transport fields, synthetic signup guidance/strength, reset-entry validation, untouched profile/password controls and inactivity prerequisite. Demo identity and password feedback improve; removed unenforced company controls pass. No actual unattended password rotation/reset mail, bcrypt audit or real-time PIN-lock certification. |
| Hardware / 3 | Unsaved 58/80mm preview/discard, exact print invocation, leading-zero HID input at 0/5/25ms, repeated/unknown scans and focus/manual calibration. Original duplicate-quantity HW-001 passes later on simple/service fixtures. Real USB/Bluetooth, native dialogs and physical paper require human evidence; emulation does not certify them. |
| Settings / 7 | Profile/email/website/BRN/Tax ID/VAT, MUR/Rs and decimals, VAT/inclusive preferences, Light/Dark/System, English/French/reload/document language and integrated flow. Later release checks pass many original SET-001..010 behaviors. Captured private baseline and specifically approved QA BRN are retained; broader document formatting/RBAC/accessibility is not inferred. |
| Help / 4 | Anonymous Terms/Privacy pointer and mobile keyboard behavior, authenticated Help navigation, copyright/build metadata and integrated flow. HELP-001 is fixed in later checks. Approved platform legal wording/version and authoritative build comparison remain unverified; historical HELP-002/003 observations are not current confirmed bugs. |

## Phase 2 modules and fix history

The original 18-module cycle covered all 65 Phase 2 register rows with scoped outcomes; it did not pass all requirements. The table relates those findings to later release evidence.

| Module / UI specs | Original findings and latest later evidence |
| --- | --- |
| Dashboard / 7 | Live data binding and branch filter fixed (P2-DASH-003/004); profit/margin and period views excluded (001/002). Live branch stock value/widgets were reconciled; underlying all-boundary financial policy is broader. |
| Bulk products / 4 | CSV/JSON completeness and per-branch/total stock export fixed (P2-BULK-001/004). Two-row import, validation, CRLF/quoted CSV and leading-zero barcode persistence exercised; owned imports archived. Advanced schemas/duplicate-conflict policy not certified. |
| Stores lifecycle / 3 | Live zero-stock branch closure/reopen and identity/count pass. Staff/branch behavior only observed with authorized mocks; no confirmed application ticket. Quota failure was not a bug. |
| Stock transfers / 5 | Real Draft -> Pending -> In Transit -> Completed, two-unit receipt, both branch balances and actor/date history pass. P2-TRANSFER-001 was withdrawn as a premature readiness finding. Partial shipments/concurrency/Phase 3 dispute flows not certified. |
| Stock counts / 5 | Monetary variance, exact generated adjustment linkage and first positive branch balance fixed (P2-COUNT-002/004/005). Surplus/shortage and independent fresh-count readback used. Frozen cost is an arithmetic oracle; full acquisition-cost policy is not certified. |
| POS extensions / 4 | Held-cart persistence/resume/checkout fixed (P2-POS-002). Receipt/formal invoice and print checked. Existing export issue reused RET-002 rather than duplicating it. |
| Cash register / 6 | Opening float/notes, balanced/over/short closure, cashier/history and service cash-sale increment pass. Cash movements and X/Z reports excluded. Owned shifts closed; unrelated active drawer blocks mutation. |
| Quotations / 6 | Correct saved route, status and one-time conversion fixed (P2-QUOTE-001). Notes/terms/line and document discounts persist; customer PDF Notes omission remains P2-QUOTE-002. Acceptance alone leaves stock unchanged; conversion stock delta checked. |
| Credit notes / 8 | Invoice-linked credits and A4 print checked; reasons fixed (P2-CN-002); partial/final refund and over-refund controls pass. Restock excluded; allocation under P2-CN-004 undelivered. Includes a scoped debit-print regression, not full Phase 3 debit-note acceptance. |
| Purchase orders / 7 | Missing required delivery branch originally blocked all creation (P2-PO-001), then fixed. MUR/default branch/totals, approval/order, partial/final receipts and actual PDF pass. Additional supplier-specific entered tax amount and inactive-vendor rejection checked. |
| GRN / 8 | Originally four PO-dependent checks blocked by P2-PO-001. Later real PO receipts are verified in Purchasing; restock cost fixed (P2-GRN-002). Standalone supplier GRN excluded (003); minimal/optional-field acceptance cannot pass until reachable. Stock-only Restock is a separate exercised action. |
| Bills/AP / 4 | Direct bill identity/totals/dates, manual installments and overdue/future liabilities exercised. Payment reference/default due amount fixed (P2-AP-002). Original PO-linked prerequisites belong to the old blocked cycle; don't treat every original AP integrated case as rerun. |
| Supplier history / 5 | Non-zero bill/payment ledger originally missing (P2-SUPH-001), later fixed; fresh supplier PO/receipt linkage and bill/payment references verified. |
| Reports / 7 | Product performance, complete low stock and Rs formatting fixed (P2-REP-002/003/005). Positive initialized stock valuation control and complete catalog oracle used. Custom dimensions, VAT/fiscal and PDF export excluded (001/004/006). Zero-stock omissions were never used alone to assert wrong asset value. |
| Document templates / 5 | Modern/Classic/font/watermark/primary-color/note persistence and preview exercised, with baseline restoration. Actual Classic dark color remains P2-DOC-004; secondary color excluded. Logo selection/display/discard is local-only, not saved-logo/output certification. |
| Users/RBAC / 6 | Live role choices inspected; invitation/join/role/suspend/reactivate/remove driven through in-memory mocks. Four mock passes and two observations here, plus two branch observations in Stores. No real production role enforcement/revocation/branch-isolation proof. |
| Audit logs / 3 | Live owned bill create/update/delete and real product export; filters/search with a no-match control. P2-AUD-001/003/004 fixed. Only the newly created unpaid/unused bill was deleted. Phase 3 audit diffs/export excluded. |
| Notifications / 4 | Unique low/out alerts, own-alert read persistence, live unread badge, product navigation and filters pass. Immediate overdue alert fixed (P2-NOT-002); fresh issue trigger correlated to notification. Original preferences restored and owned trigger invoices cancelled. Duplicate-alert rule unspecified. |

## Automation architecture

**Runtime:** Node 22+, TypeScript through Playwright, pinned `playwright` 1.62.1, ESM package. No application build, database implementation or full TypeScript typecheck configuration is provided. Python `pypdf` parses PDFs; Poppler supports rendering/inspection. `PDF_PYTHON` can explicitly select an interpreter; helpers also try an older bundled-runtime path and then `python`.

**Execution:** one worker, no retries and no parallel module runs. Main config defines per-module Chromium projects and setup/teardown dependencies. Products reuse a worker login to reduce valid-login rate limiting. Phase 2 uses `PHASE2_MODULE`/`PHASE2_STAGE`, 1920 x 1080 headless and maximized headed mode. Some older Phase 1 modules have different fixtures/guards; do not assume every suite inherits the shared Phase 2 interceptor.

**Test structure:** independent requirement specs plus integrated `*-full-flow.ui.spec.ts` files. Shared module helpers contain UI adapters and business oracles. Integrated flows often continue independent steps with soft assertions/attached outcomes; a failed earlier dependency does not prove an unreached later behavior.

**Targets and requests:** `appPath` preserves `/app`. `.env` supplies credentials and explicit origin/disposable-production opt-ins. Generic API writes forbid production; later UI suites allow the specifically opted-in QA target. Phase 2 `writeScope` verifies the selected QA company and opens only scoped mutation paths, while request journals classify unexpected writes separately. Staff mock handlers fulfill recognized fake mutations locally.

**Read oracles:** actual observed browser GET URLs/contracts may be reread with in-memory session headers. UI saves are checked against persisted records, exact IDs/references, fresh reloads and independent arithmetic. Auth headers are not report artifacts. Public fingerprinted JS/CSS may be replayed from byte-identical worker cache to avoid Chromium loading stalls; HTML and business API traffic remain live.

**Restoration:** capture stock/settings/template/preferences before changes; use `finally` plus cleanup projects and private ledgers. Restore branch balances with compensating adjustments, close owned shifts, cancel owned notification invoices, restore branch status and archive/deactivate owned imports/contacts. Compensation is **not** a refund or accounting reversal. Synthetic sales, invoices, credits, bills and history intentionally remain.

**Documents and printing:** require actual download or actual authenticated print view, PDF signature/EOF and parser checks, exact saved identity, amount/text and where relevant media box/color checks. `window.print` interception covers contexts/popups and avoids physical jobs. Browser-created PDFs of legitimate print views are distinguished from native downloads. A broken export URL is never rewritten to fabricate a passing document.

**Classification:** `helpers/phase2-assessment.mjs` separates PASS, FAIL, BLOCKED, MOCK PASS, MOCK OBSERVATION and AUTOMATION REVIEW. The assessor takes the latest executed result for each project/file/title across completed attempts. Skipped/interrupted attempts do not supply a new passing verdict. Known bug annotations cannot conceal unrelated cleanup/transport errors. Raw CLI failure counts therefore differ from reviewed bug counts.

## Errors corrected in automation

These are historical harness fixes, not application bug tickets:

- Wait for actual settings/dashboard/branch hydration and debounced server search; stale placeholders and disabled-loading selectors caused premature conclusions.
- Withdraw P2-TRANSFER-001 after waiting for enabled branch controls, then execute the reachable transfer lifecycle. Match transfer IDs by the ID column, not any numeric cell.
- Update Actions menus, exact headings, translated placeholders, cart/list scoping, dialog labels and dynamic status badges after redesigns.
- Use the correct QA adjustment endpoint; parse cells such as `0 Out` numerically and reject nonfinite deltas. Invalid guarded attempts did not become successful stock writes.
- Replace unsupported SVG upload input with a supported PNG; an invalid fixture was not an application image-persistence defect.
- Reuse product login and rerun rate-limited probes sequentially; do not automatically replay uncertain financial mutations.
- Observe child-window print calls, match canonical saved invoice numbers rather than internal IDs, and accept deployed POS number prefixes.
- Correct Settings language/theme synchronization and restore readiness; preserve the approved BRN baseline instead of adopting arbitrary current settings.
- Select the actual notification main-feed response, paginate owned alert readback and await a fresh unread-count response.
- Add newly required credit reasons/debit due date, use valid linked QA invoices, normalize PDF extraction spacing and require both debit product name and SKU.
- Correct Help feature/case mapping by stable IDs, not array positions. Pending legal delivery remains separate from legal-link form submission.
- Strengthen classification so mocked success cannot imply production authorization and unrelated exceptions cannot hide behind a known bug.

## Confirmed requirements and decisions to retain

| Topic | Established instruction |
| --- | --- |
| Bug reports | Follow root `AGENTS.md`: separate heading/ID, then Title, Environment, Priority, Step-by-step, Expected Result, Actual Result, Attachment, Comment in that order. Number reproduction steps. Put a standalone horizontal rule after every bug, including the last. Group duplicate causes; separate application defects, corrected automation and unconfirmed observations. |
| Supplier identity | BRN and Tax ID are separate and optional. Negative overdue days can be legitimate; that does not resolve editable configured-credit-period semantics. |
| Company fiscal identity | BRN, Tax ID and VAT registration number are independent. Test conditional VAT fields with registration enabled. |
| Money display | MUR uses an `Rs` prefix. Decimal display has an on/off control, enabled by default with two decimals; no arbitrary precision/separator selector is required. Existing-company checks do not establish a new-company default. |
| Settings baseline | User explicitly approved retaining `QA-BRN-2026`. Original blank baseline is privately backed up. That acceptance did not waive the clearing regression. Do not delete or recapture the baseline casually. |
| Password policy | Minimum eight characters, lowercase, uppercase and number. Symbol optional; strength bar reaches strongest with a symbol. UI feedback does not prove backend policy/hashing. |
| Inactivity | Latest requirement is 30 minutes idle -> PIN lock, user-configurable; remove Auto-logout; user sets PIN in onboarding. The feature was later explicitly deferred. Never substitute the older 15-minute proposal or report a simulated clock as real elapsed-time certification. |
| Staff | User authorized mock data/fake join URL. `/app/users-roles?qa_mock_join=...` is the harness handoff, not a discovered real acceptance route. Do not re-request the obsolete mailbox prerequisite for those mock cases. Real staff enforcement still needs an activated identity. |
| Export stock | Include every branch as a column and a total across all branches; reconcile actual branch names/balances rather than hard-coded matrix assumptions. |
| GRN | Separate supplier GRN without a PO is required. Only supplier/product/quantity mandatory; other user inputs optional. Stock-only Restock does not satisfy it. |
| Notifications | Low-stock and overdue-invoice alerts expected immediately, with bounded delivery polling and unique records. No deduplication policy was specified. |
| Branding | Classic dark mode must preserve chosen brand color. This policy is resolved; use `CLASSIC_DARK_BRANDING_POLICY=preserve` for the regression. |
| Help | Approved Terms/Privacy and authoritative release references were not supplied. Public legal controls must still avoid submitting/validating login. Editable company policy text is not approved platform legal content. |

## Evidence handling and remaining certification gaps

An isolated attempt normally contains `execution.json`, `console.log`, `results.json`, `junit.xml`, `playwright-report/index.html`, artifacts/downloads and a safe journal. Module assessments and campaign registers select the reviewed composite; opening the newest single HTML report can omit cases established by earlier focused runs. Local links must be uploaded as actual attachments when sharing tickets externally.

Do not infer full acceptance from test collection, mocked UI results, field availability, an empty account, a successful toast, setup/cleanup passes or a completed test cycle. Still outside established certification: physical scanner/printer/native-dialog acceptance, mobile builds, real payment-provider settlement, backend bcrypt/reset-token audit, actual credential reset/update, real-time PIN locking/unlock/API protection, real staff permissions/revocation, cross-company isolation, approved legal wording, and a deployment-matched commit. Phase 3 remains a requirements backlog, apart from incidental scoped regressions such as debit printing.

Private auth/cookie/token content was not copied into this handover. Local recovery metadata reviewed on 12 November shows restored inventory/report stock/template/transfers, a closed register, empty branch/import/held queues, all nine retained notification-trigger invoices marked cancelled, and the Settings baseline not pending. These are local ledger states backed by prior runs, not new live stock verification today.

## Local verification performed during reconstruction

- `node --test checks/*.test.mjs`: **76 passed, zero failed/skipped**. This includes the Phase 2 assessor and release-classification checks that `npm run test:guard` does not include.
- Main Playwright config collection: **238 cases in 88 files**. This is discovery/transpilation, not live execution or full static typechecking.
- Separate Phase 2 collection: all **18 modules collect successfully**, totaling 165 module-expanded cases with repeated shared setup/cleanup cases. Do not add this to historical acceptance percentages.
- Smoke/API collection: `chromium-smoke`, `api-read` and `api-write` currently return **No tests found**. The original standalone anonymous/read/write specs are absent from this checkout; module exclusions leave the default smoke project empty. `npm test`, `test:phase1`, generic cross-browser commands and CI's `npm test` therefore do not provide the starter coverage described in the README.
- All 189 discovered Playwright `results.json` files parse successfully. Latest saved live attempts end on 5 November. Earlier HTML/JUnit-only archives also exist and are not counted as those JSON snapshots.
- All 116 local PDFs in output/archives/test-results parse successfully (116 total pages). The three summary pages and latest invoice/quotation/debit evidence were rendered and visually inspected; the variant screenshot and saved pointer/CSS evidence were also reviewed. This is document inspection, not a fresh live verdict.
- All 16 primary latest-ticket attachment paths exist. No unresolved relative source imports were found in the scanned TypeScript/JavaScript import declarations.

## Repository state and continuation

Current local branch is `main`; remote is `https://github.com/FuadTwaheerP/nexstock-testing.git`. Local history has only two commits, 12 and 16 October, and only 37 tracked files. Much of the later automation, findings and reports is untracked; several original tracked files have local changes. **Do not reset, clean or assume the remote contains this work.** No Git modification was made during reconstruction. Ignored `blob-report/`, auth, reports and recovery files are not protected by a normal source-only commit.

For the next live task, confirm its intended scope and deployment evidence from the new request, then run only the relevant modules serially. Preserve a fresh campaign root instead of adding evidence to an old dated campaign. The existing runner defaults still point to October campaign folders.

```powershell
# Read-only local framework checks
node --test checks/*.test.mjs
node node_modules/playwright/cli.js test --list --reporter=line

# Examples for a subsequently requested live retest, using a fresh campaign
$env:RELEASE_RUN_ROOT = 'blob-report/archive/<new-campaign>/phase1'
$env:PHASE2_ARCHIVE_ROOT = 'blob-report/archive/<new-campaign>/phase2'
$env:CLASSIC_DARK_BRANDING_POLICY = 'preserve'
node scripts/run-release-retest.mjs invoicing branded-pdf-print.ui.spec.ts
node scripts/run-phase2.mjs quotations commercial-terms.ui.spec.ts
node scripts/assess-phase2.mjs quotations
```

The existing ignored environment must pass the appropriate target/disposable-account guards. Do not use `--no-deps`, concurrent modules, a real tenant, arbitrary baseline adoption or forced interactions to get a green result. Inspect the assessment and cleanup before proceeding after a nonzero exit.

This handover records what can be established from the available project. It cannot recover unrecorded decisions from the lost chat, missing original application source, or evidence that was never saved. Generated binaries/screenshots were inventoried and primary evidence sampled; dependency internals and every duplicate image were not manually audited.
