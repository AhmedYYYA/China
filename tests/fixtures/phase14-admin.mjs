// Fictional office stationery test fixture. Never embed in an application build.
export function makeSyntheticFixture(seed){
 const synthetic=JSON.parse(JSON.stringify(seed)),p=synthetic.records,sourceId="REF-SYNTH-P14";
 p.references.push({...p.references[0],id:sourceId,title:"Synthetic stationery receipt example",urlOrFilename:"Synthetic test fixture only",usageRights:"original_test_fixture",limitations:"Fictitious office stationery example; not an event or company record."});
 p.sourceRows.push({id:"SYNTH-ROW-P14",eventId:synthetic.eventId,sourceId,sourcePage:1,rowOnPage:1,companyNameAsPrinted:"Fictional Paper Supplies",countryRegionAsPrinted:"Synthetic example",locationCount:1,canonicalCompanyId:null,recordStatus:"draft"});
 p.sourceLocations.push({id:"SYNTH-LABEL-P14",sourceRowId:"SYNTH-ROW-P14",ordinal:1,originalLabel:"Not applicable",normalisedLabel:"NOT APPLICABLE",locationType:"special_label",recordStatus:"draft"});
 p.comparisons.push({id:"SYNTH-CHECK-P14",sourceLocationId:"SYNTH-LABEL-P14",mapSourceId:sourceId,status:"special_location_manual_review",mapObservationIds:[],sharedDirectoryRowCount:1,nameTextSignal:"not_established",associationVerified:false,recordStatus:"draft"});
 synthetic.datasetVersion="synthetic-admin-test-only";synthetic.manifest.sourcePackageVersion="synthetic-admin-test-only";
 return synthetic;
}
