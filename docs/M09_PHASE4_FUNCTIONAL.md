# M09 Phase 4 — record lifecycle and session recovery

Candidate 1.0.0-rc.5. Tested base d4d90f24bed0b72d44519c8d3554b176233f459a. Develop only. Main, gh-pages and Render unchanged. No release deployment.

## Implementation
- Reopen completed standalone notes after confirmation with current note revision guard; revision audit records reopening. Edit and complete using existing workflow. Delete only unlinked draft notes after confirmation; blocks evidence, answers, representatives and linked findings. Deleted note revision rows removed to satisfy existing no-dangling-reference schema. Historical report snapshots and external backups unchanged; deletion is not secure disk erasure.
- Session-only checkpoint after successful private restore/reset holds prior private workspace, including attachment bytes. Export previous workspace or undo while checkpoint is current. The next successful write, reload or close invalidates it. A failed commit retains current state and checkpoint. Undo validated against current source package and store revision; concurrent newer revision cannot be overwritten. No automatic persistent checkpoint or crash recovery claimed. Reset still requires exact matching current backup. Unsaved form changes protected by existing confirmations; unsaved edits remain in memory only. No new sensitive or source data published.
- Hosted candidate integrated at review/v1-rc5/index.html. Public import disabled and no source rows embedded. Full staged dataset remains locally importable. No new source assertions or map/route changes.

## Verification
M02 51 + M04 40 + M06 33 + M07 42 = 166 controllers. M05 25 + M06 UI 12 + M07 UI 24 + build 4 = 65. Hosted 17. Total 248/248. V8 extracted functions and simulated DOM/memory storage, explicit fault injection for interrupted write/quota and stale writer. Actual browser IndexedDB, offline reload, native quota/eviction, device accessibility and physical tests not executed. Native offline acceptance remains blocked. No persistent crash recovery or secure deletion claim. Source dataset unchanged.

## Release
All 34 formal requirements still open: 29 partial, four blocked, one missing. Publication status staging_only; source redistribution and other mandatory gates unresolved. Existing public repository history may expose source files independently of Pages. No deployment until mandatory conditions are satisfied.
