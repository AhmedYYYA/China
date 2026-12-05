import assert from 'node:assert/strict';
import {localRetentionStatus as status,localBackupFile as backup,readLocalJsonFile as read} from '../src/services/storage.mjs';
let requests=0;const env={navigator:{storage:{persisted:async()=>false,persist:async()=>{requests++;return true;}}}};
assert.equal(await status(env,'indexeddb'),'best-effort');assert.equal(requests,0);
assert.equal(await status(env,'indexeddb',true),'persistent');assert.equal(requests,1);
assert.equal(await status(env,'memory',true),'memory');assert.equal(requests,1);
assert.equal(await status({},'indexeddb'),'unsupported');
assert.equal(await status({navigator:{storage:{persist:async()=>false}}},'indexeddb',true),'best-effort');
assert.equal(await status({navigator:{storage:{persisted:async()=>{throw Error('blocked')}}}},'indexeddb'),'unknown');
class FakeFile{constructor(parts,name,opts){this.parts=parts;this.name=name;this.type=opts.type}}
const share={File:FakeFile,navigator:{canShare:()=>true,share(){throw Error('must not call from payload preparation')}}};
assert.equal(backup(share,'{}','backup.json').files[0].parts[0],'{}');assert.equal(backup({},'{}','backup.json'),null);
assert.equal(await read({size:2,text:async()=>'{}'},{}),'{}');
class Reader{readAsText(){this.result='{}';this.onload()}}
assert.equal(await read({size:2},{FileReader:Reader}),'{}');
await assert.rejects(read({size:134217729},{}),/size limit/);
console.log('PASS: retention and local backup compatibility');
