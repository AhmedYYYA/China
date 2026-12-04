import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {migrateM01} from '../schemas/m02-contract.mjs';
const root=resolve(process.argv[2]??'data/exhibitions/zhuhai-2026');
const files=["manifest.json","event.json","exhibitors.json","geography.json","taxonomy.json","programme.json","references.json","directory-source-rows.json","map-directory-crosscheck.json","directory-reconciliation.json","m01-reconciliation-summary.json"];
if(!process.argv[3])throw Error('Specify a new local output filename; no source file is overwritten');
const input=Object.fromEntries(files.map(f=>[f,JSON.parse(readFileSync(resolve(root,f),'utf8'))]));
const result=migrateM01(input);writeFileSync(resolve(process.argv[3]),JSON.stringify(result,null,2)+'\n',{flag:'wx'});console.log('Staging package written. No publication or route approval.');
