# M11 Phase 6 — physical-device acceptance handoff

Frozen source candidate: 537f60a9c2e3999d7ddc548e1b21e995bed9cd17. This is a source-free private engineering review, not production or final acceptance. Do not host the real dataset, publish or change main. Do not use real private records. Earlier M10 Chromium user-reported results apply only to the prior fingerprint; no M11 native evidence supplied.

## Mac local consolidated preparation

From a checkout of develop containing this handoff:
```sh
node tests/run-m11-consolidated.mjs ../M11-acceptance
```
Use a new directory, outside the repository. All six top-level scripts must pass, including seven nested M10 regression suites. Logs and engineering-results.json are private; the candidate directory contains portable.html and web assets. The PWA runner prints SHA-256 fingerprints.

Use the existing Python venv and run the native portable WebKit test:
```sh
../venv/bin/python tests/run_m11_native.py --file ../M11-acceptance/candidate/portable.html --engine webkit --keyboard-mode tab --output ../M11-acceptance/native-webkit.json
```
Repeat with --engine chromium and separate output. Firefox setup failures remain separate. Do not silently substitute Option-Tab for Tab. Record macOS/Safari keyboard settings.

## Actual Apple devices

PWA checks require a separately authorised, trusted HTTPS review origin accessible to the test devices, serving only the source-free candidate. This handoff does not provision a server, certificate or publish content. Use Safari and Add to Home Screen on iPhone/iPad, and Add to Dock on supported macOS. Record OS version, browser version, device model, installation mode and exact build ID/fingerprint. No need to record serial numbers or personal data.

For each applicable device/installation mode: verify cache status reports cached shell; use fictional note data; save and verify IndexedDB; test portrait/landscape, touch, physical keyboard where available, both languages and zoom; enable opt-in recovery, type fictional unfinished text, background/resume and check recovery; export JSON to a trusted local folder, verify restore preview and explicit approval in a disposable workspace; disconnect Wi-Fi and cellular, fully close and cold reopen the installed application, verify records, edit/save, close/reopen again. Do not delete an existing installed app or browser storage without backup. Test update retention separately with two authorised source-free builds and backup. If a check is inapplicable, explain why; do not label it PASS. Record failures and blocked steps. No screenshots containing private information.

## Acceptance

Populate tests/m11-device-acceptance-template.json as a private copy. No criterion is closed by simulation or by checking the box alone. Original 34 criteria remain open; source rights and formal owner approval remain release gates. This phase prepares physical testing but cannot perform it on the user's devices.

Correction: Phase 5 recorded evidence contains 17 targeted checks plus 88 regressions = 105, not 104 as previously summarized.
