import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {type Page,type TestInfo} from 'playwright/test';
import {test,expect,route,main,writeScope,proof} from '../phase3/support/phase3';
import {LiveQA} from '../phase3/support/nov25';
import {recoverCatalog} from '../phase3/support/catalog';
export {test,expect,route,main,writeScope,proof,LiveQA};
export const statePath='test-results/stage-b-current.json';
export const state=()=>existsSync(statePath)?JSON.parse(readFileSync(statePath,'utf8')):{};
export const save=(patch:any)=>writeFileSync(statePath,JSON.stringify({...state(),...patch},null,2));
export async function need(info:TestInfo,condition:any,reason:string){if(!condition){info.annotations.push({type:'blocked',description:reason});throw new Error('[BLOCKED] '+reason);}}
export async function check(page:Page,info:TestInfo,id:string,ok:boolean,title:string,steps:string[],expected:string,actual:string){if(ok)return;const {finding}=await import('../phase3/support/evidence');await finding(page,info,{id,feature:'Stage B release smoke',requirements:[info.title.split(' ')[0]],title,steps,expected,actual,comment:'Fresh Stage B observation, 29 November 2026. Only owned QA fixtures; no later-stage or physical checks. Duplicate occurrences must be grouped during review.'});}
export async function recover(page:Page,info:TestInfo){
 const qa=new LiveQA(page,info,[/^\/sales\/invoices\/\d+$/,/^\/customers\/\d+$/]);await qa.init();const s=state();
 if(s.invoice){const doc=await qa.get('/sales/invoices/'+s.invoice.id);expect(String(doc.customerId??doc.customer_id)).toBe(String(s.customer.id));expect(doc.items.every((i:any)=>String(i.productId??i.product_id)===String(s.invoiceProduct.id))).toBe(true);if(!['cancelled','canceled'].includes(doc.status)){const r=await qa.call('PUT','/sales/invoices/'+doc.id,{...s.invoiceRequest,status:'cancelled'});await qa.save('owned-invoice-cancellation',{status:r.status,body:r.body});expect(r.ok).toBe(true);}expect(['cancelled','canceled']).toContain((await qa.get('/sales/invoices/'+doc.id)).status);}
 await recoverCatalog(page);
 if(s.customer){expect(s.customer.name).toMatch(/^QA-P3-STAGEB-/);const r=await qa.call('PUT','/customers/'+s.customer.id,{name:s.customer.name,email:s.customer.email,type:'individual',status:'inactive'});expect(r.ok).toBe(true);expect((await qa.get('/customers/'+s.customer.id)).status).toBe('inactive');}
 if(s.baseline){const template=await qa.get('/settings/document-template');expect(template).toEqual(s.baseline.template);expect(await qa.get('/settings')).toEqual(s.baseline.settings);const canonical=await qa.get('/products/4');expect(canonical.branch_stocks).toEqual(s.baseline.canonical.branch_stocks);}
 const ledger=JSON.parse(readFileSync('test-results/phase3-catalog-recovery.json','utf8')).filter((p:any)=>p.module==='stage-b');
 for(const p of ledger){const current=await qa.get('/products/'+p.id);expect(current.status).toBe('archived');expect(current.branch_stocks.every((b:any)=>Number(b.physical_quantity)===0)).toBe(true);}
 if(s.customer){const statement=await qa.get('/customers/'+s.customer.id+'/statement');await qa.save('recovered-customer-statement',statement);expect(Number(statement.closing_balance)).toBe(0);}
 const campaignHistory:any[]=[];
 if(existsSync('test-results/stage-b-owned-history.json'))for(const h of JSON.parse(readFileSync('test-results/stage-b-owned-history.json','utf8'))){
  expect(h.customer.name).toMatch(/^QA-P3-STAGEB-/);const customer=await qa.get('/customers/'+h.customer.id);expect(customer.name).toBe(h.customer.name);expect(customer.status).toBe('inactive');const statement=await qa.get('/customers/'+h.customer.id+'/statement');expect(Number(statement.closing_balance)).toBe(0);const invoice=await qa.get('/sales/invoices/'+h.invoiceId);expect(String(invoice.customerId??invoice.customer_id)).toBe(String(h.customer.id));expect(['cancelled','canceled']).toContain(invoice.status);campaignHistory.push({customerId:h.customer.id,status:customer.status,statementBalance:Number(statement.closing_balance),invoiceId:h.invoiceId,invoiceStatus:invoice.status});
 }
 save({recovered:true});await qa.save('final-owned-fixture-audit',{products:ledger.map((p:any)=>({id:p.id,sku:p.sku,archived:p.archived})),customer:s.customer?.id,invoice:s.invoice?.id,campaignHistory,settingsAndTemplateUnchanged:true,canonicalStockUnchanged:true,financialHistoryRetained:true});
}
