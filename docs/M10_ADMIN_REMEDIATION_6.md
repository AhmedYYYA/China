# M10 permitted remediation 6 — local storage resilience and emergency text recovery

Reload now rejects empty/reset storage, mismatched workspace event and regressed revision while retaining the last validated in-memory snapshot. Valid equal/newer revisions remain accepted. Automatic note recovery stops before manual reload. The current personal note form has a storage-independent private text export, explicitly not a saved record or restorable backup; excludes record IDs, links and baseline internals. No schema or dataset changes.

14/14 targeted checks plus 88/88 existing checks passed in isolated V8 after correcting one test harness constant assignment error. Deterministic source-free build generated in memory. Native IndexedDB, actual device, and full staged-data acceptance not established. FR-031 remains partial. No deployment or formal closure; earlier frozen baseline retained.
