# Stage A - future execution and recovery plan

29 November 2026. **Blueprint only. No Stage B-H test was executed or authorized.**

## Future sequence and evidence

| Stage | Scope | Evidence required |
| --- | --- | --- |
| B | Implement populated release smoke, then login/company, critical pages/search, controlled sale, invoice/PDF, stock/balance, restricted-role denial and logout | Explicit case IDs, actual browser/API responses, owned data IDs, screenshots/PDFs and fresh before/after oracles |
| C | Company isolation, built-in/custom role and branch restrictions, deactivation, reset/change/PIN/TOTP/recovery/session protection | Dedicated identities/companies; permitted positive controls and server rejection controls; no mocks counted as effective permissions |
| D | Historical unclosed scope and financial/stock boundary tests | Agreed policy oracle; amounts, ledger references, stock/balance deltas, rejected-operation atomicity |
| E1 | Supplier → PO/approval → partial/final receipt → bill/match → partial/final payment → statement | Supplier ledger, received/open quantities, stock, bill and payment totals reconcile |
| E2 | Open shift → sale/discount/VAT → split tender → receipt → cash in/out → closure/X/Z where delivered | One transaction, expected cash, stock, tax, tenders and closure variance |
| E3 | Customised quotation/fonts → PDF → acceptance → conversion → invoice → partial/final collection → customer statement | Stable text/fonts, one conversion, correct statuses/stock and final customer balance; include dedicated debit-accounting extension |
| E4 | Sale → partial return → credit → eligible restock → refund/allocation | Correct location/quantity, credit balance, financial effects and duplicate prevention |
| E5 | Transfer → approval/dispatch → discrepancy receipt → dispute → manager resolution | Both branch balances, loss quantities, agreed monetary recognition and stage PDFs |
| E6 | Perishable receipt/lot → picking/sale → expiry → staff request → separate manager approval/rejection | Lot/physical stock and authorized write-off agree; reject repeat approval/over-consumption |
| E7 | Processing product → sale → queue → assignment → progression/completion → work order | Linked ticket, selected technician/station, custom instructions and history |
| F | Actual scheduled jobs/delivery/webhooks and isolated backup restore | Trigger/job history, received messages/files, signatures, retry and recovery evidence |
| G | Offline/reload/reconnect/replay, bounded duplicate/race controls, interrupted operations and agreed performance | One committed business transaction, no unexplained partial effects; report the tested overlap/workload without claiming stress proof |
| H | Final release regression and two consecutive critical-journey runs, followed by deployment smoke | Same agreed release revision and supported browsers; reviewed defects/blockers/exceptions and independent reconciliation |

The old module full-flow scripts do not automatically constitute E1-E7. Later implementation must carry **the same owned records** across modules and independently reconcile their combined effects. Broader requirement-register checks that do not fit a journey remain dedicated D/H cases.

## Smoke acceptance blueprint for Stage B

1. Verify allowed origin and dedicated QA company; authenticate and reload a protected route.
2. Open agreed critical pages and fail on unavailable data, uncaught failures or broken navigation.
3. Find owned product/customer controls, including a later-page/lowercase search case.
4. Perform one small controlled record-only cash sale; capture invoice/payment/receipt and stock movement identity.
5. Create an owned draft, verify it does not issue prematurely, then issue under the approved fixture rules.
6. Download its native PDF; verify identity, totals and relevant saved custom text/font.
7. Reconcile fresh product/customer/document reads with independent expected deltas.
8. Use a real restricted identity for a forbidden action. Mark BLOCKED without that prerequisite, never mock the authorization result.
9. Logout and verify protected UI/API access is denied from the ended/anonymous session.

Default `npm test`, Firefox/WebKit/mobile smoke and API selections currently collect no tests. Stage B must populate the agreed smoke/API coverage and update the command/CI route as appropriate; Stage A does not install placeholder tests or disable fail-on-empty behavior.

## Fixture ownership and recovery

- Reuse only the explicitly approved QA company. Capture fresh baselines when the later stage starts; the 28 November audit is historical, not proof of today's state.
- Generate unique run-tagged QA names/SKUs/references compatible with each suite's existing guards. Journal every created object and its company/branch before mutation.
- Use independent runs with zero-stock/new products and controlled contacts, not real customer documents. Existing reproduction fonts/documents may be used read-only where explicitly identified.
- Keep live modules serial. The Phase 3 lock protects its shared ledgers; do not overlap other Phase 1/2/3 runners sharing the account, state or configuration.
- Journal captured configuration before editing and restore exactly what was changed. Restore only the run's owned stock/assignments/schedules/roles/holds; verify fresh balances, terminal shipments and resolved disputes.
- Financial and stock histories are compensated/cancelled through supported operations and retained as audit history. Do not erase posted history or alter unrelated invoices, users, suppliers or stock.
- Do not blindly retry a mutation after a connection reset. Re-read by owned reference and reconcile the outcome before any retry/new fixture.
- No uncontrolled dispatch, real provider charge, production restore or unbounded load. Separate account/receiver/platform prerequisites apply even when a later stage is authorized.
- Keep `.env`, credentials, auth state, signing secrets and private recovery baselines out of deliverables. Review evidence packages for secrets and portable attachments.

## Independent financial examples already established in the project

| Oracle | Expected result / boundary |
| --- | --- |
| Exclusive VAT: 2 × 100 at specified 15% | Net 200, tax 30, total 230 |
| Inclusive VAT: 2 × 115 at specified 15% | Gross 230, embedded tax 30, net 200 |
| Cash sale 200, tender 250 | Applied payment 200, change 50 |
| Sale 200, card 150 plus cash tender 100 | Card applied 150, cash applied 50, change 50 |
| Invoice 200 less partial payment 50 | Outstanding 150 |
| Stock 10, sale 2, replay identical client reference | Stock 8; one invoice/payment/withdrawal |
| Stock 0, receive/adjust +10 at cost 40, withdraw 3 | Quantity 7; value 280 under that controlled cost policy |
| Tax-exempt 100 with a 10% group discount | Total 90; no tax introduced |
| Test foreign invoice 100 at base multiplier 2.5 | Base total 250; synthetic arithmetic oracle, not a market rate |
| Standalone credit draft vs issue | Draft stock unchanged; issuing a return reason restocks once; billing correction does not restock, per verified contract |

Do not extend these examples to mixed-tax rounding, stacked discounts, all FX sums, aging, credit limits or acquisition-cost policy without the corresponding decision in the prerequisites log. Legal/tax compliance is not established by these arithmetic tests.

## Release gates - proposals for the later acceptance campaign

- Critical smoke, business journeys and required security controls: **100% pass**, with no unresolved critical/high application defect in scope and no unexplained stock/money differences.
- Overall agreed acceptance cases: **at least 95% pass**; a failed critical control blocks release regardless of the aggregate.
- Freeze the case denominator before final execution. Include FAIL, BLOCKED and NOT RUN in the required-case denominator; do not remove blocked cases to raise the pass rate. Report approved physical skips separately and keep their acceptance exception visible.
- At least two consecutive critical-journey passes, with the final release candidate/build identified. Later changes require appropriate affected-area regression.
- The 95% target is an acceptance threshold, **not a measured probability of stability or an issue-free-launch guarantee**. The prior rough 80%/75% figures are not evidence-based acceptance calculations.
