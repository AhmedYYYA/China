// Private source-free M15 review; original candidate and browser records are untouched.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync,realpathSync,lstatSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
const A={
  "buildId": "m11-8aca4c320a0909eb122d98f2a0cc7f0cbf0461ac72ffb05e8191c74bd9d2f462",
  "files": {
    "portable.html": "59b69e0816c319f5fa0c8bd2bac0204e8389b199798bdb0b906836f843ffa950",
    "web/index.html": "66365e22545790da1e06bc73877a7ef45f37eb7fd763d2fa61b5ad5471c6b80c",
    "web/app.js": "a2fe9ca0667a04b913744b6226d7a42901d2c20406fd55b9d40c2e17dc567c33",
    "web/app.css": "1391eabf8c2671506703a889e8ac9f14f6f09b21d5481a598b8cbcdafe1e7636",
    "web/web-offline.js": "d88c49ff76075a441511be34cc51a192ea4f6fa59d2daacdaed813d0260f90a6",
    "web/sw.js": "926e9883c5c295eb1af720d8062d8001402b506f0714798abbcdd87c1ad1910d",
    "web/manifest.webmanifest": "c368c2f664bc42cc51713aef876fdc813fa7d7d2dfbed4cfea70f7bab2f73198",
    "web/icon.svg": "4b3d937b5b21a30cb87bae74ae2bd2c578dc4b5c2aac42130342312c50d71c08",
    "web/apple-touch-icon.png": "d2996914b199189b6f8333b0bc64edc92d3b11251ac33f7eee785d75af196e06",
    "web/icon-192.png": "ab079cc6a965100b9947030bf3571767af42440897ced3ccedf2282dfa38fda9",
    "web/icon-512.png": "32f394e182936dd8cfc8c1372f77aec467db34caaf87f5b6220af7adde41b0e8"
  },
  "published": false
};
const B={
  "buildId": "m11-cc715c535efd69f7949ed382f50281e7e5782b88dd56eace9e331bc166ea6bf9",
  "files": {
    "portable.html": "59b69e0816c319f5fa0c8bd2bac0204e8389b199798bdb0b906836f843ffa950",
    "web/index.html": "66365e22545790da1e06bc73877a7ef45f37eb7fd763d2fa61b5ad5471c6b80c",
    "web/app.js": "a2fe9ca0667a04b913744b6226d7a42901d2c20406fd55b9d40c2e17dc567c33",
    "web/app.css": "1391eabf8c2671506703a889e8ac9f14f6f09b21d5481a598b8cbcdafe1e7636",
    "web/web-offline.js": "07bc6bc35ad7df7059f95da8cae725822d689fbbeec69f997ece58cf17465d35",
    "web/sw.js": "5e40bc0b9707d8e8479802a26884881e4aa82312c51f40aa467fa9cea4e0477c",
    "web/manifest.webmanifest": "c368c2f664bc42cc51713aef876fdc813fa7d7d2dfbed4cfea70f7bab2f73198",
    "web/icon.svg": "4b3d937b5b21a30cb87bae74ae2bd2c578dc4b5c2aac42130342312c50d71c08",
    "web/apple-touch-icon.png": "d2996914b199189b6f8333b0bc64edc92d3b11251ac33f7eee785d75af196e06",
    "web/icon-192.png": "ab079cc6a965100b9947030bf3571767af42440897ced3ccedf2282dfa38fda9",
    "web/icon-512.png": "32f394e182936dd8cfc8c1372f77aec467db34caaf87f5b6220af7adde41b0e8"
  },
  "published": false
};
const MARK='M15 UPDATE VERIFIED';
function updateCandidate(original,oldId,digest){
 if(!/^m11-[a-f0-9]{64}$/.test(oldId))throw Error('Bad baseline build ID');
 const paths=['web/sw.js','web/web-offline.js'];
 const phrase='Application shell cached; test airplane-mode cold reopen.';
 const replaceOnce=(s,from,to)=>{if(typeof s!=='string'||s.split(from).length!==2)throw Error('Unexpected baseline text');return s.replace(from,to);};
 const newId='m11-'+digest(JSON.stringify(['M15-private-cache-label-v1',oldId,paths.map(k=>digest(original[k])),MARK,phrase]));
 const out={...original};
 for(const k of paths)out[k]=replaceOnce(original[k],JSON.stringify(oldId),JSON.stringify(newId));
 out['web/web-offline.js']=replaceOnce(out['web/web-offline.js'],phrase,phrase+' '+MARK+'.');
 return {buildId:newId,files:out};
}
const digest=v=>createHash('sha256').update(v).digest('hex');
const root=realpathSync(fileURLToPath(new URL('../',import.meta.url))),parent=dirname(root);
const old=join(parent,'M11-acceptance'),target=join(parent,'M15-acceptance'),keys=Object.keys(A.files);
function checkedRead(dir,pins){
 const out={};for(const k of keys){const p=join(dir,k);if(!lstatSync(p).isFile())throw Error('Not a regular file: '+k);const v=readFileSync(p);assert.equal(digest(v),pins.files[k],'Hash mismatch: '+k);out[k]=k.endsWith('.png')?v:v.toString('utf8');}return out;
}
function verifyManifest(p,m){assert.deepEqual(JSON.parse(readFileSync(p,'utf8')),m,'Manifest mismatch');}
function validate(){
 const original=checkedRead(join(old,'candidate'),A);verifyManifest(join(old,'run-m11-apple-pwa.mjs.log'),A);
 const seed=JSON.parse(original['portable.html'].match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/)[1]);
 assert.ok(Object.entries(seed.records).every(([k,v])=>Array.isArray(v)&&(['exhibitions','classifications','references'].includes(k)||v.length===0)),'Not source-free');
 assert.equal(JSON.stringify(seed),JSON.stringify(JSON.parse(original['web/index.html'].match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/)[1])));
 const next=updateCandidate(original,A.buildId,digest);assert.equal(next.buildId,B.buildId);
 for(const k of keys)assert.equal(digest(next.files[k]),B.files[k],'Update hash mismatch: '+k);
 assert.deepEqual(keys.filter(k=>A.files[k]!==B.files[k]).sort(),['web/sw.js','web/web-offline.js']);
 new Function(next.files['web/sw.js']);new Function(next.files['web/web-offline.js']);return next;
}
const args=process.argv.slice(2),mode=args[0];
if(!((['prepare','verify'].includes(mode)&&args.length===1)||(mode==='start'&&args.length===3&&args[2]==='--backup-confirmed')))throw Error('Usage: node tests/run-m15-private-update.mjs prepare|verify OR start <same private IPv4> --backup-confirmed');
const next=validate();
if(mode==='prepare'){
 mkdirSync(target,{mode:0o700});mkdirSync(join(target,'candidate'),{mode:0o700});mkdirSync(join(target,'candidate/web'),{mode:0o700});
 for(const k of keys)writeFileSync(join(target,'candidate',k),next.files[k],{flag:'wx',mode:0o600});
 writeFileSync(join(target,'manifest.json'),JSON.stringify(B,null,2)+'\n',{flag:'wx',mode:0o600});
}
checkedRead(join(target,'candidate'),B);verifyManifest(join(target,'manifest.json'),B);
console.log(JSON.stringify({mode,baselineAssetsVerified:keys.length,updateAssetsVerified:keys.length,changedAssets:['web/sw.js','web/web-offline.js'],buildId:B.buildId,portableUnchanged:true,marker:MARK,nativeAcceptance:'NOT_EXECUTED',published:false},null,2));
if(mode==='start'){
 const server=join(root,'tests/serve-m11-review.mjs'),bytes=readFileSync(server);
 assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),'8f636323b592e97a45238e12b2b1bcd690cdb189','Original review server changed');
 const host=args[1],octets=host.split('.').map(Number);
 assert.ok(/^\d{1,3}(\.\d{1,3}){3}$/.test(host)&&octets.every(n=>n>=0&&n<=255)&&(octets[0]===10||octets[0]===172&&octets[1]>=16&&octets[1]<=31||octets[0]===192&&octets[1]===168),'Private IPv4 required');
 console.log('Same previous private origin only; no port forwarding. Fictional records only. Backup confirmed by operator. Ctrl+C stops server.');
 const p=spawnSync(process.execPath,[server,join(target,'candidate'),join(target,'manifest.json'),join(old,'m12-tls/server.pem'),join(old,'m12-tls/server-key.pem'),host,'--allow-private-lan'],{stdio:'inherit'});
 if(p.error)throw p.error;if(p.status!==null)process.exitCode=p.status;
}
