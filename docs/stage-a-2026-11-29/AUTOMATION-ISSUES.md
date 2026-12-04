# Stage A - detailed automation findings

29 November 2026. Repository-only checks, kept separate from application defects. The corrected collection issue below was verified offline; no live browser test was run.

## A-AUTO-001

### Title

Original Phase 1 project globs collect later-phase tests with different fixture/configuration contracts

### Environment

NexStock QA repository; Windows/PowerShell; Node 22 and Playwright 1.62.1. Offline Playwright `--list` against `playwright.config.ts`, 29 November 2026. No application authentication or API request.

### Priority

High for automation execution scope. **Corrected and verified offline.** This is not an application bug.

### Step-by-step

1. Inspect the pre-correction `chromium-products` project in the attached configuration. Its `**/products/*.ui.spec.ts` matcher does not exclude later feature phases.
2. On that pre-correction configuration, run `node node_modules/playwright/cli.js test --list --reporter=json --project=chromium-products`.
3. Inspect the collected spec file paths; compare `phase1/products/` with `phase3/products/`.
4. Add explicit Phase 2/3 exclusions to each original project, preserving the dedicated configurations' own project lists.
5. Repeat offline collection for all original module projects and every dedicated Phase 2/3 module.

### Expected Result

Original Phase 1 projects collect their own feature-phase tests only. Later-phase tests remain available exclusively through their dedicated project/configuration contracts.

### Actual Result

Before correction, Products collected **27 cases, including 6 Phase 3 cases**. A Phase 1 command could therefore select tests written for different setup/teardown, ownership and reporting contracts.

After correction, Products collects **21 Phase 1 cases and zero later-phase cases**. All 12 original module/onboarding selections pass collection with zero foreign-phase files; all 18 Phase 2 and 28 Phase 3 module selections remain populated. No live compatibility or application pass is inferred from collection.

### Attachment

- [Pre-correction configuration](../../blob-report/archive/stage-a-2026-11-29/playwright-config-before.ts)
- [Pre-correction Products collection](../../blob-report/archive/stage-a-2026-11-29/before-products-collection.json)
- [Post-correction Products collection](../../blob-report/archive/stage-a-2026-11-29/collection/chromium-products/collection-summary.json)
- [All reviewed collection/local-check results](../../data/stage-a-2026-11-29-audit.json)
- [Corrected configuration](../../playwright.config.ts)

### Comment

The project list in the base configuration now adds `**/phase2/**` and `**/phase3/**` to each original project's exclusions. The dedicated Phase 2/3 configurations replace that project list and continue to collect their intended tests.

The six empty generic smoke/API selections are separately recorded as capabilities awaiting implementation. They are not changed into placeholder passes or redirected to a broad mutation suite. Stage B must implement the agreed release smoke after authorization. Node's 79 local checks pass; there are no unresolved collection errors in populated module selections.

---

