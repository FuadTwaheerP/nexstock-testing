import {readFileSync} from 'node:fs';
import {test,expect} from 'playwright/test';
import {guard,signIn,logout,journalPath,authPath,required} from '../phase3/support/phase3';
import {recover} from './support';
test('SUPPORT recover only Stage B fixtures and end cleanup session',async({page,context},info)=>{
 info.setTimeout(300000);
 // A focused run may omit B09. End only the setup token we saved for this run;
 // 401 means B09 already ended it. Do not leave an extra live setup session.
 const origin=new URL(required('BASE_URL')).origin,auth=JSON.parse(readFileSync(authPath,'utf8'));
 const own=auth.origins.find((o:any)=>o.origin===origin)?.localStorage||[];
 const token=own.find((x:any)=>x.name==='nexstock_access_token')?.value;
 expect(token,'Owned setup token must have been saved by Stage B setup').toBeTruthy();
 const ended=await context.request.post(origin+'/app/api/v1/auth/logout',{headers:{authorization:'Bearer '+token,accept:'application/json'},data:{},maxRedirects:0,maxRetries:0});
 expect([200,401]).toContain(ended.status());await info.attach('setup-session-ended',{body:JSON.stringify({status:ended.status(),ownedSavedTokenOnly:true}),contentType:'application/json'});
 await guard(context,info);await signIn(page);await recover(page,info);
 const journal=JSON.parse(readFileSync(journalPath,'utf8'));expect(journal.events.filter((e:any)=>e.category==='unexpected-write')).toEqual([]);
 await info.attach('stage-b-safe-journal',{body:JSON.stringify(journal),contentType:'application/json'});await logout(page);
});
