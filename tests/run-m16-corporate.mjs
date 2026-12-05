import {readFileSync} from 'node:fs';
import {createMemoryStore} from '../src/services/storage.mjs';
import {createFoundation} from '../src/core/foundation.mjs';
import {corporateReviewProjection,exhibitionModel,sourceProfile,directoryPage} from '../src/modules/exhibition.mjs';
import {startFoundation} from '../src/components/workspaces.mjs';
import {M05_MODULES} from '../src/core/build-m05.mjs';
import {renderApplePwa} from '../src/core/build-apple.mjs';
async function runM16Corporate(seed,modules,css){
 const checks=[];const check=async(name,fn)=>{try{if(await fn()!==true)throw Error("assertion false");checks.push({name,passed:true});}catch(e){checks.push({name,passed:false,error:e.message});}};
 const original=JSON.stringify(seed),app=createFoundation(createMemoryStore(),()=>seed.sourceAsOfDate+"T08:00:00Z");await app.boot(seed);const model=exhibitionModel(app.snapshot()),p=model.corporateProfiles;
 await check("All source records retained; six reviewed corporate references",()=>model.rows.length===1097&&p.size===6&&model.rows.length-p.size===1091);
 await check("All reviewed rows resolve; no missing bilingual claims or source URLs",()=>[...p.values()].every(v=>sourceProfile(model,v.id).corporate.name===v.name&&v.sectorEn&&v.sectorAr&&v.descriptionEn&&v.descriptionAr&&v.sourceTitle&&/^https:\/\//.test(v.sourceUrl)&&/^https:\/\//.test(v.website)));
 await check("No corporate data attaches to an unrelated event",()=>corporateReviewProjection(seed.records,"OTHER").size===0);
 await check("Changed names and source IDs prevent stale profile matches",()=>{const sample=seed.records.sourceRows.find(x=>p.has(x.id));return corporateReviewProjection({sourceRows:[{...sample,companyNameAsPrinted:"Other"}]},seed.eventId).size===0&&corporateReviewProjection({sourceRows:[{...sample,sourceId:"OTHER"}]},seed.eventId).size===0;});
 await check("Status filters conserve full directory",()=>directoryPage(model,"","all",0,18,"source-supported").total===6&&directoryPage(model,"","all",0,18,"unresolved").total===1091&&directoryPage(model).total===1097);
 await check("Sector search is bilingual; country and research filters combine",()=>directoryPage(model,"Financial services","all",0,18,"source-supported").total===2&&directoryPage(model,"الخدمات المالية","CHINA",0,18,"source-supported").total===2&&directoryPage(model,"Financial services","GERMANY",0,18,"source-supported").total===0);
 await check("Unresearched rows have no fabricated corporate information",()=>model.rows.filter(x=>!p.has(x.id)).every(x=>sourceProfile(model,x.id).corporate===null));
 await check("Approved taxonomy and canonical identity links unchanged",()=>seed.records.classifications.length===11&&seed.records.classificationAssociations.length===0&&seed.records.sourceRows.every(x=>x.canonicalCompanyId===null)&&JSON.stringify(seed)===original);
 await check("Portable and Apple hosted candidate build in memory; no runtime network dependency",()=>{const b=renderApplePwa(seed,modules,css,"m11-"+"a".repeat(64));new Function(b["web/app.js"]);return b["portable.html"].includes("Corporate research unresolved")&&b["web/app.js"].includes("corporateReviewProjection")&&b["web/sw.js"].includes("TVP_CACHE_CHECK")&&b["web/icon-192.png"].length>0;});
 const elements=new Map(),listeners={};const el=id=>{if(!elements.has(id))elements.set(id,{id,innerHTML:"",textContent:"",dataset:{},value:"",hidden:false,inert:false,open:false,focus(){},setAttribute(){},showModal(){this.open=true;},close(){this.open=false;}});return elements.get(id);};
 el("seed").textContent=JSON.stringify(seed);const doc={documentElement:{dataset:{}},getElementById:el,addEventListener:(k,v)=>listeners[k]=v,createElement:()=>({click(){}})},env={clearTimeout(){},setTimeout(){return 1;},matchMedia:()=>({matches:false,addEventListener(){}}),scrollTo(){},confirm:()=>true};
 await check("Simulated bilingual directory, status filtering and corporate profile provenance",async()=>{const api=await startFoundation(doc,env);if(!api)return false;await api.act("skip");api.go("directory");listeners.change({target:{id:"corporate-status",value:"source-supported"}});const filtered=el("results").innerHTML.includes("DIR-ZH-0001")&&el("search-status").textContent.includes("6");await api.act("profile:DIR-ZH-0001");const ar=el("dialog-content").innerHTML.includes("الخدمات المالية");await api.act("pt:sources");const ref=el("dialog-content").innerHTML.includes("abchina.com");await api.act("close");await api.act("language");await api.act("profile:DIR-ZH-0001");return filtered&&ar&&ref&&el("dialog-content").innerHTML.includes("Financial services");});
 await check("No source dataset mutation",()=>JSON.stringify(seed)===original);
 return checks;
}
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const results=await runM16Corporate(JSON.parse(read('review/private-local-data/exhibition.json')),M05_MODULES.map(read),read('src/styles/foundation.css')+'\n'+read('src/styles/workspaces.css'));
console.log(JSON.stringify(results,null,2));if(results.some(x=>!x.passed))process.exitCode=1;
