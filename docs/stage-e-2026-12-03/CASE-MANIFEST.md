# Stage E frozen case manifest

3 December 2026. The user authorized Stage E only. Nine functional checks and three support/discovery checks; no Stage F-H execution.

| Case | Same-record chain | Independent oracle / boundary |
| --- | --- | --- |
| E1 | Owned supplier → four-unit PO → approval/order → receipt 1+3 → bill/match → payments 40+60 → statement/PDF | Stock 0→1→4, bill 100, paid 40/100, due and supplier balance 60/0 |
| E2 | Own drawer → taxable discounted sale → split tender/receipt → cash movements → X/Z/close | Net 100 less 10%, VAT 13.50, total 103.50; Card 60, Cash applied 43.50, tender 50/change 6.50; stock -1; drawer 100+43.50+20-10=153.50, variance 0 |
| E3 | Font-capable owned item → custom quotation/PDF → sent/accepted → convert/PDF → collect 50+150 → statement | Text/family preserved, actual marker font, one conversion, stock 3→2 once; total 200, due 150/0, customer closing 150/0 |
| E3B | Paid owned invoice → freight 25 + labour 50 linked debit draft → software PDF/customer statement | Draft total 75, linked reference and unchanged customer balance verified; issued accounting BLOCKED without a controlled dispatch destination and approved settlement policy |
| E4 | Two-unit issued paid sale → one-unit return credit draft/issue → other-branch restock → allocate 50/refund 150 → settle target | Source stock 3→1; credit draft no restock, issue destination +1 once; credit 200→150→0, extra refund refused, statement zero |
| E5 | Own transfer → approve/dispatch → 1 good/1 damaged/1 short → dispute → owner-manager resolution | Source 5→2, destination 0→1; ledger out -3/in +3/damage -1/short -1; per-stage delivery PDFs; one sequential duplicate refused |
| E6 | Same product/PO → fresh lot receipt 3 → sale 1 → expired counterpart receipt 2 → disposal | Stock 3→2→4→2; fresh lot 2/expired lot 0; oversize/re-approval refused. Natural time ageing not simulated |
| E6B | Staff disposal request → separate manager approval/rejection | BLOCKED without additional activated identities; owner immediate disposal is not two-actor proof |
| E7 | Processing item → stock/sale → linked queue → technician/station → work ticket → in_progress/ready/delivered | One linked order, stock -1, assignments/instructions/history persist, required/completed 1, ticket print observation distinguished from physical output |

Native UI is used for document editors, font selection, PO approval/receipt, POS payment, drawer movements, transfer stages, disposal and queue assignment/ticket. Authenticated APIs perform controlled fixture setup, selected status/billing/payment operations and fresh reconciliation. This is browser/API integration evidence, not a claim that every user gesture in every module was automated natively.
