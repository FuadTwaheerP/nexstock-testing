# Unconfirmed observations - not confirmed application bugs

Retest: **25-26 November 2026**. These entries are excluded from REMAINING-BUGS.md and from confirmed-open-ticket counts.

## P3-BACKUP-002 - Automated backups and retention remain unverified

**Observed:** The prior report treated this as a platform observation, outside the 28 confirmed ticket list. No scheduler/storage/restore evidence is available here.

**Why unconfirmed:** No backup infrastructure, retention policy or restoration environment is accessible in this QA repository. It is not confirmed missing or fixed by the deployed web UI.

**Verification needed:** Review authorized job/storage configuration and demonstrate a recovery in an isolated restore environment.

**Evidence:** No new backup execution evidence; prior platform observation carried forward.

## OBS-TRF-COST-001 - Transfer loss cost basis requires accounting verification

**Observed:** The controlled product has catalogue/setup unit cost 3. Its transfer_in, transit_damage and transit_shortage movement records expose unit_cost 0, while the loss quantities correctly total two and the final branch balances reconcile.

**Why unconfirmed:** A zero movement field alone does not establish incorrect inventory valuation or profit/loss recognition. Those before/after valuation controls and the intended transfer-loss cost policy were not independently established. The original receipt/dispute quantity checks passed.

**Verification needed:** Confirm the intended cost basis and reconcile a controlled transfer loss against inventory valuation and the relevant financial report before classifying a monetary defect.

**Evidence:** [Evidence 1](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-25/transfers-6/artifacts/transfers-nov25-retest.ui--a15a1-eipt-and-manager-resolution-phase3-transfers/attachments/transfer-stock-movement-ledger-70f09f4b051abfa28914f16df7c4491dacd95373.json)
