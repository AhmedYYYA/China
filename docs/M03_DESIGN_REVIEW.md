# M03 — High-fidelity design review
**Version:** 0.1.0-design · 4 December 2026
**Status:** Owner review pending (G03). Private development only.

## Open and review
Download `prototype/index.html` from the private develop branch and open it in a JavaScript-capable browser. No build, server, internet, login or remote assets required. Local HTML support varies by mobile browser/file viewer; desktop browser first. The six-second opening screen has immediate skip and a static fallback. This is a design candidate, not the production portable edition. Do not enter sensitive or classified information.

## Visual composition
Executive/institutional design, restrained gold accent, dark navigation rail and ivory workspace. One consistent layered mark, hierarchy, responsive grid and visible source review states. Arabic default with English LTR, logical layout, system typography, light/dark/system mode, Western/Arabic-Indic numerals and Gregorian/Hijri preferences. On desktop the six workspaces are shown in a labelled sidebar; tablet uses a compact icon rail; phone uses six-item bottom navigation and responsive directory cards. The event banner, operational context and evidence readiness are separate from the personal workflow.

## Wireframe / journey structure
- Start → identity/slogan/attribution → six-second skip/transition → dashboard. No authentication.
- Dashboard → context mode and data readiness → directory or general planner/notes. No invented agenda.
- Directory → search/country filter → table/cards and pagination → six-tab source profile. Identity and source uncertainty visible.
- Capability library → select one of the eleven bilingual descriptive taxonomy labels → explicit empty-state for unsupported associations; general directory remains accessible.
- Explorer → reference register → map asset review state. No map geometry or verified routes; source rights unresolved.
- Planner → choose event date → generic administrative task → complete/reopen/remove with confirmation. Appointment and scheduling engine remains future work.
- Knowledge centre → local draft → save note → source register and draft report preview → local export/print. No automatic verification or transmission.
- Settings → theme/numerals/calendar → data review and local preview export/reset. No production import, restore or administrator functions enabled.

## Data projection and privacy
All 1,097 source IDs, original names, country/region labels and PDF pages are embedded from the existing 0.5.0-staging source rows, without canonical promotion. Actual 25 source titles and 11 taxonomy entries are retained. Only administrative aggregate counts are displayed. No new defence-specific grouping, ranking, detailed booth index, route geometry, map reproduction or source document redistribution. Directory scope is the supplied document, not final attendance. The 28-row count difference remains unresolved. Prototype LocalStorage holds only preferences, personal administrative tasks and notes, with warning if storage unavailable. Preview exports are not production schema packages. Private information is never sent to a service.

## Executed engineering checks
`prototype/validation.json` records 24 executed checks. The source script was actually run against a minimal simulated document and storage, with actions invoked and generated markup inspected. Boot, skip and timer, all workspaces, exact search, filter, card/table toggle, pagination, profile references, Arabic/English switching, theme/date preference, local task completion, notes/draft, report preview, denied storage, escaped input, responsive CSS declarations and no-network checks passed. This is not a real-browser or accessibility test.

Reproduce component checks from repository root:
```sh
node prototype/smoke.mjs
```
Node file wrapper not separately executed. Optional, if Playwright is already locally available:
```sh
node prototype/browser-review.mjs
```
This runs Chromium at 1440×900, 768×1024 and 360×800, both languages, all six workspaces; saves 36 local screenshots and checks horizontal overflow/runtime errors. It has not been executed here; do not claim results. Inspect screenshots and perform physical iPhone/iPad Safari tests, keyboard/focus/contrast/accessibility audit and user timing test before G03. No dependencies installed, no deployment workflows.

## Design approval criteria and limitations
G03 requires owner review of the actual design, not just the specification. Current preview establishes the visual system and common navigation; detailed high-fidelity states for map interaction (pending rights/source verification), full profile fields, selected-company visit workflows, scheduling/appointment conflicts, structured evidence capture, question bank, findings/gaps/follow-ups, data administration, offline readiness, migration/restore and report types still need further design/integration. All original requirements retained. The preview is not a complete final prototype of every approved subflow and is not production UI acceptance. LocalStorage preview is not IndexedDB persistence. No physical-device or layout tests have been completed. M03 remains open for G03 and design iteration; M04 is not authorised by this commit.

## M03 refinement — 0.1.1-design · 4 December 2026
Continuation interpreted as further M03 review, not G03 approval or permission for M04. Refined responsive spacing, mobile navigation target size, field labels, search announcement, skip link, splash focus idempotence, print contrast, date persistence and guarded preview-only backup validation/restoration. Corrupt stored local data is preserved pending explicit restore/reset. No source payload changed. 37/37 executed simulated-document/static checks passed. A reconstructed English dashboard layout fixture was rendered in Chromium at four viewport sizes; all fit without horizontal overflow and navigation targets were at least 44px. Full repository HTML browser/device, Arabic visual, accessibility and usability acceptance remain pending. No deployment, no new map/routing, no M04 authorisation.
