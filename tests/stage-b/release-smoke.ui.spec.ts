import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {test,expect,route,main,writeScope,LiveQA,state,save,need,check,proof} from './support';
import {verifyCompany,logout,observedPrintCalls} from '../phase3/support/phase3';
import {createProduct,product,balance} from '../phase3/support/catalog';
import {branches} from '../phase3/support/locations';
import {adjust} from '../phase1/stock-adjustments/support/adjustments';
import {attemptSale} from '../phase3/support/sale';
import {selectPicker} from '../phase3/support/picker';
import {fillDates,datePlus,issueInvoice} from '../phase1/invoicing/support/invoicing';
import {exportPDF} from '../phase1/invoicing/support/pdf';
import {verifyPDF} from '../phase3/support/pdf';

test('B01 login QA company and protected-route reload',async({page},info)=>{
 await route(page,'/');await verifyCompany(page);await page.reload();await verifyCompany(page);
 const qa=new LiveQA(page,info);await qa.init();const response=await qa.call('GET','/reporting/dashboard/stats');
 await check(page,info,'SB-AUTH-001',response.status===200,'Authenticated dashboard is unavailable',['Sign in to QA company.','Reload the protected dashboard.'],'Dashboard remains authenticated with HTTP 200.','HTTP '+response.status);
 await proof(page,info,'authenticated-dashboard');await qa.save('login-protected-oracle',{status:response.status,company:'Nexstock QA Company',reload:true});
});

test('B02 critical pages and required data load',async({page},info)=>{
 info.setTimeout(300000);const liveReads:any[]=[];page.on('response',r=>{const u=new URL(r.url());if(r.request().method()==='GET'&&u.pathname.startsWith('/app/api/')){liveReads.push({page:new URL(page.url()).pathname,path:u.pathname,status:r.status()});writeFileSync(info.outputPath('page-read-progress.json'),JSON.stringify(liveReads,null,2));}});const errors:string[]=[],serverErrors:any[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{const u=new URL(r.url());if(u.pathname.startsWith('/app/api/')&&r.status()>=500)serverErrors.push({path:u.pathname,status:r.status()});});
 const pages=[['/','Dashboard','/reporting/dashboard/stats'],['/products','Products','/products'],['/stores','Stores & Branches','/branches'],['/pos',null,'/products'],['/invoicing','Invoices','/sales/invoices'],['/quotations','Quotations','/sales/quotations'],['/customers','Customers','/customers'],['/suppliers','Suppliers','/suppliers'],['/reports','Reports & Analytics','/reporting/business/summary'],['/settings','Settings','/settings']];
 const reads:any[]=[];for(const [path,heading,endpoint]of pages){const required=page.waitForResponse(r=>r.request().method()==='GET'&&new URL(r.url()).pathname==='/app/api/v1'+endpoint,{timeout:60000});void required.catch(()=>{});await route(page,path!);const response=await required;const body=await response.json();reads.push({path,requiredEndpoint:endpoint,status:response.status(),success:body.success,dataPresent:body.data!==undefined});await check(page,info,'SB-NAV-001',response.status()===200&&body.success===true&&body.data!==undefined,'Critical page data is unavailable',['Open '+path+'.','Wait for its actual required data endpoint '+endpoint+'.'],'Required page data returns a successful HTTP 200 envelope.','HTTP '+response.status()+'; success='+body.success);if(heading)await expect(main(page).getByRole('heading',{name:heading,exact:true}).first()).toBeVisible();else await expect(page.getByPlaceholder(/^Search products or scan barcode/)).toBeVisible();await expect(main(page)).not.toContainText('That page is not here');}
 const qa=new LiveQA(page,info);await qa.init();await qa.save('critical-page-reads',{pages:reads,pageErrors:errors,serverErrors});
 await check(page,info,'SB-NAV-001',!errors.length&&!serverErrors.length,'Critical page load produces application errors',['Open the ten scoped critical pages.','Wait for required headings and successful API reads.'],'Pages load without uncaught page errors or API 5xx.','Page errors '+JSON.stringify(errors)+'; API errors '+JSON.stringify(serverErrors));
});

test('B03 owned fixture setup and lowercase product customer search',async({page},info)=>{
 info.setTimeout(360000);const qa=new LiveQA(page,info,[/^\/customers$/]);await qa.init();const token=Date.now().toString(36).toUpperCase(),name='QA-P3-STAGEB-'+token,email='qa.stageb.'+token.toLowerCase()+'@example.invalid';
 const customer=await qa.call('POST','/customers',{name,email,type:'individual',status:'active'});expect(customer.ok).toBe(true);save({customer:customer.data});await qa.save('customer-fixture',{status:customer.status,data:customer.data});
 const posProduct=await createProduct(page,info,'zzBpos'+token,10),invoiceProduct=await createProduct(page,info,'zzBinvoice'+token,10,{customFields:['QA Engraving']});save({posProduct,invoiceProduct});
 const bs=await branches(page),branch=bs.find((b:any)=>String(b.id)==='1'),other=bs.find((b:any)=>b.id!==branch.id);expect(branch.name).toMatch(/^QA /);save({branch,otherBranch:other});
 for(const p of [posProduct,invoiceProduct]){expect(balance(await product(page,p.id),branch.id)).toBe(0);await writeScope(page,'seed only Stage B owned product '+p.id,[new RegExp('^/app/api/v1/inventory/branches/'+branch.id+'/adjustments$')],()=>adjust(page,{branch:branch.name,otherBranch:other.name,name:p.name,sku:p.sku,initial:0,otherInitial:0,cost:3,selling:10,totalValue:0},3,'QA-P3-STAGEB seed '+p.id+' '+Date.now(),'Owned Stage B smoke fixture'));expect(balance(await product(page,p.id),branch.id)).toBe(3);}
 const firstProducts=await qa.get('/products?per_page=15'),firstCustomers=await qa.get('/customers?per_page=15');
 await route(page,'/create-invoice');await selectPicker(page,main(page).getByRole('combobox',{name:'Customer Account',exact:true}),email.toLowerCase(),'/app/api/v1/customers',info);await main(page).getByRole('button',{name:'Add Row',exact:true}).click();await selectPicker(page,main(page).getByRole('combobox',{name:'Select Product',exact:true}),invoiceProduct.sku.toLowerCase(),'/app/api/v1/products',info);
 const productOffPage=!(firstProducts.data||firstProducts).some((p:any)=>String(p.id)===String(invoiceProduct.id)),customerOffPage=!(firstCustomers.data||firstCustomers).some((p:any)=>String(p.id)===String(customer.data.id));
 await qa.save('search-oracle',{firstProducts,firstCustomers,ownedProductId:invoiceProduct.id,ownedCustomerId:customer.data.id,productOffPage,customerOffPage,lowercaseSearch:true});save({fixturesReady:true,search:{productOffPage,customerOffPage}});
 if(!productOffPage||!customerOffPage)info.annotations.push({type:'partial-coverage',description:'Lowercase server searches passed. A later-page search is proven only for records actually absent from the captured first page.'});await proof(page,info,'native-search-selected-owned-records');
});

test('B04 one native cash sale receipt and stock movement',async({page},info)=>{
 const s=state();await need(info,s.fixturesReady,'Owned stock/product prerequisites are unavailable.');const qa=new LiveQA(page,info);await qa.init();
 const result=await attemptSale(page,s.posProduct,10);await qa.save('native-cash-sale',result);
 await check(page,info,'SB-POS-001',result.ok,'Native cash smoke sale fails',['Find the owned product in POS.','Charge 10 and complete Cash payment.'],'One successful 10 cash sale.','HTTP '+result.status+' '+JSON.stringify(result.body));save({sale:result.body.data,saleRequest:result.request});
 // POS omits an optional branch in its native payload; fresh branch-stock reads below are the independent oracle.
 const receipt=page.getByRole('dialog').filter({hasText:/receipt|sale complete|payment successful/i});await expect(receipt).toBeVisible();await expect(receipt).toContainText(s.posProduct.name);await expect(receipt).toContainText('10.00');const before=observedPrintCalls(page);await receipt.getByRole('button',{name:'Standard Print',exact:true}).click();await expect.poll(()=>observedPrintCalls(page)).toBe(before+1);await proof(page,info,'cash-sale-receipt');
 const doc=await qa.get('/sales/invoices/'+result.body.data.id),p=await qa.get('/products/'+s.posProduct.id),movements=await qa.get('/products/'+s.posProduct.id+'/movements');
 await qa.save('cash-sale-independent-oracle',{invoice:doc,stock:p.branch_stocks,movements});expect(Number(doc.total)).toBe(10);expect(Number(doc.amountPaid)).toBe(10);expect(Number(doc.amountDue)).toBe(0);expect(balance(p,s.branch.id)).toBe(2);save({saleVerified:true});
});

test('B05 native invoice draft then issue with customer custom text font',async({page},info)=>{
 info.setTimeout(300000);const s=state();await need(info,s.fixturesReady,'Owned invoice prerequisites unavailable.');const qa=new LiveQA(page,info);await qa.init();const fonts=await qa.get('/settings/fonts'),font=fonts.find((f:any)=>String(f.id)==='15');await need(info,font,'Retained QA font 15 is unavailable; do not inject an unavailable font.');const file=await qa.call('GET','/settings/fonts/'+font.id+'/file');expect(file.ok).toBe(true);expect(createHash('sha256').update(await file.response.body()).digest('hex')).toBe(createHash('sha256').update(readFileSync('tests/fixtures/fonts/Vera.ttf')).digest('hex'));
 const marker='QABSMOKE'+Date.now().toString(36).toUpperCase(),text=marker+' Émile & Co <b>QA</b>';save({font,marker,customText:text});
 await route(page,'/create-invoice');await selectPicker(page,main(page).getByRole('combobox',{name:'Customer Account',exact:true}),s.customer.email,'/app/api/v1/customers',info);await fillDates(page,datePlus(0),datePlus(15));await main(page).getByRole('button',{name:'Add Row',exact:true}).click();await selectPicker(page,main(page).getByRole('combobox',{name:'Select Product',exact:true}),s.invoiceProduct.sku.toLowerCase(),'/app/api/v1/products',info);const field=main(page).getByPlaceholder('Enter qa engraving...',{exact:true});await field.fill(text);await field.locator('..').getByRole('combobox').click();await page.getByRole('option',{name:font.name,exact:true}).click();
 let saved:any;await writeScope(page,'create owned Stage B draft',[/^\/app\/api\/v1\/sales\/invoices$/],async()=>{const next=page.waitForResponse(r=>r.request().method()==='POST'&&new URL(r.url()).pathname==='/app/api/v1/sales/invoices');await main(page).getByRole('button',{name:'Save Invoice',exact:true}).click();await page.getByRole('menuitem',{name:'Save as Draft',exact:true}).click();const r=await next;saved={status:r.status(),ok:r.ok(),body:await r.json(),request:r.request().postDataJSON()};});await qa.save('native-draft',saved);
 await check(page,info,'SB-INV-001',saved.ok,'Valid smoke invoice cannot be saved',['Choose owned QA customer/product.','Enter custom text and select existing company font.','Save as Draft.'],'Persist a draft without stock withdrawal.','HTTP '+saved.status+' '+JSON.stringify(saved.body));save({invoice:saved.body.data,invoiceRequest:saved.request});
 const draft=await qa.get('/sales/invoices/'+saved.body.data.id);expect(draft.status).toBe('draft');expect(draft.total).toBe(10);expect(balance(await qa.get('/products/'+s.invoiceProduct.id),s.branch.id)).toBe(3);expect(draft.items[0].customFields.some((f:any)=>f.value===text&&f.fontFamily===font.fontFamily)).toBe(true);
 await writeScope(page,'issue only Stage B invoice '+draft.id,[new RegExp('^/app/api/v1/sales/invoices/'+draft.id+'$')],()=>issueInvoice(page,String(draft.id)));
 const issued=await qa.get('/sales/invoices/'+draft.id);await qa.save('issued-invoice',{draft,issued,stock:(await qa.get('/products/'+s.invoiceProduct.id)).branch_stocks});expect(issued.status).not.toBe('draft');expect(Number(issued.amountDue)).toBe(10);expect(balance(await qa.get('/products/'+s.invoiceProduct.id),s.branch.id)).toBe(2);save({invoiceIssued:true});await proof(page,info,'issued-invoice');
});

test('B06 native invoice PDF identity totals custom text and selected font',async({page},info)=>{
 const s=state();await need(info,s.invoice,'No saved owned invoice available.');const qa=new LiveQA(page,info);await qa.init();const path=info.outputPath('stage-b-native-invoice.pdf');await exportPDF(page,String(s.invoice.id),path);await info.attach('native-invoice-pdf',{path,contentType:'application/pdf'});const parsed=await verifyPDF(path,info,[s.invoice.invoiceNumber,s.marker,'Émile & Co <b>QA</b>','10.00']);
 const oracle=JSON.parse(execFileSync(process.env.PDF_PYTHON||'C:/Users/amiirah/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe',[resolve('tests/phase2/document-templates/support/inspect_custom_font_pdf.py'),path,s.marker],{encoding:'utf8',timeout:30000}));await qa.save('pdf-selected-font-oracle',oracle);
 await check(page,info,'SB-DOC-001',(oracle.markers[s.marker]||[]).some((w:any)=>w.fontname.includes('BitstreamVeraSans-Roman')),'Smoke invoice PDF loses the selected customer font',['Save the owned invoice with retained QA font 15.','Use its native download action.','Inspect the actual font painting the custom-text marker.'],'Customer marker uses the selected Vera Regular face.','Painted marker fonts: '+JSON.stringify(oracle.markers[s.marker]));save({pdfVerified:true,pdfPath:path});
});

test('B07 fresh stock invoice and customer balance reconciliation',async({page},info)=>{
 const s=state();await need(info,s.saleVerified&&s.invoiceIssued,'Sale or issued-invoice prerequisite failed.');const qa=new LiveQA(page,info);await qa.init();const sale=await qa.get('/sales/invoices/'+s.sale.id),invoice=await qa.get('/sales/invoices/'+s.invoice.id),statement=await qa.get('/customers/'+s.customer.id+'/statement');const pos=await qa.get('/products/'+s.posProduct.id),billing=await qa.get('/products/'+s.invoiceProduct.id);
 await qa.save('smoke-reconciliation',{sale,invoice,statement,posBranchStock:pos.branch_stocks,invoiceBranchStock:billing.branch_stocks});expect(balance(pos,s.branch.id)).toBe(2);expect(balance(billing,s.branch.id)).toBe(2);expect(Number(sale.amountDue)).toBe(0);expect(Number(invoice.amountDue)).toBe(10);expect(Number(statement.closing_balance)).toBe(10);save({reconciliationVerified:true});
});

test('B08 restricted identity forbidden-action denial',async({},info)=>{
 await need(info,false,'No dedicated activated restricted QA identity is available. No owner role change, invitation, mock or Stage C provisioning performed.');
});

test('B09 own logout protected UI and ended-session API denial',async({page,context},info)=>{
 const qa=new LiveQA(page,info);await qa.init();expect((await qa.call('GET','/auth/me')).status).toBe(200);await logout(page);
 const ended=await context.request.get(qa.origin+'/app/api/v1/auth/me',{headers:qa.headers,maxRedirects:0,maxRetries:0});await qa.save('ended-session-denial',{status:ended.status()});await check(page,info,'SB-AUTH-002',ended.status()===401,'Logged-out smoke session still accesses the account API',['Authenticate to the QA company.','Log out through the native menu.','Reuse only that ended session token against auth/me.'],'HTTP 401 after logout.','HTTP '+ended.status());
 await page.goto(qa.origin+'/app/products');await expect(page.getByLabel('Email Address',{exact:true})).toBeVisible();const anonymous=await context.request.get(qa.origin+'/app/api/v1/products',{headers:{accept:'application/json'},maxRedirects:0});expect(anonymous.status()).toBe(401);await qa.save('anonymous-protection',{status:anonymous.status()});save({logoutVerified:true});
});
