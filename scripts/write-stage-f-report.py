"""Build the explicitly reviewed jobs, delivery and recovery production test record."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[1]
DOCS=ROOT/'docs/stage-f-2026-12-04'
ARCHIVE=ROOT/'blob-report/archive/stage-f-2026-12-04'
review=json.loads((ROOT/'data/stage-f-2026-12-04-review.json').read_text(encoding='utf8'))
index=json.loads((ARCHIVE/'execution-index.json').read_text(encoding='utf8'))
assert review['complete'] and not index['globalErrors']
assert all(c['classification'] not in ['REVIEW','NOT EXECUTED'] for c in index['cases'])
assert all(c['classification']=='PASS' for c in index['cases'] if c['support'])
cases=[c for c in index['cases'] if not c['support']]
counts={s:sum(c['classification']==s for c in cases) for s in ['PASS','PARTIAL','APPLICATION FAIL','BLOCKED']}
bugs=review['bugs']
def link(path,label=None):
 p=Path(path).resolve();return f'[{label or p.name}]({p.as_posix()})'
text=['# Stage F jobs, delivery and recovery — confirmed application bugs','','**Live testing: 4 December 2026 | Report finalized: 4 December 2026 | Production | Windows / Chromium**',f'\n{len(bugs)} confirmed application bug(s). Corrected automation and unverified prerequisites are documented separately.','']
for b in bugs:
 text+=['## '+b['id'],'']
 for heading,key in [('Title','title'),('Environment','environment'),('Priority','priority'),('Step-by-step','steps'),('Expected Result','expected'),('Actual Result','actual'),('Attachment','attachments'),('Comment','comment')]:
  value=b[key]
  if key=='steps':value='\n'.join(f'{n}. {x}' for n,x in enumerate(value,1))
  if key=='attachments':value='\n'.join('- '+link(x) for x in value)
  text+=['### '+heading,'',value,'']
 text+=['---','']
if not bugs:text+=['No confirmed current application failures were reproduced in the exercised Stage F paths. This is not whole-application sign-off.','']
(DOCS/'APPLICATION-BUGS.md').write_text('\n'.join(text)+'\n',encoding='utf8')
summary=['# Stage F jobs, delivery and recovery production test','','**Live testing: 4 December 2026 | Finalized: 4 December 2026 | Nexstock QA Company | Production Windows / Chromium**','',review['outcome'],'',f"**{len(cases)} functional checks: "+', '.join(f'{v} {k}' for k,v in counts.items())+f". {sum(c['support'] for c in index['cases'])} support/discovery checks PASS. {len(bugs)} confirmed application bug(s).**",'', '## Check breakdown','','| Check | Result | Evidence and scope |','| --- | --- | --- |']
for t in review['ticketResults']:summary.append(f"| {t['id']} | **{t['status']}** | {t['detail']} |")
for title,key in [('What was verified','verified'),('Not tested / remaining limits','limits'),('Recovery','recovery'),('Automation corrections and verification','corrections')]:
 summary+=['','## '+title,'']+['- '+x for x in review[key]]
summary+=['',f"All {review['offlineChecks']} local safety/assessment checks passed. Developer PHPUnit, migrations, static-analysis and frontend suite counts were not independently reproduced in this QA-only repository.",'','## Every-check result','','| Check | Result | Reviewed execution |','| --- | --- | --- |']
for c in cases:summary.append(f"| {c['title']} | **{c['classification']}** | {link(Path(c['stage'])/'execution-summary.json')} |")
summary+=['','The portable ZIP includes redacted JSON and screenshots with SHA-256 hashes. Raw credentials, authentication states, traces, console logs and private recovery ledgers are excluded. No Stage G/H or later stage, commit or push was performed.']
(DOCS/'SUMMARY.md').write_text('\n'.join(summary)+'\n',encoding='utf8')
for name,key,title in [('BLOCKED-CHECKS.md','limits','Remaining coverage limits'),('AUTOMATION-CORRECTIONS.md','corrections','Automation review and corrections')]:
 (DOCS/name).write_text('# '+title+'\n\n'+'\n\n'.join('- '+x for x in review[key])+'\n',encoding='utf8')
(DOCS/'report-data.json').write_text(json.dumps({'reviewComplete':True,'counts':counts,'supportChecks':sum(c['support'] for c in index['cases']),'confirmedBugs':len(bugs),'review':review},indent=2)+'\n')
provisional=DOCS/'PHASE3-BUGS.md'
if provisional.exists():provisional.unlink()
print(json.dumps({'functional':len(cases),'counts':counts,'bugs':len(bugs)}))
