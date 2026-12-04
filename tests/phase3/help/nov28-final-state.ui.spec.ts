import {readFileSync,existsSync} from 'node:fs';
import {test,expect} from '../support/phase3';
import {LiveQA} from '../support/nov25';

test('NOV28 support final live fixture and recovery audit',async({page},info)=>{
 info.setTimeout(300000);info.annotations.push({type:'support-only',description:'Read-only recovery and deployment audit; not a functional acceptance case.'});
 const qa=new LiveQA(page,info);await qa.init();
 const ledger=JSON.parse(readFileSync('test-results/phase3-catalog-recovery.json','utf8'));
 expect(ledger.filter((p:any)=>!p.archived)).toEqual([]);
 const all=async(path:string)=>{const rows:any[]=[];for(let n=1;n<=30;n++){const b=await qa.get(path+(path.includes('?')?'&':'?')+'per_page=100&page='+n);if(Array.isArray(b))return b;rows.push(...b.data);if(Number(b.current_page)>=Number(b.last_page))return rows;}throw new Error('Audit pagination exceeded');};
 const active=await all('/products');expect(active.filter((p:any)=>/^QA-P3-/.test(p.sku)&&p.status!=='archived')).toEqual([]);
 const archived=await all('/products?archived=1');
 for(const own of ledger){const p=archived.find((a:any)=>String(a.id)===String(own.id));expect(p,'Archived ledger product '+own.id).toBeTruthy();expect((p.branch_stocks||[]).filter((b:any)=>Number(b.physical_quantity)!==0),'Zero all-branch stock '+own.id).toEqual([]);}
 const canonical=await qa.get('/products/4'),baseline=JSON.parse(readFileSync('test-results/phase3-inventory-recovery.json','utf8'));
 for(const b of baseline.balances)expect(Number(canonical.branch_stocks.find((x:any)=>String(x.branch_id)===String(b.id))?.physical_quantity||0)).toBe(b.quantity);
 const owns=JSON.parse(readFileSync('test-results/nov25-owned.json','utf8')).filter((x:any)=>x.campaign===process.env.PHASE3_ARCHIVE_ROOT);
 const categories=await qa.get('/products/categories');expect(categories.filter((c:any)=>owns.some((o:any)=>['category-parent','category-child'].includes(o.kind)&&String(o.id)===String(c.id)))).toEqual([]);const checks:any[]=[];
 for(const own of owns.filter((x:any)=>x.kind==='transfer')){const r=await qa.get('/inventory/transfers/'+own.id);expect(['completed','received','cancelled']).toContain(r.status);expect((r.disputes||[]).filter((d:any)=>d.status==='open')).toEqual([]);checks.push({kind:own.kind,id:own.id,status:r.status,disputes:r.disputes});}
 for(const own of owns.filter((x:any)=>['count','scan-count'].includes(x.kind))){const r=await qa.get('/inventory/stock-counts/'+own.id);expect(r.status).toBe('cancelled');checks.push({kind:own.kind,id:own.id,status:r.status});}
 for(const [kind,path]of [['count-schedule','/inventory/count-schedules'],['custom-role','/company/custom-roles'],['station','/sales/stations'],['customer-group','/customers/groups']]){const raw=await qa.get(path),rows=Array.isArray(raw)?raw:raw.items??raw.data;expect(Array.isArray(rows),'Known audit collection envelope '+path).toBe(true);expect(rows.filter((r:any)=>owns.some((o:any)=>o.kind===kind&&String(o.id)===String(r.id))),'Temporary '+kind+' removed').toEqual([]);}
 for(const [kind,path]of [['expense','/accounting/expenses'],['expense-category','/accounting/expense-categories']]){const raw=await qa.get(path),rows=Array.isArray(raw)?raw:raw.items??raw.data;expect(Array.isArray(rows),'Known audit collection envelope '+path).toBe(true);expect(rows.filter((r:any)=>owns.some((o:any)=>o.kind===kind&&String(o.id)===String(r.id))),'Temporary '+kind+' removed').toEqual([]);}
 const batches=await qa.get('/inventory/expiry-batches');const ownBatches=batches.batches.filter((b:any)=>/^QA-P3-/i.test(b.batch_number));expect(ownBatches.every((b:any)=>Number(b.current_quantity)===0)).toBe(true);await qa.save('depleted-disposal-history-batches',ownBatches);
 for(const own of owns.filter((x:any)=>x.kind==='loyalty-customer')){const c=await qa.get('/customers/'+own.id);expect(c.status).toBe('inactive');expect(c.customer_group_id??c.customerGroupId??null).toBeNull();}
 const templateState=JSON.parse(readFileSync('test-results/nov28-template-recovery.json','utf8'));expect(templateState.restored).toBe(true);const template=await qa.get('/settings/document-template');for(const key of ['template_name','primary_color','font_family','header_note','footer_note','show_watermark','layout_mode','canvas_layout'])expect(template[key]).toEqual(templateState.baseline[key]);
 const expectedPath='test-results/nov28-final-baselines.json';if(existsSync(expectedPath)){const expected=JSON.parse(readFileSync(expectedPath,'utf8'));expect(await qa.get('/customers/loyalty/settings')).toEqual(expected.loyalty);const reorder=await qa.get('/purchasing/auto-reorder/settings');for(const [key,value]of Object.entries(expected.reorder))expect(reorder[key]).toEqual(value);await qa.save('final-reorder-settings-and-retained-run-history',reorder);}
 const fonts=await qa.get('/settings/fonts');expect([1,2,15,16].every(id=>fonts.some((f:any)=>Number(f.id)===id))).toBe(true);
 await qa.save('final-safe-state',{catalogueFixtures:ledger.length,allOwnedProductsArchived:true,allOwnedArchivedStockZero:true,canonicalAllBranchBaselineMatches:true,ownedLotsRemaining:0,temporaryRolesStationsGroupsSchedulesRemaining:0,templateRestored:true,retainedFontIds:fonts.map((f:any)=>f.id),checks,financialHistory:'Synthetic QA invoices, sales, receipt/adjustment/transfer history retained for audit; no external delivery requested.'});
});
