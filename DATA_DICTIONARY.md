# Data dictionary and schema contracts

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

## 1. Data boundaries
Separate the versioned application, public master knowledge, exhibition-specific package and private workspace. Use relational-style entities and explicit foreign keys in IndexedDB, with equivalent serialisable contracts for import/export. No entity-specific source statement proves another field. Use field-level assertions and provenance. All dates use ISO internally; event time is IANA timezone-specific (Zhuhai: Asia/Shanghai). All strings are plain text, trimmed and length-limited. IDs are opaque, stable, generated locally, unique per entity type; prefixes below are examples, not security boundaries.

### Common field rules
Every entity has `id` (required unique string), `createdAt` and `updatedAt` (valid UTC ISO instant; generated), `revision` (positive integer, initial 1). Public records have `assertionIds[]` (default empty) and `recordStatus` (draft/approved/retired, draft). Optional text defaults to empty string; optional references and unknown numbers/dates default to null; arrays default to empty and deduplicate by ID. Never substitute zero for unknown. Required foreign keys must resolve. Deletion of referenced master records is blocked or archived; an explicit reviewed merge preserves aliases and relationship history. Proposed size limits are configurable and tested; reject rather than silently truncate.

## 2. Entity field contracts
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

### Enumerations
Company kind: OEM, integrator, sensor, component, research, startup, other. Participation: confirmed, reported, unverified, cancelled. Visit/appointment: pending, visited/completed, deferred, cancelled; draft selections separate from completed history. Public display: confirmed, reported, unverified, not_displayed. Verification: verified, corroborated, attributed/company_statement, direct_observation, unverified, conflicting, unknown. Keep source kind separate: organiser, institution, corporate, secondary, field, unsupported. Rights: permitted, restricted, unknown. Only permitted material may be redistributed. Evidence kind: photo, publication, business_card, meeting_record, presentation, reference, other. Gap and answer status as above. Q01 corporate background; Q02 public portfolio; Q03 public R&D activities; Q04 public technology announcements; Q05 published standards; Q06 training/education; Q07 publicly described industrial cooperation; Q08 public documentation; Q09 public events; Q10 general follow-up.

## 3. Frozen taxonomy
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

## 4. Import, export and migration
Every package envelope includes `schemaVersion`, `packageType`, `datasetVersion`, `createdAt`, `eventId` where applicable, `records`, `manifest` (asset list, sizes, hashes where supported), and source provenance. Define JSON Schema contracts before M04; this document is the conceptual contract, not an executable schema. Staging validates exact field types, ranges, enums, IDs, relationships and file limits; reject unsupported major schemas. Parse into allowlisted fields, not untrusted object merges. Show additions, corrections, conflicts, unchanged and rejected records before applying; atomic commit, rollback and backup. Never overwrite private records when updating public packages. Deduplicate by stable ID and reviewed identity matching, not automatic name merge. CSV imports require preview and column mapping; XLSX/PDF preparation can be outside field application.

Legacy V1/V2 mapping: `companies` → Company + Participation + Booth when supported + Visit only if selected or historically visited; `tech` → Product and optional classification; `meetings` → Appointment; `notes` → VisitRecord + Evidence/Asset; `gaps` → Gap; `refs` → Reference; `planOrder[day]` → DayPlan orderedVisitIds after validating IDs and dates. Legacy `x/y`, `mapImage`, `scale/height` retain source/status as unverified until validated, never imply a navigable corridor. Preserve raw backup, map source IDs, record unresolved references in staging, test rollback. Do not treat legacy seed records as confirmed participation. Migration must be idempotent or explicitly reject repeated import; no silent data loss.

## 5. Proposed field limits and integrity
Initial defaults from legacy: text up to 12,000 characters per long field, ID max 100, visit duration 5–240 minutes, speed 0.5–10 km/h, per-transition buffer 0–60 minutes, nonnegative break and contingency totals fitting the day. These are starting constraints, not fixed limits for all entity types. Do not retain legacy 2,000-record cap: stress target is 10,000 exhibitors and 50,000 products. Set explicit attachment/import limits from storage measurements; warn before quota exhaustion. Validate at UI, import and persistence boundaries. Use stable references in reports and backups.

## M02 executable contract supplement — schema 1.0.0
The conceptual dictionary remains binding. Executable staging contracts are in `schemas/m02-contract.mjs` and the two generated JSON Schema documents. Source rows, source locations, map observations and comparisons are separate from company/participation/booth entities; prior candidate associations remain pending. Imported timestamps that were never recorded remain null (source date precision is retained). Future newly created records must receive actual timestamps through the storage adapter. Refer to `docs/M02_ENGINEERING.md` for implementation boundaries, proposed limits and outstanding dictionary fields. A staged package is not an approved runtime dataset.

### M06 optional private DayPlan extension
`administrativeChecklist`: optional array (up to 1,000 entries per day) of `{id,title,completed}`; ID unique within checklist, title 1–500 characters, boolean completion. Absent means no checklist and prior packages remain compatible. Day-plan revision and workspace revision entries record changes. General appointments and standalone visit records use null participation/location references. No fabricated link to an exhibitor. Saved drafts explicitly persisted; completed notes cannot be edited through this workflow. Default event-local day begins at event start if no selection. Generic manual plan defaults are not official opening hours.
