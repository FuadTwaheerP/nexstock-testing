import {test,expect,state,save,own,check,partial} from './support';
import {writer,fixtures,nativeDocument} from './fixtures';

const cases=[
 {name:'unregistered-exempt',registered:false,rate:0,vatClass:'exempt',taxable:false,cap:200,over:[201,231],issue:true},
 {name:'unregistered-standard',registered:false,rate:15,vatClass:'standard',taxable:true,cap:200,over:[201]},
 {name:'registered-exempt',registered:true,rate:15,vatClass:'exempt',taxable:false,cap:200,over:[201]},
 {name:'registered-zero-rated',registered:true,rate:15,vatClass:'zero_rated',taxable:false,cap:200,over:[201]},
 {name:'registered-non-taxable',registered:true,rate:15,vatClass:'standard',taxable:false,cap:200,over:[201]},
 {name:'registered-standard-15',registered:true,rate:15,vatClass:'standard',taxable:true,cap:230,over:[231],issue:true},
 {name:'registered-standard-10',registered:true,rate:10,vatClass:'standard',taxable:true,cap:220,over:[221]},
];
for(const item of cases)test('F-'+item.name+' RDF-FIN-CREDIT-EXEMPT effective company VAT ceiling',async({page},info)=>{
 info.setTimeout(600000);const qa=writer(page,info);await qa.init();const f=await fixtures(qa);
 const original=await qa.get('/settings'),product=await qa.get('/products/'+f.service.id);
 // Capture a successful real editor request before altering its owned product's tax context.
 if(!state().prototypes?.['credit-note'])await nativeDocument(qa,'credit-note');const prototype=state().prototypes['credit-note'];
 save({restoreSettings:true});
 try{
  const updated=await qa.call('PUT','/products/'+f.service.id,{...product,vat_class:item.vatClass,taxable:item.taxable});expect(updated.ok).toBe(true);
  const settings=await qa.call('PUT','/settings',{...original,taxRegistered:item.registered,taxPercentage:item.rate,pricesIncludeTax:false});expect(settings.ok).toBe(true);
  const actualProduct=await qa.get('/products/'+f.service.id),actualSettings=await qa.get('/settings');
  await qa.save('effective-vat-preconditions',{scenario:item,product:actualProduct,settings:{taxRegistered:actualSettings.taxRegistered,taxPercentage:actualSettings.taxPercentage}});
  expect(actualSettings.taxRegistered).toBe(item.registered);expect(Number(actualSettings.taxPercentage)).toBe(item.rate);
  if(actualProduct.vat_class!==item.vatClass||actualProduct.taxable!==item.taxable){await partial(qa,'The product update normalized the requested tax flags; this specific contradictory tax-flag combination was not established. See effective-vat-preconditions.');return;}
  const results=[];
  for(const amount of item.over){const request={...prototype,customer:f.customer.name,customerId:String(f.customer.id),invoiceId:undefined,reasonCode:'pricing_error',restockBranchId:null,totalAmount:amount,items:[{productId:String(f.service.id),name:f.service.name,quantity:1,price:200,total:200}]},r=await qa.call('POST','/sales/credit-notes',request);let persisted;
   if(r.ok){const d=own('credit-notes',r.data.data||r.data,{request});persisted=await qa.get('/sales/credit-notes/'+d.id);}results.push({request,status:r.status,body:r.body,persisted});}
  const request={...prototype,customer:f.customer.name,customerId:String(f.customer.id),invoiceId:undefined,reasonCode:'pricing_error',restockBranchId:null,totalAmount:item.cap,items:[{productId:String(f.service.id),name:f.service.name,quantity:1,price:200,total:200}]},positive=await qa.call('POST','/sales/credit-notes',request);let persisted,issued,refund;
  if(positive.ok){const d=own('credit-notes',positive.data.data||positive.data,{request});persisted=await qa.get('/sales/credit-notes/'+d.id);if(item.issue){const r=await qa.call('POST','/sales/credit-notes/'+d.id+'/issue',{});issued={ok:r.ok,status:r.status,body:r.body,readback:await qa.get('/sales/credit-notes/'+d.id)};if(r.ok){const paid=await qa.call('POST','/sales/credit-notes/'+d.id+'/payments',{amount:Number(issued.readback.remainingBalance),method:'bank',reference:'QA-P3-RD1203-record-only-positive'});refund={ok:paid.ok,status:paid.status,body:paid.body,readback:await qa.get('/sales/credit-notes/'+d.id)};}}}
  await qa.save('credit-ceiling-controls',{scenario:item,negative:results,positive:{status:positive.status,body:positive.body,persisted,issued,refund}});
  await check(qa,'RDF-FIN-CREDIT-EXEMPT',results.every(r=>r.status===422),'Credit ceiling still accepts an excess total for '+item.name,['Set the approved QA company and owned product to the attached tax context.','Submit one line: quantity 1, price/total 200; set totalAmount above the effective ceiling.','Read back any accepted credit.'],'HTTP 422 sales.totals_inconsistent above '+item.cap+'; no excess credit stored.','Negative controls: '+JSON.stringify(results.map(r=>({amount:r.request.totalAmount,status:r.status,total:r.persisted?.total,remaining:r.persisted?.remainingBalance}))),'RDF-FIN-CREDIT-EXEMPT');
  await check(qa,'RDF-FIN-CREDIT-POSITIVE',positive.ok&&Number(persisted?.total)===item.cap&&(!item.issue||issued?.ok&&Number(issued.readback.remainingBalance)===item.cap&&refund?.ok&&Number(refund.readback.remainingBalance)===0),'Coherent credit at its effective VAT ceiling is rejected or mis-stored',['Submit the same owned 200 line with legitimate total '+item.cap+'.','Read it back; for issue controls, issue once and record a synthetic bank refund.'],'A coherent credit is retained at its legitimate cap and can issue/refund without excess balance.','Positive HTTP '+positive.status+', persisted='+persisted?.total+', issued='+issued?.status+', refund='+refund?.status,'RDF-FIN-CREDIT-EXEMPT');
 }finally{expect((await qa.call('PUT','/products/'+f.service.id,product)).ok).toBe(true);expect((await qa.call('PUT','/settings',original)).ok).toBe(true);expect(await qa.get('/settings')).toEqual(original);save({restoreSettings:false});}
});
