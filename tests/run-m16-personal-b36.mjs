import {readFileSync} from 'node:fs';
function testViewer(source) {
 const nodes=new Map();
 const node=()=>({children:[],value:"",textContent:"",style:{},hidden:true,append(x){this.children.push(x)},replaceChildren(...x){this.children=x}});
 const document={getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)},createElement(){return node()}};
 const Option=function(label,value){this.label=label;this.value=value};
 const js=source.split("<script>")[1].split("</script>")[0];
 const api=new Function("document","Option",js+"\nreturn {load,render};")(document,Option);
 const check=(condition,name)=>{if(!condition)throw Error(name);return name};
 const fixture={format:"TVP-personal-products-1",directorySource:"Synthetic test only",rows:[{name:"Sample A",country:"Example",page:1,booths:["A1"],products:[{product:"Books",categories:["Publishing"],source:"https://example.com",sourceScope:"Direct organisation",reviewedOn:"2026-12-06",displayStatus:"Unconfirmed"}]},{name:"Sample B",country:"Example",page:2,booths:["B1","B2"],products:[{product:"Education",categories:["Education"],source:"https://example.com",reviewedOn:null}]},{name:"Sample C",country:"Example",page:3,booths:[],products:[]}]};
 const list=document.getElementById("list"),summary=document.getElementById("summary");
 const flatten=n=>[n.textContent,...n.children.flatMap(flatten)].join(" ");
 api.load(fixture);
 const checks=[check(summary.textContent.includes("2 enriched across 3 directory listings")&&summary.textContent.includes("2 research entries")&&summary.textContent.includes("3 booth entries"),"dynamic counts"),check(flatten(list).includes("Direct organisation")&&flatten(list).includes("2026-12-06"),"metadata rendering"),check(flatten(list).includes("Source scope: Not recorded")&&flatten(list).includes("Review date: Unknown"),"legacy and null metadata fallback")];
 document.getElementById("status").value="pending";api.render();checks.push(check(list.children.length===1&&flatten(list).includes("Sample C"),"pending filter"));
 let rejected=false;try{api.load(null)}catch{rejected=true}checks.push(check(rejected,"malformed import rejection"));
 return checks;
}
const checks=testViewer(readFileSync(new URL('../review/personal-library/index.html',import.meta.url),'utf8'));console.log(JSON.stringify({passed:checks.length,checks},null,2));
