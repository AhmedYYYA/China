
import {createMemoryStore,emptySnapshot,applyPatch,chooseStorage} from "../src/services/storage.mjs";
import {createFoundation,requirePackage,directoryProjection,searchDirectory,newWorkspace} from "../src/core/foundation.mjs";
import {migrateM01} from "../schemas/m02-contract.mjs";
async function foundationTests(input){
 const results=[],clock=()=>"2026-12-04T12:00:00Z",clone=x=>JSON.parse(JSON.stringify(x));
 const seed=migrateM01(input);
 async function test(name,fn){try{if(await fn()!==true)throw Error("assertion false");results.push({name,passed:true});}catch(e){results.push({name,passed:false,error:e.message});}}
 const rejects=async fn=>{try{await fn();return false;}catch{return true;}};
 const start=async(store=createMemoryStore())=>{const a=createFoundation(store,clock);await a.boot(seed);return a;};
 await test("Real M01 seed validated and staged",async()=>{const a=await start(),s=a.snapshot();return s.publicPackage.records.sourceRows.length===1097&&s.publicPackage.records.sourceLocations.length===1223&&s.publicPackage.records.comparisons.length===1223&&!s.publicPackage.manifest.routingApproved;});
 await test("Initial state contains one private setting and no fabricated records",async()=>{const a=await start();return a.snapshot().privateWorkspace.records.settings.length===1&&a.snapshot().privateWorkspace.records.visits.length===0;});
 await test("Seed reload is idempotent and preserves settings",async()=>{const store=createMemoryStore(),a=await start(store);await a.setPreference("language","en");const b=await start(store);return b.snapshot().revision===2&&b.snapshot().privateWorkspace.records.settings[0].language==="en";});
 await test("Public snapshot unchanged by private preference",async()=>{const a=await start(),before=a.exportPublic();await a.setPreference("theme","dark");return a.exportPublic()===before;});
 await test("Invalid setting rejected without write",async()=>{const a=await start(),r=a.snapshot().revision;return await rejects(()=>a.setPreference("theme","bad"))&&a.snapshot().revision===r;});
 await test("Stale concurrent writer rejected",async()=>{const store=createMemoryStore(),a=await start(store),b=await start(store);await a.setPreference("language","en");return await rejects(()=>b.setPreference("theme","dark"))&&(await store.read()).privateWorkspace.records.settings[0].language==="en";});
 await test("Reload permits reviewed retry",async()=>{const store=createMemoryStore(),a=await start(store),b=await start(store);await a.setPreference("language","en");await b.reload();await b.setPreference("theme","dark");return b.snapshot().privateWorkspace.records.settings[0].language==="en"&&b.snapshot().revision===3;});
 await test("Malformed seed is rejected before writes",async()=>{const store=createMemoryStore(),a=createFoundation(store,clock),s=clone(seed);s.records.sourceRows.pop();return await rejects(()=>a.boot(s))&&(await store.read()).revision===0;});
 await test("Corrupt stored snapshot is not overwritten",async()=>{const bad={...emptySnapshot(),revision:1,publicPackage:{bad:true}},store=createMemoryStore(bad),a=createFoundation(store,clock);return await rejects(()=>a.boot(seed))&&JSON.stringify(await store.read())===JSON.stringify(bad);});
 await test("Storage absence explicitly selects memory fallback",async()=>{const r=await chooseStorage(null);return r.store.kind==="memory"&&!!r.warning;});
 await test("Storage patch invalid scope rejected",async()=>rejects(()=>applyPatch(emptySnapshot(),0,{unknown:1})));
 await test("Public update requires approval",async()=>{const a=await start();return await rejects(()=>a.updatePublic(a.exportPublic(),false))&&a.snapshot().revision===1;});
 await test("Reviewed unchanged public update retains private state and backup",async()=>{const a=await start();await a.setPreference("language","en");const priv=a.exportPrivate(),next=clone(seed);next.datasetVersion="0.5.1-test";await a.updatePublic(JSON.stringify(next),true);return a.exportPrivate()===priv&&a.snapshot().publicBackup.datasetVersion===seed.datasetVersion;});
 await test("Public conflicting record change blocked",async()=>{const a=await start(),next=clone(seed);next.records.companies[0].nameEn+=" test";return a.previewPublic(JSON.stringify(next)).changed===1&&await rejects(()=>a.updatePublic(JSON.stringify(next),true))&&a.snapshot().revision===1;});
 await test("Public rollback retains private records",async()=>{const a=await start(),next=clone(seed);next.datasetVersion="0.5.1-test";await a.setPreference("theme","dark");await a.updatePublic(JSON.stringify(next),true);const priv=a.exportPrivate();await a.rollbackPublic(true);return a.exportPrivate()===priv&&a.snapshot().publicPackage.datasetVersion===seed.datasetVersion;});
 await test("Private export roundtrip and confirmation",async()=>{const a=await start(),backup=a.exportPrivate();await a.setPreference("language","en");if(!await rejects(()=>a.restorePrivate(backup,false)))return false;await a.restorePrivate(backup,true);return a.exportPrivate()===backup;});
 await test("Malformed private backup rejected",async()=>{const a=await start(),before=a.exportPrivate();return await rejects(()=>a.restorePrivate("{",true))&&a.exportPrivate()===before;});
 await test("Private import cannot accept public data",async()=>{const a=await start();return rejects(()=>a.restorePrivate(a.exportPublic(),true));});
 await test("Public export excludes private settings",async()=>{const a=await start();return !Object.hasOwn(JSON.parse(a.exportPublic()).records,"settings");});
 await test("Directory projection preserves all original names, countries and pages",async()=>{const a=await start(),rows=directoryProjection(a.snapshot().publicPackage),orig=input["directory-source-rows.json"].rows;return rows.length===1097&&rows.every((r,i)=>r.id===orig[i].id&&r.name===orig[i].companyNameAsPrinted&&r.country===orig[i].countryRegionAsPrinted&&r.page===orig[i].sourcePage);});
 await test("Directory search and filter",async()=>{const r=directoryProjection(seed);return searchDirectory(r,r[0].id).length===1&&searchDirectory(r,"","CHINA").every(x=>x.country==="CHINA");});
 await test("Returned snapshot mutation cannot alter persistent state",async()=>{const a=await start(),s=a.snapshot();s.publicPackage.records.sourceRows.pop();return a.snapshot().publicPackage.records.sourceRows.length===1097;});
 await test("Failed write does not report success or change controller state",async()=>{const base=createMemoryStore();let fail=false;const store={kind:"test",read:()=>base.read(),commit:(e,p)=>fail?Promise.reject(Error("synthetic quota")):base.commit(e,p),close(){}};const a=await start(store);fail=true;return await rejects(()=>a.setPreference("language","en"))&&a.snapshot().revision===1&&(await base.read()).revision===1;});
 return results;
}
export {foundationTests};
