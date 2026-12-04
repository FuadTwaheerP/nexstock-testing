import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {type Page,type TestInfo} from 'playwright/test';
import {test,expect,route,main,writeScope,proof} from '../phase3/support/phase3';
import {LiveQA} from '../phase3/support/nov25';
import {recoverCatalog} from '../phase3/support/catalog';
export {test,expect,route,main,writeScope,proof,LiveQA};
export const statePath='test-results/stage-c-current.json';
export const state=()=>existsSync(statePath)?JSON.parse(readFileSync(statePath,'utf8')):{};
export const save=(patch:any)=>writeFileSync(statePath,JSON.stringify({...state(),...patch},null,2));
export const identity=(data:any)=>{const u=data.user||data;return Object.fromEntries(['id','email','status','two_factor_enabled','twoFactorEnabled','pinConfigured','hasPin','passwordChangedAt'].filter(k=>Object.hasOwn(u,k)).map(k=>[k,u[k]]));};
export const memberProjection=(data:any)=>({members:(data.members||[]).map((m:any)=>Object.fromEntries(['id','userId','role','status','customRoleId','branchIds','isYou'].filter(k=>Object.hasOwn(m,k)).map(k=>[k,m[k]]))).sort((a:any,b:any)=>String(a.id).localeCompare(String(b.id))),invitations:(data.invitations||[]).map((x:any)=>({id:String(x.id),role:x.role,email:x.email})).sort((a:any,b:any)=>a.id.localeCompare(b.id))});
export async function blocked(info:TestInfo,reason:string):Promise<never>{info.annotations.push({type:'blocked',description:reason});throw new Error('[BLOCKED] '+reason);}
export async function partial(qa:LiveQA,reason:string){qa.info.annotations.push({type:'partial-coverage',description:reason});await qa.save('coverage-limits',{reason});}
export async function check(page:Page,info:TestInfo,id:string,ok:boolean,title:string,steps:string[],expected:string,actual:string){if(ok)return;const {finding}=await import('../phase3/support/evidence');await finding(page,info,{id,feature:'Stage C - Security and access',requirements:[info.title.split(' ')[0]],title,steps,expected,actual,comment:'Fresh Stage C observation, 29 November 2026. Only approved QA-company resources/new automation sessions. No shared password/PIN/TOTP/member changes or later-stage tests.'});}
export async function recover(page:Page,info:TestInfo){
 const qa=new LiveQA(page,info,[/^\/company\/custom-roles\/\d+$/,/^\/settings\/api-keys\/\d+$/,/^\/auth\/sessions\/\d+$/,/^\/products\/\d+$/]);await qa.init();const s=state();
 if(s.productBaseline&&s.product){const current=await qa.get('/products/'+s.product.id);expect(current.sku).toBe(s.product.sku);if(current.name!==s.productBaseline.name)expect((await qa.call('PUT','/products/'+s.product.id,{...s.productBaseline})).ok).toBe(true);}
 for(const [field,path]of [['role','/company/custom-roles/'],['key','/settings/api-keys/']] as const)if(s[field]){expect(s[field].name).toMatch(/^QA-P3-STAGEC-/);const list=await qa.get(path.slice(0,-1));if(list.some((x:any)=>String(x.id)===String(s[field].id)))expect((await qa.call('DELETE',path+s[field].id)).ok).toBe(true);}
 for(const id of s.ownedSessionIds||[]){const rows=await qa.get('/auth/sessions');if(rows.some((r:any)=>String(r.id)===String(id)))expect((await qa.call('DELETE','/auth/sessions/'+id)).ok).toBe(true);}
 await recoverCatalog(page);
 if(s.baseline){expect(await qa.get('/settings')).toEqual(s.baseline.settings);expect(memberProjection(await qa.get('/company/members'))).toEqual(s.baseline.members);expect(identity(await qa.get('/auth/me'))).toEqual(s.baseline.identity);const keys=await qa.get('/settings/api-keys'),roles=await qa.get('/company/custom-roles');expect(keys.map((x:any)=>String(x.id)).sort()).toEqual(s.baseline.keyIds);expect(roles.map((x:any)=>String(x.id)).sort()).toEqual(s.baseline.roleIds);const sessions=await qa.get('/auth/sessions');for(const id of s.baseline.unrelatedSessionIds)expect(sessions.some((r:any)=>String(r.id)===id),'Existing unrelated session preserved').toBe(true);}
 const ledger=JSON.parse(readFileSync('test-results/phase3-catalog-recovery.json','utf8')).filter((p:any)=>p.module==='stage-c');for(const p of ledger){const current=await qa.get('/products/'+p.id);expect(current.status).toBe('archived');expect(current.branch_stocks.every((b:any)=>Number(b.physical_quantity)===0)).toBe(true);}
 save({recovered:true});await qa.save('final-stage-c-recovery',{ownedProducts:ledger.map((p:any)=>({id:p.id,archived:true,zeroStock:true})),ownedRoleRemoved:true,ownedKeyRemoved:true,ownedSecondarySessionsEnded:true,unrelatedSessionsPreserved:true,membersInvitationsUnchanged:true,sharedIdentityFactorsUnchanged:true,settingsUnchanged:true});
}
