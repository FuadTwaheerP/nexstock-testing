// Validate the Stage A handoff offline. Does not run any application test.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {createHash} from 'node:crypto';
const json=p=>JSON.parse(readFileSync(p,'utf8'));
const root='docs/stage-a-2026-11-29',model=json('data/stage-a-2026-11-29-register.json'),audit=json('data/stage-a-2026-11-29-audit.json');
assert.equal(model.authorizedStage,'A only');assert.equal(model.nextStageAuthorized,false);assert.equal(model.allFeaturePhasesInScope,true);
assert.equal(model.rows.length,177);assert.equal(new Set(model.rows.map(r=>r.id)).size,177);
assert.deepEqual([1,2,3].map(p=>model.rows.filter(r=>r.phase===p).length),[51,65,61]);
assert.ok(model.rows.every(r=>r.launchScope.startsWith('IN SCOPE')&&r.freshApplicationResult==='NOT EXECUTED in Stage A'&&r.plannedStages.length&&r.automationCollections.length));
for(const row of model.rows){assert.ok(['PLANNED','PARTIAL','BLOCKED','SKIPPED','CONTENT-PENDING'].includes(row.disposition));for(const file of row.historicalReferences)assert.ok(existsSync(file),file);}
assert.deepEqual(model.rows.filter(r=>r.disposition==='SKIPPED').map(r=>r.id).sort(),['F27-c','F27-d']);
assert.equal(model.historicalExclusions.length,11);assert.ok(model.historicalExclusions.some(r=>r.id==='P2-CN-004'));
assert.equal(audit.collection.length,64);assert.equal(audit.collection.filter(c=>c.outcome==='COLLECTION PASS').length,58);
assert.equal(audit.collection.filter(c=>c.outcome==='NOT IMPLEMENTED').length,6);assert.equal(audit.collection.filter(c=>c.outcome==='COLLECTION FAIL').length,0);
assert.ok(audit.collection.filter(c=>c.phase===1).every(c=>c.foreignPhaseCases===0));
assert.equal(audit.localChecks.tests,79);assert.equal(audit.localChecks.pass,79);assert.equal(audit.localChecks.fail,0);
assert.equal(audit.liveTestsExecuted,0);assert.equal(audit.applicationRequestsMade,0);assert.equal(audit.browsersStarted,0);assert.equal(audit.liveJournalUnchanged,true);
for(const source of audit.sources){const sha=createHash('sha256').update(readFileSync(source.path)).digest('hex');assert.equal(sha,source.sha256,'Historical source changed: '+source.path);}
let links=0;
for(const name of readdirSync(root).filter(n=>n.endsWith('.md'))){
 const path=resolve(root,name),text=readFileSync(path,'utf8');
 assert.ok(!/eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}/.test(text),'JWT in '+name);
 for(const match of text.matchAll(/\]\(([^)]+)\)/g)){const target=match[1];if(/^(?:https?:|#)/.test(target))continue;assert.ok(existsSync(resolve(dirname(path),target)),name+' broken link '+target);links++;}
}
const bugs=readFileSync(root+'/AUTOMATION-ISSUES.md','utf8'),fields=['Title','Environment','Priority','Step-by-step','Expected Result','Actual Result','Attachment','Comment'];
const blocks=bugs.split(/^## A-AUTO-/m).slice(1);assert.equal(blocks.length,1);
for(const b of blocks){assert.deepEqual([...b.matchAll(/^### (.+)$/gm)].map(m=>m[1]),fields);assert.match(b,/^1\. /m);assert.ok(b.endsWith('---\n\n'));}
const register=readFileSync(root+'/REQUIREMENT-REGISTER.md','utf8');assert.equal((register.match(/^\| F\d\d-/gm)||[]).length,177);
const result={verified:true,date:'29 November 2026',requirements:177,featurePhaseCounts:[51,65,61],populatedCollectionSelections:58,emptyCapabilities:6,localChecksPassed:79,automationCorrections:1,newApplicationBugs:0,liveTests:0,documentLinksVerified:links,sourceFingerprintsVerified:audit.sources.length};
writeFileSync('data/stage-a-2026-11-29-verification.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
