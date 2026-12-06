import fs from 'node:fs';
const h=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const data=JSON.parse(fs.readFileSync(new URL('../library/public-references.json',import.meta.url),'utf8'));
const extractMount=h=>{const a=h.indexOf("function mountCivilianLibrary("),b=h.indexOf("function launchHosted(",a);if(a<0||b<a)throw Error("Missing deployed function");return new Function(h.slice(a,b)+"\nreturn mountCivilianLibrary;")();}
function tests(mount,data){
 const node=()=>({children:[],value:"",textContent:"",append(x){this.children.push(x)},replaceChildren(...x){this.children=x},setAttribute(){}});
 const doc={createElement:node};const store=new Map(),env={localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}};
 const host=node(),api=mount(doc,env,host,data);
 const checks=[];function check(v,n){if(!v)throw Error(n);checks.push(n);}
 check(api.list.children.length===20,"20 actual public references rendered");
 api.search.value="Tsinghua";api.search.oninput();check(api.list.children.length===1,"search returns matching record");
 api.search.value="";api.sector.value="Education";api.sector.onchange();check(api.list.children.length===5,"civilian-sector filter");
 const card=api.list.children[0],selector=card.children[card.children.length-1].children[0];selector.value="Reviewed";selector.onchange();
 check(JSON.parse(store.get("tvp-public-reference-review-v1"))["PUB-010"]==="Reviewed","review group persisted");
 api.sector.value="";api.group.value="Reviewed";api.group.onchange();check(api.list.children.length===1,"review group filter");
 const reopened=mount(doc,env,node(),data);reopened.group.value="Reviewed";reopened.group.onchange();check(reopened.list.children.length===1,"review group restored");
 const ar=mount(doc,env,node(),data,"Tsinghua",true);check(ar.summary.textContent.includes("مرجعاً")&&ar.list.children.length===1,"Arabic search and count");
 const bad={...data,rows:[...data.rows,{...data.rows[0],id:"DIR-X",booths:["X1"]}]};check(mount(doc,env,node(),bad).list.children.length===20,"public-only scope guard");
 return checks;
}

console.log(JSON.stringify(tests(extractMount(h),data),null,2));
