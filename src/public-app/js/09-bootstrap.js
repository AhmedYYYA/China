function launchHosted(doc=document,env=globalThis){
 const by=id=>doc.getElementById(id);
 void prepareOfflineShell(doc,env);
 if(new URLSearchParams(env.location.search).get("local")!=="1"){void startFoundation(doc,env);return;}
 by("local-loader").hidden=false;by("boot").hidden=true;
 let loading=false,started=false;
 async function launch(read){
  if(loading||started)return;loading=true;by("local-load").disabled=true;by("local-resume").disabled=true;by("local-error").textContent="";
  try{
   const p=await read();
   by("seed").textContent=JSON.stringify(p);by("local-loader").hidden=true;by("boot").hidden=false;
   by("edition-notice").textContent="Local exhibition workspace — data read locally, not included in this site's published files. Staging only; attendance, maps and access not verified. / مساحة معرض محلية — البيانات مقروءة محلياً وليست ضمن ملفات الموقع المنشورة. البيانات مرحلية؛ الحضور والمخططات والدخول غير متحقق منها.";
   const api=await startFoundation(doc,env);
   if(!api){by("local-loader").hidden=false;by("local-error").textContent="Startup blocked. Stored records preserved. Reload this page and use the matching package. / تعذر التشغيل؛ السجلات محفوظة.";}
   else started=true;
  }catch(e){by("local-error").textContent="Unable to open local package / تعذر فتح الحزمة: "+e.message;}
  finally{loading=false;by("local-load").disabled=started;by("local-resume").disabled=started;}
 }
 by("local-load").addEventListener("click",()=>launch(async()=>{const file=by("local-package").files?.[0];if(!file||file.size>134217728)throw Error("Choose a JSON package within 128 MiB.");return configureLocalPackage(await file.text());}));
 by("local-resume").addEventListener("click",()=>launch(async()=>readSavedLocalPackage(env.indexedDB)));
}
launchHosted();
