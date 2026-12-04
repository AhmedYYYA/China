# User journeys and visit planning methodology

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

## Users and operating contexts
Primary user is a professional visitor preparing, conducting and consolidating a technical exhibition visit. Secondary users review exported reports. Initial edition is single-user, local-first; no account or multi-user sync. Prepare: browse event, search complete directory, check public sources, select interests, prepare questions, schedule appointments and check offline readiness. Explore: Today workspace, next stop, public visitor map, mark completion, add permitted records and replan. Consolidate: review evidence, resolve conflicts, manage outstanding questions and generate editable reports. Context changes emphasis, never deletes or hides access to underlying records.

## Journey acceptance flows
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

## Planning rules (ordinary public visitor logistics)
Knowledge order (L01–L11) is independent of physical itinerary. No automated military capability ranking; P1–P4 are user-assigned personal visit priority (essential, important, exploratory, optional). Defaults: P1 40, P2 20, P3 10, P4 5 minutes, editable 5–240. Duplicate selection across categories is one visit by default; intentionally separate appointments or different booths may be separate records. Manual mode preserves user order and time locks; automatic mode proposes scheduling; hybrid mode preserves user constraints and proposes remaining programme. Scheduling must respect the confirmed visitor-access window, fixed appointments, locked entries, breaks, contingency and public-route availability. Unknown access hours or paths require manual confirmation; do not represent fallback as verified.

- All times are local event minutes from midnight, date-specific. Reject malformed times, end ≤ start, invalid dates and durations. User-entered hours are assumptions, not official hours. Fixed events must fit within day or be flagged; conflicts if `a.start < b.end && b.start < a.end`. Adjacent intervals do not conflict. Zero break duration creates no break entry. No infinite loops; planner must terminate and advance time or remove a candidate on every iteration.
- Day budget = close − open; discretionary minutes = max(0, day budget − fixed time − breaks − contingency − estimated transfers). Treat fixed meetings and linked booth visits as one time block if same activity; no double counting. If obligations exceed budget, flag infeasible rather than silently clamp to success. Estimated extra visits = floor(discretionary minutes / positive mean dwell minutes); estimate only.
- Walking time for a verified public path with measured length = distance metres × 60 / (1000 × speed km/h). Use public walkway and transfer estimates only; avoid straight lines through stands. Unknown scale or route → null and a visible unmeasured flag; optional user-entered allowance (legacy reviewed edition default 10 min) remains explicitly estimated. Transition buffer default 5 min; add once per actual transfer. Verified routing excludes unverified or closed segments and unresolved booth access. Separate zone transfers use published transport times or user-confirmed estimate, never zero by assumption.
- Preserve fixed times and locked visits; plan feasibility before ordering. Group public visitor stops to reduce repeated walking; never silently remove selected stops. Unscheduled list gives reason: missing location, access not established, insufficient time, appointment conflict, or user deferral. Manual ordering is explicit and validated; do not silently override it. Preview revisions and require approval; preserve completed history and original plan. Late/early visits, cancellations, newly discovered companies and public access changes trigger a new proposal, not automatic overwrite. No live GPS dependency.

## Administrative KPIs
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

## Capture and reporting
Quick capture 30–60 sec; structured 3–5 min; detailed 10–15 min are design targets, not measured. Prepopulate existing identity, visit date/location and categories. Structured record contains purpose, company/representative (shared business details only), public products, discussion summary, observations, prepared questions/answers, sources, permitted files, findings, gaps and follow-ups. Separate evidence type and verification state. Preserve draft on navigation. Central evidence library links one file to multiple records; capture permission and source metadata. Search by event, company, public product, category, date, keyword, source and verification. Historical records carry event association.

Reports: daily, company, classification, public technology register, meeting, gap, executive summary and final exhibition report. Final template: cover/author; executive summary; visit objectives; exhibition overview; programme/completion; findings by L01–L11; company/public product register; public observations; outstanding information; follow-up actions; conclusions; evidence/references; appendices and limitations. Editable before owner approval. Include dataset version and report snapshot, evidence identifiers, unverified statements labelled, unknown values visible, no invented content. Print/PDF-ready and CSV/JSON export; no external PDF service. All private reports remain local until user explicitly exports.
