const LOCAL_DB_NAME="tvp-local-exhibition-v1";
function configureLocalPackage(text){
 const p=requirePackage(parsePackage(text),"public");
 if(p.eventId!=="EVT-ZH2026"||p.datasetVersion!=="0.5.0-staging")throw Error("Select the matching M08 exhibition package.");
 if(p.manifest.publicationApproved||p.manifest.routingApproved)throw Error("Unexpected release flags.");
 LOCAL_DATA_MODE=true;DB_NAME=LOCAL_DB_NAME;return p;
}
async function readSavedLocalPackage(factory,open=openIndexedStore){
 let store;try{
  store=await open(factory,LOCAL_DB_NAME);
  const raw=inspectSnapshot(await store.read());
  if(raw.revision===0)throw Error("No saved workspace. Select the exhibition JSON first.");
  return configureLocalPackage(JSON.stringify(raw.publicPackage));
 }finally{store?.close();}
}
async function prepareOfflineShell(doc,env){
 const status=doc.getElementById("cache-status");
 if(!env.navigator?.serviceWorker||env.location.protocol!=="https:"){status.textContent="Offline shell unavailable / التخزين دون اتصال غير متاح";return false;}
 try{
  const scope=new URL("./",env.location.href);
  if(scope.pathname!=="/China/")throw Error("Unexpected hosting path");
  const registration=await env.navigator.serviceWorker.register(new URL("sw.js",scope).href,{scope:scope.pathname});
  const ready=registration.active?.state==="activated";
  status.textContent=ready?"Offline shell registered; test offline before relying on it / غلاف التطبيق مسجل؛ اختبر دون اتصال":"Offline shell installation pending / تثبيت غلاف التطبيق معلق";
  return ready;
 }catch(e){status.textContent="Offline shell not ready / غلاف التطبيق غير جاهز: "+e.message;return false;}
}
function createVisitorImageStore(env){
 const name="tvp-visitor-image-reference-v1";
 async function access(mode,operation){
  if(!env.indexedDB)throw Error("Browser storage unavailable");
  const db=await new Promise((resolve,reject)=>{const req=env.indexedDB.open(name,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains("images"))req.result.createObjectStore("images");};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||Error("Open failed"));req.onblocked=()=>reject(Error("Storage blocked"));});
  try{return await new Promise((resolve,reject)=>{const tx=db.transaction("images",mode),request=operation(tx.objectStore("images"));let result;request.onsuccess=()=>{result=request.result;};tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error||request.error||Error("Storage transaction failed"));tx.onabort=()=>reject(tx.error||Error("Storage transaction aborted"));});}finally{db.close();}
 }
 return {read:()=>access("readonly",s=>s.get("current")),save:value=>access("readwrite",s=>s.put(value,"current")),remove:()=>access("readwrite",s=>s.delete("current"))};
}
function mountVisitorPlan(doc,env,host,state,arabic=false,store=createVisitorImageStore(env)){
 const L=(en,ar)=>arabic?ar:en;
 const add=(p,tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;p.append(n);return n;};
 const acceptable=f=>!!f&&["image/png","image/jpeg","image/webp"].includes(f.type)&&Number.isFinite(f.size)&&f.size>0&&f.size<=12*1024*1024;
 const clamp=z=>Number.isFinite(z)?Math.max(1,Math.min(5,z)):1;
 host.replaceChildren();
 add(host,"h2",L("Visitor floor-plan reference","مرجع مخطط الزوار"));
 add(host,"p",L("Open a permitted public visitor map image. Local reference only; no verified locations or routes.","افتح صورة مخطط زوار عام مصرح بها. مرجع محلي فقط؛ لا مواقع أو مسارات متحققة."));
 const label=add(host,"label",L("Open image (PNG, JPEG, WebP; max 12 MiB)","فتح صورة (PNG، JPEG، WebP؛ حتى 12 MiB)"));
 const input=add(label,"input");input.type="file";input.accept="image/png,image/jpeg,image/webp";
 const bar=add(host,"div");bar.className="visitor-map-tools";
 const button=(parent,en,ar)=>{const b=add(parent,"button",L(en,ar));b.type="button";return b;};
 const minus=button(bar,"Zoom out","تصغير"),plus=button(bar,"Zoom in","تكبير"),fit=button(bar,"Fit","ملاءمة"),clear=button(bar,"Remove image","إزالة الصورة");
 const zoomLabel=add(bar,"span");zoomLabel.setAttribute("aria-live","polite");
 const storage=add(host,"div");storage.className="visitor-map-tools";
 const save=button(storage,"Save image locally","حفظ الصورة محلياً"),restore=button(storage,"Open saved image","فتح الصورة المحفوظة"),forget=button(storage,"Delete saved image","حذف الصورة المحفوظة");
 add(host,"small",L("Saving is optional and stays in this browser. Do not save on shared devices.","الحفظ اختياري ويظل في هذا المتصفح. لا تحفظ على أجهزة مشتركة."));
 const status=add(host,"p");status.setAttribute("role","status");
 const viewport=add(host,"div");viewport.className="visitor-map-viewport";viewport.tabIndex=0;viewport.setAttribute("aria-label",L("Scrollable map image","صورة مخطط قابلة للتمرير"));
 const img=add(viewport,"img");img.alt=L("User-supplied visitor floor plan","مخطط الزوار الذي اختاره المستخدم");img.draggable=false;
 let url=null,candidate=null,disposed=false,ready=false,busy=false,revision=0;
 state.zoom=clamp(state.zoom);
 function revoke(u){if(u)env.URL.revokeObjectURL(u);}
 function cancelCandidate(){revision++;if(candidate){candidate.probe.onload=null;candidate.probe.onerror=null;revoke(candidate.url);candidate=null;}}
 function controls(){
  const z=state.zoom;zoomLabel.textContent=Math.round(z*100)+"%";
  minus.disabled=!ready||z<=1;plus.disabled=!ready||z>=5;fit.disabled=!ready;
  clear.disabled=busy||(!state.file&&!candidate);input.disabled=busy;
  save.disabled=busy||!ready||!!candidate;restore.disabled=busy||!!candidate;forget.disabled=busy;
  viewport.hidden=!ready;img.style.width=(z*100)+"%";
 }
 function setZoom(z){if(!ready)return;state.zoom=clamp(z);controls();}
 function select(file,zoom=1){
  if(disposed||busy||!file)return false;
  if(!acceptable(file)){status.textContent=L("Choose a PNG, JPEG or WebP image no larger than 12 MiB.","اختر صورة PNG أو JPEG أو WebP لا تتجاوز 12 MiB.");return false;}
  cancelCandidate();const token=revision;let u=null;
  try{
   u=env.URL.createObjectURL(file);const probe=doc.createElement("img");candidate={url:u,probe};
   probe.onload=()=>{if(disposed||token!==revision)return;candidate=null;const prior=url;url=u;img.src=u;revoke(prior);state.file=file;state.zoom=clamp(zoom);ready=true;status.textContent=L("Local image: ","الصورة المحلية: ")+(file.name||L("Saved image","الصورة المحفوظة"));controls();};
   probe.onerror=()=>{if(disposed||token!==revision)return;cancelCandidate();status.textContent=L("Invalid image; previous image retained.","صورة غير صالحة؛ تم الاحتفاظ بالصورة السابقة.");controls();};
   status.textContent=L("Opening local image…","جارٍ فتح الصورة المحلية…");controls();probe.src=u;return true;
  }catch{if(candidate)cancelCandidate();else revoke(u);status.textContent=L("Unable to open image; previous image retained.","تعذر فتح الصورة؛ تم الاحتفاظ بالصورة السابقة.");controls();return false;}
 }
 async function storageAction(action){
  if(disposed||busy||((action==="save"||action==="restore")&&candidate))return false;
  busy=true;controls();
  try{
   if(action==="save"){if(!ready||!state.file)throw Error("No decoded image");await store.save({file:state.file,zoom:state.zoom});if(!disposed)status.textContent=L("Image saved in this browser.","حُفظت الصورة في هذا المتصفح.");}
   if(action==="restore"){const item=await store.read();if(disposed)return false;if(!item||!acceptable(item.file)){status.textContent=L("No valid saved image; current image retained.","لا توجد صورة محفوظة صالحة؛ تم الاحتفاظ بالصورة الحالية.");return false;}busy=false;return select(item.file,item.zoom);}
   if(action==="forget"){await store.remove();if(!disposed)status.textContent=L("Saved image deleted; current view retained.","حُذفت الصورة المحفوظة؛ تم الاحتفاظ بالعرض الحالي.");}
   return true;
  }catch{if(!disposed)status.textContent=L("Local storage unavailable or operation failed; current image retained.","التخزين المحلي غير متاح أو تعذرت العملية؛ تم الاحتفاظ بالصورة الحالية.");return false;}
  finally{busy=false;if(!disposed)controls();}
 }
 input.onchange=()=>{select(input.files?.[0]);input.value="";};
 minus.onclick=()=>setZoom(state.zoom-.25);plus.onclick=()=>setZoom(state.zoom+.25);fit.onclick=()=>{setZoom(1);viewport.scrollLeft=0;viewport.scrollTop=0;};
 clear.onclick=()=>{if(busy||disposed)return;cancelCandidate();revoke(url);url=null;ready=false;state.file=null;state.zoom=1;img.removeAttribute("src");status.textContent=L("No map image selected.","لم تُحدد صورة مخطط.");controls();};
 save.onclick=()=>storageAction("save");restore.onclick=()=>storageAction("restore");forget.onclick=()=>storageAction("forget");
 if(state.file)select(state.file,state.zoom);else status.textContent=L("No map image selected.","لم تُحدد صورة مخطط.");
 controls();
 return {select,dispose(){disposed=true;cancelCandidate();revoke(url);url=null;img.removeAttribute("src");},input,minus,plus,fit,clear,save,restore,forget,img,viewport,status,zoomLabel};
}
