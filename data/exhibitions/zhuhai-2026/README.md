# Zhuhai 2026 — M01 staging package 0.1.0-staging

As of 2026-12-04. Owner-approved acquisition only; all records are draft pending review. This is an incomplete, source-linked subset, not the final organiser directory or a runtime-ready dataset.

- 30 organisation entries (28 commercial, 2 institutional); 23 public booth labels across entries, 7 missing labels; no verified route locations.
- BDLI PDF: 21 pavilion rows including two institutions, four individually listed exhibitors (booth TBA). German Pavilion website: 19 profiles. BDLI narrative says 22 companies. Do not reconcile by inventing a missing company.
- Additional entries: three announced in a government-hosted press report and two corporate self-announcements. Source evidence is not confirmation of actual attendance.
- Official organiser FAQ indexed but direct retrieval failed; professional access dates/hours provisional, public hours unavailable. The 7 December opening date does not establish visitor admission.
- Official original full directory and current rights-cleared site plan not acquired. Third-party claims of 1,125 entries / 27 countries are leads only. No audited total, coverage percent, map geometry, product classifications or route graph. No raw assets redistributed.
- Field-level source assertions and explicit review queue included; 18 in-memory structural checks passed. M02 schemas and AT tests not executed. Date-only acquisition timestamp used because exact retrieval instants were not captured; schema normalisation is pending M02.

Review manifest.json, quality.json, references.json and validation.json before approval. Do not publish, deploy or use for automated routing.

## Phase 2 — 0.2.0-staging

30 organisation records retained. 20 crosswalk candidates checked; 14 existing labels match secondary transcriptions, two conflict, and four require identity or label review. The source-reported 1,125 count is internally consistent (first and last number observed, 18 reported filter totals sum to 1,125) but the full official list, row-by-row audit and current floor-plan originals are not acquired. 21 records retain nonconflicting reported labels, two are in conflict, seven have no reported label. None are verified for routing. See reconciliation.json. 19 structural checks passed. No deployment.

## User-provided composite — 0.2.1-staging

Received IMG_6225.webp (217 × 1536 pixels). Ten high-level plan headings are legible and repeat the December event dates. Original map revision, individual booth assignments, original directory and asset rights remain unverified. See floorplan-review.json. No raw image or geometry committed. 9 targeted metadata checks passed; no application tests.

## PDF review — 0.3.0-staging
Owner supplied readable 10-page PDF (SHA-256 38c5458d66384d2314d14a4eeef5450e767d15fff8cec327cfddc4df4e4bb3b9). 27 existing commercial entries visually cross-checked: 17 matching labels, 2 preferred conflict candidates, 7 newly recorded booth candidates, 1 normalised label. 12 structural checks passed. Previous assertions retained; all data remain draft. Page 10 prints 7–10 December 2026 and drawing date 19 November 2026. No independent revision authentication, complete directory, routing approval or raw asset redistribution. No deployment.

## Directory acquisition — 0.4.0-staging
User-supplied 26-page directory explicitly revised 27 November 2026. 1097 source rows extracted; PyMuPDF table and Poppler raw-text methods agree on counts, 26 per-page normalized field digests match after correction of merged/wrapped names. 85 rows have multiple published location entries; 1223 entries in total. 28 fewer rows than the reported 1125 secondary listing; row-by-row difference unresolved. 28 existing commercial source associations with matching published location labels; two institutional entries not separately listed, and two legal-name differences need review. All directory source rows staged separately from 30 prior master records to prevent duplicates. No classifications, geometry, deployment or raw PDF redistribution. 31 directory data checks passed. Complete extraction of this supplied document is not verification of all legal identities or official final attendance. Independent organiser authentication, comprehensive map reconciliation, rights and G02 review remain open.

## M01 full-directory screening — 0.5.0-staging (2026-12-04)

All 1,097 staged source rows and 1,223 published location entries were compared against all ten pages of the supplied floor-plan PDF (REF-024), using exact ordinary booth-code tokens on pages 1, 2, 4, 6 and 10 and a separate Hall 9/10 heading check on page 3. 990 rows have all codes found, 63 have partial or special-location review, 26 have no ordinary code found, 18 have only special/hall-level entries. Of 1,223 location entries, 1,074 ordinary codes appear, 37 ordinary codes do not appear, 110 require special-location manual review, and two are hall-level only. 581 of 618 distinct ordinary directory codes are found. 44 ordinary codes are shared by 529 rows; no automatic merging. Same-page company text signal for 42 rows is not proof of association. Previous targeted crosswalk for 28 commercial records retained. No additional company-to-booth associations certified. All 11 targeted structural checks passed. Prior validations remain intact. Original file fingerprints checked against previously registered SHA-256 values; this does not authenticate the issuer or rights.

M01 full-directory code-level reconciliation register prepared; owner acceptance and unresolved visual/name/identity/source-rights review remain open. The 28-record difference from the secondary claim of 1,125 remains unresolved at row level. M02 schema design may proceed on a staged-data basis after owner approval; no canonical identity promotion, route geometry, operational access assumptions, classifications, raw PDF redistribution or deployment. No application tests executed.
