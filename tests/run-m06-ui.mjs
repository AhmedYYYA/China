import {readFileSync} from 'node:fs';
import {migrateM01} from '../schemas/m02-contract.mjs';
import {M04_INPUTS} from '../src/core/build.mjs';
import {M05_MODULES,renderM05} from '../src/core/build-m05.mjs';
import {WORKSPACES} from '../src/modules/exhibition.mjs';
import {startFoundation} from '../src/components/workspaces.mjs';

async function runM06UI(seed,modules,css){
 const results=[];async function test(name,fn){try{if(await fn()!==true)throw Error("assertion false");results.push({name,passed:true});}catch(e){results.push({name,passed:false,error:e.message});}}
 const out=renderM05(seed,modules,css,"m06-test");
 await test("Both editions compile with administrative module",()=>{new Function(out["web/app.js"]);new Function(out["web/sw.js"]);return out["portable.html"].includes(out["web/app.js"])&&out["web/app.js"].includes("applyAdministrativeCommand");});
 await test("Portable has no external runtime dependencies",()=>!/<(?:script|img|link)[^>]+(?:src|href)=/i.test(out["portable.html"])&&out["portable.html"].includes("connect-src 'none'"));
 await test("Actual staged source package preserved in both editions",()=>["portable.html","web/index.html"].every(k=>JSON.stringify(JSON.parse(out[k].match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/)[1]))===JSON.stringify(seed)));
 const elements=new Map(),listeners={};const el=id=>{if(!elements.has(id))elements.set(id,{id,innerHTML:"",textContent:"",dataset:{},value:"",hidden:false,inert:false,open:false,focus(){},setAttribute(){},showModal(){this.open=true},close(){this.open=false}});return elements.get(id);};
 el("seed").textContent=JSON.stringify(seed);el("splash").hidden=true;
 let approve=true;const env={matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout(){},scrollTo(){},confirm:()=>approve};
 const api=await startFoundation({documentElement:{dataset:{}},getElementById:el,addEventListener:(k,v)=>listeners[k]=v},env);
 await test("Planner and note forms render",async()=>{if(!api)return false;await api.act("skip");api.go("planner");const a=el("main").innerHTML.includes('id="appointment-form"')&&el("main").innerHTML.includes('id="task-form"');api.go("knowledge");return a&&el("main").innerHTML.includes('id="note-form"');});
 await test("All six workspaces remain accessible",()=>WORKSPACES.every(w=>{api.go(w[0]);return el("main").innerHTML.length>150;}));
 await test("Unsaved note survives navigation and explicit save",async()=>{api.go("knowledge");listeners.input({target:{id:"note-title",value:"Generic note"}});listeners.input({target:{id:"note-summary",value:"<personal> observation"}});api.go("dashboard");api.go("knowledge");const preserved=el("main").innerHTML.includes("&lt;personal&gt;");await api.act("note-save:draft");return preserved&&api.snapshot().privateWorkspace.records.visitRecords[0].summary==="<personal> observation";});
 await test("Draft revision and completion through UI",async()=>{listeners.input({target:{id:"note-observation",value:"Updated"}});await api.act("note-save:complete");return api.snapshot().privateWorkspace.records.visitRecords[0].status==="complete";});
 await test("Language change and directory retained",async()=>{await api.act("language");api.go("directory");return el("main").innerHTML.includes("Exhibitor Directory")&&api.model().rows.length===1097;});
 await test("Unsaved note not overwritten when confirmation declined",async()=>{api.go("knowledge");listeners.input({target:{id:"note-title",value:"Second generic note"}});const n=api.state().noteDraft;approve=false;await api.act("note-clear");approve=true;return api.state().noteDraft.title===n.title;});
 await test("Saved draft is normalised and remains editable",async()=>{api.go("knowledge");listeners.input({target:{id:"note-title",value:"  Another generic note  "}});listeners.input({target:{id:"note-summary",value:"  Summary  "}});await api.act("note-save:draft");return api.state().noteDraft.title==="Another generic note"&&api.state().noteDraft.summary==="Summary"&&api.state().noteDraft.edit;});
 await test("Declined switch to another draft preserves unsaved text",async()=>{api.go("knowledge");const saved=api.state().noteDraft.id;listeners.input({target:{id:"note-summary",value:"Unsaved text"}});approve=false;await api.act("note-edit:"+saved);approve=true;return api.state().noteDraft.summary==="Unsaved text";});
 await test("Note reopening and unlinked draft removal through interface",async()=>{const rec=()=>api.snapshot().privateWorkspace.records,done=rec().visitRecords.find(x=>x.status==="complete"),draft=rec().visitRecords.find(x=>x.status==="draft");await api.act("note-clear");approve=false;await api.act("note-reopen:"+done.id);const retained=rec().visitRecords.find(x=>x.id===done.id).status==="complete";approve=true;await api.act("note-reopen:"+done.id);await api.act("note-delete:"+draft.id);return retained&&rec().visitRecords.find(x=>x.id===done.id).status==="draft"&&!rec().visitRecords.some(x=>x.id===draft.id);});
 api.close();return results;
}

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');const input=Object.fromEntries(M04_INPUTS.map(n=>[n,JSON.parse(read('data/exhibitions/zhuhai-2026/'+n))]));const checks=await runM06UI(migrateM01(input),M05_MODULES.map(read),read('src/styles/workspaces.css'));for(const c of checks)console.log((c.passed?'PASS ':'FAIL ')+c.name+(c.error?' '+c.error:''));if(checks.some(c=>!c.passed))process.exitCode=1;
