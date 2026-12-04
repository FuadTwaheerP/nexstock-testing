"""Package reviewed Stage H reports with portable, redacted evidence only."""
import hashlib,json,re,zipfile
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DOCS=ROOT/'docs/stage-h-2026-12-04'
EVIDENCE=ROOT/'blob-report/archive/stage-h-2026-12-04'
report=json.loads((DOCS/'report-data.json').read_text(encoding='utf-8'))
assert report['reviewComplete']
index=json.loads((EVIDENCE/'execution-index.json').read_text(encoding='utf-8'))
entries={};mapping={};stage_cases={}
SECRETS=json.loads((ROOT/'test-results/stage-h-sensitive.json').read_text()) if (ROOT/'test-results/stage-h-sensitive.json').exists() else []
JWT=re.compile(r'eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}')
PRIVATE=re.compile(r'password|authorization|secret|cookie|(?:access|refresh)[_-]?token|^token$',re.I)
def safe(v):
    if isinstance(v,dict):return {k:'[REDACTED]' if PRIVATE.search(k) else safe(x) for k,x in v.items()}
    if isinstance(v,list):return [safe(x) for x in v]
    if isinstance(v,str):
        for secret in SECRETS:v=v.replace(secret,'[REDACTED]')
        return JWT.sub('[REDACTED JWT]',re.sub(r'(?im)(authorization:|cookie:)[^\n]*',r'\1 [REDACTED]',v))
    return v
def jb(v):return (json.dumps(safe(v),indent=2,ensure_ascii=False)+'\n').encode('utf-8')
def add(path):
    p=Path(path).resolve();key=p.as_posix()
    if key in mapping:return mapping[key]
    assert p.is_file(),p
    assert p.suffix.lower() in ['.json','.png','.pdf','.csv'],p
    if p.name=='results.json':
        rows=stage_cases.get(str(p.parent),[]);assert rows,'No reviewed cases for '+str(p)
        target='evidence/'+p.parent.name+'-execution-summary.json';mapping[key]=target;entries[target]=jb(rows);return target
    target='evidence/'+hashlib.sha256(key.encode()).hexdigest()[:12]+'-'+p.name
    mapping[key]=target
    entries[target]=jb(json.loads(p.read_text(encoding='utf-8'))) if p.suffix=='.json' else p.read_bytes()
    return target
cases=[]
for c in index['cases']:
    attachments=[]
    for a in c['attachments']:
        if a.get('path') and Path(a['path']).suffix.lower() in ['.json','.png','.pdf','.csv']:attachments.append({'name':a['name'],'path':add(a['path'])})
        elif 'json' in a:attachments.append({'name':a['name'],'data':safe(a['json'])})
    entry={k:c.get(k) for k in ['title','file','project','rawStatus','classification','annotations','errors']}|{'attachments':attachments}
    cases.append(entry);stage_cases.setdefault(str(Path(c['stage']).resolve()),[]).append(entry)
entries['execution-summary.json']=jb(cases)
for name in ['SUMMARY.md','APPLICATION-BUGS.md','BLOCKED-CHECKS.md','AUTOMATION-CORRECTIONS.md','CASE-MANIFEST.md','RUNBOOK.md','REQUIREMENT-RECONCILIATION.md']:
    text=(DOCS/name).read_text(encoding='utf-8')
    for absolute in set(re.findall(r'\]\((C:/[^)]+)\)',text)):
        # The portable execution summary replaces the raw index (raw index paths are local).
        target='execution-summary.json' if Path(absolute).resolve()==(EVIDENCE/'execution-index.json').resolve() else add(absolute)
        text=text.replace(']('+absolute+')',']('+target+')')
    entries[name]=text.encode('utf-8')
for p in report['review'].get('evidence',[]):add(p)
entries['report-data.json']=jb(report)
summary=ROOT/'output/stage-h-2026-12-04/NexStock-Stage-H-Release-Regression-Summary-2026-12-04.pdf'
if summary.exists():entries['SUMMARY.pdf']=summary.read_bytes()
entries['README.md']=b'# Stage H release regression\n\nStart with SUMMARY.md. This package contains reviewed case results and redacted evidence. BLOCKED checks are not passes. No later stage was executed. Auth state, environment files, raw console/error reports and private recovery ledgers are excluded.\n'
for name,body in entries.items():
    if name.endswith(('.json','.md')):
        assert not JWT.search(body.decode('utf-8')),name
        assert not any(secret.encode() in body for secret in SECRETS),name
entries['manifest.json']=(json.dumps({k:{'bytes':len(v),'sha256':hashlib.sha256(v).hexdigest()} for k,v in sorted(entries.items())},indent=2)+'\n').encode('utf-8')
dest=ROOT/'output/stage-h-2026-12-04/NexStock-Stage-H-Release-Regression-Evidence-2026-12-04.zip';dest.parent.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED) as z:
    for name,body in sorted(entries.items()):z.writestr(name,body)
with zipfile.ZipFile(dest) as z:
    assert z.testzip() is None
    for name,expected in json.loads(z.read('manifest.json')).items():assert hashlib.sha256(z.read(name)).hexdigest()==expected['sha256']
print(json.dumps({'file':str(dest),'entries':len(entries),'bytes':dest.stat().st_size}))
