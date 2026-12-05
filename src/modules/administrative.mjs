import {ATTACHMENT_MAX_BYTES,ATTACHMENT_TOTAL_BYTES,attachmentBytes,attachmentName,attachmentSignature,attachmentSha256,validateAttachmentRecord} from "../../schemas/m02-contract.mjs";

import {COPY} from "../services/storage.mjs";
function applyAdministrativeCommand(workspace,pub,command,now){
 const w=COPY(workspace),r=w.records,event=pub.records.exhibitions.find(e=>e.id===pub.eventId);
 if(!event||!command||typeof command!=="object")throw Error("invalid administrative command");
 const text=(v,max,required=false)=>{if(typeof v!=="string"||v.length>max||(required&&!v.trim()))throw Error("invalid text");return v.trim();};
 const date=v=>{if(typeof v!=="string"||!(/^\d{4}-\d{2}-\d{2}$/).test(v)||!Number.isFinite(Date.parse(v+"T00:00:00Z"))||new Date(v+"T00:00:00Z").toISOString().slice(0,10)!==v||v<event.startDate||v>event.endDate)throw Error("date outside event");return v;};
 const mins=v=>{if(typeof v!=="string"||!(/^(?:[01]\d|2[0-3]):[0-5]\d$/).test(v))throw Error("invalid time");return +v.slice(0,2)*60 + +v.slice(3);};
 const id=v=>{if(typeof v!=="string"||!/^ADM-[A-Za-z0-9_-]{1,90}$/.test(v))throw Error("invalid local identifier");return v;};
 const base=v=>({id:id(v),revision:1,createdAt:now,updatedAt:now});
 const touch=x=>{x.revision++;x.updatedAt=now;};
 const find=(k,v)=>{const x=r[k].find(x=>x.id===v&&x.eventId===event.id);if(!x)throw Error("record not found");return x;};
 const fresh=(k,v)=>{if(r[k].some(x=>x.id===v))throw Error("duplicate record");};
 const audit=(k,x,previous,reason)=>{r.workspaceRevisions.push({id:"REV-"+x.id+"-"+x.revision,revision:1,createdAt:now,updatedAt:now,entityType:k,entityId:x.id,previousRevision:previous,newRevision:x.revision,changedAt:now,reason});};
 const day=v=>{date(v);let plans=r.dayPlans.filter(x=>x.eventId===event.id&&x.date===v);if(plans.length>1)throw Error("ambiguous day plan");if(plans.length)return plans[0];const key="ADM-DAY-"+v;fresh("dayPlans",key);const p={...base(key),eventId:event.id,date:v,openingTime:null,closingTime:null,breakMinutes:0,contingencyMinutes:0,transitionBufferMin:5,walkingSpeedKmh:4,mode:"manual",orderedVisitIds:[],planRevision:1,administrativeChecklist:[]};r.dayPlans.push(p);audit("dayPlans",p,null,"Administrative day created");return p;};
 switch(command.type){
 case "selectDate":{const p=r.settings[0];p.activeDate=date(command.date);touch(p);break;}
 case "approveAppointmentChange":{
 const prior=find("appointments",command.id);if(command.confirmed!==true||!Number.isSafeInteger(command.expectedRevision)||prior.revision!==command.expectedRevision||prior.status!=="pending"||prior.participationId!==null||prior.visitId!==null||prior.locationId!==null)throw Error("current pending personal appointment and explicit approval required");
 return applyAdministrativeCommand(workspace,pub,{type:"saveAppointment",id:prior.id,edit:true,expectedRevision:prior.revision,title:command.title,date:command.date,startTime:command.startTime,durationMin:command.durationMin,notes:command.notes},now);
 }
 case "saveAppointment":{
 const existing=command.edit===true?find("appointments",command.id):null;if(existing&&(existing.participationId!==null||existing.visitId!==null||existing.locationId!==null||existing.status!=="pending"))throw Error("only pending general appointments editable");
 if(existing&&command.expectedRevision!==undefined&&command.expectedRevision!==existing.revision)throw Error("appointment revision changed; reopen form");if(!existing)fresh("appointments",id(command.id));const d=date(command.date),start=mins(command.startTime),duration=command.durationMin;
 if(!Number.isInteger(duration)||duration<5||duration>240||start+duration>1440)throw Error("invalid duration or end time");
 if(r.appointments.some(a=>a.eventId===event.id&&a.date===d&&a.id!==command.id&&a.status==="pending"&&start<mins(a.startTime)+a.durationMin&&mins(a.startTime)<start+duration))throw Error("appointment overlaps another pending appointment");
 const values={title:text(command.title,500,true),date:d,startTime:command.startTime,durationMin:duration,notes:text(command.notes??"",12000)};
 if(existing){const prev=existing.revision;Object.assign(existing,values);touch(existing);audit("appointments",existing,prev,"Personal appointment edited");}
 else{const a={...base(command.id),eventId:event.id,participationId:null,visitId:null,locationId:null,status:"pending",...values};r.appointments.push(a);audit("appointments",a,null,"Personal appointment created");}break;}
 case "appointmentStatus":{const a=find("appointments",command.id);if(a.participationId!==null||a.visitId!==null||a.locationId!==null)throw Error("not a general appointment");if(command.expectedRevision!==undefined&&command.expectedRevision!==a.revision)throw Error("appointment revision changed; review current status");if(!["completed","cancelled","pending"].includes(command.status)||a.status===command.status)throw Error("invalid status change");if(command.status==="pending"){const start=mins(a.startTime);if(r.appointments.some(b=>b.id!==a.id&&b.eventId===a.eventId&&b.date===a.date&&b.status==="pending"&&start<mins(b.startTime)+b.durationMin&&mins(b.startTime)<start+a.durationMin))throw Error("appointment overlaps another pending appointment");}const prev=a.revision;a.status=command.status;touch(a);audit("appointments",a,prev,"Personal appointment status changed");break;}
 case "editTask":case "deleteTask":{const p=find("dayPlans",command.planId),ts=p.administrativeChecklist??[],t=ts.find(x=>x.id===command.id);if(!t||command.confirmed!==true||command.expectedRevision!==p.revision)throw Error("current checklist item and confirmation required");const prev=p.revision;if(command.type==="editTask"){t.title=text(command.title,500,true);}else p.administrativeChecklist=ts.filter(x=>x.id!==t.id);touch(p);p.planRevision++;audit("dayPlans",p,prev,command.type==="editTask"?"Administrative checklist item corrected":"Administrative checklist item removed");break;}
 case "addTask":{const p=day(command.date),prev=p.revision,ts=p.administrativeChecklist??(p.administrativeChecklist=[]);if(ts.some(x=>x.id===command.id)||ts.length>=1000)throw Error("duplicate or excessive tasks");ts.push({id:id(command.id),title:text(command.title,500,true),completed:false});touch(p);p.planRevision++;audit("dayPlans",p,prev,"Administrative checklist item added");break;}
 case "toggleTask":{const p=find("dayPlans",command.planId),t=p.administrativeChecklist?.find(x=>x.id===command.id);if(!t)throw Error("task not found");if(command.expectedRevision!==undefined&&command.expectedRevision!==p.revision)throw Error("checklist revision changed; review current status");if(command.completed!==undefined&&(typeof command.completed!=="boolean"||command.completed===t.completed))throw Error("invalid or unchanged checklist status");const prev=p.revision;t.completed=command.completed??!t.completed;touch(p);p.planRevision++;audit("dayPlans",p,prev,"Administrative checklist status changed");break;}
 case "reopenNote":{const n=find("visitRecords",command.id);if(n.visitId!==null||n.participationId!==null||n.status!=="complete"||command.confirmed!==true||command.expectedRevision!==n.revision)throw Error("current completed standalone note and confirmation required");const prev=n.revision;n.status="draft";touch(n);audit("visitRecords",n,prev,"Completed note reopened for correction; historical reports unchanged");break;}
 case "deleteNote":{const n=find("visitRecords",command.id);if(n.visitId!==null||n.participationId!==null||n.status!=="draft"||command.confirmed!==true||command.expectedRevision!==n.revision)throw Error("current standalone draft and confirmation required");
 if(n.evidenceIds.length||n.questionAnswerIds.length||n.representativeIds.length||r.answers.some(x=>x.visitRecordId===n.id)||[...r.evidence,...r.findings].some(x=>x.linkedEntityIds.includes(n.id)))throw Error("linked note cannot be deleted; preserve or remove dependencies first");
 r.visitRecords=r.visitRecords.filter(x=>x.id!==n.id);r.workspaceRevisions=r.workspaceRevisions.filter(x=>!(x.entityType==="visitRecords"&&x.entityId===n.id));break;}
 case "saveNote":{const old=command.edit===true?find("visitRecords",command.id):null;if(old&&(old.participationId!==null||old.visitId!==null||old.status!=="draft"))throw Error("only standalone drafts editable");if(old&&command.expectedNoteFields!==undefined){const keys=["title","captureMode","summary","observation","purpose","administrativeOutcome","followUp","administrativeAppointmentId"],expected=command.expectedNoteFields;if(!expected||typeof expected!=="object"||Array.isArray(expected)||keys.some(k=>typeof expected[k]!=="string"||expected[k]!==String(old[k]??"")))throw Error("note content changed; reopen the draft before saving");}if(!old)fresh("visitRecords",id(command.id));if(!["quick","structured","detailed"].includes(command.captureMode)||!["draft","complete"].includes(command.status))throw Error("invalid note mode or status");const values={title:text(command.title,500,true),summary:text(command.summary??"",12000),observation:text(command.observation??"",12000),captureMode:command.captureMode,status:command.status};for(const k of ["purpose","administrativeOutcome","followUp"]){const v=text(command[k]??old?.[k]??"",12000);if(v||old?.[k]!==undefined)values[k]=v;}if(command.administrativeAppointmentId!==undefined){const link=command.administrativeAppointmentId;if(link!==null&&link!==""){const ap=find("appointments",link);if(ap.visitId!==null||ap.participationId!==null||ap.locationId!==null)throw Error("only general administrative appointments may be linked");values.administrativeAppointmentId=ap.id;}else values.administrativeAppointmentId=null;}if(values.status==="complete"&&!values.summary&&!values.observation&&!values.purpose&&!values.administrativeOutcome&&!values.followUp&&!(old?.evidenceIds?.length)&&!(old?.questionAnswerIds?.length))throw Error("completed note needs content or linked evidence");if(old){const prev=old.revision;Object.assign(old,values);touch(old);audit("visitRecords",old,prev,"Standalone note revised");}else{const a={...base(command.id),eventId:event.id,visitId:null,participationId:null,recordedAt:now,questionAnswerIds:[],evidenceIds:[],representativeIds:[],...values};r.visitRecords.push(a);audit("visitRecords",a,null,"Standalone note captured");}break;}
 default:throw Error("unknown administrative command");
 }
 return w;
}

const ADMIN_REPORT_TYPES=["daily","company","classification","technology-register","meeting","gap","executive","final"];
function applyKnowledgeCommand(workspace,pub,command,now,snapshotRevision){
 const w=COPY(workspace),r=w.records,event=pub.records.exhibitions.find(x=>x.id===pub.eventId),c=command;
 if(!event||!c||typeof c!=="object")throw Error("invalid knowledge command");
 const txt=(v,max=12000,required=false)=>{if(typeof v!=="string"||v.length>max||required&&!v.trim())throw Error("invalid text");return v.trim();};
 const choice=(v,values)=>{if(!values.includes(v))throw Error("invalid choice");return v;};
 const due=v=>{if(v===null||v==="")return null;if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v+"T00:00:00Z"))||new Date(v+"T00:00:00Z").toISOString().slice(0,10)!==v)throw Error("invalid date");return v;};
 const by=(k,id)=>{const x=r[k].find(x=>x.id===id);if(!x)throw Error("record not found");return x;};
 const source=id=>{if(!pub.records.references.some(x=>x.id===id))throw Error("unknown source");return id;};
 const note=id=>{const n=by("visitRecords",id);if(n.eventId!==event.id||n.visitId!==null||n.participationId!==null)throw Error("standalone local note required");return n;};
 const make=(k,id,values)=>{if(typeof id!=="string"||!/^KN-[A-Za-z0-9_-]{1,65}$/.test(id)||Object.values(r).some(xs=>xs.some(x=>x.id===id)))throw Error("invalid or duplicate knowledge ID");const x={id,revision:1,createdAt:now,updatedAt:now,...values};r[k].push(x);audit(k,x,null,"Created local knowledge record");return x;};
 const audit=(k,x,prev,reason)=>{r.workspaceRevisions.push({id:"REV-"+x.id+"-"+x.revision,revision:1,createdAt:now,updatedAt:now,entityType:k,entityId:x.id,previousRevision:prev,newRevision:x.revision,changedAt:now,reason});};
 const change=(k,x,values,reason)=>{const prev=x.revision;Object.assign(x,values);x.revision++;x.updatedAt=now;audit(k,x,prev,reason);};
 switch(c.type){
 case "question":make("questions",c.id,{text:txt(c.text,12000,true),category:"Q10",classificationCodes:[],companyIds:[],active:true});break;
 case "questionActive":{const q=by("questions",c.id);if(q.category!=="Q10"||q.companyIds.length||q.classificationCodes.length)throw Error("general question required");if(typeof c.active!=="boolean")throw Error("invalid active flag");change("questions",q,{active:c.active},"Question availability changed");break;}
 case "answer":{const q=by("questions",c.questionId);if(!q.active||q.category!=="Q10"||q.companyIds.length||q.classificationCodes.length)throw Error("general active question required");
 const n=c.noteId?note(c.noteId):null;if(n&&n.status!=="draft")throw Error("link answers to draft notes only");
 const status=choice(c.status,["unanswered","partial","answered","requires_verification"]),body=txt(c.text??"",12000,status!=="unanswered");
 if(status==="unanswered"&&body)throw Error("unanswered record must not contain answer");
 const a=make("answers",c.id,{questionId:q.id,visitRecordId:n?.id??null,text:body,status,sourceIds:c.sourceId?[source(c.sourceId)]:[],evidenceIds:[],reviewStatus:"unverified"});
 if(n)change("visitRecords",n,{questionAnswerIds:[...n.questionAnswerIds,a.id]},"General answer linked");break;}
 case "answerEdit":{const a=by("answers",c.id),q=by("questions",a.questionId);if(q.category!=="Q10"||q.companyIds.length||q.classificationCodes.length)throw Error("general question required");if(a.visitRecordId&&note(a.visitRecordId).status!=="draft")throw Error("completed note answer locked");const status=choice(c.status,["unanswered","partial","answered","requires_verification"]),body=txt(c.text??"",12000,status!=="unanswered");if(status==="unanswered"&&body)throw Error("unanswered record must not contain answer");change("answers",a,{text:body,status,sourceIds:c.sourceId?[source(c.sourceId)]:[],reviewStatus:"unverified"},"Answer revised");break;}
 case "reference":{const n=note(c.noteId);if(n.status!=="draft")throw Error("link references to draft notes only");const sid=source(c.sourceId);if(n.evidenceIds.some(id=>by("evidence",id).sourceId===sid))throw Error("reference already linked");const e=make("evidence",c.id,{kind:"reference",title:txt(c.title,500,true),description:txt(c.description??""),capturedAt:now,sourceId:sid,assetId:null,linkedEntityIds:[n.id],permissionStatus:"unknown",verificationStatus:"unverified"});change("visitRecords",n,{evidenceIds:[...n.evidenceIds,e.id]},"Reference metadata linked");break;}
 case "reuseReference":{const n=note(c.noteId),e=by("evidence",c.evidenceId);if(n.status!=="draft"||e.kind!=="reference"||e.assetId!==null||!e.sourceId)throw Error("saved reference metadata and draft note required");source(e.sourceId);if(n.evidenceIds.includes(e.id)||e.linkedEntityIds.includes(n.id)||n.evidenceIds.some(id=>by("evidence",id).sourceId===e.sourceId))throw Error("reference already linked");if(!e.linkedEntityIds.length||!e.linkedEntityIds.every(id=>{const old=note(id);return old.evidenceIds.includes(e.id);}))throw Error("reference requires linkage review");change("evidence",e,{linkedEntityIds:[...e.linkedEntityIds,n.id]},"Existing reference linked to another local draft");change("visitRecords",n,{evidenceIds:[...n.evidenceIds,e.id]},"Existing reference metadata reused");break;}
 case "attachment":{const n=note(c.noteId);if(n.status!=="draft"||c.permissionConfirmed!==true)throw Error("saved draft and explicit permission confirmation required");const name=attachmentName(c.filename),b=attachmentBytes(c.dataChunks,c.byteLength);if(!attachmentSignature(b,c.mime))throw Error("unsupported attachment type/signature");const hash=attachmentSha256(b),old=r.assets.find(x=>x.sha256===hash);
 if(old){if(old.mime!==c.mime||old.byteLength!==c.byteLength||JSON.stringify(old.dataChunks)!==JSON.stringify(c.dataChunks))throw Error("attachment checksum conflict");throw Error("Attachment already saved; use Reuse attachment.");}
 if(r.assets.reduce((sum,x)=>sum+x.byteLength,0)+b.length>ATTACHMENT_TOTAL_BYTES)throw Error("private attachment storage limit");
 const asset=make("assets",c.id+"-A",{mime:c.mime,byteLength:b.length,sha256:hash,originalFilename:name,rightsStatus:"restricted",storageScope:"private",dataChunks:c.dataChunks});
 w.manifest.assetIds.push(asset.id);const e=make("evidence",c.id,{kind:c.mime==="application/pdf"?"publication":"photo",title:txt(name,500,true),description:"Local attachment; user confirmed permission to retain privately; not verified or cleared for sharing.",capturedAt:now,sourceId:null,assetId:asset.id,linkedEntityIds:[n.id],permissionStatus:"restricted",verificationStatus:"unverified"});change("visitRecords",n,{evidenceIds:[...n.evidenceIds,e.id]},"Local private attachment linked");break;}
 case "reuseAttachment":{const n=note(c.noteId),e=by("evidence",c.evidenceId);if(n.status!=="draft"||!e.assetId||e.sourceId!==null||n.evidenceIds.includes(e.id)||e.linkedEntityIds.includes(n.id))throw Error("saved attachment and different draft required");validateAttachmentRecord(by("assets",e.assetId));if(!e.linkedEntityIds.every(id=>note(id).evidenceIds.includes(e.id)))throw Error("attachment requires linkage review");change("evidence",e,{linkedEntityIds:[...e.linkedEntityIds,n.id]},"Existing private attachment reused");change("visitRecords",n,{evidenceIds:[...n.evidenceIds,e.id]},"Private attachment linked");break;}
 case "detachAttachment":{
 const n=note(c.noteId),e=by("evidence",c.evidenceId);
 if(c.confirmed!==true||c.noteRevision!==n.revision||c.evidenceRevision!==e.revision||!e.assetId||!e.linkedEntityIds.includes(n.id)||!n.evidenceIds.includes(e.id))throw Error("explicit confirmation and current attachment link required");
 const asset=by("assets",e.assetId),remaining=e.linkedEntityIds.filter(id=>id!==n.id),links=n.evidenceIds.filter(id=>id!==e.id);
 if(n.status==="complete"&&!links.length&&!n.questionAnswerIds.length&&!(n.summary??"").trim()&&!(n.observation??"").trim()&&!(n.purpose??"").trim()&&!(n.administrativeOutcome??"").trim()&&!(n.followUp??"").trim())throw Error("completed note must retain content");
 if(!remaining.length){
  if(["answers","findings","gaps"].some(k=>r[k].some(x=>(x.evidenceIds??[]).includes(e.id))))throw Error("attachment has additional dependent records");
  if([...r.evidence,...r.findings].some(x=>x.id!==e.id&&x.linkedEntityIds.some(id=>id===e.id||id===asset.id)))throw Error("attachment has additional linked records");
 }
 change("visitRecords",n,{evidenceIds:links},remaining.length?"Private attachment unlinked; shared file retained":"Last private attachment link removed; stored file deleted");
 if(remaining.length)change("evidence",e,{linkedEntityIds:remaining},"Private attachment unlinked");
 else{
  r.evidence=r.evidence.filter(x=>x.id!==e.id);r.assets=r.assets.filter(x=>x.id!==asset.id);
  w.manifest.assetIds=w.manifest.assetIds.filter(id=>id!==asset.id);
  // Revisions for deleted entities cannot remain in the current schema. The note revision records the removal.
  r.workspaceRevisions=r.workspaceRevisions.filter(x=>!(x.entityType==="assets"&&x.entityId===asset.id||x.entityType==="evidence"&&x.entityId===e.id));
 }
 break;}
 case "gap":make("gaps",c.id,{subject:txt(c.subject,500,true),companyId:null,classificationCodes:[],reason:txt(c.reason??""),priority:choice(c.priority,["high","medium","low"]),owner:txt(c.owner??""),dueDate:due(c.dueDate??null),evidenceIds:[],status:"open",closureReason:""});break;
 case "gapEdit":{const g=by("gaps",c.id);if(g.companyId!==null||g.classificationCodes.length||g.status==="closed")throw Error("open general administrative gap required");if(c.confirmed!==true||c.expectedRevision!==g.revision)throw Error("current revision and explicit correction approval required");const reason=txt(c.correctionReason,1000,true);const values={subject:txt(c.subject,500,true),reason:txt(c.reason??""),priority:choice(c.priority,["high","medium","low"]),owner:txt(c.owner??""),dueDate:due(c.dueDate??null)};if(Object.keys(values).every(k=>values[k]===g[k]))throw Error("no correction to save");change("gaps",g,values,"Administrative gap corrected: "+reason);break;}
 case "followEdit":{const f=by("followUps",c.id),g=f.gapId?by("gaps",f.gapId):null;if(f.companyId!==null||g&&(g.companyId!==null||g.classificationCodes.length)||["closed","cancelled"].includes(f.status))throw Error("active general follow-up required");if(c.confirmed!==true||c.expectedRevision!==f.revision)throw Error("current revision and explicit correction approval required");if(c.gapId!==undefined&&c.gapId!==(f.gapId??""))throw Error("existing gap link is locked");const reason=txt(c.correctionReason,1000,true),values={action:txt(c.action,12000,true),owner:txt(c.owner??""),dueDate:due(c.dueDate??null),notes:txt(c.notes??"")};if(Object.keys(values).every(k=>values[k]===f[k]))throw Error("no correction to save");change("followUps",f,values,"Administrative follow-up corrected: "+reason);break;}
 case "gapStatus":{const g=by("gaps",c.id);if(g.companyId!==null||g.classificationCodes.length)throw Error("general administrative gap required");const transitions={open:["requested","closed"],requested:["received","open","closed"],received:["under_review","requested","closed"],under_review:["closed","requested"],closed:["open"]};const status=choice(c.status,transitions[g.status]);const reason=status==="closed"?txt(c.reason,12000,true):"";change("gaps",g,{status,closureReason:reason},"Administrative gap status changed");break;}
 case "followUp":{const g=c.gapId?by("gaps",c.gapId):null;if(g&&(g.companyId!==null||g.classificationCodes.length))throw Error("general gap required");make("followUps",c.id,{gapId:g?.id??null,companyId:null,action:txt(c.action,12000,true),owner:txt(c.owner??""),dueDate:due(c.dueDate??null),status:"open",notes:txt(c.notes??"")});break;}
 case "followStatus":{const f=by("followUps",c.id);if(f.companyId!==null)throw Error("general follow-up required");const transitions={open:["in_progress","closed","cancelled"],in_progress:["closed","cancelled","open"],closed:["open"],cancelled:["open"]};change("followUps",f,{status:choice(c.status,transitions[f.status])},"Administrative follow-up status changed");break;}
 case "report":{const reportType=choice(c.reportType,ADMIN_REPORT_TYPES),lang=choice(c.language,["en","ar"]),l=(en,ar)=>lang==="ar"?ar:en,day=c.date?due(c.date):null;if(reportType==="daily"&&(!day||day<event.startDate||day>event.endDate))throw Error("daily report requires event date");if(reportType!=="daily"&&day)throw Error("date scope only for daily report");
 const p=pub.records,company=reportType==="company"?p.sourceRows.find(x=>x.id===c.sourceRowId&&x.eventId===event.id):null,category=reportType==="classification"?p.classifications.find(x=>x.code===c.classificationCode):null;
 if(reportType==="company"&&!company||reportType==="classification"&&!category)throw Error("select a registered report scope");
 if(reportType!=="company"&&c.sourceRowId||reportType!=="classification"&&c.classificationCode)throw Error("report scope does not match template");
 const scope=day??(company?"source row "+company.id:category?"classification "+category.code:"event administrative workspace");

 const localDay=instant=>{const p=new Intl.DateTimeFormat("en-CA",{timeZone:event.timeZone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(instant));return ["year","month","day"].map(k=>p.find(x=>x.type===k).value).join("-");};
 const sourceIds=new Set(),sections=[],add=(title,body)=>{if(typeof body!=="string")throw Error("invalid report section");if(body.length<=12000){sections.push({title,body});return;}let offset=0,part=1;while(offset<body.length){let end=Math.min(offset+12000,body.length);if(end<body.length&&/[\uD800-\uDBFF]/.test(body[end-1]))end--;sections.push({title:title+" ("+part++ +")",body:body.slice(offset,end)});offset=end;}},rows=r.visitRecords.filter(n=>n.eventId===event.id&&n.visitId===null&&n.participationId===null&&(!day||localDay(n.recordedAt)===day)); 
 const appointments=r.appointments.filter(a=>a.eventId===event.id&&a.participationId===null&&a.locationId===null&&a.visitId===null&&(!day||a.date===day));
 add(l("Identity and limitations","الهوية والقيود"),"© 2026 Ahmed Younis Alhammadi\n"+event.nameEn+"\n"+l("Dataset","البيانات")+": "+pub.datasetVersion+"\n"+l("Source workspace revision","مراجعة مساحة العمل")+": "+snapshotRevision+"\n"+l("Private administrative draft; source attendance and map verification remain unresolved. Personal statements are not independently verified.","مسودة إدارية خاصة؛ الحضور والمخططات قيد التحقق. الملاحظات الشخصية ليست حقائق متحققة.")+(day?"\n"+day+"\n"+l("Notes filtered by event-local recording date.","الملاحظات مصفاة بتاريخ التسجيل المحلي للمعرض."):""));
 const lines=(a,fn)=>a.length?a.map(fn).join("\n"):l("No records.","لا توجد سجلات.");
 if(["daily","meeting","executive","final"].includes(reportType))add(l("General appointments","المواعيد العامة"),lines(appointments,a=>a.id+" | "+a.date+" "+a.startTime+" | "+a.title+" | "+a.status));
 if(["daily","meeting","executive","final"].includes(reportType))add(l("Personal notes — unverified","الملاحظات الشخصية — غير متحققة"),lines(reportType==="meeting"?rows.filter(n=>appointments.some(a=>a.id===n.administrativeAppointmentId)):rows,n=>{const refs=n.evidenceIds.map(id=>by("evidence",id)).filter(e=>e.kind==="reference"&&e.sourceId);for(const e of refs)sourceIds.add(e.sourceId);const linkedAnswers=n.questionAnswerIds.map(id=>by("answers",id));for(const ans of linkedAnswers)ans.sourceIds.forEach(id=>sourceIds.add(id));const ap=n.administrativeAppointmentId?r.appointments.find(x=>x.id===n.administrativeAppointmentId):null;return n.id+" ["+n.status+"] "+n.title+"\n"+(ap?l("Linked administrative appointment","الموعد الإداري المرتبط")+": "+ap.id+" | "+ap.title+" | "+ap.date+" "+ap.startTime+" | "+ap.status+"\n":"")+(n.summary??"")+"\n"+(n.observation??"")+"\n"+[["purpose",l("Purpose","الغرض")],["administrativeOutcome",l("Administrative outcome","النتيجة الإدارية")],["followUp",l("Follow-up","المتابعة")]].filter(([k])=>n[k]).map(([k,label])=>label+": "+n[k]).join("\n")+"\n"+refs.map(e=>e.id+" / "+e.sourceId).join(", ")+"\n"+n.evidenceIds.map(id=>by("evidence",id)).filter(e=>e.assetId).map(e=>e.id+" / local attachment (bytes excluded)").join(", ")+"\n"+linkedAnswers.map(ans=>ans.id+" / "+ans.sourceIds.join(", ")).join("\n");}));
 if(["gap","executive","final"].includes(reportType)){add(l("Outstanding administrative information","المعلومات الإدارية المعلقة"),lines(r.gaps.filter(g=>g.companyId===null&&!g.classificationCodes.length),g=>g.id+" | "+g.subject+" | "+g.status+" | "+(g.dueDate??l("Unknown","غير معلوم"))));add(l("Follow-up actions","إجراءات المتابعة"),lines(r.followUps.filter(f=>f.companyId===null),f=>f.id+" | "+f.action+" | "+f.status+" | "+(f.dueDate??l("Unknown","غير معلوم"))));}
 if(["executive","final"].includes(reportType))add(l("General question records — unverified","سجلات الأسئلة العامة — غير متحققة"),lines(r.answers.filter(a=>{const q=by("questions",a.questionId);return q.category==="Q10"&&!q.companyIds.length&&!q.classificationCodes.length;}),a=>{a.sourceIds.forEach(id=>sourceIds.add(id));return a.id+" | "+by("questions",a.questionId).text+" | "+a.status+" | "+(a.text??"")+" | "+a.sourceIds.join(", ");}));
 if(company){
 sourceIds.add(company.sourceId);
 add(l("Source identity — as printed","هوية السجل كما وردت في المصدر"),[company.id,company.companyNameAsPrinted,l("Country / region as printed","الدولة / المنطقة كما وردت")+": "+company.countryRegionAsPrinted,l("Source page / row","صفحة / صف المصدر")+": "+company.sourcePage+" / "+company.rowOnPage,l("Source reference","مرجع المصدر")+": "+company.sourceId,l("Staged directory entry; identity and attendance are not independently verified.","سجل من الدليل المرحلي؛ لم تتحقق الهوية والمشاركة بصورة مستقلة.")].join("\n"));
 add(l("Personal administrative observations","ملاحظات إدارية شخصية"),l("No linked observations confirmed. Add your own administrative notes here, marked unverified.","لا توجد ملاحظات مرتبطة مؤكدة. أضف ملاحظاتك الإدارية الشخصية هنا بوصفها غير متحققة."));
 }
 if(category){
 const associations=p.classificationAssociations.filter(x=>x.code===category.code);
 add(l("Classification register","سجل التصنيف"),category.code+" | "+l(category.labelEn,category.labelAr)+"\n"+l("Registered associations (all statuses)","الارتباطات المسجلة بجميع الحالات")+": "+associations.length+"\n"+l("Descriptive taxonomy only. No inferred company classification, operational assessment or coverage claim.","تصنيف وصفي فقط؛ لا استنتاج لتصنيف الشركات أو تقييم عملياتي أو ادعاء تغطية."));
 add(l("Data limitations","قيود البيانات"),l("Unregistered associations remain unknown. The count reflects the current source package, not the exhibition's complete capabilities.","الارتباطات غير المسجلة تبقى مجهولة. يعكس العدد حزمة المصادر الحالية وليس كامل قدرات المعرض."));
 }
 if(reportType==="technology-register"){
 const items=p.products.filter(x=>p.participations.some(q=>q.companyId===x.companyId&&q.eventId===event.id));
 add(l("Registered public product names — source status retained","أسماء المنتجات العامة المسجلة — مع الاحتفاظ بحالة المصدر"),lines(items,x=>{const refs=new Set();for(const id of x.evidenceIds){const e=p.publicEvidence.find(q=>q.id===id);if(e?.sourceId)refs.add(e.sourceId);}for(const id of x.assertionIds??[]){const a=p.assertions.find(q=>q.id===id);for(const sid of a?.sourceIds??[])refs.add(sid);}refs.forEach(id=>sourceIds.add(id));return x.id+" | "+x.officialName+" | "+x.recordStatus+" | "+([...refs].join(", ")||l("Source not recorded","المصدر غير مسجل"));}));
 add(l("Register limitations","قيود السجل"),l("No unregistered product is inferred. Empty records mean that no relevant products have been registered in this package, not that none exist at the exhibition.","لا يُستنتج أي منتج غير مسجل. خلو السجل يعني عدم تسجيل منتجات ذات صلة في هذه الحزمة، وليس عدم وجودها في المعرض."));
 }
 if(reportType==="final"){
 const plans=r.dayPlans.filter(d=>d.eventId===event.id);
 const tasks=plans.flatMap(d=>(d.administrativeChecklist??[]).map(t=>({date:d.date,...t})));
 add(l("Visit objectives","أهداف الزيارة"),l("Owner to review and enter administrative visit objectives. No objective inferred.","يراجع المالك أهداف الزيارة الإدارية ويدخلها. لم يُستنتج أي هدف."));
 add(l("Exhibition overview — staged information","نظرة عامة على المعرض — معلومات مرحلية"),event.nameEn+"\n"+event.startDate+" – "+event.endDate+"\n"+l("Source directory rows (not confirmed attendance)","صفوف الدليل المصدري (لا تعني تأكيد الحضور)")+": "+p.sourceRows.filter(x=>x.eventId===event.id).length);
 add(l("Administrative checklist and completion","قائمة الأعمال الإدارية والإنجاز"),l("Completed tasks / recorded tasks","الأعمال المكتملة / المسجلة")+": "+tasks.filter(x=>x.completed).length+" / "+tasks.length+"\n"+lines(tasks,t=>t.date+" | "+t.title+" | "+(t.completed?l("Completed","مكتمل"):l("Pending","معلق"))));
 add(l("Conclusions and next administrative steps","الخلاصة والخطوات الإدارية التالية"),l("Owner review required. No conclusion inferred from incomplete source records or personal observations.","تتطلب مراجعة المالك. لا تُستنتج خلاصة من السجلات المصدرية غير المكتملة أو الملاحظات الشخصية."));
 }
 const sourceText=lines([...sourceIds],id=>id+" | "+pub.records.references.find(x=>x.id===id).title);if(sourceText.length>12000)throw Error("source register exceeds single locked section; use a narrower report");add(l("Source references","المراجع"),sourceText);
 make("reports",c.id,{eventId:event.id,reportType,title:txt(c.title,500,true),scope,generatedAt:now,sections,sourceIds:[...sourceIds],status:"draft",snapshotRevision});break;}
 case "reportEdit":{const p=by("reports",c.id);if(p.status!=="draft"||p.eventId!==event.id||!ADMIN_REPORT_TYPES.includes(p.reportType))throw Error("editable local draft required");if(!Number.isInteger(c.index)||c.index<=0||c.index>=p.sections.length-1)throw Error("identity and source register are locked");const sections=COPY(p.sections);sections[c.index].body=txt(c.body);change("reports",p,{sections},"Report draft edited; user text unverified");break;}
 case "reportApprove":{const p=by("reports",c.id);if(p.status!=="draft"||p.eventId!==event.id||!ADMIN_REPORT_TYPES.includes(p.reportType)||c.approved!==true)throw Error("explicit draft approval required");change("reports",p,{status:"approved"},"Owner approved local report; not factual verification or publication");break;}
 default:throw Error("unknown knowledge command");
 }
 return w;
}
function reportCsv(p){
 const cell=v=>{let s=String(v??"");if(/^[\s\uFEFF]*[=+\-@]/u.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 const rows=[["Report ID","Status","Generated at","Snapshot revision","Section","Text","Privacy warning"],...p.sections.map(s=>[p.id,p.status,p.generatedAt,p.snapshotRevision,s.title,s.body,"Private; personal statements unverified; not publication"])];
 return "\uFEFF"+rows.map(r=>r.map(cell).join(",")).join("\r\n")+"\r\n";
}
function reportMetadataExport(p){return JSON.stringify({type:"private-report-metadata-only",warning:"No report title, free text, personal records, source identifiers or author details included. Metadata may still be private; review before sharing.",report:{reportType:ADMIN_REPORT_TYPES.includes(p.reportType)?p.reportType:"other",status:["draft","approved"].includes(p.status)?p.status:"unknown",generatedAt:p.generatedAt,snapshotRevision:p.snapshotRevision,sectionCount:p.sections.length}},null,2);}
// Deliberately accepts only user-reviewed text, never the underlying report object.
function reportExcerptExport(text,confirmed=false){
 if(confirmed!==true||typeof text!=="string"||!text.trim()||text.length>12000)throw Error("A nonempty, explicitly reviewed excerpt of at most 12000 characters is required");
 return JSON.stringify({type:"manually-reviewed-administrative-excerpt",warning:"User-selected text only; no automatic redaction or verification. Review permissions and confidentiality before sharing.",text},null,2);
}
function localReportExport(p){return JSON.stringify({type:"private-administrative-report",warning:"Private report; personal statements unverified; approval is not publication or fact verification.",report:p},null,2);}


/* Personal documentation search: local-only, event-local calendar dates, no mutation. */
function searchPersonalHistory(records,publicRecords,filters={}){
 const text=String(filters.query??"").trim().slice(0,500).toLocaleLowerCase();
 const dateValid=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+"T00:00:00Z"))&&new Date(x+"T00:00:00Z").toISOString().slice(0,10)===x;
 const from=filters.from??"",to=filters.to??"",status=filters.status??"all",source=filters.source??"all",mode=filters.mode??"all",linked=filters.linked??"all",appointmentLink=filters.appointmentLink??"all";
 if(!["all","linked","unlinked"].includes(appointmentLink))throw Error("invalid appointment link filter");
 if(!["all","quick","structured","detailed"].includes(mode)||!["all","attachment","reference","answer","unlinked"].includes(linked))throw Error("invalid history filter");
 if(from&&!dateValid(from)||to&&!dateValid(to)||from&&to&&from>to)throw Error("invalid history date range");
 if(!["all","draft","complete"].includes(status))throw Error("invalid history status");
 const events=new Map(publicRecords.exhibitions.map(x=>[x.id,x])),evidence=new Map(records.evidence.map(x=>[x.id,x])),answers=new Map(records.answers.map(x=>[x.id,x]));
 const refs=new Map(publicRecords.references.map(x=>[x.id,x])),formatters=new Map(),appointments=new Map(records.appointments.map(x=>[x.id,x]));
 const eventId=filters.eventId??null;if(eventId!==null&&!events.has(eventId))throw Error("unknown history event");
 if(source!=="all"&&!refs.has(source))throw Error("unknown history source");
 function dateFor(n){const event=events.get(n.eventId);if(!event)return null;let fmt=formatters.get(event.timeZone);if(!fmt){fmt=new Intl.DateTimeFormat("en-CA",{timeZone:event.timeZone,year:"numeric",month:"2-digit",day:"2-digit"});formatters.set(event.timeZone,fmt);}const p=fmt.formatToParts(new Date(n.recordedAt));return ["year","month","day"].map(k=>p.find(x=>x.type===k).value).join("-");}
 return records.visitRecords.filter(n=>{
  if(eventId!==null&&n.eventId!==eventId||n.visitId!==null||n.participationId!==null||status!=="all"&&n.status!==status||mode!=="all"&&n.captureMode!==mode)return false;
  const ap=appointments.get(n.administrativeAppointmentId),personalAppointment=!!ap&&ap.eventId===n.eventId&&ap.participationId===null&&ap.visitId===null&&ap.locationId===null;
  if(appointmentLink==="linked"&&!personalAppointment||appointmentLink==="unlinked"&&personalAppointment)return false;
  const es=n.evidenceIds.map(id=>evidence.get(id)).filter(Boolean),as=n.questionAnswerIds.map(id=>answers.get(id)).filter(Boolean);
  if(linked==="attachment"&&!es.some(e=>e.assetId)||linked==="reference"&&!es.some(e=>e.sourceId)||linked==="answer"&&!as.length||linked==="unlinked"&&(es.length||as.length))return false;
  const ids=new Set();for(const id of n.evidenceIds){const e=evidence.get(id);if(e?.sourceId)ids.add(e.sourceId);}for(const id of n.questionAnswerIds){for(const sid of answers.get(id)?.sourceIds??[])ids.add(sid);}
  if(source!=="all"&&!ids.has(source))return false;
  const day=dateFor(n);if((from||to)&&(!day||from&&day<from||to&&day>to))return false;
  return !text||[n.id,n.title,personalAppointment?ap.id:null,personalAppointment?ap.title:null,personalAppointment?ap.date:null,n.summary,n.observation,n.purpose,n.administrativeOutcome,n.followUp,n.eventId,n.recordedAt,day,...ids,...[...ids].map(id=>refs.get(id)?.title),...es.flatMap(e=>[e.id,e.title,e.description]),...as.flatMap(a=>[a.id,a.text,records.questions.find(q=>q.id===a.questionId)?.text])].some(v=>String(v??"").toLocaleLowerCase().includes(text));
 }).slice().sort((a,b)=>b.recordedAt.localeCompare(a.recordedAt)||a.id.localeCompare(b.id));
}

// Local general administrative follow-up records only; no source or location associations.
function filterAdministrativeFollowUps(records,filters={}){
 const query=String(filters.query??"").trim().slice(0,500).toLocaleLowerCase(),from=filters.from??"",to=filters.to??"",state=filters.state??"all",dateMode=filters.dateMode??"all";
 const validDate=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+"T00:00:00Z"))&&new Date(d+"T00:00:00Z").toISOString().slice(0,10)===d;
 if((from&&!validDate(from))||(to&&!validDate(to))||(from&&to&&from>to))throw Error("invalid due date range");
 if(!["all","active","closed"].includes(state)||!["all","dated","undated"].includes(dateMode))throw Error("invalid follow-up filter");
 const gaps=records.gaps.filter(g=>g.companyId===null&&!g.classificationCodes.length),gapIds=new Set(gaps.map(g=>g.id));
 const followUps=records.followUps.filter(f=>f.companyId===null&&(f.gapId===null||gapIds.has(f.gapId)));
 const matches=(r,fields)=>{
  const closed=["closed","cancelled"].includes(r.status),d=r.dueDate;
  if(state==="active"&&closed||state==="closed"&&!closed)return false;
  if(dateMode==="dated"&&!d||dateMode==="undated"&&d)return false;
  if((from||to)&&(!d||from&&d<from||to&&d>to))return false;
  return !query||fields.some(v=>String(v??"").toLocaleLowerCase().includes(query));
 };
 return {gaps:gaps.filter(g=>matches(g,[g.id,g.subject,g.reason,g.owner,g.closureReason])),followUps:followUps.filter(f=>matches(f,[f.id,f.action,f.owner,f.notes]))};
}

// Local revision traceability for existing standalone personal notes only.
function personalNoteRevisions(records,eventId,noteId=null,query=""){
 const text=String(query??"").trim().slice(0,500).toLocaleLowerCase();
 const notes=new Map(records.visitRecords.filter(n=>n.eventId===eventId&&n.visitId===null&&n.participationId===null&&(noteId===null||n.id===noteId)).map(n=>[n.id,n]));
 return records.workspaceRevisions.filter(x=>x.entityType==="visitRecords"&&notes.has(x.entityId)&&(!text||[x.entityId,x.reason,x.changedAt,notes.get(x.entityId).title].some(v=>String(v??"").toLocaleLowerCase().includes(text)))).map(x=>({id:x.id,entityId:x.entityId,title:notes.get(x.entityId).title,changedAt:x.changedAt,reason:x.reason,previousRevision:x.previousRevision,newRevision:x.newRevision})).sort((a,b)=>b.changedAt.localeCompare(a.changedAt)||b.newRevision-a.newRevision||a.id.localeCompare(b.id));
}

// Personal local documentation and office checklist metrics, not exhibition coverage.
function personalAdministrativeMetrics(records,publicRecords,eventId,day=""){
 const event=publicRecords.exhibitions.find(x=>x.id===eventId);
 if(!event)throw Error("unknown metric event");
 if(day&&(typeof day!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(day)||!Number.isFinite(Date.parse(day+"T00:00:00Z"))||new Date(day+"T00:00:00Z").toISOString().slice(0,10)!==day))throw Error("invalid metric date");
 const within=x=>x.eventId===eventId&&(!day||x.date===day);
 const tasks=records.dayPlans.filter(within).flatMap(x=>x.administrativeChecklist??[]);
 const notes=searchPersonalHistory(records,publicRecords,{eventId,from:day,to:day});
 const ratio=(done,total)=>({done,total,percent:total===0?null:Math.round(done/total*1000)/10});
 return {tasks:ratio(tasks.filter(x=>x.completed===true).length,tasks.length),notes:ratio(notes.filter(x=>x.status==="complete").length,notes.length)};
}

export {personalAdministrativeMetrics,personalNoteRevisions,filterAdministrativeFollowUps,reportExcerptExport,searchPersonalHistory,applyAdministrativeCommand,applyKnowledgeCommand,ADMIN_REPORT_TYPES,localReportExport,reportCsv,reportMetadataExport};
