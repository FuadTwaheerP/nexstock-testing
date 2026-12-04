import {readFileSync,writeFileSync} from 'node:fs';
const register=JSON.parse(readFileSync('data/stage-a-2026-11-29-register.json'));
const groups=[
 [['F13-e','F22-a','F22-c'],'H12 Credit/Debit Classic software print secondary colour/letterhead only; H11 native Cash refund drawer/X-Z control complements E4'],
 [['F02-a','F02-b','F02-c','F02-h'],'H-C1/H-C2 fixture creation, tax setup and owned archive recovery'],
 [['F03-c','F04-a','F04-b','F04-d'],'H-C1/H-C2 stock setup, independent branch reads and movement reconciliation; G04 final-unit probe'],
 [['F05-a','F05-b','F05-c','F05-d','F05-e','F05-f'],'H-C1/H-C2 E5 transfer/discrepancy/dispute/PDF chain; monetary/independent-manager limits retained'],
 [['F07-a','F07-b','F07-d','F07-e'],'H-C1/H-C2 E6 received lots, sale allocation and owner disposal; natural ageing/two-actor limits retained'],
 [['F08-a','F08-b','F08-c','F08-e','F08-f','F08-g','F08-h'],'H-C1/H-C2 E2 native search/cart, one discount/tax/split-tender/change control'],
 [['F08-l'],'Stage G G01-G03 adjacent fresh offline/replay evidence; not a repeated H feature pass'],
 [['F09-a','F09-b','F09-c','F09-d','F09-e'],'H-C1/H-C2 E2 shift movements, reconciliation and software X/Z PDFs; physical output excluded'],
 [['F10-a','F10-b','F10-c'],'H-C1/H-C2 E7 processing sale/queue/assignment/history/software ticket; distinct technician/physical output unverified'],
 [['F11-a','F11-c','F11-d','F11-e'],'H-C1/H-C2 E3 quotation/font/PDF/status/conversion, plus Stage G G05 duplicate conversion'],
 [['F12-a','F12-b','F12-c','F12-d','F12-e'],'H-C1/H-C2 E3/E4 native drafts, issue, collections, custom text/font and PDF'],
 [['F13-a','F13-b','F13-c','F13-d','F13-f'],'H-C1/H-C2 E4 return/credit/restock/allocation/refund; H03 exempt ceiling and Stage G G06 issue overlap'],
 [['F14-b','F14-c'],'H-C1/H-C2 E3B linked service debit draft/software PDF only; issued/dispatch extension blocked'],
 [['F15-a','F15-b','F15-d','F16-a','F16-b','F16-c','F16-e','F17-a','F17-b','F17-d'],'H-C1/H-C2 E1/E6 PO/receipts/bill/match/settlement and lots; provider/independent-role limits retained'],
 [['F18-a','F18-b','F18-d','F18-f'],'H-C1/H-C2 E1 owned supplier/history/statement PDF and recovery'],
 [['F19-a','F19-b','F19-c'],'H-C1/H-C2 owned customer/collections/statement and inactive-zero recovery'],
 [['F17-c','F20-f','F20-g','F20-i'],'H04 native net-margin/AR/AP-aging PDF action/download/parse only; full numerical parity not repeated'],
 [['F22-f'],'H-C1/H-C2 E3 select an existing uploaded font and inspect painted PDF face; new upload/management not repeated'],
 [['F24-a','F24-c'],'H05 own login/reload/logout/ended-token/anonymous denial; full password policy and inactivity clock not repeated'],
 [['F28-c'],'H-C1/H-C2 E2 one controlled VAT setting/sale; H03 unregistered exempt credit ceiling'],
 [['F30-c'],'H01 visible Help/Advanced metadata and frontend hashes; authoritative backend release comparison absent'],
];
const related=new Map(groups.flatMap(([ids,text])=>ids.map(id=>[id,text])));
const blocked=new Map([
 ...['F06-d','F12-f','F12-h','F15-e','F15-f','F21-c','F26-d','F26-e','F29-d'].map(id=>[id,'H07 / Stage F: actual scheduler or controlled delivery/receiver resources unavailable']),
 ...['F23-a','F23-b','F23-c','F23-d','F23-e','F23-f','F24-b','F24-d','F24-e','F24-f'].map(id=>[id,'H06: isolated identities/tenant/security recovery resources unavailable']),
 ['F14-a','H-C1/H-C2 E3B: draft exercised; issued accounting/dispatch/policy extension blocked'],
 ['F28-f','H07: database backup/restore unverified; Stage F JSON export control is separate'],
 ['F30-a','H09: approved legal-content acceptance unavailable'],['F30-b','H09: approved legal-content acceptance unavailable'],['F30-d','H09: video/content acceptance not established'],
]);
const physical=new Set(['F08-i','F27-a','F27-b','F27-c','F27-d','F27-e']);
const rows=register.rows.map(r=>({id:r.id,phase:r.phase,module:r.module,title:r.title,status:physical.has(r.id)?'PHYSICAL SKIPPED / SOFTWARE SCOPE ONLY':blocked.has(r.id)?'BLOCKED OR PARTIAL EXTENSION':related.has(r.id)?'SCOPED CURRENT EVIDENCE / INCOMPLETE':'NOT FUNCTIONALLY RETESTED IN H',evidence:related.get(r.id)||blocked.get(r.id)||(physical.has(r.id)?'Explicit user physical-device skip; software PDFs/print dispatch are separate evidence':'Historical evidence only. H02 module reads/navigation do not establish this functional requirement.'),fullRequirementAcceptance:'NOT CERTIFIED',historicalReferences:r.historicalReferences}));
const counts=[1,2,3].map(phase=>({phase,requirements:rows.filter(r=>r.phase===phase).length,dispositions:Object.fromEntries([...new Set(rows.filter(r=>r.phase===phase).map(r=>r.status))].map(status=>[status,rows.filter(r=>r.phase===phase&&r.status===status).length]))}));
const data={date:'2026-12-04',allPhasesRemainInScope:true,source:'Stage A 177-entry launch register',notAPassPercentage:true,counts,rows};
writeFileSync('docs/stage-h-2026-12-04/requirement-review.json',JSON.stringify(data,null,2)+'\n');
const md=['# Stage H - all-phase requirement reconciliation','','All 177 launch entries remain in scope (51 Phase 1, 65 Phase 2, 61 Phase 3). The 31 Stage H functional cases form a bounded regression campaign. This table preserves the remaining full-feature acceptance coverage. This record explicitly distinguishes requirements with scoped fresh evidence, blocked extensions, physical skips and features not functionally retested in H. No entry is certified as complete from a related journey alone. H02 read/navigation checks do not close a feature. Historical source evidence remains historical.','',...counts.flatMap(c=>['## Phase '+c.phase,'',c.requirements+' entries: '+Object.entries(c.dispositions).map(([k,v])=>v+' '+k).join('; ')+'.','']),'## Every launch entry','','| ID | Phase | Feature | Current disposition | Evidence / remaining limit |','| --- | --- | --- | --- | --- |',...rows.map(r=>`| ${r.id} | ${r.phase} | ${r.module}: ${r.title} | ${r.status} | ${r.evidence} |`)];
writeFileSync('docs/stage-h-2026-12-04/REQUIREMENT-RECONCILIATION.md',md.join('\n')+'\n');console.log(JSON.stringify(counts));
