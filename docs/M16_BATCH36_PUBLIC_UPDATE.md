# M16 Phase 2 — Batch 36 public-safe update

Date: 2026-12-06. Status: partial research increment; not production acceptance.

## Validated local dataset
- Format: TVP-personal-products-1
- Filename: TVP-Personal-Library-2026-12-06-B36.json
- SHA-256: d33612261d8f1af311a3c73f89664b3868671152aa0ba023e6c66b9338c09e75
- Size: 317303 bytes
- Directory records: 1097; booth entries: 1223
- Research-bearing records: 155; research entries: 212; pending records: 942
- Research coverage: 14.13%; not classification or attendance verification.
- B35 to B36 comparison preserved every original directory field and existing product/category/source value. Added 75 metadata fields across 25 entries. Unknown review dates remain null. All 212 display statuses are Unconfirmed.

## Viewer update
The standalone viewer is mirrored in public/library/index.html. GitHub Pages source commit: 118824931f1d2c1feeca3ece1c7883c199229a84. Import the local B36 file manually. Loaded data remains in browser-session memory; no upload, remote data fetch, or persistent storage is implemented. Dynamic counters, general-sector filters, record ID and booth search, research status, provenance fields and duplicate ID rejection are included.

Targeted logic assertions passed in V8 (valid import, counts, booth search, sector filter, pending filter, source scope search, safe reference links, duplicate rejection). Python comparison of the actual B35/B36 files passed. Native browser acceptance, full regression, source accuracy audit and live Pages delivery are not certified by these tests.

The repository is public. The derived directory JSON and original organiser material remain local; redistribution clearance has not been established. No new L01–L11 associations, military supplier classifications, or confirmed exhibition display claims. Main is unchanged. This does not close M16 or constitute a fully accepted release.

## Main promotion

On 2026-12-06 the B36-specific viewer, summary, documentation and synthetic test were selectively promoted to main. Earlier branch and deployment statements above describe their original synchronization stage. No unrelated development changes or underlying personal dataset are included. Native browser and full regression acceptance remain open.
