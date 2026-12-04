import {test,expect,QA,state,save,own,route,main,capture,check,partial,writeScope} from './support';
import {writer,fixtures,invoice,issueInvoice,pay,api,nativeDocument} from './fixtures';
import {datePlus} from '../phase1/invoicing/support/invoicing';
import {configure,addPreview} from '../phase2/dashboard/support/dashboard';
import {number} from '../phase2/support/phase2';
import {verifyPDF} from '../phase3/support/pdf';
import {supplier} from './contacts';
import {createProduct} from '../phase3/support/catalog';

test('R01 SD-REP-001 custom dates cashier and payment method native combined filters',async({page},info)=>{
 const qa=writer(page,info);await qa.init();await route(page,'/reports');await expect(main(page).getByRole('heading',{level:1}).first()).toBeVisible();
 await main(page).getByRole('combobox').first().click();await page.getByRole('option',{name:/Business.*Sales/}).click();
 await capture(qa,'sales-filter-controls');
 const combos=main(page).getByRole('combobox');await combos.nth(1).click();await page.getByRole('option',{name:/Custom/}).click();
 const dates=main(page).locator('input[type=date]');await expect(dates).toHaveCount(2);await dates.nth(0).fill(datePlus(0));await dates.nth(1).fill(datePlus(0));
 const options=[];for(const name of ['Cashier','Payment method']){await main(page).getByRole('combobox',{name,exact:true}).click();await expect.poll(()=>page.getByRole('option').count(),{timeout:60000,message:'Wait for hydrated '+name+' choices'}).toBeGreaterThan(1);const labels=await page.getByRole('option').allTextContents();options.push(labels);await page.getByRole('option').nth(1).click();await page.keyboard.press('Escape');await expect(page.getByRole('listbox')).toBeHidden();}
 await capture(qa,'sales-combined-filters');await qa.save('sales-filter-options',{options,combos:await combos.allTextContents()});
 const requests:any[]=[];page.on('response',async r=>{if(r.request().method()==='GET'&&new URL(r.url()).pathname===api+'/reporting/reports'&&new URL(r.url()).searchParams.get('type')==='salesSummary')requests.push({query:Object.fromEntries(new URL(r.url()).searchParams),status:r.status(),body:await r.json()});});
 // Change one date away and back to force a fresh cache key while keeping the final same-day window.
 await dates.nth(0).fill(datePlus(-1));await expect.poll(()=>requests.some(r=>r.query.cashier_id&&r.query.payment_method_id),{timeout:60000}).toBe(true);await dates.nth(0).fill(datePlus(0));
 await qa.save('combined-sales-filter-requests',requests);
 const final=requests.find(r=>r.query.cashier_id&&r.query.payment_method_id&&r.query.date_to===datePlus(0));
 await check(qa,'RDF-SALES-FILTERS',!!final&&final.status===200,'Combined sales filters are not sent or fail',['Choose Business & Sales, custom dates and a specific cashier/payment method.','Inspect the live report request after changing the date.'],'Successful report query combines date_from/date_to, cashier_id and payment_method_id.','Requests: '+JSON.stringify(requests.map(r=>({query:r.query,status:r.status}))),'SD-REP-001');
 await partial(qa,'Combined native filter request/response verified; a second activated cashier is unavailable for independently seeded include/exclude attribution.');
});

test('R02 SD-REP-004 VAT return positive output exempt credit and net identities',async({page},info)=>{
 const qa=writer(page,info);await qa.init();await fixtures(qa);const query='?type=vatReturn&date_from='+datePlus(0)+'&date_to='+datePlus(0),before=await qa.get('/reporting/reports'+query);
 if(!state().prototypes?.invoice)await nativeDocument(qa,'invoice');const entry=await invoice(qa,230,{subtotal:200,tax:30,total:230,items:[{...state().prototypes.invoice.items[0],quantity:1,price:200,total:200,vatClass:'standard',taxRate:15,taxAmount:30,priceIncludesTax:false}]});await issueInvoice(qa,entry);await pay(qa,entry.doc.id,230);
 const after=await qa.get('/reporting/reports'+query);await qa.save('vat-positive-output-delta',{before,after,invoice:await qa.get('/sales/invoices/'+entry.doc.id)});
 const rows=after.rows||[];const keys=rows.map((r:any)=>r.key||r.code||r.category||r.label);await capture(qa,'vat-api-period');
 // Keep the exact raw envelope as the oracle; do not infer a zero-input fixture as proof of input VAT.
 expect(after).toBeTruthy();expect(JSON.stringify(after)).toMatch(/net_tax_liability|netTaxLiability/);
 await partial(qa,'A known 200 net + 30 VAT issued/settled invoice and the complete return response are captured. Input VAT on an approved matched supplier bill, policy-sensitive exclusions, and independent accounting sign-off remain unverified.');
});

const types=['stockMovement','lowStockSummary','storeComparison','categoryValuation','salesByProduct','productProfitability','salesSummary','vatReturn'];
for(const type of types)test('R03-'+type+' SD-REP-006 generated standard report PDF and CSV',async({page},info)=>{
 const qa=writer(page,info);await qa.init();for(const format of ['pdf','csv']){
  const body={type,format,date_from:datePlus(0),date_to:datePlus(0)},r=await qa.call('POST','/reporting/reports/generate',body);await qa.save('generate-'+format,{request:body,status:r.status,body:r.body});
  await check(qa,'RDF-EXPORT-'+type.toUpperCase(),r.ok,'Standard '+type+' report cannot generate '+format,['Request the native report generator type '+type+'.','Use the current-day range and format '+format+'.','Download and inspect its artifact.'],'Successful generation and a valid readable '+format+' artifact.','HTTP '+r.status+' '+JSON.stringify(r.body),'SD-REP-006');
  const id=r.data?.id||r.data?.data?.id;expect(id).toBeTruthy();if(format==='pdf'){const file=await qa.pdf('/reporting/reports/'+id+'/download',type);await verifyPDF(file,info,[]);}else{const dl=await qa.call('GET','/reporting/reports/'+id+'/download');expect(dl.ok).toBe(true);const text=await dl.response.text();expect(text.length).toBeGreaterThan(2);await qa.save('csv-header',{header:text.split(/\r?\n/)[0],length:text.length});}
 }
});

test('R04 SD-REP-006 margin and aging native export availability',async({page},info)=>{
 const qa=writer(page,info);await qa.init();await route(page,'/reports');await expect(main(page).getByRole('heading',{level:1}).first()).toBeVisible();await capture(qa,'all-report-panels');
 const panels=[];for(const label of [/^(?:Net Margin|Profit & net margin)$/i,/^(?:Receivables|Accounts Receivable).*Aging$/i,/^(?:Payables|Accounts Payable|AP).*Aging$/i]){
  const tab=main(page).getByRole('tab',{name:label});await expect(tab).toHaveCount(1);await tab.click();const panel=main(page).getByRole('tabpanel');await expect(panel.getByRole('button',{name:/Export CSV/i})).toBeVisible({timeout:60000});
  const buttons=await panel.getByRole('button').allTextContents();panels.push({tab:await tab.innerText(),buttons,hasPDF:buttons.some(b=>/PDF/i.test(b))});await capture(qa,'export-'+panels.length);
 }await qa.save('margin-aging-export-controls',{panels});
 await check(qa,'RDF-REPORT-EXTRA-PDF',panels.every(p=>p.hasPDF),'Net Margin and aging reports still lack native PDF export',['Open Reports & Analytics.','Select Net Margin, Receivables Aging and Payables Aging tabs in turn.','Wait for each panel to load and inspect its export actions.'],'Every standard report offers native PDF as well as CSV.','Observed export controls: '+JSON.stringify(panels),'SD-REP-006');
});

test('R05 SD-DASH-001 four profit stat cards and same-source net margin',async({page},info)=>{
 const qa=writer(page,info);await qa.init();const baseline=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage))),dialog=await configure(page,'Stat Card');
 const metrics=['Gross profit','Gross margin','Net profit','Net margin'];await qa.save('profit-stat-options',{screen:await dialog.ariaSnapshot(),stats:await qa.get('/reporting/dashboard/stats'),netMargin:await qa.get('/reporting/net-margin?date_from='+datePlus(0)+'&date_to='+datePlus(0))});
 await check(qa,'RDF-DASH-PROFIT', (await Promise.all(metrics.map(m=>dialog.getByRole('radio',{name:new RegExp('^'+m,'i')}).count()))).every(n=>n===1),'Profit stat card metrics remain missing',['Open Customize, Add Widget, Stat Card.','Inspect gross profit, gross margin, net profit and net margin.'],'All four metrics are available to the authorized owner.','Available choices: '+await dialog.getByRole('radiogroup').last().innerText(),'SD-DASH-001');
 await capture(qa,'profit-stat-card-options');await partial(qa,'Owner configuration and source responses verified. Saved widget rendering/source reconciliation and restricted-role gating are separate checks; no activated restricted account is available.');
});

test('R06 SD-DASH-001 saved profit cards reconcile the native profit source and net margin',async({page},info)=>{
 info.setTimeout(420000);const qa=writer(page,info);await qa.init();const responses:any[]=[];
 page.on('response',async r=>{if(r.request().method()==='GET'&&new URL(r.url()).pathname===api+'/reporting/dashboard/profit'&&r.ok())responses.push({query:Object.fromEntries(new URL(r.url()).searchParams),body:await r.json()});});
 const baseline=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
 const metrics=[['Gross Profit','gross_profit'],['Gross Margin','gross_margin_percent'],['Net Profit','net_profit'],['Net Margin','net_margin_percent']];
 let expense:any,category:any;
 try{
  const marker='QA-P3-RD1201-profit-'+Date.now(),cat=await qa.call('POST','/accounting/expense-categories',{name:marker,is_active:true});expect(cat.ok).toBe(true);category=own('expense-category',cat.data);
  const branch=state().baseline.canonical.branch_stocks.find((b:any)=>String(b.branch_id)==='1');expect(branch.branch_name).toMatch(/^QA /);
  const created=await qa.call('POST','/accounting/expenses',{expense_category_id:Number(category.id),branch_id:1,expense_date:datePlus(0),amount:37.5,description:marker,reference:'QA-P3 record-only profit binding control',payment_method:null});expect(created.ok).toBe(true);expense=own('expense',created.data);
  await qa.save('profit-nonzero-expense-fixture',{category,expense});await qa.init();
  for(const [label]of metrics)await addPreview(page,'Stat Card',new RegExp('^'+label,'i'),'QA RD '+label);
  await expect.poll(()=>responses.length,{timeout:60000}).toBeGreaterThan(0);const native=responses.at(-1),profit=native.body.data||native.body,netScope={date_from:native.query.from||native.query.date_from,date_to:native.query.to||native.query.date_to,...(native.query.branch_id?{branch_id:native.query.branch_id}:{})};expect(netScope.date_from).toBeTruthy();expect(netScope.date_to).toBeTruthy();const net=await qa.get('/reporting/net-margin?'+new URLSearchParams(netScope));expect(net.period.date_from).toBe(netScope.date_from);expect(net.period.date_to).toBe(netScope.date_to);expect(net.period.branch_id??null).toBe(native.query.branch_id?Number(native.query.branch_id):null);
  expect(Number(net.totals.expenses)).toBeGreaterThanOrEqual(37.5);expect(Number(net.totals.gross_profit)-Number(net.totals.net_profit)).toBeCloseTo(Number(net.totals.expenses),2);
  const rows=[];for(const [label,key]of metrics){const paragraphs=await main(page).getByRole('paragraph').allTextContents(),at=paragraphs.indexOf('QA RD '+label);expect(at).toBeGreaterThanOrEqual(0);const display=paragraphs[at+1],actual=number(display),expected=Number(profit[key]);rows.push({label,key,display,actual,expected,net:net.totals[key]});}
  await qa.save('saved-profit-card-reconciliation',{native,netScope,net,rows});await capture(qa,'saved-four-profit-cards');
  await check(qa,'RDF-DASH-PROFIT-VALUES',rows.every(r=>Number.isFinite(r.expected)&&Math.abs(r.actual-r.expected)<0.11&&Math.abs(Number(r.net)-r.expected)<0.011),'Saved profit cards disagree with their source or net margin',['Save each of the four profit metric widgets.','Capture the native profit query and rendered values.','Read net margin for the identical date/branch query.'],'Saved widgets and the same-scope report agree, allowing display rounding.','Rows: '+JSON.stringify(rows),'SD-DASH-001');
  await partial(qa,'Owner saved rendering and report-source reconciliation only; restricted-role gates cannot be certified without an activated restricted account.');
 }finally{await page.evaluate(original=>{for(const k of Object.keys(localStorage))if(/dashboard/i.test(k)&&!(k in original))localStorage.removeItem(k);for(const[k,v]of Object.entries(original))if(/dashboard/i.test(k))localStorage.setItem(k,v);},baseline);await route(page,'/');for(const[kind,value,path]of [['expense',expense,'expenses'],['expense-category',category,'expense-categories']] as const){if(!value)continue;const removed=await qa.call('DELETE','/accounting/'+path+'/'+value.id);expect([200,204,404]).toContain(removed.status);save({owned:state().owned.map((e:any)=>e.kind===kind&&String(e.id)===String(value.id)?{...e,deleted:true}:e)});}}
});

test('R07 SD-REP-004 controlled VAT classes linked credit input VAT and liability deltas',async({page},info)=>{
 info.setTimeout(600000);const qa=writer(page,info);await qa.init();const f=await fixtures(qa),vendor=await supplier(qa),original=await qa.get('/settings'),path='/reporting/reports?type=vatReturn&date_from='+datePlus(0)+'&date_to='+datePlus(0);
 if(!state().prototypes?.invoice)await nativeDocument(qa,'invoice');if(!state().prototypes?.['credit-note'])await nativeDocument(qa,'credit-note');
 const standard=f.service,zero=await createProduct(page,info,'rdVATzero',100,{service:true}),exempt=await createProduct(page,info,'rdVATexempt',200,{service:true});
 for(const [product,vatClass]of [[standard,'standard'],[zero,'zero_rated']] as const){expect(product.sku).toMatch(/^QA-P3-/);const current=await qa.get('/products/'+product.id);expect((await qa.call('PUT','/products/'+product.id,{...current,vat_class:vatClass,taxable:true})).ok).toBe(true);expect((await qa.get('/products/'+product.id)).vat_class).toBe(vatClass);}
 save({restoreSettings:true});expect((await qa.call('PUT','/settings',{...original,taxRegistered:true,taxPercentage:15,pricesIncludeTax:false})).ok).toBe(true);
 try{
  const taxSettings=await qa.get('/settings');expect(taxSettings.taxRegistered).toBe(true);expect(Number(taxSettings.taxPercentage)).toBe(15);const before=await qa.get(path),documents=[];
  for(const [product,vatClass,net,tax]of [[standard,'standard',200,30],[zero,'zero_rated',100,0],[exempt,'exempt',200,0]] as const){const e=await invoice(qa,net+tax,{subtotal:net,tax,total:net+tax,items:[{...state().prototypes.invoice.items[0],productId:String(product.id),name:product.name,sku:product.sku,quantity:1,price:net,total:net,vatClass,taxRate:tax?15:0,taxAmount:tax,priceIncludesTax:false}]});await issueInvoice(qa,e);const paid=await pay(qa,e.doc.id,net+tax);expect(Number(paid.tax)).toBe(tax);expect(paid.items[0].vatClass).toBe(vatClass);documents.push({...e,persisted:paid});}
  const afterSales=await qa.get(path),b=await qa.call('POST','/purchasing/bills',{supplierId:Number(vendor.id),referenceNumber:'QA-P3-RD1201-VAT-'+Date.now(),issueDate:datePlus(0),dueDate:datePlus(0),subtotal:100,tax:15,total:115,notes:'Owned simple input VAT control; no supplier transmission'});expect(b.ok).toBe(true);const bill=own('bill',b.data.data||b.data,{deleteOnRecovery:true});
  const afterInput=await qa.get(path),p=state().prototypes['credit-note'],c=await qa.call('POST','/sales/credit-notes',{...p,reasonCode:'pricing_error',restockBranchId:null,invoiceId:String(documents[0].doc.id),totalAmount:115,items:[{...p.items[0],productId:String(standard.id),name:standard.name,quantity:1,price:100,total:100}]});expect(c.ok).toBe(true);const credit=own('credit-notes',c.data.data||c.data);expect((await qa.call('POST','/sales/credit-notes/'+credit.id+'/issue',{})).ok).toBe(true);const afterCredit=await qa.get(path);
  await qa.save('vat-class-input-credit-liability-oracle',{taxSettings:{taxRegistered:taxSettings.taxRegistered,taxPercentage:taxSettings.taxPercentage},products:{standard:await qa.get('/products/'+standard.id),zero:await qa.get('/products/'+zero.id),exempt:await qa.get('/products/'+exempt.id)},before,afterSales,afterInput,afterCredit,documents,bill,credit:await qa.get('/sales/credit-notes/'+credit.id)});
  const row=(r:any,key:string)=>r.rows.find((x:any)=>x.key===key),delta=(a:any,b:any,key:string,field:string)=>Number(row(a,key)?.[field])-Number(row(b,key)?.[field]);
  const oracles={standardVAT:delta(afterSales,before,'standard_rated','vat'),standardNet:delta(afterSales,before,'standard_rated','net'),zeroNet:delta(afterSales,before,'zero_rated','net'),exemptNet:delta(afterSales,before,'exempt','net'),inputVAT:delta(afterInput,afterSales,'input_vat','vat'),creditVAT:delta(afterCredit,afterInput,'credit_notes','vat'),liability:Number(afterCredit.totals.net_tax_liability)-Number(before.totals.net_tax_liability)};await qa.save('vat-independent-deltas',oracles);
  await check(qa,'RDF-VAT-RETURN-DELTAS',oracles.standardVAT===30&&oracles.standardNet===200&&oracles.zeroNet===100&&oracles.exemptNet===200&&oracles.inputVAT===15&&Math.abs(oracles.creditVAT)===15&&Math.abs(oracles.liability)<0.01,'VAT return fails controlled sales credit input or liability arithmetic',['Temporarily set the QA company VAT context to 15%; use owned matching standard/zero/exempt products.','Issue and settle standard 200+30, zero-rated 100 and exempt 200 invoices; read persisted line classes/tax.','Record an owned supplier bill 100+15 and issue a linked 100+15 credit against the standard invoice.','Compare current-day VAT rows/net liability with baseline and restore settings.'],'Output VAT +30, credit reversal 15, input VAT +15; liability delta 0; zero/exempt net deltas 100/200.','Independent deltas: '+JSON.stringify(oracles),'SD-REP-004');
  await partial(qa,'Controlled simple VAT cases only; mixed-tax rounding, policy-specific deductions and independent accounting approval remain unverified. The owned input bill is removed during recovery.');
 }finally{expect((await qa.call('PUT','/settings',original)).ok).toBe(true);expect(await qa.get('/settings')).toEqual(original);save({restoreSettings:false});}
});

test('R09 SD-REP-006 native PDF format selection compiles and downloads a readable report',async({page},info)=>{
 const qa=writer(page,info);await qa.init();await qa.save('report-filter-options-diagnostic',await qa.get('/reporting/reports/filter-options'));await route(page,'/reports');await expect(main(page).getByRole('heading',{level:1}).first()).toBeVisible();await main(page).getByRole('combobox').first().click();await page.getByRole('option',{name:'VAT return',exact:true}).click();await main(page).getByRole('combobox').nth(1).click();await page.getByRole('option',{name:/^Today(?: Only)?$/}).click();const expectedReport=await qa.get('/reporting/reports?type=vatReturn&date_from='+datePlus(0)+'&date_to='+datePlus(0));await qa.save('native-vat-pdf-source',expectedReport);
 await main(page).getByRole('combobox').nth(3).click();await page.getByRole('option',{name:'PDF (.pdf)',exact:true}).click();await expect(page.getByRole('listbox')).toBeHidden();
 const result=await writeScope(page,'generate report through the native PDF selector',[/^\/app\/api\/v1\/reporting\/reports\/generate$/],async()=>{
  const response=page.waitForResponse(r=>r.request().method()==='POST'&&new URL(r.url()).pathname===api+'/reporting/reports/generate').then(async r=>({status:r.status(),ok:r.ok(),request:r.request().postDataJSON(),body:await r.json()}));
  const download=page.waitForEvent('download',{timeout:60000});await main(page).getByRole('button',{name:'Compile & Export',exact:true}).first().click();return {response:await response,download:await download};
 });const file=info.outputPath('native-generator-pdf.pdf');await result.download.saveAs(file);await info.attach('native-generator-pdf',{path:file,contentType:'application/pdf'});await qa.save('native-pdf-generator-request',result.response);const parsed=await verifyPDF(file,info,['VAT return','Net tax liability',Number(expectedReport.totals.net_tax_liability).toFixed(2)]);
 await check(qa,'RDF-PDF-NATIVE-GENERATOR',result.response.ok&&result.response.request.format==='pdf'&&result.response.request.type==='vatReturn'&&parsed.text.trim().length>20,'Native PDF format selector does not produce a readable report',['Open Reports & Analytics.','Choose VAT return, Today and PDF (.pdf) in Download Format.','Click Compile & Export and inspect the native request/download.'],'The native request posts format=pdf and downloads a readable VAT return PDF matching the same-day liability total.','HTTP '+result.response.status+', request='+JSON.stringify(result.response.request),'SD-REP-006');
});
