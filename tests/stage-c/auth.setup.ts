import {test,expect} from 'playwright/test';
import {mkdirSync,writeFileSync,readFileSync,existsSync} from 'node:fs';
import {guard,signIn,company,authPath,journalPath,required} from '../phase3/support/phase3';
import {LiveQA,state,statePath,recover,identity,memberProjection} from './support';
test('SUPPORT Stage C authenticate and capture security ownership baseline',async({page,context},info)=>{
 info.setTimeout(240000);mkdirSync('test-results',{recursive:true});writeFileSync(journalPath,JSON.stringify({module:'stage-c',stage:process.env.STAGE_C_RUN_DIR,company:company(),setupComplete:false,events:[],constraints:['Stage C only','new owned sessions and unassigned role/key fixtures','no shared password PIN TOTP membership changes','no invitations or delivery']},null,2));
 await guard(context,info);await signIn(page);if(existsSync(statePath)&&!state().recovered)await recover(page,info);
 const qa=new LiveQA(page,info);await qa.init();const me=identity(await qa.get('/auth/me'));expect(String(me.email).toLowerCase()).toBe(required('PRODUCT_TEST_EMAIL').toLowerCase());const sessions=await qa.get('/auth/sessions');
 const baseline={identity:me,members:memberProjection(await qa.get('/company/members')),settings:await qa.get('/settings'),keyIds:(await qa.get('/settings/api-keys')).map((r:any)=>String(r.id)).sort(),roleIds:(await qa.get('/company/custom-roles')).map((r:any)=>String(r.id)).sort(),unrelatedSessionIds:sessions.filter((r:any)=>!r.current).map((r:any)=>String(r.id))};
 writeFileSync(statePath,JSON.stringify({run:process.env.STAGE_C_RUN_DIR,baseline,ownedSessionIds:[],recovered:false},null,2));await context.storageState({path:authPath});const j=JSON.parse(readFileSync(journalPath,'utf8'));j.setupComplete=true;writeFileSync(journalPath,JSON.stringify(j,null,2));await qa.save('security-baseline-summary',{identityId:me.id,memberCount:baseline.members.members.length,invitationCount:baseline.members.invitations.length,keyCount:baseline.keyIds.length,roleCount:baseline.roleIds.length,unrelatedSessionCount:baseline.unrelatedSessionIds.length,sharedCredentialsAndFactorsPreserved:true});
});
