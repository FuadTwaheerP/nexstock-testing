"""Render the reviewed Stage F acceptance record as a compact PDF."""
from pathlib import Path
import json,html
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,TableStyle,PageBreak,KeepTogether
from reportlab.lib.styles import getSampleStyleSheet,ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
ROOT=Path(__file__).resolve().parents[1]
r=json.loads((ROOT/'docs/stage-f-2026-12-04/report-data.json').read_text(encoding='utf-8'));assert r['reviewComplete']
i=json.loads((ROOT/'blob-report/archive/stage-f-2026-12-04/execution-index.json').read_text(encoding='utf-8'))
regular=Path('C:/Windows/Fonts/arial.ttf');bold=Path('C:/Windows/Fonts/arialbd.ttf')
if regular.exists() and bold.exists():
    pdfmetrics.registerFont(TTFont('ReportBody',str(regular)));pdfmetrics.registerFont(TTFont('ReportBold',str(bold)))
bodyFont='ReportBody' if regular.exists() and bold.exists() else 'Helvetica'
boldFont='ReportBold' if regular.exists() and bold.exists() else 'Helvetica-Bold'
styles=getSampleStyleSheet();ink=colors.HexColor('#172F3B');teal=colors.HexColor('#087F86')
for name,size,leading,bold in [('Brand',11,14,True),('TitleB',23,27,True),('SectionB',11,14,True),('BodyB',9,12.4,False),('CellB',8,10.8,False),('SmallB',7.8,10.5,False)]:
    styles.add(ParagraphStyle(name=name,fontName=boldFont if bold else bodyFont,fontSize=size,leading=leading,textColor=teal if name in ['Brand','SectionB'] else ink,spaceAfter=6,spaceBefore=8 if name=='SectionB' else 0,keepWithNext=name=='SectionB'))
def p(t,style='BodyB'):return Paragraph(html.escape(str(t).translate(str.maketrans({chr(c):'-' for c in [0x2010,0x2011,0x2012,0x2013,0x2014,0x2212]}))),styles[style])
def table(rows,widths):
    t=Table([[p(v,'CellB') for v in row] for row in rows],colWidths=widths,repeatRows=1)
    t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#DBEEEE')),('GRID',(0,0),(-1,-1),.35,colors.HexColor('#D4DFE4')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5)]))
    return t
c=r['counts'];cases=[x for x in i['cases'] if not x['support']]
story=[p('NexStock','Brand'),p('Stage F - Jobs, Delivery and Recovery','TitleB'),p('Live evidence: 4 December 2026 | Issued: 4 December 2026 | Chromium / Windows','SmallB'),p('Reviewed outcome','SectionB'),p(f"{c['PASS']} PASS, {c['PARTIAL']} PARTIAL, {c['APPLICATION FAIL']} APPLICATION FAIL, {c['BLOCKED']} BLOCKED. {r['supportChecks']} support checks reviewed. {r['confirmedBugs']} confirmed current application bug(s)."),p(r['review']['outcome']),p('Check outcomes','SectionB'),table([['Check','Result','Verified path / remaining limit'],*[[x['id'],x['status'],x['detail']] for x in r['review']['ticketResults']]],[42,80,365]),p('Application bugs: '+str(r['confirmedBugs'])+' confirmed in this Stage F run.')]
story += [PageBreak(),p('Confirmed results','SectionB')]+[p('- '+x) for x in r['review']['verified']]
story += [p('Fixture recovery','SectionB')]+[p('- '+x) for x in r['review']['recovery']]
story += [PageBreak(),p('Limits and blocked prerequisites','SectionB')]+[p('- '+x) for x in r['review']['pdfLimits']]
story += [p('Corrected automation','SectionB')]+[p('- '+x) for x in r['review']['pdfCorrections']]
story += [p('Evidence and validation','SectionB'),p(str(r['review']['offlineChecks'])+' local checks passed. The latest-case composite, export digest/JSON inspection, fixture recovery, PDF layout checks and portable evidence hashes were reviewed. SUMMARY.md contains every-check outcomes; BLOCKED-CHECKS.md and AUTOMATION-CORRECTIONS.md preserve the full limitations and correction history. The companion ZIP excludes credentials, auth states, raw traces/logs and private recovery ledgers.','SmallB')]

dest=ROOT/'output/stage-f-2026-12-04/NexStock-Stage-F-Delivery-Recovery-Summary-2026-12-04.pdf';dest.parent.mkdir(parents=True,exist_ok=True)
def footer(canvas,doc):
    canvas.setFont(bodyFont,7);canvas.setFillColor(ink);canvas.drawString(44,25,'NexStock QA | Stage F only | 4 December 2026');canvas.drawRightString(A4[0]-44,25,str(doc.page))
SimpleDocTemplate(str(dest),pagesize=A4,leftMargin=44,rightMargin=44,topMargin=36,bottomMargin=40,title='NexStock Stage F Jobs, Delivery and Recovery - 4 December 2026').build(story,onFirstPage=footer,onLaterPages=footer)
print(dest)
