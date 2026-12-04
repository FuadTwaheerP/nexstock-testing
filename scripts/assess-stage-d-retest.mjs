import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,readdirSync,existsSync,mkdirSync,unlinkSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {loadEnvFile} from 'node:process';
if(existsSync('.env'))loadEnvFile('.env');
const root='blob-report/archive/stage-d-retest-2026-12-01',out='docs/stage-d-retest-2026-12-01';mkdirSync(out,{recursive:true});
const secrets=existsSync('test-results/stage-d-retest-sensitive.json')?JSON.parse(readFileSync('test-results/stage-d-retest-sensitive.json')):[];
secrets.push(...Object.entries(process.env).filter(([k,v])=>/password|token|secret|cookie/i.test(k)&&String(v).length>=6).map(([,v])=>String(v)));
const clean=s=>secrets.reduce((text,secret)=>text.split(secret).join('[REDACTED]'),String(s||'')).replace(/\x1b\[[0-9;]*m/g,'').replace(/eyJ[\w-]+\.[\w-]+\.[\w-]+/g,'[REDACTED JWT]').replace(/(authorization:|cookie:)[^\n]*/gi,'$1 [REDACTED]');
const flatten=result=>{const rows=[];const walk=s=>{for(const spec of s.specs||[])for(const t of spec.tests||[])rows.push({key:[spec.file,spec.title,t.projectName].join('|'),file:spec.file,title:spec.title,project:t.projectName,annotations:t.annotations||[],result:t.results?.at(-1)});for(const child of s.suites||[])walk(child);};walk(result);return rows;};
const latest=new Map();let lastStage,globalErrors=[];
for(const stage of readdirSync(root).filter(n=>/^run-\d+$/.test(n)).sort((a,b)=>Number(a.split('-')[1])-Number(b.split('-')[1]))){const path=join(root,stage,'results.json');if(!existsSync(path))continue;const data=JSON.parse(readFileSync(path));for(const c of flatten(data))if(c.result)latest.set(c.key,{...c,stage:resolve(root,stage)});lastStage=stage;globalErrors=(data.errors||[]).map(e=>clean(e.message));}
const collected=flatten(JSON.parse(readFileSync(join(root,'collection/results.json'))));
const cases=collected.map(c=>{const found=latest.get(c.key);if(!found)return{...c,classification:'NOT EXECUTED'};const errors=(found.result.errors||[]).map(e=>clean(e.message));const blocked=found.annotations.some(a=>a.type==='blocked')||errors.some(e=>e.startsWith('Error: [BLOCKED]'));const app=errors.some(e=>/^Error: \[RDF-/.test(e));return{key:c.key,file:c.file,title:c.title,project:c.project,stage:found.stage,rawStatus:found.result.status,support:/^(?:SUPPORT|DISCOVERY)/.test(c.title),classification:blocked?'BLOCKED':app?'APPLICATION FAIL':errors.length?'REVIEW':found.result.status!=='passed'?'NOT EXECUTED':found.annotations.some(a=>a.type==='partial-coverage')?'PARTIAL':'PASS',errors,annotations:found.annotations,attachments:(found.result.attachments||[]).map(a=>({name:a.name,path:a.path,...(a.contentType==='application/json'&&(a.body||a.path&&existsSync(a.path))?{json:a.body?JSON.parse(Buffer.from(a.body,'base64').toString()):JSON.parse(readFileSync(a.path))}:{})}))};});
const index={generated:new Date().toISOString(),lastStage,collected:collected.length,executed:cases.filter(c=>c.stage).length,globalErrors,cases};writeFileSync(join(root,'execution-index.json'),JSON.stringify(index,null,2)+'\n');
console.log(JSON.stringify({collected:index.collected,executed:index.executed,counts:Object.fromEntries([...new Set(cases.map(c=>c.classification))].map(k=>[k,cases.filter(c=>c.classification===k).length])),review:cases.filter(c=>c.classification==='REVIEW').map(c=>({title:c.title,errors:c.errors.map(e=>e.slice(0,700))}))}));

