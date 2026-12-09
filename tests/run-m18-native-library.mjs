// Native Chromium smoke against exact public library HTML, isolated profile and loopback only.
import {spawn, spawnSync} from 'node:child_process';
import {readFile, mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {setTimeout as sleep} from 'node:timers/promises';
const html=await readFile(new URL('../library/index.html',import.meta.url));
const data=JSON.parse(await readFile(new URL('../library/public-references.json',import.meta.url),'utf8'));
const executable=process.env.CHROME_BIN||['google-chrome','chromium','chromium-browser'].find(p=>spawnSync('which',[p]).status===0);
assert(executable,'Chromium executable unavailable');
const profile=await mkdtemp(join(tmpdir(),'tvp-native-'));
const server=http.createServer((req,res)=>{
 if(req.url==='/China/library/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html);}
 else{res.writeHead(404);res.end();}
});
let chrome,ws,stderr='';
const checks=[];
const check=(ok,name)=>{assert(ok,name);checks.push(name);};
async function until(fn,label){const limit=Date.now()+15000;let last;while(Date.now()<limit){try{const v=await fn();if(v)return v;}catch(e){last=e;}await sleep(100);}throw Error('Timeout: '+label+' '+(last||''));}
try{
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 const target='http://127.0.0.1:'+server.address().port+'/China/library/';
 chrome=spawn(executable,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--disable-sync','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
 chrome.stderr.on('data',b=>{stderr=(stderr+b).slice(-4000);});
 const port=await until(async()=>Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]),'DevTools port');
 const base='http://127.0.0.1:'+port;
 const tab=await until(async()=>{const tabs=await (await fetch(base+'/json/list')).json();return tabs.find(t=>t.type==='page'&&t.webSocketDebuggerUrl);},'browser target');
 ws=new WebSocket(tab.webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true});});
 let id=0;const pending=new Map();
 ws.addEventListener('message',event=>{const m=JSON.parse(event.data);const p=pending.get(m.id);if(p){pending.delete(m.id);clearTimeout(p.timer);if(m.error)p.reject(Error(JSON.stringify(m.error)));else p.resolve(m.result);}});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;const timer=setTimeout(()=>{pending.delete(n);reject(Error('CDP timeout: '+method));},10000);pending.set(n,{resolve,reject,timer});ws.send(JSON.stringify({id:n,method,params}));});
 const ev=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;};
 const ready=()=>ev("location.href==="+JSON.stringify(target)+" && document.readyState==='complete' && !document.getElementById('loaded')?.hidden && !!document.querySelector('#list article')");
 await send('Page.enable');await send('Page.navigate',{url:target});await until(ready,'library loaded');
 check(await ev("document.getElementById('summary').textContent.startsWith("+JSON.stringify(String(data.rows.length)+' ')+")"),'public count renders in actual browser');
 const first=data.rows[0].id;
 const search=async value=>ev("(()=>{const q=document.getElementById('query');q.value="+JSON.stringify(value)+";q.dispatchEvent(new Event('input'));return document.querySelectorAll('#list article').length;})()");
 check(await search(first)===1,'record search uses real DOM');
 check(await search('__TVP_NO_MATCH_82__')===0,'no-match search');
 check(await search(first)===1,'search reset');
 check(await ev("(()=>{const s=document.querySelector('#list article select');s.value='Reviewed';s.dispatchEvent(new Event('change'));return JSON.parse(localStorage.getItem('tvp-public-reference-review-v1'))["+JSON.stringify(first)+"]==='Reviewed';})()"),'review persists to actual localStorage');
 await send('Page.reload',{ignoreCache:true});await until(ready,'library reload');
 check(await search(first)===1,'search after reload');
 check(await ev("document.querySelector('#list article select').value==='Reviewed'"),'review survives actual page reload');
 const fixture={format:'TVP-personal-products-1',directorySource:'Fictional test fixture',rows:[{id:'TEST-01',name:'Fictional visitor record',country:'Test',booths:['TEST'],products:[]}]};
 const upload=async value=>ev("(async()=>{const dt=new DataTransfer();dt.items.add(new File(["+JSON.stringify(JSON.stringify(value))+"],'synthetic.json',{type:'application/json'}));const i=document.getElementById('file');i.files=dt.files;i.dispatchEvent(new Event('change'));return true;})()");
 await upload(fixture);await until(()=>ev("document.getElementById('dataset-title').textContent==='Personal dataset (local)'"),'synthetic import');
 check(await ev("document.querySelectorAll('#list article').length===1 && document.getElementById('list').textContent.includes('Fictional visitor record')"),'native synthetic file import');
 await upload({...fixture,rows:[fixture.rows[0],fixture.rows[0]]});await until(()=>ev("document.getElementById('message').textContent.includes('Import rejected')"),'duplicate rejected');
 check(await ev("document.getElementById('list').textContent.includes('Fictional visitor record') && document.querySelectorAll('#list article').length===1"),'invalid import preserves prior valid view');
 await ev("document.getElementById('public-view').click()");
 check(await ev("document.getElementById('summary').textContent.startsWith("+JSON.stringify(String(data.rows.length)+' ')+")"),'return to public reference set');
 const version=await send('Browser.getVersion');
 console.log(JSON.stringify({kind:'native-browser-library-smoke',engine:version.product,checks,total:checks.length},null,2));
}catch(e){console.error(stderr);throw e;}
finally{
 ws?.close();
 if(chrome&&chrome.exitCode===null){chrome.kill('SIGTERM');await Promise.race([new Promise(r=>chrome.once('exit',r)),sleep(2000)]);if(chrome.exitCode===null)chrome.kill('SIGKILL');}
 if(server.listening){server.closeAllConnections();await new Promise(r=>server.close(r));}
 await rm(profile,{recursive:true,force:true,maxRetries:3});
}
