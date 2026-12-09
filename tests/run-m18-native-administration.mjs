// Native main application administrative UI smoke, isolated profile and synthetic personal data only.
import {spawn, spawnSync} from 'node:child_process';
import {readFile, mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {setTimeout as sleep} from 'node:timers/promises';
const html=await readFile(new URL('../index.html',import.meta.url));
const worker=await readFile(new URL('../sw.js',import.meta.url));
const executable=process.env.CHROME_BIN||['google-chrome','chromium','chromium-browser'].find(p=>spawnSync('which',[p]).status===0);
assert(executable,'Chromium executable unavailable');
const profile=await mkdtemp(join(tmpdir(),'tvp-native-'));
const server=http.createServer((req,res)=>{
 if(req.url==='/China/'||req.url==='/China/index.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html);}
 else if(req.url==='/China/sw.js'){res.writeHead(200,{'Content-Type':'text/javascript'});res.end(worker);}
 else{res.writeHead(404);res.end();}
});
let chrome,ws,stderr='';
const checks=[];
const check=(ok,name)=>{assert(ok,name);checks.push(name);};
async function until(fn,label){const limit=Date.now()+15000;let last;while(Date.now()<limit){try{const v=await fn();if(v)return v;}catch(e){last=e;}await sleep(100);}throw Error('Timeout: '+label+' '+(last||''));}
try{
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 const target='http://127.0.0.1:'+server.address().port+'/China/';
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
 const ready=()=>ev("location.href==="+JSON.stringify(target)+" && document.readyState==='complete' && !!document.querySelector('[data-action=\\\"nav:knowledge\\\"]')");
 await send('Page.enable');ws.addEventListener('message',event=>{const m=JSON.parse(event.data);if(m.method==='Page.javascriptDialogOpening')void send('Page.handleJavaScriptDialog',{accept:true});});await send('Page.navigate',{url:target});await until(ready,'main loaded');
 const action=async name=>ev("(()=>{const b=[...document.querySelectorAll('[data-action]')].find(x=>x.dataset.action==="+JSON.stringify(name)+");if(!b)throw Error('missing action '+ "+JSON.stringify(name)+");b.click();return true;})()");
 const set=async (id,value)=>ev("(()=>{const el=document.getElementById("+JSON.stringify(id)+");if(!el)throw Error('missing control');el.value="+JSON.stringify(value)+";el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));return true;})()");
 const idle=()=>ev("!document.getElementById('app-shell').inert");
 const openFollow=async()=>{await until(ready,'application navigation');if(await ev("!document.getElementById('splash').hidden"))await action('skip');await until(idle,'splash dismissed');await action('nav:knowledge');await action('kn-tab:follow');await until(()=>ev("!!document.getElementById('kn-followUp-action')"),'follow-up form');};
 const textPresent=t=>ev("document.getElementById('main').textContent.includes("+JSON.stringify(t)+")");
 await openFollow();
 check(await ev("!!document.getElementById('kn-follow-status')"),'native follow-up filter controls available');
 await set('kn-followUp-action','Fictional native task');await set('kn-followUp-owner','Fictional owner');await set('kn-followUp-dueDate','2026-12-10');await action('kn-save:followUp');
 await until(async()=>await idle()&&await textPresent('Fictional native task'),'task saved');
 const editAction=await ev("[...document.querySelectorAll('[data-action]')].find(b=>b.dataset.action.startsWith('kn-follow-edit:'))?.dataset.action");
 check(!!editAction,'created task offers edit control');
 await action(editAction);check(await ev("document.getElementById('kn-followUp-action').value==='Fictional native task'"),'editor preloads saved task');
 await set('kn-followUp-action','Corrected native task');await action('kn-follow-cancel');await until(()=>ev("document.getElementById('kn-followUp-action').value===''"),'edit cancelled');
 check(await textPresent('Fictional native task'),'cancel preserves saved task');
 await action(editAction);await set('kn-followUp-action','Corrected native task');await set('kn-followUp-dueDate','2026-12-11');await action('kn-save:followUp');await until(async()=>await idle()&&await textPresent('Corrected native task'),'edit saved');
 check(!(await textPresent('Fictional native task')),'saved correction replaces displayed wording');
 await set('kn-follow-from','2026-12-10');await set('kn-follow-to','2026-12-10');await action('kn-follow-filter');check(!(await textPresent('Corrected native task')),'due-date filter excludes edited task');
 await action('kn-follow-reset');check(await textPresent('Corrected native task'),'reset restores edited task');
 await send('Page.reload',{ignoreCache:true});await openFollow();check(await textPresent('Corrected native task'),'edited task survives native reload');
 await set('kn-gap-subject','Fictional native gap');await set('kn-gap-owner','Fictional coordinator');await action('kn-save:gap');await until(async()=>await idle()&&await textPresent('Fictional native gap'),'gap saved');
 const gapAction=await ev("[...document.querySelectorAll('[data-action]')].find(b=>b.dataset.action.startsWith('kn-gap-edit:'))?.dataset.action");
 check(!!gapAction,'created gap offers edit control');const gapId=gapAction.split(':')[1];
 await action(gapAction);check(await ev("document.getElementById('kn-gap-subject').value==='Fictional native gap'"),'gap editor preloads record');
 await set('kn-gap-subject','Corrected native gap');await action('kn-save:gap');await until(async()=>await idle()&&await textPresent('Corrected native gap'),'gap correction saved');
 check(!(await textPresent('Fictional native gap')),'gap correction replaces displayed subject');
 await action('kn-gap:'+gapId+':closed');check(await ev("!!document.getElementById('kn-closure-reason')"),'closure opens targeted rationale form');
 await set('kn-closure-reason','Fictional cancelled rationale');await action('kn-gap-close-cancel');await until(()=>ev("!document.getElementById('kn-closure-reason')"),'closure cancelled');
 check(!(await textPresent('Fictional cancelled rationale')),'cancelled closure does not save rationale');
 await action('kn-gap:'+gapId+':closed');await set('kn-closure-reason','Fictional native rationale');await action('kn-gap-confirm');await until(async()=>await idle()&&await textPresent('Fictional native rationale'),'closure saved');
 check(await ev("![...document.querySelectorAll('[data-action]')].some(b=>b.dataset.action==="+JSON.stringify(gapAction)+")"),'closed gap edit control removed');
 await action('kn-gap:'+gapId+':open');await until(async()=>await idle()&&await ev("[...document.querySelectorAll('[data-action]')].some(b=>b.dataset.action==="+JSON.stringify(gapAction)+")"),'gap reopened');
 check(await textPresent('Fictional native rationale'),'reopening preserves closure rationale');
 await send('Page.reload',{ignoreCache:true});await openFollow();check(await textPresent('Fictional native rationale')&&await textPresent('Corrected native gap'),'gap correction and rationale survive native reload');
 await action('kn-tab:capture');await set('note-title','Fictional reference note');await set('note-summary','Fictional administrative summary');await action('note-save:draft');await until(async()=>await idle()&&await textPresent('Fictional reference note'),'reference note saved');
 await action('kn-tab:references');await set('kn-reference-title','Fictional native reference');await set('kn-reference-description','Original fictional context');await action('kn-save:reference');await until(async()=>await idle()&&await textPresent('Fictional native reference'),'reference saved');
 const refAction=await ev("[...document.querySelectorAll('[data-action]')].find(b=>b.dataset.action.startsWith('kn-reference-edit:'))?.dataset.action");
 check(!!refAction,'saved reference offers metadata edit');
 await action(refAction);check(await ev("document.getElementById('kn-referenceEdit-title').value==='Fictional native reference'"),'reference editor preloads metadata');
 await set('kn-referenceEdit-title','Cancelled native correction');await action('kn-reference-cancel');await until(()=>ev("!document.getElementById('kn-referenceEdit-title')"),'reference edit cancelled');check(await textPresent('Fictional native reference'),'cancel preserves reference');
 await action(refAction);await set('kn-referenceEdit-title','Corrected native reference');await set('kn-referenceEdit-description','Corrected native context');await action('kn-save:referenceEdit');await until(async()=>await idle()&&await textPresent('Corrected native reference'),'reference correction saved');check(await textPresent('Corrected native context'),'reference context updated');
 await send('Page.reload',{ignoreCache:true});await openFollow();await action('kn-tab:references');check(await textPresent('Corrected native reference'),'reference correction survives browser reload');
 await action('kn-tab:capture');const noteAction=await ev("[...document.querySelectorAll('[data-action]')].find(b=>b.dataset.action.startsWith('note-edit:'))?.dataset.action");await action(noteAction);await action('note-save:complete');await until(async()=>await idle()&&await ev("[...document.querySelectorAll('[data-action]')].some(b=>b.dataset.action.startsWith('note-reopen:'))"),'linked note completed');
 await action('kn-tab:references');check(await textPresent('Corrected native reference')&&await ev("![...document.querySelectorAll('[data-action]')].some(b=>b.dataset.action==="+JSON.stringify(refAction)+")"),'completed note locks metadata editor');
 const version=await send('Browser.getVersion');
 console.log(JSON.stringify({kind:'native-browser-administrative-smoke',engine:version.product,checks,total:checks.length},null,2));
}catch(e){console.error(stderr);throw e;}
finally{
 ws?.close();
 if(chrome&&chrome.exitCode===null){chrome.kill('SIGTERM');await Promise.race([new Promise(r=>chrome.once('exit',r)),sleep(2000)]);if(chrome.exitCode===null)chrome.kill('SIGKILL');}
 if(server.listening){server.closeAllConnections();await new Promise(r=>server.close(r));}
 await rm(profile,{recursive:true,force:true,maxRetries:3});
}
