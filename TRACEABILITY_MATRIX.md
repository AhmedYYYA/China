# Requirements traceability matrix

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

Retains the original FR-001–020 / AT-001–020 identifiers and adds FR-021–034 to cover cross-cutting and previously implicit requirements. All tests relate to the proposed new architecture, not historical HTML claims. Each row must acquire implementation file/commit, test artifact, actual result, date, device/dataset version, defect and approval before closure. No code or test execution is claimed in this package.

| Requirement | Decision | Workspace | Acceptance requirement | Test | Status |
|---|---|---|---|---|---|
| FR-001 | D01 | Directory | Complete obtainable public directory; search/filter and unique identities | AT-001 | Not run |
| FR-002 | D01 | Library | All L01–L11 bilingual tags and focused view; full directory remains accessible | AT-002 | Not run |
| FR-003 | D02 | Directory | Adaptive profiles; basic for all, detailed public records where supported | AT-003 | Not run |
| FR-004 | D05 | Core | Multi-exhibition master data and historical records | AT-004 | Not run |
| FR-005 | D03 | Map | Official reference layer and interactive visitor map | AT-005 | Not run |
| FR-006 | D04 | Planner | Manual, automatic and hybrid visitor scheduling | AT-006 | Not run |
| FR-007 | D04 | Planner | Fixed appointments and conflict detection | AT-007 | Not run |
| FR-008 | D04 | Planner | Dynamic replanning and explicit approval | AT-008 | Not run |
| FR-009 | D05 | Knowledge | Quick, structured and detailed capture; save drafts | AT-009 | Not run |
| FR-010 | D05 | Knowledge | Central evidence library and file reuse | AT-010 | Not run |
| FR-011 | D05 | Knowledge | Reusable question bank and answer states | AT-011 | Not run |
| FR-012 | D05/D06 | Governance | Field-level evidence and verification history | AT-012 | Not run |
| FR-013 | D05 | Knowledge | Gaps and follow-ups | AT-013 | Not run |
| FR-014 | D05 | Reports | Eight report types; editable and traceable | AT-014 | Not run |
| FR-015 | D06 | Admin | Staging, validation, conflict and duplicate review, quality centre | AT-015 | Not run |
| FR-016 | D07 | Core | Full Arabic/English, RTL/LTR, numerals and calendar | AT-016 | Not run |
| FR-017 | D08 | Core | Essential field functions offline | AT-017 | Not run |
| FR-018 | D08 | Storage | Backup, restoration, migration and reset | AT-018 | Not run |
| FR-019 | D08 | Build | Single-file standalone build | AT-019 | Not run |
| FR-020 | D08 | Release | Hosted web edition and controlled release | AT-020 | Not run |
| FR-021 | D07 | Core | Six-second skippable splash; no login; static fallback | AT-021 | Not run |
| FR-022 | D07 | Dashboard | Derived administrative KPIs, next visit and context mode | AT-022 | Not run |
| FR-023 | D07 | UX | Six workspaces, global search and device adaptive UX | AT-023 | Not run |
| FR-024 | D03/D06 | Map | Multi-zone public visitor navigation and map revisions | AT-024 | Not run |
| FR-025 | D06/D08 | Storage | Independent public data updates preserve private workspace | AT-025 | Not run |
| FR-026 | D08 | Security | No personal transmission, safe imports and publication | AT-026 | Not run |
| FR-027 | D07/D08 | Core | Performance, accessibility and cross-device targets | AT-027 | Not run |
| FR-028 | D09 | Governance | Evidence-based milestone/defect/release gates | AT-028 | Not run |
| FR-029 | D06 | Admin | Public data provenance, map rights and field-level completeness | AT-029 | Not run |
| FR-030 | D05/D07 | Knowledge | Search across event/company/product/category/date/source/status | AT-030 | Not run |
| FR-031 | D08 | Storage | Visible autosave, offline readiness and quota failure handling | AT-031 | Not run |
| FR-032 | D08 | Build | Central business logic and immutable state | AT-032 | Not run |
| FR-033 | D07 | Identity | Author attribution, branding and report identity | AT-033 | Not run |
| FR-034 | D06 | Admin | Public programme/access and date separation | AT-034 | Not run |

## Original F01–F18 mapping
F01→021,033; F02→022; F03→002; F04→001,003; F05→003,012,029; F06→005,024; F07→006,008; F08→006,007,034; F09→007; F10→006,008,022; F11→009,010; F12→013; F13→014; F14→012,029; F15→015,018,025,031; F16→016; F17→023,027; F18→021,026. UX01–15 covered by AT-023, 009, 016, 021, 027, 031 and relevant workspace tests. Expand into individual executable cases at M02/M03; cross-reference code and artifacts in CI.

## M02 component evidence (not full acceptance)
| Requirement/test | Component evidence | Status |
|---|---|---|
| FR-001/AT-001, FR-004/AT-004 | Source-row and location conservation; identity and participation references | Component tests passed; full AT not run |
| FR-002/AT-002 | Frozen classification code ordering and association evidence checks | Component tests passed; UI not run |
| FR-012/AT-012, FR-029/AT-029 | Source and assertion integrity, map evidence boundaries, review issues | Component tests passed; full verification remains open |
| FR-015/AT-015, FR-018/AT-018, FR-025/AT-025 | Schema validation, deterministic M01 migration, private-preserving update preview and backup | Component tests passed; IndexedDB and full restore not run |
| FR-026/AT-026 | Unsafe input rejection, package scope, source/asset flags | Component tests passed; complete security review not run |
| FR-027/AT-027 | Synthetic 10k/50k validation capacity test | Passed; no device performance benchmark |
| FR-032/AT-032, FR-034/AT-034 | Pure logic tests and date/access integrity | Component tests passed; full AT not run |
Evidence: tests/m02-results.json (51/51), tested on M01 staging dataset 0.5.0 at 3f3e1966da3b5d67882b4631876ba4efd02ec8cb; generated schemas/public-package.schema.json and schemas/private-package.schema.json. All formal AT-001–034 statuses remain NOT RUN until integrated acceptance. No deployment.

## M03 component/design evidence
`prototype/validation.json` records 24/24 actual simulated-document/static tests (boot/skip, directory source conservation and search/filter/views, six workspaces, profile/reference tabs, localisation/theme, generic local checklist and note draft/preview, storage denial and input escaping, source/network boundaries). Relevant FR-001/002/003/009/014/016/021/022/023/026/031/033 components have preliminary evidence only; no full AT is closed. CSS responsive breakpoints inspected statically; browser layout/overflow, keyboard and touch, WCAG audit, physical-device and UX timing remain NOT RUN. `prototype/browser-review.mjs` is an unexecuted optional browser review script. No deployment.

## M03 refinement — 0.1.1-design · 4 December 2026
Continuation interpreted as further M03 review, not G03 approval or permission for M04. Refined responsive spacing, mobile navigation target size, field labels, search announcement, skip link, splash focus idempotence, print contrast, date persistence and guarded preview-only backup validation/restoration. Corrupt stored local data is preserved pending explicit restore/reset. No source payload changed. 37/37 executed simulated-document/static checks passed. A reconstructed English dashboard layout fixture was rendered in Chromium at four viewport sizes; all fit without horizontal overflow and navigation targets were at least 44px. Full repository HTML browser/device, Arabic visual, accessibility and usability acceptance remain pending. No deployment, no new map/routing, no M04 authorisation.

## M04 component evidence
`tests/m04-results.json`: 23 actual pure/controller/memory tests against real M01 staged data. `tests/m04-build-results.json`: 10 generated-artifact structural/syntax checks. Preliminary evidence for validated loading, scope separation, transaction commands, migration, backup and offline build constraints; native transaction and offline acceptance are not established. `tests/m04-browser-review.mjs` is an unexecuted optional browser harness. Full formal AT remains NOT RUN. See docs/M04_ENGINEERING.md.

## M04 verification and recovery refinement — 0.1.1-foundation
Verified existing M04 commit ddc847215550e576fb6d3a880a7eb6cf7a3c0133 on private develop. Hardened concurrent first boot, snapshot revision/settings integrity, preview validation, storage patch copying, invalidation UI and error reporting. Executed 29 component/memory and 10 build checks in V8; all passed. Portable HTML generated in memory (1,089,551 characters for test build), not measured device footprint. Prior native Chromium IndexedDB attempt remains blocked by administrator navigation policy; no new native browser execution in this pass. M04 review still open. No deployment, source changes, prototype changes or main changes. Initial four-store snapshot storage and dependency-free modules remain engineering choices under review, not final scalability or stack acceptance. Full six-workspace integration, binary assets, indexed collection search, actual legacy migration and browser/device/PWA tests remain outstanding.

## M05 component evidence
25/25 checks in tests/m05-results.json: source row conservation, directory search/filter/page/card/table, profiles/source links, six workspaces, localisation/context persistence, data governance and backup/update/rollback, dual builds and no portable remote dependencies. Preliminary component evidence for relevant FR/UX requirements only; no full AT closure. Native browser/device and all formal acceptance tests remain outstanding.

## M06 preliminary component evidence
23 controller checks in tests/m06-results.json; 8 interface/build checks in tests/m06-ui-results.json. Covers generic appointment constraints, checklist and standalone note transactions, revision history, explicit draft recovery, private backup round trip, stale-write rejection, source conservation and build syntax. No full formal AT closure; prior suites not rerun. Native browser and integration acceptance remain pending.

## M05 current-branch regression review
The owner expressly conditionally accepted M04 and requested M05 integration on develop only, without deployment. At the beginning of this review, develop was already at 9ba3ecf7c3d3784d94f5abe31d9aba5a809a19d1 (M06 administrative implementation), with M05 workspaces present. This review does not infer acceptance of M05 or M06 from that repository state, nor modify or revert existing implementation. The historical parent commit could not be fetched independently (404). Re-executed all 20 workspace component checks using current branch source and migrated M01 fixture in simulated document/memory storage, and all five dual-edition build checks separately using current branch modules and CSS. 25/25 passed. No actual native browser, IndexedDB, PWA offline, visual, accessibility or physical-device tests performed. Both editions generated in memory, not deployed. M05 acceptance remains for owner review; outstanding requirements remain unchanged. The existing M06 implementation is retained without additional authorisation or work in this review.

## M06 refinement review — 0.3.1-administrative engineering revision
Owner conditionally accepted M05 and explicitly authorised review/refinement of the existing M06 implementation, on develop only, without deployment. Retained approved requirements and the existing source package. Added semantic validation for imported pending appointment conflicts, event-date bounds, duplicate day plans, blank titles and empty completed standalone notes. Invalid private imports are rejected before writes, with original committed records preserved. Date selection resets an untouched new appointment form only; dirty forms remain intact. Switching to another record or restoring a private backup requires confirmation when unsaved edits exist. Saved drafts reflect committed normalised values; cancelled appointments excluded from completion denominator. No schema shape changes or migration required. Runtime label remains 0.3.0-administrative; 0.3.1 denotes this engineering refinement evidence, not a released application.
31 controller and 8 UI checks actually executed against current migrated M01 data, simulated document and memory adapter; 3 build/syntax checks separately executed in V8. All 42 passed. New evidence in tests/m06-refinement-controller.json, tests/m06-refinement-ui.json, tests/m06-refinement-build.json. Combined request exceeded connector call limit; rerun in separate batches succeeded. No native IndexedDB/browser, physical-device, service-worker offline, accessibility or actual Node filesystem tests. No full earlier regression suites rerun. Scope remains standalone personal administrative appointments/checklists/notes; linked capture, distinct structured/detailed forms, complete evidence handling, scheduling features and other outstanding master requirements are not waived. No new map or identity approvals. M06 owner review remains pending. No deployment, no main changes.

## M07 engineering review — 0.4.0-knowledge
Owner conditionally accepted M06 and authorised M07. Implemented bounded private administrative knowledge management, general Q10 questions/answers, registered reference metadata, gaps/follow-ups, note/revision history, five editable report types and explicit local approval/export/print. 24 controller, 12 simulated UI and four build checks executed successfully (40/40). Actual native browser/IndexedDB/print/PDF/offline acceptance not executed. Other approved question categories, findings, binary evidence, three additional report types, complete final-report scope, redaction/CSV and multi-event switching remain outstanding; no requirement waived. See docs/M07_ENGINEERING.md. No deployment, public source changes or main changes. Owner G04 review pending.

## M08 verification review — 0.4.1-knowledge · 4 December 2026
Owner conditionally accepted M07 and authorised M08 on develop only, no deployment. Baseline 223/223 checks rerun (including separate M03 prototype); candidate interface/build 56/56 after four corrections (three functional/static issues, one stale label). 228 checks represented by unchanged controller/prototype and revised UI/build evidence; overlapping checks, not full AT cases. All 34 audited; Partial 28, Blocked 4, Missing 1, Not authorised 1; 0 full AT closed. Browser navigation blocked by administrator policy in new Chromium origin check, native browser/IndexedDB/offline/device testing still NOT RUN. NO-GO production release. All outstanding scope preserved; no source data changes, no main changes, no deployment. See docs/M08_VERIFICATION.md and tests/m08-acceptance-audit.json.

## M08 Phase 2 — remediation · 0.4.2-knowledge
Owner authorised remediation on private develop only, no deployment. Priority: local transaction integrity, backup-verified private reset, note completion and private report exports. Corrected misleading post-commit reread failure, added exact-current-backup reset and stale revision protection, persistent operation-error status, unsaved reload/exit warnings, guarded download errors, formula-neutralised private report CSV and metadata-only JSON, evidence-linked note completion without invented text. Public dataset and schema shapes unchanged. 33 foundation checks and 116 final targeted checks passed (149 total, overlapping assertions possible); final M06 31, M07 25, M05 25, M06 UI/build 11, M07 UI 17, build/export 7. Foundation checks preceded final note/export changes. Earlier M02/M03 suites not rerun; intermediate reports retained. No native browser/device or filesystem wrapper execution in this phase. All 34 acceptance dispositions retained: 28 partial, 4 blocked, 1 missing, 1 not authorised; 0 formal AT closed. NO-GO production. See docs/M08_PHASE2_REMEDIATION.md. No main or public-data changes; no deployment.

## M08 Phase 2 continuation — 0.4.3-knowledge · 4 December 2026
Existing Phase 2 commit d3a3f4453f429c74b51fd1877e84d071ce7e05ca found at task start and preserved; owner requested remediation on develop only, no deployment. Additional pure personal-history projection filters standalone notes by text, linked registered source, status and event-local recording date range, with 25-record pages, reset filters, invalid-range handling and bilingual labels. Source metadata and notes unchanged by filtering. First boot now uses validated candidate after initial commit rather than redundant read; existing workspace boot reads once; initial read failure never triggers a write. Three new foundation checks, one integrated history UI check and three direct history checks added/executed. Actual current controller checks: M02 51, M04 36, M06 31, M07 25, history 3 = 146. Integrated M05 25, M06 UI/build 11, M07 UI 18, build 4 = 58. All 204 passed in V8 using actual staged fixture, memory storage, simulated document and in-memory generation. Earlier phase2 results retained but not added to this total. No native browser, IndexedDB, offline, print or physical-device execution in this continuation; previous administrator navigation restriction remains. Node filesystem wrappers not executed. History-specific direct checks in JSON evidence are not yet standalone runner cases. All 34 formal acceptance rows remain open: 28 partial, 4 blocked, 1 missing, 1 not authorised. No full functional completion or production readiness claimed. Remaining approved scope preserved. No source data or main changes, no deployment.

## M08 Phase 3 — 0.4.4-knowledge
Owner authorised private develop-only functional gap closure and portable candidate. Reusable reference metadata and long administrative report sections implemented, with source links retained. Generated actual single-file engineering candidate at review/m08-phase3/portable.html; 206/206 executed checks (146 controller, 60 UI/build) in memory/simulated document. No native browser or physical-device execution, no formal acceptance closure. No binary attachment, three additional report templates, full capture differentiation or other outstanding requirements waived. NO-GO production; no main/source-data changes or deployment. See docs/M08_PHASE3_REVIEW.md and updated acceptance register.

## M09 increment 1 — 1.0.0-rc.2
Implemented manual reviewed-excerpt export and protected section editing; 209/209 executed controller and simulated UI/build checks. Source package unchanged; publication rights unresolved. All 34 acceptance requirements remain open (29 partial, 4 blocked, 1 missing). Native browser/device tests not run. NO-GO final release. Develop only; main, gh-pages and Render unchanged. See docs/M09_ACCEPTANCE.md.

## M09 Phase 2 — 1.0.0-rc.3
Private PDF/PNG/JPEG attachments, byte validation, reuse, local download and backup/restore implemented; manual excerpt export and prior hosted local import/resume integrated. 232/232 executed controller, simulated UI/build and hosted checks. No new source data or private files embedded. 34 acceptance requirements retained, 29 partial, 4 blocked, 1 missing, 0 closed. Native browser/device/offline and full acceptance outstanding. Develop only; main, gh-pages and Render unchanged. See docs/M09_PHASE2_FUNCTIONAL.md.

## M09 functional gap closure — 1.0.0-rc.4
Selective attachment unlink/delete with shared-file retention, and all eight local report template entry points implemented. 240/240 executed checks (160 controller, 63 simulated interface/build, 17 hosted candidate); native browser and formal acceptance pending. No new source data embedded in hosted shell, no inferred product or classification records. 29 partial, 4 blocked, 1 missing; 0 formal AT closed. Main, gh-pages and Render unchanged. See docs/M09_PHASE3_FUNCTIONAL.md.

## M09 Phase 4 — 1.0.0-rc.5
Completed note reopen, confirmed unlinked draft deletion, previous private workspace session checkpoint/export/undo. 248/248 executed checks: 166 controllers, 65 simulated interface/build, 17 hosted. No native browser or persistent crash recovery tested. Existing data and release gates retained. 29 partial, 4 blocked, 1 missing, 0 formal requirements accepted. Develop only; no deployment. See docs/M09_PHASE4_FUNCTIONAL.md.

## M09 Phase 5 — 1.0.0-rc.6
Atomic previous-workspace recovery checkpoint via optional existing IndexedDB metadata key; explicit unfinished note recovery copy; advanced capture-mode/linked-evidence history filters. 259/259 executed checks: 172 controllers, 67 simulated UI/build, 20 hosted. Chromium native navigation blocked by administrator; no native IndexedDB or offline acceptance claimed. Checkpoint valid until next successful write; recovery text explicitly saved, not automatic journaling. 29 partial, 4 blocked, 1 missing, 0 formal AT closed. Develop only; no deployment. See docs/M09_PHASE5_FUNCTIONAL.md.

## M09 Phase 6 — 1.0.0-rc.7
Differentiated standalone administrative capture, opt-in debounced local note recovery, extended final administrative report, keyboard focus/Escape and responsive CSS improvements. 266/266 executed checks (176 controllers, 69 simulated interface/build, 21 hosted). Native Chromium blocked before workflow testing. Source/spec blobs unchanged. 29 partial, 4 blocked, 1 missing; 0 formal acceptance requirements closed. Develop only; no deployment. See docs/M09_PHASE6_FUNCTIONAL.md.

## M09 Phase 7 — 1.0.0-rc.8
Personal administrative appointment-linked notes, prefilled capture, recovery, history and report integration. 269/269 executed checks (180 controllers, 70 simulated interface/build, 19 hosted). All 34 requirements reviewed; 29 partial, 4 blocked, 1 missing, 0 formal acceptance closed. No native browser tests in this increment. Protected data unchanged. Develop only, no deployment. See docs/M09_PHASE7_FUNCTIONAL.md.

## M09 Phase 8 — 1.0.0-rc.9
Completed/cancelled administrative appointment documentation, manual copy to unsaved form, revision-guarded checklist correction/removal and meeting reports containing linked notes. 275/275 consolidated checks: 183 controllers, 72 simulated UI/build, 20 hosted. Executable local Playwright runner and private local build helper added; native navigation blocked, zero native acceptance passes. 29 partial, 4 blocked, 1 missing; 0 formal requirements closed. Source and approved requirements/design protected by Git hashes. Develop only; no deployment. See docs/M09_PHASE8_FUNCTIONAL.md.

## M09 Phase 9 — 1.0.0-rc.10
Personal administrative appointment comparison and explicit approval; FR-008 partial only. 282/282 current checks, 47/47 historical checks separately. All 34 original acceptance criteria individually audited; 30 partial, 4 blocked, none missing, none closed. Native runner version updated but no native acceptance rerun; prior policy block unresolved. Protected data/design/master hashes unchanged. Develop only; NO-GO. See docs/M09_PHASE9_FUNCTIONAL.md.
