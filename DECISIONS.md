# Decision register

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

The owner retains final approval authority. The owner explicitly approved all nine decisions, including final ratification of D02, and authorised documentation-only M00 initialisation in AhmedYYYA/China after private visibility was verified. This does not authorise deployment, approve final mockups or certify implementation.

| ID | Decision | Status | Binding outcome |
|---|---|---|---|
| D01 | Database scope C | Approved | Complete obtainable public directory, dedicated L01–L11 filter; no invented entries. |
| D02 | Adaptive depth C | Approved | Basic profiles for all; enriched relevant profiles; expand any record. |
| D03 | Hybrid mapping C | Approved | Official map reference plus verified interactive public visitor features. |
| D04 | Hybrid planning C | Approved | Manual, automatic and hybrid visitor scheduling; owner controls proposals. |
| D05 | Integrated knowledge management C | Approved | Adaptive capture, linked evidence, questions, verification, reporting and multi-event history. |
| D06 | Integrated data governance C | Approved | Staging, independent packages, field provenance, verification, duplicate review and revisions. |
| D07 | Adaptive executive and field workspace C | Approved | Six main workspaces, three contexts, bilingual responsive design. |
| D08 | Modular dual-edition C | Approved | Shared source, hosted offline-capable web edition and portable single-file edition; local private data. |
| D09 | Controlled engineering and acceptance C | Approved | Milestones, independent role responsibilities, traceable tests, owner release gates. |

## Decision precedence
Newer explicit owner decisions supersede earlier conflicting ones. The old single-file-only development mandate is superseded by D08, but its offline guarantees still apply to the portable build. Six seconds (within the original 5–10 second window) with immediate skip supersedes the original seven-second target. No login supersedes earlier password discussion. Six main workspaces supersede the legacy fourteen-menu layout; retain functionality through subviews. The approved visual direction is not final high-fidelity design acceptance. D09 Option C was approved by name in the conversation even though its original option text was truncated; the roadmap and gates preceding that option define its scope.

## Additional decisions to record before implementation
- O01: D02 ratified; existing repository `AhmedYYYA/China` selected; private visibility verified; M00 documentation/scaffolding authorised. Licensing and dependency choices remain open. Deployment is not authorised.
- O02: Approve final wireframes and high-fidelity prototypes at G03; prior interface designs were rejected.
- O03: Confirm actual event dates, access days, opening hours, official directory and map revision through original sources before using them for live planning.
- O04: Confirm build tooling and device/storage compatibility; agree reference devices, measured performance targets, attachment limits and import package sizes.
- O05: Decide distribution rights for each map, brochure and photograph. Publicly accessible does not imply redistributable.
- O06: Decide whether any future online collaboration, accounts or cloud backups are required. None are included initially.

Change requests must record ID, reason, impacted requirements, data/security implications, test updates, owner decision and date. Never silently reinterpret a frozen decision. All numerical targets below are proposed engineering acceptance baselines unless a specific decision fixed them.

## Milestone authorisation — 4 December 2026
Owner conditionally accepted M01 with documented unresolved discrepancies and authorised M02 on develop only, no deployment. This does not approve canonical identity promotion, map/access verification, redistribution, final design or application release. M02 implementation choices (schema 1.0.0, pure ECMAScript validation and separate staging/public/private contracts) are recorded for G02 review. D01–D09 remain unchanged.

## M03 authorisation — 4 December 2026
Owner conditionally accepted M02 with outstanding integration work preserved and authorised a professional high-fidelity responsive prototype, using actual available data where appropriate, on develop only; no deployment. Proposed visual composition, single-file design preview and prototype-only local persistence are submitted for G03 review, not changes to D01–D09 or the final technical stack.

## M04 authorisation — 4 December 2026
Owner conditionally accepted M03 and authorised application foundation on develop only, no deployment. Existing D01–D09 remain binding. Dependency-free modular ECMAScript and snapshot IndexedDB storage are provisional implementation choices, not a ratification or removal of proposed React/TypeScript/Vite stack, full indexed entity storage, or final UX. Browser, dependency and scale acceptance remain open.

## M05 authorisation
Owner conditionally accepted M04 with documented storage and browser testing requirements and authorised M05 only on develop. No deployment. Integration choices: reuse M03 CSS and M04 controller, separate M05 build entry preserving M03/M04; no change to D01–D09 or release gate. Remaining workflows and verification requirements retained.

## M06 authorisation
Owner conditionally accepted M05 and authorised M06 personal administrative scheduling, appointments, checklists, completion and note capture on develop only, no deployment. Engineering choice: optional DayPlan administrativeChecklist instead of a new mandatory collection; existing standalone VisitRecord and Appointment entities; explicit saved drafts, not automatic persistence of every keystroke. Approved requirements remain recorded, and outstanding broader workflows are not waived.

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
