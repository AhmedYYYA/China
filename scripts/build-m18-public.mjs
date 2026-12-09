import {readFile, mkdir, writeFile, realpath} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve, relative, dirname, join, isAbsolute} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {generatePublicHtml,checkGeneratedHtml} from './generate-m18-html.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const allowlist=['.nojekyll','index.html','sw.js','release.json','public-event-notice.json','library/index.html','library/public-references.json','library/public-source-audit.json','library/b36-summary.json'];
const sha=b=>createHash('sha256').update(b).digest('hex');
const assets=new Map();
await checkGeneratedHtml(root);
const generated=await generatePublicHtml(root);
for(const path of allowlist)assets.set(path,generated.has(path)?Buffer.from(generated.get(path),'utf8'):await readFile(join(root,path)));
const json=p=>JSON.parse(assets.get(p).toString('utf8'));
const release=json('release.json'),data=json('library/public-references.json');
assert.equal(data.rows.length,release.publicReferenceProfiles);
assert.equal(new Set(data.rows.map(r=>r.id)).size,data.rows.length);
assert(data.rows.every(r=>r.id.startsWith('PUB-')&&Array.isArray(r.booths)&&r.booths.length===0),'Public reference scope violated');
for(const [p,id] of [['index.html','civilian-seed'],['library/index.html','public-seed']]){
 const html=assets.get(p).toString('utf8');
 const match=html.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)<\\/script>'));
 assert(match,'Missing seed: '+p);
 assert.deepEqual(JSON.parse(match[1]),data,'Seed mismatch: '+p);
}
for(const p of allowlist.filter(p=>p.startsWith('library/'))){
 const mirror=await readFile(join(root,'public',p));
 assert(assets.get(p).equals(mirror),'Divergent library mirror: '+p);
}
assert(assets.get('sw.js').toString('utf8').includes('CACHE=PREFIX+"'+release.version+'-correction'+release.correctiveIncrement+'"'),'Cache release mismatch');
const manifest={version:release.version,correctiveIncrement:release.correctiveIncrement,scope:'existing public-only files; not a publication rights or security certification',files:[...assets].map(([path,b])=>({path,bytes:b.length,sha256:sha(b)}))};
if(process.argv.length===3&&process.argv[2]==='--check'){console.log(JSON.stringify(manifest,null,2));}
else if(process.argv.length===3){
 const dest=resolve(process.argv[2]),parent=await realpath(dirname(dest)),out=join(parent,dest.split(/[\\/]/).pop());
 const repoPath=await realpath(root),rel=relative(repoPath,out);
 assert(rel.startsWith('..'+(process.platform==='win32'?'\\':'/'))||rel==='..'||isAbsolute(rel),'Output must be outside checkout');
 assert.notEqual(rel,'..','Refusing parent directory');
 await mkdir(out); // refuses existing destination
 for(const [p,b] of assets){const target=join(out,p);await mkdir(dirname(target),{recursive:true});await writeFile(target,b,{flag:'wx'});}
 await writeFile(join(out,'asset-manifest.json'),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify(manifest,null,2));
}else throw Error('Usage: node scripts/build-m18-public.mjs --check | NEW_OUTPUT_DIRECTORY');
