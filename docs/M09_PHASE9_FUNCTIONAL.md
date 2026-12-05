# M09 Phase 9 — RC10

Base 0eb947f489d9a43ecec46b0ffa052a138b846c5c. Develop only; no deployment.

## Changes
Personal administrative pending appointment editing now previews the current saved record and proposed manually entered change. Reject/decline performs no write; approval revalidates current revision, status, general appointment scope, duration and existing pending overlap rule. Other records and completed history are preserved. Legacy direct-save API remains for compatibility; the compare-and-approve command is guarded, not a universal enforcement claim. A proposal is session-only, invalidated by subsequent form input; no automatic route, exhibitor schedule, selection, map or military assessment added. The full FR-008 is partial, not closed.

## Tests
282/282 current candidate checks: 185 controller, 73 simulated interface/build, 24 hosted integration. 47/47 historical checks separately: 37 M03 smoke, 10 M04 build. Total 329 checks, zero final failures. The first two historical harness attempts failed to load a dependency; corrected the test harness imports and reran successfully. Executed extracted functions in V8 with simulated DOM/memory storage; not native browser or physical-device verification. Native runner and local build helper version strings updated for RC10; native runner not rerun in this increment. Prior RC9 administrator block remains open. No new native evidence or claim of universal offline operation.

## Acceptance
All 34 original criteria copied into per-requirement audit entries, with evidence and outstanding gap. 30 partial, 4 blocked, 0 missing, 0 closed; FR-008 now partial due only to manual personal appointment comparison. Owner approvals remain pending. 32 protected blob hashes unchanged. Source redistribution unresolved; hosted candidate contains no source directory, map or company records. Do not redistribute staged portable dataset. Repository history may already expose previously committed source material; Pages status does not resolve rights.

## Individual dispositions
| Requirement | Status | Outstanding gap |
|---|---|---|
| FR-001 | Partial | Unique canonical identity and authoritative coverage statement not established; staged rows are not verified attendance. |
| FR-002 | Partial | Baseline labels retained; approved multi-tag and focused associations incomplete. |
| FR-003 | Partial | Basic source profiles retained; reviewed enrichment, identity and portfolio distinction incomplete. |
| FR-004 | Partial | Two-event switching and isolation not demonstrated. |
| FR-005 | Blocked | Rights-cleared interactive maps, verified geometry and native map acceptance unavailable. |
| FR-006 | Partial | Manual personal appointment comparison added; full hybrid visitor scheduling, fixed visit handling and feasibility acceptance remain open. |
| FR-007 | Partial | Approval revalidates current pending personal appointment and existing overlap rules; access windows and complete feasibility not established. |
| FR-008 | Partial | Personal pending appointment original/proposed comparison, reject without mutation and explicit approval tested. Full dynamic replanning, new-stop handling and manual position acceptance are not implemented. |
| FR-009 | Partial | Prior general appointment-linked notes and three modes retained; native reopen and remaining linked capture cases unverified. |
| FR-010 | Partial | Prior attachment reuse, metadata, byte restoration and unsafe-content rejection tests retained; full native persistence acceptance unverified. |
| FR-011 | Partial | General Q10 only; full Q01–Q10 independent assignment/answer acceptance incomplete. |
| FR-012 | Partial | Source references and audit history retained; competing assertions and reviewed correction workflow incomplete. |
| FR-013 | Partial | General gap lifecycle retained; event/due-date filtering acceptance incomplete. |
| FR-014 | Partial | Eight report templates and linked administrative content retained; all approved content, native print and privacy acceptance incomplete. |
| FR-015 | Partial | Import validation, preview summaries and rollback retained; full field-level conflict approval incomplete. |
| FR-016 | Partial | Arabic/English and theme simulation passes; comprehensive native label, direction and accessibility verification outstanding. |
| FR-017 | Blocked | Previous environment policy blocked local file and loopback browser navigation; RC10 native execution not attempted. Runner version updated only. |
| FR-018 | Partial | Controller backup and restoration tested; clean native instance, asset persistence and physical-device recovery not accepted. |
| FR-019 | Partial | Deterministic portable build checks pass; native file:// supported-browser and physical-device matrix outstanding. |
| FR-020 | Partial | Build evidence retained; CI, deployment rollback, publication and owner release approvals outstanding. |
| FR-021 | Partial | Simulated splash, skip and no-script behavior tested; actual timing and native failure accessibility outstanding. |
| FR-022 | Partial | Existing administrative metrics retained; complete context and date/denominator acceptance incomplete. |
| FR-023 | Partial | Current form comparison and rejection paths tested in simulated interface; actual keyboard/device usability and owner approval outstanding. |
| FR-024 | Blocked | Rights-cleared multi-zone map and verified transfer/revision behavior unavailable. |
| FR-025 | Partial | Stale edit approval rejection and preservation of other records tested; full native dataset-update/rollback acceptance incomplete. |
| FR-026 | Partial | Static dependency/CSP checks and existing escape/export tests retained; real network, complete security and distribution audit outstanding. |
| FR-027 | Blocked | Native test runner prepared in RC9, updated for RC10; physical-device, contrast, performance and keyboard acceptance outstanding. |
| FR-028 | Partial | All 34 original criteria explicitly recorded below; mandatory gates and owner acceptance unmet. |
| FR-029 | Partial | 32 protected Git blob hashes unchanged, empty hosted source seed verified; redistribution clearance unresolved. |
| FR-030 | Partial | Existing history search and linked administrative retrieval retained; all cross-entity field/filter tests incomplete. |
| FR-031 | Partial | Existing recovery and storage fault tests retained; native interrupted-session and other form recovery incomplete. |
| FR-032 | Partial | Deterministic build and prior schema checks pass; complete dependency review, native migration and architecture acceptance incomplete. |
| FR-033 | Partial | Existing attribution and slogan unchanged; distribution metadata and native visual/print acceptance incomplete. |
| FR-034 | Partial | Staged event dates/time zone retained; visitor access windows and conflicting official access sources not verified. |

Final release NO-GO. No branch promotion, deployment, or source publication authorised or performed.
