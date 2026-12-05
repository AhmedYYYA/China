# M09 Phase 5 — persistent recovery and advanced record management

Candidate 1.0.0-rc.6. Tested base 515c646ec6cb697e0fcb119f5ece6a04a4fdef08. Develop only. Main, gh-pages and Render unchanged. No release deployment.

## Implementation
- Prior private workspace checkpoint stored in the same transaction as restore/reset, using an optional metadata key in the existing v1 IndexedDB schema. The checkpoint contains prior committed private records and attachments, remains available after reopening when IndexedDB is available, and is valid only until the next successful write. Export or undo explicitly. Failed commits retain previous committed state; stale revision blocks undo. Older snapshots without recovery keys are accepted; older app writes invalidate the checkpoint revision. No secure disk-erasure claim. Memory fallback is session-only.
- Explicit unfinished note recovery copy stores title, summary, observation and capture mode, including text before a title is entered. It can be exported, opened into a new draft form (never silently overwrite an existing note), or explicitly discarded. It survives reopening when persistent storage is available. It is separate from ordinary private backups; export separately if needed. Reset/restore is blocked while a copy exists. No automatic per-keystroke or crash journal; unrecorded edits are not guaranteed to survive abrupt termination. Other unfinished forms remain session-only.
- History filters now include capture mode and attachment/reference/answer/unlinked status. Text search extends to linked evidence metadata and question/answer text; no binary content search. Original scope, source status and date filtering retained.
- Hosted candidate review/v1-rc6/index.html retains disabled public update and empty public source seed. Local staged source package unchanged; no new data, map or operational assertions. Worker cache version advanced, behavior unchanged.

## Verification
M02 51 + M04 45 + M06 33 + M07 43 = 172 controller checks. M05 25 + M06 UI 12 + M07 UI 26 + build 4 = 67. Hosted 20. Total 259. The actual totals are derived from test evidence; supersede any earlier interim counts.
Native Chromium launched but navigating to isolated loopback HTTP test page returned net::ERR_BLOCKED_BY_ADMINISTRATOR. Direct repository clone failed DNS resolution. Exact storage adapter copied and Git blob hash 369abd83a86e597fd6b21589077dc2076a588cdb matched staged repository blob. Native test harness could not reach its initial navigation, therefore zero native workflow checks completed. No attempt to bypass administrator policy. Device, accessibility, native offline, native IDB, physical quota/eviction and full acceptance remain outstanding.

## Release
All 34 formal requirements remain open: 29 partial, four blocked, one missing. Publication status staging_only; source redistribution and other mandatory gates unresolved. No deployment. Existing public repository history may expose source files independently of Pages.
