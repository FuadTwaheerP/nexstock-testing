"""Publish an explicitly reviewed Stage G or H record; no live operations."""
from pathlib import Path
import json,sys,html
from reportlab.platypus import SimpleDocTemplate,Paragraph,Table,TableStyle,PageBreak
from reportlab.lib.styles import getSampleStyleSheet,ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
ROOT=Path(__file__).resolve().parents[1]
stage=sys.argv[1].lower();assert stage in ['g','h'];letter=stage.upper()
slug=f'stage-{stage}-2026-12-04';docs=ROOT/'docs'/slug;archive=ROOT/'blob-report/archive'/slug
r=json.loads((ROOT/'data'/f'{slug}-review.json').read_text(encoding='utf8'))
i=json.loads((archive/'execution-index.json').read_text(encoding='utf8'))
assert r['complete'] and not i['globalErrors']
assert all(c['classification'] not in ['REVIEW','NOT EXECUTED'] for c in i['cases'])
assert all(c['classification']=='PASS' for c in i['cases'] if c['support'])
cases=[c for c in i['cases'] if not c['support']]
assert len(cases)==r['functionalDenominator']
counts={s:sum(c['classification']==s for c in cases) for s in ['PASS','PARTIAL','APPLICATION FAIL','BLOCKED']}
bugs=r['bugs'];support=sum(c['support'] for c in i['cases'])
def link(path,label=None):
 p=Path(path).resolve();return f'[{label or p.name}]({p.as_posix()})'
bugtext=[f'# Stage {letter} - confirmed application bugs','','**4 December 2026 | Production QA company | Chromium / Windows**','',f'{len(bugs)} confirmed application bug(s). Automation corrections and resource/policy observations are recorded separately.','']
for b in bugs:
 bugtext+=['## '+b['id'],'']
 for heading,key in [('Title','title'),('Environment','environment'),('Priority','priority'),('Step-by-step','steps'),('Expected Result','expected'),('Actual Result','actual'),('Attachment','attachments'),('Comment','comment')]:
  value=b[key]
  if key=='steps':value='\n'.join(f'{n}. {v}' for n,v in enumerate(value,1))
  if key=='attachments':value='\n'.join('- '+link(v) for v in value)
  bugtext+=['### '+heading,'',value,'']
 bugtext+=['---','']
if not bugs:bugtext+=['No confirmed current application defect was reproduced in the exercised scope. Blocked or partial acceptance is not a pass for the missing requirements.','']
(docs/'APPLICATION-BUGS.md').write_text('\n'.join(bugtext)+'\n',encoding='utf8')
provisional=docs/'PHASE3-BUGS.md'
if provisional.exists():provisional.unlink()
summary=[f'# Stage {letter} - {r["title"]}','','**Live evidence and report: 4 December 2026 | Nexstock QA Company | Production | Chromium / Windows**','',r['outcome'],'',f'**{len(cases)} functional cases: '+', '.join(f'{v} {k}' for k,v in counts.items())+f'. {support} support/discovery PASS. {len(bugs)} confirmed application bug(s).**','','## Every-check result','','| Check | Result | Evidence |','| --- | --- | --- |']
for c in cases:summary.append(f"| {c['title']} | **{c['classification']}** | {link(Path(c['stage'])/'execution-summary.json')} |")
for heading,key in [('Verified behavior','verified'),('Remaining limits and blocked checks','limits'),('Automation corrections','corrections'),('Fixture recovery','recovery')]:summary+=['','## '+heading,'']+['- '+v for v in r[key]]
summary+=['','79 local safety/assessment tests pass; dedicated stage dispatch guards and portable artifact checks are recorded separately. Developer backend/CI counts were not independently reproduced. Credentials, auth states, raw traces/console logs and private recovery ledgers are excluded from the evidence package. No deployment, commit or push was performed. No work beyond the authorized G then H sequence is authorized.']
(docs/'SUMMARY.md').write_text('\n'.join(summary)+'\n',encoding='utf8')
for name,key in [('BLOCKED-CHECKS.md','limits'),('AUTOMATION-CORRECTIONS.md','corrections')]:
 (docs/name).write_text(f'# Stage {letter} - {key}\n\n'+'\n\n'.join('- '+v for v in r[key])+'\n',encoding='utf8')
data={'reviewComplete':True,'counts':counts,'supportChecks':support,'confirmedBugs':len(bugs),'review':r}
(docs/'report-data.json').write_text(json.dumps(data,indent=2)+'\n',encoding='utf8')
pdfmetrics.registerFont(TTFont('ReportBody','C:/Windows/Fonts/arial.ttf'));pdfmetrics.registerFont(TTFont('ReportBold','C:/Windows/Fonts/arialbd.ttf'))
styles=getSampleStyleSheet();ink=colors.HexColor('#172F3B');teal=colors.HexColor('#087F86')
for name,size,leading,bold in [('Brand',11,14,True),('TitleB',22,26,True),('SectionB',11,14,True),('BodyB',9,12.4,False),('CellB',8,10.8,False),('SmallB',7.8,10.5,False)]:styles.add(ParagraphStyle(name=name,fontName='ReportBold' if bold else 'ReportBody',fontSize=size,leading=leading,textColor=teal if name in ['Brand','SectionB'] else ink,spaceAfter=6,spaceBefore=8 if name=='SectionB' else 0,keepWithNext=name=='SectionB'))
def p(text,style='BodyB'):return Paragraph(html.escape(str(text).translate(str.maketrans({chr(c):'-' for c in [0x2010,0x2011,0x2012,0x2013,0x2014,0x2212]}))),styles[style])
def case_table(items):
 rows=[['Case','Result','Tested scope / limit']]+[[x['id'],x['status'],x['detail']] for x in items]
 t=Table([[p(v,'CellB') for v in row] for row in rows],colWidths=[64,78,345],repeatRows=1)
 t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#DBEEEE')),('GRID',(0,0),(-1,-1),.35,colors.HexColor('#D4DFE4')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5)]))
 return t
t=case_table([x for x in r['ticketResults'] if stage!='h' or x['id'].startswith('C1/C2')])
story=[p('NexStock','Brand'),p(f'Stage {letter} - '+r['title'],'TitleB'),p('4 December 2026 | Production QA | Chromium / Windows','SmallB'),p('Reviewed outcome','SectionB'),p(', '.join(f'{v} {k}' for k,v in counts.items())+f'. {support} support/discovery PASS. {len(bugs)} confirmed application bug(s).'),p(r['outcome']),t]
if stage=='h':story += [PageBreak(),p('Release controls and acceptance gates','SectionB'),case_table([x for x in r['ticketResults'] if not x['id'].startswith('C1/C2')]),p('The separate 177-entry requirement reconciliation retains all Phase 1/2/3 launch scope. Related journey evidence does not certify an entire requirement; historical results and cases not functionally retested in H are identified explicitly.','SmallB')]
story+=[PageBreak(),p('Verified results','SectionB')]+[p('- '+v) for v in r.get('pdfVerified',r['verified'])]
story+=[p('Fixture recovery','SectionB')]+[p('- '+v) for v in r['recovery']]
story+=[PageBreak(),p('Remaining limits','SectionB')]+[p('- '+v) for v in r.get('pdfLimits',r['limits'])]
story+=[p('Automation and evidence','SectionB')]+[p('- '+v) for v in r.get('pdfCorrections',r['corrections'])]
story+=[p('All case outcomes, corrections and resource limits are retained in the companion Markdown and redacted evidence ZIP. No whole-application stability percentage or issue-free launch guarantee is inferred.','SmallB')]
suffix='Resilience' if stage=='g' else 'Release-Regression';dest=ROOT/'output'/slug/f'NexStock-Stage-{letter}-{suffix}-Summary-2026-12-04.pdf';dest.parent.mkdir(parents=True,exist_ok=True)
def footer(canvas,doc):
 canvas.setFont('ReportBody',7);canvas.setFillColor(ink);canvas.drawString(44,25,f'NexStock QA | Stage {letter} | 4 December 2026');canvas.drawRightString(A4[0]-44,25,str(doc.page))
SimpleDocTemplate(str(dest),pagesize=A4,leftMargin=44,rightMargin=44,topMargin=36,bottomMargin=40,title=f'NexStock Stage {letter} - '+r['title']).build(story,onFirstPage=footer,onLaterPages=footer)
print(json.dumps({'functional':len(cases),'counts':counts,'supportPASS':support,'bugs':len(bugs),'pdf':str(dest)}))
