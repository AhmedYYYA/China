
import {directoryProjection,searchDirectory} from "../core/foundation.mjs";
const WORKSPACES=[["dashboard","Dashboard","لوحة المعلومات","Home","الرئيسية"],["library","Capability Library","مكتبة القدرات","Library","المكتبة"],["directory","Exhibitor Directory","دليل الشركات","Directory","الدليل"],["explorer","Exhibition Explorer","مستكشف المعرض","Explorer","المعرض"],["planner","Visit Planner","تخطيط الزيارة","Planner","الخطة"],["knowledge","Knowledge Centre","مركز المعرفة","Notes","المعرفة"]];
// Source-record coverage only; a linked identity is not independent verification.
function directoryReviewSummary(records){
 const refs=new Set(records.references.map(x=>x.id));
 const total=records.sourceRows.length;
 const sourceLinked=records.sourceRows.filter(x=>refs.has(x.sourceId)).length;
 const identityLinked=records.sourceRows.filter(x=>x.canonicalCompanyId!=null).length;
 return {total,sourceLinked,missingReference:total-sourceLinked,identityLinked,identityUnresolved:total-identityLinked};
}
// General corporate information, manually source-reviewed; no capability or attendance inference.
// Scoped to the supplied event, source ID, and exact printed name; never promote identity links.
const M16_CORPORATE_PROFILES=Object.freeze([
 {
  "id": "DIR-ZH-0001",
  "name": "ABC Financial Leasing Co., Ltd.",
  "sectorEn": "Financial services",
  "sectorAr": "الخدمات المالية",
  "descriptionEn": "Financial leasing company listed among the domestic subsidiaries of Agricultural Bank of China.",
  "descriptionAr": "شركة تأجير تمويلي مدرجة ضمن الشركات المحلية التابعة للبنك الزراعي الصيني.",
  "website": "https://www.abchina.com/",
  "sourceUrl": "https://www.abchina.com/en/AboutUs/AboutAabc/network/holding-companiles/",
  "sourceTitle": "Agricultural Bank of China — major domestic subsidiaries",
  "websiteScope": "parent corporate website",
  "reviewedOn": "2026-12-05"
 },
 {
  "id": "DIR-ZH-0269",
  "name": "China Southern Airlines Company Limited",
  "sectorEn": "Civil aviation",
  "sectorAr": "الطيران المدني",
  "descriptionEn": "Airline providing air transportation services, affiliated with China Southern Air Holding Company.",
  "descriptionAr": "شركة طيران تقدم خدمات النقل الجوي وتتبع مجموعة طيران جنوب الصين.",
  "website": "https://www.csair.com/",
  "sourceUrl": "https://csair.com/sg/en/about/gongsijianjie/",
  "sourceTitle": "China Southern Airlines — company profile",
  "websiteScope": "company website",
  "reviewedOn": "2026-12-05"
 },
 {
  "id": "DIR-ZH-0372",
  "name": "GEDORE Tool Trading (Shanghai) Co. Ltd.",
  "sectorEn": "Professional hand tools",
  "sectorAr": "الأدوات اليدوية المهنية",
  "descriptionEn": "Shanghai trading office listed by the GEDORE Group, a professional tools business.",
  "descriptionAr": "مكتب تجاري في شنغهاي مدرج لدى مجموعة جيدور المتخصصة في الأدوات المهنية.",
  "website": "https://www.gedore.com/",
  "sourceUrl": "https://www.gedore.com/en-de/all-brands/company/locations-worldwide/",
  "sourceTitle": "GEDORE Group — worldwide locations",
  "websiteScope": "group corporate website",
  "reviewedOn": "2026-12-05"
 },
 {
  "id": "DIR-ZH-0500",
  "name": "ICBC Financial Leasing Co., Ltd.",
  "sectorEn": "Financial services",
  "sectorAr": "الخدمات المالية",
  "descriptionEn": "Financial leasing company identified by Industrial and Commercial Bank of China as its subsidiary.",
  "descriptionAr": "شركة تأجير تمويلي يعرّفها البنك الصناعي والتجاري الصيني بأنها شركة تابعة له.",
  "website": "https://www.icbc.com.cn/",
  "sourceUrl": "https://www.icbc.com.cn/en/page/721852215697637420.html",
  "sourceTitle": "ICBC — company information",
  "websiteScope": "parent corporate website",
  "reviewedOn": "2026-12-05"
 },
 {
  "id": "DIR-ZH-0894",
  "name": "Tecnam Aircraft",
  "sectorEn": "Civil aviation manufacturing",
  "sectorAr": "تصنيع الطيران المدني",
  "descriptionEn": "Italian aircraft manufacturer serving the general and civil aviation market.",
  "descriptionAr": "شركة إيطالية لتصنيع الطائرات تخدم سوق الطيران العام والمدني.",
  "website": "https://tecnam.com/",
  "sourceUrl": "https://tecnam.com/legacy/",
  "sourceTitle": "Tecnam — corporate history",
  "websiteScope": "brand corporate website",
  "reviewedOn": "2026-12-05"
 },
 {
  "id": "DIR-ZH-0957",
  "name": "ViscoTec Shanghai Limited",
  "sectorEn": "General industrial manufacturing",
  "sectorAr": "التصنيع الصناعي العام",
  "descriptionEn": "Shanghai office listed by the ViscoTec group, an industrial equipment company.",
  "descriptionAr": "مكتب شنغهاي المدرج لدى مجموعة فيسكوتك العاملة في مجال المعدات الصناعية.",
  "website": "https://www.viscotec.de/",
  "sourceUrl": "https://www.viscotec.de/en/about-us-2/locations/",
  "sourceTitle": "ViscoTec — corporate locations",
  "websiteScope": "group corporate website",
  "reviewedOn": "2026-12-05"
 }
]);
function corporateReviewProjection(records,eventId){
 const indexed=new Map(M16_CORPORATE_PROFILES.map(x=>[x.id,x]));
 const profiles=new Map();
 if(eventId==="EVT-ZH2026")for(const row of records.sourceRows){
  const match=indexed.get(row.id);
  if(match&&row.eventId===eventId&&row.sourceId==="REF-025"&&row.companyNameAsPrinted===match.name)profiles.set(row.id,{...match});
 }
 return profiles;
}
function exhibitionModel(snapshot){
 const p=snapshot.publicPackage,r=p.records,rows=directoryProjection(p);
 const sources=new Map(r.references.map(x=>[x.id,x]));
 const sourceRows=new Map(r.sourceRows.map(x=>[x.id,x]));
 const event=r.exhibitions.find(x=>x.id===p.eventId);
 if(!event)throw Error("active exhibition missing");
 const corporateProfiles=corporateReviewProjection(r,p.eventId);
 return {event,rows,sources,sourceRows,corporateProfiles,directoryReview:directoryReviewSummary(r),taxonomy:r.classifications,issues:r.reviewIssues,programme:r.programmeItems.filter(x=>x.eventId===p.eventId),access:r.accessWindows.filter(x=>x.eventId===p.eventId),version:p.datasetVersion,revision:snapshot.revision,counts:{rows:rows.length,countries:new Set(rows.map(x=>x.country)).size,references:r.references.length,issues:r.reviewIssues.filter(x=>x.status!=="closed").length},privateCounts:{visits:snapshot.privateWorkspace.records.visits.length,notes:snapshot.privateWorkspace.records.visitRecords.length,appointments:snapshot.privateWorkspace.records.appointments.length}};
}
function sourceProfile(model,id){
 const r=model.sourceRows.get(id);if(!r)return null;const ref=model.sources.get(r.sourceId);
 return {id:r.id,name:r.companyNameAsPrinted,country:r.countryRegionAsPrinted,page:r.sourcePage,row:r.rowOnPage,sourceId:r.sourceId,sourceTitle:ref?.title??null,revisionLabel:ref?.revisionLabel??null,recordStatus:r.recordStatus,identityStatus:"pending",corporate:model.corporateProfiles?.get(id)??null};
}
function directoryPage(model,query="",country="all",page=0,size=18,corporateStatus="all"){
 if(!Number.isInteger(size)||size<1||size>100)throw Error("invalid page size");
 if(!["all","source-supported","unresolved"].includes(corporateStatus))throw Error("invalid corporate filter");
 const q=String(query).slice(0,500).trim().toLocaleLowerCase();
 const matched=new Set(searchDirectory(model.rows,query,country).map(x=>x.id));
 const filtered=model.rows.filter(x=>{
  if(country!=="all"&&x.country!==country)return false;
  const p=model.corporateProfiles?.get(x.id);
  if(corporateStatus==="source-supported"&&!p||corporateStatus==="unresolved"&&p)return false;
  return matched.has(x.id)||!!(p&&q&&[p.sectorEn,p.sectorAr,p.descriptionEn,p.descriptionAr,p.website].some(v=>v.toLocaleLowerCase().includes(q)));
 }),pages=Math.max(1,Math.ceil(filtered.length/size)),at=Math.min(pages-1,Math.max(0,Number.isInteger(page)?page:0));
 return {rows:filtered.slice(at*size,(at+1)*size),total:filtered.length,pages,page:at};
}
export {WORKSPACES,exhibitionModel,sourceProfile,directoryPage,directoryReviewSummary,corporateReviewProjection};
