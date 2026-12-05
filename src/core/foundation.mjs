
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
function validateNoteRecovery(x,eventId){
 if(!x||Object.getPrototypeOf(x)!==Object.prototype||Object.keys(x).some(k=>!["captureMode","eventId","observation","savedAt","summary","title","purpose","administrativeOutcome","followUp","administrativeAppointmentId"].includes(k))||x.eventId!==eventId||!["quick","structured","detailed"].includes(x.captureMode)||typeof x.savedAt!=="string"||!Number.isFinite(Date.parse(x.savedAt)))throw Error("invalid unfinished note recovery");
 for(const [k,n] of [["title",500],["summary",12000],["observation",12000]])if(typeof x[k]!=="string"||x[k].length>n)throw Error("invalid unfinished note recovery text");
 for(const k of ["purpose","administrativeOutcome","followUp"])if(x[k]!==undefined&&(typeof x[k]!=="string"||x[k].length>12000))throw Error("invalid recovery detail");
 if(x.administrativeAppointmentId!==undefined&&x.administrativeAppointmentId!==null&&(typeof x.administrativeAppointmentId!=="string"||!/^ADM-[A-Za-z0-9_-]{1,90}$/.test(x.administrativeAppointmentId)))throw Error("invalid recovery appointment link");
 if(![x.title,x.summary,x.observation,x.purpose,x.administrativeOutcome,x.followUp].some(v=>v?.trim()))throw Error("unfinished note recovery is empty");return x;
}
function recoveryAppointmentAvailable(workspace,recovery){return !recovery.administrativeAppointmentId||workspace.records.appointments.some(a=>a.id===recovery.administrativeAppointmentId&&a.eventId===recovery.eventId&&a.participationId===null&&a.visitId===null&&a.locationId===null);}
function inspectSnapshot(s){
 if(!s||!Number.isSafeInteger(s.revision)||s.revision<0)throw Error("invalid storage revision");
 if(s.publicPackage===null&&s.privateWorkspace===null&&s.publicBackup===null&&s.revision===0&&!s.privateRecovery&&!s.noteRecovery)return s;
 requirePackage(s.publicPackage,"public");requirePackage(s.privateWorkspace,"private",s.publicPackage);
 if(s.revision===0)throw Error("nonempty snapshot has zero revision");
 if(s.publicPackage.eventId!==s.privateWorkspace.eventId)throw Error("workspace event mismatch");
 if(s.privateWorkspace.records.settings.length!==1)throw Error("exactly one settings record required");
 if(s.publicBackup!==null){requirePackage(s.publicBackup,"public");if(s.publicBackup.eventId!==s.publicPackage.eventId)throw Error("backup event mismatch");}
 if(s.privateRecovery!=null){const p=s.privateRecovery;if(!Number.isSafeInteger(p.revision)||p.revision<1||p.revision>s.revision)throw Error("invalid recovery revision");if(p.revision===s.revision){requirePackage(p.workspace,"private",s.publicPackage);if(p.workspace.eventId!==s.publicPackage.eventId||p.workspace.records.settings.length!==1)throw Error("invalid recovery workspace");}}
 if(s.noteRecovery!=null)validateNoteRecovery(s.noteRecovery,s.publicPackage.eventId);
 return s;
}
function directoryProjection(pub){
 return requirePackage(pub,"public").records.sourceRows.map(r=>({id:r.id,name:r.companyNameAsPrinted,country:r.countryRegionAsPrinted,page:r.sourcePage}));
}
function searchDirectory(rows,query="",country="all"){
 const q=String(query).slice(0,500).trim().toLocaleLowerCase();
 return rows.filter(r=>(country==="all"||r.country===country)&&(!q||[r.id,r.name,r.country].some(v=>v.toLocaleLowerCase().includes(q))));
}
// Compare validated private JSON without exposing record contents in the review summary.
function samePrivateJson(a,b){
 if(a===b)return true;
 if(!a||!b||typeof a!=="object"||typeof b!=="object"||Array.isArray(a)!==Array.isArray(b))return false;
 if(Array.isArray(a))return a.length===b.length&&a.every((x,i)=>samePrivateJson(x,b[i]));
 const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&samePrivateJson(a[k],b[k]));
}
function summarizePrivateReplacement(current,incoming){
 const collections={},totals={current:0,incoming:0,added:0,removed:0,changed:0,unchanged:0};
 for(const key of Object.keys(current.records)){
  const before=current.records[key],after=incoming.records[key],old=new Map(before.map(r=>[r.id,r])),next=new Map(after.map(r=>[r.id,r]));
  const counts={current:before.length,incoming:after.length,added:0,removed:0,changed:0,unchanged:0};
  for(const [id,r] of next){if(!old.has(id))counts.added++;else if(samePrivateJson(old.get(id),r))counts.unchanged++;else counts.changed++;}
  for(const id of old.keys())if(!next.has(id))counts.removed++;
  const orderChanged=!samePrivateJson(before.filter(r=>next.has(r.id)).map(r=>r.id),after.filter(r=>old.has(r.id)).map(r=>r.id));
  collections[key]={...counts,orderChanged};
  for(const k of Object.keys(totals))totals[k]+=counts[k];
 }
 const {records:ignoredCurrent,...currentMetadata}=current,{records:ignoredIncoming,...incomingMetadata}=incoming;
 return {collections,totals,metadataChanged:!samePrivateJson(currentMetadata,incomingMetadata)};
}

// Emergency text export does not depend on storage and cannot overwrite a saved note.
function exportUnsavedNoteText(form){
 if(!form||typeof form!=="object")throw Error("note form required");
 const fields={};
 for(const [key,max] of [["title",500],["summary",12000],["observation",12000],["purpose",12000],["administrativeOutcome",12000],["followUp",12000]]){
  const value=form[key]??"";if(typeof value!=="string"||value.length>max)throw Error("invalid unsaved note text");fields[key]=value;
 }
 if(!Object.values(fields).some(v=>v.trim()))throw Error("no unsaved text to export");
 if(!["quick","structured","detailed"].includes(form.captureMode))throw Error("invalid capture mode");
 return JSON.stringify({kind:"unsaved-personal-note-text",saved:false,importableBackup:false,captureMode:form.captureMode,...fields},null,2);
}

function createFoundation(store,clock=()=>new Date().toISOString()){
 let state=null;
 const active=()=>{if(!state)throw Error("not initialized");return state;};
 async function reload(){const previous=active(),raw=await store.read(),checked=inspectSnapshot(raw);if(checked.revision===0||checked.publicPackage.eventId!==previous.publicPackage.eventId||checked.revision<previous.revision)throw Error("storage reset, event mismatch or revision regression; last validated workspace retained");state=checked;return COPY(state);}
 async function boot(seed){
  requirePackage(seed,"public");
  const raw=await store.read();inspectSnapshot(raw);
  if(raw.revision===0){const pub=COPY(seed),workspace=newWorkspace(pub,clock());const next=inspectSnapshot({revision:1,publicPackage:pub,privateWorkspace:workspace,publicBackup:null});try{const committed=await store.commit(0,{publicPackage:pub,privateWorkspace:workspace});if(committed!==1)throw Error("unexpected initial revision; reopen storage");state=next;return COPY(state);}catch(e){if(e.code!=="REVISION_CONFLICT")throw e;const winner=inspectSnapshot(await store.read());if(winner.revision===0||winner.publicPackage.eventId!==pub.eventId)throw e;state=winner;return COPY(state);}}
  if(raw.publicPackage.eventId!==seed.eventId){state=null;throw Error("stored event differs from embedded event; preserve storage and use the matching edition");}state=raw;return COPY(state);
 }
 async function write(patch){const s=active(),safe={privateRecovery:null,...patch},next={...s,...COPY(safe),revision:s.revision+1};for(const k of ["privateRecovery","noteRecovery"])if(next[k]===null)delete next[k];inspectSnapshot(next);const revision=await store.commit(s.revision,safe);if(revision!==next.revision)throw Error("unexpected committed revision; reload storage before retrying");state=next;return COPY(state);}
 const checkpoint=()=>{const s=active(),p=s.privateRecovery;return p&&p.revision===s.revision?p:null;};
 // Previous committed workspace and replacement are stored in the same transaction.
 async function replacePrivate(p){const s=active();if(s.noteRecovery)throw Error("export or discard unfinished note recovery before replacing workspace");return write({privateWorkspace:p,privateRecovery:{workspace:s.privateWorkspace,revision:s.revision+1},noteRecovery:null});}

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
  recoveryInfo(){const p=checkpoint();return p?{revision:p.revision,recordCount:Object.values(p.workspace.records).reduce((n,x)=>n+x.length,0)}:null;},
  exportRecovery(){const p=checkpoint();if(!p)throw Error("no current recovery checkpoint");return JSON.stringify(p.workspace,null,2);},
  async undoPrivateReplacement(approved=false){const p=checkpoint();if(approved!==true||!p)throw Error("current checkpoint and explicit approval required");requirePackage(p.workspace,"private",active().publicPackage);return write({privateWorkspace:p.workspace});},
  recoveryAppointmentAvailable(){const s=active();return !s.noteRecovery||recoveryAppointmentAvailable(s.privateWorkspace,s.noteRecovery);},
  noteRecoveryInfo(){return active().noteRecovery?COPY(active().noteRecovery):null;},
  async saveNoteRecovery(form,approved=false){if(approved!==true)throw Error("explicit recovery copy approval required");const s=active(),p=validateNoteRecovery({eventId:s.publicPackage.eventId,savedAt:clock(),title:form.title,summary:form.summary,observation:form.observation,captureMode:form.captureMode,...Object.fromEntries(["purpose","administrativeOutcome","followUp","administrativeAppointmentId"].filter(k=>form[k]!==undefined).map(k=>[k,k==="administrativeAppointmentId"?(form[k]||null):form[k]]))},s.publicPackage.eventId);if(p.administrativeAppointmentId&&!recoveryAppointmentAvailable(s.privateWorkspace,p))throw Error("recovery appointment unavailable; choose an existing personal appointment or clear the link");return write({noteRecovery:p});},
  async discardNoteRecovery(approved=false){if(approved!==true||!active().noteRecovery)throw Error("current recovery copy and explicit approval required");return write({noteRecovery:null});},
  previewPrivate(text){const s=active(),p=requirePackage(parsePackage(text,s.publicPackage),"private",s.publicPackage);
   if(p.eventId!==s.publicPackage.eventId)throw Error("workspace event mismatch");
   if(p.records.settings.length!==1)throw Error("exactly one settings record required");
   return Object.fromEntries(Object.entries(p.records).map(([k,v])=>[k,v.length]));},
  previewPrivateReplacement(text){const s=active(),p=requirePackage(parsePackage(text,s.publicPackage),"private",s.publicPackage);if(p.eventId!==s.publicPackage.eventId)throw Error("workspace event mismatch");if(p.records.settings.length!==1)throw Error("exactly one settings record required");return {expectedRevision:s.revision,unfinishedRecovery:!!s.noteRecovery,previousCheckpoint:!!checkpoint(),...summarizePrivateReplacement(s.privateWorkspace,p)};},
  async restorePrivate(text,approved=false,expectedRevision=undefined){
   if(approved!==true)throw Error("restore requires explicit approval");
   const s=active();if(expectedRevision!==undefined&&expectedRevision!==s.revision)throw Error("workspace changed after review; review backup again");const p=requirePackage(parsePackage(text,s.publicPackage),"private",s.publicPackage);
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
  },close(){store.close();}
 };
}
export {exportUnsavedNoteText,FOUNDATION_VERSION,requirePackage,newWorkspace,inspectSnapshot,directoryProjection,searchDirectory,createFoundation};
