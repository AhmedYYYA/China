// Local-only engineering verification. No network, deployment, or source dataset export.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,realpathSync} from 'node:fs';
import {resolve,dirname,basename,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {validatePackage} from '../schemas/m02-contract.mjs';
import {createFoundation} from '../src/core/foundation.mjs';
import {createMemoryStore} from '../src/services/storage.mjs';
import {M05_MODULES,renderM05} from '../src/core/build-m05.mjs';
import {runM06} from './run-m06.mjs';
import {runM07} from './run-m07.mjs';
import {makeSyntheticFixture} from './fixtures/phase14-admin.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const match=read('review/v1-rc10/index.html').match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/);
assert.ok(match);
const seed=JSON.parse(match[1]),synthetic=makeSyntheticFixture(seed);
for(const [key,records] of Object.entries(seed.records))if(!['exhibitions','classifications','references'].includes(key))assert.deepEqual(records,[],key+' must be empty');
assert.equal(seed.records.exhibitions.length,1);assert.equal(seed.records.references.length,1);assert.equal(seed.records.classifications.length,11);
assert.ok(validatePackage(synthetic).ok);
const m06=await runM06(seed),m07=await runM07(synthetic);
for(const c of [...m06,...m07])assert.ok(c.passed,c.name+': '+(c.error??''));
const app=createFoundation(createMemoryStore(),()=>'2026-12-05T05:30:00Z');await app.boot(seed);
const day=seed.records.exhibitions[0].startDate,r=()=>app.snapshot().privateWorkspace.records;
async function reject(c,pattern){const before=app.snapshot();await assert.rejects(app.administrative(c),pattern);assert.deepEqual(app.snapshot(),before);}
await app.administrative({type:'saveAppointment',id:'ADM-P14-AP',title:'Collect paperwork',date:day,startTime:'09:00',durationMin:20});
const ap=r().appointments[0];await app.administrative({type:'appointmentStatus',id:ap.id,status:'completed',expectedRevision:ap.revision});
assert.equal(r().appointments[0].status,'completed');assert.equal(r().appointments[0].revision,ap.revision+1);
await reject({type:'appointmentStatus',id:ap.id,status:'pending',expectedRevision:ap.revision},/appointment revision changed/);
await app.administrative({type:'addTask',id:'ADM-P14-TASK',title:'File receipt',date:day});
const task=()=>r().dayPlans[0];const cmd={type:'toggleTask',planId:task().id,id:'ADM-P14-TASK'};
await app.administrative({...cmd,expectedRevision:task().revision,completed:true});assert.equal(task().administrativeChecklist[0].completed,true);
await reject({...cmd,expectedRevision:task().revision-1,completed:true},/checklist revision changed/);
await reject({...cmd,expectedRevision:task().revision,completed:true},/unchanged checklist status/);
await reject({...cmd,expectedRevision:task().revision,completed:'false'},/invalid or unchanged/);
await app.administrative({...cmd,expectedRevision:task().revision,completed:false});assert.equal(task().administrativeChecklist[0].completed,false);
await app.administrative(cmd);assert.equal(task().administrativeChecklist[0].completed,true);assert.deepEqual(app.snapshot().publicPackage,seed);
const modules=M05_MODULES.map(read),css=read('src/styles/workspaces.css'),builds=renderM05(seed,modules,css,'m09-phase14-local');
assert.deepEqual(builds,renderM05(seed,modules,css,'m09-phase14-local'));
new Function(builds['web/app.js']);
for(const term of ['recovery appointment unavailable','note content changed; reopen the draft before saving','invalid appointment link filter','checklist revision changed','appointment revision changed; review current status','expectedRevision:p.revision,completed:!t.completed','status:z,expectedRevision:a.revision'])assert.ok(builds['portable.html'].includes(term),term);
assert.ok(!builds['portable.html'].includes('Fictional Paper Supplies'));
assert.equal(seed.records.sourceRows.length,0);
if(process.argv.length>3)throw Error('Usage: node tests/run-m09-phase14-local.mjs [outside-repo/new.html]');
if(process.argv[2]){
 const repo=realpathSync(fileURLToPath(new URL('../',import.meta.url))),requested=resolve(process.argv[2]),out=resolve(realpathSync(dirname(requested)),basename(requested));
 if(out===repo||out.startsWith(repo+sep)||!out.endsWith('.html'))throw Error('Choose a new HTML file outside the repository.');
 writeFileSync(out,builds['portable.html'],{flag:'wx',mode:0o600});
}
console.log('PASS: M06 '+m06.length+', M07 '+m07.length+' (fictional fixture), status guards and local build.');
