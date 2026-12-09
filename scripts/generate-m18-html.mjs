import {readFile, writeFile, rename, unlink} from 'node:fs/promises';
import {createHash, randomUUID} from 'node:crypto';
import {dirname, resolve, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const app='src/public-app/',lib='src/public-library/';
const order=['01-attachments.js','02-contract.js','03-storage.js','04-administration.js','05-foundation.js','06-workspaces.js','07-hosted-shell.js','08-library.js','09-bootstrap.js'];
const read=(p,base=root)=>readFile(join(base,p),'utf8');
const sha=s=>createHash('sha256').update(s,'utf8').digest('hex');
function safeJson(value){return JSON.stringify(value).replace(/</g,'\\u003c');}
function assertShell(seed){
 assert.equal(seed.packageType,'public');
 const allowed=new Set(['exhibitions','classifications','references']);
 for(const [k,v] of Object.entries(seed.records)){
  assert(Array.isArray(v),'Expected array: '+k);
  if(!allowed.has(k))assert.equal(v.length,0,'Public shell must not embed local records: '+k);
 }
}
function assemble(template,values){
 const seen=new Set();
 const result=template.replace(/@@TVP_([A-Za-z0-9_-]+)@@/g,(_,key)=>{
  assert(Object.hasOwn(values,key),'Unknown template marker: '+key);
  assert(!seen.has(key),'Repeated template marker: '+key);seen.add(key);
  return values[key];
 });
 assert.equal(seen.size,Object.keys(values).length,'Missing template marker');
 assert(!/@@TVP_[A-Za-z0-9_-]+@@/.test(result),'Unresolved template marker');
 return result;
}
function executable(code){assert(!code.toLowerCase().includes('</script'),'Script contains closing tag');new Function(code);return code;}
function css(code){assert(!code.toLowerCase().includes('</style'),'Style contains closing tag');return code;}
export async function generatePublicHtml(base=root){
 const get=p=>read(p,base);
 const publicData=JSON.parse(await get('library/public-references.json'));
 const eventNotice=JSON.parse(await get('public-event-notice.json'));
 const seed=JSON.parse(await get(app+'public-shell-seed.json'));
 assertShell(seed);
 assert(publicData.rows.every(r=>r.id.startsWith('PUB-')&&Array.isArray(r.booths)&&r.booths.length===0),'Public references outside scope');
 const code=(await Promise.all(order.map(n=>get(app+'js/'+n)))).join('');
 const main=assemble(await get(app+'template.html'),{
  STYLE:css(await get(app+'style.css')),SCRIPT:executable(code),
  'JSON_civilian-seed':safeJson(publicData),'JSON_public-event-notice':safeJson(eventNotice),'JSON_seed':safeJson(seed)
 });
 const library=assemble(await get(lib+'template.html'),{
  STYLE:css(await get(lib+'style.css')),SCRIPT:executable(await get(lib+'library.js')),'JSON_public-seed':safeJson(publicData)
 });
 return new Map([['index.html',main],['library/index.html',library],['public/library/index.html',library]]);
}
export async function checkGeneratedHtml(base=root){
 const generated=await generatePublicHtml(base);
 for(const [path,content] of generated){
  assert.equal(sha(await read(path,base)),sha(content),'Generated HTML is stale: '+path+'; run node scripts/generate-m18-html.mjs --write');
 }
 return [...generated].map(([path,content])=>({path,bytes:Buffer.byteLength(content),sha256:sha(content)}));
}
async function writeGeneratedHtml(){
 const generated=await generatePublicHtml();
 const staged=[];
 try{
  for(const [path,content] of generated){
   const dest=join(root,path),tmp=dest+'.tmp-'+randomUUID();await writeFile(tmp,content,{flag:'wx'});staged.push({dest,tmp});
  }
  for(const {dest,tmp} of staged)await rename(tmp,dest);
 }finally{for(const {tmp} of staged)await unlink(tmp).catch(e=>{if(e.code!=='ENOENT')throw e;});}
 return checkGeneratedHtml();
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const mode=process.argv[2];assert(process.argv.length===3&&['--check','--write'].includes(mode),'Usage: node scripts/generate-m18-html.mjs --check | --write');
 console.log(JSON.stringify({mode,artifacts:mode==='--check'?await checkGeneratedHtml():await writeGeneratedHtml()},null,2));
}
