import {readFileSync} from 'node:fs';
import {migrateM01,validatePackage} from '../schemas/m02-contract.mjs';
import {createMemoryStore} from '../src/services/storage.mjs';
import {createFoundation} from '../src/core/foundation.mjs';
import {M04_INPUTS} from '../src/core/build.mjs';

async function runM06(seed){
 const results=[];async function test(name,fn){try{if(await fn()!==true)throw Error("assertion false");results.push({name,passed:true});}catch(e){results.push({name,passed:false,error:e.message});}}
 const clock=()=>"2026-12-04T12:00:00.000Z",store=createMemoryStore(),app=createFoundation(store,clock);await app.boot(seed);
 const day=seed.records.exhibitions.find(x=>x.id===seed.eventId).startDate;
 const command=(type,x)=>app.administrative({type,...x});
 const reject=async fn=>{const before=JSON.stringify(app.snapshot());try{await fn();return false;}catch{return before===JSON.stringify(app.snapshot());}};
 const ap={id:"ADM-TEST-A",title:"Registration documents",date:day,startTime:"09:00",durationMin:30,notes:"Personal administrative appointment"};
 const note={id:"ADM-TEST-N",title:"General administrative note",captureMode:"structured",summary:"Document review",observation:"Follow up",status:"draft"};
 const rec=()=>app.snapshot().privateWorkspace.records;
 await test("Prior private package remains valid",()=>validatePackage(app.snapshot().privateWorkspace,seed).ok);
 await test("Selected day persists",async()=>{await command("selectDate",{date:day});return rec().settings[0].activeDate===day;});
 await test("Date outside event rejected",()=>reject(()=>command("selectDate",{date:"2020-01-01"})));
 await test("General appointment saved without source association",async()=>{await command("saveAppointment",ap);const a=rec().appointments[0];return a.title===ap.title&&a.participationId===null&&a.locationId===null&&a.visitId===null;});
 await test("Overlap rejected without write",()=>reject(()=>command("saveAppointment",{...ap,id:"ADM-TEST-B",startTime:"09:15"})));
 await test("Adjacent appointment accepted",async()=>{await command("saveAppointment",{...ap,id:"ADM-TEST-B",startTime:"09:30"});return rec().appointments.length===2;});
 await test("Invalid time and duration rejected",async()=>await reject(()=>command("saveAppointment",{...ap,id:"ADM-TEST-C",startTime:"25:00"}))&&await reject(()=>command("saveAppointment",{...ap,id:"ADM-TEST-C",durationMin:2})));
 await test("Midnight overflow rejected",()=>reject(()=>command("saveAppointment",{...ap,id:"ADM-TEST-C",startTime:"23:55"})));
 await test("Appointment edit and revision",async()=>{await command("saveAppointment",{...ap,edit:true,title:"Updated registration"});return rec().appointments[0].revision===2&&rec().appointments[0].title==="Updated registration";});
 await test("Complete appointment and prevent edit",async()=>{await command("appointmentStatus",{id:ap.id,status:"completed"});return rec().appointments[0].status==="completed"&&await reject(()=>command("saveAppointment",{...ap,edit:true}));});
 await test("Cancel and reopen appointment",async()=>{await command("appointmentStatus",{id:"ADM-TEST-B",status:"cancelled"});await command("appointmentStatus",{id:"ADM-TEST-B",status:"pending"});return rec().appointments[1].status==="pending";});
 await test("Reopen conflict rejected",async()=>{await command("saveAppointment",{...ap,id:"ADM-TEST-C"});return reject(()=>command("appointmentStatus",{id:ap.id,status:"pending"}));});
 await test("Checklist creates one day plan",async()=>{await command("addTask",{id:"ADM-TASK-1",date:day,title:"Check registration"});await command("addTask",{id:"ADM-TASK-2",date:day,title:"Review documents"});return rec().dayPlans.length===1&&rec().dayPlans[0].administrativeChecklist.length===2;});
 await test("Duplicate task ID rejected",()=>reject(()=>command("addTask",{id:"ADM-TASK-1",date:day,title:"Duplicate"})));
 await test("Task completion persists and can reopen",async()=>{const id=rec().dayPlans[0].id;await command("toggleTask",{planId:id,id:"ADM-TASK-1"});const complete=rec().dayPlans[0].administrativeChecklist[0].completed;await command("toggleTask",{planId:id,id:"ADM-TASK-1"});return complete&&!rec().dayPlans[0].administrativeChecklist[0].completed;});
 await test("Structured draft saved",async()=>{await command("saveNote",note);return rec().visitRecords[0].status==="draft"&&rec().visitRecords[0].captureMode==="structured";});
 await test("Draft restored after controller reopen",async()=>{const other=createFoundation(store,clock);await other.boot(seed);return other.snapshot().privateWorkspace.records.visitRecords[0].summary===note.summary;});
 await test("Draft edited and completed",async()=>{await command("saveNote",{...note,edit:true,summary:"Revised",status:"complete"});return rec().visitRecords[0].status==="complete"&&rec().visitRecords[0].revision===2;});
 await test("Empty completed note and completed-note edit rejected",async()=>await reject(()=>command("saveNote",{...note,id:"ADM-EMPTY",summary:"",observation:"",status:"complete"}))&&await reject(()=>command("saveNote",{...note,edit:true})));
 await test("Private revision history and integrity",()=>rec().workspaceRevisions.length>=10&&validatePackage(app.snapshot().privateWorkspace,seed).ok);
 await test("Private backup round trip retains tasks and notes",async()=>{const backup=app.exportPrivate(),other=createFoundation(createMemoryStore(),clock);await other.boot(seed);await other.restorePrivate(backup,true);return JSON.stringify(other.snapshot().privateWorkspace)===JSON.stringify(app.snapshot().privateWorkspace);});
 await test("Source package unchanged",()=>JSON.stringify(app.snapshot().publicPackage)===JSON.stringify(seed));
 await test("Stale writer cannot overwrite private workspace",async()=>{const other=createFoundation(store,clock);await other.boot(seed);await command("addTask",{id:"ADM-TASK-3",date:day,title:"Additional document"});try{await other.administrative({type:"addTask",id:"ADM-STALE",date:day,title:"Stale"});return false;}catch{return !(await store.read()).privateWorkspace.records.dayPlans[0].administrativeChecklist.some(x=>x.id==="ADM-STALE");}});

 await test("Imported overlapping pending appointments rejected before preview and restore",async()=>{const p=JSON.parse(app.exportPrivate());const x=p.records.appointments.find(a=>a.status==="pending");p.records.appointments.push({...x,id:"ADM-IMPORTED-OVERLAP"});const j=JSON.stringify(p);return await reject(()=>app.previewPrivate(j))&&await reject(()=>app.restorePrivate(j,true));});
 await test("Imported appointment outside event rejected",async()=>{const p=JSON.parse(app.exportPrivate());p.records.appointments[0].date="2020-01-01";return reject(()=>app.restorePrivate(JSON.stringify(p),true));});
 await test("Duplicate event day rejected",async()=>{const p=JSON.parse(app.exportPrivate());p.records.dayPlans.push({...p.records.dayPlans[0],id:"ADM-DUPLICATE-DAY"});return reject(()=>app.restorePrivate(JSON.stringify(p),true));});
 await test("Imported day plan outside event rejected",async()=>{const p=JSON.parse(app.exportPrivate());p.records.dayPlans[0].date="2020-01-01";return reject(()=>app.restorePrivate(JSON.stringify(p),true));});
 await test("Imported active date outside event rejected",async()=>{const p=JSON.parse(app.exportPrivate());p.records.settings[0].activeDate="2020-01-01";return reject(()=>app.restorePrivate(JSON.stringify(p),true));});
 await test("Imported blank checklist item rejected",async()=>{const p=JSON.parse(app.exportPrivate());p.records.dayPlans[0].administrativeChecklist[0].title="   ";return reject(()=>app.restorePrivate(JSON.stringify(p),true));});
 await test("Imported completed standalone note needs content",async()=>{const p=JSON.parse(app.exportPrivate());p.records.visitRecords[0].summary="";p.records.visitRecords[0].observation="";return reject(()=>app.restorePrivate(JSON.stringify(p),true));});
 await test("All invalid imports preserve committed storage",async()=>JSON.stringify(await store.read())===JSON.stringify(app.snapshot()));
 await test("Completed note reopens with revision history and can be corrected",async()=>{const old=rec().visitRecords[0];if(!(await reject(()=>command("reopenNote",{id:old.id,expectedRevision:old.revision-1,confirmed:true}))))return false;await command("reopenNote",{id:old.id,expectedRevision:old.revision,confirmed:true});const opened=rec().visitRecords[0];if(opened.status!=="draft"||opened.revision!==old.revision+1)return false;await command("saveNote",{...note,edit:true,summary:"Corrected content",status:"complete"});return rec().visitRecords[0].summary==="Corrected content"&&rec().visitRecords[0].status==="complete"&&rec().workspaceRevisions.some(x=>x.entityId===old.id&&x.reason.includes("reopened"));});
 await test("Unlinked draft deletion confirmed and revision checked; completed note retained",async()=>{await command("saveNote",{...note,id:"ADM-DELETE-DRAFT",status:"draft"});const n=rec().visitRecords.find(x=>x.id==="ADM-DELETE-DRAFT"),done=rec().visitRecords[0];if(!(await reject(()=>command("deleteNote",{id:n.id,expectedRevision:n.revision,confirmed:false})))||!(await reject(()=>command("deleteNote",{id:done.id,expectedRevision:done.revision,confirmed:true}))))return false;await command("deleteNote",{id:n.id,expectedRevision:n.revision,confirmed:true});return !rec().visitRecords.some(x=>x.id===n.id)&&!rec().workspaceRevisions.some(x=>x.entityType==="visitRecords"&&x.entityId===n.id)&&rec().visitRecords.some(x=>x.id===done.id);});
 await test("Structured and detailed note fields persist through edits and legacy values are preserved",async()=>{await command("saveNote",{...note,id:"ADM-RC7-DETAIL",title:"Registration documentation",captureMode:"detailed",purpose:"Collect registration instructions",administrativeOutcome:"Registration completed",followUp:"Check badge collection",status:"draft"});let n=rec().visitRecords.find(x=>x.id==="ADM-RC7-DETAIL");if(n.purpose!=="Collect registration instructions"||n.administrativeOutcome!=="Registration completed"||n.followUp!=="Check badge collection")return false;await command("saveNote",{...note,id:n.id,edit:true,captureMode:"quick",status:"complete"});n=rec().visitRecords.find(x=>x.id===n.id);return n.followUp==="Check badge collection"&&n.status==="complete";});
 await test("Oversized documentation detail rejected without mutation",()=>reject(()=>command("saveNote",{...note,id:"ADM-RC7-BAD",purpose:"x".repeat(12001)})));
 return results;
}

const input=Object.fromEntries(M04_INPUTS.map(n=>[n,JSON.parse(readFileSync(new URL('../data/exhibitions/zhuhai-2026/'+n,import.meta.url),'utf8'))]));const checks=await runM06(migrateM01(input));for(const c of checks)console.log((c.passed?'PASS ':'FAIL ')+c.name+(c.error?' '+c.error:''));if(checks.some(c=>!c.passed))process.exitCode=1;
