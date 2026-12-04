import {readFileSync} from 'node:fs';
import {migrateM01} from '../schemas/m02-contract.mjs';
import {startFoundation} from '../src/components/workspaces.mjs';
import {WORKSPACES} from '../src/modules/exhibition.mjs';
import {M04_INPUTS} from '../src/core/build.mjs';

async function runM07UI(seed){
 const checks=[];async function test(name,fn){try{if(await fn()!==true)throw Error("assertion false");checks.push({name,passed:true});}catch(e){checks.push({name,passed:false,error:e.message});}}
 const elements=new Map(),listeners={},downloads=[];let approved=true,printed="";
 const el=id=>{if(!elements.has(id))elements.set(id,{id,innerHTML:"",textContent:"",dataset:{},value:"",hidden:false,inert:false,open:false,focus(){},setAttribute(){},showModal(){this.open=true},close(){this.open=false}});return elements.get(id);};
 el("seed").textContent=JSON.stringify(seed);el("splash").hidden=true;
 const env={matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout(){},scrollTo(){},confirm:()=>approved,print:()=>{printed=el("main").innerHTML;},Blob:class{constructor(parts){this.parts=parts;}},URL:{createObjectURL:b=>{downloads.push(b.parts[0]);return "blob:test";},revokeObjectURL(){}}};
 const api=await startFoundation({documentElement:{dataset:{}},getElementById:el,addEventListener:(k,v)=>listeners[k]=v,createElement:()=>({click(){}})},env);
 const set=(key,value)=>listeners.input({target:{id:key,value}}),rec=()=>api.snapshot().privateWorkspace.records,source=seed.records.references[0].id;
 await test("Six knowledge tabs and original capture form render",async()=>{await api.act("skip");api.go("knowledge");return ["capture","questions","references","follow","history","reports"].every(x=>el("main").innerHTML.includes("kn-tab:"+x))&&el("main").innerHTML.includes('id="note-form"');});
 await test("Create local draft from existing capture workflow",async()=>{set("note-title","Generic administrative note");set("note-summary","<document>");await api.act("note-save:draft");return rec().visitRecords.length===1;});
 await test("Question input survives tab switch and saves",async()=>{await api.act("kn-tab:questions");set("kn-question-text","Where is registration?");await api.act("kn-tab:history");await api.act("kn-tab:questions");const kept=el("main").innerHTML.includes("Where is registration?");await api.act("kn-save:question");return kept&&rec().questions.length===1;});
 await test("Independent answer saves with source",async()=>{set("kn-answer-status","partial");set("kn-answer-text","Await confirmation");set("kn-answer-sourceId",source);await api.act("kn-save:answer");return rec().answers[0].sourceIds[0]===source&&rec().answers[0].reviewStatus==="unverified";});
 await test("Reference links to draft note",async()=>{await api.act("kn-tab:references");set("kn-reference-title","Registration reference");await api.act("kn-save:reference");return rec().evidence.length===1&&rec().visitRecords[0].evidenceIds.length===1;});
 await test("Gap and linked follow-up creation",async()=>{await api.act("kn-tab:follow");set("kn-gap-subject","Registration confirmation");await api.act("kn-save:gap");set("kn-followUp-action","File receipt");set("kn-followUp-gapId",rec().gaps[0].id);await api.act("kn-save:followUp");return rec().followUps[0].gapId===rec().gaps[0].id;});
 await test("History search shows escaped note and excludes nonmatching query",async()=>{await api.act("kn-tab:history");set("kn-history-query","administrative");await api.act("kn-history-search");const visible=el("main").innerHTML.includes("&lt;document&gt;");set("kn-history-query","nonmatching987");await api.act("kn-history-search");return visible&&!el("main").innerHTML.includes("&lt;document&gt;");});
 await test("Generate and edit saved report",async()=>{await api.act("kn-tab:reports");set("kn-report-title","Personal review");set("kn-report-reportType","final");await api.act("kn-save:report");await api.act("kn-section:1");set("kn-report-body","Updated personal agenda");await api.act("kn-report-save");return rec().reports[0].sections[1].body==="Updated personal agenda";});
 await test("Dirty report blocks export and print until saved or explicitly discarded",async()=>{await api.act("kn-section:1");set("kn-report-body","Unsaved report text");const before=downloads.length,oldPrint=printed;await api.act("kn-export");await api.act("kn-print");const blocked=downloads.length===before&&printed===oldPrint&&el("message").dataset.error==="true";approved=false;await api.act("kn-report-discard");const retained=api.state().reportBody==="Unsaved report text";approved=true;await api.act("kn-report-discard");return blocked&&retained&&api.state().reportBody===null&&rec().reports[0].sections[1].body==="Updated personal agenda";});
 await test("Report view uses CSP-compatible classes, not inline style attributes",()=>!el("main").innerHTML.includes('style="white-space:pre-wrap"')&&el("main").innerHTML.includes('class="profile-text"'));
 await test("Declined approval leaves report draft",async()=>{approved=false;await api.act("kn-approve");approved=true;return rec().reports[0].status==="draft";});
 await test("Approved local report and explicit export",async()=>{await api.act("kn-approve");approved=false;await api.act("kn-export");const none=downloads.length===0;approved=true;await api.act("kn-export");return none&&rec().reports[0].status==="approved"&&JSON.parse(downloads[0]).report.id===rec().reports[0].id;});
 await test("Print contains selected report only",async()=>{await api.act("kn-print");return printed.includes("Personal review")&&printed.includes("Updated personal agenda")&&!printed.includes("kn-save:report");});
 await test("Language toggle and all six workspaces retained",async()=>{await api.act("language");return WORKSPACES.every(w=>{api.go(w[0]);return el("main").innerHTML.length>150;})&&api.model().rows.length===1097;});
 api.close();return checks;
}

const input=Object.fromEntries(M04_INPUTS.map(n=>[n,JSON.parse(readFileSync(new URL('../data/exhibitions/zhuhai-2026/'+n,import.meta.url),'utf8'))]));const checks=await runM07UI(migrateM01(input));for(const c of checks)console.log((c.passed?'PASS ':'FAIL ')+c.name+(c.error?' '+c.error:''));if(checks.some(c=>!c.passed))process.exitCode=1;
