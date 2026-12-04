# Data acquisition and governance

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

## Scope and sources
D06 establishes Collect → Extract → Standardise → Verify → Approve → Publish → Maintain. The source register is field-specific: S1 official organiser/government, S2 national pavilions/associations, S3 corporate publications, S4 reputable secondary sources, S5 direct field evidence, S6 unsupported or historical leads. Source authority depends on the claim; manufacturer claims are attributed, not independently verified performance. Never turn an unsupported statement into a fact.

### Historical source leads (not freshly checked for this consolidation)
| Source | URL / role |
|---|---|
| Official organiser | https://www.airshow.com.cn/ |
| Official site plan listing | https://www.airshow.com.cn/Category_1383/Index.aspx |
| Official visitor information lead | https://www.airshow.com.cn/Category_1432/Index.aspx |
| Transport information lead | https://zhjt.airshow.com.cn/ |
| BDLI pavilion | https://www.bdli.de/en/dates/airshow-china |
| Kallman pavilion | https://www.kallman.com/show/airshow-china-2026/ |
| Secondary booth plan lead | https://zh.bendibao.com/xiuxian/20261130/107521.shtm |
| Secondary directory lead | https://dixiaokong.cn/airshow-2026 |
| Legacy secondary report | https://skyfamily.com.cn/en/news/1/4964.html |

Conversation planning baseline: Airshow China, Zhuhai, 7–13 December 2026; professional days were first reported as 7–10 then corrected to 8–10 December, public days 11–13; registration deadline reportedly 4 December. Treat all as historical leads until the organiser's current original notices are retrieved. Visitor eligibility, event opening date and daily operating hours are separate fields. Reported 1,100+ exhibitors, 50 countries/regions and three zones are not an audited denominator. A reported 27 November map revision and older map references must be reconciled against actual files. Do not display these as newly verified facts. Original official detailed booth list and full map were not acquired in prior work. No new source verification is asserted here.

## Data packages
DP01 Exhibition Master (dates, access, programme rules); DP02 Exhibitor Master (all obtainable entries); DP03 Geographical Database (official public visitor maps, zones, halls, booth assignments, ordinary public routes); DP04 Taxonomy (fixed codes); DP05 Product Register (public descriptive records); DP06 Programme (public events); DP07 Evidence Library (permitted maps and documents); DP08 Reference Register (provenance, revisions). Each independently versioned with manifest and compatibility checks. Public/redistributable vs private/local-only must be distinguished before packaging.

## Acquisition pipeline and administration
1. Acquire lawful original sources, save metadata and exact revision, record retrieval time and limitations. Preserve originals separately from derived records when rights permit.
2. Extract structured tables from CSV/XLSX, original PDFs, images or web sources during controlled preparation. OCR/translation output is a candidate; verify against originals. Field application supports JSON/CSV and manual entry; other formats may be attached or processed outside offline runtime.
3. Normalise names, original Chinese text, aliases, corporate groups, subsidiaries and event identity. Flag possible duplicates; human-reviewed merge only.
4. Validate field types and referential integrity, source scope, dates, map revision, rights, conflicts and public/private status. Mark unknown and conflicting fields; never assume missing booth data.
5. Stage additions and revisions in a review queue; compare with prior values and source evidence. Human approves or rejects; preserve previous assertion and rationale. No direct overwrite by AI extraction.
6. Publish approved versioned public package; maintain hash/manifest when supported, coverage statement, source registry, revision history, rollback and release notes. Private data stays separate.
7. Update independently of application release. Revalidate impacted schedules and records; user approves changes. Do not silently shift appointments.

Admin workspace: Data Import Centre, Source Register, Verification Queue, Conflict Resolution, Duplicate Manager, Classification Review, Map Administration, Revision History, Data Quality Centre, Dataset Export. Keep out of primary field navigation. Provide filters, bulk review with explicit confirmation, and audit trail.

## Verification rules
A source may support corporate name but not participation; participation does not prove booth, display or product readiness. Verify location using current event/hall source and map revision; conflicting location blocks verified route. General product portfolio and exhibited product are independent associations. Evidence type (document, observation, statement) and verification status are independent. Preserve source field path, title, issuing entity, URL/file, edition, page/section, original value, checked date, reviewer, status, rationale and prior versions. Do not infer classification or TRL from names or marketing alone. Use public knowledge tags only; no performance scoring, procurement shortlists or military operational assessment.

## Quality dashboard and release criteria
Directory coverage = reconciled collected unique participants / known authoritative total × 100; unknown total → unavailable, estimated total → clearly label estimate. Identity verification = verified identities / collected records; location verification = verified booth-linked participants / collected records; zero denominator → N/A. Record completeness = populated applicable groups / applicable groups, with six equally weighted groups (corporate, exhibition, classification, products, map, sources) as proposed starting method; each group may be fractionally complete. Completeness never implies verification. Show duplicate candidates, conflicts, missing sources, outdated records, unknown locations, unclassified records and pending corrections. For publication require 100% unique IDs, valid references, traceable factual assertions; zero invented locations, unresolved duplicate identities in approved data, or unlabelled unverified facts. Verified routes require verified public path and booth access. Maximum obtainable coverage is a goal, not guarantee. Missing data must be visible; full release cannot claim complete directory without reconciled authoritative list.

## Map preparation
Use official floor plans with provenance and redistribution rights; preserve original image as reference. Digitise public visitor features and booth identifiers with review, not fictional geometry. Calibrate scale from authoritative dimensions; otherwise mark distance unknown. Model separate zones and published visitor transfers; avoid routing through booths, closed or restricted areas. Maintain map revision and invalidate dependent locations if revision changes. Provide manual position entry and search even when verified route unavailable. Respect organiser restrictions; no security-sensitive site details or restricted access mapping.

## Release blockers
Original complete directory, reliable hall/booth assignment, verified public maps, access windows and map rights remain outstanding. Acquire and validate before claiming operational readiness for actual visit. If incomplete, deliver an explicitly limited preview with verified subset, unavailable route warnings and manual itinerary; no claims of full readiness.
