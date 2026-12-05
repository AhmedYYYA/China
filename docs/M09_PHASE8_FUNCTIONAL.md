# M09 Phase 8 — functional closure and reproducible acceptance testing

Candidate 1.0.0-rc.9; tested base c0e7dbc9593abc2a9c2f71fd4b06e77ea317d683. Develop only. Main, gh-pages and Render unchanged. No deployment.

## Functional implementation
- General administrative appointments (pending, completed or cancelled) expose linked documentation and linked-note count. Copy opens a new unsaved appointment form with original personal appointment fields; user must review and explicitly save. Current pending-appointment overlap checks remain; no automatic scheduling or exhibitor route logic. Stale edit revision rejected when supplied by the current UI; older callers remain compatible.
- Correct or remove an administrative checklist item with explicit confirmation and current day-plan revision. Correction uses the browser's native prompt, with fallback message where unavailable. Successful mutation advances plan and audit revisions. Prior report snapshots remain unchanged.
- Meeting reports include notes linked to registered general appointments, excluding unrelated notes. Existing source references, unverified labels and attachment metadata remain. No new company or technology classifications, operational assertions or source acquisition.
- RC9 hosted review shell generated at review/v1-rc9/index.html; no source directory rows or maps embedded. All protected inputs (32 blob hashes, including data, staged package, schemas, master specification and approved CSS) match RC8.

## Regression evidence
M02 51 + M04 46 + M06 40 + M07 46 = 183 controllers; M05 25 + M06 UI 15 + M07 UI 28 + build 4 = 72; hosted 20. Total 275/275. Actual V8 extracted controllers, simulated DOM/timers and memory store, generated-build and hosted shell checks. Historical intermediate suites not rerun independently. No native acceptance claim.

## Native acceptance runner
Python 3 with Playwright 1.57.0; a locally installed compatible browser is required. From the checked-out develop branch:
```sh
python -m venv /tmp/m09-qa-venv
source /tmp/m09-qa-venv/bin/activate
pip install -r tests/m09-native-requirements.txt
python -m playwright install chromium
node tests/build-m09-local.mjs /tmp/rc9-private.html
python tests/run_m09_native.py --file /tmp/rc9-private.html --output /tmp/rc9-native-results.json
```
The build helper writes a new HTML file outside the checkout; keep this staged dataset strictly local, do not redistribute. Use a fresh path if the file exists. For hosted mode, serve only review/v1-rc9/ through an authorised trusted local HTTPS server at /China/ (certificate must be trusted). Example:
```sh
python tests/run_m09_native.py --url https://localhost:8443/China/ --output /tmp/rc9-hosted-native-results.json
```
Use an isolated temporary profile, synthetic notes, keyboard navigation and focus check, IndexedDB save, six workspaces at 360/768/1440 px in Arabic/English, visible main control height, service-worker control in hosted mode, offline cold reopening, persisted note and observed external HTTP/page errors. The runner fails fast on an unsuccessful check and exits nonzero if incomplete. --engine firefox or webkit selects installed engine; --executable can specify a local compatible browser. No CI or deployment enabled. Local HTTPS setup and browser installation require user-authorised environment. Review local results for private information before sharing. It does not establish WCAG compliance, device usability, full browser workflow acceptance, actual quota/eviction recovery, or source permission.

Native runner local syntax and CLI checked; repository blob hash e0275139207eb364856130f191027b46df25ed1e matches exact local copy. Chromium 144.0.7559.96 blocked synthetic file and loopback HTTP navigation with ERR_BLOCKED_BY_ADMINISTRATOR. Repository clone DNS failed. Full application native tests did not execute. No policy bypass attempted. See tests/m09-phase8-native-attempt.json.

## Acceptance and release
34 requirements reviewed; 29 partial, 4 blocked, 1 missing, 0 formally accepted. Dynamic proposal comparison/approval (FR-008), remaining documentation/reporting and cross-entity management, native device and offline/accessibility verification, and redistribution permissions remain outstanding. No release approval or deployment. Existing public repository history may expose source files independently of Pages. Do not publish the staged portable file or local test data.
