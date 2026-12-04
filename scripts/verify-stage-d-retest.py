"""Offline consistency and delivery checks; never calls the application."""
from pathlib import Path
import json,re,zipfile,hashlib
from pypdf import PdfReader
ROOT=Path(__file__).resolve().parents[1]
docs=ROOT/'docs/stage-d-retest-2026-12-01'
report=json.loads((docs/'report-data.json').read_text(encoding='utf-8'))
assert report['reviewComplete']
index=json.loads((ROOT/'blob-report/archive/stage-d-retest-2026-12-01/execution-index.json').read_text())
functional=[c for c in index['cases'] if not c['support']]
assert len(functional)==sum(report['counts'].values())==35
assert sum(c['support'] for c in index['cases'])==3
assert all(c['classification'] not in ['REVIEW','NOT EXECUTED'] for c in index['cases'])
assert sum(t['status'].startswith('PASS') for t in report['review']['ticketResults'])==6
expected=['Title','Environment','Priority','Step-by-step','Expected Result','Actual Result','Attachment','Comment']
bugs=(docs/'APPLICATION-BUGS.md').read_text(encoding='utf-8')
parts=re.split(r'^## ',bugs,flags=re.M)[1:]
assert len(parts)==report['confirmedBugs']
for part in parts:
    assert re.findall(r'^### (.+)$',part,re.M)==expected
    assert part.rstrip().endswith('\n\n---')
    steps=part.split('### Step-by-step\n\n')[1].split('\n\n### Expected Result')[0]
    assert re.findall(r'^(\d+)\. ',steps,re.M)==[str(i) for i in range(1,len(steps.splitlines())+1)]
    assert len(part.split('### Attachment\n\n')[1].split('\n\n### Comment')[0])>10
assert len(report['review']['ticketResults'])==11
for path in docs.glob('*.md'):
    text=path.read_text(encoding='utf-8')
    assert not re.search(r'eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}',text)
    for target in re.findall(r'\]\((C:/[^)]+)\)',text):assert Path(target).is_file(),target
state=json.loads((ROOT/'test-results/stage-d-retest-current.json').read_text())
assert state['recovered'] and not state.get('restoreTemplate') and not state.get('restoreSettings')
assert not state.get('shift') or state['shift']['closed']
catalog=json.loads((ROOT/'test-results/phase3-catalog-recovery.json').read_text())
assert all(p['archived'] for p in catalog if p.get('module')=='stage-d-retest')
out=ROOT/'output/stage-d-retest-2026-12-01'
pdf=out/'NexStock-Stage-D-Fix-Retest-Summary-2026-12-01.pdf'
reader=PdfReader(pdf);assert len(reader.pages)>0
text='\n'.join(p.extract_text() for p in reader.pages)
assert 'Production Fix Retest' in text and '1 December 2026' in text
assert all(str(t['id']) in text for t in report['review']['ticketResults'])
package=out/'NexStock-Stage-D-Fix-Retest-Evidence-2026-12-01.zip'
with zipfile.ZipFile(package) as z:
    assert z.testzip() is None
    for name,value in json.loads(z.read('manifest.json')).items():assert hashlib.sha256(z.read(name)).hexdigest()==value['sha256']
    assert not any(re.search(r'auth\.json|console\.log|trace\.zip|\.env$|current\.json',n) for n in z.namelist())
    for name in z.namelist():
        if name.endswith(('.json','.md')):assert not re.search(rb'eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}',z.read(name))
print(json.dumps({'verified':True,'bugs':len(parts),'pdfPages':len(reader.pages),'archiveBytes':package.stat().st_size}))
