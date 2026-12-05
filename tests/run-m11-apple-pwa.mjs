// Source-free local Apple PWA candidate. No publishing.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync,realpathSync} from 'node:fs';
import {resolve,dirname,basename,sep,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {inflateSync} from 'node:zlib';
import {M05_MODULES,renderM05} from '../src/core/build-m05.mjs';
import {renderApplePwa} from '../src/core/build-apple.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const seed=JSON.parse(read('review/v1-rc10/index.html').match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/)[1]);
for(const [k,v] of Object.entries(seed.records))if(!['exhibitions','classifications','references'].includes(k))assert.deepEqual(v,[]);
const modules=M05_MODULES.map(read),css=read('src/styles/workspaces.css');
const id='m11-'+createHash('sha256').update(JSON.stringify([seed,modules,css,read('src/core/build.mjs'),read('src/core/build-m05.mjs'),read('src/core/build-apple.mjs')])).digest('hex');
const out=renderApplePwa(seed,modules,css,id);
assert.deepEqual(out,renderApplePwa(seed,modules,css,id));
assert.equal(out['portable.html'],renderM05(seed,modules,css,id)['portable.html']);
for(const [name,size] of [['apple-touch-icon',180],['icon-192',192],['icon-512',512]]){const b=Buffer.from(out['web/'+name+'.png']);assert.equal(b.readUInt32BE(16),size);assert.equal(b.readUInt32BE(20),size);let at=8,parts=[];while(at<b.length){const n=b.readUInt32BE(at),type=b.toString('ascii',at+4,at+8);if(type==='IDAT')parts.push(b.subarray(at+8,at+8+n));at+=n+12;}assert.equal(inflateSync(Buffer.concat(parts)).length,size*(Math.ceil(size/8)+1));}
for(const k of ['web/app.js','web/sw.js','web/web-offline.js'])new Function(out[k]);
assert.equal(JSON.parse(out['web/manifest.webmanifest']).display,'standalone');
if(process.argv.length>3)throw Error('Usage: node tests/run-m11-apple-pwa.mjs [new-outside-repo-directory]');
if(process.argv[2]){const repo=realpathSync(fileURLToPath(new URL('../',import.meta.url))),requested=resolve(process.argv[2]),target=resolve(realpathSync(dirname(requested)),basename(requested));if(target===repo||target.startsWith(repo+sep))throw Error('Choose new directory outside repository');mkdirSync(target,{mode:0o700});mkdirSync(join(target,'web'),{mode:0o700});for(const [k,v] of Object.entries(out))writeFileSync(join(target,k),v,{flag:'wx',mode:0o600});}
console.log(JSON.stringify({buildId:id,files:Object.fromEntries(Object.entries(out).map(([k,v])=>[k,createHash('sha256').update(v).digest('hex')])),published:false},null,2));
