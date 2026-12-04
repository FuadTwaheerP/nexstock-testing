import {test,expect,state,save,own,route,main,capture,check,writeScope} from './support';
import {writer,fixtures,invoice,issueInvoice,api} from './fixtures';
import {supplier} from './contacts';
import {datePlus} from '../phase1/invoicing/support/invoicing';
import {verifyPDF} from '../phase3/support/pdf';

async function seeds(qa:any){if(state().reportSeeds&&(await qa.get('/customers/'+state().reportSeeds.customer.id)).status==='active')return state().reportSeeds;const f=await fixtures(qa),vendor=await supplier(qa);const marker='QA-P3-RD1203-report-'+Date.now(),created=await qa.call('POST','/customers',{name:marker,email:marker.toLowerCase()+'@example.invalid',type:'individual',status:'active'});expect(created.ok).toBe(true);const customer=own('customer',created.data),ar=await invoice(qa,13.37,{customer:customer.name,customerId:String(customer.id),customerEmail:customer.email});await issueInvoice(qa,ar);
 const bill=await qa.call('POST','/purchasing/bills',{supplierId:Number(vendor.id),referenceNumber:'QA-P3-RD1203-aging-'+Date.now(),issueDate:datePlus(0),dueDate:datePlus(0),subtotal:17.43,tax:0,total:17.43,notes:'Owned PDF export control; no supplier transmission'});expect(bill.ok).toBe(true);own('bill',bill.data.data||bill.data,{deleteOnRecovery:true});
 const category=await qa.call('POST','/accounting/expense-categories',{name:'QA-P3-RD1203-report-'+Date.now(),is_active:true});expect(category.ok).toBe(true);const c=own('expense-category',category.data);
 const expense=await qa.call('POST','/accounting/expenses',{expense_category_id:Number(c.id),branch_id:1,expense_date:datePlus(0),amount:12.34,description:'QA-P3-RD1203 PDF net-margin control',reference:'Synthetic record only',payment_method:null});expect(expense.ok).toBe(true);own('expense',expense.data);
 const value={customer,supplier:vendor,invoice:ar.doc,bill:bill.data.data||bill.data,expense:expense.data};save({reportSeeds:value});return value;
}

for(const item of [
 {id:'net-margin',tab:/^Profit & net margin$/i,title:/net.?margin/i},
 {id:'receivablesAging',tab:/^Accounts receivable aging$/i,title:/receivable/i},
 {id:'payablesAging',tab:/^Accounts payable aging$/i,title:/payable/i},
])test('R-'+item.id+' RDF-REPORT-EXTRA-PDF native PDF CSV and positive data parity',async({page},info)=>{
 info.setTimeout(360000);const qa=writer(page,info);await qa.init();const fixture=await seeds(qa),source=item.id==='net-margin'?await qa.get('/reporting/net-margin?date_from='+datePlus(0)+'&date_to='+datePlus(0)):await qa.get('/reporting/reports?type='+item.id);
 const required=item.id==='net-margin'?['12.34']:item.id==='receivablesAging'?[fixture.customer.name,'13.37']:[fixture.supplier.name,'17.43'];
 if(item.id==='net-margin')expect(Number(source.totals.expenses)).toBeGreaterThanOrEqual(12.34);
 else{const name=item.id==='receivablesAging'?fixture.customer.name:fixture.supplier.name,row=source.rows.find((r:any)=>(r.customer||r.supplier)===name);expect(row,'Owned positive aging row must exist before UI export').toBeTruthy();expect(Number(row.total)).toBe(item.id==='receivablesAging'?13.37:17.43);}
 await qa.save('export-source',{fixture,source});await route(page,'/reports');await expect(main(page).getByRole('heading',{level:1}).first()).toBeVisible();
 if(item.id==='net-margin'){await main(page).getByRole('combobox').nth(1).click();await page.getByRole('option',{name:/^Custom range$/i}).click();const dates=main(page).locator('input[type=date]');await expect(dates).toHaveCount(2);await dates.nth(0).fill(datePlus(0));await dates.nth(1).fill(datePlus(0));}
 await main(page).getByRole('tab',{name:item.tab}).click();const panel=main(page).getByRole('tabpanel');await expect(panel.getByRole('button',{name:/Export CSV/i})).toBeVisible({timeout:60000});await capture(qa,'native-'+item.id+'-exports');
 const pdfButton=panel.getByRole('button',{name:/Export PDF/i});await check(qa,'RDF-REPORT-EXTRA-PDF',await pdfButton.count()===1,'Native PDF action is still missing for '+item.id,['Open Reports & Analytics.','Select '+item.id+' with the attached positive data.','Inspect the loaded export actions.'],'A native PDF action is available beside CSV.','Actions: '+(await panel.getByRole('button').allTextContents()).join('; '),'RDF-REPORT-EXTRA-PDF');
 const network:any[]=[];page.on('response',async r=>{const u=new URL(r.url());if(u.pathname.includes('/reporting/')&&(/export|generate|download/.test(u.pathname)))network.push({method:r.request().method(),path:u.pathname,query:Object.fromEntries(u.searchParams),status:r.status(),request:r.request().postDataJSON()});});
 for(const format of ['csv','pdf']){const button=panel.getByRole('button',{name:new RegExp('Export '+format,'i')});await expect(button).toBeEnabled({timeout:60000});
  const download=await writeScope(page,'native owned-data '+item.id+' '+format+' export',[/^\/app\/api\/v1\/reporting\/reports\/generate$/],async()=>{const next=page.waitForEvent('download',{timeout:60000});await button.click();return next;});
  const file=info.outputPath(item.id+'.'+format);await download.saveAs(file);await info.attach(item.id+'-'+format,{path:file,contentType:format==='pdf'?'application/pdf':'text/csv'});
  if(format==='pdf'){const parsed=await verifyPDF(file,info,required);expect(parsed.text).toMatch(item.title);}
  else{const{readFileSync}=await import('node:fs'),text=readFileSync(file,'utf8');expect(text.split(/\r?\n/)[0]).toMatch(/[,;]/);for(const value of required)expect(text).toContain(value);}
 }
 await qa.save('native-export-network',network);
 if(item.id==='net-margin')expect(network.some(r=>r.method==='GET'&&r.query.format==='pdf'&&r.query.date_from===datePlus(0)&&r.query.date_to===datePlus(0))).toBe(true);
 else expect(network.some(r=>r.method==='POST'&&r.request?.type===item.id&&r.request?.format==='pdf')).toBe(true);
});
