# M08 — System verification and integration testing
**Date:** 4 December 2026 · **Candidate:** 0.4.1-knowledge (engineering only)  
**Tested base:** d535c9e5c9f335e057f76a00d5f39ef72223a778 · **Dataset:** 0.5.0-staging  
**Disposition:** NO-GO for production release; no deployment authorised.

## Owner authority and scope
M07 conditionally accepted by owner, with all outstanding requirements preserved. M08 regression, defect correction and release-readiness review authorised on private develop only. Main must remain 444bac0bca43173fefe199545185922151445db8. No deployment, hosting, CI workflow changes, publication, real visitor data changes or requirement waivers. G04/G05 not closed; G06 not authorised.

## Executed consolidated verification
On the unmodified baseline, actual V8 execution of extracted suite functions using the migrated M01 fixture, memory storage and simulated document: M02 51, M04 controller 29, M06 controller 31, M07 controller 24 (135/135). Then M05 25, M06 UI/build 11, M07 UI 12, M03 retained prototype 37 and current-build 3 (88/88). Baseline total 223/223, with overlapping assertions and separate prototype scope. On revised candidate: M05 25, M06 UI/build 11, M07 UI 14, candidate build 6 (56/56). Controller modules/schema and retained prototype are unchanged; combining the 135 controller, 37 prototype and 56 revised interface/build results gives 228 passing checks, not 228 distinct end-to-end tests. Historical M04 engineering-shell build suite and other historical wrappers were not separately rerun. No Node filesystem wrappers executed. Candidate source blobs and exact tests recorded in machine-readable results.

## Defects corrected (candidate regression passed)
- M08-001, medium: inline report styles inconsistent with web CSP style-src self. Replaced with existing profile-text class; source/static validation and simulated report check passed. Real CSP enforcement not tested.
- M08-002, medium: selected report could print/export committed text while unsaved section edits existed. Block print/export with bilingual warning until saved or explicitly discarded. Added discard action with confirmation. Simulated regression includes declined discard and committed text preservation.
- M08-003, medium: no-JS fallback was inside inert shell. Added independent noscript content outside shell in both editions; structural checks passed. Browser/assistive technology review pending.
- M08-004, low: stale M06/M07 UI/build labels. Updated candidate labels to M08 and runtime 0.4.1-knowledge, not production release.

## Browser verification blocker
Local Chromium via Playwright attempted file:///mnt/data/m08-origin-test.html and isolated synthetic https://m08.invalid/ (intercepted fixture, no hosting or publication). Both failed at navigation with net::ERR_BLOCKED_BY_ADMINISTRATOR. These are environment checks, not execution of the private application. Native IndexedDB transactions, actual file:// startup, service worker install/offline reload, real print/export, actual browser CSP, layout/accessibility, iOS/Android device testing remain NOT RUN. No bypass attempted.

## 34 acceptance requirements
Status is an engineering audit disposition, not acceptance. Partial = limited implementation/component evidence, remaining criteria open. Blocked = environmental/source prerequisite prevents complete validation; missing = absent core workflow; not authorised = publication gate withheld. All full AT cases remain unclosed.

| FR/AT | Disposition | Implementation references (under src/ or schemas/ unless otherwise noted) | Evidence suite | Remaining acceptance gap |
|---|---|---|---|---|
| FR-001/AT-001 | Partial | exhibition.mjs; workspaces.mjs; m02-contract.mjs | M02/M05 | 1,097 staged rows preserved/searchable; unique canonical identities and official completeness not established. |
| FR-002/AT-002 | Partial | workspaces.mjs; m02-contract.mjs | M02/M05 | Eleven bilingual taxonomy labels and directory access; approved full focused-view associations and multi-tag acceptance not established. |
| FR-003/AT-003 | Partial | exhibition.mjs; workspaces.mjs | M05 | Source profiles with tabs and explicit unknowns; enriched profile and identity approval incomplete. |
| FR-004/AT-004 | Partial | m02-contract.mjs; administrative.mjs; foundation.mjs | M02/M07 | Event IDs and local history retained; two-event switching/isolation not demonstrated. |
| FR-005/AT-005 | Blocked | workspaces.mjs; M01 data | M05 | Reference status displayed; rights-cleared interactive map and full map acceptance unavailable. |
| FR-006/AT-006 | Partial | administrative.mjs; workspaces.mjs | M06 | Standalone personal appointments/checklists only; complete manual/automatic/hybrid workflow not implemented. |
| FR-007/AT-007 | Partial | administrative.mjs; m02-contract.mjs | M06 | Adjacent/overlapping appointment and cancellation constraints tested; confirmed access hours and complete feasibility acceptance open. |
| FR-008/AT-008 | Missing | administrative.mjs | None | Dynamic proposal comparison and approval workflow not implemented. |
| FR-009/AT-009 | Partial | administrative.mjs; workspaces.mjs | M06/M07 | Saved local drafts and three mode labels; differentiated forms, linked context, attachment and native reopen acceptance open. |
| FR-010/AT-010 | Partial | administrative.mjs; foundation.mjs | M07 | Reference metadata links only; binary evidence, reuse and byte restoration not implemented. |
| FR-011/AT-011 | Partial | administrative.mjs; workspaces.mjs | M07 | General Q10 reusable questions/independent answers; other approved question categories and comprehensive search open. |
| FR-012/AT-012 | Partial | m02-contract.mjs; administrative.mjs | M02/M07 | Source references and local revisions; competing field assertions and reviewer-approved correction workflow incomplete. |
| FR-013/AT-013 | Partial | administrative.mjs; workspaces.mjs | M07 | General gaps, status transitions, closure reason and follow-up tested; event/date filtering not demonstrated. |
| FR-014/AT-014 | Partial | administrative.mjs; workspaces.mjs | M07/candidate | Five editable administrative templates with source metadata; three templates, redaction and real print/PDF acceptance outstanding. |
| FR-015/AT-015 | Partial | m02-contract.mjs; foundation.mjs; workspaces.mjs | M02/M04/M05 | Validation, review summaries and rollback; full field-level duplicate/conflict resolution and approval not demonstrated. |
| FR-016/AT-016 | Partial | workspaces.mjs | M05/M07 | Language/theme/preferences exercised; untranslated enums/messages and actual UI accessibility review remain. |
| FR-017/AT-017 | Blocked | build.mjs; storage.mjs | candidate build | Offline structures present; file and isolated HTTPS browser navigation blocked; native offline workflow not tested. |
| FR-018/AT-018 | Partial | foundation.mjs; m02-contract.mjs | M02/M04/M07 | JSON backup and restore tested in memory; binary restoration, legacy migration, scoped reset and native recovery not accepted. |
| FR-019/AT-019 | Partial | build.mjs; build-m05.mjs | candidate build | One portable HTML generated, syntax and static dependencies checked; actual file:// and supported-device tests blocked. |
| FR-020/AT-020 | Not authorised | build.mjs; build-m05.mjs | candidate build | Web edition generated in memory; hosting/CI/distribution and deployed rollback not authorised or verified. |
| FR-021/AT-021 | Partial | workspaces.mjs; build-m05.mjs | M03/M05/candidate build | Six-second timer/skip in simulation, no login, no-script fallback outside inert shell; actual timing and failure accessibility untested. |
| FR-022/AT-022 | Partial | workspaces.mjs; exhibition.mjs | M05/M06 | Source counts and contexts; complete next-visit metrics and all denominator/date acceptance not demonstrated. |
| FR-023/AT-023 | Partial | workspaces.mjs; workspaces.css | M03/M05/M07 | Six workspaces and general search, card/table layouts; actual keyboard/device/usability and map mode acceptance open. |
| FR-024/AT-024 | Blocked | workspaces.mjs; M01 data | None | No verified map geometry or multi-zone navigation/revision acceptance. |
| FR-025/AT-025 | Partial | foundation.mjs; m02-contract.mjs | M02/M04/M05 | Memory tests preserve private workspace on public update and rollback; native transaction acceptance not established. |
| FR-026/AT-026 | Partial | build.mjs; m02-contract.mjs; workspaces.mjs | M02/M04/M07/candidate | CSP and escaping checks, local export and scope isolation; real network logs, CSV and security audit outstanding. |
| FR-027/AT-027 | Blocked | workspaces.css; m02-contract.mjs | M02/M03 | Synthetic capacity and simulated interface evidence; native device, accessibility, contrast and performance acceptance not executed. |
| FR-028/AT-028 | Partial | TRACEABILITY_MATRIX.md; docs/M08_VERIFICATION.md | M08 audit | All 34 audited; evidence/defect gates tracked; formal acceptance and owner release decision remain open. |
| FR-029/AT-029 | Partial | m02-contract.mjs; M01 data; workspaces.mjs | M02/M05 | Original source IDs, pages and uncertainty maintained; source rights, completeness and claim-level verification unresolved. |
| FR-030/AT-030 | Partial | workspaces.mjs; administrative.mjs | M05/M07 | Directory and local-note text/event/date search; cross-entity and advanced filters incomplete. |
| FR-031/AT-031 | Partial | storage.mjs; workspaces.mjs | M04/M06/M07 | Memory fallback and revision checks tested; unsaved forms session-only; native quota and interrupted-save recovery not demonstrated. |
| FR-032/AT-032 | Partial | foundation.mjs; administrative.mjs; build.mjs | M02/M04/M06/M07/candidate build | Shared pure functions, copying and deterministic in-memory builds; full architectural and real filesystem/legacy migration acceptance incomplete. |
| FR-033/AT-033 | Partial | build-m05.mjs; workspaces.mjs; administrative.mjs | M03/M05/M07/candidate build | Attribution and slogan retained in UI/report source; complete distribution metadata and actual visual/print acceptance open. |
| FR-034/AT-034 | Partial | m02-contract.mjs; exhibition.mjs; administrative.mjs | M02/M06/M07 | Event dates and local time zone preserved; daily report event-local date logic; actual visitor access and confirmed programme unresolved. |

Counts: {"Partial":28,"Blocked":4,"Missing":1,"Not authorised":1}; full AT passed/closed 0 of 34. A requirement marked partial is not counted as a passed acceptance test. Evidence suite links:
- M02: tests/m08-controller-results.json:suites.M02
- M03: tests/m08-ui-build-results.json:suites.M03 (separate retained prototype)
- M04: tests/m08-controller-results.json:suites.M04
- M05: tests/m08-candidate-results.json:suites.M05
- M06: tests/m08-controller-results.json:suites.M06; tests/m08-candidate-results.json:suites.M06UI
- M07: tests/m08-controller-results.json:suites.M07; tests/m08-candidate-results.json:suites.M07UI
- candidate: tests/m08-candidate-results.json:suites.candidateBuild

## Release blockers and priorities
| ID | Priority | Condition before release |
|---|---|---|
| B01 | Critical gate | Actual native browser/storage/offline tests, including clean restore and iPhone/iPad offline, must be performed in an authorised environment. |
| B02 | High | Resolve official source completeness, canonical identity and rights/verification gaps; do not present staged records as final attendance. |
| B03 | High | Remaining mandatory requirements (including incomplete capture, binary evidence, reporting, multi-event, search, review workflow) need acceptance evidence or explicit reduced-scope owner decision. |
| B04 | High | Actual accessibility, security, privacy and performance review, including keyboard, contrast and device benchmarks. |
| B05 | High | Full approved scheduling/map acceptance remains open; no fabricated routes or unsupported location claims. |
| B06 | High | G03 outstanding design requirements, G04 functional review, G05 formal test evidence, G06 separate publication authority. |

## Reproduction
From private checkout use `node scripts/test-m08.mjs` to run the listed original Node wrappers serially; this wrapper is provided but was not executed here. `node scripts/build-m07.mjs` builds both current editions locally using updated shared modules; output directory remains dist-m07. Do not deploy or commit private backups. Build-ID label is an engineering choice. The report does not assign numerical QA scores: mandatory evidence is missing, so a weighted readiness score would be unsupported. No full release or preview distribution is authorised by M08.

## M08 Phase 2 — remediation · 0.4.2-knowledge
Owner authorised remediation on private develop only, no deployment. Priority: local transaction integrity, backup-verified private reset, note completion and private report exports. Corrected misleading post-commit reread failure, added exact-current-backup reset and stale revision protection, persistent operation-error status, unsaved reload/exit warnings, guarded download errors, formula-neutralised private report CSV and metadata-only JSON, evidence-linked note completion without invented text. Public dataset and schema shapes unchanged. 33 foundation checks and 116 final targeted checks passed (149 total, overlapping assertions possible); final M06 31, M07 25, M05 25, M06 UI/build 11, M07 UI 17, build/export 7. Foundation checks preceded final note/export changes. Earlier M02/M03 suites not rerun; intermediate reports retained. No native browser/device or filesystem wrapper execution in this phase. All 34 acceptance dispositions retained: 28 partial, 4 blocked, 1 missing, 1 not authorised; 0 formal AT closed. NO-GO production. See docs/M08_PHASE2_REMEDIATION.md. No main or public-data changes; no deployment.

## M08 Phase 3 — 0.4.4-knowledge
Owner authorised private develop-only functional gap closure and portable candidate. Reusable reference metadata and long administrative report sections implemented, with source links retained. Generated actual single-file engineering candidate at review/m08-phase3/portable.html; 206/206 executed checks (146 controller, 60 UI/build) in memory/simulated document. No native browser or physical-device execution, no formal acceptance closure. No binary attachment, three additional report templates, full capture differentiation or other outstanding requirements waived. NO-GO production; no main/source-data changes or deployment. See docs/M08_PHASE3_REVIEW.md and updated acceptance register.
