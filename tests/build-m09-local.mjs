// Private local build only. No deployment or tracked artifact.
import {readFileSync,writeFileSync,realpathSync} from 'node:fs';
import {resolve,dirname,basename,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {migrateM01} from '../schemas/m02-contract.mjs';
import {M04_INPUTS} from '../src/core/build.mjs';
import {M05_MODULES,renderM05} from '../src/core/build-m05.mjs';
const repo=realpathSync(fileURLToPath(new URL('../',import.meta.url)));
if(process.argv.length!==3)throw Error('Usage: node tests/build-m09-local.mjs /outside/repo/rc10.html');
const target=resolve(process.argv[2]),out=resolve(realpathSync(dirname(target)),basename(target));
if(out===repo||out.startsWith(repo+sep)||!out.endsWith('.html'))throw Error('Choose a new HTML file outside the repository.');
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const seed=migrateM01(Object.fromEntries(M04_INPUTS.map(n=>[n,JSON.parse(read('data/exhibitions/zhuhai-2026/'+n))])));
const builds=renderM05(seed,M05_MODULES.map(read),read('src/styles/workspaces.css'),'m09-rc10');
writeFileSync(out,builds['portable.html'],{flag:'wx',mode:0o600});
console.log('Private local portable build created. Do not redistribute pending source clearance.');
