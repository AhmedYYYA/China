import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {migrateM01} from '../schemas/m02-contract.mjs';
import {M04_INPUTS,renderBuilds} from '../src/core/build.mjs';
import {requirePackage} from '../src/core/foundation.mjs';
const paths=['schemas/m02-contract.mjs','src/services/storage.mjs','src/modules/administrative.mjs','src/core/foundation.mjs','src/components/foundation-ui.mjs'];
const modules=paths.map(p=>readFileSync(resolve(p),'utf8'));
const css=readFileSync('src/styles/foundation.css','utf8');
const input=Object.fromEntries(M04_INPUTS.map(p=>[p,JSON.parse(readFileSync(resolve('data/exhibitions/zhuhai-2026',p),'utf8'))]));
const seed=migrateM01(input);requirePackage(seed,'public');
const buildId=createHash('sha256').update(JSON.stringify([modules,css,seed,readFileSync('src/core/build.mjs','utf8')])).digest('hex').slice(0,20);
const out=renderBuilds(seed,modules,css,buildId);
const dest=resolve(process.argv[2]||'dist-m04');mkdirSync(dest,{recursive:false});
for(const [name,body] of Object.entries(out)){const p=resolve(dest,name);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,body,{flag:'wx'});}
console.log('Local engineering builds written to '+dest+'; no deployment.');
