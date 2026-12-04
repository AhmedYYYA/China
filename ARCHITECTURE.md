# Technical architecture and GitHub strategy

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

## 1. Dual-edition architecture (D08)
One modular codebase and business logic, independently versioned data and private workspace. Web edition served over HTTPS (proposed GitHub Pages), installable PWA, service worker caches verified application and selected packages after first online setup. Portable edition is generated from same source as a single HTML file with embedded approved public data and assets. No service worker, network dependency or external resources in portable edition. Do not assume direct file:// execution works on every mobile browser; verify each target, provide explicit support matrix and web/PWA alternative. Both editions preserve essential field functions and compatible backups. Do not require GitHub availability at exhibition; install/download and test in airplane mode beforehand.

## 2. Proposed stack (confirm at G01/G02)
React, TypeScript, Vite, locally bundled Lucide icons, CSS variables, SVG/Canvas maps, IndexedDB for public/private records and binary assets, LocalStorage for preferences, JSON/CSV/XLSX exchange, HTML print/PDF, Vitest, Playwright, axe-core, GitHub Actions and GitHub Pages. Dependency versions not selected; lockfile, licence inventory, vulnerability review and reproducible build required. No CDN, web fonts, external map tiles or runtime AI/API requirements. External preparation can process PDFs/XLSX; do not require offline OCR. Use lightweight accessible SVG and HTML alternatives; no external route service. Build-time package size budgets measured with real datasets. XLSX support via reviewed bundled implementation or documented preparation conversion; do not claim unsupported native import.

## 3. Module boundaries
Core (immutable state, typed commands, router, i18n, preferences); Exhibition (event context, access, programme); Exhibitors (master, participation, profiles, descriptive categories); Geography (official map layers and public visitor path presentation); Planning (ordinary visitor schedule, constraints, pure formulas); Knowledge (questions, capture, evidence, findings, gaps); Governance (staging, verification, revisions); Reporting (local report templates and exports); Storage (versioning, migration, transaction and recovery). Business logic pure and testable independent of DOM, one authoritative calculation path, no duplicate override functions or scattered mutations. View rendering derived from state; central event/actions handling, async errors and save status surfaced.

## 4. Offline and persistence contract
Public and private object stores or equivalent separation, transaction validation, indexed search for 10k exhibitors/50k products stress dataset. Blob attachments in IndexedDB; avoid localStorage binary storage. Feature-detect APIs; handle denial/quota/eviction, fallback to in-memory with persistent warning, no fake saved indicator, export before closing. Local backup JSON or versioned ZIP with manifest and assets; import validate, preview, confirm, transactional commit/rollback. CSV exports useful for directories/meetings/records, print/PDF-ready reports. Reset with confirmation and scope, optional undo or backup. Recovery from interrupted save and upgrades. Browser data is not a permanent backup; test restart and restore. Hosted and file origins may have separate stores; exchange through explicit backup, no silent cross-origin transfer.

Portable build hard constraints retained: exactly one .html; one inline style and script bundle, no ES module imports at runtime, CDN, external src/href/@import/url, fetch/XHR/WebSocket/beacon, analytics, remote script, service worker or eval; inline SVG, CSS or approved embedded data URIs. System fonts only. No external resources on open; visible reference URLs may be text, not automatic requests. Restrictive CSP (e.g. default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: blob:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'), reviewed against actual build; blob only where needed for local previews/exports. Web build uses tighter source-based CSP where host supports it, service worker only HTTPS, same-origin versioned assets and explicit public update checks. Build tooling must verify portable bundling with offline browser tests. No secure-context-only API is a mandatory portable dependency.

Offline Readiness Centre verifies cached code, selected event package, maps, chosen documents, storage health, backup export and physical airplane-mode test; no predetermined green indicators. Public update stage and user approval; cache revision compatibility and rollback, no overwriting private records. No sync backend in initial release.

## 5. Repository (selected: AhmedYYYA/China; no deployment authorised)
```text
China/
  src/{core,components,modules,services,i18n,styles}/
  data/exhibitions/zhuhai-2026/
  data/taxonomy/
  schemas/
  public/
  tests/{unit,integration,e2e,fixtures}/
  docs/
  scripts/
  .github/workflows/
  README.md
  MASTER_SPEC.md
  DECISIONS.md
  CHANGELOG.md
  AGENTS.md
  LICENSE  (only after owner approval)
```
Branches: main approved releases; develop integration; feature/*, fix/*, release/*, data/*. Use pull requests, mandatory checks, owner approval and branch protection where supported. CI: syntax/lint, type-check, schemas, unit, integration, build both editions, browser/RTL/theme/offline/a11y tests, dependency/security review, release artifacts and manifest. Do not assume branch protection features available on all plans; confirm. No personal records, private backups, keys, unpublished docs or restricted assets in git. Review diff and staged files; .gitignore is not sole safeguard.

Deploy compiled web edition only after G06 to GitHub Pages or approved alternative; portable release download via GitHub Releases. Initial private repo recommended, public/private website access is a separate decision; private source does not necessarily imply private Pages site. Verify current GitHub plan/limits and regional access before deployment. Hosting service may log IPs; application adds no analytics. Copyright proprietary initially proposed, owner must choose licensing; third-party licences retained. No repo creation, branch write, push or publication without explicit owner authorisation.

## 6. Scalability and exclusions
Initial release multi-event, no login, backend, shared accounts, role permissions, live tracking, cloud sync or operational military functions. Future optional online collaboration and native apps require new decision, privacy and architecture review. Keep interface contracts ready for migration without implementing speculative features. Performance budgets and actual device matrix in TEST_PLAN.md.
