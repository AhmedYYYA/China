import {mkdtemp, cp, mkdir, copyFile, readFile, writeFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {generatePublicHtml,checkGeneratedHtml} from '../scripts/generate-m18-html.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),dir=await mkdtemp(join(tmpdir(),'tvp-generator-test-'));
const checks=[];
try{
 for(const path of ['src/public-app','src/public-library'])await cp(join(root,path),join(dir,path),{recursive:true});
 for(const path of ['index.html','library/index.html','public/library/index.html','library/public-references.json','public-event-notice.json']){
  await mkdir(dirname(join(dir,path)),{recursive:true});await copyFile(join(root,path),join(dir,path));
 }
 assert.equal((await checkGeneratedHtml(dir)).length,3);checks.push('all three HTML artifacts reproduce byte-for-byte');
 const first=await generatePublicHtml(dir),second=await generatePublicHtml(dir);assert.deepEqual(first,second);checks.push('repeated compilation produces identical outputs');
 const css=join(dir,'src/public-app/style.css'),oldCss=await readFile(css,'utf8');
 await writeFile(css,oldCss+'\n/* synthetic compiler test */');
 await assert.rejects(checkGeneratedHtml(dir),/Generated HTML is stale: index.html/);checks.push('source drift fails release validation');
 const modified=await generatePublicHtml(dir);assert.notEqual(modified.get('index.html'),first.get('index.html'));assert.equal(modified.get('library/index.html'),first.get('library/index.html'));checks.push('main style change isolated from library');
 await writeFile(css,oldCss);
 const tmpl=join(dir,'src/public-library/template.html'),oldTemplate=await readFile(tmpl,'utf8');
 await writeFile(tmpl,oldTemplate.replace('@@TVP_STYLE@@','@@TVP_UNKNOWN@@'));
 await assert.rejects(generatePublicHtml(dir),/Unknown template marker/);checks.push('unknown template token rejected');
 await writeFile(tmpl,oldTemplate+'@@TVP_STYLE@@');
 await assert.rejects(generatePublicHtml(dir),/Repeated template marker/);checks.push('duplicate template token rejected');
 await writeFile(tmpl,oldTemplate.replace('@@TVP_STYLE@@',''));
 await assert.rejects(generatePublicHtml(dir),/Missing template marker/);checks.push('missing template token rejected');
 await writeFile(tmpl,oldTemplate);
 const seedPath=join(dir,'src/public-app/public-shell-seed.json'),original=await readFile(seedPath,'utf8'),seed=JSON.parse(original);
 seed.records.companies.push({id:'FICTIONAL-TEST'});await writeFile(seedPath,JSON.stringify(seed));
 await assert.rejects(generatePublicHtml(dir),/must not embed local records/);checks.push('unexpected local directory records rejected');
 await writeFile(seedPath,original);
 const noticePath=join(dir,'public-event-notice.json'),notice=JSON.parse(await readFile(noticePath,'utf8'));notice.synthetic='</script><script>test</script>';
 await writeFile(noticePath,JSON.stringify(notice));
 const escaped=(await generatePublicHtml(dir)).get('index.html');
 assert(!escaped.includes(notice.synthetic));assert(escaped.includes('\\u003c/script>'));checks.push('JSON script terminators escaped');
 console.log(JSON.stringify({kind:'source-generation',checks,total:checks.length},null,2));
}finally{await rm(dir,{recursive:true,force:true});}
