# M18 — controlled engineering recovery (candidate)

Date: 2026-12-09. Status: **partial, not accepted, not deployed**.

## Frozen references
- main: 2baa29f7e378078bfffa5113a626b224fb42f009
- develop: 5554c0a63876242dc706c70c84246fbca9dfeb84
- gh-pages: d77ebe8d8cf7e046600c846e080f33e5bdabd956
- common ancestor: 444bac0bca43173fefe199545185922151445db8

The recovery branch starts at main. No wholesale merge of develop or publication of local data. Branch comparisons recorded 68 development-only and 18 main-only commits, with 285 changed paths from the common ancestor on develop and 47 on main. gh-pages remains at correction 11; main was correction 12 with correction 11 cache. Existing public application HTML, public reference data and browser storage keys are unchanged.

## Implemented controls
- Shell cache revision matches correction 12; interface test derives expected revision from release.json.
- Consolidated runner covers ten available nonduplicate simulated suites, fails on subprocess failure, timeout, malformed result or inconsistent reported count. Corrective3 is excluded as an identical historical duplicate of corrective4.
- Explicit nine-file packaging allowlist; validates public-reference count and IDs, embedded data equality, mirror equality and cache alignment. SHA-256 manifests; refuses output in checkout or existing target. This packages existing canonical public artifacts; it is not yet modular source-to-HTML compilation.
- Read-only Actions workflow runs validation, regression and two-build comparison. No deployment action.
- All 34 original acceptance IDs retained in m18-acceptance-register.json. None newly closed.

## Evidence available at preparation
Eight direct connector/V8 structural and syntax assertions passed on fetched candidate content: nine assets readable; public count; unique public IDs; no public booth entries; both embedded reference seeds match; cache revision matches; executable script syntax compiles. Four library mirror pairs have matching Git blob SHAs. These are not native-browser or Node subprocess tests. Direct clone from the execution environment failed DNS resolution. An attempted isolated suite run could not execute because the runtime lacked URL; it is not a test pass. CI execution must be independently confirmed.

## Local commands (Node 22 recommended)
```sh
node scripts/build-m18-public.mjs --check
node tests/run-v1-consolidated.mjs
node scripts/build-m18-public.mjs /path/outside/checkout/new-public-build
```

## Outstanding gates
1. Confirm actual Node CI results and fix failures; run current browser/device tests and restore checks.
2. Review development changes selectively for maintainability and permitted visitor-administration functions; do not merge data, review packages or unverified content.
3. Complete source-to-artifact generation and independent release reproducibility.
4. Review public repository history, branch exposure, dependencies, source rights and privacy. An allowlist is not a security certification or a remedy for already-public history.
5. Validate the 34 requirements against candidate-specific evidence; record owner approval and blockers.
6. Verify hosting settings and actual deployed artifact hashes; promote only after release gates. Do not equate a branch commit with a deployment.

No new public data, military capability associations, private records, or deployment are introduced. No existing production or development branch has been modified by this increment.
