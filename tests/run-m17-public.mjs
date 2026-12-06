import {readFileSync} from 'node:fs';
function viewerTests(html,expected){
 const nodes=new Map();const node=()=>({children:[],value:"",textContent:"",hidden:false,checked:false,append(x){this.children.push(x)},replaceChildren(...x){this.children=x}});
 const document={getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)},createElement(){return node()}};
 const Option=function(label,value){this.label=label;this.value=value};const store=new Map(),localStorage={setItem:(k,x)=>store.set(k,x),getItem:k=>store.get(k)||null,removeItem:k=>store.delete(k)};
 const embedded=html.match(/<script type="application\/json" id="public-seed">([\s\S]*?)<\/script>/)[1];document.getElementById("public-seed").textContent=embedded;
 const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
 const api=new Function("document","Option","localStorage",js+"\nreturn {validate,stats,matching,sourceURL,load,openPublic};")(document,Option,localStorage);
 const checks=[];function check(ok,name){if(!ok)throw Error(name);checks.push(name)}
 const fixture={format:"TVP-personal-products-1",directorySource:"Synthetic test",rows:[{id:"T1",name:"Test",country:"Example",booths:["A1"],page:1,products:[{product:"Book",categories:["Publishing"],source:"https://example.com"}]},{id:"T2",name:"Other",country:"Example",booths:["A2"],products:[]}]};
 const el=id=>document.getElementById(id);
 check(JSON.stringify(JSON.parse(embedded))===JSON.stringify(expected),"public seed matches JSON");
 check(el("summary").textContent==="20 matching public references","public records loaded automatically");
 check(expected.rows.every(r=>!r.booths.length&&r.id.startsWith("PUB-")&&r.page===null),"no exhibition associations in public data");
 check(api.matching(expected.rows,"Tsinghua","","").length===1,"public search");
 check(api.matching(expected.rows,"","Education","").length===5,"sector filter");
 check(api.sourceURL("javascript:alert(1)")===null,"unsafe link rejected");
 api.load(fixture);check(el("summary").textContent==="2 matching directory records","local format accepted");
 store.set("tvp-civilian-research-import-v1",JSON.stringify(fixture));api.openPublic();el("resume").onclick();check(el("summary").textContent==="2 matching directory records","saved local restore");
 el("forget").onclick();check(store.size===0,"remove saved copy");
 api.openPublic();check(el("summary").textContent==="20 matching public references","return to public data");
 let rejected=false;try{api.load({...fixture,rows:[fixture.rows[0],fixture.rows[0]]})}catch{rejected=true}check(rejected&&el("summary").textContent==="20 matching public references","duplicate IDs rejected without replacing view");
 return checks;
}
const html=readFileSync(new URL('../library/index.html',import.meta.url),'utf8');const data=JSON.parse(readFileSync(new URL('../library/public-references.json',import.meta.url),'utf8'));console.log(JSON.stringify(viewerTests(html,data),null,2));
