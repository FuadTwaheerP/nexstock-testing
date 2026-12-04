# Stage A - prerequisites and decisions

29 November 2026. This is a readiness inventory, not a live connection or credential test.

## Confirmed decisions

| Decision | Status / effect |
| --- | --- |
| Launch feature scope | User confirmed **all Phase 1, 2 and 3 features** on 29 November. No feature exclusion or deferral is assumed. |
| Environment | User confirmed **the same environment as before**: production https://nexstock.stylotech.mu/app, Nexstock QA Company. No separate staging/restore target has been supplied. |
| Current authorization | **Stage A only.** Stages B-H need separate express authorization. Existing mutation opt-ins are configuration, not authorization to start later stages. |
| Physical execution | Continue the existing user-requested skip for printers, scanners and cash drawer. Software previews/PDF/ZPL and keyboard emulation are separate checks. |
| Historical exclusions | The ten older Phase 2 excluded tickets plus partial P2-CN-004 remain in scope for revalidation. Later overlapping capabilities are not automatic closure. |

## Resource inventory

| ID | Resource / evidence | Readiness | Needed before |
| --- | --- | --- | --- |
| R01 | Existing production QA target/company, credentials and guard configuration | Local configuration inventory only; no authentication or current company state verified in Stage A | Stage B login and fresh owned-fixture baseline |
| R02 | Second disposable QA company and owned foreign-company records | Not established in repository evidence | Stage C company isolation; never guess another customer's IDs |
| R03 | Activated dedicated staff/cashier/manager users and two owned branches | Real restricted identities not available in existing evidence; mocked joins are insufficient | Stage C access/revocation and staff-vs-manager controls in D/E |
| R04 | Dedicated security account, reset inbox, provisioned PIN and TOTP recovery fixture | Not established as an isolated usable account; local flags alone are not proof | Stage C reset/change/inactivity/TOTP/recovery |
| R05 | Controlled email inbox | Previously unavailable; no replacement supplied | Reset/join, supplier emails, reminders and scheduled report delivery |
| R06 | Controlled SMS destination/gateway evidence | Previously unavailable; no replacement supplied | Stage F SMS delivery |
| R07 | Controlled webhook receiver, signing secret and received-event log | Previously unavailable; no replacement supplied | Stage F delivery/signature/retry and Stage G after-commit/rollback controls |
| R08 | Scheduler/job execution and history access | Backend/platform access not available in this QA repository | Stage F real nightly triggers, missed runs and idempotence |
| R09 | Backup artifact/retention evidence and isolated restore target | Not available | Stage F restore; never restore over production |
| R10 | Separate staging or disposable failure/load environment | Not supplied; existing production QA remains the target | Any disruptive concurrency/load/failure injection requires a separately agreed safe scope/environment |
| R11 | Physical scanner/printer/drawer | Unavailable; execution skipped by user instruction | Physical acceptance remains an explicit exception |
| R12 | Authoritative deployed frontend/backend revision and backend CI evidence | Public frontend hashes exist historically; authoritative current backend revision and claimed 1171-test CI evidence unavailable | Release provenance and independent backend/CI certification |
| R13 | Product/accounting policy confirmation | Basic examples agreed in prior plan; wider policy questions below remain | Stage D financial boundaries and Stage G concurrent credit/stock oracles |
| R14 | Supported browser/device launch list | Chromium/Windows has historical evidence; Firefox/WebKit/mobile smoke projects are empty | Choose browser acceptance scope before final release; no cross-browser pass inferred |
| R15 | Approved legal content and published Help videos | Public navigation has historical evidence; legal approval/build provenance and playable video content remain outstanding | Legal/content acceptance and Help playback |

Resources R02-R10 are specific prerequisites, not confirmed application defects. Future authorization may permit creating isolated fixtures, but Stage A creates none.

## Policy/evidence decisions to resolve before dependent tests

| ID | Required decision | Why it matters |
| --- | --- | --- |
| D01 | Per-line vs document rounding, rounding point and permitted monetary precision | Independent VAT/discount totals must use the agreed rule, not copy the application display. |
| D02 | Discount order and interactions between manual, group, line and document discounts | Required for combined POS/invoice boundary expectations. |
| D03 | FX rate direction/date, conversion rounding, report recognition and treatment of foreign-currency loyalty | One controlled USD rate test does not certify every aggregate or loyalty policy. |
| D04 | Inventory acquisition-cost method and transfer-damage/shortage cost recognition | A zero movement cost field is not enough to prove wrong asset value or profit. |
| D05 | Credit expiry semantics, outstanding commitment calculation and behavior at exactly the ceiling | Required for invoice/POS and concurrent over-limit expectations. |
| D06 | Invoice-credit allocation order, partial allocation and refund date/method ledger | Original allocation scope remains unclosed; record-only refunds are a separate capability. |
| D07 | Whether compliance CSV/JSON means either format or both | Avoid classifying an ambiguous format requirement as a confirmed bug. |
| D08 | Real payment settlement vs recording an externally completed tender | Existing Card/Juice/Bank tests prove recording, not a provider integration. If real settlement is promised, a provider sandbox is required. |
| D09 | Performance targets and permitted workload | No invented response-time target or unbounded production load test. Agree workload, data volume and measurement before Stage G. |
| D10 | Browser/device support and responsible legal approver | Defines final acceptance evidence; screenshots and navigation do not establish legal approval. |

## Stage A exit interpretation

Scope reconciliation and planning can finish with named blockers. **Full execution readiness is conditional**, because the above resources/policies remain outstanding. No requirement is marked passed or removed because its prerequisite is unavailable. Stage B may be authorized next for smoke implementation and available QA-only checks; its restricted-user assertion cannot pass without an isolated role identity.
