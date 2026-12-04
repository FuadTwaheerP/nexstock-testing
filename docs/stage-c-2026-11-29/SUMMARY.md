# Stage C - security and access summary

**29 November 2026. Stage C only.** Existing production Nexstock QA Company; Chromium/Windows at 1920 x 1080. Stages D-H were not executed.

15 functional security checks: **4 PASS, 3 PARTIAL, 0 APPLICATION FAIL, 8 BLOCKED**. 2 setup/recovery checks are counted separately. 0 current confirmed application ticket(s).

## Every-check result

| Check | Result | Evidence |
| --- | --- | --- |
| C01 anonymous protected UI and API denial with owner positive controls | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C02 malformed and signature-tampered access tokens are refused | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C03 own refresh rotation targeted revocation and replay denial | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C04 own logout ends listing access refresh and protected navigation | **PASS** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C05 reset validation and masked change controls preserve shared credentials | **PARTIAL** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-4/results.json) |
| C06 unassigned custom role persistence and base-role overgrant control | **PARTIAL** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C07 owned API-key read write rotation and revocation without owner fallback | **PARTIAL** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C08 effective built-in custom-role allow deny and member revocation | **BLOCKED** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C09 branch-restricted user read write enforcement | **BLOCKED** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C10 second-company resource read write and reference isolation | **BLOCKED** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C11 password reset completion update old credentials and token reuse | **BLOCKED** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C12 real inactivity PIN lock unlock and protected request enforcement | **BLOCKED** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C13 TOTP enrollment login time windows and replay controls | **BLOCKED** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C14 recovery-code generation one-use and recovery login | **BLOCKED** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |
| C15 server password-policy and bcrypt evidence | **BLOCKED** | [Reviewed execution](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/run-1/results.json) |

## What was verified

- Anonymous API requests to Products, Customers, Invoices, Roles and Company Members returned 401 while valid owner positive controls returned 200. Protected Products, Users & Roles and Settings pages returned to login.
- Malformed and signature-tampered access tokens returned 401 for auth/me and Products; the real owner token remained usable.
- A new owned secondary session refreshed successfully without duplicating its listing row. Targeted remote revocation removed its row; both access and refresh replay returned 401. The primary session remained active.
- Native logout of another newly created own session removed its listing row and rejected access/refresh replay with 401; protected navigation returned to login.
- Empty login/reset forms displayed field-level required errors and aria-invalid=true; malformed reset email was rejected. No invalid submission was dispatched. All three change-password fields were masked and empty; Cancel preserved the shared credentials.
- An unassigned staff custom role persisted its Products View permission. Attempted Users/Settings over-grants were normalized to false and remained false on a fresh read.
- A session-free client using the owned API key could read product 302. Anonymous/invalid keys returned 401; read-only PUT returned 403 without changing the name. Enabling write allowed the name change, verified by a fresh read. Rotation rejected the old key (401), allowed the new one (200), and revocation rejected the new key (401).

## Failures, blockers and limits

- The user confirmed no additional QA resources are available. C08-C15 are BLOCKED, not passed or confirmed software defects.
- Effective built-in/custom-role access, member deactivation/revocation, branch restrictions and cross-company reads/writes/references require activated restricted identities and a second disposable company. Owner role configuration does not establish these protections.
- Full password reset/change, old-credential and reset-token reuse controls, actual 30-minute PIN locking/unlock/API protection, TOTP enrollment/time-window/replay and one-use recovery-code behavior require an isolated security account and controlled reset inbox.
- Backend bcrypt and server password-policy enforcement remain unverified; frontend controls alone are insufficient. No backend implementation repository/audit evidence was available for this check.
- C05-C07 are partial cases: password UI only, unassigned role configuration only, and global API-key lifecycle/read-write controls only. No restricted-user or foreign-company key-administration acceptance is claimed.
- Chromium desktop only. Physical checks remain skipped as instructed. No external delivery, mobile/cross-browser certification, load testing, GitHub CI or Stages D-H execution. Stage C is not fully accepted and does not establish a release stability percentage.
- The acceptance index uses the latest completed execution of each exact case. Blocked checks intentionally appear as failed in raw Playwright output; their prerequisite reason is reviewed separately and is not counted as an application failure.

## Automation corrections

- C05 initially assumed native HTML email invalidity; its first correction still omitted the deployed field-level signal. Safe guest-page evidence shows "This field is required" with aria-invalid=true. The final assertion accepts native invalidity or visible/ARIA validation signals and separately requires zero dispatched invalid submissions. The focused rerun passed, including masked untouched change-password fields. These were automation-oracle errors, not application defects.
- The first focused selection used ^C05, but Playwright matches the combined project/file/test title. It collected no tests and made no live requests. The corrected C05 selection reruns the intended check with setup and recovery.
- Before live execution, the refresh-row oracle was scoped to observed old/new owned session IDs rather than the total shared session count, avoiding unrelated-session activity as a false failure. Dynamic generated credentials are redacted and excluded from delivery.

## Recovery

- Temporary custom role 3 and API key 7 were deleted. The temporary product name was restored, and service product 302 was archived with zero stock. No sale, payment or stock movement was created.
- Newly owned secondary sessions 825 and 826 were ended. Each executed run also ended its setup and cleanup sessions; unrelated existing sessions were preserved.
- Fresh full settings, member/invitation projections, stable identity/factor fields and role/key ID lists match their captured baselines. No shared password, PIN, TOTP factor, member role or invitation was changed.

## Execution/automation boundaries

- The suite runs only through the dedicated Stage C configuration, one worker, no automatic retries, and the shared-state lock.
- Only owned secondary sessions, one unassigned role, one API key and a zero-stock service product were used. Shared credentials, PIN/TOTP, memberships and external delivery were not changed. No later stage was run.
- 79 local checks passed. Test collection is not a business acceptance result.
- Existing generic Firefox/WebKit/mobile/API projects are not certified by this Chromium security run.
- [Detailed confirmed application bugs](APPLICATION-BUGS.md)
- [Blocked checks](BLOCKED-CHECKS.md)
- [Automation corrections](AUTOMATION-CORRECTIONS.md)
- [Execution index](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/stage-c-2026-11-29/execution-index.json)
