// Stage A is offline only: collection (--list), local guard tests and file checks.
// This script never starts a browser, authenticates, or calls an application API.
import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,existsSync,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import {loadEnvFile} from 'node:process';

const root='blob-report/archive/stage-a-2026-11-29';
mkdirSync(root,{recursive:true});
const scrub=s=>String(s||'').replace(/eyJ[\w-]+\.[\w-]+\.[\w-]+/g,'[REDACTED JWT]').replace(/(authorization:|cookie:)[^\n]*/gi,'$1 [REDACTED]');
const filesBefore=existsSync('test-results/phase3-journal.json')?createHash('sha256').update(readFileSync('test-results/phase3-journal.json')).digest('hex'):null;
const phase1=['chromium-onboarding','chromium-products','chromium-stores','chromium-adjustments','chromium-pos','chromium-invoicing','chromium-suppliers','chromium-customers','chromium-security','chromium-hardware','chromium-settings','chromium-help'];
const capabilities=['chromium-smoke','firefox-smoke','webkit-smoke','mobile-smoke','api-read','api-write'];
const jobs=[...phase1.map(project=>({id:project,config:'playwright.config.ts',project,phase:1})),...capabilities.map(project=>({id:project,config:'playwright.config.ts',project,capability:true})),...JSON.parse(readFileSync('data/phase2-plan.json')).modules.map(m=>({id:'phase2-'+m.slug,config:'playwright.phase2.config.ts',phase:2,module:m.slug})),...JSON.parse(readFileSync('data/phase3-plan.json')).modules.map(m=>({id:'phase3-'+m.slug,config:'playwright.phase3.config.ts',phase:3,module:m.slug}))];
const results=[];
for(const [i,job]of jobs.entries()){
 const stage=resolve(root,'collection',job.id);mkdirSync(stage,{recursive:true});
 const args=['node_modules/playwright/cli.js','test','--config='+job.config,'--list','--reporter=json','--output='+join(stage,'unused-artifacts'),...(job.project?['--project='+job.project]:[])];
 const env={...process.env,...(job.module?{['PHASE'+job.phase+'_MODULE']:job.module,['PHASE'+job.phase+'_STAGE']:stage}:{})};
 const r=spawnSync(process.execPath,args,{env,encoding:'utf8',timeout:60000,maxBuffer:25*1024*1024});
 let parsed;try{parsed=JSON.parse(r.stdout);}catch{}
 const cases=[];const walk=s=>{for(const spec of s.specs||[])for(const t of spec.tests||[])cases.push({file:spec.file.replaceAll('\\','/'),title:spec.title,project:t.projectName});for(const child of s.suites||[])walk(child);};if(parsed)walk(parsed);
 const errors=(parsed?.errors||[]).map(e=>scrub(e.message));
 const foreign=job.phase===1?cases.filter(c=>!c.file.startsWith('phase1/')):[];
 const emptyCapability=job.capability&&cases.length===0&&errors.every(e=>/No tests found/.test(e));
 const outcome=emptyCapability?'NOT IMPLEMENTED':r.status===0&&parsed&&cases.length&&!errors.length&&!foreign.length?'COLLECTION PASS':'COLLECTION FAIL';
 const row={...job,outcome,exit:r.status,totalCollected:cases.length,foreignPhaseCases:foreign.length,errors,cases};
 writeFileSync(join(stage,'collection-summary.json'),JSON.stringify(row,null,2)+'\n');results.push(row);
 if((i+1)%10===0)console.log('Offline collection '+(i+1)+'/'+jobs.length);
}
const checks=readdirSync('checks').filter(f=>f.endsWith('.test.mjs')).map(f=>'checks/'+f);
const local=spawnSync(process.execPath,['--test',...checks],{encoding:'utf8',timeout:60000,maxBuffer:10*1024*1024});
writeFileSync(join(root,'offline-checks.txt'),scrub(local.stdout+local.stderr));
const count=label=>Number(local.stdout.match(new RegExp('^# '+label+' (\\d+)$','m'))?.[1]||0);
const guard={exit:local.status,tests:count('tests'),pass:count('pass'),fail:count('fail'),skipped:count('skipped'),cancelled:count('cancelled'),command:['node','--test',...checks].join(' ')};
if(existsSync('.env'))loadEnvFile('.env');
const configured=k=>Boolean(process.env[k]?.trim());
const envInventory={target:process.env.BASE_URL?new URL(process.env.BASE_URL).origin+new URL(process.env.BASE_URL).pathname:null,targetEnvironment:process.env.TARGET_ENV||null,qaCompany:process.env.PRODUCT_TEST_COMPANY||null,qaCredentialsConfigured:configured('PRODUCT_TEST_EMAIL')&&configured('PRODUCT_TEST_PASSWORD'),allowlistedTarget:process.env.BASE_URL?(process.env.ALLOWED_ORIGINS||'').split(',').map(x=>x.trim()).includes(new URL(process.env.BASE_URL).origin):false,disposableAccountOptIn:process.env.PRODUCT_TEST_ACCOUNT_DISPOSABLE==='true',productionModuleOptIn:process.env.ALLOW_PRODUCTION_PRODUCT_TESTS==='true',onboardingCredentialsConfigured:configured('ONBOARDING_EMAIL')&&configured('ONBOARDING_PASSWORD'),isolatedSecurityHandoffConfigured:process.env.SECURITY_INTERACTIVE_HANDOFF==='true'&&configured('SECURITY_HANDOFF_EMAIL'),pinProvisionedFlag:process.env.SECURITY_PIN_PROVISIONED==='true',backendAuditFileAvailable:configured('SECURITY_BCRYPT_AUDIT_PATH')&&existsSync(process.env.SECURITY_BCRYPT_AUDIT_PATH),credentialsValidatedLive:false};
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const evidence=['docs/FEATURES.md','data/feature-matrix.json','data/phase3-plan.json','data/phase3-review.json','docs/release-verification-2026-11-04/README.md','docs/release-verification-2026-11-12/README.md','docs/final-mvp-2026-11-13/README.md',...['19','24','25','28'].map(d=>'data/retest-2026-11-'+d+'-review.json')];
const unchangedJournal=filesBefore===(existsSync('test-results/phase3-journal.json')?hash('test-results/phase3-journal.json'):null);
const out={date:'29 November 2026',scope:'Stage A only; offline collection and repository checks',liveTestsExecuted:0,browsersStarted:0,applicationRequestsMade:0,liveJournalUnchanged:unchangedJournal,environmentInventory:envInventory,localChecks:guard,collection:results,sources:evidence.map(path=>({path,sha256:hash(path)})),automationCorrections:[{id:'A-AUTO-001',problem:'Original Phase 1 module globs also matched later-phase modules. Before correction, chromium-products collected 27 cases, including 6 Phase 3 cases.',fix:'Every original project now excludes phase2/phase3 directories; dedicated configurations retain their own projects.',status:results.filter(r=>r.phase===1).every(r=>r.outcome==='COLLECTION PASS'&&!r.foreignPhaseCases)?'VERIFIED OFFLINE':'FAIL'}]};
writeFileSync('data/stage-a-2026-11-29-audit.json',JSON.stringify(out,null,2)+'\n');
console.log(JSON.stringify({collections:results.length,passed:results.filter(r=>r.outcome==='COLLECTION PASS').length,missingCapabilities:results.filter(r=>r.outcome==='NOT IMPLEMENTED').map(r=>r.id),failures:results.filter(r=>r.outcome==='COLLECTION FAIL').map(r=>({id:r.id,errors:r.errors})),localChecks:guard,liveJournalUnchanged:unchangedJournal}));
if(results.some(r=>r.outcome==='COLLECTION FAIL')||local.status!==0||!unchangedJournal)process.exitCode=1;
