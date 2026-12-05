# M02 schema contracts

Read `../docs/M02_ENGINEERING.md`. `m02-contract.mjs` is the executable source and the JSON schema documents are generated shape contracts. Validate with the relational validator as well as shape checks. Separate staging and private scopes; no routing/publication approval. No backend required.

## RC3 private attachment extension
Nonempty private assets now require bounded dataChunks (hex), byteLength, MIME and SHA-256. Runtime validates exact encoding, file signatures, total decoded bytes and bidirectional note/evidence links. Empty-asset prior backups are compatible. Prior runtime versions reject new nonempty asset backups. Public schema unchanged. No public binary asset support.
