# Documentation change history

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

## 1.0.0-rc-spec — 4 December 2026
- Consolidated D01–D09 into a single master plus specialist working documents.
- Replaced standalone-only source architecture with approved shared dual-edition build.
- Preserved no-login policy, six-second skippable intro, author identity, slogan, L01–L11 and offline private records.
- Added multi-exhibition entities, field-level evidence, independent data packages, six workspaces, three contexts, administrative quality centre and release gates.
- Extended original traceability matrix and test plan; all new tests marked not run.
- Retained legacy UI vocabulary and migration guidance without treating prior designs/data as accepted.
- Recorded open decisions, actual data blockers and repository authorisation boundary.

This is a specification version, not application v1.0. No release or source code change was executed. Future change entries must record owner decisions, changed requirements, schema implications, test updates and evidence.

## 1.0.0-spec — 4 December 2026
- Owner explicitly ratified D02 and the master baseline; D01–D09 approved.
- Selected existing GitHub repository AhmedYYYA/China; private visibility and write access verified.
- Authorised M00 documentation and skeleton only; no application development or deployment.
- Licensing, dependency versions, authoritative exhibition dataset, final UI/UX and device tests remain open.

## 1.0.0-schema — 4 December 2026
- Owner conditionally accepted M01; added executable public/private schema contracts, relational checks, M01 staging migration and test evidence on develop.
- All 51 pure-JavaScript cases passed after two corrections. No application release or deployment. Existing approved D01–D09 unchanged.

## 0.1.0-design — 4 December 2026
- M02 conditionally accepted; M03 standalone interactive prototype and 24 executed test cases added on develop.
- Preserved source data, approved identity and six workspace structure; production UI, complete workflows and browser/device acceptance remain pending.
- No hosting, deployment, CI or production release enabled.

## M03 refinement — 0.1.1-design · 4 December 2026
Continuation interpreted as further M03 review, not G03 approval or permission for M04. Refined responsive spacing, mobile navigation target size, field labels, search announcement, skip link, splash focus idempotence, print contrast, date persistence and guarded preview-only backup validation/restoration. Corrupt stored local data is preserved pending explicit restore/reset. No source payload changed. 37/37 executed simulated-document/static checks passed. A reconstructed English dashboard layout fixture was rendered in Chromium at four viewport sizes; all fit without horizontal overflow and navigation targets were at least 44px. Full repository HTML browser/device, Arabic visual, accessibility and usability acceptance remain pending. No deployment, no new map/routing, no M04 authorisation.

## M04 — Application foundation · 0.1.0-foundation · 4 December 2026
Owner conditionally accepted M03, retaining the unresolved design/testing items, and explicitly authorised M04 on develop only. Implemented dependency-free ES module foundation against M02 contracts: native IndexedDB version 1 adapter (four snapshot stores; optimistic revision checks and atomic transactions), explicit memory fallback, validated staging boot, separate private settings, JSON package import/export/preview/confirmation, public backup/rollback, administrative source directory projection, and shared portable/web build generator. Both editions generated in memory from unchanged M01 data; portable runtime embeds CSS/JS/data and has no service worker/network calls; web build has local manifest and versioned same-origin shell cache. 23 foundation/memory and 10 pure build/syntax checks passed. Native IndexedDB test attempt used a byte-identical copy of storage module (Git blob 204a20b0efa352760a87dc5ed0377dbe9de052a8); Chromium administrator policy blocked both file and loopback navigation before tests ran. Native persistence, full browser boot, service worker install/offline reload, physical devices and actual Node filesystem build remain NOT RUN. M04 foundation console is separate from M03 prototype; complete six-workspace integration remains later work. Asset binaries, indexed collection-level storage/search and real legacy migration remain outstanding; snapshot storage is an initial engineering choice subject to scale tests. No dependencies installed, no deployment, no changes to source dataset, main or prototype. M04 owner review pending.

## M04 verification and recovery refinement — 0.1.1-foundation
Verified existing M04 commit ddc847215550e576fb6d3a880a7eb6cf7a3c0133 on private develop. Hardened concurrent first boot, snapshot revision/settings integrity, preview validation, storage patch copying, invalidation UI and error reporting. Executed 29 component/memory and 10 build checks in V8; all passed. Portable HTML generated in memory (1,089,551 characters for test build), not measured device footprint. Prior native Chromium IndexedDB attempt remains blocked by administrator navigation policy; no new native browser execution in this pass. M04 review still open. No deployment, source changes, prototype changes or main changes. Initial four-store snapshot storage and dependency-free modules remain engineering choices under review, not final scalability or stack acceptance. Full six-workspace integration, binary assets, indexed collection search, actual legacy migration and browser/device/PWA tests remain outstanding.

## M05 — Exhibition workspaces integration · 0.2.0-workspaces
Owner conditionally accepted M04 and explicitly authorised M05 on develop only, without deployment. Integrated M03 visual tokens, bilingual RTL/LTR navigation, six-second splash and responsive layout with the validated M04 application controller and existing storage adapters. Added general source directory with search, country filtering, pagination, table/cards, six-tab source profiles, exhibition information, descriptive taxonomy, source register and governance/settings with existing import/export/rollback. Planner and knowledge capture/editing remain later-stage workspaces, not functional M06/M07 implementations. Actual 1,097 source names, country labels and PDF source pages preserved; no new identity or location approval, classifications, detailed location index, routing or map redistribution. 25/25 executed V8 simulated-document/memory and build checks passed using actual M01 migration. Both editions generated in memory. Native IndexedDB, service worker, browser visual/touch/accessibility and physical device tests not executed; Node wrappers not separately executed. Existing M03 and M04 artifacts unchanged. No deployment; owner review pending.

## M06 — Personal administrative planning and documentation · 0.3.0-administrative
Owner conditionally accepted M05 and authorised M06 on develop only, without deployment. Added generic local appointments (create/edit/complete/cancel/reopen), event-local date selection, pending appointment conflict rejection, untimed daily checklist, standalone quick/structured/detailed notes, explicit draft persistence and revision history. Uses M04 private controller and storage; optional backward-compatible administrativeChecklist field on DayPlan. All 23 controller tests and 8 interface/build checks passed in V8 using actual migrated source data, memory adapter and simulated document; prior full suites not rerun in this pass. Both editions generated in memory and source package conserved. Native browser, real IndexedDB, device and offline acceptance remain open. Unsaved text survives in-session navigation only; explicitly save drafts for recovery. Generic personal workflows only; no exhibitor-linked scheduling, route generation, map verification, detailed linked evidence or binary attachments. Imported legacy schedules receive schema checks but cross-appointment conflict and event-date checks on arbitrary imported schedules are not comprehensive; editing commands enforce these constraints. No new classifications, source identity approvals, public data changes, hosting or deployment. Owner review pending.
