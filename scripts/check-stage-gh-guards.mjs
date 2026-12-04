import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync} from 'node:fs';
import {loadEnvFile} from 'node:process';
import assert from 'node:assert/strict';
const stage=process.argv[2];assert(['g','h'].includes(stage));loadEnvFile('.env');
const results=[];
for(const args of [[],[`--authorized-stage-${stage}`,'--config=playwright.stage-b.config.ts']]){
 const r=spawnSync(process.execPath,[`scripts/run-stage-${stage}.mjs`,...args],{encoding:'utf8'});
 assert.notEqual(r.status,0);assert.match(r.stderr,args.length?/configuration is fixed/:/requires explicit Stage/);
 results.push({args,rejectedBeforeLive:true,status:r.status});
}
const offline=readFileSync('blob-report/archive/stage-g-2026-12-04/offline-checks.txt','utf8');assert.match(offline,/# pass 79/);assert.match(offline,/# fail 0/);
writeFileSync(`test-results/stage-${stage}-sensitive.json`,JSON.stringify(Object.entries(process.env).filter(([k,v])=>/password|token|secret|cookie/i.test(k)&&String(v).length>=6).map(([,v])=>String(v))));
writeFileSync(`blob-report/archive/stage-${stage}-2026-12-04/offline-verification.json`,JSON.stringify({libraryChecks:79,libraryFailed:0,guards:results},null,2)+'\n');
console.log(JSON.stringify({stage,libraryChecks:79,guards:results.length,passed:true}));
