# M06 — Personal administrative planning and documentation
Version 0.3.0-administrative. Private develop only. No deployment.

## Implemented
- src/modules/administrative.mjs: pure private commands for date selection, general appointment creation/edit/status, daily checklist add/toggle, standalone note create/draft edit/complete. User-entered appointments use event-local times, 5–240-minute durations and event date bounds; overlaps with pending appointments are rejected and times never automatically moved. No inferred access hours. Notes are personal administrative records, not verified source assertions.
- src/core/foundation.mjs: validates private command result against public context and commits through existing revision-controlled transaction boundary. No parallel storage. Existing public source package remains unchanged.
- src/components/workspaces.mjs: bilingual appointment, checklist, note forms and completion counts. Unsaved form content retained in session during navigation; explicit Save draft persists through the controller and is included in private backups. Completed notes not editable through this workflow. Record revision history is appended for appointment/day-plan/note changes.
- Optional administrativeChecklist on DayPlan in executable and generated private schema; previous private packages without the optional field remain valid. No mandatory schema migration. Prior builder entry points use the shared updated modules; M06 local build script added.

## Executed evidence
23 controller tests and 8 interface/build tests, all passed in V8 against actual migrated staging data. Test fixtures are generic administrative data and not saved to the repository as personal records. UI tests use a simulated document and memory adapter. Both editions generated in memory; app and service-worker syntax parsed; source package exactly retained. Prior full suites, Node filesystem wrappers, native IndexedDB, browser rendering, physical devices and service-worker offline reload not executed in this pass.

## Boundaries and open requirements
General appointments and standalone notes only; no automatic exhibitor-specific schedule, priorities, route or verified map information. Existing approved broader requirements remain documented, not waived. Appointment and checklist actions enforce input/overlap constraints; arbitrary imported private schedules still need comprehensive overlap/date semantic validation. Untimed checklist currently add/toggle only. Unsaved form text not durable on tab closure; explicit save required. Structured/detailed modes currently share summary and observation fields; question-bank, linked evidence, attachment handling, formal findings/follow-ups/reporting and richer capture workflows remain outstanding. No automatic factual promotion. Actual native storage and browser acceptance must still be tested.

## Local reproduction
```sh
node tests/run-m06.mjs
node tests/run-m06-ui.mjs
node scripts/build-m06.mjs
```
Output dist-m06/portable.html and dist-m06/web/; local review only. Do not commit private exports or generated build files. No deployment authorised.
