# M18.2 — canonical public HTML sources

Status: source extraction and deterministic compiler implemented; release acceptance still open.

## Source of truth

- src/public-app/template.html: main document markup.
- src/public-app/style.css: main styles.
- src/public-app/js/01–09: ordered classic-script fragments (attachments, contracts, storage, administrative services, foundation, workspaces, hosted shell, library, bootstrap). They deliberately share the original lexical scope, declaration order and initialization sequence. This is a behavior-preserving source extraction, not an ES-module redesign.
- src/public-app/public-shell-seed.json: existing empty public shell, with taxonomy and reference metadata retained. No local directory or personal records added.
- src/public-library/: standalone library template, CSS and browser logic.
- library/public-references.json and public-event-notice.json: existing canonical public data inputs. Both public reference seeds are generated from the same JSON file.
- index.html, library/index.html, public/library/index.html: generated artifacts; do not edit directly.

## Development workflow

Use Node 22+ (CI currently uses Node 24). From the repository root:

```sh
node scripts/generate-m18-html.mjs --write
node scripts/generate-m18-html.mjs --check
node tests/run-m18-generator.mjs
node tests/run-v1-consolidated.mjs
node scripts/build-m18-public.mjs --check
```

After editing a source fragment, regenerate and review source and output together. The check rejects stale output, malformed template markers, invalid JavaScript and unexpected local directory records in the public shell. JSON serialization escapes less-than characters to prevent embedded script termination. The write command stages files before replacing them; replacement is atomic per file, not across the entire set, so rerun --check after an interrupted write. Existing storage keys and schema are unchanged.

The public packaging script compiles from source and requires committed artifacts to match; it only emits the existing allowlisted public assets and a SHA-256 manifest. The CI workflow checks source drift, compiler behavior, simulated regression, deterministic packaging and native library smoke. It has no deployment action.

## Migration evidence

Original main HTML blob dbea7354282a59bfa3fa756223dff67954c4bddf and standalone library blob 1008eb3408372cc1dde0ec1a58f68b86dd660bf9 remain unchanged. CI run 48207063463 passed compiler equality, packaging, 98 simulated regression checks and 10 native Chromium library checks. Follow-up compiler tests are in run-m18-generator.mjs and CI run 48207117851.

## Remaining limitations

This preserves behavior, including pre-existing limitations; it does not complete the directory, add new datasets, validate all user workflows, establish independent ES modules or reconcile all historical development sources. The main workspace fragment is still large; deeper refactoring should be incremental and covered by candidate-specific tests. No deployment or branch merge is authorized by this engineering record. The public repository history and rights audit remain open. No new formal acceptance requirement is closed by this migration.
