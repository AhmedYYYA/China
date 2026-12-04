# M01 → M02 data contract handoff

Status: staging ready for schema design; G02 owner review pending. Version 0.5.0-staging.

## Inputs and boundaries
- 1,097 immutable source rows in directory-source-rows.json (REF-025; PDF page and row number).
- 1,223 published location entries, retained without coercion into stand identifiers.
- Full comparison results in map-directory-crosscheck.json (REF-024 and REF-025).
- Existing 30 master records and 28 commercial candidate associations preserved; no automatic merge or bulk master-record promotion.
- Review summary and executed checks in m01-reconciliation-summary.json and m01-reconciliation-validation.json.

## M02 schema requirements
1. SourceRow has stable source ID, page, row number, as-printed name and country designation. Separate canonical organisation ID is optional until approved.
2. SourceLocation has stable source-row relationship and ordinal, original label, normalised comparison value, and location type. Do not infer legal identity, ownership, access or coordinates.
3. MapLabelObservation has source reference, page and literal code. Keep evidence distinct from a confirmed participation-to-location relationship.
4. ComparisonResult has per-location status (code_found, code_not_found, hall_heading_only, special_location_manual_review), source pages, shared-row count, and explicit associationVerified=false until reviewed.
5. Many-to-many organisation/participation/location associations are required. Shared booths are not duplicate companies. Preserve prior alternate labels, legal-name differences and all provenance.
6. ReviewIssue records identity ambiguity, text-layer misses, count discrepancy, rights and revision uncertainty. Missing values remain null; do not invent or silently normalise into verified data.
7. Acceptance tests should reject orphan references, loss of source rows/locations, unsupported identity merges and false verified-route flags. Validate 1,097 rows and 1,223 source location entries as this revision's fixtures, not universal constants.
8. Separate source-row coverage from verified identity, name-to-stand association and actual attendance metrics. Do not calculate official completeness without an authenticated denominator.

## Release blockers
Full name-to-booth visual verification, remaining identity review, source authority/reuse rights and owner G02 approval. No deployment, no raw maps and no automated routes authorised. M02 implementation has not begun.
