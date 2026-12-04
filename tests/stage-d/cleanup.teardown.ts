import {test,expect} from 'playwright/test';
import {readFileSync} from 'node:fs';
import {guard,signIn,logout,authPath,journalPath,required} from '../phase3/support/phase3';
import {recover} from './support';
test('SUPPORT Stage D owned fixture recovery and session cleanup',async({page,context},info)=>{
 info.setTimeout(300000);const origin=new URL(required('BASE_URL')).origin,auth=JSON.parse(readFileSync(authPath,'utf8')),own=auth.origins.find((x:any)=>x.origin===origin)?.localStorage||[],token=own.find((x:any)=>x.name==='nexstock_access_token')?.value;expect(token).toBeTruthy();
 const ended=await context.request.post(origin+'/app/api/v1/auth/logout',{headers:{authorization:'Bearer '+token,accept:'application/json'},data:{},maxRedirects:0,maxRetries:0});expect([200,401]).toContain(ended.status());
 await guard(context,info);await signIn(page);await context.storageState({path:'test-results/stage-d-cleanup-auth.json'});try{await recover(page,info);const journal=JSON.parse(readFileSync(journalPath,'utf8'));expect(journal.events.filter((e:any)=>e.category==='unexpected-write')).toEqual([]);await info.attach('stage-d-safe-journal',{body:JSON.stringify(journal),contentType:'application/json'});}finally{await logout(page);}
});
