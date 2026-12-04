import {execFileSync} from 'node:child_process';
import {test,expect,state,save,route,main,capture,check,partial,writeScope} from './support';
import {writer,fixtures,nativeDocument,api,issueInvoice,pay} from './fixtures';
import {verifyPDF} from '../phase3/support/pdf';

test('B01 SD-DOC-001 native secondary colour persistence preview and preset PDFs',async({page},info)=>{
 info.setTimeout(600000);const qa=writer(page,info);await qa.init();await fixtures(qa);
 for(const kind of ['invoice','quotation'] as const)if(!state().documents?.[kind])await nativeDocument(qa,kind);
 const baseline=state().baseline.template,accent='#c026d3';save({restoreTemplate:true});
 await route(page,'/business/document-builder');const input=main(page).locator('input[type=text][name=secondary_color]');await expect(input).toBeVisible();await input.fill(accent);
 await capture(qa,'secondary-colour-preview');
 const result=await writeScope(page,'save temporary secondary colour then restore baseline',[/^\/app\/api\/v1\/settings\/document-template$/],async()=>{
  const next=page.waitForResponse(r=>r.request().method()==='PUT'&&new URL(r.url()).pathname===api+'/settings/document-template').then(async r=>({ok:r.ok(),status:r.status(),body:await r.json(),request:r.request().postDataJSON()}));
  await main(page).getByRole('button',{name:/^Save(?: Changes| Template)?$/i}).click();return next;
 });await qa.save('secondary-native-save',result);expect(result.ok).toBe(true);expect((await qa.get('/settings/document-template')).secondary_color).toBe(accent);
 await route(page,'/business/document-builder');await expect(input).toHaveValue(accent);await capture(qa,'secondary-colour-reloaded');
 const canvas_layout={version:1,elements:[{id:'title',type:'text',x:14,y:10,w:180,h:12,text:'{{document.title}}',style:{font_size:22}},{id:'items',type:'items_table',x:14,y:40,w:182,h:100,style:{font_size:9}},{id:'totals',type:'totals',x:118,y:160,w:78,h:28,style:{}}]};
 save({canvasTestLayout:canvas_layout});
 const results=[];for(const template_name of ['modern','classic','canvas']){
  expect((await qa.call('PUT','/settings/document-template',{...baseline,template_name:template_name==='canvas'?'modern':template_name,layout_mode:template_name==='canvas'?'canvas':'preset',...(template_name==='canvas'?{canvas_layout}:{}),secondary_color:accent})).ok).toBe(true);
  for(const kind of ['invoice','quotation'] as const){const doc=state().documents[kind],plural=kind==='invoice'?'invoices':'quotations';const file=await qa.pdf('/sales/'+plural+'/'+doc.id+'/pdf',template_name+'-'+kind);await verifyPDF(file,info,[]);
      const parsed=JSON.parse(execFileSync(process.env.PDF_PYTHON||'C:/Users/amiirah/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe',['scripts/inspect-pdf-colours.py',file],{encoding:'utf8'}));
   const expected=[192/255,38/255,211/255],vectors=parsed.drawings.flat().filter(Array.isArray),found=parsed.colors.includes(0xc026d3)||vectors.some((v:number[])=>v.length===3&&v.every((n,i)=>Math.abs(n-expected[i])<0.01));results.push({template_name,kind,found,parsed});
  }
 }await qa.save('secondary-preset-pdf-colours',results);
 await check(qa,'RDF-SECONDARY-PDF',results.every(r=>r.found),'Saved secondary colour does not reach preset invoice or quotation PDFs',['Save secondary colour #c026d3 in Document Builder.','Reload the setting.','Download an owned invoice and quotation in Modern and Classic.','Inspect PDF text/vector colours.'],'Every tested PDF contains the saved secondary accent.','Colour presence: '+JSON.stringify(results.map(({template_name,kind,found})=>({template_name,kind,found}))),'SD-DOC-001');
 await partial(qa,'Native save/reload and six Modern/Classic/Canvas invoice/quotation PDFs verified. Credit/debit browser-print families and unrelated PDF families require separate rendering coverage.');
});

test('B02 SD-DOC-001 credit and debit browser-print families in preset and canvas layouts',async({page},info)=>{
 info.setTimeout(600000);const qa=writer(page,info);await qa.init();if(!state().documents?.['credit-note']||!state().documents?.['debit-note']){await fixtures(qa);let source=state().documents?.invoice;
 if(!source)source=(await nativeDocument(qa,'invoice')).body.data;
 const owned=state().owned.find((e:any)=>e.kind==='invoices'&&String(e.id)===String(source.id)),fresh=await qa.get('/sales/invoices/'+source.id);
 if(Number(fresh.amountPaid)===0){await issueInvoice(qa,{doc:source,request:owned.request});await pay(qa,source.id,200);}
 await nativeDocument(qa,'credit-note');await nativeDocument(qa,'debit-note',{source});}
 save({restoreTemplate:true});try{const results=[];for(const layout of ['modern','classic','canvas']){
  const body={...state().baseline.template,template_name:layout==='canvas'?'modern':layout,layout_mode:layout==='canvas'?'canvas':'preset',secondary_color:'#c026d3',...(layout==='canvas'?{canvas_layout:state().canvasTestLayout}:{})};expect((await qa.call('PUT','/settings/document-template',body)).ok).toBe(true);
  const persisted=await qa.get('/settings/document-template');expect(persisted.secondary_color).toBe('#c026d3');expect(persisted.layout_mode).toBe(body.layout_mode);await qa.save('print-template-'+layout,{request:body,persisted});
  for(const kind of ['credit-note','debit-note']){const d=state().documents[kind];await route(page,'/'+kind+'s/'+d.id);const action=main(page).getByRole('button',{name:kind==='credit-note'?'Print / Save as PDF':'PDF',exact:true});await expect(action).toBeVisible();await capture(qa,layout+'-'+kind+'-print-view');const calls=await page.evaluate(()=>(window as any).__qaPrintCalls||0);await action.click();await expect.poll(()=>page.evaluate(()=>(window as any).__qaPrintCalls||0)).toBe(calls+1);
   await page.emulateMedia({media:'print'});const file=info.outputPath(layout+'-'+kind+'-browser-print.pdf');await page.pdf({path:file,format:'A4',printBackground:true});await info.attach(layout+'-'+kind+'-browser-print',{path:file,contentType:'application/pdf'});await verifyPDF(file,info,['200']);await page.emulateMedia({media:'screen'});
   const parsed=JSON.parse(execFileSync(process.env.PDF_PYTHON||'C:/Users/amiirah/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe',['scripts/inspect-pdf-colours.py',file],{encoding:'utf8'})),expected=[192/255,38/255,211/255],found=parsed.colors.includes(0xc026d3)||parsed.drawings.flat().filter(Array.isArray).some((v:number[])=>v.length===3&&v.every((n,i)=>Math.abs(n-expected[i])<0.01));results.push({layout,kind,found,parsed});
  }
 }await qa.save('secondary-credit-debit-print-colours',results);await check(qa,'RDF-SECONDARY-PRINT',results.every(r=>r.found),'Secondary colour is missing from credit/debit print PDFs',['Save secondary colour #c026d3.','Open owned credit and debit notes in Modern, Classic and Canvas layouts.','Render the native browser print styles to PDF and inspect colours.'],'Each tested print family contains the secondary accent.','Colour presence: '+JSON.stringify(results.map(({layout,kind,found})=>({layout,kind,found}))),'SD-DOC-001');
 await partial(qa,'Chromium print-engine output verified; physical printer output remains skipped. Other unrelated platform PDF families are not inferred from these four sales-document families.');
 }finally{await page.emulateMedia({media:'screen'});expect((await qa.call('PUT','/settings/document-template',state().baseline.template)).ok).toBe(true);save({restoreTemplate:false});}
});

test('B03 SD-DOC-001 restored unset secondary colour does not leak into later PDFs',async({page},info)=>{
 const qa=writer(page,info);await qa.init();const baseline=state().baseline.template,current=await qa.get('/settings/document-template');expect(baseline.secondary_color??null).toBeNull();expect(current.secondary_color??null).toBeNull();
 await route(page,'/business/document-builder');await expect(main(page).locator('input[type=text][name=secondary_color]')).toHaveValue('');await capture(qa,'secondary-unset-restored');const id=state().documents.invoice.id,file=await qa.pdf('/sales/invoices/'+id+'/pdf','restored-baseline-invoice');await verifyPDF(file,info,['200']);
 const parsed=JSON.parse(execFileSync(process.env.PDF_PYTHON||'C:/Users/amiirah/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe',['scripts/inspect-pdf-colours.py',file],{encoding:'utf8'})),expected=[192/255,38/255,211/255],leaked=parsed.drawings.flat().filter(Array.isArray).some((v:number[])=>v.length===3&&v.every((n,i)=>Math.abs(n-expected[i])<0.01));await qa.save('secondary-unset-pdf-oracle',{template:current,leaked,parsed});
 await check(qa,'RDF-SECONDARY-UNSET',!leaked,'Cleared secondary colour leaks into subsequent PDF output',['Finish the temporary accent/layout checks and restore the original template with secondary_color=null.','Reload Document Builder and confirm the secondary text field is empty.','Download the same owned invoice again and inspect its painted colours.'],'The unset setting stays empty and the prior #c026d3 accent is absent from the new baseline PDF.','Leaked accent='+leaked,'SD-DOC-001');
});
