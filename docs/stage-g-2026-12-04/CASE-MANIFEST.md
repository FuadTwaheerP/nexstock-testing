# Stage G frozen checks - 4 December 2026

10 functional checks plus 3 support/discovery, fixed before live execution. User authorized G then H only. Production QA company; two requests maximum overlap, owned fixtures only. No production stress or server failure injection.

| ID | Check |
| --- | --- |
| G01 | Offline durable cash sale, offline reload observation, reconnect and sequential replay |
| G02 | Lost acknowledgement after actual owned sale commit; durable retry and single business effect |
| G03 | Two overlapping identical POS references: existing replays and first submissions of a new key |
| G04 | Two distinct POS references competing for one unit with negative stock disabled |
| G05 | Two quotation conversions, one invoice/withdrawal |
| G06 | Two credit-note issues, one restock |
| G07 | Inconsistent totals rejected without balance/stock effects |
| G08 | Ten sequential read timing samples, mandatory pacing included; SLA acceptance unverified |
| G09 | After-commit/rollback webhook and worker recovery - receiver/job access prerequisite |
| G10 | Disruptive faults, sustained load and broad concurrency - separate target/workload prerequisite |

BLOCKED and PARTIAL remain in the denominator. Offline cold bootstrap behavior has no agreed support oracle; observations must not be reported as confirmed defects. Request overlap is recorded; lock contention and capacity are not inferred. Physical devices remain skipped.
