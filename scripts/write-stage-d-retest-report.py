"""Publish only explicitly reviewed Stage D fix-retest evidence."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[1]
DOCS=ROOT/'docs/stage-d-retest-2026-12-01'
ARCHIVE=ROOT/'blob-report/archive/stage-d-retest-2026-12-01'
review=json.loads((ROOT/'data/stage-d-retest-2026-12-01-review.json').read_text(encoding='utf-8'))
index=json.loads((ARCHIVE/'execution-index.json').read_text(encoding='utf-8'))
assert review['complete']
assert not index['globalErrors']
assert all(c['classification'] not in ['REVIEW','NOT EXECUTED'] for c in index['cases'])
assert all(c['classification']=='PASS' for c in index['cases'] if c['support'])
findings=json.loads((ARCHIVE/'findings.json').read_text(encoding='utf-8'))
known=set(review['confirmedIds'])|set(review['reclassifiedIds'])|set(review['supersededIds'])
assert all(f['id'] in known for f in findings)
bugs=review['bugs'];assert {b['id'] for b in bugs}==set(review['confirmedIds'])
functional=[c for c in index['cases'] if not c['support']]
counts={s:sum(c['classification']==s for c in functional) for s in ['PASS','PARTIAL','APPLICATION FAIL','BLOCKED']}
def link(path,label='Evidence'):
    return f'[{label}]({Path(path).resolve().as_posix()})'
bugtext=['# Stage D production fix retest — confirmed application bugs','','Live evidence: 1 December 2026. Report finalized: 2 December 2026. Current confirmed failures from that retest only. Corrected automation and untested prerequisites are documented separately.',f'**{len(bugs)} confirmed application ticket(s).**','']
for b in bugs:
    bugtext += ['## '+b['id'],'']
    for heading,key in [('Title','title'),('Environment','environment'),('Priority','priority'),('Step-by-step','steps'),('Expected Result','expected'),('Actual Result','actual'),('Attachment','attachments'),('Comment','comment')]:
        value=b[key]
        if key=='steps':value='\n'.join(f'{n}. {v}' for n,v in enumerate(value,1))
        if key=='attachments':value='\n'.join('- '+link(v,Path(v).name) for v in value)
        bugtext += ['### '+heading,'',value,'']
    bugtext += ['---','']
(DOCS/'APPLICATION-BUGS.md').write_text('\n'.join(bugtext)+'\n',encoding='utf-8')
summary=['# Stage D production fix retest','','**Live evidence: 1 December 2026. Report finalized: 2 December 2026. Production Nexstock QA Company, Windows/Chromium. Amended Stage D fixes only.**',f"\n{len(functional)} functional checks: "+', '.join(f'{n} {s}' for s,n in counts.items())+f". {sum(c['support'] for c in index['cases'])} support/discovery checks counted separately. {len(bugs)} confirmed application bugs.",'','**Acceptance: FAILED / INCOMPLETE.** This is a scoped fix retest; it does not certify the whole application or later Stages E–H.','','## Eleven-ticket breakdown','','| Original ticket | Retest result | Verified / remaining scope |','| --- | --- | --- |']
for t in review['ticketResults']:summary.append(f"| {t['id']} | **{t['status']}** | {t['detail']} |")
summary += ['','Six original failure paths cleared within the exercised scope; five original tickets remain affected by four grouped bugs. A scoped PASS does not certify the entire feature or its unavailable boundaries.','','## Verified results','']+['- '+v for v in review['verified']]
summary += ['','## Remaining limits','']+['- '+v for v in review['limits']]
summary += ['','## Every-check result','','| Check | Result | Reviewed execution |','| --- | --- | --- |']
for c in functional:summary.append(f"| {c['title']} | **{c['classification']}** | {link(Path(c['stage'])/'execution-summary.json')} |")
summary += ['','## Recovery','']+['- '+v for v in review['recovery']]
summary += ['','## Automation and validation','']+['- '+v for v in review['corrections']]
summary += [f"- {review['offlineChecks']} local checks passed; authorization and configuration guards rejected unsafe runner invocations offline.",'','The portable evidence ZIP contains reviewed results and redacted JSON/PNG/PDF artifacts. Raw auth states, console logs, traces, environment files and private recovery ledgers are excluded.']
(DOCS/'SUMMARY.md').write_text('\n'.join(summary)+'\n',encoding='utf-8')
(DOCS/'BLOCKED-CHECKS.md').write_text('# Stage D fix retest — unverified limits\n\n'+'\n\n'.join('- '+v for v in review['limits'])+'\n',encoding='utf-8')
(DOCS/'AUTOMATION-CORRECTIONS.md').write_text('# Stage D fix retest — corrected automation and environment issues\n\n'+'\n\n'.join('- '+v for v in review['corrections'])+'\n\nThese are not developer application tickets.\n',encoding='utf-8')
(DOCS/'report-data.json').write_text(json.dumps({'reviewComplete':True,'counts':counts,'supportChecks':sum(c['support'] for c in index['cases']),'confirmedBugs':len(bugs),'review':review},indent=2)+'\n',encoding='utf-8')
provisional=DOCS/'PHASE3-BUGS.md'
if provisional.exists():provisional.unlink()
print(json.dumps({'functionalChecks':len(functional),'counts':counts,'bugs':len(bugs)}))
