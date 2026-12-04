import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {LiveQA as BaseQA} from '../phase3/support/nov25';
import {test,expect,route,main,writeScope,proof} from '../phase3/support/phase3';
export {test,expect,route,main,writeScope,proof};
export const file='test-results/stage-d-dec3-current.json';
export const state=()=>existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{};
export const save=(patch:any)=>writeFileSync(file,JSON.stringify({...state(),...patch},null,2));
export function own(kind:string,data:any,extra:any={}){expect(data?.id).toBeTruthy();const s=state(),rows=s.owned||[];const entry={kind,id:String(data.id),...extra};save({owned:[...rows.filter((x:any)=>!(x.kind===kind&&x.id===entry.id)),entry]});return data;}
export class QA extends BaseQA{async init(){this.page.on('response',r=>{const u=new URL(r.url());if(r.request().method()==='GET'&&/^\/app\/assets\/[\w-]+\.js$/.test(u.pathname))void r.body().then(b=>writeFileSync('test-results/stage-d-dec3-asset-'+u.pathname.split('/').at(-1),b)).catch(()=>{});});const next=this.page.waitForResponse(r=>r.request().method()==='GET'&&new URL(r.url()).pathname==='/app/api/v1/reporting/dashboard/stats',{timeout:60000}).then(async r=>{this.headers=await r.request().allHeaders();for(const k of ['content-length','content-type','if-none-match','if-modified-since'])delete this.headers[k];expect(r.ok()).toBe(true);});await route(this.page,'/');await next;}}
export async function capture(qa:QA,label:string){await qa.save(label,{url:qa.page.url(),screen:await qa.page.locator('body').ariaSnapshot()});await proof(qa.page,qa.info,label);}
export async function blocked(info:any,reason:string):Promise<never>{info.annotations.push({type:'blocked',description:reason});throw new Error('[BLOCKED] '+reason);}
export async function partial(qa:QA,reason:string){qa.info.annotations.push({type:'partial-coverage',description:reason});await qa.save('coverage-limits',{reason});}
export async function check(qa:QA,id:string,ok:boolean,title:string,steps:string[],expected:string,actual:string,ticket:string){if(ok)return;const{finding}=await import('../phase3/support/evidence');await finding(qa.page,qa.info,{id:id.replace(/^RDF-/, 'RD3-'),feature:'Stage D production fix retest',requirements:[qa.info.title.split(' ')[0]],title,steps,expected,actual,comment:'3 December 2026. Retest of '+ticket+'. Approved production QA company; owned synthetic records only. Physical output/external delivery/restricted-user/foreign-company checks are separate limits.'});}
