// Optional browser review. Requires a locally installed Playwright package and browsers.
// Not executed in M03; no deployment or network hosting required.
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';
const url=pathToFileURL(fileURLToPath(new URL('./index.html',import.meta.url))).href;
const browser=await chromium.launch({headless:true});
mkdirSync('prototype-review',{recursive:true});
try{
 for(const [width,height] of [[1440,900],[768,1024],[360,800]]){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1});
  const page=await context.newPage();const failures=[];
  page.on('pageerror',e=>failures.push(e.message));
  await page.goto(url);await page.locator('#splash-skip').click();
  for(const lang of ['ar','en']){
   if((await page.locator('html').getAttribute('lang'))!==lang)await page.locator('#lang').click();
   for(const name of ['dashboard','library','directory','explorer','planner','knowledge']){
    await page.locator('[data-action="nav:'+name+'"]:visible').first().click();
    await page.screenshot({path:'prototype-review/'+width+'-'+lang+'-'+name+'.png',fullPage:true});
    const fits=await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1);
    if(!fits)failures.push('horizontal overflow: '+width+' '+lang+' '+name);
   }
  }
  await context.close();
  if(failures.length)throw Error(failures.join('\n'));
 }
}finally{await browser.close();}
console.log('Browser review screenshots saved locally; inspect visually before G03.');
