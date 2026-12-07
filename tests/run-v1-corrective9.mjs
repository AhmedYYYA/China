import fs from 'node:fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),data=JSON.parse(fs.readFileSync(new URL('../library/public-references.json',import.meta.url),'utf8'));
function workspaceTests(html,old,data){
 const checks=[];const check=(v,n)=>{if(!v)throw Error(n);checks.push(n)};
 const seeds=x=>[...x.matchAll(/<script type="application\/json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[0]);
 check(JSON.stringify(JSON.parse(html.match(/<script type="application\/json" id="civilian-seed">([\s\S]*?)<\/script>/)[1]))===JSON.stringify(data),"embedded public dataset matches source JSON");
 const a=html.indexOf("const civilianData="),b=html.indexOf(" const publicEventNotice=",a);
 const L=(en,ar)=>en,by=()=>({textContent:JSON.stringify(data)}),btn=(action,label)=>`<button data-action="${action}">${label}</button>`,fmt=String;
 const render=new Function("by","L","btn","fmt",html.slice(a,b)+"\nreturn researchBaseline;")(by,L,btn,fmt);
 const view=render(),expected=[data.rows.length,new Set(data.rows.flatMap(r=>r.products.flatMap(p=>p.categories))).size,data.rows.reduce((n,r)=>n+r.products.length,0)];
 check([...view.matchAll(/<strong>(\d+)<\/strong>/g)].map(x=>Number(x[1])).join(",")===expected.join(","),"dashboard counts computed from actual public records");
 check(!view.includes("1097")&&!view.includes("1223")&&view.includes("<details>"),"historical totals moved out of active metrics");
 check(view.includes('data-action="nav:library"'),"dashboard link targets functional library");
 const i=html.indexOf("function library()"),j=html.indexOf("const visitorPlanState=",i);
 const lib=new Function("LOCAL_DATA_MODE","heading",html.slice(i,j)+"\nreturn library;")(false,()=>"<h1>Library</h1>");
 check(lib().includes('id="civilian-workspace"'),"public library renders working reference host");
 check(html.includes('S.view==="directory"||S.view==="library"')&&html.includes('mountCivilianLibrary(doc,env,general,civilianData()'),"both workspace routes invoke actual reference renderer");
 check(html.includes('["library","Knowledge Library","مكتبة المعرفة"'),"navigation label accurately describes library");
 check(html.slice(i,j).includes("model.taxonomy.find"),"previous local taxonomy view retained unchanged");
 for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(!m[0].startsWith('<script type="application/json"'))new Function(m[1]);
 checks.push("application JavaScript syntax");
 return checks;
}
console.log(JSON.stringify(workspaceTests(html,html,data),null,2));
