// Reconcile historical evidence into a future-execution checklist, never a live verdict.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
const out='docs/stage-a-2026-11-29';mkdirSync(out,{recursive:true});
const json=p=>JSON.parse(readFileSync(p,'utf8'));
const audit=json('data/stage-a-2026-11-29-audit.json');
assert.equal(audit.liveTestsExecuted,0);assert.equal(audit.localChecks.exit,0);assert.equal(audit.liveJournalUnchanged,true);
assert.ok(audit.collection.every(c=>c.outcome!=='COLLECTION FAIL'));
const matrix=json('data/feature-matrix.json'),p3=json('data/phase3-plan.json'),p2=json('data/phase2-plan.json');
const reviews=['19','24','25','28'].map(d=>({date:'2026-11-'+d,path:'data/retest-2026-11-'+d+'-review.json'}));
const latest={};for(const source of reviews){const r=json(source.path);assert.equal(r.reviewComplete,true);for(const [id,t]of Object.entries({...r.tickets,...r.newTickets}))latest[id]={...t,date:source.date,source:source.path};}
// Closure of the specific Canvas text regression resolves that original ticket's
// stated remaining defect, not every possible Canvas layout or permission path.
if(latest['RET-CANVAS-001']?.status==='PASS')latest['P3-DOC-001']={...latest['RET-CANVAS-001'],detail:'Original Canvas capability passed on 25-26 Nov; its remaining customer-text regression passed on 28 Nov. Other layout/font boundaries are not recertified.'};
const baseline3={};for(const line of readFileSync('docs/phase3/REQUIREMENT-STATUS.md','utf8').split('\n'))if(line.startsWith('| F')){const c=line.split('|').slice(1,-1).map(x=>x.trim());baseline3[c[0]]={status:c[2].replaceAll('*',''),detail:c[3],ticketIds:c[4].match(/(?:P3|P2|RET|MVP)-[A-Z0-9]+-\d+/g)||[]};}
const phases3=p3.modules.flatMap(m=>m.requirements.map(r=>({...r,module:m.title,slug:m.slug})));
const all=[...matrix.map(r=>({...r})),...phases3.filter(r=>!matrix.some(x=>x.id===r.id)).map(r=>({id:r.id,module:r.module,feature:r.title,phase:3,status:'Nested requirement; see Phase 3 plan'}))];
assert.equal(all.length,177);assert.equal(new Set(all.map(r=>r.id)).size,177);
const exclusionMap={
 'P2-DASH-001':['F01-a'],'P2-DASH-002':['F01-b'],'P2-REG-001':['F09-b'],'P2-REG-002':['F09-d'],
 'P2-CN-003':['F13-c'],'P2-CN-004':['F13-d'],'P2-GRN-003':['F16-a','F16-b','F16-c','F16-d'],
 'P2-REP-001':['F20-a'],'P2-REP-004':['F20-e'],'P2-REP-006':['F20-f'],'P2-DOC-001':['F22-a']};
const exclusionDetails={
 'P2-DASH-001':'Original dashboard profit/net-margin KPI scope; later margin reports do not independently certify these cards.',
 'P2-DASH-002':'Original dashboard daily/weekly/monthly period scope; later comparison controls overlap but no exact ticket closure is recorded.',
 'P2-REG-001':'Cash in/out workflow has no documented closure.',
 'P2-REG-002':'Shift X/Z reports have no documented closure.',
 'P2-CN-003':'Original linked-credit restock/location choice is not closed by the standalone-credit return-reason test.',
 'P2-CN-004':'Record-only refunds passed; invoice-credit allocation and refund method/date history are not certified.',
 'P2-GRN-003':'Separate no-PO supplier GRN with only supplier/product/quantity mandatory; PO lot receipt is not this workflow.',
 'P2-REP-001':'Standard sales custom-date/cashier/payment filters are not closed by the separate custom report builder.',
 'P2-REP-004':'Standard VAT/fiscal report has no documented closure.',
 'P2-REP-006':'CSV and specific document PDFs do not certify PDF exports of all standard reports.',
 'P2-DOC-001':'Secondary brand colour has no documented closure; primary colour/contrast/Canvas fixes do not close it.'};
const notes={
 F01:'Dashboard comparison passed in Nov; original profit/period exclusions and all financial boundary cases need targeted revalidation.',
 F02:'Product, bundle, serial and inherited-field evidence exists; repeat relevant validation, persistence and boundary controls on the release build.',
 F03:'Branch balances/lifecycle have scoped evidence; assigned-user enforcement and all financial comparison boundaries are incomplete.',
 F04:'Controlled adjustment arithmetic/history and multi-item voucher evidence exists; independently reconcile stock and valuation.',
 F05:'Stage PDFs, receipt loss quantities and bounded dispute race passed; transfer-loss monetary basis remains an unconfirmed policy/accounting observation.',
 F06:'Reconciliation and emulated scans have scoped evidence; category schedule configuration does not prove nightly execution.',
 F07:'Lots, warnings, picking and owner disposal have scoped evidence; separate staff/manager review and wider expiry boundaries remain.',
 F08:'Core tender recording, holds, offline replay and loyalty have evidence; no real provider settlement or physical scanner proof; FX loyalty remains unverified.',
 F09:'Float/closure/history have scoped evidence; cash movements and X/Z exclusions must be checked independently.',
 F10:'Processing creation, progression, assignment and work-order output have evidence; inactive/foreign assignees and physical output remain unverified.',
 F11:'Quote notes, discounts, lifecycle, conversion and font/text PDFs have scoped evidence; integrate with payment/stock reconciliation.',
 F12:'Invoice/payment/PDF and controlled FX/manual recurring evidence exists; broader FX sums, scheduled execution and delivery are incomplete.',
 F13:'Refund amounts and standalone draft/issue/restock controls have evidence; invoice-credit allocation remains unclosed.',
 F14:'Debit draft/reference/print identity tested; issued accounting and dedicated freight/service cases plus dispatch remain incomplete.',
 F15:'Manual PO/receipt and manual reorder idempotence tested; actual scheduled trigger and successful supplier transmission are incomplete.',
 F16:'PO receiving with lots/expiry and serials tested; no-PO supplier receiving remains an independent unclosed requirement.',
 F17:'Payments and controlled three-way matching have evidence; restricted non-manager denial and broader accounting boundaries remain.',
 F18:'Supplier lifecycle/SKU/statement evidence exists; integrate controlled purchase/receipt/bill/payment balances.',
 F19:'Customer lifecycle/groups/discounts and credit configuration have evidence; actual over-limit/expired-credit enforcement and all aging boundaries remain.',
 F20:'Controlled sales/stock/net-margin/aging checks exist; original standard report gaps, velocity and full accounting policies remain incomplete.',
 F21:'Whitelisted custom queries, save/reload/run and CSV have evidence; scheduled report execution/delivery remains blocked.',
 F22:'Primary branding, contrast, notes, Canvas and font/text PDF fixes have scoped evidence; secondary colour, persisted logo output and broader boundaries remain.',
 F23:'Role choices/mocked member UI and matrix configuration are not proof of effective permissions under restricted activated users.',
 F24:'Login/logout/own-session revocation have evidence; isolated reset/rotation/PIN/TOTP/recovery and backend password evidence remain incomplete.',
 F25:'Controlled logs/diffs/CSV evidence exists; JSON interpretation and exhaustive action coverage remain unverified.',
 F26:'Key lifecycle/read-write controls/docs tested; resource scopes, signed event delivery, retries and after-commit behavior remain incomplete.',
 F27:'Software receipt/label/scan controls have evidence; physical execution remains skipped under the existing instruction.',
 F28:'Preference persistence and JSON export have evidence; platform backups/retention/restore are unverified, not confirmed broken.',
 F29:'In-app/controlled overdue alerts have evidence; actual email/SMS delivery lacks controlled destinations.',
 F30:'Public legal navigation and FAQ checks have evidence; legal approval/build provenance and unpublished video content remain outstanding.'};
const overrides={
 'F03-e':['BLOCKED','Activated branch-restricted QA users are not available.','C,H'],
 'F06-d':['PARTIAL','Category/manual configuration can be checked; actual nightly/catch-up execution needs scheduler access.','D,F,H'],
 'F07-e':['PARTIAL','Owner disposal passed; separate activated requester/manager approval and denial need isolated roles.','C,D,E6,H'],
 'F08-l':['PLANNED','Offline cash/replay evidence exists; implement bounded interruption/recovery controls under later authorization.','E2,G,H'],
 'F08-m':['PARTIAL','Base-currency points/discounts passed; foreign-currency earn/redeem rules need agreed oracle.','D,E2,H'],
 'F12-f':['PARTIAL','Manual recurring idempotence passed; actual nightly/catch-up run needs scheduler access.','F,H'],
 'F12-g':['PARTIAL','Controlled rate/base-amount checks passed; broader FX/aggregate rules need agreed oracle.','D,E3,H'],
 'F12-h':['BLOCKED','Controlled QA inbox and scheduler execution/history required.','F,H'],
 'F14-a':['PARTIAL','Draft exists; issued supplemental accounting and freight/service fixtures remain to test.','D,E,H'],
 'F14-c':['PARTIAL','PDF software can be retested; dispatch needs controlled inbox; physical printing stays skipped.','E,F,H'],
 'F15-e':['PARTIAL','Manual reorder/idempotence passed; actual nightly generation requires scheduler evidence.','F,H'],
 'F15-f':['PARTIAL','Composer/invalid email tested; successful transmission/history needs controlled QA inbox.','F,H'],
 'F17-d':['PARTIAL','Positive/variance/manager approval passed; restricted-user denial needs isolated role account.','C,D,E1,H'],
 'F19-f':['PARTIAL','Credit configuration passed; expired/over-limit and concurrent enforcement still require testing.','D,G,H'],
 'F21-c':['BLOCKED','Controlled inbox and actual cron execution/history required.','F,H'],
 'F23-a':['BLOCKED','Dedicated activated invitation/join account and controlled inbox required.','C,H'],
 'F23-b':['BLOCKED','Dedicated member/security account and reset inbox required.','C,H'],
 'F23-c':['BLOCKED','Dedicated activated member required; shared owner access must be preserved.','C,H'],
 'F23-d':['PARTIAL','Choices can be checked; effective built-in-role enforcement requires dedicated users.','C,H'],
 'F23-e':['BLOCKED','Dedicated users restricted to owned branches are required.','C,H'],
 'F23-f':['PARTIAL','Custom matrix persists; effective assigned-user enforcement requires isolated identities.','C,H'],
 'F24-a':['PARTIAL','Login/feedback checks are available; isolated password-policy controls and backend hashing evidence are missing.','B,C,H'],
 'F24-b':['BLOCKED','Dedicated credential-changing account and controlled reset inbox required.','C,H'],
 'F24-c':['BLOCKED','Provisioned isolated PIN/onboarding account and real-time inactivity/unlock controls required.','C,H'],
 'F24-d':['BLOCKED','Dedicated activated account for enrollment/login/replay and de-enrollment required.','C,H'],
 'F24-e':['BLOCKED','Isolated enrolled TOTP account and recovery-code lifecycle required.','C,H'],
 'F25-d':['PARTIAL','Filtered CSV passed; confirm whether CSV/JSON means both formats before classifying JSON availability.','D,H'],
 'F26-b':['PARTIAL','Global read/write controls passed; per-resource permissions and tenant isolation remain to verify.','C,H'],
 'F26-d':['PARTIAL','Required events appear; actual signed delivery/transaction rollback needs receiver and isolated rollback controls.','F,G,H'],
 'F26-e':['BLOCKED','Controlled receiver, signing verification and failed-delivery/retry controls required.','F,H'],
 'F27-a':['PARTIAL','Software previews/invocation can be tested; native device/paper acceptance stays skipped.','B,E2,H'],
 'F27-b':['PARTIAL','Keyboard emulation can be tested; physical USB/Bluetooth acceptance stays skipped.','B,E2,H'],
 'F27-c':['SKIPPED','Physical ESC/POS driver/output execution skipped per user instruction; remain in feature scope with explicit exception.','H'],
 'F27-d':['SKIPPED','Physical RJ11 cash-drawer execution skipped per user instruction; remain in feature scope with explicit exception.','H'],
 'F27-e':['PARTIAL','PDF/ZPL label software passed; physical label output/decoding stays skipped.','E,H'],
 'F28-f':['PARTIAL','JSON file export passed; automated backup, retention and restore require platform access and isolated restore target.','F,H'],
 'F29-d':['BLOCKED','Controlled QA inbox/SMS destination and gateway evidence required.','F,H'],
 'F30-a':['PARTIAL','Public access can be tested; MIPS/legal approval is a separate required evidence item.','B,H'],
 'F30-b':['PARTIAL','Public access can be tested; approved privacy wording/version needs responsible reviewer evidence.','B,H'],
 'F30-c':['PARTIAL','Visible metadata can be inspected; authoritative deployed app/backend revision is unavailable.','B,H'],
 'F30-d':['CONTENT-PENDING','Latest settled catalogue has no published videos; record/publish owned approved content before playback acceptance.','E,H'],
 'F30-e':['PARTIAL','Visible chronology tested; matching release history to deployed revision requires authoritative provenance.','H']};
const escape=s=>String(s||'').replaceAll('|','/').replaceAll('\n',' ');
const link=p=>'['+p+']('+resolve(p).replaceAll('\\','/')+')';
const rows=all.map(r=>{
 const prefix=r.id.slice(0,3),b=baseline3[r.id],originalTickets=[...new Set([...(r.status.match(/(?:P3|P2|RET|MVP)-[A-Z0-9]+-\d+/g)||[]),...(b?.ticketIds||[])])];
 const historical=Object.entries(exclusionMap).filter(([,ids])=>ids.includes(r.id)).map(([id])=>id);
 const ticketEvidence=originalTickets.filter(id=>latest[id]).map(id=>({id,status:latest[id].status,date:latest[id].date,detail:latest[id].detail,source:latest[id].source}));
 const defaultStages=prefix==='F24'||prefix==='F23'?'C,H':prefix==='F26'?'C,F,H':r.phase===3?'D,E,F,G,H':'B,D,E,H';
 const [disposition,limit,stages]=overrides[r.id]||['PLANNED',notes[prefix],defaultStages];
 const sources=[r.phase===1?'docs/final-mvp-2026-11-13/README.md':r.phase===2?'docs/release-verification-2026-11-04/README.md':'docs/phase3/REQUIREMENT-STATUS.md',...ticketEvidence.map(t=>t.source)];
 const p3r=phases3.find(x=>x.id===r.id),p2r=p2.modules.find(m=>m.features.some(f=>f.id===r.id));
 const match=audit.collection.filter(c=>c.phase===r.phase&&(r.phase===1?c.cases.some(t=>t.file.includes('/'+({F02:'products',F03:'stores',F04:'stock-adjustments',F08:'pos',F12:'invoicing',F18:'suppliers',F19:'customers',F24:'security',F27:'hardware',F28:'settings',F30:'help'}[prefix])+'/')):c.module===(r.phase===2?p2r?.slug:p3r?.slug)));
 return{id:r.id,phase:r.phase,module:r.module,title:r.feature,launchScope:'IN SCOPE - user confirmed all three feature phases on 29 November',executionAuthorization:'NOT AUTHORIZED beyond Stage A',disposition,plannedStages:stages.split(','),risk:['F23','F24','F26'].includes(prefix)?'Critical access controls / security review':r.phase===1||['F04','F05','F07','F08','F12','F13','F17','F19','F20','F28'].includes(prefix)?'High business/data integrity':'Standard feature acceptance',remainingLimit:limit,historicalUnclosedIds:historical,historicalBaseline:r.status,ticketEvidence,historicalReferences:[...new Set(sources)],automationCollections:match.map(c=>({id:c.id,totalCollected:c.totalCollected})),criteria:p3r?.criteria?.length?p3r.criteria:['Execute the named feature on owned QA fixtures after its stage is authorized.','Exercise valid, rejected-input/permission and persistence cases appropriate to this requirement.','Independently reconcile resulting documents, stock, money/status and recovery.'],freshApplicationResult:'NOT EXECUTED in Stage A'};
});
for(const r of rows){assert.ok(r.automationCollections.length,'Missing collection mapping '+r.id);for(const p of r.historicalReferences)assert.ok(existsSync(p),p);}
const count=(list,key)=>Object.fromEntries([...new Set(list.map(r=>r[key]))].map(k=>[k,list.filter(r=>r[key]===k).length]));
const counts=[1,2,3].map(phase=>({phase,requirements:rows.filter(r=>r.phase===phase).length,dispositions:count(rows.filter(r=>r.phase===phase),'disposition')}));
const model={date:'29 November 2026',authorizedStage:'A only',allFeaturePhasesInScope:true,targetDecision:'Same production environment / Nexstock QA Company; no separate staging supplied',planningComplete:true,fullExecutionReadiness:'CONDITIONAL - prerequisites and policy evidence outstanding',nextStageAuthorized:false,counts,rows,latestTicketEvidence:latest,historicalExclusions:Object.entries(exclusionMap).map(([id,requirements])=>({id,requirements,disposition:'NO DOCUMENTED CLOSURE - revalidate; not freshly reproduced',detail:exclusionDetails[id],source:'docs/release-verification-2026-11-04/README.md'}))};
writeFileSync('data/stage-a-2026-11-29-register.json',JSON.stringify(model,null,2)+'\n');
const register=['# Stage A - complete launch requirement register','','29 November 2026. **All feature Phases 1, 2 and 3 are in launch scope**, as confirmed by the user. Target: the same production Nexstock QA Company. No feature deferrals have been approved. Physical execution remains skipped under the existing instruction.','','This is an offline reconciliation, not a fresh application retest. PLANNED means eligible for future test preparation/execution after the relevant stage is authorized; it does not mean the requirement passed. PARTIAL means some checks are testable but other evidence/prerequisites remain. BLOCKED requires the stated prerequisite. CONTENT-PENDING is known unpublished content. SKIPPED applies to explicitly skipped physical execution. Historical scoped evidence is never promoted to whole-feature acceptance.','','The 175 original matrix rows are supplemented by nested F01-b-P3 and F02-a-P3: **177 tracked entries = 51 Phase 1 + 65 Phase 2 + 61 Phase 3**. Assemblies overlap F02-k; counts are checklist entries, not weighted feature percentages. Original matrices are preserved as historical sources.'];
for(const phase of [1,2,3]){register.push('','## Feature Phase '+phase,'','| Requirement | Feature | Future disposition | Planned stage(s) | Remaining check / prerequisite |','| --- | --- | --- | --- | --- |',...rows.filter(r=>r.phase===phase).map(r=>`| ${r.id} | ${escape(r.module+': '+r.title)} | ${r.disposition} | ${r.plannedStages.join(', ')} | ${escape(r.remainingLimit)}${r.historicalUnclosedIds.length?' Historical unclosed: '+r.historicalUnclosedIds.join(', ')+'.':''} |`));}
register.push('','## Evidence and automation mapping','','The machine-readable register records each entry\'s historical references, latest scoped ticket dispositions, collection mapping, future criteria and explicit NOT EXECUTED result. See '+link('data/stage-a-2026-11-29-register.json')+'. Test collection includes historical scenarios and setup/cleanup; its counts are not acceptance coverage.','');writeFileSync(join(out,'REQUIREMENT-REGISTER.md'),register.join('\n'));
const historical=['# Stage A - historical unclosed scope and observations','','No application behavior was freshly tested in Stage A. The following are retained launch requirements with missing closure evidence, not newly reproduced software failures. All remain in scope.','','| Historical ticket | Requirement(s) | Why it stays on the checklist |','| --- | --- | --- |',...model.historicalExclusions.map(r=>`| ${r.id} | ${r.requirements.join(', ')} | ${r.detail} |`),'','## Current content dependency','','P3-HELP-001: the 28 November settled Video guides catalogue had no playable content. Playback awaits approved recording/publication. This is a carried-forward content dependency, not a new Stage A software bug. See '+link('docs/retest-2026-11-28/REMAINING-BUGS.md')+'.','','## Missing evidence is not a confirmed failure','','- Automated backup schedule/retention/restore is unverified. Absence of tenant UI is not proof that platform backups are absent.','- Transfer movement unit_cost=0 requires the intended cost policy and independent valuation/profit controls before a monetary bug can be asserted.','- Effective restricted roles, second-company isolation and credit-limit checkout enforcement remain unverified despite passing configuration/UI checks.','- Old COVERAGE.md/feature-matrix status text is a historical snapshot. Later ticket passes supersede only the same checked behavior; they do not close broader limits.','','Source: '+link('docs/release-verification-2026-11-04/README.md')+', '+link('docs/PARTIAL-TICKETS-DEVELOPER-HANDOFF-2026-11-13.md')+', '+link('data/retest-2026-11-25-review.json')+'.',''];writeFileSync(join(out,'OPEN-SCOPE-AND-OBSERVATIONS.md'),historical.join('\n'));
const missing=audit.collection.filter(c=>c.outcome==='NOT IMPLEMENTED');
const summary=['# Stage A - scope and readiness assessment','','**29 November 2026. Stage A assessment complete; full execution readiness is conditional. Stages B-H have not been authorized or executed.**','','## What was done','','- Reconciled all 177 tracked requirement entries across feature Phases 1/2/3, including the two nested Phase 3 requirements.','- Applied the user\'s confirmed full-feature launch scope and existing production QA environment; no feature deferrals were assumed.','- Reviewed the November fix ledgers in order; retained historical closure evidence without calling it a fresh pass.','- Assigned every requirement a future test-stage mapping and a planning disposition, and identified accounts/delivery/backend/policy dependencies.','- Preserved the eleven historical Phase 2 excluded/partial ticket IDs requiring independent closure.','- Prepared fixture/recovery rules, independent financial examples and measurable release gates.','','## Offline checks actually executed','','| Check | Result |','| --- | --- |',`| Original Phase 1 projects (including separate onboarding collection) | ${audit.collection.filter(c=>c.phase===1).length} collection selections passed; no later-phase files collected |`,`| Phase 2 modules | ${audit.collection.filter(c=>c.phase===2).length} collection selections passed |`,`| Phase 3 modules | ${audit.collection.filter(c=>c.phase===3).length} collection selections passed |`,`| Local safety/assessment/colour/classification checks | ${audit.localChecks.pass}/${audit.localChecks.tests} passed; ${audit.localChecks.fail} failures |`,`| Generic smoke/API capability checks | ${missing.length} empty project selections; readiness gaps, not software failures |`,'| Live application tests / requests / business transactions | **0** |','| Existing live QA journal | Unchanged |','','## Failure and correction','','**A-AUTO-001 corrected:** the original project globs could collect later-phase tests. Before the fix, Products collected 27 cases including 6 Phase 3 cases. The base config now excludes Phase 2/3 from its original projects; all original module collections pass and dedicated Phase 2/3 collections remain populated. No browser/live assertions were run.','','**Still not implemented:** '+missing.map(c=>c.id).join(', ')+'. The default npm test and QA workflow currently target an empty smoke project. Stage B must implement the agreed smoke suite before that command/CI job is release evidence. No fail-on-empty guard was disabled. Cross-browser/API selections are also not full release suites.','','## Software findings','','No new confirmed application bugs were identified: Stage A did not execute the application. Existing Help content and historical unclosed scope are carried forward separately; no old failure is relabelled as freshly reproduced.','','## Readiness result','','Planning/reconciliation is complete. Unavailable isolated roles/second tenant, security/reset account, controlled destinations, backend scheduler/backup access, authoritative build provenance and unresolved accounting rules block specific future checks. They do not authorize skipping those checks. Production-QA software smoke can be prepared only after Stage B is expressly authorized; no load/restore/credential tests are launched here.','','The earlier approximate 80% tested/75% ready figures are not acceptance metrics. This register supplies traceability, not a new stability percentage.','','## Planning counts','','| Feature phase | Entries | Dispositions |','| --- | ---: | --- |',...counts.map(c=>`| ${c.phase} | ${c.requirements} | ${Object.entries(c.dispositions).map(([k,v])=>k+' '+v).join('; ')} |`),'','## Deliverables','','- [Complete requirement register](REQUIREMENT-REGISTER.md)','- [Prerequisites and decision log](PREREQUISITES-AND-DECISIONS.md)','- [Future execution and recovery plan](EXECUTION-AND-RECOVERY-PLAN.md)','- [Historical unclosed scope](OPEN-SCOPE-AND-OBSERVATIONS.md)','- [Detailed automation correction](AUTOMATION-ISSUES.md)','- [Application bug disposition](APPLICATION-BUGS.md)','- Offline audit: '+link('data/stage-a-2026-11-29-audit.json'),''];writeFileSync(join(out,'SUMMARY.md'),summary.join('\n'));
writeFileSync(join(out,'APPLICATION-BUGS.md'),'# Stage A - application bug disposition\n\n29 November 2026. **Zero new confirmed application bugs.** Stage A was an offline scope/readiness assessment; no live UI/API tests were executed. Therefore no new software defect tickets can be substantiated in this stage.\n\nThe previously verified unpublished Help content and historical Phase 2 unclosed scope are documented in [OPEN-SCOPE-AND-OBSERVATIONS.md](OPEN-SCOPE-AND-OBSERVATIONS.md). Corrected automation is in [AUTOMATION-ISSUES.md](AUTOMATION-ISSUES.md). Missing resources, policy questions and empty smoke suites are not application bugs.\n');
console.log(JSON.stringify({requirements:rows.length,counts,latestTicketCount:Object.keys(latest).length,liveTests:0}));
