function mountCivilianLibrary(doc,env,host,data,query="",arabic=false,filtersState=null){
 const L=(en,ar)=>arabic?ar:en, key="tvp-public-reference-review-v1";
 const rows=data.rows.filter(r=>r.id.startsWith("PUB-")&&r.booths.length===0);
 const groups=["To read","Reviewed","Follow-up"];
 const sectors=[...new Set(rows.flatMap(r=>r.products.flatMap(p=>p.categories)))].sort();
 let saved={},stored=true;
 const pendingReviews=new Map();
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
 const search=control(L("Search references","بحث المراجع"),"input");search.type="search";search.maxLength=500;search.value=typeof filtersState?.query==="string"?filtersState.query.slice(0,500):query;
 const sector=control(L("Civilian sector","القطاع المدني"),"select");option(sector,"",L("All sectors","كل القطاعات"));
 for(const s of sectors)option(sector,s,sectorLabel(s)+" ("+rows.filter(r=>r.products.some(p=>p.categories.includes(s))).length+")");
 const group=control(L("My review group","مجموعة المراجعة"),"select");option(group,"",L("All groups","كل المجموعات"));option(group,"ungrouped",L("Not grouped","غير مصنف للمراجعة"));for(const g of groups)option(group,g,groupLabel(g));
 if(filtersState){sector.value=sectors.includes(filtersState.sector)?filtersState.sector:"";group.value=[...groups,"ungrouped"].includes(filtersState.group)?filtersState.group:"";}
 const reset=add(host,"button",L("Clear filters","مسح المرشحات"));reset.type="button";
 const notice=add(host,"p");notice.setAttribute("role","status");
 const backup=add(host,"details");add(backup,"summary",L("Review backup and recovery","نسخ احتياطي واستعادة للمراجعات"));
 add(backup,"p",L("Back up review groups for these independent civilian references only. Restore merges new assignments and keeps existing assignments when they conflict.","نسخ احتياطي لمجموعات مراجعة المراجع المدنية المستقلة فقط. تضيف الاستعادة التصنيفات الجديدة وتحتفظ بالتصنيفات الحالية عند التعارض."));
 const backupLabel=add(backup,"label",L("Review backup JSON — copy or paste","بيانات النسخ الاحتياطي JSON — نسخ أو لصق"));
 const backupText=add(backupLabel,"textarea");backupText.rows=5;backupText.maxLength=16384;backupText.spellcheck=false;
 const exportReview=add(backup,"button",L("Generate backup","إنشاء نسخة احتياطية"));exportReview.type="button";
 const importReview=add(backup,"button",L("Restore and merge","استعادة ودمج"));importReview.type="button";
 const backupStatus=add(backup,"p");backupStatus.setAttribute("role","status");
 const allowedIds=new Set(rows.map(r=>r.id));
 const cleanReviews=obj=>{const out={};for(const r of rows)if(groups.includes(obj?.[r.id]))out[r.id]=obj[r.id];return out;};
 function overlayPending(fresh){
  const next={...fresh};
  for(const [id,g] of pendingReviews){if(groups.includes(g))next[id]=g;else delete next[id];}
  return next;
 }
 function readCurrentReviews(){return overlayPending(cleanReviews(JSON.parse(env.localStorage.getItem(key)||"{}")));}
 function persistReviews(next){env.localStorage.setItem(key,JSON.stringify(next));saved=next;pendingReviews.clear();stored=true;}
 function validateReviewBackup(text){
  if(typeof text!=="string"||!text.trim()||text.length>16384)throw Error("invalid size");
  const obj=JSON.parse(text);
  if(!obj||obj.format!=="TVP-civilian-review-backup-1"||!obj.reviews||typeof obj.reviews!=="object"||Array.isArray(obj.reviews))throw Error("invalid format");
  const items=Object.entries(obj.reviews);
  if(items.length>allowedIds.size||items.some(([id,g])=>!allowedIds.has(id)||!groups.includes(g)))throw Error("invalid assignment");
  return Object.fromEntries(items);
 }
 exportReview.onclick=()=>{
  try{saved=readCurrentReviews();}catch{}
  backupText.value=JSON.stringify({format:"TVP-civilian-review-backup-1",reviews:cleanReviews(saved)},null,2);
  backupStatus.textContent=L("Backup generated. Copy the JSON to your own file.","تم إنشاء النسخة. انسخ بيانات JSON إلى ملفك الخاص.");render();
 };
 importReview.onclick=()=>{
  try{
   const incoming=validateReviewBackup(backupText.value);
   const next=readCurrentReviews();let added=0,conflicts=0;
   for(const [id,g] of Object.entries(incoming)){if(Object.hasOwn(next,id)){if(next[id]!==g)conflicts++;}else{next[id]=g;added++;}}
   persistReviews(next);
   notice.textContent=L("Review groups saved on this browser.","حُفظت مجموعات المراجعة في هذا المتصفح.");
   backupStatus.textContent=L("Added: ","تمت إضافة: ")+added+L(" · Existing conflicting assignments kept: "," · التصنيفات الحالية المتعارضة المحفوظة: ")+conflicts;render();
  }catch{backupStatus.textContent=L("Restore failed: invalid backup or unavailable storage. Existing assignments retained.","تعذرت الاستعادة: نسخة غير صالحة أو تخزين غير متاح. تم الاحتفاظ بالتصنيفات الحالية.");}
 };
 const summary=add(host,"p");summary.setAttribute("role","status");
 const counts=add(host,"p");counts.className="muted";
 const list=add(host,"div");list.className="civilian-results";
 function render(){
  if(filtersState){filtersState.query=search.value.slice(0,500);filtersState.sector=sector.value;filtersState.group=group.value;}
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
    add(card,"small",L("Source scope: ","نطاق المصدر: ")+(p.sourceScope||L("Unknown","غير معلوم"))+" · "+L("Reviewed: ","تاريخ المراجعة: ")+(p.reviewedOn||L("Unknown","غير معلوم")));
    try{const u=new URL(p.source);if(["https:","http:"].includes(u.protocol)&&!u.username&&!u.password){const a=add(card,"a",L("Open source","فتح المصدر"));a.href=u.href;a.target="_blank";a.rel="noopener noreferrer";}}catch{}
   }
   const label=add(card,"label",L("My review group","مجموعة المراجعة"));const select=add(label,"select");option(select,"",L("Not grouped","غير مصنف للمراجعة"));for(const g of groups)option(select,g,groupLabel(g));select.value=saved[r.id]||"";
   select.onchange=()=>{const value=groups.includes(select.value)?select.value:null;pendingReviews.set(r.id,value);if(value)saved[r.id]=value;else delete saved[r.id];try{saved=readCurrentReviews();persistReviews(saved);notice.textContent=L("Review group saved on this browser.","حُفظت مجموعة المراجعة في هذا المتصفح.");}catch{stored=false;notice.textContent=L("Review group changed for this session only.","تغيرت مجموعة المراجعة لهذه الجلسة فقط.");}render();};
  }
 }
 if(!stored)notice.textContent=L("Browser storage unavailable; session changes only.","التخزين غير متاح؛ التغييرات لهذه الجلسة فقط.");
 search.oninput=()=>render();sector.onchange=()=>render();group.onchange=()=>render();reset.onclick=()=>{search.value="";sector.value="";group.value="";render();};
 render();
 return {render,search,sector,group,summary,counts,list,reset,backupText,exportReview,importReview,backupStatus};
}
