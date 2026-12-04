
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
 case "saveAppointment":{
 const existing=command.edit===true?find("appointments",command.id):null;if(existing&&(existing.participationId!==null||existing.visitId!==null||existing.locationId!==null||existing.status!=="pending"))throw Error("only pending general appointments editable");
 if(!existing)fresh("appointments",id(command.id));const d=date(command.date),start=mins(command.startTime),duration=command.durationMin;
 if(!Number.isInteger(duration)||duration<5||duration>240||start+duration>1440)throw Error("invalid duration or end time");
 if(r.appointments.some(a=>a.eventId===event.id&&a.date===d&&a.id!==command.id&&a.status==="pending"&&start<mins(a.startTime)+a.durationMin&&mins(a.startTime)<start+duration))throw Error("appointment overlaps another pending appointment");
 const values={title:text(command.title,500,true),date:d,startTime:command.startTime,durationMin:duration,notes:text(command.notes??"",12000)};
 if(existing){const prev=existing.revision;Object.assign(existing,values);touch(existing);audit("appointments",existing,prev,"Personal appointment edited");}
 else{const a={...base(command.id),eventId:event.id,participationId:null,visitId:null,locationId:null,status:"pending",...values};r.appointments.push(a);audit("appointments",a,null,"Personal appointment created");}break;}
 case "appointmentStatus":{const a=find("appointments",command.id);if(a.participationId!==null||a.visitId!==null||a.locationId!==null)throw Error("not a general appointment");if(!["completed","cancelled","pending"].includes(command.status)||a.status===command.status)throw Error("invalid status change");if(command.status==="pending"){const start=mins(a.startTime);if(r.appointments.some(b=>b.id!==a.id&&b.eventId===a.eventId&&b.date===a.date&&b.status==="pending"&&start<mins(b.startTime)+b.durationMin&&mins(b.startTime)<start+a.durationMin))throw Error("appointment overlaps another pending appointment");}const prev=a.revision;a.status=command.status;touch(a);audit("appointments",a,prev,"Personal appointment status changed");break;}
 case "addTask":{const p=day(command.date),prev=p.revision,ts=p.administrativeChecklist??(p.administrativeChecklist=[]);if(ts.some(x=>x.id===command.id)||ts.length>=1000)throw Error("duplicate or excessive tasks");ts.push({id:id(command.id),title:text(command.title,500,true),completed:false});touch(p);p.planRevision++;audit("dayPlans",p,prev,"Administrative checklist item added");break;}
 case "toggleTask":{const p=find("dayPlans",command.planId),t=p.administrativeChecklist?.find(x=>x.id===command.id);if(!t)throw Error("task not found");const prev=p.revision;t.completed=!t.completed;touch(p);p.planRevision++;audit("dayPlans",p,prev,"Administrative checklist status changed");break;}
 case "saveNote":{const old=command.edit===true?find("visitRecords",command.id):null;if(old&&(old.participationId!==null||old.visitId!==null||old.status!=="draft"))throw Error("only standalone drafts editable");if(!old)fresh("visitRecords",id(command.id));if(!["quick","structured","detailed"].includes(command.captureMode)||!["draft","complete"].includes(command.status))throw Error("invalid note mode or status");const values={title:text(command.title,500,true),summary:text(command.summary??"",12000),observation:text(command.observation??"",12000),captureMode:command.captureMode,status:command.status};if(values.status==="complete"&&!values.summary&&!values.observation)throw Error("completed note needs content");if(old){const prev=old.revision;Object.assign(old,values);touch(old);audit("visitRecords",old,prev,"Standalone note revised");}else{const a={...base(command.id),eventId:event.id,visitId:null,participationId:null,recordedAt:now,questionAnswerIds:[],evidenceIds:[],representativeIds:[],...values};r.visitRecords.push(a);audit("visitRecords",a,null,"Standalone note captured");}break;}
 default:throw Error("unknown administrative command");
 }
 return w;
}
export {applyAdministrativeCommand};
