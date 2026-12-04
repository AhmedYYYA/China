# Design system and UX architecture

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

## Identity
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

## Opening screen
Six seconds, automatic transition, immediate skip, no login. App is rendered and usable independently of intro; show splash only after successful boot, ensure timeout/error fallback does not hide content. No JS → meaningful static explanation/read-only summary, no blank page. Respect reduced-motion setting. Do not use fake loading progress to imply data verified; actual readiness separate. Show approved bilingual slogan and attribution. Final composition requires high-fidelity approval.

## Six workspaces and subviews
| Main workspace (EN / AR) | Essential content and interactions |
|---|---|
| Dashboard / لوحة المعلومات | Event switch, verified data readiness, visit objectives, next appointment, counts/coverage, gaps, daily agenda, context mode. Real derived metrics only; empty state when no data. |
| Capability Library / مكتبة القدرات | L01–L11 descriptive knowledge pages, related public records, visits, evidence and gaps; distinct from general directory. |
| Exhibitor Directory / دليل الشركات | Global search, cards/table/map, filters by name/country/kind/zone/hall/booth/category/participation/verification/visit; profile tabs Overview, Capabilities, Products, Location, Visit, Sources. |
| Exhibition Explorer / مستكشف المعرض | Fullscreen official floor plan reference, zone/hall selection, public booth search, zoom/pan, selectable markers, map revision, manual position, public visitor services, verified routes only; text alternative. |
| Visit Planner / تخطيط الزيارة | Today, date selector, manual/automatic/hybrid plans, appointments, checklist, next action, conflicts, deferred and unlocated items, user-approved revisions. |
| Knowledge Centre / مركز المعرفة | Quick/structured/detailed capture, question bank, linked evidence, findings, source review, gaps, follow-up, reports, historical visits. |

Utility menu: settings, exhibition management, data administration/quality, offline readiness, preferences, backup and restore, import/export. No redundant top-level screens. Keep search global, profile linked from map and plan. Three contexts Prepare/Explore/Consolidate emphasise appropriate information without removing features.

## Maps and responsive layout
Map layers: halls, booths, public entrances/exits, public walking corridors, selected exhibitors, appointments, completed visits, proposed visitor route, rest areas, public transport. Switchable, not all visible by default; floor plan and marker data revision tied. Desktop sidebar and split view; iPad collapsible sidebar and portrait/landscape; mobile bottom navigation with overflow utility menu and map bottom sheet. Responsive from 360px to ultra-wide; no unintended page overflow, large data tables adapt to cards or intentional bounded scroll. All features available, mobile emphasises quick actions; report preview/export plus editor access.

## Localisation and interaction
Arabic default, English instant switch; `<html lang dir>` changes, logical CSS, mirrored directional icons where meaningful, isolate mixed Arabic/English/IDs/numbers with bidi-safe markup. Central dictionary, all visible messages, validation errors, ARIA labels, empty states, report templates bilingual. Western digits default, Arabic-Indic optional, Gregorian default and optional Hijri display using Intl. Persist choice. Dates remain ISO; event local time zone. Preserve original Chinese names and sources; do not silently transliterate as verified. See `LEGACY_REFERENCE.md` for historical UI vocabulary, not final copy. Final copy review in both languages at G03.

## UX acceptance
UX01 any main workspace within one interaction from main navigation; UX02 global search locates exhibitor; UX03 profile reachable from map; UX04 quick capture ≤60 sec in user test; UX05 next visit prominent; UX06 verification labels clear; UX07 reuse existing fields; UX08 drafts survive navigation; UX09 complete bilingual UI; UX10 visible offline/save status; UX11 keyboard/touch/mouse; UX12 consistent design; UX13 no horizontal page overflow at 360px; UX14 informative empty states and recoverable errors; UX15 confirmation for destructive actions and undo where feasible. Test actual device and user journey. Semantic landmarks, labelled controls, focus trap and Escape in modal dialogs, live announcements, print layout and reduced-motion support. Document accessibility audit; do not assert certification from automation alone.

## Approval gate
Produce journey maps, low-fidelity wireframes, high-fidelity designs of all main screens and relevant states, then interactive prototype (desktop, iPad and phone; Arabic and English, light/dark). Review actual visual hierarchy and usability, not generic card mockups alone. Obtain owner approval before production UI implementation. Existing screenshots are historical and not accepted designs.

## M03 design candidate
See `prototype/index.html` and `docs/M03_DESIGN_REVIEW.md`. The candidate uses the approved navy/slate/gold/ivory palette, abstract layered mark, six workspaces, RTL/LTR, three modes, system typography and adaptive navigation. It is a standalone review artifact, not the production codebase. Final visual/interaction acceptance requires actual desktop, tablet and phone browser review, both languages, light/dark, and owner approval. No raw floor plans, detailed location index or unsupported associations are embedded. Remaining design/functional requirements are not waived.
