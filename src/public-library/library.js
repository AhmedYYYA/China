
function validate(data){
 const strings=a=>Array.isArray(a)&&a.every(v=>typeof v==="string");
 if(!data||data.format!=="TVP-personal-products-1"||typeof data.directorySource!=="string"||!Array.isArray(data.rows))throw Error("Unsupported data format");
 const ids=new Set();
 for(const r of data.rows){
  if(!r||typeof r.id!=="string"||!r.id||ids.has(r.id)||typeof r.name!=="string"||typeof r.country!=="string"||!strings(r.booths)||!Array.isArray(r.products))throw Error("Invalid or duplicate directory record");
  ids.add(r.id);
  for(const p of r.products){
   if(!p||typeof p.product!=="string"||!strings(p.categories)||typeof p.source!=="string")throw Error("Invalid research entry");
   for(const k of ["sourceScope","displayStatus","reviewedOn","identitySource"])if(p[k]!=null&&typeof p[k]!=="string")throw Error("Invalid research metadata");
  }
 }
 return data;
}
function stats(rows){return {records:rows.length,booths:rows.reduce((n,r)=>n+r.booths.length,0),enriched:rows.filter(r=>r.products.length).length,entries:rows.reduce((n,r)=>n+r.products.length,0)}}
function matching(rows,q,category,status){q=q.trim().toLowerCase();return rows.filter(r=>(!status||(r.products.length?"enriched":"pending")===status)&&(!category||r.products.some(p=>p.categories.includes(category)))&&[r.id,r.name,r.country,...r.booths,...r.products.flatMap(p=>[p.product,...p.categories,p.sourceScope||""])].join(" ").toLowerCase().includes(q))}
function sourceURL(s){return typeof s==="string"&&/^https?:\/\/[^/\s\\?#@]+(?:[/?#][^\s\\]*)?$/i.test(s)&&!/[\u0000-\u001f\u007f]/.test(s)?s:null}
const el=id=>document.getElementById(id);
const add=(parent,tag,value)=>{const node=document.createElement(tag);node.textContent=value;parent.append(node);return node};
let rows=[],pageIndex=0,mode='public',reviews={};const size=40;
const REVIEW_KEY="tvp-public-reference-review-v1",REVIEW_GROUPS=["To read","Reviewed","Follow-up"];
function readReviews(){const raw=JSON.parse(localStorage.getItem(REVIEW_KEY)||"{}"),out={};for(const r of publicSet.rows)if(REVIEW_GROUPS.includes(raw?.[r.id]))out[r.id]=raw[r.id];return out;}
function setReview(id,value){if(mode!=="public"||!publicSet.rows.some(r=>r.id===id))return;
 const valid=REVIEW_GROUPS.includes(value);if(valid)reviews[id]=value;else delete reviews[id];
 try{const next=readReviews();if(valid)next[id]=value;else delete next[id];localStorage.setItem(REVIEW_KEY,JSON.stringify(next));reviews=next;el("message").textContent="Review group saved on this browser.";}catch{el("message").textContent="Review group changed for this session only.";}render();
}
function render(){
 const g=mode==="public"?el("review-filter").value:"";
 const matches=matching(rows,el('query').value,el('category').value,el('status').value).filter(r=>!g||(g==="ungrouped"?!reviews[r.id]:reviews[r.id]===g));
 el("review-counts").textContent=mode==="public"?REVIEW_GROUPS.map(g=>g+": "+rows.filter(r=>reviews[r.id]===g).length).join(" · "):"";
 const pages=Math.max(1,Math.ceil(matches.length/size));pageIndex=Math.min(Math.max(0,pageIndex),pages-1);
 el('summary').textContent=matches.length+(mode==='public'?' matching public references':' matching directory records');
 const list=el('list');list.replaceChildren();
 if(!matches.length)add(list,'p','No matching records.');
 for(const r of matches.slice(pageIndex*size,(pageIndex+1)*size)){
 const card=add(list,'article','');add(card,'h2',r.name);if(mode==='local'){add(card,'strong','Booth · '+(r.booths.join(' / ')||'Unlisted'));add(card,'p',r.id+' · '+r.country+' · Directory p. '+(r.page??'Unknown'));}
 if(!r.products.length)add(card,'p','Pending research');
 for(const p of r.products){const block=add(card,'div','');block.className='entry';add(block,'p',p.product+' · '+(p.categories.join(' / ')||'General sector unspecified'));add(block,'small','Source scope: '+(p.sourceScope||'Unknown')+(mode==='local'?' · Display: '+(p.displayStatus||'Unconfirmed'):'')+' · Reviewed: '+(p.reviewedOn||'Unknown'));if(p.identitySource)add(block,'p','Identity evidence: '+p.identitySource);const u=sourceURL(p.source);if(u){const line=add(block,'p','');const link=add(line,'a','Open research reference');link.href=u;link.target='_blank';link.rel='noopener noreferrer';}}
 if(mode==="public"){const label=add(card,"label","My review group / مجموعة المراجعة"),select=add(label,"select","");for(const g of ["",...REVIEW_GROUPS]){const opt=add(select,"option",g||"Not grouped");opt.value=g;}select.value=reviews[r.id]||"";select.onchange=()=>setReview(r.id,select.value);}
 }
 el('pager').hidden=matches.length<=size;el('prev').disabled=!pageIndex;el('next').disabled=pageIndex+1>=pages;el('page').textContent=(pageIndex+1)+' / '+pages;
}
function load(data,kind='local'){
 validate(data);mode=kind;rows=data.rows;el("review-control").hidden=kind!=="public";el("review-filter").value="";if(kind==="public"){try{reviews=readReviews();}catch{}}const s=stats(rows);el('dataset-title').textContent=kind==='public'?'Public civilian references':'Personal dataset (local)';
 const m=el('metrics');m.replaceChildren();for(const [label,value] of (kind==='public'?[['Public references',s.records],['Research entries',s.entries]]:[['Records',s.records],['Booth entries',s.booths],['Enriched profiles',s.enriched],['Research entries',s.entries],['Pending',s.records-s.enriched],['Coverage',s.records?(100*s.enriched/s.records).toFixed(2)+'%':'N/A']])){const box=add(m,'div','');box.className='metric';add(box,'span',label);add(box,'strong',String(value));}
 const cats=[...new Set(rows.flatMap(r=>r.products.flatMap(p=>p.categories)))].sort();el('category').replaceChildren(new Option('All general sectors',''),...cats.map(c=>new Option(c,c)));el('query').value='';el('status').value='';pageIndex=0;el('loaded').hidden=false;el('source').textContent=data.directorySource;el('message').textContent=kind==='public'?'':'Personal file loaded locally.';render();
}
const STORAGE_KEY='tvp-civilian-research-import-v1';
const publicSet=JSON.parse(el('public-seed').textContent);
function openPublic(){load(publicSet,'public');}
el('public-view').onclick=openPublic;
el('file').onchange=async e=>{try{const f=e.target.files?.[0];if(!f)return;if(f.size>8*1024*1024)throw Error('File exceeds 8 MiB');const raw=await f.text();const data=validate(JSON.parse(raw));load(data,'local');if(el('remember').checked){try{localStorage.setItem(STORAGE_KEY,raw);el('message').textContent='Personal file loaded and saved in this browser.';}catch{el('message').textContent='Loaded for this session; browser storage unavailable.';}}}catch(err){el('message').textContent='Import rejected: '+err.message+'; previous valid data retained.'}};
el('resume').onclick=()=>{try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)throw Error('No saved copy');load(JSON.parse(raw),'local');}catch(err){el('message').textContent=err.message;}};
el('forget').onclick=()=>{try{localStorage.removeItem(STORAGE_KEY);el('message').textContent='Saved browser copy removed; current view retained.';}catch{el('message').textContent='Unable to remove saved browser copy.';}};

for(const id of ['query','category','status','review-filter'])el(id).oninput=()=>{pageIndex=0;render()};el('prev').onclick=()=>{pageIndex--;render()};el('next').onclick=()=>{pageIndex++;render()};
openPublic();
