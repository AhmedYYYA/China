
import {chooseStorage} from "../services/storage.mjs";
import {createFoundation,directoryProjection,searchDirectory} from "../core/foundation.mjs";
async function startFoundation(doc=document,env=globalThis){
 const by=id=>doc.getElementById(id);
 const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 let app=null,state=null,rows=[],query="",country="all",page=0,busy=false,warning=null,invalidated=false;
 const say=(message,error=false)=>{by("message").textContent=message;by("message").dataset.error=String(error);};
 const settings=()=>state.privateWorkspace.records.settings[0];
 const L=(e,a)=>settings().language==="ar"?a:e;
 const number=n=>new Intl.NumberFormat(settings().language==="ar"?"ar-AE":"en-GB",{numberingSystem:settings().digits==="arabic"?"arab":"latn"}).format(n);
 const options=(id,items)=>'<label for="'+id+'">'+esc(items[0])+'</label><select id="'+id+'" data-pref="'+id+'">'+items.slice(1).map(([v,e,a])=>'<option value="'+v+'" '+(settings()[id]===v?"selected":"")+'>'+esc(L(e,a))+'</option>').join("")+'</select>';
 function renderRows(){
  const filtered=searchDirectory(rows,query,country),size=18;page=Math.max(0,Math.min(page,Math.ceil(filtered.length/size)-1));
  const list=filtered.slice(page*size,(page+1)*size);
  by("row-count").textContent=number(filtered.length)+" "+L("source records","سجلاً مصدرياً");
  by("rows").innerHTML=list.map(r=>'<article class="record"><strong><bdi>'+esc(r.name)+'</bdi></strong><span><bdi>'+esc(r.country)+'</bdi> · REF-025 / '+number(r.page)+'</span></article>').join("")||'<p>'+L("No matching records","لا توجد سجلات مطابقة")+'</p>';
  by("page-info").textContent=number(page+1)+" / "+number(Math.max(1,Math.ceil(filtered.length/size)));by("prev").disabled=page===0;by("next").disabled=(page+1)*size>=filtered.length;
 }
 function render(){
  const p=settings();doc.documentElement.lang=p.language;doc.documentElement.dir=p.language==="ar"?"rtl":"ltr";doc.documentElement.dataset.theme=p.theme==="system"?(env.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"):p.theme;
  by("subtitle").textContent=L("Application foundation · local engineering review","أساس التطبيق · مراجعة هندسية محلية");
  by("storage-title").textContent=L("Storage and data readiness","جاهزية التخزين والبيانات");
  by("storage-mode").textContent=app.kind==="indexeddb"?L("IndexedDB · transaction completed","IndexedDB · اكتملت المعاملة"):L("Memory only · export before closing","ذاكرة مؤقتة · صدّر قبل الإغلاق");
  by("storage-mode").dataset.persistent=String(app.kind==="indexeddb");
  by("data-count").textContent=number(rows.length);
  by("data-caption").textContent=L("Validated source rows; not verified attendance","سجلات مصدرية تم التحقق من بنيتها؛ لا تعني الحضور المؤكد");
  by("version").textContent=state.publicPackage.datasetVersion+" / "+L("Revision","المراجعة")+" "+number(state.revision);
  by("boundary").textContent=L("Staging data only. Source authentication and map permissions remain pending. No verified routing or release approval.","بيانات مرحلية فقط. توثيق المصدر وحقوق الخرائط قيد المراجعة. لا توجد ملاحة معتمدة أو موافقة إصدار.");
  by("pref-title").textContent=L("Local preferences","التفضيلات المحلية");
  by("prefs").innerHTML=[
   ["language",[L("Language","اللغة"),["ar","Arabic","العربية"],["en","English","الإنجليزية"]]],
   ["theme",[L("Appearance","المظهر"),["system","System","النظام"],["light","Light","فاتح"],["dark","Dark","داكن"]]],
   ["digits",[L("Numerals","الأرقام"),["western","Western","غربية"],["arabic","Arabic-Indic","عربية"]]],
   ["calendar",[L("Calendar preference","التقويم"),["gregory","Gregorian","ميلادي"],["hijri","Hijri","هجري"]]],
   ["context",[L("Workspace context","سياق العمل"),["prepare","Prepare","التحضير"],["explore","Explore","الزيارة"],["consolidate","Consolidate","التوثيق"]]]
  ].map(([id,x])=>options(id,x)).join("");
  by("backup-title").textContent=L("Local backup and recovery","النسخ الاحتياطي والاستعادة");
  by("backup-note").textContent=L("Export private JSON before restoring. Imports require validation and confirmation. Binary assets are not supported yet.","صدّر النسخة الخاصة قبل الاستعادة. يتطلب الاستيراد التحقق والتأكيد. المرفقات الثنائية غير مدعومة بعد.");
  for(const [id,e,a] of [["export-private","Export private backup","تصدير النسخة الخاصة"],["export-public","Export staging data","تصدير البيانات المرحلية"],["restore-private","Restore private JSON","استعادة النسخة الخاصة"],["update-public","Review public update","مراجعة تحديث البيانات"],["rollback","Rollback public update","التراجع عن التحديث"],["reload","Reload storage","إعادة قراءة التخزين"],["prev","Previous","السابق"],["next","Next","التالي"]])by(id).textContent=L(e,a);
  by("rollback").disabled=!state.publicBackup;
  by("directory-title").textContent=L("Exhibitor directory · source records","دليل الشركات · سجلات المصدر");
  by("query").placeholder=L("Search company, country or source ID","ابحث باسم الشركة أو الدولة أو المعرف");
  by("query").setAttribute("aria-label",L("Search directory","بحث الدليل"));
  by("country").setAttribute("aria-label",L("Country filter","تصفية الدولة"));
  by("country").innerHTML='<option value="all">'+L("All countries / regions","كل الدول والمناطق")+'</option>'+[...new Set(rows.map(r=>r.country))].sort().map(x=>'<option value="'+esc(x)+'" '+(country===x?"selected":"")+'>'+esc(x)+'</option>').join("");
  by("edition-status").textContent=by("edition-status").dataset.edition==="portable"?L("Portable · embedded resources; device offline test pending","محمول · موارد مضمنة؛ اختبار الجهاز دون اتصال معلق"):L("Web · cache installation and offline reload require verification","ويب · تثبيت التخزين المؤقت واختبار إعادة التحميل معلقان");
  renderRows();
 }
 async function operation(fn){
  if(busy||invalidated)return;busy=true;by("controls").inert=true;
  try{state=await fn();rows=directoryProjection(state.publicPackage);render();say(warning||L("Transaction completed","اكتملت المعاملة"),!!warning);}
  catch(e){say(e.message,true);if(state)render();}
  finally{busy=false;by("controls").inert=invalidated;}
 }
 function download(text,name){const url=env.URL.createObjectURL(new env.Blob([text],{type:"application/json"})),a=doc.createElement("a");a.href=url;a.download=name;a.click();env.setTimeout(()=>env.URL.revokeObjectURL(url),1000);}
 async function importFile(kind){
  const file=by("import-file").files?.[0];if(!file){say(L("Choose a JSON file first","اختر ملف JSON أولاً"),true);return;}
  if(file.size>134217728){say(L("Package exceeds input limit","حجم الحزمة يتجاوز الحد"),true);return;}
  try{const text=await file.text();
   if(kind==="private"){const counts=app.previewPrivate(text);const count=Object.values(counts).reduce((a,b)=>a+b,0);if(env.confirm(L("Replace private workspace with "+count+" records? Export current backup first.","استبدال المساحة الخاصة بـ "+count+" سجلاً؟ صدّر النسخة الحالية أولاً.")))await operation(()=>app.restorePrivate(text,true));}
   else {const diff=app.previewPublic(text);if(diff.conflicts.length){say(L("Update blocked: "+diff.conflicts.length+" changed/removed records require review.","التحديث معلق: "+diff.conflicts.length+" سجلاً يتطلب المراجعة."),true);return;}if(env.confirm(L("Apply validated update? Added: "+diff.added+"; unchanged: "+diff.unchanged,"تطبيق التحديث؟ إضافات: "+diff.added+"؛ دون تغيير: "+diff.unchanged)))await operation(()=>app.updatePublic(text,true));}
  }catch(e){say(e.message,true);}
 }
 try{
  let factory=null;try{factory=env.indexedDB;}catch{}
  const seed=JSON.parse(by("seed").textContent);const choice=await chooseStorage(factory,msg=>{invalidated=true;warning=msg;say(msg,true);by("controls").inert=true;});warning=choice.warning;app=createFoundation(choice.store);state=await app.boot(seed);rows=directoryProjection(state.publicPackage);render();if(warning)say(warning,true);by("controls").inert=invalidated;by("boot").hidden=true;
  doc.addEventListener("change",e=>{const k=e.target.dataset?.pref;if(k)operation(()=>app.setPreference(k,e.target.value));else if(e.target.id==="country"){country=e.target.value;page=0;renderRows();}});
  by("query").addEventListener("input",e=>{query=e.target.value;page=0;renderRows();});
  by("prev").addEventListener("click",()=>{page--;renderRows();});by("next").addEventListener("click",()=>{page++;renderRows();});
  by("export-private").addEventListener("click",()=>download(app.exportPrivate(),"tvp-private-backup.json"));
  by("export-public").addEventListener("click",()=>download(app.exportPublic(),"tvp-staging-data.json"));
  by("restore-private").addEventListener("click",()=>importFile("private"));by("update-public").addEventListener("click",()=>importFile("public"));
  by("rollback").addEventListener("click",()=>{if(env.confirm(L("Restore previous public snapshot?","استعادة نسخة البيانات العامة السابقة؟")))operation(()=>app.rollbackPublic(true));});
  by("reload").addEventListener("click",()=>operation(()=>app.reload()));
  env.matchMedia?.("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{if(settings().theme==="system")render();});
 }catch(e){by("boot").textContent="Startup blocked / تعذر التشغيل: "+e.message;by("controls").inert=true;say("Stored data has not been overwritten. / لم تُستبدل البيانات المخزنة.",true);}
}
export {startFoundation};
