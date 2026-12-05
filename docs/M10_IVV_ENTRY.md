# M10 — Independent Verification & Validation: entry and hold point

Frozen application baseline: `8f524ce2cf304a0910dd33e10a95ef36429687a0`. This entry records evidence only; no application, source dataset, approved requirements, hosted artifact, main or deployment changes. This automated review does not constitute sign-off by an independent human reviewer.

## Actual entry verification

Node v22.16.0 and Playwright available. Chromium 144.0.7559.96 launched. Generic local QA page navigation via file:// and HTTP loopback both returned ERR_BLOCKED_BY_ADMINISTRATOR. Git checkout failed DNS resolution for github.com. No bypass attempted. No application native or physical-device tests ran. Seven static baseline checks passed; all 34 criteria/test identifiers/dispositions matched the existing Phase 9 register. The Phase 14 103/103 is historical isolated JavaScript evidence, not an M10 rerun or full Node entrypoint result. The 17-file manifest identifies key baseline files, not an exhaustive repository inventory.

## Independent execution handoff (authorized test workstation only)

Use a clean checkout at the frozen application commit, not the moving develop head. From that checkout run the existing source-free administrative test runner and save a fresh private HTML outside the repository. Use synthetic records only. Keep evidence in a private location.

    node tests/run-m09-phase14-local.mjs ../phase14-ivv.html
    python tests/run_m09_native.py --file ../phase14-ivv.html --engine chromium --output ../native-chromium.json
    python tests/run_m09_native.py --file ../phase14-ivv.html --engine firefox --output ../native-firefox.json
    python tests/run_m09_native.py --file ../phase14-ivv.html --engine webkit --output ../native-webkit.json

Use installed supported browser engines. Record unavailable engines and failed assertions, not passes. Do not disable administrator security policy. The portable tests do not demonstrate hosted service-worker behavior; a separate authorized local HTTPS review is required for that. A local source-free build is not the full staged dataset or a production artifact.

Physical-device review: actual desktop/laptop, iPad and iPhone where supported; document OS/browser/version, artifact hash, tester/date, offline reload, draft persistence, backup restoration, RTL/LTR, focus/keyboard, touch layout, and observed accessibility issues. Browser engine emulation is not physical-device testing. Record PASS/FAIL/BLOCKED/NOT RUN, evidence references, and reviewer approval only for actually observed generic administrative and usability cases. No inferred sign-off for unsupported scope.

## Release hold

30 partial, 4 blocked, 0 formally closed. Source redistribution permission and owner sign-off are not verified. Obtain written permission identifying applicable source materials and distribution scope before any publication; obtain independent reviewer evidence and explicit owner acceptance before closure. No deployment or merge. Do not extend M09 merely to compensate for unavailable acceptance evidence. M10 is at the environment/authority hold point; no new milestone should imply release readiness without those prerequisites.
