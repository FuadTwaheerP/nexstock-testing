"""Extract painted text/vector colours using bundled pdfplumber."""
import json,sys
import pdfplumber
with pdfplumber.open(sys.argv[1]) as pdf:
    objects=[obj for page in pdf.pages for kind in ('chars','rects','lines','curves') for obj in getattr(page,kind)]
    pairs={json.dumps([obj.get('stroking_color'),obj.get('non_stroking_color')]) for obj in objects}
    print(json.dumps({'colors':[],'drawings':[json.loads(v) for v in sorted(pairs)]}))
