import fs from 'node:fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),data=JSON.parse(fs.readFileSync(new URL('../library/public-references.json',import.meta.url),'utf8'));
function testFilters(html,data){
 const a=html.indexOf("function mountCivilianLibrary("),b=html.indexOf("function launchHosted(",a);
 const mount=new Function(html.slice(a,b)+"\nreturn mountCivilianLibrary;")();
 const node=()=>({children:[],value:"",textContent:"",append(x){this.children.push(x)},replaceChildren(...x){this.children=x},setAttribute(){}});
 const doc={createElement:node},store=new Map(),env={localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}};
 const state={query:"",sector:"",group:""},checks=[];
 function check(ok,name){if(!ok)throw Error(name);checks.push(name);}
 const first=mount(doc,env,node(),data,"",false,state);
 check(first.summary.textContent.startsWith("20 / 20"),"initial loaded count");
 first.search.value="Tsinghua";first.search.oninput();check(state.query==="Tsinghua"&&first.summary.textContent.startsWith("1 / 20"),"search retained in session state");
 first.sector.value="Education";first.sector.onchange();first.group.value="ungrouped";first.group.onchange();
 const second=mount(doc,env,node(),data,"",true,state);
 check(second.search.value==="Tsinghua"&&second.sector.value==="Education"&&second.group.value==="ungrouped","filters restored across remount and language switch");
 check(second.summary.textContent.startsWith("1 / 20"),"restored filters produce same results");
 second.reset.onclick();check(state.query===""&&state.sector===""&&state.group===""&&second.summary.textContent.startsWith("20 / 20"),"reset clears all filters and restores all records");
 state.sector="invalid";state.group="invalid";const third=mount(doc,env,node(),data,"",false,state);
 check(third.sector.value===""&&third.group.value==="","invalid restored filter values cleared");
 const i=html.indexOf("function directory(){"),j=html.indexOf("function renderResults()",i);
 const directory=new Function("LOCAL_DATA_MODE","model","heading","card","L","btn",html.slice(i,j)+"\nreturn directory;")(false,{rows:[]},()=>"<h1>Directory</h1>",x=>x,(x)=>x,(a,b)=>a+":"+b);
 const view=directory();check(!view.includes('id="civilian-workspace"')&&view.includes("nav:library"),"empty public directory links to distinct library without misrepresenting references");
 check(html.includes('civilianFilterState.query=q;civilianFilterState.sector="";civilianFilterState.group="";go("library")'),"public global search routes to library and clears stale filters");
 check(html.includes('prefs().language==="ar",civilianFilterState)'),"session state wired to workspace renderer");
 return checks;
}
console.log(JSON.stringify(testFilters(html,data),null,2));
