// Local-only candidate generation and consolidated regression. No deployment.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,realpathSync} from 'node:fs';
import {resolve,dirname,basename,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {createFoundation,exportUnsavedNoteText} from '../src/core/foundation.mjs';
import {createMemoryStore} from '../src/services/storage.mjs';
import {filterAdministrativeFollowUps,personalNoteRevisions,searchPersonalHistory,personalAdministrativeMetrics} from '../src/modules/administrative.mjs';
import {M05_MODULES,renderM05} from '../src/core/build-m05.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const seed=JSON.parse(read('review/v1-rc10/index.html').match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/)[1]);
for(const [k,v] of Object.entries(seed.records))if(!['exhibitions','classifications','references'].includes(k))assert.deepEqual(v,[]);
const scripts=['run-m09-phase14-local.mjs','run-m10-admin-filters.mjs','run-m10-admin-corrections.mjs','run-m10-private-review.mjs','run-m10-personal-revisions.mjs','run-m10-personal-metrics.mjs','run-m10-recovery-safety.mjs'];
for(const script of scripts){const p=spawnSync(process.execPath,[fileURLToPath(new URL(script,import.meta.url))],{stdio:'inherit'});if(p.error||p.status!==0)throw Error('Failed suite: '+script);}
async function integratedPersonalScenario(api,seed){
 const event=seed.records.exhibitions[0],day=event.startDate,clock=()=>day+"T02:00:00Z",app=api.createFoundation(api.createMemoryStore(),clock);await app.boot(seed);
 const checks=[],r=()=>app.snapshot().privateWorkspace.records;
 async function t(name,fn){try{checks.push({name,passed:await fn()===true})}catch(e){checks.push({name,passed:false,error:e.message})}}
 const n={type:"saveNote",id:"ADM-INTEGRATED-NOTE",title:"Office receipt",summary:"Fictional paperwork",observation:"",captureMode:"quick",status:"draft"};
 await app.administrative(n);
 await app.administrative({...n,edit:true,title:"Corrected receipt"});
 await app.knowledge({type:"gap",id:"KN-INTEGRATED-GAP",subject:"Office filing",priority:"medium",dueDate:day});
 await app.knowledge({type:"followUp",id:"KN-INTEGRATED-FOLLOW",gapId:"KN-INTEGRATED-GAP",action:"File receipt",dueDate:day});
 await app.knowledge({type:"followEdit",id:"KN-INTEGRATED-FOLLOW",gapId:"KN-INTEGRATED-GAP",action:"File corrected receipt",dueDate:day,expectedRevision:1,confirmed:true,correctionReason:"Clarified wording"});
 await t("Corrected personal follow-up retrievable using combined filters",()=>api.filterAdministrativeFollowUps(r(),{query:"corrected",from:day,to:day,state:"active"}).followUps[0]?.revision===2);
 await t("Personal note search and revision trail agree",()=>api.searchPersonalHistory(r(),seed.records,{eventId:event.id,query:"corrected"}).length===1&&api.personalNoteRevisions(r(),event.id,n.id).length===2);
 await app.administrative({...n,edit:true,title:"Corrected receipt",status:"complete"});
 await t("Dashboard reflects saved completed note",()=>api.personalAdministrativeMetrics(r(),seed.records,event.id,day).notes.percent===100);
 const saved=app.exportPrivate();
 const recovery={title:"Unfinished office form",summary:"Unsaved personal text",observation:"",captureMode:"quick"};
 await app.saveNoteRecovery(recovery,true);
 await t("Unfinished text survives controller reload",async()=>{await app.reload();return app.noteRecoveryInfo().summary===recovery.summary&&app.exportPrivate()===saved});
 await t("Restore review identifies unfinished recovery and rejects replacement",async()=>{const before=JSON.stringify(app.snapshot()),review=app.previewPrivateReplacement(saved);try{await app.restorePrivate(saved,true,review.expectedRevision);return false}catch(e){return review.unfinishedRecovery&&/unfinished note recovery/.test(e.message)&&before===JSON.stringify(app.snapshot())}});
 await t("Emergency text export does not modify saved workspace",()=>{const p=JSON.parse(api.exportUnsavedNoteText(recovery));return p.saved===false&&p.importableBackup===false&&app.exportPrivate()===saved});
 await app.discardNoteRecovery(true);
 await app.setPreference("theme","dark");const latest=app.exportPrivate(),review=app.previewPrivateReplacement(saved);
 await t("Private review identifies preference correction",()=>review.collections.settings.changed===1);
 await app.restorePrivate(saved,true,review.expectedRevision);
 await t("Reviewed replacement and undo preserve administrative history",async()=>{await app.undoPrivateReplacement(true);return app.exportPrivate()===latest&&api.personalNoteRevisions(r(),event.id,n.id).length===3});
 await t("Public seed unchanged by entire scenario",()=>JSON.stringify(app.snapshot().publicPackage)===JSON.stringify(seed));
 return checks;
}
const checks=await integratedPersonalScenario({createFoundation,createMemoryStore,filterAdministrativeFollowUps,personalNoteRevisions,searchPersonalHistory,personalAdministrativeMetrics,exportUnsavedNoteText},seed);
for(const c of checks)assert.ok(c.passed,c.name+': '+(c.error??''));
const modules=M05_MODULES.map(read),css=read('src/styles/workspaces.css'),builds=renderM05(seed,modules,css,'m10-consolidated-local');
assert.deepEqual(builds,renderM05(seed,modules,css,'m10-consolidated-local'));
new Function(builds['web/app.js']);
for(const term of ['filterAdministrativeFollowUps','case "gapEdit"','previewPrivateReplacement','personalNoteRevisions','personalAdministrativeMetrics','exportUnsavedNoteText'])assert.ok(builds['portable.html'].includes(term));
assert.ok(!builds['portable.html'].includes('Fictional Paper Supplies'));
if(process.argv.length>3)throw Error('Usage: node tests/run-m10-consolidated.mjs [outside-repo/new.html]');
if(process.argv[2]){const repo=realpathSync(fileURLToPath(new URL('../',import.meta.url))),requested=resolve(process.argv[2]),out=resolve(realpathSync(dirname(requested)),basename(requested));if(out===repo||out.startsWith(repo+sep)||!out.endsWith('.html'))throw Error('Choose a new HTML file outside the repository.');writeFileSync(out,builds['portable.html'],{flag:'wx',mode:0o600});}
console.log(JSON.stringify({integrationChecks:checks,portableSha256:createHash('sha256').update(builds['portable.html']).digest('hex'),published:false},null,2));
