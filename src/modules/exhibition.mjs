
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
function exhibitionModel(snapshot){
 const p=snapshot.publicPackage,r=p.records,rows=directoryProjection(p);
 const sources=new Map(r.references.map(x=>[x.id,x]));
 const sourceRows=new Map(r.sourceRows.map(x=>[x.id,x]));
 const event=r.exhibitions.find(x=>x.id===p.eventId);
 if(!event)throw Error("active exhibition missing");
 return {event,rows,sources,sourceRows,directoryReview:directoryReviewSummary(r),taxonomy:r.classifications,issues:r.reviewIssues,programme:r.programmeItems.filter(x=>x.eventId===p.eventId),access:r.accessWindows.filter(x=>x.eventId===p.eventId),version:p.datasetVersion,revision:snapshot.revision,counts:{rows:rows.length,countries:new Set(rows.map(x=>x.country)).size,references:r.references.length,issues:r.reviewIssues.filter(x=>x.status!=="closed").length},privateCounts:{visits:snapshot.privateWorkspace.records.visits.length,notes:snapshot.privateWorkspace.records.visitRecords.length,appointments:snapshot.privateWorkspace.records.appointments.length}};
}
function sourceProfile(model,id){
 const r=model.sourceRows.get(id);if(!r)return null;const ref=model.sources.get(r.sourceId);
 return {id:r.id,name:r.companyNameAsPrinted,country:r.countryRegionAsPrinted,page:r.sourcePage,row:r.rowOnPage,sourceId:r.sourceId,sourceTitle:ref?.title??null,revisionLabel:ref?.revisionLabel??null,recordStatus:r.recordStatus,identityStatus:"pending"};
}
function directoryPage(model,query="",country="all",page=0,size=18){
 if(!Number.isInteger(size)||size<1||size>100)throw Error("invalid page size");
 const filtered=searchDirectory(model.rows,query,country),pages=Math.max(1,Math.ceil(filtered.length/size)),at=Math.min(pages-1,Math.max(0,Number.isInteger(page)?page:0));
 return {rows:filtered.slice(at*size,(at+1)*size),total:filtered.length,pages,page:at};
}
export {WORKSPACES,exhibitionModel,sourceProfile,directoryPage,directoryReviewSummary};
