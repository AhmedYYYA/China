
import {makeContract,validatePackage,parsePackage,previewPublicUpdate,applyPublicUpdate} from "../../schemas/m02-contract.mjs";
import {COPY} from "../services/storage.mjs";
import {applyAdministrativeCommand,applyKnowledgeCommand} from "../modules/administrative.mjs";
const FOUNDATION_VERSION="0.1.3-foundation";
function requirePackage(p,type,context=null){
 if(!p||p.packageType!==type)throw Error("incorrect package scope");
 const v=validatePackage(p,context);if(!v.ok)throw Error(v.errors.slice(0,8).join("; "));
 if(type==="public"&&(p.records.publicAssets.length||p.manifest.assetIds.length))throw Error("public binary assets are not supported; preserve original package");
 return p;
}
function newWorkspace(pub,now){
 const records=Object.fromEntries(makeContract().privateKeys.map(k=>[k,[]]));
 records.settings.push({id:"LOCAL-SETTINGS",revision:1,createdAt:now,updatedAt:now,language:"ar",theme:"system",digits:"western",calendar:"gregory",activeEventId:pub.eventId,activeDate:null,context:"prepare"});
 return requirePackage({schemaVersion:"1.0.0",packageType:"private",datasetVersion:"1.0.0-workspace",createdAt:now,sourceAsOfDate:null,eventId:pub.eventId,records,manifest:{sourceFiles:[],assetIds:[],sourcePackageVersion:null,stage:"workspace",publicationApproved:false,routingApproved:false}},"private",pub);
}
function inspectSnapshot(s){
 if(!s||!Number.isSafeInteger(s.revision)||s.revision<0)throw Error("invalid storage revision");
 if(s.publicPackage===null&&s.privateWorkspace===null&&s.publicBackup===null&&s.revision===0)return s;
 requirePackage(s.publicPackage,"public");requirePackage(s.privateWorkspace,"private",s.publicPackage);
 if(s.revision===0)throw Error("nonempty snapshot has zero revision");
 if(s.publicPackage.eventId!==s.privateWorkspace.eventId)throw Error("workspace event mismatch");
 if(s.privateWorkspace.records.settings.length!==1)throw Error("exactly one settings record required");
 if(s.publicBackup!==null){requirePackage(s.publicBackup,"public");if(s.publicBackup.eventId!==s.publicPackage.eventId)throw Error("backup event mismatch");}
 return s;
}
function directoryProjection(pub){
 return requirePackage(pub,"public").records.sourceRows.map(r=>({id:r.id,name:r.companyNameAsPrinted,country:r.countryRegionAsPrinted,page:r.sourcePage}));
}
function searchDirectory(rows,query="",country="all"){
 const q=String(query).slice(0,500).trim().toLocaleLowerCase();
 return rows.filter(r=>(country==="all"||r.country===country)&&(!q||[r.id,r.name,r.country].some(v=>v.toLocaleLowerCase().includes(q))));
}
function createFoundation(store,clock=()=>new Date().toISOString()){
 let state=null,recovery=null;
 const active=()=>{if(!state)throw Error("not initialized");return state;};
 async function reload(){const raw=await store.read();const checked=inspectSnapshot(raw);state=checked;recovery=null;return COPY(state);}
 async function boot(seed){
  requirePackage(seed,"public");
  const raw=await store.read();inspectSnapshot(raw);
  if(raw.revision===0){const pub=COPY(seed),workspace=newWorkspace(pub,clock());const next=inspectSnapshot({revision:1,publicPackage:pub,privateWorkspace:workspace,publicBackup:null});try{const committed=await store.commit(0,{publicPackage:pub,privateWorkspace:workspace});if(committed!==1)throw Error("unexpected initial revision; reopen storage");state=next;return COPY(state);}catch(e){if(e.code!=="REVISION_CONFLICT")throw e;const winner=inspectSnapshot(await store.read());if(winner.revision===0||winner.publicPackage.eventId!==pub.eventId)throw e;state=winner;return COPY(state);}}
  if(raw.publicPackage.eventId!==seed.eventId){state=null;throw Error("stored event differs from embedded event; preserve storage and use the matching edition");}state=raw;return COPY(state);
 }
 async function write(patch){const s=active(),next=inspectSnapshot({...s,...COPY(patch),revision:s.revision+1});const revision=await store.commit(s.revision,patch);if(revision!==next.revision)throw Error("unexpected committed revision; reload storage before retrying");state=next;recovery=null;return COPY(state);}
 // Session-only checkpoint. Kept only after a successful replacement, never after an ordinary subsequent save.
 async function replacePrivate(p){const previous=active().privateWorkspace;const result=await write({privateWorkspace:p});recovery={workspace:previous,revision:result.revision};return result;}

 return {kind:store.kind,boot,reload,snapshot:()=>COPY(active()),
  async setPreference(key,value){
   const allowed={language:["ar","en"],theme:["light","dark","system"],digits:["western","arabic"],calendar:["gregory","hijri"],context:["prepare","explore","consolidate"]};
   if(!Object.hasOwn(allowed,key)||!allowed[key].includes(value))throw Error("invalid preference");
   const s=active(),w=COPY(s.privateWorkspace);
   if(w.records.settings.length!==1)throw Error("settings identity review required");
   const settings=w.records.settings[0];settings[key]=value;settings.revision++;settings.updatedAt=clock();
   requirePackage(w,"private",s.publicPackage);return write({privateWorkspace:w});
  },
  async administrative(command){const s=active(),w=applyAdministrativeCommand(s.privateWorkspace,s.publicPackage,command,clock());requirePackage(w,"private",s.publicPackage);return write({privateWorkspace:w});},
  async knowledge(command){const s=active(),w=applyKnowledgeCommand(s.privateWorkspace,s.publicPackage,command,clock(),s.revision);requirePackage(w,"private",s.publicPackage);return write({privateWorkspace:w});},
  previewPublic(text){const s=active(),p=requirePackage(parsePackage(text),"public");return previewPublicUpdate(s.publicPackage,p,s.privateWorkspace);},
  async updatePublic(text,approved=false){
   const s=active(),next=requirePackage(parsePackage(text),"public");
   const result=applyPublicUpdate(s.publicPackage,next,s.privateWorkspace,approved);
   return write({publicPackage:result.publicPackage,publicBackup:result.backup});
  },
  exportPrivate(){const s=active();return JSON.stringify(s.privateWorkspace,null,2);},
  exportPublic(){return JSON.stringify(active().publicPackage,null,2);},
  recoveryInfo(){return recovery&&active().revision===recovery.revision?{revision:recovery.revision,recordCount:Object.values(recovery.workspace.records).reduce((n,x)=>n+x.length,0)}:null;},
  exportRecovery(){if(!recovery||active().revision!==recovery.revision)throw Error("no current session recovery checkpoint");return JSON.stringify(recovery.workspace,null,2);},
  async undoPrivateReplacement(approved=false){if(approved!==true||!recovery||active().revision!==recovery.revision)throw Error("current checkpoint and explicit approval required");const previous=recovery.workspace;requirePackage(previous,"private",active().publicPackage);return write({privateWorkspace:previous});},
  previewPrivate(text){const s=active(),p=requirePackage(parsePackage(text,s.publicPackage),"private",s.publicPackage);
   if(p.eventId!==s.publicPackage.eventId)throw Error("workspace event mismatch");
   if(p.records.settings.length!==1)throw Error("exactly one settings record required");
   return Object.fromEntries(Object.entries(p.records).map(([k,v])=>[k,v.length]));},
  async restorePrivate(text,approved=false){
   if(approved!==true)throw Error("restore requires explicit approval");
   const s=active(),p=requirePackage(parsePackage(text,s.publicPackage),"private",s.publicPackage);
   if(p.eventId!==s.publicPackage.eventId)throw Error("workspace event mismatch");
   if(p.records.settings.length!==1)throw Error("exactly one settings record required");
   return replacePrivate(p);
  },
  verifyResetBackup(text){const s=active(),p=requirePackage(parsePackage(text,s.publicPackage),"private",s.publicPackage);if(JSON.stringify(p)!==JSON.stringify(s.privateWorkspace))throw Error("reset requires an exact current private JSON backup; export again");return true;},
  async resetPrivate(text,approved=false){if(approved!==true)throw Error("reset requires explicit approval");const s=active(),p=requirePackage(parsePackage(text,s.publicPackage),"private",s.publicPackage);if(JSON.stringify(p)!==JSON.stringify(s.privateWorkspace))throw Error("reset requires an exact current private JSON backup; export again");return replacePrivate(newWorkspace(s.publicPackage,clock()));},
  async rollbackPublic(approved=false){
   if(!approved)throw Error("rollback requires explicit approval");
   const s=active();if(!s.publicBackup)throw Error("no previous public snapshot");
   requirePackage(s.publicBackup,"public");requirePackage(s.privateWorkspace,"private",s.publicBackup);
   if(s.publicBackup.eventId!==s.publicPackage.eventId)throw Error("backup event mismatch");
   return write({publicPackage:s.publicBackup,publicBackup:s.publicPackage});
  },close(){recovery=null;store.close();}
 };
}
export {FOUNDATION_VERSION,requirePackage,newWorkspace,inspectSnapshot,directoryProjection,searchDirectory,createFoundation};
