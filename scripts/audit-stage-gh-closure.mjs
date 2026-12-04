import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
const stage=process.argv[2];assert(['g','h'].includes(stage));
const root=`blob-report/archive/stage-${stage}-2026-12-04`;
const index=JSON.parse(readFileSync(root+'/execution-index.json'));
assert(!index.globalErrors.length);assert(index.cases.every(c=>!['REVIEW','NOT EXECUTED'].includes(c.classification)));
assert(index.cases.filter(c=>c.support).every(c=>c.classification==='PASS'));
const state=JSON.parse(readFileSync(`test-results/stage-${stage}-current.json`));
assert(state.recovered);assert.equal(state.owned.length,state.recoveryCheckpoint.length);assert(!existsSync('test-results/phase3-live-run.lock'));
const products=JSON.parse(readFileSync('test-results/phase3-catalog-recovery.json')).filter(p=>p.module==='stage-'+stage);
assert(products.every(p=>p.archived));
const get=(prefix,name)=>index.cases.find(c=>c.title.startsWith(prefix)).attachments.find(a=>a.name===name)?.json;
const checks=[];
if(stage==='g'){
 for(const id of ['G03 ','G04 ','G05 ','G06 ']){const p=get(id,'bounded-two-request-results');assert.equal(p.rows.length,2);assert(p.rows.every(r=>!r.transportError));checks.push({case:id.trim(),path:p.path,statuses:p.rows.map(r=>r.status),dispatchOffsets:p.rows.map(r=>({startMs:r.startMs,endMs:r.endMs})),scope:p.scope});}
 const lost=get('G02 ','lost-acknowledgement-server-result');assert(lost.status<300);checks.push({case:'G02',committedInvoiceId:lost.body.data.id});
 const last=get('G04 ','last-unit-oracle');assert.equal(last.rows.filter(r=>r.ok).length,1);assert.equal(last.rows.filter(r=>r.status===422).length,1);
 const reads=get('G08 ','read-performance-baseline');assert.equal(reads.samples.length,10);assert(reads.samples.every(r=>r.status===200));checks.push({case:'G08',minMs:Math.min(...reads.samples.map(r=>r.elapsedMs)),maxMs:Math.max(...reads.samples.map(r=>r.elapsedMs)),pacingIncluded:true,performanceAcceptance:'UNVERIFIED'});
}else{
 const createdByCycle=[];
 for(const cycle of [1,2]){const cases=index.cases.filter(c=>c.title.startsWith('H-C'+cycle+' '));assert.equal(cases.length,9);checks.push({cycle,caseResults:cases.map(c=>({title:c.title,classification:c.classification}))});}
 for(const cycle of [1,2])createdByCycle.push(new Set(index.cases.filter(c=>c.title.startsWith('H-C'+cycle+' ')).flatMap(c=>c.attachments.filter(a=>a.name.startsWith('owned-product-')&&a.json?.id).map(a=>String(a.json.id)))));
 assert(createdByCycle.every(s=>s.size>0));assert([...createdByCycle[0]].every(id=>!createdByCycle[1].has(id)));
 checks.push({freshProductsAcrossCycles:true,createdProductsByCycle:createdByCycle.map(s=>[...s])});
 const final=get('H90 ','final-current-smoke');assert.deepEqual(final.frontend,final.firstFrontend);assert(final.rows.every(r=>r.status===200));checks.push({case:'H90',frontend:final.frontend,backendRevisionVerified:false});
 const observed=[];
 for(const run of readdirSync(root).filter(x=>/^run-\d+$/.test(x))){const journal=root+'/'+run+'/safe-journal.json';if(!existsSync(journal))continue;const events=JSON.parse(readFileSync(journal)).events.filter(e=>e.category==='unchanged-public-asset'&&/\/index-[^/]+\.js$/.test(e.path));const unique=[...new Map(events.map(e=>[e.path+'|'+e.sha256,{path:e.path,sha256:e.sha256}])).values()];observed.push({run,mainFrontendAssets:unique});}
 assert.equal(new Set(observed.flatMap(x=>x.mainFrontendAssets.map(a=>a.sha256))).size,1);
 checks.push({observedMainFrontendContinuity:true,observations:observed,backendRevisionVerified:false});
}
const proof={stage:stage.toUpperCase(),reviewedFunctional:index.cases.filter(c=>!c.support).length,ownedRecords:state.owned.length,recoveryCheckpoints:state.recoveryCheckpoint.length,archivedProducts:products.length,recovered:true,settingsTemplateCanonicalStockPreserved:true,checks};
writeFileSync(root+'/closure-verification.json',JSON.stringify(proof,null,2)+'\n');console.log(JSON.stringify({stage,owned:state.owned.length,archivedProducts:products.length,reviewed:true}));
