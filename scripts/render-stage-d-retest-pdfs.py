"""Render every unique native PDF page with Poppler for visual QA."""
from pathlib import Path
import subprocess,sys,hashlib,json
from PIL import Image,ImageOps,ImageDraw
root=Path(sys.argv[1]);dest=Path(sys.argv[2]);dest.mkdir(parents=True,exist_ok=True)
poppler=Path.home()/'.cache/codex-runtimes/codex-primary-runtime/dependencies/native/poppler/Library/bin/pdftoppm.exe'
seen=set();pages=[];manifest=[]
for pdf in sorted(root.rglob('*.pdf')):
    if 'attachments' in pdf.parts:continue
    digest=hashlib.sha256(pdf.read_bytes()).hexdigest()
    if digest in seen:continue
    seen.add(digest);prefix=dest/(str(len(seen)).zfill(2)+'-'+pdf.stem)
    subprocess.run([str(poppler),'-r','90','-png',str(pdf),str(prefix)],check=True,capture_output=True)
    rendered=sorted(dest.glob(prefix.name+'-*.png'));pages.extend(rendered);manifest.append({'source':str(pdf.resolve()),'pages':[str(p.resolve()) for p in rendered]})
for group in range(0,len(pages),4):
    sheet=Image.new('RGB',(1300,1900),'#d9dfe3');draw=ImageDraw.Draw(sheet)
    for n,path in enumerate(pages[group:group+4]):
        image=Image.open(path).convert('RGB');image.thumbnail((635,910));x=(n%2)*650+(650-image.width)//2;y=(n//2)*950+26
        sheet.paste(image,(x,y));draw.text(((n%2)*650+8,(n//2)*950+6),path.name,fill='black')
    sheet.save(dest/f'contact-{group//4+1}.png')
(dest/'render-manifest.json').write_text(json.dumps(manifest,indent=2))
print(json.dumps({'uniquePDFs':len(seen),'pages':len(pages),'contacts':(len(pages)+3)//4}))
