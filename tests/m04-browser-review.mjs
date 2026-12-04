// Optional manual local engineering verification; requires Playwright and Chromium already installed.
// No external hosting, no deployment. Run after building dist-m04.
import {chromium} from 'playwright';
import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {resolve,extname,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
const root=resolve(process.argv[2]||'dist-m04'),web=resolve(root,'web');
const storage=readFileSync(new URL('../src/services/storage.mjs',import.meta.url),'utf8').replace(/^export \{[^}]+\};\s*$/m,'');
const fixture='<!doctype html><meta charset="utf-8"><title>IDB fixture</title><script>'+storage+'\nwindow.testStorage={openIndexedStore,chooseStorage};</script>';
const contentTypes={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=createServer((req,res)=>{try{const p=new URL(req.url,'http://localhost').pathname;if(p==='/native-test.html'){res.setHeader('Content-Type','text/html; charset=utf-8');res.end(fixture);return;}const file=resolve(web,'.'+(p==='/'?'/index.html':p));if(!file.startsWith(web+sep))throw Error('path');const body=readFileSync(file);res.setHeader('Content-Type',contentTypes[extname(file)]||'application/octet-stream');res.end(body);}catch{res.statusCode=404;res.end('Not found');}});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const origin='http://127.0.0.1:'+server.address().port;
let browser;
const results=[];
async function test(name,fn){try{if(!await fn())throw Error('assertion false');results.push({name,passed:true});}catch(e){results.push({name,passed:false,error:e.message});}}
try{
 browser=await chromium.launch({headless:true});
 await test('Native adapter transactions, stale writer and abort rollback',async()=>{
  const ctx=await browser.newContext();try{const page=await ctx.newPage();await page.goto(origin+'/native-test.html');await ctx.setOffline(true);return await page.evaluate(async()=>{
   const {openIndexedStore}=window.testStorage,n='m04-native-'+Date.now();let a,b;
   const rejects=async f=>{try{await f();return false;}catch{return true;}};
   try{a=await openIndexedStore(indexedDB,n);await a.commit(0,{publicPackage:{id:'generic-public'},privateWorkspace:{id:'generic-private'}});b=await openIndexedStore(indexedDB,n);
   await a.commit(1,{publicPackage:{id:'generic-public-2'},publicBackup:{id:'generic-public'}});
   const s=await b.read();if(s.revision!==2||s.privateWorkspace.id!=='generic-private'||s.publicBackup.id!=='generic-public')return false;
   if(!await rejects(()=>b.commit(1,{privateWorkspace:{id:'stale'}})))return false;
   const before=JSON.stringify(await a.read());if(!await rejects(()=>a.commit(2,{publicPackage:{id:'no-write'},privateWorkspace:{bad:()=>1}})))return false;
   if(JSON.stringify(await a.read())!==before)return false;
   a.close();b.close();a=await openIndexedStore(indexedDB,n);return JSON.stringify(await a.read())===before;
   }finally{a?.close();b?.close();await new Promise((ok,bad)=>{const r=indexedDB.deleteDatabase(n);r.onsuccess=ok;r.onerror=()=>bad(r.error);});}
  });}finally{await ctx.close();}
 });
 await test('Portable full offline boot from local file',async()=>{const ctx=await browser.newContext({offline:true});try{const page=await ctx.newPage();await page.goto(pathToFileURL(resolve(root,'portable.html')).href);await page.locator('#boot').waitFor({state:'hidden',timeout:20000});return (await page.locator('#data-count').innerText()).replace(/\D/g,'')==='1097';}finally{await ctx.close();}});
 await test('Web first install, controlled offline reload and preference persistence',async()=>{const ctx=await browser.newContext();try{const page=await ctx.newPage();await page.goto(origin+'/index.html');await page.locator('#boot').waitFor({state:'hidden',timeout:20000});await page.waitForFunction(()=>navigator.serviceWorker.controller!==null,{timeout:20000});await page.locator('#language').selectOption('en');await page.waitForFunction(()=>document.documentElement.lang==='en');await ctx.setOffline(true);await page.reload();await page.locator('#boot').waitFor({state:'hidden',timeout:20000});return await page.locator('html').getAttribute('lang')==='en'&&(await page.locator('#data-count').innerText()).replace(/\D/g,'')==='1097';}finally{await ctx.close();}});
}finally{await browser?.close();await new Promise(ok=>server.close(ok));}
console.log(JSON.stringify(results,null,2));if(results.some(t=>!t.passed))process.exitCode=1;
