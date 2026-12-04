import {test,expect,route,main,writeScope} from '../support/phase3';
import {LiveQA,partial,snapshot} from '../support/nov25';
test('NOV25 COUNT-001 category scope frozen sheet and inactive recurring schedule',async({page},info)=>{
 info.setTimeout(240000);
 const qa=new LiveQA(page,info,[/^\/inventory\/count-schedules(?:\/\d+)?$/,/^\/inventory\/stock-counts(?:\/\d+\/cancel)?$/]);await qa.init();
 let count:any,schedule:any;const name='QA-P3-Nov25-count-'+Date.now();
 try{
  await route(page,'/stock-counts');await main(page).getByRole('button',{name:'Start a count',exact:true}).first().click();const d=page.getByRole('dialog');
  await d.getByRole('combobox',{name:'Branch',exact:true}).selectOption({label:'QA Inspection Store 20261017'});await d.getByRole('combobox',{name:'Scope',exact:true}).selectOption({label:'Only some categories'});await d.getByRole('checkbox',{name:'QA Automation',exact:true}).first().check();await d.getByRole('textbox',{name:'Notes',exact:true}).fill(name);
  await writeScope(page,'create owned category-scoped count',[/^\/app\/api\/v1\/inventory\/stock-counts$/],async()=>{const next=page.waitForResponse(r=>r.request().method()==='POST'&&new URL(r.url()).pathname==='/app/api/v1/inventory/stock-counts');await d.getByRole('button',{name:'Start a count',exact:true}).click();const r=await next;expect(r.ok()).toBe(true);count=await qa.own('count',(await r.json()).data);await qa.save('native-category-count',{request:r.request().postDataJSON(),count});});
  const sheet=await qa.get('/inventory/stock-counts/'+count.id);await qa.save('category-scoped-sheet',sheet);expect(sheet.items.length).toBeGreaterThan(0);expect(sheet.categories.map((x:any)=>String(x.id))).toContain('1');await snapshot(page,info,'category-count-sheet');
  const dto={name,branch_id:1,category_ids:[1],frequency:'weekly',day_of_week:1,day_of_month:null,next_run_on:'2030-01-01',is_active:false,notes:'QA future inactive; never runs unattended'};
  const r=await qa.call('POST','/inventory/count-schedules',dto);await qa.save('count-schedule-create',{status:r.status,body:r.body});expect(r.ok).toBe(true);schedule=await qa.own('count-schedule',r.data);const list=await qa.get('/inventory/count-schedules');expect(list.find((x:any)=>String(x.id)===String(schedule.id)).is_active).toBe(false);
  const invalid=await qa.call('POST','/inventory/count-schedules',{...dto,category_ids:[],frequency:'weekly',day_of_week:9});expect(invalid.status).toBe(422);await qa.save('invalid-schedule-rejected',{status:invalid.status,body:invalid.body});await partial(qa,'Native category-scoped count and schedule persistence/validation verified. Nightly scheduler execution, catch-up and idempotence require scheduler/job access and are not certified by an inactive future schedule.');
 }finally{if(count)expect((await qa.call('POST','/inventory/stock-counts/'+count.id+'/cancel',{})).ok).toBe(true);if(schedule)expect((await qa.call('DELETE','/inventory/count-schedules/'+schedule.id)).ok).toBe(true);}
});
test('NOV25 COUNT-002 scan target resolves SKU increments count and rejects unknown scan',async({page},info)=>{
 info.setTimeout(180000);const qa=new LiveQA(page,info,[/^\/inventory\/stock-counts(?:\/\d+\/(?:cancel|items))?$/]);await qa.init();let count:any;
 try{
  const r=await qa.call('POST','/inventory/stock-counts',{branch_id:1,notes:'QA-P3-Nov25-scan-'+Date.now(),category_ids:[1]});expect(r.ok).toBe(true);count=await qa.own('scan-count',r.data);const sheet=await qa.get('/inventory/stock-counts/'+count.id);await qa.save('scan-count-api',sheet);
  const item=sheet.items.find((x:any)=>String(x.product_id)==='4');expect(item?.sku).toBeTruthy();const stockBefore=(await qa.get('/products/4')).branch_stocks;
  await route(page,'/stock-counts');await main(page).getByRole('cell',{name:count.reference,exact:true}).click();await main(page).getByRole('button',{name:'Scan mode',exact:true}).click();const input=main(page).locator('#count-scan');await expect(input).toBeVisible();const row=main(page).getByRole('row').filter({hasText:item.sku}),qty=row.getByRole('spinbutton');
  for(let n=1;n<=2;n++){await input.fill(item.sku);await input.press('Enter');await expect(qty).toHaveValue(String(n));}
  if(item.barcode){await input.fill(item.barcode);await input.press('Enter');await expect(qty).toHaveValue('3');}const expected=item.barcode?3:2;
  await input.fill('QA-NOV25-UNKNOWN-'+Date.now());await input.press('Enter');await expect(main(page).getByRole('status')).toContainText('not a barcode or SKU');await expect(qty).toHaveValue(String(expected));await main(page).locator('#count-scan-step').fill('2');await input.fill(item.sku);await input.press('Enter');await expect(qty).toHaveValue(String(expected+2));await snapshot(page,info,'scan-increment-and-unknown-control');
  await writeScope(page,'save owned draft scan counts only',[new RegExp('^/app/api/v1/inventory/stock-counts/'+count.id+'/items$')],async()=>{const next=page.waitForResponse(r=>r.request().method()==='PUT'&&new URL(r.url()).pathname==='/app/api/v1/inventory/stock-counts/'+count.id+'/items');await main(page).getByRole('button',{name:/^Save counts$/i}).click();expect((await next).ok()).toBe(true);});
  const persisted=await qa.get('/inventory/stock-counts/'+count.id);expect(Number(persisted.items.find((x:any)=>String(x.product_id)==='4').counted_quantity)).toBe(expected+2);expect((await qa.get('/products/4')).branch_stocks).toEqual(stockBefore);await qa.save('scan-persistence',{persisted,stockUnchanged:true,physicalScanner:'skipped'});
 }finally{if(count)expect((await qa.call('POST','/inventory/stock-counts/'+count.id+'/cancel',{})).ok).toBe(true);}
});
