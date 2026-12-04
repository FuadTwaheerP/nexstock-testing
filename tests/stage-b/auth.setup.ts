import {mkdirSync,writeFileSync,readFileSync,existsSync} from 'node:fs';
import {test,expect} from 'playwright/test';
import {authPath,journalPath,company,guard,signIn,logout} from '../phase3/support/phase3';
import {LiveQA,save,statePath,recover,state} from './support';
test('SUPPORT authenticate Stage B QA session and capture baseline',async({page,context},info)=>{
 info.setTimeout(240000);mkdirSync('test-results',{recursive:true});
 writeFileSync(journalPath,JSON.stringify({module:'stage-b',stage:process.env.STAGE_B_RUN_DIR,company:company(),setupComplete:false,events:[],constraints:['Stage B only','owned QA fixtures','no real payment/delivery','no roles/security/scheduler changes']},null,2));
 await guard(context,info);await signIn(page);
 if(existsSync(statePath)&&state().recovered!==true){await recover(page,info);}
 const qa=new LiveQA(page,info);await qa.init();const baseline={template:await qa.get('/settings/document-template'),settings:await qa.get('/settings'),canonical:await qa.get('/products/4')};
 writeFileSync(statePath,JSON.stringify({run:process.env.STAGE_B_RUN_DIR,baseline,created:new Date().toISOString(),recovered:false},null,2));
 await qa.save('fresh-baseline',{template:baseline.template,canonicalBranchStock:baseline.canonical.branch_stocks,settingsCaptured:true});await context.storageState({path:authPath});
 const journal=JSON.parse(readFileSync(journalPath,'utf8'));journal.setupComplete=true;writeFileSync(journalPath,JSON.stringify(journal,null,2));
});
