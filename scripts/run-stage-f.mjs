// Dedicated serial Stage F runner. Never dispatches Stage G-H or broad phase suites.
import {spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync,existsSync,openSync,closeSync,unlinkSync,createWriteStream,copyFileSync,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {loadEnvFile} from 'node:process';
if(existsSync('.env'))loadEnvFile('.env');
if(process.argv.slice(2).some(a=>a==='-c'||a.startsWith('--config')))throw new Error('Stage F configuration is fixed; selecting another stage/configuration is forbidden.');
const list=process.argv.includes('--list');
if(!list&&!process.argv.includes('--authorized-stage-f'))throw new Error('Stage F live execution requires explicit Stage F authorization. Add --authorized-stage-f only when authorized. --list is offline.');
const root=resolve('blob-report/archive/stage-f-2026-12-04');mkdirSync(root,{recursive:true});mkdirSync('test-results',{recursive:true});
const lock=resolve('test-results/phase3-live-run.lock');let locked=false;
if(!list){
 for(let i=0;i<2&&!locked;i++)try{const fd=openSync(lock,'wx');writeFileSync(fd,JSON.stringify({pid:process.pid,module:'stage-f',started:new Date().toISOString()}));closeSync(fd);locked=true;}catch(e){if(e.code!=='EEXIST')throw e;const owner=JSON.parse(readFileSync(lock));let alive=true;try{process.kill(owner.pid,0);}catch(x){if(x.code==='ESRCH')alive=false;else if(x.code!=='EPERM')throw x;}if(alive)throw new Error('Another live QA runner owns the shared state; wait for it to finish.');unlinkSync(lock);}
 process.on('exit',()=>{if(locked&&existsSync(lock)&&JSON.parse(readFileSync(lock)).pid===process.pid)unlinkSync(lock);});
}
let n=1;while(existsSync(join(root,'run-'+n)))n++;
const stage=list?join(root,'collection'):join(root,'run-'+n);mkdirSync(stage,{recursive:true});
const args=['node_modules/playwright/cli.js','test','--config=playwright.stage-f.config.ts',...process.argv.slice(2).filter(a=>a!=='--authorized-stage-f')];
const env={...process.env,STAGE_F_RUN_DIR:stage,PHASE3_STAGE:stage,PHASE3_MODULE:'stage-f',PHASE3_ARCHIVE_ROOT:root,PHASE3_DOCS_ROOT:'docs/stage-f-2026-12-04',PHASE3_TEST_DATE:'4 December 2026'};
if(!list)writeFileSync(join(stage,'execution.json'),JSON.stringify({stage:'Stage F jobs delivery recovery only',started:new Date().toISOString(),browser:'Chromium',scope:'Existing production QA company; scheduled jobs, controlled delivery prerequisites and isolated recovery scope; synthetic tender, no real payment/delivery/security mutation or later stages'},null,2));
if(!list){const files=[...readdirSync('tests/stage-f').filter(n=>n.endsWith('.ts')).map(n=>'tests/stage-f/'+n),'playwright.stage-f.config.ts','playwright.config.ts','scripts/run-stage-f.mjs'];writeFileSync(join(stage,'source-manifest.json'),JSON.stringify({capturedAt:new Date().toISOString(),node:process.versions.node,files:files.map(path=>({path,sha256:createHash('sha256').update(readFileSync(path)).digest('hex')})),scope:'QA runner/config/journey source at launch; not backend deployment provenance'},null,2));}

const log=createWriteStream(join(stage,'console.log'));
const child=spawn(process.execPath,args,{env,stdio:['ignore','pipe','pipe']});for(const stream of [child.stdout,child.stderr])stream.on('data',d=>{log.write(d);process.stdout.write(d);});
const code=await new Promise((done,reject)=>{child.on('close',done);child.on('error',reject);});await new Promise(done=>log.end(done));
if(!list&&existsSync('test-results/phase3-journal.json'))copyFileSync('test-results/phase3-journal.json',join(stage,'safe-journal.json'));
if(!list&&existsSync(join(stage,'results.json'))){
 const data=JSON.parse(readFileSync(join(stage,'results.json'))),cases=[];
 const secrets=Object.entries(env).filter(([k,v])=>/password|token|secret|cookie/i.test(k)&&String(v).length>=6).map(([,v])=>String(v));if(existsSync('test-results/stage-f-sensitive.json'))secrets.push(...JSON.parse(readFileSync('test-results/stage-f-sensitive.json')));
 const redact=value=>{let s=String(value||'').replace(/eyJ[\w-]+\.[\w-]+\.[\w-]+/g,'[REDACTED JWT]').replace(/(authorization:|cookie:)[^\n]*/gi,'$1 [REDACTED]');for(const secret of secrets)s=s.split(secret).join('[REDACTED]');return s;};
 const walk=s=>{for(const spec of s.specs||[])for(const test of spec.tests||[])cases.push({title:spec.title,file:spec.file,project:test.projectName,status:test.results?.at(-1)?.status,annotations:test.annotations,errors:(test.results?.at(-1)?.errors||[]).map(e=>redact(e.message))});for(const c of s.suites||[])walk(c);};walk(data);
 writeFileSync(join(stage,'execution-summary.json'),JSON.stringify({stats:data.stats,cases,errors:(data.errors||[]).map(e=>redact(e.message))},null,2)+'\n');
}
console.log('STAGE_F_RESULT='+JSON.stringify({directory:stage,exit:code,listOnly:list}));process.exitCode=Number(code??1);
