# M08 Phase 2 — Remediation and Functional Completion (increment)
**Candidate:** 0.4.2-knowledge · **Base:** 3818ae221468b890cf6723d5dd467361a67039ca · **Dataset:** 0.5.0-staging  
**Disposition:** NO-GO for production; functional completion remains open.

## Implemented and tested
| Area | Change | Requirement |
|---|---|---|
| Transaction integrity | A validated candidate becomes controller state only when storage commit returns expected revision. No redundant post-commit read can incorrectly turn successful write into reported failure. Subsequent writes still use revision CAS. Different embedded/stored event IDs fail safely. | FR-017/018/025/031/032 |
| Scoped recovery | Export private JSON, select that exact current file, explicitly confirm private reset, restore through existing validated backup path. Reset only clears private records/preferences; current public package and rollback snapshot remain. Stale backups and stale writers rejected. | FR-018/025 |
| Documentation | Complete existing standalone note when linked evidence or answers exist even without summary/observation; no invented text. General question activation command rejects non-general categories. | FR-009/010/011 |
| Report exports | Private selected-report CSV with UTF-8 BOM, quoted cells and formula-prefix neutralisation; JSON metadata-only option omits title/text/IDs/source IDs/author details, restricts report type to known administrative values. Metadata can still be private. Unsaved section changes block export. | FR-014/026 |
| Usability | Persistent last-operation error status; dirty reload confirmation and beforeunload warning; guarded download handling and explicit check-saved-file instruction. | FR-031 |
| Build | Both editions generated in memory, compile, preserve source package and CSP/no-script fallback; deterministic same-input output. | FR-019/032 |

## Executed evidence
- tests/m08-phase2-controller.json: 33 M04 foundation, 31 M06, 24 M07 and 2 export checks passed during initial refinement.
- tests/m08-phase2-ui-build.json: 57 initial integrated interface/build checks passed.
- tests/m08-phase2-final-results.json: final 25 M05, 11 M06 UI/build, 17 M07 UI, 31 M06, 25 M07, 7 build/export = 116 passed. Together with 33 foundation checks from the preceding refinement (same core, final change only note/export logic), 149 checks represented. Do not add all intermediate checks or historical totals; overlapping assertions are not distinct acceptance tests.
- Execution in V8 with actual migrated source fixture, memory adapter, simulated DOM and download/print, in-memory build. Actual IndexedDB, PWA, file startup, print, physical devices and Node filesystem wrappers not run. Prior browser navigation restriction remains recorded; no fresh attempt claimed.
- Local reproduction: node scripts/test-m08.mjs; node scripts/build-m07.mjs. Pure export/build checks also recorded as named evidence; not all standalone check snippets integrated into runner.

## Updated acceptance register
All 34 rows retained in tests/m08-acceptance-audit.json; Phase 2 evidence annotations added for affected requirements. No formal closure: 28 partial, 4 blocked, 1 missing, 1 not authorised. Original baseline and approved requirements unchanged.

## Remaining blockers and engineering decisions
Exact matching backup (including JSON property order) is a deliberate conservative reset safeguard; re-export if mismatched. Reset requires a file, not merely a download request. No automatic local encryption or anonymisation; private export is explicit. Metadata-only is omission of content, not selective redaction. CSV is selected administrative report only. Beforeunload warning is browser-dependent and does not persist unsaved forms. No new binary attachment, migration, map, scheduling, additional report-template, full search, multi-event or source-approval functionality implemented. Full capture differentiation, actual native storage/offline/device tests, security/accessibility review and full formal acceptance remain open. No approved requirement waived. No deployment, source changes or main changes.


## M08 Phase 2 continuation — 0.4.3-knowledge · 4 December 2026
Existing Phase 2 commit d3a3f4453f429c74b51fd1877e84d071ce7e05ca found at task start and preserved; owner requested remediation on develop only, no deployment. Additional pure personal-history projection filters standalone notes by text, linked registered source, status and event-local recording date range, with 25-record pages, reset filters, invalid-range handling and bilingual labels. Source metadata and notes unchanged by filtering. First boot now uses validated candidate after initial commit rather than redundant read; existing workspace boot reads once; initial read failure never triggers a write. Three new foundation checks, one integrated history UI check and three direct history checks added/executed. Actual current controller checks: M02 51, M04 36, M06 31, M07 25, history 3 = 146. Integrated M05 25, M06 UI/build 11, M07 UI 18, build 4 = 58. All 204 passed in V8 using actual staged fixture, memory storage, simulated document and in-memory generation. Earlier phase2 results retained but not added to this total. No native browser, IndexedDB, offline, print or physical-device execution in this continuation; previous administrator navigation restriction remains. Node filesystem wrappers not executed. History-specific direct checks in JSON evidence are not yet standalone runner cases. All 34 formal acceptance rows remain open: 28 partial, 4 blocked, 1 missing, 1 not authorised. No full functional completion or production readiness claimed. Remaining approved scope preserved. No source data or main changes, no deployment.
