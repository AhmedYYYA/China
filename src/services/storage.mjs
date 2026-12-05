
const DB_NAME="tvp-foundation-v1", DB_VERSION=1;
const STORE_NAMES=["meta","publicPackages","privateWorkspaces","publicBackups"];
const COPY=x=>JSON.parse(JSON.stringify(x));
const emptySnapshot=()=>({revision:0,publicPackage:null,privateWorkspace:null,publicBackup:null});
function assertRevision(expected,actual){if(!Number.isSafeInteger(expected)||expected<0||!Number.isSafeInteger(actual)||actual<0||expected!==actual){const e=Error("revision conflict; reload before saving");e.code="REVISION_CONFLICT";throw e;}if(actual===Number.MAX_SAFE_INTEGER)throw Error("revision limit reached");}
function copyStoragePatch(patch){if(!patch||Object.getPrototypeOf(patch)!==Object.prototype||!Object.keys(patch).length||Object.keys(patch).some(k=>!["publicPackage","privateWorkspace","publicBackup","privateRecovery","noteRecovery"].includes(k)||patch[k]===undefined))throw Error("invalid storage patch");return COPY(patch);}
function applyPatch(snapshot,expected,patch){
 assertRevision(expected,snapshot.revision);
 const next={...snapshot,...copyStoragePatch(patch),revision:snapshot.revision+1};for(const k of ["privateRecovery","noteRecovery"])if(next[k]===null)delete next[k];return next;
}
function createMemoryStore(initial=emptySnapshot()){
 let snapshot=COPY(initial),closed=false;
 return {kind:"memory",async read(){if(closed)throw Error("closed");return COPY(snapshot);},async commit(expected,patch){if(closed)throw Error("closed");const next=applyPatch(snapshot,expected,patch);snapshot=next;return next.revision;},close(){closed=true;}};
}
function openIndexedStore(factory,name=DB_NAME,onInvalidated=()=>{}){
 return new Promise((resolve,reject)=>{
  if(!factory||typeof factory.open!=="function"){reject(Error("IndexedDB unavailable"));return;}
  let req,settled=false;
  const fail=e=>{if(!settled){settled=true;reject(e);}};
  try{req=factory.open(name,DB_VERSION);}catch(e){fail(e);return;}
  req.onblocked=()=>fail(Error("IndexedDB upgrade blocked; close other tabs"));
  req.onerror=()=>fail(req.error||Error("IndexedDB open failed"));
  req.onupgradeneeded=()=>{const db=req.result;for(const n of STORE_NAMES)if(!db.objectStoreNames.contains(n))db.createObjectStore(n);};
  req.onsuccess=()=>{
   const db=req.result;if(settled){db.close();return;}settled=true;
   let closed=false;const close=()=>{closed=true;db.close();};
   db.onversionchange=()=>{close();onInvalidated("storage version changed; reopen application");};
   const store={kind:"indexeddb",close,read(){return new Promise((ok,bad)=>{
    if(closed){bad(Error("storage closed"));return;}
    let tx;try{tx=db.transaction(STORE_NAMES,"readonly");}catch(e){bad(e);return;}
    const reads=STORE_NAMES.map(n=>tx.objectStore(n).get("active"));reads.push(tx.objectStore("meta").get("privateRecovery"),tx.objectStore("meta").get("noteRecovery"));
    tx.oncomplete=()=>{const [revision,publicPackage,privateWorkspace,publicBackup,privateRecovery,noteRecovery]=reads.map(x=>x.result);ok({revision:revision??0,publicPackage:publicPackage??null,privateWorkspace:privateWorkspace??null,publicBackup:publicBackup??null,...(privateRecovery==null?{}:{privateRecovery}),...(noteRecovery==null?{}:{noteRecovery})});};
    tx.onabort=()=>bad(tx.error||Error("read aborted"));tx.onerror=()=>{};
   });},commit(expected,patch){return new Promise((ok,bad)=>{
    if(closed){bad(Error("storage closed"));return;}
    let tx,safePatch;try{safePatch=copyStoragePatch(patch);tx=db.transaction(STORE_NAMES,"readwrite");}catch(e){bad(e);return;}
    let error=null,nextRevision=null;const meta=tx.objectStore("meta"),read=meta.get("active");
    read.onsuccess=()=>{try{
     const revision=read.result??0;assertRevision(expected,revision);nextRevision=revision+1;
     const names={publicPackage:"publicPackages",privateWorkspace:"privateWorkspaces",publicBackup:"publicBackups"};
     for(const [k,v] of Object.entries(safePatch)){if(k==="privateRecovery"||k==="noteRecovery"){if(v===null)meta.delete(k);else meta.put(v,k);}else tx.objectStore(names[k]).put(v,"active");}
     meta.put(nextRevision,"active");
    }catch(e){error=e;try{tx.abort();}catch{}}};
    tx.oncomplete=()=>ok(nextRevision);tx.onabort=()=>bad(error||tx.error||Error("transaction aborted"));tx.onerror=()=>{};
   });}};
   resolve(store);
  };
 });
}
async function chooseStorage(factory,onInvalidated){
 try{return {store:await openIndexedStore(factory,DB_NAME,onInvalidated),warning:null};}catch(e){return {store:createMemoryStore(),warning:"Persistent storage unavailable: "+e.message+". Export before closing."};}
}
// Browser retention is a hint, never an assurance that user data cannot be deleted.
async function localRetentionStatus(env,kind,request=false){
 if(kind!=="indexeddb")return "memory";
 try{
  const storage=env.navigator?.storage;
  const method=request?"persist":"persisted";
  if(typeof storage?.[method]!=="function")return "unsupported";
  const result=await storage[method]();
  return result===true?"persistent":result===false?"best-effort":"unknown";
 }catch{return "unknown";}
}
function localBackupFile(env,text,name){
 if(typeof env.File!=="function"||typeof env.navigator?.share!=="function"||typeof env.navigator?.canShare!=="function")return null;
 try{
  const file=new env.File([text],name,{type:"application/json"});
  const payload={files:[file]};
  return env.navigator.canShare(payload)===true?payload:null;
 }catch{return null;}
}
async function readLocalJsonFile(file,env){
 if(!file||!Number.isFinite(file.size)||file.size<0||file.size>134217728)throw Error("Choose a JSON file within the size limit");
 if(typeof file.text==="function")return await file.text();
 if(typeof env.FileReader!=="function")throw Error("Local file reading unavailable");
 return new Promise((resolve,reject)=>{const reader=new env.FileReader();reader.onload=()=>typeof reader.result==="string"?resolve(reader.result):reject(Error("Invalid local file"));reader.onerror=()=>reject(reader.error??Error("Local file reading failed"));reader.onabort=()=>reject(Error("Local file reading cancelled"));try{reader.readAsText(file,"UTF-8");}catch(e){reject(e);}});
}

export {DB_NAME,DB_VERSION,STORE_NAMES,COPY,emptySnapshot,applyPatch,createMemoryStore,openIndexedStore,chooseStorage,localRetentionStatus,localBackupFile,readLocalJsonFile};
