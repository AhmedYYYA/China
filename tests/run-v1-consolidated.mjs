import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
export const suites=[
 'run-v1-corrective1.mjs','run-v1-corrective2.mjs',
 'run-v1-corrective4.mjs', // corrective3 is an identical historical duplicate
 'run-v1-corrective9.mjs','run-v1-corrective10.mjs',
 'run-v1-corrective11.mjs','run-v1-corrective12.mjs',
 'run-m17-public.mjs','run-m17-interface.mjs','run-m16-personal-b36.mjs'
];
const results=[];
for(const name of suites){
 const result=spawnSync(process.execPath,[fileURLToPath(new URL(name,import.meta.url))],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024});
 if(result.status!==0||result.error){console.error(name,result.stderr||result.error||result.signal);process.exit(1);}
 let parsed;try{parsed=JSON.parse(result.stdout);}catch{throw Error('Invalid JSON from '+name);}
 const checks=Array.isArray(parsed)?parsed:parsed?.checks;
 if(!Array.isArray(checks)||checks.length===0||!checks.every(x=>typeof x==='string'&&x.trim()))throw Error('Invalid checks from '+name);
 if(parsed?.passed!==undefined&&parsed.passed!==checks.length)throw Error('Count mismatch: '+name);
 results.push({suite:name,checks:checks.length});
}
console.log(JSON.stringify({kind:'simulated-regression',results,total:results.reduce((n,r)=>n+r.checks,0),nativeBrowserAcceptance:'not established'},null,2));
