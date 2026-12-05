// Local engineering verification only. No network, publication or repository build output.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,realpathSync} from 'node:fs';
import {resolve,dirname,basename,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {renderM05,M05_MODULES} from '../src/core/build-m05.mjs';
import {createMemoryStore} from '../src/services/storage.mjs';
import {createFoundation} from '../src/core/foundation.mjs';
import {searchPersonalHistory} from '../src/modules/administrative.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const match=read('review/v1-rc10/index.html').match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/);
assert.ok(match,'Existing source-free review seed is required');
const seed=JSON.parse(match[1]);
const allowed=new Set(['exhibitions','classifications','references']);
for(const [key,records] of Object.entries(seed.records))if(!allowed.has(key))assert.deepEqual(records,[],key+' must be empty');
assert.equal(seed.records.exhibitions.length,1);
assert.equal(seed.records.references.length,1);
assert.equal(seed.records.classifications.length,11);
const modules=M05_MODULES.map(read),css=read('src/styles/workspaces.css');
const builds=renderM05(seed,modules,css,'m09-phase11-local');
assert.deepEqual(builds,renderM05(seed,modules,css,'m09-phase11-local'));
assert.ok(builds['portable.html'].includes('note content changed; reopen the draft before saving'));
assert.ok(builds['portable.html'].includes('expectedNoteFields:noteBaseline(n)'));
new Function(builds['web/app.js']);

const clock=()=>'2026-12-05T05:30:00Z';
const app=createFoundation(createMemoryStore(),clock);
await app.boot(seed);
const notes=()=>app.snapshot().privateWorkspace.records.visitRecords;
const base={type:'saveNote',id:'ADM-P11-NOTE',title:'Registration receipt',captureMode:'structured',summary:'Original receipt note',observation:'',status:'draft'};
const fields=n=>Object.fromEntries(['title','captureMode','summary','observation','purpose','administrativeOutcome','followUp','administrativeAppointmentId'].map(k=>[k,String(n[k]??'')]));
await app.administrative(base);
assert.equal(notes()[0].summary,base.summary);
const expected=fields(notes()[0]);
await app.administrative({...base,edit:true,expectedNoteFields:expected,summary:'Corrected receipt'});
assert.equal(notes()[0].summary,'Corrected receipt');
const before=app.snapshot();
await assert.rejects(app.administrative({...base,edit:true,expectedNoteFields:expected,status:'complete'}),/note content changed/);
assert.deepEqual(app.snapshot(),before);
await app.saveNoteRecovery({...base,title:'Unfinished receipt',summary:'Recovery text'},true);
await app.reload();
assert.equal(app.noteRecoveryInfo().summary,'Recovery text');
assert.equal(notes()[0].summary,'Corrected receipt');
assert.equal(searchPersonalHistory(app.snapshot().privateWorkspace.records,seed.records,{query:'Corrected receipt'}).length,1);
const other=createFoundation(createMemoryStore(),clock);
await other.boot(seed);
await other.restorePrivate(app.exportPrivate(),true);
assert.equal(other.snapshot().privateWorkspace.records.visitRecords[0].summary,'Corrected receipt');
assert.deepEqual(app.snapshot().publicPackage,seed);

if(process.argv.length>3)throw Error('Usage: node tests/run-m09-phase11-local.mjs [outside-repo/new.html]');
if(process.argv[2]){
 const repo=realpathSync(fileURLToPath(new URL('../',import.meta.url)));
 const requested=resolve(process.argv[2]),out=resolve(realpathSync(dirname(requested)),basename(requested));
 if(out===repo||out.startsWith(repo+sep)||!out.endsWith('.html'))throw Error('Choose a new HTML file outside the repository');
 writeFileSync(out,builds['portable.html'],{flag:'wx',mode:0o600});
 console.log('Private local engineering HTML created. No publication authorised.');
}
console.log('PASS: source-free deterministic builds and synthetic documentation integration');
