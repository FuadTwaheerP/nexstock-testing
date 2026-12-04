# Stage H runbook

After Stage G finishes and recovery passes, collect with `node scripts/run-stage-h.mjs --list`. Run cycle 1: `node scripts/run-stage-h.mjs --authorized-stage-h --grep "H-C1|DISCOVERY|H01"`. After teardown/reconciliation, run cycle 2 and release controls: `node scripts/run-stage-h.mjs --authorized-stage-h --grep "H-C2|H[0-9]"`. No shared-state overlap; one worker, no mutation retry. Review automation errors and rerun an affected full journey; a failed critical journey invalidates any claim of two consecutive complete passes. Preserve both cycles, source manifests, outputs and independent oracles. Physical/provider/role/tenant/job/restore/policy/release gaps remain explicit. Do not deploy, commit, push or proceed beyond H. Recovery restores settings/template/stock, closes owned shifts, archives owned products and inactivates zero-balance owned contacts. Retain financial audit histories and private ledgers.

Read-only browser smoke addendum: matching Firefox/WebKit engines are installed under ignored `test-results/stage-h-browsers`. After cycle 2 teardown, cold-run `--grep "H02|H03|H08|H11|H90"` with the normal global Chromium browser path. H08 launches the matching alternate engines by explicit private paths and ends its isolated sessions; H90 runs last. The complete launch browser/device matrix remains unapproved, so full cross-browser acceptance stays partial. No original case is removed.

The final cold run also repeats H03 with the actual credit API totalAmount field. Initial valid-200 acceptance from a stray total field is a rejected automation candidate and must not become a developer bug.

H02 also reruns in the final cold run using the deployed /recurring-invoices/new route, with per-route progress recorded. /recurring-invoices is not a declared list route and is not a software defect.

Final cold run also repeats the complete H11 path with the required credit status=draft. An omitted status validation rejection is a corrected automation setup error.

A final additional cold run of H04/H08/H11/H90 verifies the corrected writeScope import. H04 has no export evidence until that rerun; H11 repeats from a new paid source and own drawer. Retain the earlier runs as automation history and publish only reviewed current outcomes.

H08 also repeats after replacing a corrupted literal ellipsis with the unique observed ASCII placeholder prefix. All engine smoke must complete before declaring browser evidence.
