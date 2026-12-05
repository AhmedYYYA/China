// Consolidated local Apple acceptance preparation. No hosting or deployment.
import {spawnSync} from 'node:child_process';
import {realpathSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve,dirname,basename,sep,join} from 'node:path';
import {fileURLToPath} from 'node:url';
if(process.argv.length!==3)throw Error('Usage: node tests/run-m11-consolidated.mjs /new/private/outside-repo-folder');
const repo=realpathSync(fileURLToPath(new URL('../',import.meta.url))),requested=resolve(process.argv[2]),target=resolve(realpathSync(dirname(requested)),basename(requested));
if(target===repo||target.startsWith(repo+sep))throw Error('Choose a new directory outside the repository');
mkdirSync(target,{mode:0o700});
const scripts=['run-m10-consolidated.mjs','run-m11-focus.mjs','run-m11-viewport.mjs','run-m11-storage.mjs','run-m11-lifecycle.mjs','run-m11-apple-pwa.mjs'];
const results=[];
for(const script of scripts){
 const args=[fileURLToPath(new URL(script,import.meta.url))];
 if(script==='run-m11-apple-pwa.mjs')args.push(join(target,'candidate'));
 const p=spawnSync(process.execPath,args,{encoding:'utf8',maxBuffer:16*1024*1024});
 writeFileSync(join(target,script+'.log'),(p.stdout??'')+(p.stderr??'')+(p.error?.message??''),{flag:'wx',mode:0o600});
 const pass=p.status===0&&!p.error;results.push({script,status:pass?'PASS':'FAIL',exitCode:p.status});
 console.log(script+': '+(pass?'PASS':'FAIL'));
 if(!pass)break;
}
const success=results.length===scripts.length&&results.every(r=>r.status==='PASS');
const info={results,success,nativeAcceptance:'NOT_EXECUTED',published:false};
writeFileSync(join(target,'engineering-results.json'),JSON.stringify(info,null,2)+'\n',{flag:'wx',mode:0o600});
console.log(JSON.stringify(info,null,2));if(!success)process.exitCode=1;
