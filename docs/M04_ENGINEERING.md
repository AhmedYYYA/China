# M04 engineering baseline — 0.1.0-foundation
Date: 4 December 2026. Private develop only. No deployment.

## Scope
M03 conditionally accepted. M04 implements the initial shared application foundation, not full six-workspace production application. Source and M03 design remain unchanged. The approved architectural direction remains dual-edition, local-first, no login or backend. ES modules with dependency-free validation and deterministic local bundling are a provisional engineering choice. Proposed React/TypeScript/Vite versions, lockfile and dependency review remain open.

## Components
- src/services/storage.mjs: actual native IndexedDB API adapter, database tvp-foundation-v1, schema version 1, four object stores meta/publicPackages/privateWorkspaces/publicBackups. Snapshot key active. Revision comparison within a readwrite transaction; successful completion only after transaction oncomplete. Stale writers reject, public updates do not write the private store, previous public snapshot retained. Database upgrade/version changes surfaced. Memory-only fallback explicitly warns when opening storage fails. Existing malformed snapshots block startup without overwriting. Storage adapter is a trusted internal boundary; controller validates before calling it.
- src/core/foundation.mjs: validated initial seed loading, empty private workspace with genuine creation timestamp, immutable copies, local preferences, public update preview, approval, rollback, private export/restore. Changed/removed public rows remain blocked for formal review; no automatic identity or association promotion. Binary asset imports rejected until corresponding bytes can be validated. No private export committed or transmitted.
- src/components/foundation-ui.mjs: separate bilingual foundation review console, source directory search and pagination, preferences, visible storage mode and errors, validated JSON import/export and rollback. It is not the full M03 interface. Only names/country/source-page references shown in directory. No new classifications or detailed booth UI, map assets, coordinate data, routing or priority generation. No operational military functions.
- src/core/build.mjs: one shared bundle generated into portable.html (embedded data, styles and JS, restrictive CSP, no network calls or worker) and web/ (local same-origin assets, install manifest and versioned shell cache). No service worker in portable. Web worker caches only listed public build files; registration is not proof of cache completeness. Prior cache retention/cleanup and coordinated future release updates require integration.
- scripts/build-m04.mjs: Node local build wrapper; refuses existing destination directory. Generated artifacts excluded from Git, no CI/deployment.

## Reproduction
From the repository root with current Node.js:
```sh
node tests/run-m04.mjs
node tests/run-m04-build.mjs
node scripts/build-m04.mjs
```
Default output dist-m04/portable.html and dist-m04/web/. The Node wrapper has not been separately executed here. The pure build function generated the actual staging package and both output strings. Portable length 1,088,594 JavaScript string characters (not a measured byte size). Web edition seven files. Generated code compiled in V8. No output published.

For local test only, with an approved local Playwright installation and Chromium:
```sh
node tests/m04-browser-review.mjs
```
The optional test script serves build files on 127.0.0.1 temporarily and checks native transaction rollback, portable offline boot and web offline reload. It is unexecuted. In the current test environment Chromium navigation was blocked by administrator policy for both file:// and localhost. A byte-identical copy of storage.mjs was verified by Git blob SHA 204a20b0efa352760a87dc5ed0377dbe9de052a8 before the attempt. No native tests completed. No claim of service worker, real IndexedDB persistence or device offline success.

## Executed evidence
23 foundation tests passed against migrated M01 staging data using the memory adapter and simulated failures. 10 pure build tests passed (same shared bundle, embedded source row/label counts, no portable runtime network dependency, syntax checks, local manifest/cache scope). The unchanged seed has 1,097 source rows and 1,223 published location entries retained in staging; no official attendance or navigation approval. Results committed in tests/m04-results.json and tests/m04-build-results.json. All formal application acceptance tests remain NOT RUN.

## Outstanding integration and acceptance
Actual browser IndexedDB persistence/reopen, quota/eviction and upgrade testing; complete offline application boot and service-worker lifecycle; physical iPhone/iPad Safari; entity-level indexed search and record stores (initial snapshot design has no benchmark at stress volume); attachment bytes/checksums and restore; real legacy V1/V2 mapping; detailed M03 workspaces integrated into shared application; production dependency selection and accessibility audit. File and web origins have separate storage; use explicit compatible private JSON exports for exchange. Never treat browser storage as permanent backup. This milestone is an initial foundation ready for component review, not a release or G06 approval.

## M04 verification and recovery refinement — 0.1.1-foundation
Verified existing M04 commit ddc847215550e576fb6d3a880a7eb6cf7a3c0133 on private develop. Hardened concurrent first boot, snapshot revision/settings integrity, preview validation, storage patch copying, invalidation UI and error reporting. Executed 29 component/memory and 10 build checks in V8; all passed. Portable HTML generated in memory (1,089,551 characters for test build), not measured device footprint. Prior native Chromium IndexedDB attempt remains blocked by administrator navigation policy; no new native browser execution in this pass. M04 review still open. No deployment, source changes, prototype changes or main changes. Initial four-store snapshot storage and dependency-free modules remain engineering choices under review, not final scalability or stack acceptance. Full six-workspace integration, binary assets, indexed collection search, actual legacy migration and browser/device/PWA tests remain outstanding.
