// Local-only, source-free candidate HTTPS review. No public deployment.
import {readFileSync,realpathSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import {createServer} from 'node:https';
import {fileURLToPath} from 'node:url';
const ACCEPTED_PORTABLE='59b69e0816c319f5fa0c8bd2bac0204e8389b199798bdb0b906836f843ffa950';
const ASSETS={'index.html':'text/html; charset=utf-8','app.js':'text/javascript; charset=utf-8','app.css':'text/css; charset=utf-8','web-offline.js':'text/javascript; charset=utf-8','sw.js':'text/javascript; charset=utf-8','manifest.webmanifest':'application/manifest+json','icon.svg':'image/svg+xml','apple-touch-icon.png':'image/png','icon-192.png':'image/png','icon-512.png':'image/png'};
function privateBind(host,allowLan=false){
 if(host==='127.0.0.1')return true;
 if(!allowLan||typeof host!=='string'||!/^\d{1,3}(\.\d{1,3}){3}$/.test(host))return false;
 const p=host.split('.').map(Number);if(p.some(n=>n>255))return false;
 return p[0]===10||p[0]===172&&p[1]>=16&&p[1]<=31||p[0]===192&&p[1]===168;
}
function assetFor(method,url){
 if(!['GET','HEAD'].includes(method)||typeof url!=='string')return null;
 if(url==='/China/')return 'index.html';
 if(!url.startsWith('/China/'))return null;
 const name=url.slice(7);return Object.hasOwn(ASSETS,name)?name:null;
}
function validateCandidate(read,digest,manifest){
 if(!manifest||manifest.published!==false||!/^m11-[a-f0-9]{64}$/.test(manifest.buildId??'')||manifest.files?.['portable.html']!==ACCEPTED_PORTABLE)throw Error('Candidate fingerprint does not match accepted review baseline');
 const keys=['portable.html',...Object.keys(ASSETS).map(n=>'web/'+n)];
 if(Object.keys(manifest.files).length!==keys.length||keys.some(k=>!Object.hasOwn(manifest.files,k)))throw Error('Unexpected candidate manifest entries');
 const files={};for(const name of keys){const data=read(name);if(digest(data)!==manifest.files[name])throw Error('Fingerprint mismatch: '+name);files[name]=data;}
 const extract=data=>{const m=String(data).match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/);if(!m)throw Error('Missing review seed');return JSON.parse(m[1]);};
 const seed=extract(files['portable.html']),web=extract(files['web/index.html']);
 if(JSON.stringify(seed)!==JSON.stringify(web)||!seed.records||Object.entries(seed.records).some(([k,v])=>!Array.isArray(v)||(!['exhibitions','classifications','references'].includes(k)&&v.length!==0)))throw Error('Only the matching source-free review seed may be served');
 if(!String(files['web/sw.js']).includes(JSON.stringify(manifest.buildId)))throw Error('Worker build identity mismatch');
 return files;
}
function main(){
 const [dir,manifestPath,certPath,keyPath,host='127.0.0.1',lanFlag]=process.argv.slice(2);
 if(!dir||!manifestPath||!certPath||!keyPath||process.argv.length>8||!privateBind(host,lanFlag==='--allow-private-lan')||(lanFlag&&lanFlag!=='--allow-private-lan'))throw Error('Usage: node tests/serve-m11-review.mjs <candidate-dir> <build-log> <trusted-cert.pem> <key.pem> [private IPv4 --allow-private-lan]');
 const root=realpathSync(dir),manifest=JSON.parse(readFileSync(manifestPath,'utf8'));
 const files=validateCandidate(n=>readFileSync(join(root,n)),d=>createHash('sha256').update(d).digest('hex'),manifest);
 const server=createServer({cert:readFileSync(certPath),key:readFileSync(keyPath),minVersion:'TLSv1.2'},(req,res)=>{
  const name=assetFor(req.method,req.url);if(!name){res.writeHead(404,{'Cache-Control':'no-store'});res.end();return;}
  const body=files['web/'+name];res.writeHead(200,{'Content-Type':ASSETS[name],'Content-Length':body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:body);
 });
 server.listen(8443,host,()=>console.log('Private review only: https://'+host+':8443/China/ — stop with Ctrl+C. Certificate must be trusted and match address. No real records or public exposure.'));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main();
export {privateBind,assetFor,validateCandidate};
