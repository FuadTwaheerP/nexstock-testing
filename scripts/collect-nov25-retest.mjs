// Collection only: never starts authentication or a browser, so safe during a live run.
import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
const modules=['dashboard','products','transfers','stock-counts','shelf-life','pos','order-queue','invoicing','purchase-orders','goods-receipts','bills-payable','customers','reports','custom-reports','document-design','roles','integrations','hardware','help'];
const root=resolve('blob-report/archive/retest-2026-11-25/compile');mkdirSync(root,{recursive:true});
const collection=[];
for(const module of modules){
 const stage=join(root,module);mkdirSync(stage,{recursive:true});
 const result=spawnSync(process.execPath,['node_modules/playwright/cli.js','test','--config=playwright.phase3.config.ts','--list','--grep','NOV25'],{env:{...process.env,PHASE3_MODULE:module,PHASE3_STAGE:stage},encoding:'utf8'});
 writeFileSync(join(stage,'collection.log'),result.stdout+result.stderr);
 collection.push({module,exit:result.status,total:result.stdout.match(/Total:.*$/m)?.[0]});
 if(result.status)throw new Error('Collection failed: '+module+'\n'+result.stdout+result.stderr);
}
writeFileSync(join(root,'collection.json'),JSON.stringify(collection,null,2)+'\n');
console.log(JSON.stringify(collection));
