import {test,expect,verifyCompany} from '../support/phase3';
import {LiveQA,appCheck} from '../support/nov25';
import {createProduct,setStock,balance,recoverCatalog} from '../support/catalog';
import {branches} from '../support/locations';

test('NOV28 concurrent disposal cannot consume the same batch quantity twice',async({page},info)=>{
 info.setTimeout(300000);
 const qa=new LiveQA(page,info,[/^\/inventory\/expiry-batches(?:\/\d+(?:\/disposals)?)?$/]);await qa.init();
 let product:any,batch:any;
 try{
  product=await createProduct(page,info,'nov28race',100,{expiry:true});
  const branch=(await branches(page)).find((b:any)=>String(b.id)==='1');await setStock(page,product,branch,5);
  const created=await qa.call('POST','/inventory/expiry-batches',{product_id:Number(product.id),branch_id:1,batch_number:'QA-P3-Nov28-race-'+Date.now(),expiry_date:'2026-11-27',initial_quantity:5,unit_cost:3});
  expect(created.ok).toBe(true);batch=await qa.own('expired-batch',created.data);
  await verifyCompany(page,true);expect(product.sku).toMatch(/^QA-P3-/);const registered=(await qa.get('/inventory/expiry-batches')).batches.find((b:any)=>String(b.id)===String(batch.id));expect(String(registered.product_id)).toBe(String(product.id));
  const path='/inventory/expiry-batches/'+batch.id+'/disposals';expect(qa.writes.some(r=>r.test(path))).toBe(true);
  // Intentionally bypass the serial pacing queue for this single owned pair.
  // Neither request is retried; a fresh read is the independent result oracle.
  const pair=await Promise.all([1,2].map(async attempt=>{
   const started=Date.now();const r=await page.context().request.post(qa.origin+'/app/api/v1'+path,{headers:qa.headers,data:{quantity:3,reason:'expired',notes:'QA-P3 Nov28 concurrent quantity control'},maxRedirects:0,maxRetries:0});
   return{attempt,started,finished:Date.now(),status:r.status(),body:await r.json().catch(async()=>({text:(await r.text()).slice(0,300)}))};
  }));
  const fresh=await qa.get('/products/'+product.id),stock=balance(fresh,'1');
  const ledger=await qa.get('/inventory/expiry-disposals');
  const owned=ledger.disposals.filter((d:any)=>String(d.expiry_batch_id)===String(batch.id));
  await qa.save('concurrent-disposal-result',{productId:product.id,batchId:batch.id,pair,clientIntervalsOverlap:Math.max(...pair.map(r=>r.started))<Math.min(...pair.map(r=>r.finished)),stock,owned,ledgerTotals:ledger.totals});
  await appCheck(qa,'P3-EXP-003','7 - Shelf Life','F07-e',pair.every(r=>r.status<500)&&owned.filter((d:any)=>d.status==='approved').length===1&&stock===2,'Concurrent expired disposals over-consume stock or return a server error',[
   'Create an owned expired batch with five physical units at unit cost 3.',
   'Submit two overlapping disposal requests of three units each against that same batch.',
   'Read fresh physical stock and approved disposal history.'
  ],'Exactly one request writes off three units; the other refuses the shortfall without a server error. Two units remain.',
  'Statuses '+pair.map(r=>r.status).join(', ')+', stock='+stock+', approved rows='+owned.filter((d:any)=>d.status==='approved').length+'.',
  'One bounded pair exercises the batch lock/re-read path; this does not certify every possible interleaving or the separate staff/manager approval flow.');
  expect(Number(owned.find((d:any)=>d.status==='approved').value)).toBe(9);
 }finally{
  if(batch){const remaining=balance(await qa.get('/products/'+product.id),'1');if(remaining>0){const r=await qa.call('POST','/inventory/expiry-batches/'+batch.id+'/disposals',{quantity:remaining,reason:'expired',notes:'QA-P3 Nov28 race fixture completion'});await qa.save('race-fixture-completion',{status:r.status,body:r.body});expect(r.ok).toBe(true);}const removed=await qa.call('DELETE','/inventory/expiry-batches/'+batch.id);await qa.save('race-batch-cleanup',{status:removed.status,body:removed.body});expect([200,204,409,422]).toContain(removed.status);}
  await recoverCatalog(page);
 }
});
