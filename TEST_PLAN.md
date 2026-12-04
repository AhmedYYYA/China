# Acceptance testing and quality assurance

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

## Method
All cases are initially NOT RUN. Prior versions' claimed Chromium tests are historical, not evidence for this architecture. Use synthetic generic exhibition records for logic and malicious-input fixtures; use verified permitted data for real event checks. Capture test ID, commit, dataset version, browser/device/OS, prerequisites, steps, expected/actual, evidence, result (pass/fail/blocked/not run), defect and retest. Automated tests do not replace physical device tests or owner UX approval.

## Test catalogue
| Test ID | Procedure and expected evidence |
|---|---|
| AT-001 | Import a reviewed fixture with aliases and duplicate candidates; count unique participants, compare against authoritative coverage statement; no unverified record labelled confirmed. |
| AT-002 | Check codes/labels/order against baseline; select multiple tags on one sample; verify one master record, correct filter results and non-duplicate visit count. |
| AT-003 | Open basic, enriched and incomplete profiles; expand without duplicating records; verify source, unknown fields and participation vs portfolio distinction. |
| AT-004 | Create two fictional events; reuse company across both, verify separate booths and visit history; switching event never mixes schedules. |
| AT-005 | Load a rights-cleared test floor plan; select hall/booth, pan/zoom, show revision and public route; unknown scale/location clearly flagged; closed/unverified path not shown as verified. |
| AT-006 | Use generic visitor fixtures, verify manual ordering, user-approved proposal, durations, fixed times, route availability and overflow reasons. |
| AT-007 | Test adjacent and overlapping appointments, out-of-hours and cancellation; fixed times preserved and infeasibility visible. |
| AT-008 | Simulate delay, cancellation, new stop and manual current position; compare proposal with original; reject leaves original untouched; accept preserves completed history. |
| AT-009 | Create each capture type, navigate away and resume; prefill linked context; attach permitted evidence; persist after reopen. |
| AT-010 | Attach one valid image and document to two records; verify metadata, one stored asset, export/restore and rejection of unsafe content. |
| AT-011 | Create Q01–Q10 examples, assign same question twice, record independent answer states; verify search and reuse. |
| AT-012 | Import competing claims; preserve both, compare source scope and revision; approve a correction with reviewer/date; no silent overwrite. |
| AT-013 | Create gap, transition open→requested→received→under review→closed with rationale; filter by event and due date. |
| AT-014 | Generate each report with confirmed and unverified test claims; source references, unknowns, private redaction, print/PDF and edit/snapshot verified. |
| AT-015 | Import invalid, conflicting and valid packages; preview diff; reject bad entries; approve valid transaction; confirm quality indicators and revision rollback. |
| AT-016 | Switch languages and themes in each view; inspect direction, labels, ARIA, mixed names and dates; choices persist; no missing dictionary keys. |
| AT-017 | Install web edition and cache chosen dataset; disconnect; restart and perform search/map/planner/capture/export; portable edition separately with zero network. |
| AT-018 | Export data+assets; restore clean instance; verify IDs, relationships and bytes; malformed/unsupported import rejected; confirm scoped reset and recovery. |
| AT-019 | Inspect exactly one HTML, inline style/script, no forbidden resources; test file:// in supported browsers and actual devices; unsupported environments documented. |
| AT-020 | Build with base path, cache and version manifest; verify CI and owner approval before deploy; test public/private boundaries and rollback. |
| AT-021 | Measure transition within 5–7 sec; skip immediately; simulate boot failure and JS-disabled view; useful content/error, never blank screen. |
| AT-022 | Check known fixture results including zero denominator, date filters and selected vs completed; all three contexts preserve access. |
| AT-023 | Execute UX01–15; desktop/iPad/mobile, card/table/map modes; actual usability and keyboard test, owner approves high-fidelity design. |
| AT-024 | Use synthetic two-zone plan; unsupported transfer stays unknown; changed revision flags impacted locations; user can manually find booth without fake route. |
| AT-025 | Update dataset while private visits/notes exist; verify IDs, history and content unchanged; conflicting removals flagged; rollback test. |
| AT-026 | Inspect network logs, CSP, injection fixtures, formula-safe CSV, export filters and repository package; no private asset or secret in public build. |
| AT-027 | Benchmark on agreed devices with 10k/50k data, test reduced motion, keyboard/focus, 360px layout and contrast, actual iOS/Android offline. |
| AT-028 | Link all requirements to test evidence, assess critical/high defects and score thresholds, verify G01–G06 decisions; block release if any mandatory gate fails. |
| AT-029 | Check source records and rights manifest; confirm no fabricated location, no unsupported TRL, unknown denominator N/A and field-level evidence. |
| AT-030 | Index synthetic linked records; search across fields and verify correct filters, evidence links, historical records and no private leakage. |
| AT-031 | Simulate denied storage, quota exceeded, interrupted save, stale cache; show accurate state, memory fallback and export, no false saved indicator. |
| AT-032 | Static/code review for single authoritative functions; pure formula tests; dependency lock, schema migration, no duplicate overrides, build reproducibility. |
| AT-033 | Inspect splash, footer, report, README and distribution metadata; exact attribution/slogan; no unauthorised third-party marks. |
| AT-034 | Test event dates vs visitor access, local time zone, unknown hours, conflicting access source; no routing outside verified/confirmed access assumptions. |

## Mandatory pure-function regression cases
| Case | Input | Expected |
|---|---|---|
| U01 | 09:00–17:00 | 480 min |
| U02 | 17:00–09:00 | Invalid day |
| U03 | Day 480, breaks 60, transfers 60, meetings 60, buffer 30 | 270 discretionary min |
| U04 | 270 / 20 dwell | 13 estimated additional stops |
| U05 | 60 min day, 90 min obligations | Infeasible; no false success |
| U06 | 1000 m, 4 km/h | 15 min |
| U07 | Missing scale or route | Unknown; not zero; allowance marked estimated if chosen |
| U08 | 09:00–09:30 and 09:30–10:00 | No overlap |
| U09 | 09:00–09:30 and 09:29–10:00 | Conflict |
| U10 | Break length 0 | No break item; planner terminates |
| U11 | Company appears under 3 categories | One default visit |
| U12 | User explicitly schedules separate booth appointment | Separate legitimate visit/time block |
| U13 | 3 completed / 12 planned | 25% |
| U14 | 2 covered / 11 selected | 18.18% before display rounding |
| U15 | Zero applicable denominator | N/A |
| U16 | Unknown official total | Coverage N/A |
| U17 | Fixed time outside window | Visible invalid item/conflict |
| U18 | Manual sequence changed | Preserved until user approves another plan |
| U19 | Unscheduled selected stop | Listed with reason |
| U20 | Public package update | Private record byte content unchanged |
| U21 | Invalid planOrder ID/date/duplicate | Reject or stage for review; never unchecked merge |
| U22 | Same visit linked to appointment | Count single time block |
| U23 | Cancelled appointment | Excluded from future time budget, history retained |
| U24 | Revision changes map | Old dependent location flagged stale |
| U25 | Restore invalid relationship | Roll back transaction |
| U26 | All candidates unlocated | Terminate; unscheduled list, no fabricated route |

Include boundary, invalid data, property-based termination and monotonic progress tests; exact input validation, no state mutation in pure functions. Run equivalent unit suite in both builds; expose a documented `runSelfTests()` portable diagnostic (or equivalent console hook) for agreed calculations. No results fabricated.

## Quality dimensions and scoring
Weights: data accuracy 25%; functional completeness 20%; UI/UX 15%; offline reliability 15%; performance 10%; security/privacy 5%; compatibility 5%; maintainability 5%. Weighted score = sum(weight × dimension score / 100). Proposed acceptance ≥90/100 and each dimension ≥80. Score based on reviewed evidence, not arbitrary default slider values. Mandatory release conditions override aggregate score: no critical/high defects; 100% mandatory tests passed; no invented/misleading data; backup/restore verified; physical iPhone/iPad offline test passed; owner approval. No critical test may be skipped or waived by arithmetic. Any reduced-scope preview must be explicitly labelled and approved separately; no full-release claims.

## Performance targets (proposed)
| Measure | Target |
|---|---|
| Cached usable startup excluding optional splash overlay | ≤3 s |
| Splash | 6 s, skippable; 5–7 s normal transition |
| Workspace transition | ≤300 ms |
| Search | ≤500 ms |
| Standard daily visitor itinerary | ≤2 s |
| Normal local save | ≤500 ms |
| Stress dataset | 10,000 exhibitors; 50,000 public product records |

Measure reference devices, dataset size, browser version, cold/warm cache, storage state and repeated runs (report median and p95); agree exact workload before test. Large asset handling separate, no untested guarantees. Accessibility: WCAG 2.2 AA target, axe + manual keyboard, screen-reader and contrast checks, no unintended overflow at 360px, 44px touch targets, reduced motion, RTL/LTR all views. No unexplained runtime errors, invalid references, private leakage or forbidden portable network requests.

## Physical compatibility matrix
| Platform | Required execution checks |
|---|---|
| iPhone | Real Safari and installed PWA, airplane mode, close/reopen, capture, save/export/restore; portable support explicitly verified or documented unsupported. |
| iPad | Real Safari/PWA portrait/landscape, same offline and storage checks. |
| macOS | Safari, Chrome, Firefox; standalone direct file:// and hosted mode. |
| Windows | Edge, Chrome, Firefox; standalone direct file:// and hosted mode. |
| Android | Real Chrome and installed web app, offline and recovery; portable support checked where applicable. |

Test first install, cached relaunch, cache invalidation, offline reload, storage eviction simulation, permission denied, file preview with JS disabled, import/export, print, language/theme, keyboard, actual network trace. Chromium simulation alone is insufficient. No claim of universal local HTML support if unsupported. Verify file size and resource list; no external src/href/@import/url beyond embedded assets in portable edition, no remote network calls, inspect visible reference URLs separately. Record blocked tests explicitly.

## Defects and release evidence
S1 critical: data loss, privacy breach, blank screen, application failure; S2 high: essential feature broken or misleading information; both block release. S3 medium: partial function/significant UX issue, owner review; S4 low: cosmetic/nonessential, may defer; S5 enhancement: backlog. Record ID, severity, environment, steps, expected/actual, evidence, owner, fix commit, retest. Release bundle includes RTM results, test logs/screenshots, actual device evidence, dataset coverage and limitations, schema/package version, security and licence review, build manifest/checksums, rollback notes, approval record. No release authorised by this plan.
