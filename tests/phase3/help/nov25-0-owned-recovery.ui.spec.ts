import {readFileSync} from 'node:fs';
import {test,expect} from '../support/phase3';
import {LiveQA} from '../support/nov25';

test('NOV25 support recover interrupted empty owned category hierarchy',async({page},info)=>{
 info.annotations.push({type:'support-only',description:'Recover only exact campaign-owned, empty temporary categories.'});
 const qa=new LiveQA(page,info,[/^\/products\/categories\/\d+$/]);await qa.init();
 const owns=JSON.parse(readFileSync('test-results/nov25-owned.json','utf8')).filter((o:any)=>o.campaign===process.env.PHASE3_ARCHIVE_ROOT&&['category-child','category-parent'].includes(o.kind)).sort((a:any,b:any)=>(a.kind==='category-child'?0:1)-(b.kind==='category-child'?0:1));
 const recovered:any[]=[];
 for(const own of owns){const categories=await qa.get('/products/categories');const c=categories.find((c:any)=>String(c.id)===String(own.id));if(!c)continue;expect(c.name).toBe(own.name);expect(c.name).toMatch(/^QA-P3-Nov25-/);expect(Number(c.products_count)).toBe(0);expect(categories.filter((x:any)=>String(x.parent_id)===String(c.id))).toEqual([]);const r=await qa.call('DELETE','/products/categories/'+c.id);expect(r.ok).toBe(true);recovered.push({id:c.id,name:c.name,status:r.status});}
 await qa.save('owned-empty-category-recovery',{recovered});
});
