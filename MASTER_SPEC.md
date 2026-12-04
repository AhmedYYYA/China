# MASTER PROJECT SPECIFICATION — TECHNICAL VISIT PLATFORM

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

**Initial edition:** LAYERED DEFENCE — AIRSHOW CHINA 2026  
**Owner and design attribution:** Ahmed Younis Alhammadi  
**Copyright:** © 2026 Ahmed Younis Alhammadi. All Rights Reserved.  
**Slogan:** Precision in Planning. Excellence in Execution. / دقة في التخطيط، تميز في التنفيذ.

## Executive mandate
Build a reliable, reusable, bilingual exhibition visit planning and knowledge-management platform. The core purpose is ordinary public visitor logistics, efficient movement, structured documentation, evidence traceability and post-visit reporting. Retain complete obtainable exhibitor records with a dedicated L01–L11 descriptive knowledge workspace. Initial event is Zhuhai; permanent master data is independent of any one event. No operational defence design, weapons employment or procurement recommendations, tactical optimisation, classified information or restricted venue mapping.

This master supersedes the earlier standalone-only specification wherever decisions changed. The portable build remains a single offline HTML; the primary development codebase is modular and can generate both editions. The owner has explicitly approved D01–D09 including D02, and authorised M00 documentation initialisation in the existing private repository AhmedYYYA/China. G01 baseline approval is recorded. Actual UX approval, data verification, implementation acceptance and deployment remain separate gates. No application or dataset was built or tested in M00.

## Reading guide
This self-contained master incorporates the specialist documentation in full (including historical UI vocabulary at the end). Sections are ordered by decisions, governance, data, design, engineering, delivery and acceptance. Separate working files in the ZIP mirror these sections for repository use. Cross-references to files identify those modular equivalents. Approved decisions are binding; proposed stack details, field limits, numerical QA targets and licence remain proposals until ratified; repository AhmedYYYA/China is approved and verified private. Unknown facts stay unknown; historical source leads are not fresh verification.

## Contents
1. Decision register (`DECISIONS.md`)
2. Data acquisition and governance (`DATA_GOVERNANCE.md`)
3. Data dictionary and schema contracts (`DATA_DICTIONARY.md`)
4. User journeys and visit planning methodology (`USER_JOURNEYS.md`)
5. Design system and UX architecture (`DESIGN_SYSTEM.md`)
6. Technical architecture and GitHub strategy (`ARCHITECTURE.md`)
7. Security, privacy and information handling (`SECURITY.md`)
8. Product roadmap and approval gates (`PRODUCT_ROADMAP.md`)
9. Engineering agent protocol (`AGENTS.md`)
10. Requirements traceability matrix (`TRACEABILITY_MATRIX.md`)
11. Acceptance testing and quality assurance (`TEST_PLAN.md`)
12. Project status and blockers (`PROGRESS.md`)
13. Documentation change history (`CHANGELOG.md`)
14. Legacy implementation reference (`LEGACY_REFERENCE.md`)

---

## 01. Decision register

*Working document: `DECISIONS.md`*

The owner retains final approval authority. The owner explicitly approved all nine decisions, including final ratification of D02, and authorised documentation-only M00 initialisation in AhmedYYYA/China after private visibility was verified. This does not authorise deployment, approve final mockups or certify implementation.

| ID | Decision | Status | Binding outcome |
|---|---|---|---|
| D01 | Database scope C | Approved | Complete obtainable public directory, dedicated L01–L11 filter; no invented entries. |
| D02 | Adaptive depth C | Approved | Basic profiles for all; enriched relevant profiles; expand any record. |
| D03 | Hybrid mapping C | Approved | Official map reference plus verified interactive public visitor features. |
| D04 | Hybrid planning C | Approved | Manual, automatic and hybrid visitor scheduling; owner controls proposals. |
| D05 | Integrated knowledge management C | Approved | Adaptive capture, linked evidence, questions, verification, reporting and multi-event history. |
| D06 | Integrated data governance C | Approved | Staging, independent packages, field provenance, verification, duplicate review and revisions. |
| D07 | Adaptive executive and field workspace C | Approved | Six main workspaces, three contexts, bilingual responsive design. |
| D08 | Modular dual-edition C | Approved | Shared source, hosted offline-capable web edition and portable single-file edition; local private data. |
| D09 | Controlled engineering and acceptance C | Approved | Milestones, independent role responsibilities, traceable tests, owner release gates. |

### Decision precedence
Newer explicit owner decisions supersede earlier conflicting ones. The old single-file-only development mandate is superseded by D08, but its offline guarantees still apply to the portable build. Six seconds (within the original 5–10 second window) with immediate skip supersedes the original seven-second target. No login supersedes earlier password discussion. Six main workspaces supersede the legacy fourteen-menu layout; retain functionality through subviews. The approved visual direction is not final high-fidelity design acceptance. D09 Option C was approved by name in the conversation even though its original option text was truncated; the roadmap and gates preceding that option define its scope.

### Additional decisions to record before implementation
- O01: D02 ratified; existing repository `AhmedYYYA/China` selected; private visibility verified; M00 documentation/scaffolding authorised. Licensing and dependency choices remain open. Deployment is not authorised.
- O02: Approve final wireframes and high-fidelity prototypes at G03; prior interface designs were rejected.
- O03: Confirm actual event dates, access days, opening hours, official directory and map revision through original sources before using them for live planning.
- O04: Confirm build tooling and device/storage compatibility; agree reference devices, measured performance targets, attachment limits and import package sizes.
- O05: Decide distribution rights for each map, brochure and photograph. Publicly accessible does not imply redistributable.
- O06: Decide whether any future online collaboration, accounts or cloud backups are required. None are included initially.

Change requests must record ID, reason, impacted requirements, data/security implications, test updates, owner decision and date. Never silently reinterpret a frozen decision. All numerical targets below are proposed engineering acceptance baselines unless a specific decision fixed them.


---

## 02. Data acquisition and governance

*Working document: `DATA_GOVERNANCE.md`*

### Scope and sources
D06 establishes Collect → Extract → Standardise → Verify → Approve → Publish → Maintain. The source register is field-specific: S1 official organiser/government, S2 national pavilions/associations, S3 corporate publications, S4 reputable secondary sources, S5 direct field evidence, S6 unsupported or historical leads. Source authority depends on the claim; manufacturer claims are attributed, not independently verified performance. Never turn an unsupported statement into a fact.

#### Historical source leads (not freshly checked for this consolidation)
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

### Data packages
DP01 Exhibition Master (dates, access, programme rules); DP02 Exhibitor Master (all obtainable entries); DP03 Geographical Database (official public visitor maps, zones, halls, booth assignments, ordinary public routes); DP04 Taxonomy (fixed codes); DP05 Product Register (public descriptive records); DP06 Programme (public events); DP07 Evidence Library (permitted maps and documents); DP08 Reference Register (provenance, revisions). Each independently versioned with manifest and compatibility checks. Public/redistributable vs private/local-only must be distinguished before packaging.

### Acquisition pipeline and administration
1. Acquire lawful original sources, save metadata and exact revision, record retrieval time and limitations. Preserve originals separately from derived records when rights permit.
2. Extract structured tables from CSV/XLSX, original PDFs, images or web sources during controlled preparation. OCR/translation output is a candidate; verify against originals. Field application supports JSON/CSV and manual entry; other formats may be attached or processed outside offline runtime.
3. Normalise names, original Chinese text, aliases, corporate groups, subsidiaries and event identity. Flag possible duplicates; human-reviewed merge only.
4. Validate field types and referential integrity, source scope, dates, map revision, rights, conflicts and public/private status. Mark unknown and conflicting fields; never assume missing booth data.
5. Stage additions and revisions in a review queue; compare with prior values and source evidence. Human approves or rejects; preserve previous assertion and rationale. No direct overwrite by AI extraction.
6. Publish approved versioned public package; maintain hash/manifest when supported, coverage statement, source registry, revision history, rollback and release notes. Private data stays separate.
7. Update independently of application release. Revalidate impacted schedules and records; user approves changes. Do not silently shift appointments.

Admin workspace: Data Import Centre, Source Register, Verification Queue, Conflict Resolution, Duplicate Manager, Classification Review, Map Administration, Revision History, Data Quality Centre, Dataset Export. Keep out of primary field navigation. Provide filters, bulk review with explicit confirmation, and audit trail.

### Verification rules
A source may support corporate name but not participation; participation does not prove booth, display or product readiness. Verify location using current event/hall source and map revision; conflicting location blocks verified route. General product portfolio and exhibited product are independent associations. Evidence type (document, observation, statement) and verification status are independent. Preserve source field path, title, issuing entity, URL/file, edition, page/section, original value, checked date, reviewer, status, rationale and prior versions. Do not infer classification or TRL from names or marketing alone. Use public knowledge tags only; no performance scoring, procurement shortlists or military operational assessment.

### Quality dashboard and release criteria
Directory coverage = reconciled collected unique participants / known authoritative total × 100; unknown total → unavailable, estimated total → clearly label estimate. Identity verification = verified identities / collected records; location verification = verified booth-linked participants / collected records; zero denominator → N/A. Record completeness = populated applicable groups / applicable groups, with six equally weighted groups (corporate, exhibition, classification, products, map, sources) as proposed starting method; each group may be fractionally complete. Completeness never implies verification. Show duplicate candidates, conflicts, missing sources, outdated records, unknown locations, unclassified records and pending corrections. For publication require 100% unique IDs, valid references, traceable factual assertions; zero invented locations, unresolved duplicate identities in approved data, or unlabelled unverified facts. Verified routes require verified public path and booth access. Maximum obtainable coverage is a goal, not guarantee. Missing data must be visible; full release cannot claim complete directory without reconciled authoritative list.

### Map preparation
Use official floor plans with provenance and redistribution rights; preserve original image as reference. Digitise public visitor features and booth identifiers with review, not fictional geometry. Calibrate scale from authoritative dimensions; otherwise mark distance unknown. Model separate zones and published visitor transfers; avoid routing through booths, closed or restricted areas. Maintain map revision and invalidate dependent locations if revision changes. Provide manual position entry and search even when verified route unavailable. Respect organiser restrictions; no security-sensitive site details or restricted access mapping.

### Release blockers
Original complete directory, reliable hall/booth assignment, verified public maps, access windows and map rights remain outstanding. Acquire and validate before claiming operational readiness for actual visit. If incomplete, deliver an explicitly limited preview with verified subset, unavailable route warnings and manual itinerary; no claims of full readiness.


---

## 03. Data dictionary and schema contracts

*Working document: `DATA_DICTIONARY.md`*

### 1. Data boundaries
Separate the versioned application, public master knowledge, exhibition-specific package and private workspace. Use relational-style entities and explicit foreign keys in IndexedDB, with equivalent serialisable contracts for import/export. No entity-specific source statement proves another field. Use field-level assertions and provenance. All dates use ISO internally; event time is IANA timezone-specific (Zhuhai: Asia/Shanghai). All strings are plain text, trimmed and length-limited. IDs are opaque, stable, generated locally, unique per entity type; prefixes below are examples, not security boundaries.

#### Common field rules
Every entity has `id` (required unique string), `createdAt` and `updatedAt` (valid UTC ISO instant; generated), `revision` (positive integer, initial 1). Public records have `assertionIds[]` (default empty) and `recordStatus` (draft/approved/retired, draft). Optional text defaults to empty string; optional references and unknown numbers/dates default to null; arrays default to empty and deduplicate by ID. Never substitute zero for unknown. Required foreign keys must resolve. Deletion of referenced master records is blocked or archived; an explicit reviewed merge preserves aliases and relationship history. Proposed size limits are configurable and tested; reject rather than silently truncate.

### 2. Entity field contracts
Notation: `!` required; `?` optional; text is bounded; `ref(X)` is validated reference. A required record can be incomplete at staging time but cannot be published as approved unless required fields validate. Field assertions may mark unknown fields; do not fabricate a value to satisfy completeness.

| Entity | Field contracts and defaults | Relationships / validation |
|---|---|---|
| Exhibition EVT | nameEn!, nameAr?, nameZh?, edition?, country?, city?, venue?, organiser?, officialUrl?, timeZone! (valid IANA), startDate!, endDate!, accessWindows[], programmeIds[], datasetVersion! | End ≥ start; visitor-access windows separate from event dates. |
| AccessWindow | eventId!, date!, visitorType!, startTime?, endTime?, accessStatus, sourceIds[] | Local event date; confirmed hours required for verified scheduling. |
| Zone ZON | eventId!, name!, description?, mapIds[] | Belongs to exhibition. |
| Hall HAL | zoneId!, name!, hallCode!, mapIds[] | Unique code within zone. |
| Booth BTH | hallId!, boothCode!, label?, mapId?, publicAccessNodeId?, geometry?, locationStatus | Unique code within hall; geometry must belong to that map. Unknown location remains null. |
| Map MAP | eventId!, zoneId?, hallId?, title!, assetId!, revisionLabel?, sourceId!, scaleMPerUnit?, coordinateSystem!, permissionStatus | Map dimensions positive; calibrated scale nullable; revision and rights required for distribution. |
| VisitorNode / VisitorEdge | mapId!, nodeId!, x!, y!, kind; edge endpoints!, lengthM?, accessStatus!, direction?, sourceId? | Ordinary public visitor navigation only; no restricted areas; coordinates bounded by map; no unsupported connections between zones. |
| VisitorFacility | eventId!, mapId?, publicNodeId?, type!, name!, hours?, verificationStatus | Publicly designated services, e.g. rest areas, information desks. |
| Company CMP | nameEn!, nameZh?, nameAr?, aliases[], parentCompanyId?, country?, kind=other, overview?, officialWebsite?, publicBusinessContact?, classificationStatus=unclassified | Stable across exhibitions; subsidiaries not automatically merged. Unknown country allowed with explanation. |
| Participation PTC | eventId!, companyId!, status=unverified, boothIds[], displayName?, sourceIds[] | Unique company/event master relation; multiple booths; independent participation and location status. |
| Product PRD | companyId!, officialName!, description?, publiclyStatedPurpose?, publicDevelopmentStatus?, trl?, evidenceIds[], photoIds[] | TRL integer 1–9 or null; evidence mandatory for any TRL value. Public descriptive information only. |
| DisplayAssociation | participationId!, productId!, displayStatus=unverified, sourceIds[] | General portfolio ≠ confirmed display. |
| Classification | code!, labelAr!, labelEn!, abbreviation? | Frozen L01–L11; no new codes without owner approval. |
| ClassificationAssociation | entityType!, entityId!, code!, role=secondary, assertionIds[], status=unverified | Many-to-many public knowledge tags; at most one primary per subject if assigned. Do not infer from name alone. |
| ProgrammeItem | eventId!, title!, date!, startTime?, endTime?, publicLocation?, sourceIds[], status | Published public programme; unknown timing not treated as fixed. |
| Visit VST | participationId!, boothId?, selected=false, objective?, priority=P2, durationMin=20, date?, status=pending, locked=false, preferredOrder?, startActual?, endActual?, notes? | Duration integer 5–240; date within applicable access window; explicit repeat visit permitted. |
| Appointment APT | eventId!, participationId?, visitId?, title!, date!, startTime!, durationMin=30, locationId?, status=pending, notes? | Fixed time; end within day; detect overlaps; no auto movement without approval. |
| DayPlan | eventId!, date!, openingTime?, closingTime?, breakMinutes=60, contingencyMinutes=30, transitionBufferMin=5, walkingSpeedKmh=4, startingNodeId?, endingNodeId?, mode=hybrid, orderedVisitIds[], planRevision | Editable defaults, not official hours. Validate day constraints, references and duplicate IDs. |
| VisitRecord | visitId?, participationId?, title!, captureMode=quick, recordedAt!, summary?, observation?, questionAnswerIds[], evidenceIds[], representativeIds[], status=draft | Preserve drafts; standalone notes allowed with explicit event context. |
| Representative | companyId?, name?, role?, businessContact?, consentContext? | Private workspace only; minimise personal information. |
| Question QST | text!, category!, classificationCodes[], companyIds[], active=true | Reusable general public-information question; Q01–Q10 categories below. |
| Answer ANS | questionId!, visitRecordId?, text?, status=unanswered, sourceIds[], evidenceIds[], reviewStatus=unverified | Status unanswered/partial/answered/requires_verification. |
| Evidence EVD | kind!, title!, description?, capturedAt?, issuer?, sourceId?, assetId?, linkedEntityIds[], permissionStatus, verificationStatus | Central metadata; one asset may link to multiple records. |
| Asset | mime!, bytes!, byteLength!, checksum?, originalFilename!, rightsStatus!, storageScope! | Binary local storage; validate real file type; no executable payloads. |
| Finding FND | title!, statement!, evidenceIds[], assertionIds[], linkedEntityIds[], reviewStatus=draft | Preserve source attribution; no automatic confirmation. |
| Gap GAP | subject!, companyId?, classificationCodes[], reason?, priority=medium, owner?, dueDate?, evidenceIds[], status=open | Open/requested/received/under_review/closed; closure requires recorded reason. |
| FollowUp FUP | gapId?, companyId?, action!, owner?, dueDate?, status=open, notes? | Private task; no automatic outreach. |
| Reference REF | title!, issuer?, sourceKind!, urlOrFilename!, publicationDate?, retrievedAt?, pageOrSection?, revisionLabel?, usageRights?, limitations? | Missing publication date explicit; verified check date only when actually checked. |
| Assertion | subjectType!, subjectId!, fieldPath!, value?, sourceIds[], status=unverified, checkedAt?, checkedBy?, rationale?, supersedesId? | Preserve historical conflicting values; field-level status, not company-wide. |
| Revision REV | entityType!, entityId!, previousRevision?, newRevision!, changedAt!, reason!, sourceIds[] | Append-only audit history; private change history stays local. |
| Report | eventId!, reportType!, title!, scope?, generatedAt!, sections[], sourceIds[], status=draft, snapshotRevision? | Editable; final approval records version; preserve citations and unknowns. |
| Settings | language=ar, theme=system, digits=western, calendar=gregory, activeEventId?, activeDate?, context=prepare | Enums validated; Arabic RTL, English LTR, optional Hijri display; dates remain ISO. |

#### Enumerations
Company kind: OEM, integrator, sensor, component, research, startup, other. Participation: confirmed, reported, unverified, cancelled. Visit/appointment: pending, visited/completed, deferred, cancelled; draft selections separate from completed history. Public display: confirmed, reported, unverified, not_displayed. Verification: verified, corroborated, attributed/company_statement, direct_observation, unverified, conflicting, unknown. Keep source kind separate: organiser, institution, corporate, secondary, field, unsupported. Rights: permitted, restricted, unknown. Only permitted material may be redistributed. Evidence kind: photo, publication, business_card, meeting_record, presentation, reference, other. Gap and answer status as above. Q01 corporate background; Q02 public portfolio; Q03 public R&D activities; Q04 public technology announcements; Q05 published standards; Q06 training/education; Q07 publicly described industrial cooperation; Q08 public documentation; Q09 public events; Q10 general follow-up.

### 3. Frozen taxonomy
| Code | Arabic | English | Display abbreviation |
|---|---|---|---|
| L01 | الإنذار المبكر والاستشعار | Early Warning & Sensors | EWS |
| L02 | الدفاع الجوي والصاروخي بعيد المدى | Long-Range Air & Missile Defence | LRAD / BMD |
| L03 | الدفاع متوسط المدى | Medium-Range Air Defence | MRAD |
| L04 | الدفاع قصير المدى | Short-Range Air Defence | SHORAD |
| L05 | الدفاع قصير المدى جداً | Very Short-Range Air Defence | VSHORAD |
| L06 | مكافحة الطائرات دون طيار | Counter-UAS | C-UAS |
| L07 | الحرب الإلكترونية | Electronic Warfare | EW |
| L08 | أسلحة الطاقة الموجهة | Directed Energy Weapons | DEW |
| L09 | القيادة والسيطرة | C4ISR | C4ISR |
| L10 | الدفاع السلبي والحماية | Passive Defence & Protection | PD |
| L11 | التكامل والتشغيل البيني | Integration & Interoperability | Integration |


These are descriptive knowledge categories, not an operational defensive architecture. Preserve Arabic/English meanings and ordering. Non-relevant companies remain in the full directory. Classification can be unassigned.

### 4. Import, export and migration
Every package envelope includes `schemaVersion`, `packageType`, `datasetVersion`, `createdAt`, `eventId` where applicable, `records`, `manifest` (asset list, sizes, hashes where supported), and source provenance. Define JSON Schema contracts before M04; this document is the conceptual contract, not an executable schema. Staging validates exact field types, ranges, enums, IDs, relationships and file limits; reject unsupported major schemas. Parse into allowlisted fields, not untrusted object merges. Show additions, corrections, conflicts, unchanged and rejected records before applying; atomic commit, rollback and backup. Never overwrite private records when updating public packages. Deduplicate by stable ID and reviewed identity matching, not automatic name merge. CSV imports require preview and column mapping; XLSX/PDF preparation can be outside field application.

Legacy V1/V2 mapping: `companies` → Company + Participation + Booth when supported + Visit only if selected or historically visited; `tech` → Product and optional classification; `meetings` → Appointment; `notes` → VisitRecord + Evidence/Asset; `gaps` → Gap; `refs` → Reference; `planOrder[day]` → DayPlan orderedVisitIds after validating IDs and dates. Legacy `x/y`, `mapImage`, `scale/height` retain source/status as unverified until validated, never imply a navigable corridor. Preserve raw backup, map source IDs, record unresolved references in staging, test rollback. Do not treat legacy seed records as confirmed participation. Migration must be idempotent or explicitly reject repeated import; no silent data loss.

### 5. Proposed field limits and integrity
Initial defaults from legacy: text up to 12,000 characters per long field, ID max 100, visit duration 5–240 minutes, speed 0.5–10 km/h, per-transition buffer 0–60 minutes, nonnegative break and contingency totals fitting the day. These are starting constraints, not fixed limits for all entity types. Do not retain legacy 2,000-record cap: stress target is 10,000 exhibitors and 50,000 products. Set explicit attachment/import limits from storage measurements; warn before quota exhaustion. Validate at UI, import and persistence boundaries. Use stable references in reports and backups.


---

## 04. User journeys and visit planning methodology

*Working document: `USER_JOURNEYS.md`*

### Users and operating contexts
Primary user is a professional visitor preparing, conducting and consolidating a technical exhibition visit. Secondary users review exported reports. Initial edition is single-user, local-first; no account or multi-user sync. Prepare: browse event, search complete directory, check public sources, select interests, prepare questions, schedule appointments and check offline readiness. Explore: Today workspace, next stop, public visitor map, mark completion, add permitted records and replan. Consolidate: review evidence, resolve conflicts, manage outstanding questions and generate editable reports. Context changes emphasis, never deletes or hides access to underlying records.

### Journey acceptance flows
| Journey | Steps | Expected result |
|---|---|---|
| First open | Launch → six-second intro or skip → choose event/dashboard | Useful interface even with incomplete dataset; clear status and no credentials. |
| Discover | Global search → directory → filter L01–L11 or full directory → profile | One master company with multiple categories and booths; evidence status visible. |
| Prepare | Select visit → assign personal objective/priority/duration/day → questions → appointments | User-selected list distinct from full directory; duplicate physical visits avoided by default. |
| Explore maps | Choose zone/hall → search booth → open company → select starting point | Official map revision visible; unverified locations cannot be presented as verified directions. |
| Plan | Choose manual/automatic/hybrid → set time budget → generate preview → review conflicts → approve | No silently omitted visits; clear fixed appointments, breaks and unknown transfer times. |
| On site | Today → next activity → record actual times → completed/deferred/cancelled → review proposed changes | History retained; locked appointments protected; user approves changes. |
| Capture | Quick/structured/detailed → linked company/date → observations/answers → attach permitted evidence → save | Draft recoverable; shared records linked without duplicated file. |
| Verify | Open assertion → compare sources → mark conflicting or approve supported change | Original evidence remains; review trace visible. |
| Follow up | Identify gap → assign owner/due date → requested → received → under review → closed | Track outstanding administrative information; no automatic correspondence. |
| Report | Choose event/date/category/company scope → generate → edit → approve → print/PDF/export | Traceable claims, clear uncertainty, source list and visit outcomes. |
| Recover | Export private backup → restore in fresh instance → verify counts and attachments | Valid records restored; no public exposure or corruption. |

### Planning rules (ordinary public visitor logistics)
Knowledge order (L01–L11) is independent of physical itinerary. No automated military capability ranking; P1–P4 are user-assigned personal visit priority (essential, important, exploratory, optional). Defaults: P1 40, P2 20, P3 10, P4 5 minutes, editable 5–240. Duplicate selection across categories is one visit by default; intentionally separate appointments or different booths may be separate records. Manual mode preserves user order and time locks; automatic mode proposes scheduling; hybrid mode preserves user constraints and proposes remaining programme. Scheduling must respect the confirmed visitor-access window, fixed appointments, locked entries, breaks, contingency and public-route availability. Unknown access hours or paths require manual confirmation; do not represent fallback as verified.

- All times are local event minutes from midnight, date-specific. Reject malformed times, end ≤ start, invalid dates and durations. User-entered hours are assumptions, not official hours. Fixed events must fit within day or be flagged; conflicts if `a.start < b.end && b.start < a.end`. Adjacent intervals do not conflict. Zero break duration creates no break entry. No infinite loops; planner must terminate and advance time or remove a candidate on every iteration.
- Day budget = close − open; discretionary minutes = max(0, day budget − fixed time − breaks − contingency − estimated transfers). Treat fixed meetings and linked booth visits as one time block if same activity; no double counting. If obligations exceed budget, flag infeasible rather than silently clamp to success. Estimated extra visits = floor(discretionary minutes / positive mean dwell minutes); estimate only.
- Walking time for a verified public path with measured length = distance metres × 60 / (1000 × speed km/h). Use public walkway and transfer estimates only; avoid straight lines through stands. Unknown scale or route → null and a visible unmeasured flag; optional user-entered allowance (legacy reviewed edition default 10 min) remains explicitly estimated. Transition buffer default 5 min; add once per actual transfer. Verified routing excludes unverified or closed segments and unresolved booth access. Separate zone transfers use published transport times or user-confirmed estimate, never zero by assumption.
- Preserve fixed times and locked visits; plan feasibility before ordering. Group public visitor stops to reduce repeated walking; never silently remove selected stops. Unscheduled list gives reason: missing location, access not established, insufficient time, appointment conflict, or user deferral. Manual ordering is explicit and validated; do not silently override it. Preview revisions and require approval; preserve completed history and original plan. Late/early visits, cancellations, newly discovered companies and public access changes trigger a new proposal, not automatic overwrite. No live GPS dependency.

### Administrative KPIs
| Metric | Definition |
|---|---|
| Visit completion | Completed selected eligible visits / planned eligible visits × 100; exclude cancelled, show denominator and scope. |
| Classification coverage | Distinct selected categories represented by completed visits / selected categories × 100; show counts and full 11-domain coverage separately if useful. |
| Priority completion | Completed planned P1 / planned P1 × 100. |
| Time utilisation | Recorded productive minutes / available minutes × 100; avoid overlapping time double count. |
| Walking proportion | Recorded walking minutes / available minutes × 100; estimates separately labelled. |
| Meeting completion | Completed non-cancelled appointments / non-cancelled planned appointments × 100. |
| Information collection | Answered assigned questions / applicable assigned questions × 100; partial and unverified separately. |
| Outstanding gaps | Count non-closed gaps for selected scope. |
| Documentation completeness | Completed required applicable fields / applicable required fields × 100. |

Zero denominator → N/A, not 100%. Distinguish planned, actual and estimated, and event/day filters. Do not use administrative indicators as capability effectiveness assessments.

### Capture and reporting
Quick capture 30–60 sec; structured 3–5 min; detailed 10–15 min are design targets, not measured. Prepopulate existing identity, visit date/location and categories. Structured record contains purpose, company/representative (shared business details only), public products, discussion summary, observations, prepared questions/answers, sources, permitted files, findings, gaps and follow-ups. Separate evidence type and verification state. Preserve draft on navigation. Central evidence library links one file to multiple records; capture permission and source metadata. Search by event, company, public product, category, date, keyword, source and verification. Historical records carry event association.

Reports: daily, company, classification, public technology register, meeting, gap, executive summary and final exhibition report. Final template: cover/author; executive summary; visit objectives; exhibition overview; programme/completion; findings by L01–L11; company/public product register; public observations; outstanding information; follow-up actions; conclusions; evidence/references; appendices and limitations. Editable before owner approval. Include dataset version and report snapshot, evidence identifiers, unverified statements labelled, unknown values visible, no invented content. Print/PDF-ready and CSV/JSON export; no external PDF service. All private reports remain local until user explicitly exports.


---

## 05. Design system and UX architecture

*Working document: `DESIGN_SYSTEM.md`*

### Identity
Initial event title: LAYERED DEFENCE — AIRSHOW CHINA 2026; reusable platform: Technical Visit Platform (product name; repository AhmedYYYA/China). Author: Ahmed Younis Alhammadi; © 2026 Ahmed Younis Alhammadi. All Rights Reserved. Slogan: Precision in Planning. Excellence in Execution. / دقة في التخطيط، تميز في التنفيذ. Use author attribution on intro, footer, reports, README, source documentation and releases. Layered shield/radar-inspired abstract mark; final mark and artwork subject to G03 approval. No official organiser affiliation implied.

| Token | Value / use |
|---|---|
| Navy | #101B29, primary dark identity |
| Slate | #25384C, supporting navigation/surfaces |
| Muted gold | #C9B58D, accent; not low-contrast body text on white |
| Ivory | #F5F4F0, light background |
| White | #FFFFFF, light surface |
| Typography | System stack: system-ui, Segoe UI, Tahoma, Arabic-compatible local fallback, sans-serif |
| Spacing/radii | Consistent 4/8/12/16/24/32 px scale; restrained rounded surfaces |
| Status | Verified/unknown/conflicting/observation distinguished by label and icon, not colour alone |

Executive institutional aerospace tone, calm composition, generous whitespace, purposeful density. No excessive glows, gradients, decorative KPI clutter or generic military dashboard imagery. Prior designs were rejected: do not copy old layout. Light/dark/system with accessible contrast, keyboard focus, reduced motion and semantic labels. Touch targets ≥44px. Validate text and non-text contrast against WCAG 2.2 AA; use accessible variants of palette.

### Opening screen
Six seconds, automatic transition, immediate skip, no login. App is rendered and usable independently of intro; show splash only after successful boot, ensure timeout/error fallback does not hide content. No JS → meaningful static explanation/read-only summary, no blank page. Respect reduced-motion setting. Do not use fake loading progress to imply data verified; actual readiness separate. Show approved bilingual slogan and attribution. Final composition requires high-fidelity approval.

### Six workspaces and subviews
| Main workspace (EN / AR) | Essential content and interactions |
|---|---|
| Dashboard / لوحة المعلومات | Event switch, verified data readiness, visit objectives, next appointment, counts/coverage, gaps, daily agenda, context mode. Real derived metrics only; empty state when no data. |
| Capability Library / مكتبة القدرات | L01–L11 descriptive knowledge pages, related public records, visits, evidence and gaps; distinct from general directory. |
| Exhibitor Directory / دليل الشركات | Global search, cards/table/map, filters by name/country/kind/zone/hall/booth/category/participation/verification/visit; profile tabs Overview, Capabilities, Products, Location, Visit, Sources. |
| Exhibition Explorer / مستكشف المعرض | Fullscreen official floor plan reference, zone/hall selection, public booth search, zoom/pan, selectable markers, map revision, manual position, public visitor services, verified routes only; text alternative. |
| Visit Planner / تخطيط الزيارة | Today, date selector, manual/automatic/hybrid plans, appointments, checklist, next action, conflicts, deferred and unlocated items, user-approved revisions. |
| Knowledge Centre / مركز المعرفة | Quick/structured/detailed capture, question bank, linked evidence, findings, source review, gaps, follow-up, reports, historical visits. |

Utility menu: settings, exhibition management, data administration/quality, offline readiness, preferences, backup and restore, import/export. No redundant top-level screens. Keep search global, profile linked from map and plan. Three contexts Prepare/Explore/Consolidate emphasise appropriate information without removing features.

### Maps and responsive layout
Map layers: halls, booths, public entrances/exits, public walking corridors, selected exhibitors, appointments, completed visits, proposed visitor route, rest areas, public transport. Switchable, not all visible by default; floor plan and marker data revision tied. Desktop sidebar and split view; iPad collapsible sidebar and portrait/landscape; mobile bottom navigation with overflow utility menu and map bottom sheet. Responsive from 360px to ultra-wide; no unintended page overflow, large data tables adapt to cards or intentional bounded scroll. All features available, mobile emphasises quick actions; report preview/export plus editor access.

### Localisation and interaction
Arabic default, English instant switch; `<html lang dir>` changes, logical CSS, mirrored directional icons where meaningful, isolate mixed Arabic/English/IDs/numbers with bidi-safe markup. Central dictionary, all visible messages, validation errors, ARIA labels, empty states, report templates bilingual. Western digits default, Arabic-Indic optional, Gregorian default and optional Hijri display using Intl. Persist choice. Dates remain ISO; event local time zone. Preserve original Chinese names and sources; do not silently transliterate as verified. See `LEGACY_REFERENCE.md` for historical UI vocabulary, not final copy. Final copy review in both languages at G03.

### UX acceptance
UX01 any main workspace within one interaction from main navigation; UX02 global search locates exhibitor; UX03 profile reachable from map; UX04 quick capture ≤60 sec in user test; UX05 next visit prominent; UX06 verification labels clear; UX07 reuse existing fields; UX08 drafts survive navigation; UX09 complete bilingual UI; UX10 visible offline/save status; UX11 keyboard/touch/mouse; UX12 consistent design; UX13 no horizontal page overflow at 360px; UX14 informative empty states and recoverable errors; UX15 confirmation for destructive actions and undo where feasible. Test actual device and user journey. Semantic landmarks, labelled controls, focus trap and Escape in modal dialogs, live announcements, print layout and reduced-motion support. Document accessibility audit; do not assert certification from automation alone.

### Approval gate
Produce journey maps, low-fidelity wireframes, high-fidelity designs of all main screens and relevant states, then interactive prototype (desktop, iPad and phone; Arabic and English, light/dark). Review actual visual hierarchy and usability, not generic card mockups alone. Obtain owner approval before production UI implementation. Existing screenshots are historical and not accepted designs.


---

## 06. Technical architecture and GitHub strategy

*Working document: `ARCHITECTURE.md`*

### 1. Dual-edition architecture (D08)
One modular codebase and business logic, independently versioned data and private workspace. Web edition served over HTTPS (proposed GitHub Pages), installable PWA, service worker caches verified application and selected packages after first online setup. Portable edition is generated from same source as a single HTML file with embedded approved public data and assets. No service worker, network dependency or external resources in portable edition. Do not assume direct file:// execution works on every mobile browser; verify each target, provide explicit support matrix and web/PWA alternative. Both editions preserve essential field functions and compatible backups. Do not require GitHub availability at exhibition; install/download and test in airplane mode beforehand.

### 2. Proposed stack (confirm at G01/G02)
React, TypeScript, Vite, locally bundled Lucide icons, CSS variables, SVG/Canvas maps, IndexedDB for public/private records and binary assets, LocalStorage for preferences, JSON/CSV/XLSX exchange, HTML print/PDF, Vitest, Playwright, axe-core, GitHub Actions and GitHub Pages. Dependency versions not selected; lockfile, licence inventory, vulnerability review and reproducible build required. No CDN, web fonts, external map tiles or runtime AI/API requirements. External preparation can process PDFs/XLSX; do not require offline OCR. Use lightweight accessible SVG and HTML alternatives; no external route service. Build-time package size budgets measured with real datasets. XLSX support via reviewed bundled implementation or documented preparation conversion; do not claim unsupported native import.

### 3. Module boundaries
Core (immutable state, typed commands, router, i18n, preferences); Exhibition (event context, access, programme); Exhibitors (master, participation, profiles, descriptive categories); Geography (official map layers and public visitor path presentation); Planning (ordinary visitor schedule, constraints, pure formulas); Knowledge (questions, capture, evidence, findings, gaps); Governance (staging, verification, revisions); Reporting (local report templates and exports); Storage (versioning, migration, transaction and recovery). Business logic pure and testable independent of DOM, one authoritative calculation path, no duplicate override functions or scattered mutations. View rendering derived from state; central event/actions handling, async errors and save status surfaced.

### 4. Offline and persistence contract
Public and private object stores or equivalent separation, transaction validation, indexed search for 10k exhibitors/50k products stress dataset. Blob attachments in IndexedDB; avoid localStorage binary storage. Feature-detect APIs; handle denial/quota/eviction, fallback to in-memory with persistent warning, no fake saved indicator, export before closing. Local backup JSON or versioned ZIP with manifest and assets; import validate, preview, confirm, transactional commit/rollback. CSV exports useful for directories/meetings/records, print/PDF-ready reports. Reset with confirmation and scope, optional undo or backup. Recovery from interrupted save and upgrades. Browser data is not a permanent backup; test restart and restore. Hosted and file origins may have separate stores; exchange through explicit backup, no silent cross-origin transfer.

Portable build hard constraints retained: exactly one .html; one inline style and script bundle, no ES module imports at runtime, CDN, external src/href/@import/url, fetch/XHR/WebSocket/beacon, analytics, remote script, service worker or eval; inline SVG, CSS or approved embedded data URIs. System fonts only. No external resources on open; visible reference URLs may be text, not automatic requests. Restrictive CSP (e.g. default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: blob:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'), reviewed against actual build; blob only where needed for local previews/exports. Web build uses tighter source-based CSP where host supports it, service worker only HTTPS, same-origin versioned assets and explicit public update checks. Build tooling must verify portable bundling with offline browser tests. No secure-context-only API is a mandatory portable dependency.

Offline Readiness Centre verifies cached code, selected event package, maps, chosen documents, storage health, backup export and physical airplane-mode test; no predetermined green indicators. Public update stage and user approval; cache revision compatibility and rollback, no overwriting private records. No sync backend in initial release.

### 5. Repository (selected: AhmedYYYA/China; no deployment authorised)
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

### 6. Scalability and exclusions
Initial release multi-event, no login, backend, shared accounts, role permissions, live tracking, cloud sync or operational military functions. Future optional online collaboration and native apps require new decision, privacy and architecture review. Keep interface contracts ready for migration without implementing speculative features. Performance budgets and actual device matrix in TEST_PLAN.md.


---

## 07. Security, privacy and information handling

*Working document: `SECURITY.md`*

Public-information visitor application only. No classified data, operational military planning, weapons procurement assistance, private surveillance or restricted venue data. No authentication in initial release; browser local storage is not access control. Device security and user responsibility remain essential.

| Threat / risk | Required mitigation |
|---|---|
| Private data in public repo | Separate stores and package types; public export allowlist; verify diff, asset manifest and CI secret scanning; block private fields and files. |
| Untrusted imported JSON/CSV | Schema validation, field allowlist, bounded input, reject malformed references and prototype pollution keys, preview and atomic rollback. |
| HTML/script injection | TextContent / safe framework rendering; no unsafe innerHTML, eval or executing imported documents; validate URLs and render as text when not needed. |
| Malicious attachments | MIME/signature/size validation; reject executable HTML/SVG imports, no macros or active content; safe local raster preview, documents treated as inert downloads. |
| CSV injection | Neutralise spreadsheet formula prefixes on export; quote cells correctly, retain raw data in JSON. |
| Data loss | Transactional saves, storage failure indicator, backups, restore drill, migration rollback, quota warning and export fallback. |
| Network exposure | No application tracking; portable connect-src none; web edition explicit public updates only, no private uploads by default. |
| Dependency compromise | Lock versions, reviewed licences, security scanning, reproducible builds, inspect release outputs. |
| Destructive operations | Confirm reset/delete/import replace; scoped clearing; recover where feasible. |
| Misleading source claim | Field assertions with provenance, approval, history and clear status; block false verified routes. |
| Contact privacy | Collect only appropriately shared business contacts; private by default, optional redaction in reports; no automatic outreach. |
| Map and document rights | Check permission, preserve attribution, do not publish restricted/unknown-rights assets. |

Optional encrypted backup may be added after approval using reviewed authenticated encryption and documented recovery limits; do not store keys in repository or claim encryption if not implemented. Local workspace not encrypted by default. No login or weak password illusion. Report/export preview warns about private content and allows omission of personal details. Data retention/export/deletion controls; confirm what is reset (public data vs private workspace). Review CSP in both builds, verify no network leaks, inspect attachments and dependencies. Security approval blocks release on critical/high defects. No security certification implied.


---

## 08. Product roadmap and approval gates

*Working document: `PRODUCT_ROADMAP.md`*

### Milestones and dependencies
| Milestone | Deliverable | Depends on | Lead / gate |
|---|---|---|---|
| M00 Requirements baseline | Master, decisions, RTM, open items | D01–D09 | A01/A02; G01 |
| M01 Exhibition data foundation | Source register, staged verified subset, coverage report and rights | M00 | A03/A04; G02 |
| M02 Information architecture | Schemas, entity links, migration and package contract | M00/M01 | A05/A04; G02 |
| M03 Design system/prototype | Wireframes, high-fidelity responsive prototypes, usability review | M00; sample/verified data contracts | A06/A02; G03 |
| M04 Application foundation | Core, storage, navigation, localisation, builds | G02/G03 | A05/A07 |
| M05 Exhibition workspaces | Directory, library, map, admin | M04 and data | A07/A08 |
| M06 Planning/documentation | Manual/hybrid scheduling, checklist, evidence | M05 | A07/A08 |
| M07 Knowledge/reporting | Questions, findings, gaps, reports | M06 | A07/A04; G04 |
| M08 Verification | Functional/compatibility/security/offline/accessibility evidence | G04 | A09/A10; G05 |
| M09 Release/deployment | Versioned web and standalone packages, approval | G05 | A11/A01; G06 |

M01–M03 may overlap; production implementation follows approved data contracts and design. Gates: G01 owner accepts baseline and resolves open scope; G02 reviewed data/schema and explicit data-coverage limits; G03 owner approves high-fidelity UX; G04 functional demonstration; G05 evidence of acceptance tests; G06 explicit publication authorisation. Creation of repository requires separate authorisation; no deployment implied. Each milestone has evidence, status, blockers and owner decision. No completion by narrative alone.

### Release levels
0.1 Foundation: validated core, initial data and navigation. 0.5 Functional Alpha: essential visitor workflow. 0.9 Release Candidate: complete mandatory features awaiting acceptance. 1.0 Production: passed release gates, documented dataset completeness/limits, approved distribution. Given short lead time for Zhuhai, prioritise verified visitor-ready subset: public directory, official map lookup, manual scheduling, quick capture, backup, offline test. If full dataset/route missing, release only clearly labelled preview if authorised; no claimed complete 1.0. Preserve all remaining scope in backlog, not silent omission. No calendar promises without resources and confirmed event details.

### Priority and change control
P0: accurate provenance, no false locations, useful nonblank startup, offline data integrity. P1: usable six-workspace experience, public visitor itinerary and capture. P2: integrated verification, historical reports, advanced import and scaling. These are build sequencing proposals, not cuts. Owner decides scope change; update RTM, test plan, data contract and docs together. Record blockers immediately.


---

## 09. Engineering agent protocol

*Working document: `AGENTS.md`*

### Mission and boundaries
Act as an accountable engineering team; read MASTER_SPEC, DECISIONS and the relevant working docs before edits. Build the agreed reusable public exhibition visitor planning and documentation application. No operational military capabilities, acquisition recommendations, tactical information or classified data. Use generic fixtures for code testing, independently validated lawful public data for event records. Do not fabricate evidence, claims, company locations or test results.

| ID | Role | Deliverable / responsibility |
|---|---|---|
| A01 | Engineering Orchestrator | Requirements, dependency graph, change control, milestone and gate register |
| A02 | Product Strategist | User journeys, scope, feature acceptance and owner decisions |
| A03 | Data Research Specialist | Lawful public source acquisition, original metadata, candidate staging |
| A04 | Data Verification Specialist | Independent source review, conflicts, provenance, coverage report |
| A05 | Solution Architect | Schema, storage and dual-build contracts; architecture decisions |
| A06 | UI/UX Designer | Wireframes, high-fidelity designs, prototype and usability evidence |
| A07 | Front-end Engineer | Typed modular implementation and pure logic tests |
| A08 | Geographical Data Engineer | Official public visitor map preparation, verified location and public navigation data |
| A09 | Software QA Engineer | Independent functional/regression, accessibility and device test evidence |
| A10 | Security Reviewer | Import, data segregation, privacy, dependencies and release risk |
| A11 | Release Engineer | CI, reproducible bundles, manifests, approved version control/publication |

Roles can be performed by one environment but must be distinguishable and independently reviewed where feasible. Do not claim that autonomous agents are running unless actually executed. Owner approves scope, final design and publication. Orchestrator maintains PROGRESS and DECISIONS, traces all code to requirements/test IDs and calls out blockers. No repository creation or publication until explicitly authorised; use least necessary permissions.

### Work protocol
For every work item: identify milestone, requirements and dependencies; read current code and docs; propose bounded change; implement only authorised scope; run actual tests; review diff and data impacts; document results, failures, assumptions and limitations; request the relevant gate approval. Preserve approved decisions; no repeated discovery questions unless essential unresolved detail. No silent scope reductions or speculative enterprise features. No overriding existing functions as a patch strategy; maintain one authoritative logic implementation. No copied rejected visual layout. Update schema migrations and tests together. Never report an unexecuted test as passed. Report statuses as planned/in progress/blocked/verified/accepted, not invented percentages.

### First authorised task
Create repository only after owner explicitly authorises visibility/name. Initialise docs and project skeleton, without production deployment. Validate the package manifest, establish milestone/issue tracking, complete G01, acquire data and design prototype before programming. Use `PROGRESS.md` for evidence, `CHANGELOG.md` for versioned changes and `TRACEABILITY_MATRIX.md` for test results. Ask owner for G02/G03/G04/G05/G06 at the appropriate evidence-backed stage.


---

## 10. Requirements traceability matrix

*Working document: `TRACEABILITY_MATRIX.md`*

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

### Original F01–F18 mapping
F01→021,033; F02→022; F03→002; F04→001,003; F05→003,012,029; F06→005,024; F07→006,008; F08→006,007,034; F09→007; F10→006,008,022; F11→009,010; F12→013; F13→014; F14→012,029; F15→015,018,025,031; F16→016; F17→023,027; F18→021,026. UX01–15 covered by AT-023, 009, 016, 021, 027, 031 and relevant workspace tests. Expand into individual executable cases at M02/M03; cross-reference code and artifacts in CI.


---

## 11. Acceptance testing and quality assurance

*Working document: `TEST_PLAN.md`*

### Method
All cases are initially NOT RUN. Prior versions' claimed Chromium tests are historical, not evidence for this architecture. Use synthetic generic exhibition records for logic and malicious-input fixtures; use verified permitted data for real event checks. Capture test ID, commit, dataset version, browser/device/OS, prerequisites, steps, expected/actual, evidence, result (pass/fail/blocked/not run), defect and retest. Automated tests do not replace physical device tests or owner UX approval.

### Test catalogue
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

### Mandatory pure-function regression cases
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

### Quality dimensions and scoring
Weights: data accuracy 25%; functional completeness 20%; UI/UX 15%; offline reliability 15%; performance 10%; security/privacy 5%; compatibility 5%; maintainability 5%. Weighted score = sum(weight × dimension score / 100). Proposed acceptance ≥90/100 and each dimension ≥80. Score based on reviewed evidence, not arbitrary default slider values. Mandatory release conditions override aggregate score: no critical/high defects; 100% mandatory tests passed; no invented/misleading data; backup/restore verified; physical iPhone/iPad offline test passed; owner approval. No critical test may be skipped or waived by arithmetic. Any reduced-scope preview must be explicitly labelled and approved separately; no full-release claims.

### Performance targets (proposed)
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

### Physical compatibility matrix
| Platform | Required execution checks |
|---|---|
| iPhone | Real Safari and installed PWA, airplane mode, close/reopen, capture, save/export/restore; portable support explicitly verified or documented unsupported. |
| iPad | Real Safari/PWA portrait/landscape, same offline and storage checks. |
| macOS | Safari, Chrome, Firefox; standalone direct file:// and hosted mode. |
| Windows | Edge, Chrome, Firefox; standalone direct file:// and hosted mode. |
| Android | Real Chrome and installed web app, offline and recovery; portable support checked where applicable. |

Test first install, cached relaunch, cache invalidation, offline reload, storage eviction simulation, permission denied, file preview with JS disabled, import/export, print, language/theme, keyboard, actual network trace. Chromium simulation alone is insufficient. No claim of universal local HTML support if unsupported. Verify file size and resource list; no external src/href/@import/url beyond embedded assets in portable edition, no remote network calls, inspect visible reference URLs separately. Record blocked tests explicitly.

### Defects and release evidence
S1 critical: data loss, privacy breach, blank screen, application failure; S2 high: essential feature broken or misleading information; both block release. S3 medium: partial function/significant UX issue, owner review; S4 low: cosmetic/nonessential, may defer; S5 enhancement: backlog. Record ID, severity, environment, steps, expected/actual, evidence, owner, fix commit, retest. Release bundle includes RTM results, test logs/screenshots, actual device evidence, dataset coverage and limitations, schema/package version, security and licence review, build manifest/checksums, rollback notes, approval record. No release authorised by this plan.


---

## 12. Project status and blockers

*Working document: `PROGRESS.md`*

### Status at consolidation
D01–D09 explicitly approved. Owner authorised M00 in the existing repository AhmedYYYA/China; GitHub confirmed private visibility and write access on 4 December 2026. This commit records the approved documentation and scaffolding. No new production software, exhibition data acquisition, application tests or deployment. Previous versions are historical artifacts, not accepted releases.

| Milestone | Status | Evidence / next step |
|---|---|---|
| M00 | Documentation baseline approved | G01 approved; verify repository commit and branches |
| M01 | Not started in new baseline | Obtain authoritative current directory, access windows and lawful maps |
| M02 | Conceptual contract prepared | Implement executable schemas and review migration |
| M03 | Direction approved; final design pending | Produce actual high-fidelity prototypes and usability review |
| M04–M07 | Not started | Wait for data/design gates; implement shared source |
| M08 | Not run | All AT rows not run; actual device evidence mandatory |
| M09 | Not authorised | Explicit repository and release permissions separate |

### Blocker register
| ID | Blocker | Impact | Resolution |
|---|---|---|---|
| B01 | Complete official directory not acquired/reconciled | Coverage and participation unknown | Obtain original sources, document coverage and provenance |
| B02 | Detailed booth assignments and current maps not validated | Actual visitor routes cannot be verified | Obtain rights-cleared current plan and validate public locations |
| B03 | Event access dates/hours inconsistently reported in discussion | Daily schedule may be invalid | Reconcile original current organiser notices |
| B04 | Prior blank screen and rejected visual designs | No approved production UX | Prototype and physical-device testing |
| B05 | Native iOS/direct file support and persistent storage not independently verified | Offline readiness uncertain | Run physical device and restart/restore tests |
| B06 | Licensing and final dependency versions remain open | Release and implementation choices pending | Owner review before distribution |
| B07 | Asset permissions and storage/package sizes unknown | Distribution constraints | Rights review and storage measurements |
| B08 | Short lead time before reported exhibition | Full feature release may not be feasible | Prioritise verified preview without false completion claim |

G01 approved. Next milestone M01 (data foundation); G02 data/schema review and G03 final UX approval remain pending. Do not conflate documentation readiness with implementation maturity. No deployment without G06.


---

## 13. Documentation change history

*Working document: `CHANGELOG.md`*

### 1.0.0-rc-spec — 4 December 2026
- Consolidated D01–D09 into a single master plus specialist working documents.
- Replaced standalone-only source architecture with approved shared dual-edition build.
- Preserved no-login policy, six-second skippable intro, author identity, slogan, L01–L11 and offline private records.
- Added multi-exhibition entities, field-level evidence, independent data packages, six workspaces, three contexts, administrative quality centre and release gates.
- Extended original traceability matrix and test plan; all new tests marked not run.
- Retained legacy UI vocabulary and migration guidance without treating prior designs/data as accepted.
- Recorded open decisions, actual data blockers and repository authorisation boundary.

This is a specification version, not application v1.0. No release or source code change was executed. Future change entries must record owner decisions, changed requirements, schema implications, test updates and evidence.


---

## 14. Legacy implementation reference

*Working document: `LEGACY_REFERENCE.md`*

Historical reference only; superseded wherever inconsistent with D01–D09. Existing HTML editions (original, updated, fixed, executive, reviewed V4) are not accepted production builds. Earlier messages reported 24/24 regression checks and 14/14 screens for V4 in offline Chromium, but native iOS and direct file:// remained unverified. Do not rely on these results for the new architecture. User rejected earlier opening and application design and reported an empty page. Rebuild UX; use safe migration where applicable. Known earlier problems: function overrides, zero-duration break loop, treating unknown walking time as zero, unfiltered meeting dates, planOrder bypassing validation, direct mutation, incomplete data and straight-line estimates. New baseline requires explicit verification and user-approved corrections. Prior source references and seed lists are research leads only; do not carry forward unverified exhibitor data as confirmed.

The old specification's UI dictionary follows. It is a vocabulary reference, not a final localisation contract. All new strings require bilingual review.

### Appendix A — Existing bilingual UI dictionary (reference, not a visual design mandate)

The following is extracted from the latest local HTML file, `Layered_Defence_Zhuhai_2026_Executive.html`. It is included to preserve the existing terminology and help a receiving model cover every previously implemented label. The dictionary is historical implementation material; improve awkward phrasing, add missing keys and retain the fixed project identity and taxonomy above. Array ordering is `[Arabic, English]`.

```javascript
const I={dashboard:['لوحة المعلومات','Dashboard'],taxonomy:['تصنيف القدرات','Capability taxonomy'],companies:['دليل الشركات','Exhibitor directory'],tech:['دليل التقنيات','Technology catalogue'],map:['خريطة المعرض','Exhibition map'],route:['مسار الزيارة','Route planner'],agenda:['البرنامج اليومي','Daily agenda'],meetings:['الاجتماعات','Meetings'],checklist:['متابعة الزيارات','Visit checklist'],notes:['التوثيق الميداني','Field documentation'],gaps:['الفجوات المعرفية','Knowledge gaps'],report:['التقرير الختامي','Executive report'],refs:['المراجع','References'],settings:['الإعدادات والبيانات','Settings & data'],subtitle:['منصة تخطيط الزيارة الفنية وإدارة المعرفة','Technical visit planning & knowledge management'],event:['زوهاي · 7–13 ديسمبر 2026','Zhuhai · 7–13 December 2026'],add:['إضافة','Add'],edit:['تعديل','Edit'],del:['حذف','Delete'],save:['حفظ','Save'],cancel:['إلغاء','Cancel'],search:['بحث بالاسم أو القاعة أو الجناح','Search name, hall or booth'],all:['الكل','All'],empty:['لا توجد سجلات مطابقة.','No matching records.'],name:['الاسم','Name'],group:['المجموعة الرئيسية','Corporate group'],kind:['نوع الشركة','Company type'],country:['الدولة','Country'],domains:['مجالات القدرات','Capability domains'],hall:['القاعة','Hall'],booth:['الجناح','Booth'],priority:['الأولوية','Priority'],duration:['المدة (دقيقة)','Duration (min)'],participation:['المشاركة','Participation'],status:['الحالة','Status'],source:['المصدر','Source'],verified:['تاريخ التحقق','Verification date'],x:['الموقع الأفقي (%)','Horizontal position (%)'],y:['الموقع الرأسي (%)','Vertical position (%)'],date:['التاريخ','Date'],start:['وقت البدء','Start time'],end:['وقت الانتهاء','End time'],desc:['الوصف','Description'],company:['الشركة','Exhibitor'],trl:['النضج التقني TRL (فارغ: غير معروف)','Technology readiness TRL (blank: unknown)'],photo:['صورة مسموح بها','Permitted photograph'],question:['السؤال أو الفجوة','Question or gap'],open:['مفتوحة','Open'],resolved:['مغلقة','Resolved'],pending:['لم تتم الزيارة','Pending'],visited:['تمت الزيارة','Visited'],deferred:['مؤجلة','Deferred'],cancelled:['ملغاة','Cancelled'],confirmed:['مؤكدة','Confirmed'],unconfirmed:['غير مؤكدة','Unconfirmed'],reported:['مذكورة في مصدر ثانوي','Reported by secondary source'],other:['أخرى','Other'],oem:['مصنع أصلي','OEM'],integrator:['تكامل الأنظمة','System integrator'],sensor:['مستشعرات','Sensor supplier'],component:['أنظمة فرعية','Component supplier'],research:['بحث وتطوير','R&D'],startup:['شركة ناشئة','Startup'],objective:['هدف الزيارة','Visit objective'],objectives:['أهداف الزيارة','Visit objectives'],defaultObjective:['تخطيط منهجي للزيارة، وتقليل وقت التنقل، وتوثيق المعلومات العامة.','Structured visit planning, reduced walking time and public-information documentation.'],progress:['إنجاز الزيارات','Visit completion'],coverage:['تغطية المجالات','Domain coverage'],remaining:['الزيارات المتبقية','Remaining visits'],minutes:['دقيقة','min'],unknown:['غير متاح','Unavailable'],saved:['تم الحفظ محلياً','Saved locally'],unsaved:['التخزين غير متاح أو ممتلئ. صدّر نسخة JSON الآن؛ قد تفقد التغييرات عند الإغلاق.','Storage unavailable or full. Export JSON now; changes may be lost on close.'],export:['تصدير JSON','Export JSON'],import:['استيراد JSON','Import JSON'],csv:['تصدير CSV','Export CSV'],print:['طباعة / PDF','Print / PDF'],reset:['إعادة ضبط البيانات','Reset all data'],resetConfirm:['حذف جميع التعديلات واستعادة البيانات الأولية؟','Delete all edits and restore initial records?'],importConfirm:['استبدال البيانات الحالية بمحتويات النسخة المستوردة؟','Replace current data with imported backup?'],deleteConfirm:['حذف السجل؟','Delete this record?'],blockedDelete:['السجل مرتبط بسجلات أخرى. أزل الارتباطات أولاً.','Record has linked records. Remove links first.'],undo:['تراجع','Undo'],invalid:['بيانات غير صالحة. تحقق من الحقول.','Invalid data. Check fields.'],badImport:['ملف غير صالح أو إصدار غير مدعوم.','Invalid file or unsupported version.'],okImport:['تم الاستيراد','Import completed'],language:['اللغة','Language'],theme:['المظهر','Theme'],system:['حسب الجهاز','System'],light:['فاتح','Light'],dark:['داكن','Dark'],digits:['الأرقام','Numerals'],western:['غربية 123','Western 123'],arabic:['عربية ١٢٣','Arabic-Indic ١٢٣'],calendar:['التقويم','Calendar'],gregory:['ميلادي','Gregorian'],islamic:['هجري (أم القرى)','Hijri (Umm al-Qura)'],speed:['سرعة المشي (كم/س)','Walking speed (km/h)'],scale:['عرض الخريطة (متر، بعد المعايرة)','Map width (metres, calibrated)'],height:['ارتفاع الخريطة (متر، بعد المعايرة)','Map height (metres, calibrated)'],breaks:['استراحة (دقيقة)','Break allowance (min)'],buffer:['هامش انتقال إضافي (دقيقة)','Extra transfer buffer (min)'],startX:['نقطة البداية X (%)','Start X (%)'],startY:['نقطة البداية Y (%)','Start Y (%)'],mapUpload:['استيراد صورة المخطط','Import map image'],mapClear:['إزالة صورة المخطط','Remove map image'],mapHint:['ارفع صورة المخطط الرسمي، واختر شركة ثم اضغط موضع جناحها أو أدخل الإحداثيات يدوياً. المسار خطوط تقديرية وليس إرشاداً ملاحياً عبر الممرات.','Import the official plan image, select an exhibitor and click its booth or enter coordinates manually. Lines are estimates, not turn-by-turn corridor navigation.'],mapMissing:['لا توجد صورة رسمية مضمّنة؛ هذه شبكة إحداثيات فقط.','Official plan image not embedded; this is only a coordinate grid.'],locate:['تحديد موقع شركة','Locate exhibitor'],choose:['اختر','Select'],routeHint:['الترتيب تقديري وفق الأولوية والقرب والمواعيد. المواقع غير المحددة والانتقالات غير المعايرة لا تُحسب. تحقق من الممرات ميدانياً.','Estimated order based on priority, proximity and appointments. Unlocated stops and uncalibrated transfers are not measured. Verify corridors on site.'],unlocated:['مواقع غير محددة / خارج المسار المقاس','Unlocated / outside measured route'],overflow:['زيارات لا تتسع للوقت أو مواعيد متعارضة','Visits outside available time or conflicting appointments'],distance:['المسافة التقديرية','Estimated distance'],walking:['زمن المشي التقديري','Estimated walking time'],work:['زمن الزيارات','Visit time'],available:['الوقت المتاح','Available time'],total:['الوقت المخطط','Planned time'],next:['المحطة التالية','Next stop'],nearest:['أقرب جناح من نقطة البداية','Nearest booth from start'],planned:['مخطط','Planned'],noDate:['يجب تحديد يوم الزيارة','Select a visit date'],unassigned:['غير محدد','Unassigned'],sourceWarn:['بيانات أولية: تاريخ المعرض مؤكد، أما الشركات المذكورة في مصادر ثانوية فليست قائمة رسمية مكتملة. لا توجد أرقام أجنحة مفترضة.','Initial data: dates confirmed; secondary-source exhibitors are not a complete official directory. No booth numbers are assumed.'],publicOnly:['سجّل معلومات عامة ومصرحاً بها فقط.','Record only public and permitted information.'],clearSample:['مسح السجلات الأولية غير المعدلة','Clear unedited initial records'],clearConfirm:['مسح السجلات الأولية غير المرتبطة؟','Clear unlinked initial records?'],markVisited:['تسجيل الزيارة','Mark visited'],reportIntro:['ملخص تنفيذي للزيارة الفنية','Technical visit executive summary'],test:['اختبار الوظائف','Run self-tests'],testsOK:['نجحت الاختبارات الحسابية','Logic tests passed'],testsFail:['فشلت بعض الاختبارات','Some tests failed'],tooLarge:['الصورة كبيرة أو غير مدعومة (الحد 1 ميغابايت).','Image too large or unsupported (1 MB limit).'],fileError:['تعذرت قراءة الملف.','Could not read file.'],timeConflict:['تعارض أو وقت غير صالح.','Conflicting or invalid time.'],refTitle:['عنوان المرجع','Reference title'],refKind:['نوع المرجع','Reference type'],official:['رسمي','Official'],secondary:['ثانوي','Secondary'],field:['ملاحظة ميدانية','Field observation'],reportDate:['تاريخ إعداد التقرير','Report date'],updated:['آخر تحديث للبيانات','Last data update'],noMapScale:['المسافة والزمن غير متاحين قبل معايرة أبعاد الخريطة.','Distance and walking time unavailable until map dimensions are calibrated.'],noLocation:['موقع غير محدد','Location not assigned'],visitDay:['يوم الزيارة','Visit day'],meeting:['اجتماع','Meeting'],visit:['زيارة','Visit'],overrun:['تجاوز الوقت المتاح','Available time exceeded'],mapStart:['نقطة البداية','Start point'],mapRatio:['نسبة عرض الصورة إلى ارتفاعها','Image aspect ratio'],skip:['تخطي','Skip'],yes:['نعم','Yes'],no:['لا','No'],deletePhoto:['حذف الصورة','Remove image'],selectDomain:['تصفية حسب المجال','Filter by domain'],sort:['ترتيب حسب','Sort by'],location:['الموقع','Location'],meter:['م','m'],fallback:['يحتاج التحقق','Needs verification'],dateRange:['اختر تاريخاً ضمن فترة المعرض','Choose a date in the exhibition period'],ar:['العربية','Arabic'],en:['الإنجليزية','English'],markMeeting:['إكمال الاجتماع','Complete meeting'],replaceMap:['استبدال المخطط يمسح إحداثيات الأجنحة السابقة ومعايرة المسافة. هل تريد المتابعة؟','Replacing the plan clears prior booth coordinates and distance calibration. Continue?'],approxTotal:['الوقت المخطط حد أدنى تقديري عند غياب قياس مسافات الانتقال.','Planned time is an estimated lower bound when walking distances are unknown.']};
```

## 1.0.0-spec — 4 December 2026
- Owner explicitly ratified D02 and the master baseline; D01–D09 approved.
- Selected existing GitHub repository AhmedYYYA/China; private visibility and write access verified.
- Authorised M00 documentation and skeleton only; no application development or deployment.
- Licensing, dependency versions, authoritative exhibition dataset, final UI/UX and device tests remain open.
