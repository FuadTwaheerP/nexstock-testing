"""Render the reviewed ticket register into a compact, repeatable QA summary."""
import html
import json
from pathlib import Path
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether, PageBreak
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.pagesizes import A4

ROOT = Path(__file__).resolve().parents[1]
r = json.loads((ROOT/'docs/retest-2026-11-28/report-data.json').read_text(encoding='utf-8'))
assert r['reviewComplete']
out = ROOT/'output/retest-2026-11-28/NexStock-Production-Fix-Retest-Summary-2026-11-28.pdf'
out.parent.mkdir(parents=True, exist_ok=True)
styles = getSampleStyleSheet()
teal, ink, muted = map(colors.HexColor, ['#087F86','#172F3B','#607482'])
for name,size,leading,bold,after in [('Brand',11,14,True,7),('TitleQA',22,26,True,6),('Meta',8.7,12,False,9),('BodyQA',9,12.4,False,5),('SectionQA',11,14,True,5),('CellQA',8,10.5,False,0),('SmallQA',7.7,10,False,3)]:
    styles.add(ParagraphStyle(name=name,fontName='Helvetica-Bold' if bold else 'Helvetica',fontSize=size,leading=leading,textColor=teal if name in ('Brand','SectionQA') else muted if name in ('Meta','SmallQA') else ink,spaceAfter=after,spaceBefore=7 if name=='SectionQA' else 0,keepWithNext=name=='SectionQA'))
def p(text,style='BodyQA'):
    return Paragraph(html.escape(str(text)),styles[style])
def table(rows,widths):
    t=Table([[p(c,'CellQA') for c in row] for row in rows],colWidths=widths,repeatRows=1,hAlign='LEFT')
    t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#DBEEEE')),('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.white,colors.HexColor('#F5F8FA')]),('GRID',(0,0),(-1,-1),.35,colors.HexColor('#D4DFE4')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5)]))
    return t
counts=r['counts'];passed=counts['PASS'];total=r['originalTickets']
story=[p('NexStock','Brand'),p('Production Fix Retest','TitleQA'),p(r['campaignDate']+' | Indian/Mauritius | Nexstock QA Company | Chromium / Windows','Meta'),p('Reviewed outcome','SectionQA'),p(f"All {total} original tickets were revisited: {passed} passed their scoped acceptance checks; {counts['PARTIAL']} partial, {counts['FAIL']} failed and {counts['BLOCKED']} blocked. {r['newTickets']} newly confirmed ticket(s) are counted separately. These numbers do not measure whole-project completion."),table([['Result','Original tickets'],*[[k,str(v)] for k,v in counts.items() if v]],[330,157]),p('Remaining content dependency','SectionQA')]
openrows=[b for b in r['rows']+r['newRows'] if b['status']=='FAIL' or b['status']=='PARTIAL' and b.get('finding')]
for b in openrows:
    story += [p(b['id'],'SectionQA'),p(b['detail'])]
story += [p('Related amended changes','SectionQA'),*[p(item['name']+' - '+item['status']+': '+item['detail']) for item in r.get('supplemental',[])]]
story += [p('Ticket-by-ticket verification','SectionQA'),table([['Ticket','Result','What was tested / observed'],*[[b['id'],b['status'],b['detail']] for b in r['rows']]],[83,54,350]),PageBreak(),p('Not certified','SectionQA')]
for limit in r['limits']:story.append(p('- '+limit))
story += [p('Evidence and recovery','SectionQA'),p(f"{r['modules']} feature domains; {r['functionalCases']} current functional cases and {r['supportChecks']} support checks. Corrected automation attempts are retained separately from confirmed application findings. Physical output was skipped at the user's request."),*[p(item) for item in r['fixtureSummary']],p(str(r['guardChecks'])+' local scope/settings guard checks passed. Early transport and script issues were corrected and are excluded from application findings.'),p('Detailed reproduction steps: REMAINING-BUGS.md. Full results: RETEST-STATUS.md and SUMMARY.md. Unconfirmed observations: OBSERVATIONS.md. The companion ZIP contains portable, redacted evidence.','SmallQA'),p('Frontend SHA-256: '+r['initialFrontend']['sha256'],'SmallQA')]
def footer(canvas,doc):
    canvas.setFont('Helvetica',7);canvas.setFillColor(muted);canvas.drawString(44,25,'NexStock QA | Production fix retest | 28 November 2026');canvas.drawRightString(A4[0]-44,25,str(doc.page))
SimpleDocTemplate(str(out),pagesize=A4,rightMargin=44,leftMargin=44,topMargin=36,bottomMargin=40,title='NexStock Production Fix Retest - 28 November 2026',author='NexStock QA').build(story,onFirstPage=footer,onLaterPages=footer)
print(out)
