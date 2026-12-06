import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const suites=[
  "tests/run-v1-corrective1.mjs",
  "tests/run-v1-corrective2.mjs",
  "tests/run-v1-corrective4.mjs",
  "tests/run-m17-public.mjs",
  "tests/run-m17-interface.mjs",
  "tests/run-m16-personal-b36.mjs"
];
let total=0;for(const path of suites){const result=spawnSync(process.execPath,[fileURLToPath(new URL('../'+path,import.meta.url))],{encoding:'utf8'});if(result.status!==0){console.error(path,result.stderr||result.error);process.exit(1);}const parsed=JSON.parse(result.stdout);const checks=Array.isArray(parsed)?parsed:parsed?.checks;if(!Array.isArray(checks))throw Error('Invalid result: '+path);total+=checks.length;console.log(path+': '+checks.length+' checks passed');}
console.log('Total: '+total+' checks across '+suites.length+' suites');
