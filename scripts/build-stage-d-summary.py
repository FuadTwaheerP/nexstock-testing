"""Render the reviewed Stage D acceptance record as a compact PDF."""
from pathlib import Path
import json,html
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,TableStyle,PageBreak,KeepTogether
from reportlab.lib.styles import getSampleStyleSheet,ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
ROOT=Path(__file__).resolve().parents[1]
r=json.loads((ROOT/'docs/stage-d-2026-11-29/report-data.json').read_text(encoding='utf-8'));assert r['reviewComplete']
i=json.loads((ROOT/'blob-report/archive/stage-d-2026-11-29/execution-index.json').read_text(encoding='utf-8'))
styles=getSampleStyleSheet();ink=colors.HexColor('#172F3B');teal=colors.HexColor('#087F86')
for name,size,leading,bold in [('Brand',11,14,True),('TitleB',23,27,True),('SectionB',11,14,True),('BodyB',9,12.4,False),('CellB',8,10.8,False),('SmallB',7.8,10.5,False)]:
    styles.add(ParagraphStyle(name=name,fontName='Helvetica-Bold' if bold else 'Helvetica',fontSize=size,leading=leading,textColor=teal if name in ['Brand','SectionB'] else ink,spaceAfter=6,spaceBefore=8 if name=='SectionB' else 0,keepWithNext=name=='SectionB'))
def p(t,style='BodyB'):return Paragraph(html.escape(str(t)),styles[style])
def table(rows,widths):
    t=Table([[p(v,'CellB') for v in row] for row in rows],colWidths=widths,repeatRows=1)
    t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#DBEEEE')),('GRID',(0,0),(-1,-1),.35,colors.HexColor('#D4DFE4')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5)]))
    return t
c=r['counts'];cases=[x for x in i['cases'] if not x['support']]
story=[p('NexStock','Brand'),p('Stage D - Historical Scope and Boundaries','TitleB'),p('29 November 2026 | Production Nexstock QA Company | Chromium / Windows','SmallB'),p('Reviewed outcome','SectionB'),p(f"{c['PASS']} PASS, {c['PARTIAL']} PARTIAL, {c['APPLICATION FAIL']} APPLICATION FAIL, {c['BLOCKED']} BLOCKED. {r['supportChecks']} support checks reviewed. {r['confirmedBugs']} confirmed current application bug(s)."),p('Stage D acceptance FAILED / INCOMPLETE. Confirmed application failures and blocked/partial requirements prevent sign-off. This report covers Stage D only; Stages E-H were not executed.','BodyB'),table([['Case','Stage D check','Result'],*[[x['title'].split(' ')[0],x['title'].split(' ',1)[1],x['classification']] for x in cases]],[38,345,104]),p('Confirmed results','SectionB')]
story += [p('- '+x) for x in r['review']['verified']]
story += [PageBreak(),p('Limits and blocked prerequisites','SectionB')]+[p('- '+x) for x in r['review']['limits']]
story += [p('Corrected automation','SectionB')]+[KeepTogether([p('- '+x)]) for x in r['review']['corrections']]
story += [PageBreak(),p('Fixture recovery','SectionB')]+[KeepTogether([p('- '+x)]) for x in r['review']['recovery']]
story += [p('Evidence','SectionB'),p(str(r['review']['offlineChecks'])+' local checks passed. Detailed results and any confirmed defects are in SUMMARY.md and APPLICATION-BUGS.md; the companion ZIP contains portable redacted evidence.','SmallB')]
dest=ROOT/'output/stage-d-2026-11-29/NexStock-Stage-D-Boundaries-Summary-2026-11-29.pdf';dest.parent.mkdir(parents=True,exist_ok=True)
def footer(canvas,doc):
    canvas.setFont('Helvetica',7);canvas.setFillColor(ink);canvas.drawString(44,25,'NexStock QA | Stage D only | 29 November 2026');canvas.drawRightString(A4[0]-44,25,str(doc.page))
SimpleDocTemplate(str(dest),pagesize=A4,leftMargin=44,rightMargin=44,topMargin=36,bottomMargin=40,title='NexStock Stage D Historical Scope and Boundaries - 29 November 2026').build(story,onFirstPage=footer,onLaterPages=footer)
print(dest)
