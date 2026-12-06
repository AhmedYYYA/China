// Native storage adapter test only; no event data, maps or remote browsing.
import fs from 'node:fs';
import http from 'node:http';
import { chromium } from 'playwright';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const a=html.indexOf('function createVisitorImageStore('),b=html.indexOf('function mountVisitorPlan(',a);
if(a<0||b<a)throw Error('Missing application adapter');
const code=html.slice(a,b);
let hash=2166136261;for(let i=0;i<code.length;i++)hash=Math.imul(hash^code.charCodeAt(i),16777619)>>>0;
const server=http.createServer((req,res)=>{res.writeHead(200,{'Content-Type':'text/html'});res.end('<!doctype html><title>Storage test fixture</title>');});
let browser;
try{
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 browser=await chromium.launch({headless:true});
 const context=await browser.newContext(),page=await context.newPage();
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.addScriptTag({content:code});
 const checks=await page.evaluate(async()=>{const s=createVisitorImageStore(window),results=[];const c=(ok,n)=>{if(!ok)throw Error(n);results.push(n)};c(await s.read()===undefined,'initial empty database');const file=new File([new Uint8Array([1,2,3])],'synthetic.png',{type:'image/png'});await s.save({file,zoom:1.75});const v=await s.read();c(v.zoom===1.75,'zoom retained');c(v.file instanceof File&&v.file.name==='synthetic.png'&&v.file.type==='image/png','file metadata retained');c(String(new Uint8Array(await v.file.arrayBuffer()))==='1,2,3','file bytes retained');let rejected=false;try{await s.save({invalid:()=>{}})}catch{rejected=true}c(rejected,'uncloneable replacement rejected');c((await s.read()).zoom===1.75,'failed write preserves earlier value');return results;});
 await page.reload();await page.addScriptTag({content:code});
 checks.push(...await page.evaluate(async()=>{const s=createVisitorImageStore(window),results=[];const c=(ok,n)=>{if(!ok)throw Error(n);results.push(n)};c((await s.read()).zoom===1.75,'storage survives reload');await s.save({file:new Blob(['new'],{type:'image/png'}),zoom:2});c((await s.read()).zoom===2,'replacement committed');await s.remove();c(await s.read()===undefined,'delete committed');let failed=false;try{await createVisitorImageStore({}).read()}catch{failed=true}c(failed,'unavailable storage rejects');return results;}));
 console.log(JSON.stringify({engine:'Chromium '+browser.version(),sourceFingerprint:hash.toString(16),checks,total:checks.length},null,2));
}finally{await browser?.close();if(server.listening)await new Promise(resolve=>server.close(resolve));}
