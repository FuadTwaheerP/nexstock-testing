import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync, createWriteStream, cpSync, openSync, closeSync, unlinkSync } from 'node:fs';
import { resolve, join } from 'node:path';

// Phase 3 workers share authentication, pacing and recovery ledgers across modules.
// Refuse concurrent live runs rather than corrupting those shared ownership records.
mkdirSync('test-results',{recursive:true});
const lockPath=resolve('test-results/phase3-live-run.lock');
let locked=false;
for(let attempt=0;attempt<2&&!locked;attempt++){
 try{const fd=openSync(lockPath,'wx');writeFileSync(fd,JSON.stringify({pid:process.pid,module:process.argv[2],started:new Date().toISOString()}));closeSync(fd);locked=true;}
 catch(error){if(error.code!=='EEXIST')throw error;const owner=JSON.parse(readFileSync(lockPath,'utf8'));let alive=true;try{process.kill(owner.pid,0);}catch(e){if(e.code==='ESRCH')alive=false;else if(e.code!=='EPERM')throw e;}if(alive)throw new Error('Another live Phase 3 module already owns the shared QA state: '+owner.module+' (PID '+owner.pid+'). Wait for it to finish.');unlinkSync(lockPath);}
}
if(!locked)throw new Error('Could not acquire the exclusive Phase 3 run lock');
process.on('exit',()=>{if(existsSync(lockPath)&&JSON.parse(readFileSync(lockPath,'utf8')).pid===process.pid)unlinkSync(lockPath);});

const plan = JSON.parse(readFileSync('data/phase3-plan.json','utf8'));
const name = process.argv[2];
if (!plan.modules.some(m=>m.slug===name)) throw new Error('Choose: '+plan.modules.map(m=>m.slug).join(', '));
const parent = resolve(process.env.PHASE3_ARCHIVE_ROOT || 'blob-report/archive/phase3-2026-11-17'); mkdirSync(parent,{recursive:true}); mkdirSync('test-results',{recursive:true});
let attempt=1; while(existsSync(join(parent,`${name}-${attempt}`))) attempt++;
const stage=join(parent,`${name}-${attempt}`); mkdirSync(stage);
const args=['node_modules/playwright/cli.js','test','--config=playwright.phase3.config.ts',...process.argv.slice(3)];
const meta={module:name,attempt,started:new Date().toISOString(),stage,args,scope:'Phase 3 QA company only; no external payments/email, no existing-staff credential changes'};
writeFileSync(join(stage,'execution.json'),JSON.stringify(meta,null,2));
console.log('PHASE3_EVIDENCE='+stage);
const log=createWriteStream(join(stage,'console.log'));
const child=spawn(process.execPath,args,{env:{...process.env,PHASE3_MODULE:name,PHASE3_STAGE:stage},stdio:['ignore','pipe','pipe']});
for(const stream of [child.stdout,child.stderr]) stream.on('data',d=>{process.stdout.write(d);log.write(d);});
const code=await new Promise((done,reject)=>{child.on('close',done);child.on('error',reject);});
await new Promise(done=>log.end(done));
meta.finished=new Date().toISOString();meta.exitCode=code;
writeFileSync(join(stage,'execution.json'),JSON.stringify(meta,null,2));
if(existsSync('test-results/phase3-journal.json')&&JSON.parse(readFileSync('test-results/phase3-journal.json','utf8')).stage===stage) cpSync('test-results/phase3-journal.json',join(stage,'safe-journal.json'));
if(existsSync(join(stage,'results.json'))) console.log('PHASE3_STATS='+JSON.stringify(JSON.parse(readFileSync(join(stage,'results.json'),'utf8')).stats));
process.exitCode=Number(code??1);
