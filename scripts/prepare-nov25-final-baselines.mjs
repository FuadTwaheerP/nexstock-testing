import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
const index=JSON.parse(readFileSync('blob-report/archive/retest-2026-11-25/execution-index.json','utf8'));
const attachment=(module,name)=>{const a=index.cases.filter(c=>c.module===module).flatMap(c=>c.attachments).find(a=>a.name===name);assert.ok(a?.json,'Missing captured baseline '+module+' '+name);return a.json;};
const loyalty=attachment('customers','loyalty-settings-baseline'),reorder=attachment('purchase-orders','reorder-settings-baseline');
assert.equal(typeof loyalty.enabled,'boolean');assert.equal(typeof reorder.enabled,'boolean');assert.equal(typeof reorder.runTime,'string');
writeFileSync('test-results/nov25-final-baselines.json',JSON.stringify({loyalty,reorder:{enabled:reorder.enabled,runTime:reorder.runTime}},null,2));
console.log('Prepared editable configuration baselines; retained run timestamps are audit history.');
