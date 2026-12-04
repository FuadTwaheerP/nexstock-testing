"""Check reviewed results, recovery, report structure and portable hashes offline."""
from pathlib import Path
import json,re,hashlib,zipfile
from pypdf import PdfReader
ROOT=Path(__file__).resolve().parents[1]
DOCS=ROOT/'docs/stage-d-dec3-2026-12-03'
r=json.loads((DOCS/'report-data.json').read_text())
i=json.loads((ROOT/'blob-report/archive/stage-d-dec3-2026-12-03/execution-index.json').read_text())
assert r['reviewComplete'] and len(r['review']['ticketResults'])==4
assert len([c for c in i['cases'] if not c['support']])==18
assert all(c['classification'] not in ['REVIEW','NOT EXECUTED'] for c in i['cases'])
s=json.loads((ROOT/'test-results/stage-d-dec3-current.json').read_text())
assert s['recovered'] and not s.get('restoreSettings') and not s.get('restoreTemplate')
assert not s.get('shift') or s['shift'].get('closed')
headings=['Title','Environment','Priority','Step-by-step','Expected Result','Actual Result','Attachment','Comment']
bugs=(DOCS/'APPLICATION-BUGS.md').read_text(encoding='utf8')
parts=re.split(r'^## ',bugs,flags=re.M)[1:]
assert len(parts)==r['confirmedBugs']
for b in parts:
 assert re.findall(r'^### (.+)$',b,flags=re.M)==headings
 assert b.rstrip().endswith('---')
 assert re.search(r'### Step-by-step\n\n1\. ',b)
for md in DOCS.glob('*.md'):
 for target in re.findall(r'\]\(([^)]+)\)',md.read_text(encoding='utf8')):
  if not target.startswith(('http','plugin:')):assert Path(target).exists(),(md,target)
pdf=ROOT/'output/stage-d-dec3-2026-12-03/NexStock-Stage-D-Fix-Retest-Summary-2026-12-03.pdf'
reader=PdfReader(pdf);text='\n'.join(p.extract_text() for p in reader.pages)
for t in r['review']['ticketResults']:assert t['id'] in text
assert all(p.extract_text().strip() for p in reader.pages)
archive=pdf.with_name('NexStock-Stage-D-Fix-Retest-Evidence-2026-12-03.zip')
with zipfile.ZipFile(archive) as z:
 assert z.testzip() is None
 for name,v in json.loads(z.read('manifest.json')).items():assert hashlib.sha256(z.read(name)).hexdigest()==v['sha256']
 for name in z.namelist():
  assert not re.search(r'(^|/)(\.env|storageState|auth\.json|console\.log|trace\.zip)',name,re.I),name
  if name.endswith('.md'):
   for path in re.findall(r'\]\(([^)]+)\)',z.read(name).decode('utf8')):
    assert not path.startswith('C:/'),path
    if not path.startswith('http'):assert path in z.namelist(),(name,path)
print(json.dumps({'reviewedCases':len(i['cases']),'functional':18,'pdfPages':len(reader.pages),'confirmedBugs':len(parts),'recovered':True,'zipVerified':True}))
