import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {migrateM01} from '../schemas/m02-contract.mjs';
import {M04_INPUTS} from '../src/core/build.mjs';
import {M05_MODULES,renderM05} from '../src/core/build-m05.mjs';
const read=p=>readFileSync(resolve(p),'utf8');
const input=Object.fromEntries(M04_INPUTS.map(n=>[n,JSON.parse(read('data/exhibitions/zhuhai-2026/'+n))]));
const seed=migrateM01(input),modules=M05_MODULES.map(read),css=read('src/styles/workspaces.css');
const id=createHash('sha256').update(JSON.stringify([seed,modules,css,read('src/core/build.mjs'),read('src/core/build-m05.mjs')])).digest('hex').slice(0,20);
const out=renderM05(seed,modules,css,id),dest=resolve(process.argv[2]||'dist-m06');
mkdirSync(dest,{recursive:false});for(const [name,content] of Object.entries(out)){const p=resolve(dest,name);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,content,{flag:'wx'});}
console.log('Local M06 review builds written to '+dest+'; no deployment.');
