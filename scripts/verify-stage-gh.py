"""Offline release-stage evidence/denominator/recovery/package validation."""
from pathlib import Path
import json,re,hashlib,zipfile,sys
from pypdf import PdfReader
ROOT=Path(__file__).resolve().parents[1];stage=sys.argv[1].lower();assert stage in ['g','h']
slug=f'stage-{stage}-2026-12-04';docs=ROOT/'docs'/slug;archive=ROOT/'blob-report/archive'/slug
r=json.loads((docs/'report-data.json').read_text());i=json.loads((archive/'execution-index.json').read_text())
assert r['reviewComplete'] and not i['globalErrors']
assert len([c for c in i['cases'] if not c['support']])==r['review']['functionalDenominator']
assert all(c['classification'] not in ['REVIEW','NOT EXECUTED'] for c in i['cases'])
assert all(c['classification']=='PASS' for c in i['cases'] if c['support'])
s=json.loads((ROOT/f'test-results/stage-{stage}-current.json').read_text())
assert s['recovered'] and not s.get('restoreSettings') and not s.get('restoreTemplate')
assert len(s['owned'])==len(s['recoveryCheckpoint'])
assert not s.get('shift') or s['shift'].get('closed')
assert not (ROOT/'test-results/phase3-live-run.lock').exists()
ledger=json.loads((ROOT/'test-results/phase3-catalog-recovery.json').read_text())
assert all(p.get('archived') for p in ledger if p.get('module')=='stage-'+stage)
if stage=='h':
 req=json.loads((docs/'requirement-review.json').read_text())
 assert len(req['rows'])==177 and [c['requirements'] for c in req['counts']]==[51,65,61]
 assert all(x['fullRequirementAcceptance']=='NOT CERTIFIED' for x in req['rows'])
 for cycle in [1,2]:
  c=next(c for c in i['cases'] if c['title'].startswith(f'H-C{cycle} E2 '))
  rolls=[a for a in c['attachments'] if a['name'] in ['X-before-close','z-roll'] and a.get('path')]
  assert len(rolls)==2
  for a in rolls:assert abs(float(PdfReader(a['path']).pages[0].mediabox.width)-226.772)<3
  c=next(c for c in i['cases'] if c['title'].startswith(f'H-C{cycle} E3 '))
  native=next(a['json'] for a in c['attachments'] if a['name']=='native-quotation')
  value=native['request']['items'][0]['customFields'][0]['value']
  proofs=[a for a in c['attachments'] if a['name'].endswith('marker-font-oracle')]
  assert len(proofs)==2
  for a in proofs:assert re.sub(r'\s+',' ',value) in re.sub(r'\s+',' ',' '.join(p['text'] for p in a['json']['pages']))
headings=['Title','Environment','Priority','Step-by-step','Expected Result','Actual Result','Attachment','Comment']
parts=re.split(r'^## ',(docs/'APPLICATION-BUGS.md').read_text(encoding='utf8'),flags=re.M)[1:]
assert len(parts)==r['confirmedBugs']
for b in parts:
 assert re.findall(r'^### (.+)$',b,flags=re.M)==headings and b.rstrip().endswith('---')
 assert re.search(r'### Step-by-step\n\n1\. ',b)
for md in docs.glob('*.md'):
 for path in re.findall(r'\]\(([^)]+)\)',md.read_text(encoding='utf8')):
  if not path.startswith(('http','plugin:')):assert Path(path).exists(),(md,path)
suffix='Resilience' if stage=='g' else 'Release-Regression'
pdf=ROOT/'output'/slug/f'NexStock-Stage-{stage.upper()}-{suffix}-Summary-2026-12-04.pdf'
reader=PdfReader(pdf);text='\n'.join(p.extract_text() for p in reader.pages)
assert all(p.extract_text().strip() for p in reader.pages)
for t in r['review']['ticketResults']:assert t['id'] in text,t['id']
zipfile_path=pdf.with_name(pdf.name.replace('Summary','Evidence').replace('.pdf','.zip'))
secrets=json.loads((ROOT/f'test-results/stage-{stage}-sensitive.json').read_text())
with zipfile.ZipFile(zipfile_path) as z:
 assert z.testzip() is None
 for name,v in json.loads(z.read('manifest.json')).items():assert hashlib.sha256(z.read(name)).hexdigest()==v['sha256']
 for name in z.namelist():
  assert not re.search(r'(^|/)(\.env|storageState|auth\.json|console\.log|trace\.zip)',name,re.I),name
  if name.endswith(('.md','.json')):
   body=z.read(name);assert not any(secret.encode() in body for secret in secrets),name
   assert not re.search(rb'eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}',body),name
  if name.endswith('.md'):
   for path in re.findall(r'\]\(([^)]+)\)',z.read(name).decode('utf8')):
    assert not path.startswith('C:/'),path
    if not path.startswith('http'):assert path in z.namelist(),(name,path)
print(json.dumps({'stage':stage.upper(),'functional':r['review']['functionalDenominator'],'counts':r['counts'],'confirmedBugs':len(parts),'recovered':True,'pdfPages':len(reader.pages),'portableZipVerified':True}))
