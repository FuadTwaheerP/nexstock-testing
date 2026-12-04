import {QA,expect,state,save,own} from './support';
export const api='/app/api/v1';
export const mutations=[/^\/settings\/exports$/,/^\/customers(?:\/\d+)?$/,/^\/products\/\d+$/,/^\/sales\/recurring-invoices(?:\/\d+(?:\/(?:run|pause))?)?$/,/^\/sales\/invoices\/\d+$/,/^\/inventory\/count-schedules(?:\/\d+)?$/,/^\/reporting\/saved-reports(?:\/\d+(?:\/run)?)?$/];
export const writer=(page:any,info:any)=>new QA(page,info,mutations);
export async function call(qa:QA,method:string,path:string,data?:any,label?:string){const r=await qa.call(method,path,data);await qa.save(label||method+'-'+path,{method,path,request:data,status:r.status,body:r.body});return r;}
export const unwrap=(value:any)=>value?.data?.data||value?.data;
export function businessDate(settings:any){return new Intl.DateTimeFormat('en-CA',{timeZone:settings.timezone||'UTC',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
export async function customer(qa:QA){const marker='QA-P3-STAGEF-'+Date.now(),r=await call(qa,'POST','/customers',{name:marker,email:marker.toLowerCase()+'@example.invalid',type:'individual',status:'active'});expect(r.ok).toBe(true);return own('customer',r.data);}
