# Requirements traceability matrix

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

Retains the original FR-001–020 / AT-001–020 identifiers and adds FR-021–034 to cover cross-cutting and previously implicit requirements. All tests relate to the proposed new architecture, not historical HTML claims. Each row must acquire implementation file/commit, test artifact, actual result, date, device/dataset version, defect and approval before closure. No code or test execution is claimed in this package.

| Requirement | Decision | Workspace | Acceptance requirement | Test | Status |
|---|---|---|---|---|---|
| FR-001 | D01 | Directory | Complete obtainable public directory; search/filter and unique identities | AT-001 | Not run |
| FR-002 | D01 | Library | All L01–L11 bilingual tags and focused view; full directory remains accessible | AT-002 | Not run |
| FR-003 | D02 | Directory | Adaptive profiles; basic for all, detailed public records where supported | AT-003 | Not run |
| FR-004 | D05 | Core | Multi-exhibition master data and historical records | AT-004 | Not run |
| FR-005 | D03 | Map | Official reference layer and interactive visitor map | AT-005 | Not run |
| FR-006 | D04 | Planner | Manual, automatic and hybrid visitor scheduling | AT-006 | Not run |
| FR-007 | D04 | Planner | Fixed appointments and conflict detection | AT-007 | Not run |
| FR-008 | D04 | Planner | Dynamic replanning and explicit approval | AT-008 | Not run |
| FR-009 | D05 | Knowledge | Quick, structured and detailed capture; save drafts | AT-009 | Not run |
| FR-010 | D05 | Knowledge | Central evidence library and file reuse | AT-010 | Not run |
| FR-011 | D05 | Knowledge | Reusable question bank and answer states | AT-011 | Not run |
| FR-012 | D05/D06 | Governance | Field-level evidence and verification history | AT-012 | Not run |
| FR-013 | D05 | Knowledge | Gaps and follow-ups | AT-013 | Not run |
| FR-014 | D05 | Reports | Eight report types; editable and traceable | AT-014 | Not run |
| FR-015 | D06 | Admin | Staging, validation, conflict and duplicate review, quality centre | AT-015 | Not run |
| FR-016 | D07 | Core | Full Arabic/English, RTL/LTR, numerals and calendar | AT-016 | Not run |
| FR-017 | D08 | Core | Essential field functions offline | AT-017 | Not run |
| FR-018 | D08 | Storage | Backup, restoration, migration and reset | AT-018 | Not run |
| FR-019 | D08 | Build | Single-file standalone build | AT-019 | Not run |
| FR-020 | D08 | Release | Hosted web edition and controlled release | AT-020 | Not run |
| FR-021 | D07 | Core | Six-second skippable splash; no login; static fallback | AT-021 | Not run |
| FR-022 | D07 | Dashboard | Derived administrative KPIs, next visit and context mode | AT-022 | Not run |
| FR-023 | D07 | UX | Six workspaces, global search and device adaptive UX | AT-023 | Not run |
| FR-024 | D03/D06 | Map | Multi-zone public visitor navigation and map revisions | AT-024 | Not run |
| FR-025 | D06/D08 | Storage | Independent public data updates preserve private workspace | AT-025 | Not run |
| FR-026 | D08 | Security | No personal transmission, safe imports and publication | AT-026 | Not run |
| FR-027 | D07/D08 | Core | Performance, accessibility and cross-device targets | AT-027 | Not run |
| FR-028 | D09 | Governance | Evidence-based milestone/defect/release gates | AT-028 | Not run |
| FR-029 | D06 | Admin | Public data provenance, map rights and field-level completeness | AT-029 | Not run |
| FR-030 | D05/D07 | Knowledge | Search across event/company/product/category/date/source/status | AT-030 | Not run |
| FR-031 | D08 | Storage | Visible autosave, offline readiness and quota failure handling | AT-031 | Not run |
| FR-032 | D08 | Build | Central business logic and immutable state | AT-032 | Not run |
| FR-033 | D07 | Identity | Author attribution, branding and report identity | AT-033 | Not run |
| FR-034 | D06 | Admin | Public programme/access and date separation | AT-034 | Not run |

## Original F01–F18 mapping
F01→021,033; F02→022; F03→002; F04→001,003; F05→003,012,029; F06→005,024; F07→006,008; F08→006,007,034; F09→007; F10→006,008,022; F11→009,010; F12→013; F13→014; F14→012,029; F15→015,018,025,031; F16→016; F17→023,027; F18→021,026. UX01–15 covered by AT-023, 009, 016, 021, 027, 031 and relevant workspace tests. Expand into individual executable cases at M02/M03; cross-reference code and artifacts in CI.
