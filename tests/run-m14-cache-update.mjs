// Simulated two-build cache resilience; no browser, deployment or private records.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderApplePwa} from '../src/core/build-apple.mjs';
import {M05_MODULES} from '../src/core/build-m05.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const seed=JSON.parse(read('review/v1-rc10/index.html').match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/)[1]);
for(const [k,v] of Object.entries(seed.records))if(!['exhibitions','classifications','references'].includes(k))assert.deepEqual(v,[]);
const modules=M05_MODULES.map(read),css=read('src/styles/workspaces.css');
const scope='https://localhost:8443/China/';
const builds=['m11-'+'a'.repeat(64),'m11-'+'b'.repeat(64)];
const cacheMap=new Map();let serving='A',rejectInstall=false,claims=0;
const caches={open:async name=>{if(!cacheMap.has(name))cacheMap.set(name,new Map());const m=cacheMap.get(name);return {addAll:async reqs=>{for(const r of reqs){m.set(r.url,{body:serving+':'+r.url});if(rejectInstall)throw Error('simulated failed fetch');}},match:async url=>m.get(url)};},delete:async name=>cacheMap.delete(name)};
class Request {constructor(url){this.url=url;this.method='GET';}}
class Response {constructor(body,init){this.body=body;this.status=init.status;}}
function worker(id){const events={};const self={registration:{scope},clients:{claim:async()=>{claims++;}},addEventListener:(n,f)=>events[n]=f};const js=renderApplePwa(seed,modules,css,id)['web/sw.js'];new Function('self','caches','URL','Request','Response',js)(self,caches,URL,Request,Response);return {id,events};}
async function event(w,n,extra={}){let task;w.events[n]({...extra,waitUntil:p=>{task=p;},respondWith:p=>{task=p;}});return await task;}
const key=w=>'tvp-m11:'+scope+':'+w.id;
const get=async(w,path)=>event(w,'fetch',{request:new Request(scope+path)});
const status=async w=>{let result;await event(w,'message',{data:{type:'TVP_CACHE_CHECK'},ports:[{postMessage:v=>result=v}]});return result;};
const results=[];function check(value,name){assert.ok(value,name);results.push(name);}
const a=worker(builds[0]),b=worker(builds[1]);await event(a,'install');await event(a,'activate');check((await status(a)).complete===true,'old build complete');
check(cacheMap.get(key(a)).size===9,'old nine assets');
check((await get(a,'app.js')).body.startsWith('A:'),'old build response');
serving='B';rejectInstall=true;let failed=false;try{await event(b,'install');}catch{failed=true;}check(failed,'failed candidate rejected');
check(!cacheMap.has(key(b)),'failed candidate cache removed');
check((await status(a)).complete===true,'old cache intact after failure');
rejectInstall=false;await event(b,'install');check((await status(b)).complete===true,'new build complete');
check(claims===1,'install does not activate or claim');
check((await get(a,'app.js')).body.startsWith('A:'),'old worker retains own build');
await event(b,'activate');check(claims===2,'new worker claims at activation');
check((await get(b,'app.js')).body.startsWith('B:'),'new worker serves own build');
check(cacheMap.has(key(a)),'activation does not delete old cache');
cacheMap.get(key(b)).delete(scope+'app.js');
check((await status(b)).complete===false,'missing new asset reported');
check((await get(b,'app.js')).status===503,'missing new asset fails without old fallback');
check((await get(a,'app.js')).body.startsWith('A:'),'old asset not modified');
check(await event(b,'fetch',{request:new Request('https://example.invalid/app.js')})===undefined,'external request not intercepted');
check(await get(b,'unknown.js')===undefined,'unknown asset not intercepted');
console.log(JSON.stringify({checks:results,passed:results.length,mode:'SIMULATED_CACHE',nativeAcceptance:'NOT_EXECUTED',published:false},null,2));
