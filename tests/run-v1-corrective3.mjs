import fs from 'node:fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
function visitorPlanTests(html){
 const a=html.indexOf("function mountVisitorPlan("),b=html.indexOf("function mountCivilianLibrary(",a);
 const mount=new Function(html.slice(a,b)+"\nreturn mountVisitorPlan;")();
 const node=()=>({children:[],style:{},value:"",append(x){this.children.push(x)},replaceChildren(...x){this.children=x},setAttribute(){},removeAttribute(k){delete this[k];}});
 const doc={createElement:node};const made=[],revoked=[];const env={URL:{createObjectURL(f){const u="blob:synthetic-"+made.length;made.push(u);return u;},revokeObjectURL(u){revoked.push(u);}}};
 const state={file:null,zoom:1},host=node(),api=mount(doc,env,host,state);const checks=[];const check=(v,n)=>{if(!v)throw Error(n);checks.push(n);};
 check(api.viewport.hidden&&api.plus.disabled,"initial empty state");
 check(!api.select({name:"bad.svg",type:"image/svg+xml",size:100})&&made.length===0,"unsupported image rejected");
 check(!api.select({name:"big.png",type:"image/png",size:13*1024*1024}),"size limit enforced");
 const file={name:"public-map.png",type:"image/png",size:1234};
 check(api.select(file)&&made.length===1&&api.viewport.hidden,"local image selected");
 api.img.onload();check(!api.viewport.hidden&&!api.plus.disabled,"successful image decode");
 api.plus.onclick();check(state.zoom===1.25&&api.img.style.width==="125%","zoom in");
 for(let i=0;i<30;i++)api.plus.onclick();check(state.zoom===5&&api.plus.disabled,"upper zoom bound");
 api.fit.onclick();check(state.zoom===1&&api.minus.disabled,"fit reset");
 api.plus.onclick();api.dispose();check(revoked.length===1,"URL released on unmount");
 const reopened=mount(doc,env,node(),state,true);reopened.img.onload();check(state.file===file&&state.zoom===1.25&&reopened.zoomLabel.textContent==="125%","session image and zoom retained across navigation");
 reopened.clear.onclick();check(state.file===null&&state.zoom===1&&reopened.viewport.hidden&&revoked.length===2,"clear removes local image and URL");
 reopened.select(file);reopened.img.onerror();check(!state.file&&reopened.viewport.hidden,"decode failure handled");
 reopened.dispose();check(revoked.length===3,"all object URLs released");
 return checks;
}
console.log(JSON.stringify(visitorPlanTests(html),null,2));
