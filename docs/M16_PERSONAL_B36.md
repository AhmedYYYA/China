# M16 personal library B36 synchronization

2026-12-06. Partial research increment, not final acceptance.

The separately supplied local JSON was parsed and checked: 1,097 directory rows, 1,223 booth entries, 155 rows with research, 942 pending, 212 research entries. All entries have an unconfirmed display status; 25 review dates are null. These are counts of recorded research, not independent verification of every claim. The approved taxonomy and existing application data are unchanged.

The public repository contains only this aggregate release metadata and a generic, local-file import review viewer. The underlying personal JSON and its directory/product associations are not redistributed. No production deployment or service worker change. The review viewer retains its offline/session-only design and now displays source scope, review date, and display status, with explicit unknown defaults. Counts are calculated from imported files. Run `node tests/run-m16-personal-b36.mjs` for repeatable synthetic simulated-DOM checks. Five checks passed in V8 at synchronization; native browser acceptance and full regression have not been run. File shape and unique record IDs were independently checked locally; source truth, legal identities, exhibition displays and full classification remain incomplete.

To use the current data with the existing hosted viewer, select the personal B36 JSON locally. The new review viewer is staged on develop only. See `docs/m16-personal-b36-summary.json` for counts and file digest.

## Main promotion

On 2026-12-06 the B36-specific viewer, summary, documentation and synthetic test were selectively promoted to main. Earlier branch and deployment statements above describe their original synchronization stage. No unrelated development changes or underlying personal dataset are included. Native browser and full regression acceptance remain open.
