# Project status and blockers

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

## Status at consolidation
D01–D09 explicitly approved. Owner authorised M00 in the existing repository AhmedYYYA/China; GitHub confirmed private visibility and write access on 4 December 2026. This commit records the approved documentation and scaffolding. No new production software, application tests or deployment. M01 acquisition status is recorded below. Previous versions are historical artifacts, not accepted releases.

| Milestone | Status | Evidence / next step |
|---|---|---|
| M00 | Documentation baseline approved | G01 approved; verify repository commit and branches |
| M01 | Conditionally accepted by owner | 1,097 source rows and 1,223 locations; unresolved identity, visual, source and access verification retained |
| M02 | Conditionally accepted by owner | 44 contracts; 51 tests passed; integration requirements remain open |
| M03 | Conditionally accepted by owner | 37 component checks; actual browser/device and detailed design work remain |
| M04 | Foundation implementation prepared; owner review pending | 39 component/build checks passed; native browser/offline acceptance outstanding |
| M05–M07 | Not started | Integrate workspaces after foundation review |
| M08 | Not run | All AT rows not run; actual device evidence mandatory |
| M09 | Not authorised | Explicit repository and release permissions separate |

## Blocker register
| ID | Blocker | Impact | Resolution |
|---|---|---|---|
| B01 | Complete official directory not acquired/reconciled | Coverage and participation unknown | Obtain original sources, document coverage and provenance |
| B02 | Detailed booth assignments and current maps not validated | Actual visitor routes cannot be verified | Obtain rights-cleared current plan and validate public locations |
| B03 | Event access dates/hours inconsistently reported in discussion | Daily schedule may be invalid | Reconcile original current organiser notices |
| B04 | Prior blank screen and rejected visual designs | No approved production UX | Prototype and physical-device testing |
| B05 | Native iOS/direct file support and persistent storage not independently verified | Offline readiness uncertain | Run physical device and restart/restore tests |
| B06 | Licensing and final dependency versions remain open | Release and implementation choices pending | Owner review before distribution |
| B07 | Asset permissions and storage/package sizes unknown | Distribution constraints | Rights review and storage measurements |
| B08 | Short lead time before reported exhibition | Full feature release may not be feasible | Prioritise verified preview without false completion claim |

G01 approved. M01 conditionally accepted. M02 conditionally accepted by owner; M03 conditionally accepted; M04 engineering review pending. Do not conflate documentation readiness with implementation maturity. No deployment without G06.

## M01 acquisition update — 2026-12-04
Draft package 0.1.0-staging staged on develop. 30 organisations, 23 source-reported booth assignments, 17 references, 124 assertions; 18 in-memory checks passed. Full directory, current map, public hours, source rights and G02 review outstanding. No claim of full M01 completion. No application development, deployment or test execution.

## M01 Phase 2 — 2026-12-04
Version 0.2.0-staging: 1125 secondary listing count arithmetically reconciled, not officially audited; 20 existing record crosswalks and two conflicting labels. 22 source records, 146 assertions, 19 checks passed. Current original directory and floor-plan retrieval blocked; no full import or geometry, no G02 approval, no deployment.

## M01 composite map review — 2026-12-04
User-supplied low-resolution December-dated plan received: ten panel headings inventoried, 9 targeted metadata checks passed. Dataset 0.2.1-staging; original directory and current high-resolution authenticated floor plans remain outstanding. No geometry, booth changes, raw asset redistribution or deployment.

## PDF review — 0.3.0-staging
Owner supplied readable 10-page PDF (SHA-256 38c5458d66384d2314d14a4eeef5450e767d15fff8cec327cfddc4df4e4bb3b9). 27 existing commercial entries visually cross-checked: 17 matching labels, 2 preferred conflict candidates, 7 newly recorded booth candidates, 1 normalised label. 12 structural checks passed. Previous assertions retained; all data remain draft. Page 10 prints 7–10 December 2026 and drawing date 19 November 2026. No independent revision authentication, complete directory, routing approval or raw asset redistribution. No deployment.

## Directory acquisition — 0.4.0-staging
User-supplied 26-page directory explicitly revised 27 November 2026. 1097 source rows extracted; PyMuPDF table and Poppler raw-text methods agree on counts, 26 per-page normalized field digests match after correction of merged/wrapped names. 85 rows have multiple published location entries; 1223 entries in total. 28 fewer rows than the reported 1125 secondary listing; row-by-row difference unresolved. 28 existing commercial source associations with matching published location labels; two institutional entries not separately listed, and two legal-name differences need review. All directory source rows staged separately from 30 prior master records to prevent duplicates. No classifications, geometry, deployment or raw PDF redistribution. 31 directory data checks passed. Complete extraction of this supplied document is not verification of all legal identities or official final attendance. Independent organiser authentication, comprehensive map reconciliation, rights and G02 review remain open.

## M01 full-directory screening — 0.5.0-staging (2026-12-04)

All 1,097 staged source rows and 1,223 published location entries were compared against all ten pages of the supplied floor-plan PDF (REF-024), using exact ordinary booth-code tokens on pages 1, 2, 4, 6 and 10 and a separate Hall 9/10 heading check on page 3. 990 rows have all codes found, 63 have partial or special-location review, 26 have no ordinary code found, 18 have only special/hall-level entries. Of 1,223 location entries, 1,074 ordinary codes appear, 37 ordinary codes do not appear, 110 require special-location manual review, and two are hall-level only. 581 of 618 distinct ordinary directory codes are found. 44 ordinary codes are shared by 529 rows; no automatic merging. Same-page company text signal for 42 rows is not proof of association. Previous targeted crosswalk for 28 commercial records retained. No additional company-to-booth associations certified. All 11 targeted structural checks passed. Prior validations remain intact. Original file fingerprints checked against previously registered SHA-256 values; this does not authenticate the issuer or rights.

M01 full-directory code-level reconciliation register prepared; owner acceptance and unresolved visual/name/identity/source-rights review remain open. The 28-record difference from the secondary claim of 1,125 remains unresolved at row level. M02 schema design may proceed on a staged-data basis after owner approval; no canonical identity promotion, route geometry, operational access assumptions, classifications, raw PDF redistribution or deployment. No application tests executed.

## M02 — 4 December 2026
Owner conditionally accepted M01 (1,097 source rows, 1,223 source locations; all recorded discrepancies remain open) and explicitly authorised M02 on develop only, without deployment. Schema contract 1.0.0 implemented with 44 collections (29 public/staging, 15 private), executable structural and relational validation, M01 migration, guarded public update preview/application, and reproducible data-test runner. In-memory migration retained 1,097 source rows, 1,223 source location labels, 1,223 comparisons, 582 unique map text observations, 30 companies, 30 participations, 30 prior location candidates, 30 candidate crosswalk associations, 25 references, 190 assertions, 11 taxonomy categories and six open review issues. No automatic identity or association promotion. All 51 pure JavaScript tests passed, including generic 10,000-company/50,000-product validation; two interim defects corrected and retested. See tests/m02-results.json. Node file-I/O wrappers, external schema validators, actual browser persistence/IndexedDB transactions, binary file validation, real legacy V1/V2 migration, user interface and application acceptance tests are not executed. M02 technical baseline prepared for G02 review; acceptance pending. No deployment or changes to main.

## M03 design prototype — 4 December 2026

Owner conditionally accepted M02 with all documented integration requirements carried forward, and authorised M03 on develop only, without deployment. Created standalone interactive HTML design prototype 0.1.0-design in prototype/index.html using a reduced, read-only projection of the actual 0.5.0-staging directory (all 1,097 source names, country/region designations, IDs and source-page references; no detailed location index, unverified association, route or map geometry). All 11 taxonomy labels, 25 source titles and derived administrative counts included. No source data changed. Six workspaces, three context modes, Arabic default/English LTR toggle, light/dark/system appearance, numeral/calendar preferences, six-second skippable splash, responsive desktop/tablet/mobile navigation, search/filter/pagination, table/cards, profile tabs, personal administrative checklist, local notes/draft/report preview and local preview export. LocalStorage is prototype-only with explicit memory fallback; no real IndexedDB application or production workflows. 24/24 executed pure/static checks passed with simulated document and storage; actual browser visual layout, accessibility, touch/physical devices and full AT tests remain NOT RUN. Added optional browser review script. G03 owner review pending. No deployment or main branch change.

## M03 refinement — 0.1.1-design · 4 December 2026
Continuation interpreted as further M03 review, not G03 approval or permission for M04. Refined responsive spacing, mobile navigation target size, field labels, search announcement, skip link, splash focus idempotence, print contrast, date persistence and guarded preview-only backup validation/restoration. Corrupt stored local data is preserved pending explicit restore/reset. No source payload changed. 37/37 executed simulated-document/static checks passed. A reconstructed English dashboard layout fixture was rendered in Chromium at four viewport sizes; all fit without horizontal overflow and navigation targets were at least 44px. Full repository HTML browser/device, Arabic visual, accessibility and usability acceptance remain pending. No deployment, no new map/routing, no M04 authorisation.

## M04 — Application foundation · 0.1.0-foundation · 4 December 2026
Owner conditionally accepted M03, retaining the unresolved design/testing items, and explicitly authorised M04 on develop only. Implemented dependency-free ES module foundation against M02 contracts: native IndexedDB version 1 adapter (four snapshot stores; optimistic revision checks and atomic transactions), explicit memory fallback, validated staging boot, separate private settings, JSON package import/export/preview/confirmation, public backup/rollback, administrative source directory projection, and shared portable/web build generator. Both editions generated in memory from unchanged M01 data; portable runtime embeds CSS/JS/data and has no service worker/network calls; web build has local manifest and versioned same-origin shell cache. 23 foundation/memory and 10 pure build/syntax checks passed. Native IndexedDB test attempt used a byte-identical copy of storage module (Git blob 204a20b0efa352760a87dc5ed0377dbe9de052a8); Chromium administrator policy blocked both file and loopback navigation before tests ran. Native persistence, full browser boot, service worker install/offline reload, physical devices and actual Node filesystem build remain NOT RUN. M04 foundation console is separate from M03 prototype; complete six-workspace integration remains later work. Asset binaries, indexed collection-level storage/search and real legacy migration remain outstanding; snapshot storage is an initial engineering choice subject to scale tests. No dependencies installed, no deployment, no changes to source dataset, main or prototype. M04 owner review pending.

## M04 verification and recovery refinement — 0.1.1-foundation
Verified existing M04 commit ddc847215550e576fb6d3a880a7eb6cf7a3c0133 on private develop. Hardened concurrent first boot, snapshot revision/settings integrity, preview validation, storage patch copying, invalidation UI and error reporting. Executed 29 component/memory and 10 build checks in V8; all passed. Portable HTML generated in memory (1,089,551 characters for test build), not measured device footprint. Prior native Chromium IndexedDB attempt remains blocked by administrator navigation policy; no new native browser execution in this pass. M04 review still open. No deployment, source changes, prototype changes or main changes. Initial four-store snapshot storage and dependency-free modules remain engineering choices under review, not final scalability or stack acceptance. Full six-workspace integration, binary assets, indexed collection search, actual legacy migration and browser/device/PWA tests remain outstanding.
