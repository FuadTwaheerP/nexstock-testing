from pathlib import Path
import json,re

root=Path(__file__).resolve().parents[1]
for name in ['README.md','docs/PROJECT-HANDOVER.md']:
    p=root/name
    d='docs/' if name=='README.md' else ''
    o='output/' if name=='README.md' else '../output/'
    block=f'''<!-- GH-CAMPAIGN-STATUS -->
## Stage G and H completed execution - 4 December 2026

Stage G ran first: **10 functional checks: 6 PASS, 2 PARTIAL, 2 BLOCKED, 0 APPLICATION FAIL; three support/discovery PASS.** Offline queue/reconnect, lost acknowledgement recovery, duplicate replay, last-unit concurrency, quotation conversion, credit issue and invalid-total rejection were exercised. Cold offline bootstrap, workload/SLA and disruptive recovery remain uncertified. [Summary]({d}stage-g-2026-12-04/SUMMARY.md), [application bug disposition]({d}stage-g-2026-12-04/APPLICATION-BUGS.md), [three-page PDF]({o}stage-g-2026-12-04/NexStock-Stage-G-Resilience-Summary-2026-12-04.pdf), [verified portable evidence]({o}stage-g-2026-12-04/NexStock-Stage-G-Resilience-Evidence-2026-12-04.zip).

Stage H followed: **31 functional checks: 8 PASS, 15 PARTIAL, 8 BLOCKED, 0 APPLICATION FAIL; three support/discovery PASS.** Seven available core business chains ran twice on fresh owned records. Targeted credit ceiling, Cash refund/drawer/X-Z, report exports, custom text/fonts, note print colours and session controls were checked. Chromium, Firefox and Windows WebKit received bounded read-only smoke; this does not certify native Safari or full alternate-browser journeys. [Summary]({d}stage-h-2026-12-04/SUMMARY.md), [application bug disposition]({d}stage-h-2026-12-04/APPLICATION-BUGS.md), [four-page PDF]({o}stage-h-2026-12-04/NexStock-Stage-H-Release-Regression-Summary-2026-12-04.pdf), [verified portable evidence]({o}stage-h-2026-12-04/NexStock-Stage-H-Release-Regression-Evidence-2026-12-04.zip).

**No confirmed application bugs in either exercised stage; full release acceptance remains INCOMPLETE.** Corrected automation failures were rerun and are documented separately. The [177-entry Phase 1/2/3 reconciliation]({d}stage-h-2026-12-04/REQUIREMENT-RECONCILIATION.md) retains 68 entries not functionally retested within H, 79 with related scoped evidence, 24 with blocked/partial extensions and six with physical/software-only limits. These are coverage dispositions, not whole-feature passes or a stability percentage. Restricted identities, a second QA company, external delivery/job/restore resources, approved complex policies and authoritative backend/deployment provenance remain unavailable. Physical checks were skipped as requested. Unchanged frontend assets do not establish an unchanged backend release.

Recovery independently verified: G 10 journal checkpoints/eight archived zero-stock products; H 64 checkpoints/26 archived zero-stock products, five customers and three suppliers inactive with zero balances, four owned shifts closed. Settings/template/canonical stock restored, own sessions ended and live lock released. Synthetic financial, stock and audit history remains intentionally. PDFs were rendered and visually reviewed; portable ZIP hashes, links and sensitive-data exclusions passed. Progress records: `data/stage-g-2026-12-04-progress.json`, `data/stage-h-2026-12-04-progress.json`. Private recovery ledgers stay excluded from delivery. Earlier uncommitted work was preserved. **Stopped after H; no later testing, deployment, commit or push performed.** Older entries below are historical.
<!-- /GH-CAMPAIGN-STATUS -->'''
    text=p.read_text(encoding='utf-8')
    text,n=re.subn(r'<!-- GH-CAMPAIGN-STATUS -->.*?<!-- /GH-CAMPAIGN-STATUS -->',lambda _:block,text,count=1,flags=re.S)
    assert n==1
    p.write_text(text,encoding='utf-8')

for stage,counts in [('g',dict(functional=10,PASS=6,PARTIAL=2,BLOCKED=2)),('h',dict(functional=31,PASS=8,PARTIAL=15,BLOCKED=8))]:
    p=root/f'data/stage-{stage}-2026-12-04-progress.json'
    data=json.loads(p.read_text())
    data.update(status='Verified complete execution; acceptance incomplete due to partial/blocked scope',counts={**counts,'APPLICATION FAIL':0,'supportPASS':3},confirmedApplicationBugs=0,recoveredVerified=True,deliveryVerified=True,liveSessionsEnded=True,liveLockReleased=True)
    if stage=='h':
        data.update(completedCoreCycles=2,serialRuns=4,originalFunctional=29,addedRecentFixControls=2,requirementEntries=177,requirementsNotFunctionallyRetestedInH=68,backendReleaseProvenance='Unavailable; frontend continuity only',recoveryCheckpoints=64,archivedProducts=26)
    else:
        data.update(serialRuns=2,recoveryCheckpoints=10,archivedProducts=8)
    p.write_text(json.dumps(data,indent=2)+'\n',encoding='utf-8')
print('Updated final README, project handover and G/H progress records.')
