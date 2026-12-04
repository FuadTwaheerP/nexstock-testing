# NexStock - Production fix retest summary

**Retested 28 November 2026**, Indian/Mauritius, in Nexstock QA Company.

Three prior tickets reviewed: **2 PASS, 1 PARTIAL, 0 FAIL**. Both explicitly claimed code fixes passed their scoped acceptance checks; Help remains a content dependency. 0 newly confirmed software ticket(s). This is a focused follow-up to the 25-26 November report, not a repeat of all Phase 1/2/3 testing.

## Results

| Ticket | Result | Tested behavior |
| --- | --- | --- |
| P3-EXP-003 | PASS | Original disposal HTTP 500 is cleared in the owner/manager workflow: native disposal of 2 from 5 units returned 201, left 3 units and recorded quantity 2/value 6 with a stock movement. Oversize and repeat-approval controls refused the write. Two overlapping quantity-3 requests on a separate 5-unit batch returned 201/422, left 2 units and one approved row/value 9. Separate staff request/manager review remains unverified. |
| RET-CANVAS-001 | PASS | Native Canvas edit, drag, save and reload passed. Invoice 312 and Quotation 42 PDFs now include both saved customer texts, including accented characters, ampersands and literal tags. Per-marker PDF checks confirm selected Vera Regular and Vera Italic faces; both PDFs were visually reviewed. Modern/Classic controls also passed. Deleted/foreign-font negatives were not repeated. |
| P3-HELP-001 | PARTIAL | The settled Video guides tab explicitly shows No video guides yet, with no playable media. This remains the acknowledged recording/publishing dependency, not a newly observed software regression. Playback cannot be accepted until content is supplied. |

## Related regression and CI

- **Transfer dispute concurrency and native receipt - PASS:** On owned transfer 20, native draft/pending/transit/completed PDFs passed. Receipt recorded 1 good, 1 damaged and 1 short; fresh balances were source 2/destination 1. An overlapping dispute pair returned 201/409 and persisted exactly one open dispute; native manager resolution returned 200 and marked it resolved. This is one bounded pair, not stress testing or monetary loss valuation.
- **Modern/Classic billing PDF regression - PASS:** Invoice and Quotation PDFs from both preset designs preserve the two saved customer fields, literal-tag escaping and the independently selected Regular/Italic font faces. All four PDFs were visually inspected.
- **Local QA scope/settings guards - PASS:** 69 local checks passed; no failed, skipped or cancelled guard checks.
- **PostgreSQL CI and 1171 PHPUnit tests - NOT TESTED:** Developer-reported only. No backend source or CI access is available in this QA repository; engine/version and SQL implementation were not independently inspected. Live UI/API checks do not verify that CI claim.

## Execution and recovery

Current composite: **5 functional cases and 11 support checks across four domains**, with **zero unresolved automation errors**. All current collected cases have an execution. 69 local guard checks passed.

- Final fresh-read audit passed: all 134 cumulative Phase 3 catalogue-ledger products are archived with zero branch stock; canonical product 4 matches its all-branch baseline.
- Both current-campaign QA transfers are terminal, with no open disputes. Temporary roles/groups/stations/schedules are absent and no positive-stock QA expiry batch remains. Depleted disposal/transfer/adjustment history is retained for audit.
- The full document-template baseline is restored, including Canvas layout/mode. Existing reproduction fonts remain available; no external delivery or physical device action was requested.

## Not certified

- Staff-request to separate-manager approval/rejection is not tested without an isolated activated staff account.
- PostgreSQL engine/version, SQL lock implementation, CI configuration and the reported 1171-test run cannot be independently verified without backend source/CI access. Live production UI/API behavior is the verification evidence.
- The dispute check uses a bounded concurrent request pair on an owned QA transfer; it does not prove every scheduler interleaving or constitute a load/stress test.
- Physical checks remain skipped per user instruction. Unrelated Phase 1/2/3 features and prior delivery, scheduler, permission and valuation coverage gaps are not recertified by this focused retest.
- Canvas PDF checks use two existing valid company font families and literal-tag values. Deleted/foreign-font negative controls and every possible canvas layout are not rerun.
- The disposal race control is one overlapping request pair, not a stress test or separate staff pending-request/manager approval test.

Prior delivery, scheduler, restricted-user, exhaustive currency/valuation and physical coverage gaps remain as documented in the previous summary (`docs/retest-2026-11-25/SUMMARY.md`). Their earlier results are not presented as freshly retested here. Phase 3 is not declared 100% complete.

## Automation corrections

- Two transfer attempts hit a socket reset during the API stock-setup request, before creating a transfer. Fresh reads/recovery confirmed both fixtures at zero and archived them; writes were not blindly retried. The setup was changed to the native adjustment workflow. An intermediate native attempt lacked its explicit write scope and was blocked by the QA guard; that authorization scope was corrected for the owned branch only.
- The expiry-batch creation response is a compact record; concurrency-fixture ownership is verified through its fresh catalogue entry rather than assuming product_id is returned by create.
- The transfer UI now shows a Discrepancy badge after a damaged/short receipt. The shared detail locator originally accepted only Disputed/Resolved badges; its status assertion now accepts the observed Discrepancy badge while still checking the expected base status.
- The Help catalogue check originally captured its loading state. It now waits for loading to finish and confirms the explicit empty state before classifying unpublished content.

## Deliverables

- [Detailed remaining findings](REMAINING-BUGS.md)
- [Every-ticket results and amended-change checks](RETEST-STATUS.md)
- [Execution index](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-28/execution-index.json)
- [Final restoration audit](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-28/help-5/results.json)
