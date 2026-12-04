# M05 — Integrated exhibition workspaces
Version 0.2.0-workspaces. Owner M04 conditional acceptance recorded. Private develop only. No deployment.

## Implemented
- src/modules/exhibition.mjs: validated snapshot projection, general directory filtering/pagination and source-profile provenance. Actual original names, country labels, source IDs, pages and rows remain separate from reviewed identity. Distinct printed country labels are not a count of independently verified countries.
- src/components/workspaces.mjs: six approved workspace entry points and governance utility, responsive M03 interface, splash, Arabic/English, theme/numeral/calendar settings, context, search/cards/table, six-tab source profile, exhibition data/status, taxonomy labels, reference register and local recovery controls.
- src/styles/workspaces.css: retained M03 refined CSS with integration additions. No external runtime dependency.
- src/core/build-m05.mjs and scripts/build-m05.mjs: generate both editions using M04 shared bundler and the same validated M01 migration. Source data, prior prototype and M04 console preserved. Local build only, not tracked dist files.
- M04 controller remains authoritative for storage, preference commits, package validation and import/restore/rollback. No parallel LocalStorage private workspace.

## Scope and remaining requirements
No new location index, verified route, map geometry, source PDF redistribution, company classification or identity promotion. Unsupported profile details and map asset state are explicit; actual access hours and source rights remain pending. The general directory is fully searchable by name/country/source ID; additional approved filters and map interactions await reviewed data and future integration. The planner and knowledge screens present persisted record counts and source information only, not implemented scheduling, capture, attachments, follow-up or reports; M06/M07 remain open. Governance exposes issue IDs/status/count and uses local file preview/confirmation; detailed review/approval editor, CSV mapping and binary asset workflows remain pending. No final design or accessibility approval implied. Snapshot-based storage remains an initial choice, not performance-certified.

## Verification
25 executed component/build checks recorded in tests/m05-results.json using actual migrated M01 fixture, V8, simulated document and memory adapter. Both editions generated as strings and application/service worker syntax parsed. No native browser, real IndexedDB, physical devices, accessibility audit or PWA offline reload verified. Node filesystem wrapper not separately executed. Prior M04 browser blocker remains. No full AT tests closed.

## Reproduce locally
```sh
node tests/run-m05.mjs
node scripts/build-m05.mjs
```
The build refuses an existing output directory. Open dist-m05/portable.html locally; the web directory is for later local review, not authorised hosting. Do not enter sensitive data. Actual browser storage support must be checked, and memory fallback requires backup before closing. No deployment or main changes.
