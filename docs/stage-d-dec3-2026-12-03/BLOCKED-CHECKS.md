# Remaining coverage limits

- This is a four-ticket production fix retest, not a fresh rerun of all Stage D or Phase 1/2/3 requirements. Stages E-H were not executed. Existing complex accounting-policy limits remain unresolved.

- Physical printer/cash drawer/scanner output was skipped as requested. 80 mm PDF width and Chromium software print output are verified; physical output is not.

- No activated restricted-user identity or second disposable company was available. Cross-tenant VAT isolation, restricted-role gates and priority selection among drawers belonging to different users were not verified.

- The API normalizes standard tax class with taxable=false to taxable=true. That independent contradictory combination could not be established and is PARTIAL; supported exempt and zero-rated non-taxable cases were exercised.

- This sample verifies credit-note cash payouts. Mixed POS till refunds plus credit-note payouts in one shift, concurrent payouts, insufficient-drawer races and every historical cash method were not rerun.

- No controlled email/SMS/webhook receiver or payment provider was used. External delivery and real payment transactions remain unverified. Other browsers/mobile, load and disaster recovery are outside this retest.

- Canvas Credit/Debit checks test the reported print accent path under the saved canvas setting; they do not certify arbitrary custom canvas elements or all other platform PDF families.
