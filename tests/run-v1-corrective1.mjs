import fs from 'node:fs';
const h=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const data=JSON.parse(fs.readFileSync(new URL('../library/public-references.json',import.meta.url),'utf8'));
function mountCivilianLibrary(doc,env,host,data,query="",arabic=false){
 const L=(en,ar)=>arabic?ar:en, key="tvp-public-reference-review-v1";
 const rows=data.rows.filter(r=>r.id.startsWith("PUB-")&&r.booths.length===0);
 const groups=["To read","Reviewed","Follow-up"];
 const sectors=[...new Set(rows.flatMap(r=>r.products.flatMap(p=>p.categories)))].sort();
 let saved={},stored=true;
 try{const parsed=JSON.parse(env.localStorage.getItem(key)||"{}");for(const r of rows)if(groups.includes(parsed?.[r.id]))saved[r.id]=parsed[r.id];}catch{stored=false;}
 const add=(parent,tag,value)=>{const n=doc.createElement(tag);if(value!==undefined)n.textContent=value;parent.append(n);return n;};
 const option=(parent,value,label)=>{const n=add(parent,"option",label);n.value=value;return n;};
 const groupLabel=g=>L(g,({"To read":"للقراءة","Reviewed":"تمت المراجعة","Follow-up":"متابعة"})[g]);
 const sectorLabel=g=>L(g,({"Publishing":"النشر","Education":"التعليم","Financial services":"الخدمات المالية","Airline services":"خدمات الطيران المدني","Travel services":"خدمات السفر","Public services":"الخدمات العامة","Consumer transport":"النقل الشخصي","Consumer electronics":"الإلكترونيات الاستهلاكية","Consumer goods":"السلع الاستهلاكية","Consumer photography":"التصوير الاستهلاكي","Sporting goods":"السلع الرياضية"})[g]||g);
 host.replaceChildren();
 add(host,"h2",L("General civilian reference library","مكتبة المراجع المدنية العامة"));
 add(host,"p",L("Independent references; no confirmed exhibition or booth associations.","مراجع مستقلة؛ لا تتضمن ارتباطات مؤكدة بالمعرض أو الأجنحة."));
 const filters=add(host,"div");filters.className="civilian-filters";
 function control(title,tag){const label=add(filters,"label",title);return add(label,tag);}
 const search=control(L("Search references","بحث المراجع"),"input");search.type="search";search.maxLength=500;search.value=query;
 const sector=control(L("Civilian sector","القطاع المدني"),"select");option(sector,"",L("All sectors","كل القطاعات"));
 for(const s of sectors)option(sector,s,sectorLabel(s)+" ("+rows.filter(r=>r.products.some(p=>p.categories.includes(s))).length+")");
 const group=control(L("My review group","مجموعة المراجعة"),"select");option(group,"",L("All groups","كل المجموعات"));option(group,"ungrouped",L("Not grouped","غير مصنف للمراجعة"));for(const g of groups)option(group,g,groupLabel(g));
 const notice=add(host,"p");notice.setAttribute("role","status");
 const summary=add(host,"p");summary.setAttribute("role","status");
 const counts=add(host,"p");counts.className="muted";
 const list=add(host,"div");list.className="civilian-results";
 function render(){
  const q=search.value.trim().toLowerCase(),cat=sector.value,g=group.value;
  const matches=rows.filter(r=>(!cat||r.products.some(p=>p.categories.includes(cat)))&&(!g||(g==="ungrouped"?!saved[r.id]:saved[r.id]===g))&&[r.name,...r.products.flatMap(p=>[p.product,...p.categories])].join(" ").toLowerCase().includes(q));
  summary.textContent=matches.length+" / "+rows.length+" "+L("public references","مرجعاً عاماً");
  counts.textContent=groups.map(g=>groupLabel(g)+": "+rows.filter(r=>saved[r.id]===g).length).join(" · ");
  list.replaceChildren();
  if(!matches.length)add(list,"p",L("No matching references","لا توجد مراجع مطابقة"));
  for(const r of matches){
   const card=add(list,"article");card.className="civilian-result";
   add(card,"h3",r.name);
   for(const p of r.products){
    add(card,"p",p.product+" · "+p.categories.map(sectorLabel).join(" / "));
    add(card,"small",L("Source scope: ","نطاق المصدر: ")+(p.sourceScope||L("Unknown","غير معلوم")));
    try{const u=new URL(p.source);if(["https:","http:"].includes(u.protocol)&&!u.username&&!u.password){const a=add(card,"a",L("Open source","فتح المصدر"));a.href=u.href;a.target="_blank";a.rel="noopener noreferrer";}}catch{}
   }
   const label=add(card,"label",L("My review group","مجموعة المراجعة"));const select=add(label,"select");option(select,"",L("Not grouped","غير مصنف للمراجعة"));for(const g of groups)option(select,g,groupLabel(g));select.value=saved[r.id]||"";
   select.onchange=()=>{if(groups.includes(select.value))saved[r.id]=select.value;else delete saved[r.id];try{env.localStorage.setItem(key,JSON.stringify(saved));stored=true;notice.textContent=L("Review group saved on this browser.","حُفظت مجموعة المراجعة في هذا المتصفح.");}catch{stored=false;notice.textContent=L("Review group changed for this session only.","تغيرت مجموعة المراجعة لهذه الجلسة فقط.");}render();};
  }
 }
 if(!stored)notice.textContent=L("Browser storage unavailable; session changes only.","التخزين غير متاح؛ التغييرات لهذه الجلسة فقط.");
 search.oninput=()=>render();sector.onchange=()=>render();group.onchange=()=>render();
 render();
 return {render,search,sector,group,summary,counts,list};
}
function tests(mount,data){
 const node=()=>({children:[],value:"",textContent:"",append(x){this.children.push(x)},replaceChildren(...x){this.children=x},setAttribute(){}});
 const doc={createElement:node};const store=new Map(),env={localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}};
 const host=node(),api=mount(doc,env,host,data);
 const checks=[];function check(v,n){if(!v)throw Error(n);checks.push(n);}
 check(api.list.children.length===20,"20 actual public references rendered");
 api.search.value="Tsinghua";api.search.oninput();check(api.list.children.length===1,"search returns matching record");
 api.search.value="";api.sector.value="Education";api.sector.onchange();check(api.list.children.length===5,"civilian-sector filter");
 const card=api.list.children[0],selector=card.children[card.children.length-1].children[0];selector.value="Reviewed";selector.onchange();
 check(JSON.parse(store.get("tvp-public-reference-review-v1"))["PUB-010"]==="Reviewed","review group persisted");
 api.sector.value="";api.group.value="Reviewed";api.group.onchange();check(api.list.children.length===1,"review group filter");
 const reopened=mount(doc,env,node(),data);reopened.group.value="Reviewed";reopened.group.onchange();check(reopened.list.children.length===1,"review group restored");
 const ar=mount(doc,env,node(),data,"Tsinghua",true);check(ar.summary.textContent.includes("مرجعاً")&&ar.list.children.length===1,"Arabic search and count");
 const bad={...data,rows:[...data.rows,{...data.rows[0],id:"DIR-X",booths:["X1"]}]};check(mount(doc,env,node(),bad).list.children.length===20,"public-only scope guard");
 return checks;
}
console.log(JSON.stringify(tests(mountCivilianLibrary,data),null,2));
