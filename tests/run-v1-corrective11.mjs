import fs from 'node:fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),data=JSON.parse(fs.readFileSync(new URL('../library/public-references.json',import.meta.url),'utf8'));
function backupTests(html,data){
 const a=html.indexOf("function mountCivilianLibrary("),b=html.indexOf("function launchHosted(",a);
 const mount=new Function(html.slice(a,b)+"\nreturn mountCivilianLibrary;")();
 const node=()=>({children:[],value:"",textContent:"",append(x){this.children.push(x)},replaceChildren(...x){this.children=x},setAttribute(){}});
 const doc={createElement:node},storage=new Map(),key="tvp-public-reference-review-v1";let fail=false;
 const env={localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>{if(fail)throw Error("Quota");storage.set(k,v);}}};
 const checks=[],check=(ok,name)=>{if(!ok)throw Error(name);checks.push(name);};
 storage.set(key,JSON.stringify({"PUB-001":"Reviewed"}));storage.set("other-workspace","unchanged");
 const api=mount(doc,env,node(),data);
 api.exportReview.onclick();const saved=JSON.parse(api.backupText.value);
 check(saved.format==="TVP-civilian-review-backup-1"&&saved.reviews["PUB-001"]==="Reviewed","export correct format and saved group");
 check(Object.keys(saved).length===2,"backup excludes other records and datasets");
 api.backupText.value=JSON.stringify({format:saved.format,reviews:{"PUB-001":"Follow-up","PUB-002":"To read"}});api.importReview.onclick();
 let groups=JSON.parse(storage.get(key));check(groups["PUB-001"]==="Reviewed"&&groups["PUB-002"]==="To read","merge preserves existing conflicting group");
 check(api.backupStatus.textContent.includes("Added: 1")&&api.backupStatus.textContent.endsWith("1"),"merge result count");
 const previous=storage.get(key);
 for(const value of ["{",JSON.stringify({format:saved.format,reviews:{"DIR-X":"Reviewed"}}),JSON.stringify({format:saved.format,reviews:{"PUB-003":"Unknown"}}),JSON.stringify({format:saved.format,reviews:[]})," ".repeat(17000)]){
  api.backupText.value=value;api.importReview.onclick();check(storage.get(key)===previous&&api.backupStatus.textContent.startsWith("Restore failed"),"invalid backup rejected without mutation "+checks.length);
 }
 fail=true;api.backupText.value=JSON.stringify({format:saved.format,reviews:{"PUB-003":"Reviewed"}});api.importReview.onclick();
 check(storage.get(key)===previous&&api.backupStatus.textContent.startsWith("Restore failed"),"failed write preserves stored reviews");fail=false;
 const reopened=mount(doc,env,node(),data);reopened.group.value="To read";reopened.group.onchange();
 check(reopened.list.children.length===1,"restored assignment persists on reopen");
 check(storage.get("other-workspace")==="unchanged","unrelated storage untouched");
 reopened.exportReview.onclick();const snapshot=JSON.parse(reopened.backupText.value);
 check(Object.keys(snapshot.reviews).length===2,"export reflects merged groups");
 return checks;
}
console.log(JSON.stringify(backupTests(html,data),null,2));
