"""Validate the reviewed MD/PDF/evidence handoff without contacting production."""
import hashlib
import json
import re
import zipfile
import posixpath
from pathlib import Path
from pypdf import PdfReader

ROOT=Path(__file__).resolve().parents[1]
docs=ROOT/'docs/retest-2026-11-28'
evidence=ROOT/'blob-report/archive/retest-2026-11-28'
report=json.loads((docs/'report-data.json').read_text(encoding='utf-8'))
assert report['reviewComplete'] and report['originalTickets']==3
assert (docs/'PHASE3-BUGS.md').read_bytes()==(docs/'REMAINING-BUGS.md').read_bytes()
assert sum(report['counts'].values())==3
assert len({r['id'] for r in report['rows']})==3
bugs=(docs/'REMAINING-BUGS.md').read_text(encoding='utf-8')
blocks=re.split(r'^## ',bugs,flags=re.M)[1:]
fields=['Title','Environment','Priority','Step-by-step','Expected Result','Actual Result','Attachment','Comment']
assert len(blocks)==report['openTickets']
for block in blocks:
    assert re.findall(r'^### (.+)$',block,re.M)==fields
    assert re.search(r'^1\. ',block,re.M)
    assert block.endswith('---\n\n')
for path in [docs/'REMAINING-BUGS.md',docs/'RETEST-STATUS.md',docs/'SUMMARY.md',docs/'OBSERVATIONS.md']:
    text=path.read_text(encoding='utf-8')
    assert 'PENDING' not in text
    assert not re.search(r'eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}',text)
    for target in re.findall(r'\]\((C:/[^)]+)\)',text):assert Path(target).is_file(),target
index=json.loads((evidence/'execution-index.json').read_text(encoding='utf-8'))
assert len(index['modules'])==4
assert all(m['collected']==m['executed'] and not m['globalErrors'] for m in index['modules'])
assert not [c for c in index['cases'] if c['classification'] in ('AUTOMATION REVIEW','NOT EXECUTED')]
audit=next(c for c in index['cases'] if c['title']=='NOV28 support final live fixture and recovery audit')
assert audit['classification']=='SUPPORT PASS'
manifest=json.loads((evidence/'pdf-visual-review/manifest.json').read_text(encoding='utf-8'))
assert all(v['visuallyReviewed'] for v in manifest.values())
summary=ROOT/'output/retest-2026-11-28/NexStock-Production-Fix-Retest-Summary-2026-11-28.pdf'
visual=json.loads((evidence/'summary-visual-review.json').read_text())
assert visual['allPagesVisuallyReviewed'] and visual['sha256']==hashlib.sha256(summary.read_bytes()).hexdigest()
pdf=PdfReader(summary);assert len(pdf.pages)==visual['pages']
text='\n'.join(p.extract_text() or '' for p in pdf.pages)
assert '28' in text and 'Not certified' in text
for row in report['rows']:assert row['id'] in text,row['id']
archive=ROOT/'output/retest-2026-11-28/NexStock-Production-Fix-Retest-2026-11-28.zip'
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    assert hashlib.sha256(z.read('SUMMARY.pdf')).digest()==hashlib.sha256(summary.read_bytes()).digest()
    assert not any(re.search(r'(?:^|/)(?:\.env|.*auth\.json|public-app\.js|error-context\.md)$',n) for n in z.namelist())
    for name in z.namelist():
        if name.endswith('.md'):
            body=z.read(name).decode('utf-8');assert not re.search(r'\]\(C:/',body)
            for link in re.findall(r'\]\(([^)]+)\)',body):
                if not link.startswith(('http:','https:','#')):assert posixpath.normpath(posixpath.join(posixpath.dirname(name),link)) in z.namelist(),(name,link)
result={'verified':True,'originalTickets':3,'confirmedOpenTickets':report['openTickets'],'executionCases':len(index['cases']),'summaryPages':len(pdf.pages),'reviewedNativePDFs':len(manifest),'zipBytes':archive.stat().st_size}
(evidence/'delivery-verification.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
print(json.dumps(result))
