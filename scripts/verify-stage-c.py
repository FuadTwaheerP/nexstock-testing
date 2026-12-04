"""Offline consistency, evidence, link and artifact verification for Stage C."""
import json,re,hashlib,posixpath,zipfile
from pathlib import Path
from pypdf import PdfReader
ROOT=Path(__file__).resolve().parents[1];docs=ROOT/'docs/stage-c-2026-11-29';ev=ROOT/'blob-report/archive/stage-c-2026-11-29'
r=json.loads((docs/'report-data.json').read_text());i=json.loads((ev/'execution-index.json').read_text())
assert r['reviewComplete'] and r['functionalCases']==15 and r['supportChecks']==2
assert r['counts']=={'PASS':4,'PARTIAL':3,'APPLICATION FAIL':0,'BLOCKED':8}
assert r['confirmedBugs']==0 and i['collected']==i['executed']==17
assert not i['globalErrors'] and not any(c['classification'] in ['REVIEW','NOT EXECUTED'] for c in i['cases'])
assert [c['title'].split()[0] for c in i['cases'] if c['classification']=='BLOCKED']==['C'+str(n).zfill(2) for n in range(8,16)]
assert all(c['classification']=='PASS' for c in i['cases'] if c['support'])
assert not (ROOT/'test-results/phase3-live-run.lock').exists()
for name in ['authorization-preflight.json','configuration-scope-control.json']:assert json.loads((ev/name).read_text())['pass'] if name=='authorization-preflight.json' else json.loads((ev/name).read_text())['authStateUnchanged']
summary=ROOT/'output/stage-c-2026-11-29/NexStock-Stage-C-Security-Summary-2026-11-29.pdf'
review=json.loads((ev/'pdf-review/summary-review.json').read_text());assert review['allPagesVisuallyReviewed'] and hashlib.sha256(summary.read_bytes()).hexdigest()==review['sha256']
pdf=PdfReader(summary);assert len(pdf.pages)==review['pages']
pdftext='\n'.join(p.extract_text() for p in pdf.pages)
for n in range(1,16):assert 'C'+str(n).zfill(2) in pdftext
assert 'BLOCKED' in pdftext and 'Stages D-H were not executed' in pdftext
for p in docs.glob('*.md'):
    text=p.read_text();assert not re.search(r'eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}',text)
    for target in re.findall(r'\]\(([^)]+)\)',text):
        if target.startswith(('https:','http:','#')):continue
        assert (p.parent/target).resolve().is_file(),(p,target)
bugs=(docs/'APPLICATION-BUGS.md').read_text();blocks=re.split(r'^## ',bugs,flags=re.M)[1:];assert len(blocks)==r['confirmedBugs']
for b in blocks:
    assert re.findall(r'^### (.+)$',b,re.M)==['Title','Environment','Priority','Step-by-step','Expected Result','Actual Result','Attachment','Comment']
    assert re.search(r'^1\. ',b,re.M) and b.endswith('---\n\n')
archive=ROOT/'output/stage-c-2026-11-29/NexStock-Stage-C-Security-Evidence-2026-11-29.zip'
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    assert z.read('SUMMARY.pdf')==summary.read_bytes()
    for name,entry in json.loads(z.read('manifest.json')).items():assert hashlib.sha256(z.read(name)).hexdigest()==entry['sha256']
    assert not any(re.search(r'(?:^|/)(?:\.env|.*auth\.json|results\.json|console\.log|error-context\.md)$',n) for n in z.namelist())
    for name in z.namelist():
        if name.endswith('.md'):
            text=z.read(name).decode();assert not re.search(r'\]\(C:/',text)
            for target in re.findall(r'\]\(([^)]+)\)',text):
                if not target.startswith(('https:','http:','#')):assert posixpath.normpath(posixpath.join(posixpath.dirname(name),target)) in z.namelist(),(name,target)
secrets=json.loads((ROOT/'test-results/stage-c-sensitive.json').read_text())
with zipfile.ZipFile(archive) as z:
    for name in z.namelist():
        if name.endswith(('.md','.json')):assert not any(secret.encode() in z.read(name) for secret in secrets),name
result={'verified':True,'stage':'C only','securityPassed':4,'securityPartial':3,'securityBlocked':8,'applicationFailures':0,'supportPassed':2,'summaryPagesReviewed':len(pdf.pages),'zipBytes':archive.stat().st_size}
(ev/'delivery-verification.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result))
