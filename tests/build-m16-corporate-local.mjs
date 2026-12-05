// Generate a NEW private portable review file; not an installed PWA update.
import {readFileSync,writeFileSync,realpathSync} from 'node:fs';
import {resolve,dirname,basename,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {M05_MODULES} from '../src/core/build-m05.mjs';
import {renderApplePwa} from '../src/core/build-apple.mjs';
const repo=realpathSync(fileURLToPath(new URL('../',import.meta.url)));
if(process.argv.length!==3)throw Error('Usage: node tests/build-m16-corporate-local.mjs /outside/repo/new-review.html');
const target=resolve(process.argv[2]),out=resolve(realpathSync(dirname(target)),basename(target));
if(out===repo||out.startsWith(repo+sep)||!out.endsWith('.html'))throw Error('Choose a new HTML file outside the repository.');
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const seed=JSON.parse(read('review/private-local-data/exhibition.json')),modules=M05_MODULES.map(read),css=read('src/styles/foundation.css')+'\n'+read('src/styles/workspaces.css');
const id='m11-'+createHash('sha256').update(JSON.stringify([seed,modules,css])).digest('hex');
const builds=renderApplePwa(seed,modules,css,id);
writeFileSync(out,builds['portable.html'],{flag:'wx',mode:0o600});
console.log('Private local review created. No installed app or storage changed. Do not redistribute.');
