# Product roadmap and approval gates

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

## Milestones and dependencies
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

## Release levels
0.1 Foundation: validated core, initial data and navigation. 0.5 Functional Alpha: essential visitor workflow. 0.9 Release Candidate: complete mandatory features awaiting acceptance. 1.0 Production: passed release gates, documented dataset completeness/limits, approved distribution. Given short lead time for Zhuhai, prioritise verified visitor-ready subset: public directory, official map lookup, manual scheduling, quick capture, backup, offline test. If full dataset/route missing, release only clearly labelled preview if authorised; no claimed complete 1.0. Preserve all remaining scope in backlog, not silent omission. No calendar promises without resources and confirmed event details.

## Priority and change control
P0: accurate provenance, no false locations, useful nonblank startup, offline data integrity. P1: usable six-workspace experience, public visitor itinerary and capture. P2: integrated verification, historical reports, advanced import and scaling. These are build sequencing proposals, not cuts. Owner decides scope change; update RTM, test plan, data contract and docs together. Record blockers immediately.
