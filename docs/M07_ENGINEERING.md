# M07 — Knowledge Management & Reporting
Version 0.4.0-knowledge. Private development only.

Owner conditionally accepted M06 with outstanding requirements carried forward and authorised M07 on develop only, no deployment.

## Implemented scope
- Pure private knowledge commands in src/modules/administrative.mjs, integrated into createFoundation through validated revision-controlled storage; existing public dataset and schema shapes unchanged.
- Knowledge Centre tabs: Capture, Questions, References, Follow-up, History, Reports. Existing M06 draft capture retained. Unsaved form fields persist in session during navigation. Explicit save required for durability; backup restore requests confirmation for unsaved edits.
- Reusable general Q10 administrative questions, active/inactive state, independent answer records with unanswered/partial/answered/requires_verification states, optional registered source and saved draft association. Answer claims remain unverified. Completed notes cannot receive new links or answer changes.
- Source-reference metadata links with registered source IDs, note IDs, local evidence IDs and unverified status. No binary attachment or redistribution permission inference. Source titles are not factual verification.
- General administrative gaps with personal priority, owner, due date, status transitions and required closure reason; linked private follow-up tasks with owner/due date/status. No automatic external correspondence.
- Searchable saved-note history by text, identifier, date and event; latest 100 revision entries displayed. Existing event IDs preserved; multi-event switching is not implemented.
- Five editable administrative report templates: daily (event-local date), meeting, gap, executive summary, final exhibition. Report snapshot captures source dataset version, storage revision, author identity, limitations, record IDs, and relevant registered source IDs. Identity/limitations and source-register sections locked; other sections editable before explicit local approval. Approval is not fact verification or publication. Explicit selected-report JSON export and browser print action; no external service. Generated report section limit 12,000 characters: oversized content rejects instead of silently truncating. No automatic redaction or CSV implemented.
- Arabic/English labels and report headings; some enum values and validation/revision messages remain English. Runtime label 0.4.0-knowledge. No public factual promotion, no new classifications, location geometry, source data changes or private test data in seed.

## Executed evidence
24 controller tests + 12 UI tests + 4 build checks = 40 passed; zero failures in these suites. Actual execution of pure JavaScript in V8 using migrated M01 source fixture and memory adapter, simulated DOM and simulated print/export actions. Portable and web builds generated in memory and compiled; portable 1,157,520 characters in test build. No real browser layout, physical device, native IndexedDB, service-worker offline, actual print/PDF or Node filesystem wrapper execution. Prior complete milestone suites not rerun. Reproduce locally:
```sh
node tests/run-m07.mjs
node tests/run-m07-ui.mjs
node scripts/build-m07.mjs
```
Output dist-m07/portable.html and dist-m07/web/; do not deploy or commit generated private exports.

## Outstanding approved scope and limitations
M07 is a bounded administrative implementation for owner review, not complete satisfaction of D05 or FR-011/014/030. Broader Q01–Q09 question-bank assignments, formal findings/verification workflow, binary evidence and permissions, company/classification/public technology register report templates, full final-report structure and redaction/CSV, richer capture fields, advanced cross-entity search and multi-event switching remain outstanding. Report editing is section-level and preserves source register but does not automatically verify edited text; report snapshots record revision rather than full immutable historical source copies. Unsaved edits are session-only. Native storage and browser testing, accessibility and language review, performance and offline acceptance remain pending. All 34 formal AT cases remain unclosed. Prior approved requirements not waived. G04 owner review pending. No release or deployment.
