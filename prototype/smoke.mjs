import {readFileSync} from 'node:fs';

function inspect(html){
 const payload=html.match(/<script type="application\/json" id="dataset">([\s\S]*?)<\/script>/)?.[1];
 const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
 if(!payload||scripts.length!==1)throw Error("Invalid embedded data or script");
 return {payload,js:scripts[0][1],data:JSON.parse(payload)};
}
function simulate(html,denyStorage=false,seed=null){
 const {payload,js,data}=inspect(html);
 const elements=new Map(),timers=[],store=new Map(),listeners={};if(seed!==null)store.set("tvp-m03-preview",seed);
 function element(id){if(!elements.has(id))elements.set(id,{id,innerHTML:"",textContent:"",value:"",hidden:false,inert:false,open:false,setAttribute(){},focus(){this.focusCalls=(this.focusCalls??0)+1;},showModal(){this.open=true},close(){this.open=false},click(){}});return elements.get(id);}
 element("dataset").textContent=payload;element("splash").hidden=true;
 const document={documentElement:{dataset:{},lang:"",dir:""},getElementById:element,addEventListener:(k,v)=>listeners[k]=v,createElement:()=>element("export-link")};
 const localStorage={getItem:k=>{if(denyStorage)throw Error("denied");return store.get(k)??null},setItem:(k,v)=>{if(denyStorage)throw Error("denied");store.set(k,v)}};
 const api=new Function("document","localStorage","window","matchMedia","setTimeout","confirm",js+"\nreturn {S,D,act,go,filtered,input,change,submit,render,date,esc,parsePreviewBackup,applyPreviewBackup};")(document,localStorage,{scrollTo(){},print(){}},()=>({matches:false,addEventListener(){}}),(fn,ms)=>timers.push({fn,ms}),()=>true);
 return {api,element,document,store,timers,data,js};
}
function run(html,originalRows){
 const {api,element,document,store,timers,data,js}=simulate(html),checks=[];
 function check(name,fn){try{if(!fn())throw Error("assertion false");checks.push({name,passed:true});}catch(e){checks.push({name,passed:false,error:e.message});}}
 check("All original directory source names, country labels and page references preserved",()=>data.rows.length===1097&&data.rows.every((r,i)=>r[0]===originalRows[i].id&&r[1]===originalRows[i].companyNameAsPrinted&&r[2]===originalRows[i].countryRegionAsPrinted&&r[3]===originalRows[i].sourcePage));
 check("Unique row identifiers",()=>new Set(data.rows.map(r=>r[0])).size===1097);
 check("Eleven frozen taxonomy labels",()=>data.taxonomy.length===11);
 check("Actual script boot completes in document simulation",()=>element("main").innerHTML.includes("Airshow China 2026")&&document.documentElement.dir==="rtl"&&!element("splash").hidden);
 check("Opening screen isolates underlying interface",()=>element("app-shell").inert&&element("mobile-nav").inert);
 check("Immediate skip restores interface",()=>{api.act("skip");return element("splash").hidden&&!element("app-shell").inert&&!element("mobile-nav").inert;});
 check("Six-second automatic dismiss",()=>{const t=simulate(html);const timer=t.timers.find(x=>x.ms===6000);timer.fn();return t.element("splash").hidden&&!t.element("app-shell").inert;});
 check("All six workspace renderers",()=>["dashboard","library","directory","explorer","planner","knowledge"].every(v=>{api.go(v);return element("main").innerHTML.length>200;}));
 check("Six mobile navigation buttons",()=>((element("mobile-nav").innerHTML.match(/data-action="nav:/g)||[]).length===6));
 check("Exact ID search",()=>{element("global-search").value=data.rows[0][0];api.submit({target:{id:"global-form"},preventDefault(){}});return api.filtered().length===1&&element("results").innerHTML.includes(data.rows[0][0]);});
 check("Country filter",()=>{api.S.query="";api.change({target:{id:"country",value:"CHINA"}});return api.filtered().length===data.summary.countryRegionCounts.CHINA});
 check("Table and card layouts",()=>{api.act("display:cards");return element("results").innerHTML.includes("c4");});
 check("Pagination",()=>{api.S.query="";api.S.country="all";api.S.page=0;api.act("page:next");return api.S.page===1;});
 check("Source profile and reference tab",()=>{api.act("profile:"+data.rows[0][0]);api.act("pt:sources");return element("dialog").open&&element("dialog-content").innerHTML.includes("REF-025");});
 check("English LTR and Arabic RTL",()=>{api.act("close");api.act("lang");const en=document.documentElement.dir==="ltr";api.act("lang");return en&&document.documentElement.dir==="rtl";});
 check("Dark mode and Hijri date format",()=>{api.change({target:{id:"pref-theme",value:"dark"}});api.change({target:{id:"pref-calendar",value:"hijri"}});return document.documentElement.dataset.theme==="dark"&&api.date("2026-12-08").length>3;});
 check("Personal task capture and completion",()=>{api.act("close");api.go("planner");element("task").value="Generic registration task";api.submit({target:{id:"task-form"},preventDefault(){}});const t=api.S.tasks[0];api.act("toggle:"+t.id);return t.done&&JSON.parse(store.get("tvp-m03-preview")).tasks[0].done;});
 check("Draft persists across navigation; escaped input",()=>{api.go("knowledge");api.input({target:{id:"note-title",value:"Generic note"}});api.input({target:{id:"note-body",value:"<example> & personal note"}});api.go("dashboard");api.go("knowledge");return element("main").innerHTML.includes("&lt;example&gt; &amp; personal note");});
 check("Note saving and draft report",()=>{api.submit({target:{id:"note-form"},preventDefault(){}});api.act("kt:report");return api.S.notes.length===1&&element("main").innerHTML.includes("Generic note");});
 check("Denied storage produces usable memory-only state",()=>{const t=simulate(html,true);return t.element("main").innerHTML.includes("Airshow China 2026")&&t.element("save-status").textContent.includes("ذاكرة مؤقتة");});
 check("No remote asset references or network calls",()=>!/<(?:script|img|link)[^>]+(?:src|href)=/i.test(html)&&!/\b(?:fetch|XMLHttpRequest|WebSocket)\s*\(/.test(js));
 check("No map geometry or booth index embedded",()=>data.rows.every(r=>r.length===4)&&!Object.hasOwn(data,"geometry"));
 check("Responsive CSS and reduced-motion declarations",()=>html.includes("max-width:700px")&&html.includes("max-width:1100px")&&html.includes("prefers-reduced-motion"));
 check("Static no-script fallback",()=>html.includes("Interactive review requires JavaScript"));

 check("Manual splash skip is idempotent and timer does not steal focus",()=>{const t=simulate(html);t.api.act("skip");const count=t.element("main").focusCalls;t.timers.find(x=>x.ms===6000).fn();return t.element("main").focusCalls===count;});
 check("Selected date persists",()=>{api.go("planner");api.change({target:{id:"day",value:"2026-12-10"}});return JSON.parse(store.get("tvp-m03-preview")).day==="2026-12-10";});
 check("Invalid date does not change selection",()=>{const old=api.S.day;api.change({target:{id:"day",value:"2026-12-0x"}});return api.S.day===old;});
 check("Corrupt stored preview remains unchanged",()=>{const t=simulate(html,false,"{bad JSON");return t.store.get("tvp-m03-preview")==="{bad JSON"&&t.element("save-status").textContent.includes("الأصل");});
 check("Valid stored preview preserves date and notes",()=>{const t=simulate(html,false,JSON.stringify({lang:"en",day:"2026-12-10",tasks:[],notes:[{id:"local-test",title:"Generic",body:"Note"}],draft:"",draftTitle:""}));return t.api.S.day==="2026-12-10"&&t.api.S.notes.length===1&&t.document.documentElement.dir==="ltr";});
 const sample=JSON.stringify({type:"m03-preview-only",tasks:[{id:"local-t",title:"Registration",date:"2026-12-08",done:false}],notes:[{id:"local-n",title:"Generic",body:"Administrative note"}],draft:"",draftTitle:""});
 check("Valid backup parses with no mutation",()=>{const before=JSON.stringify(api.S);const v=api.parsePreviewBackup(sample);return v.tasks.length===1&&v.notes.length===1&&JSON.stringify(api.S)===before;});
 check("Unapproved backup restore leaves data unchanged",()=>{const before=JSON.stringify(api.S);return api.applyPreviewBackup(sample,false)===false&&JSON.stringify(api.S)===before;});
 check("Approved preview backup replaces only local records",()=>{const oldLang=api.S.lang,oldTheme=api.S.theme;return api.applyPreviewBackup(sample,true)&&api.S.tasks[0].id==="local-t"&&api.S.notes[0].id==="local-n"&&api.S.lang===oldLang&&api.S.theme===oldTheme;});
 check("Invalid backup fails without data changes",()=>{const before=JSON.stringify(api.S);try{api.applyPreviewBackup('{"type":"public"}',true);return false;}catch{return JSON.stringify(api.S)===before;}});
 check("Duplicate local IDs rejected",()=>{const p=JSON.parse(sample);p.notes[0].id=p.tasks[0].id;try{api.parsePreviewBackup(JSON.stringify(p));return false;}catch{return true;}});
 check("Oversized or incomplete backup rejected",()=>{for(const x of ["x".repeat(1048577),'{"type":"m03-preview-only"}']){try{api.parsePreviewBackup(x);return false;}catch{}}return true;});
 check("Backup cannot overwrite source data",()=>{const p=JSON.parse(sample);p.rows=[];try{api.parsePreviewBackup(JSON.stringify(p));return false;}catch{return api.D.rows.length===1097;}});
 check("Accessible mobile field labels and search announcement",()=>{api.go("directory");api.S.query="";api.S.country="all";api.act("display:table");return element("results").innerHTML.includes("data-label=")&&element("search-status").textContent.length>0&&html.includes('id="skip-content"');});
 return checks;
}

const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const original=JSON.parse(readFileSync(new URL('../data/exhibitions/zhuhai-2026/directory-source-rows.json',import.meta.url),'utf8')).rows;
const results=run(html,original);for(const t of results)console.log((t.passed?'PASS ':'FAIL ')+t.name+(t.error?' '+t.error:''));console.log(results.filter(t=>t.passed).length+'/'+results.length+' passed');if(results.some(t=>!t.passed))process.exitCode=1;
