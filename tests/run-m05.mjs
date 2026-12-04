import {readFileSync} from 'node:fs';
import {migrateM01} from '../schemas/m02-contract.mjs';
import {M04_INPUTS} from '../src/core/build.mjs';
import {M05_MODULES,renderM05} from '../src/core/build-m05.mjs';
import {WORKSPACES,directoryPage,sourceProfile} from '../src/modules/exhibition.mjs';
import {startFoundation} from '../src/components/workspaces.mjs';

async function runM05(seed,modules,css,original){
 const results=[];async function test(name,fn){try{if(await fn()!==true)throw Error("assertion false");results.push({name,passed:true});}catch(e){results.push({name,passed:false,error:e.message});}}
 const out=renderM05(seed,modules,css,"m05-review"),elements=new Map(),timers=[],listeners={};
 const el=id=>{if(!elements.has(id))elements.set(id,{id,innerHTML:"",textContent:"",dataset:{},value:"",hidden:false,inert:false,open:false,focus(){},setAttribute(){},showModal(){this.open=true},close(){this.open=false}});return elements.get(id);};
 el("seed").textContent=JSON.stringify(seed);el("splash").hidden=true;const doc={documentElement:{dataset:{}},getElementById:el,addEventListener:(k,v)=>listeners[k]=v};
 const env={matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout:(fn,ms)=>timers.push({fn,ms}),scrollTo(){},confirm:()=>true};
 const api=await startFoundation(doc,env);
 await test("Integrated startup validates actual data",()=>api!==null&&api.model().counts.rows===1097&&el("main").innerHTML.includes("2026"));
 if(!api)return results;
 await test("Memory fallback clearly visible",()=>el("app-status").textContent.includes("ذاكرة مؤقتة"));
 await test("Opening screen appears only after boot",()=>!el("splash").hidden&&el("app-shell").inert);
 await test("Six-second timer and skip",async()=>{await api.act("skip");return el("splash").hidden&&!el("app-shell").inert&&timers.some(t=>t.ms===6000);});
 await test("Actual source row conservation",()=>api.model().rows.every((r,i)=>r.id===original[i].id&&r.name===original[i].companyNameAsPrinted&&r.country===original[i].countryRegionAsPrinted&&r.page===original[i].sourcePage));
 await test("All six workspace renderers",()=>WORKSPACES.every(w=>{api.go(w[0]);return el("main").innerHTML.length>150;}));
 await test("All six mobile navigation entries",()=>((el("mobile-nav").innerHTML.match(/data-action="nav:/g)||[]).length===6));
 await test("General directory search via global form",()=>{el("global-search").value=original[0].id;listeners.submit({target:{id:"global-form"},preventDefault(){}});return api.state().view==="directory"&&el("results").innerHTML.includes(original[0].id)&&directoryPage(api.model(),original[0].id).total===1;});
 await test("Country filter and empty state",()=>{listeners.input({target:{id:"filter",value:""}});listeners.change({target:{id:"country",value:"CHINA"}});return directoryPage(api.model(),"","CHINA").rows.every(x=>x.country==="CHINA")&&directoryPage(api.model(),"__no_matching_test__").total===0;});
 await test("Card and table views",async()=>{await api.act("display:cards");const c=el("results").innerHTML.includes("dir-grid");await api.act("display:table");return c&&el("results").innerHTML.includes("<table>");});
 await test("Pagination bounds",()=>directoryPage(api.model(),"","all",9999).page===directoryPage(api.model()).pages-1&&directoryPage(api.model(),"","all",-4).page===0);
 await test("Source profile provenance",async()=>{await api.act("profile:"+original[0].id);await api.act("pt:sources");const p=sourceProfile(api.model(),original[0].id);return el("dialog").open&&el("dialog-content").innerHTML.includes(p.sourceId)&&p.page===original[0].sourcePage&&p.row===original[0].rowOnPage;});
 await test("Profile location remains under review",async()=>{await api.act("pt:location");return el("dialog-content").innerHTML.includes("الموقع قيد المراجعة")&&!Object.hasOwn(sourceProfile(api.model(),original[0].id),"boothIds");});
 await test("Language persists through foundation transaction",async()=>{await api.act("close");await api.act("language");return doc.documentElement.dir==="ltr"&&api.snapshot().privateWorkspace.records.settings[0].language==="en";});
 await test("Context preference persists without hiding workspaces",async()=>{api.go("dashboard");await api.act("context:consolidate");return api.snapshot().privateWorkspace.records.settings[0].context==="consolidate"&&el("nav").innerHTML.includes("nav:explorer");});
 await test("Governance shows real issues and unknown official total",()=>{api.go("governance");return api.model().issues.every(x=>el("main").innerHTML.includes(x.id))&&el("main").innerHTML.includes("Unknown");});
 await test("Invalid local backup rejected without mutation",async()=>{const before=JSON.stringify(api.snapshot());el("import-file").files=[{size:1,text:async()=>"{bad"}];await api.act("restore-private");return JSON.stringify(api.snapshot())===before&&el("message").dataset.error==="true";});
 await test("Valid private restore uses controller",async()=>{const p=api.snapshot().privateWorkspace;p.records.settings[0].theme="dark";el("import-file").files=[{size:1000,text:async()=>JSON.stringify(p)}];await api.act("restore-private");return api.snapshot().privateWorkspace.records.settings[0].theme==="dark"&&doc.documentElement.dataset.theme==="dark";});
 await test("Public update retains private preferences and rollback",async()=>{const before=JSON.stringify(api.snapshot().privateWorkspace),p=api.snapshot().publicPackage;p.datasetVersion="m05-test-staging";el("import-file").files=[{size:1000,text:async()=>JSON.stringify(p)}];await api.act("update-public");const updated=api.snapshot().publicPackage.datasetVersion==="m05-test-staging";await api.act("rollback");return updated&&api.snapshot().publicPackage.datasetVersion===seed.datasetVersion&&JSON.stringify(api.snapshot().privateWorkspace)===before;});
 await test("No source association promoted by UI",()=>api.snapshot().publicPackage.records.sourceRows.every(r=>r.canonicalCompanyId===null)&&api.snapshot().publicPackage.records.comparisons.every(r=>r.associationVerified===false));
 await test("Both editions generated and same bundle",()=>Object.keys(out).length===8&&out["portable.html"].includes("<script>"+out["web/app.js"]+"</script>"));
 await test("Generated code parses",()=>{new Function(out["web/app.js"]);new Function(out["web/sw.js"]);return true;});
 await test("Portable no remote runtime dependency",()=>!/<(?:script|img|link)[^>]+(?:src|href)=/i.test(out["portable.html"])&&out["portable.html"].includes("connect-src 'none'"));
 await test("Generated seed conserved exactly",()=>["portable.html","web/index.html"].every(k=>JSON.stringify(JSON.parse(out[k].match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/)[1]))===JSON.stringify(seed)));
 await test("Build retains approved identity and fallback",()=>out["portable.html"].includes("Precision in Planning. Excellence in Execution.")&&out["portable.html"].includes("Interactive workspace requires JavaScript"));
 api.close();return results;
}

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const input=Object.fromEntries(M04_INPUTS.map(n=>[n,JSON.parse(read('data/exhibitions/zhuhai-2026/'+n))]));
const checks=await runM05(migrateM01(input),M05_MODULES.map(read),read('src/styles/workspaces.css'),input['directory-source-rows.json'].rows);
for(const c of checks)console.log((c.passed?'PASS ':'FAIL ')+c.name+(c.error?' '+c.error:''));
if(checks.some(c=>!c.passed))process.exitCode=1;
