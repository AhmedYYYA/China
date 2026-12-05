# M14 — update-cache resilience and recovery acceptance

17/17 isolated V8 assertions passed on generated service-worker code with simulated cache and lifecycle events. The reproducible Node runner uses the existing source-free seed and full renderer with synthetic build IDs and mock cache responses; it is added but not executed in Node here. No application source changes. No physical backup/restore or draft recovery result was supplied after M13. Do not infer successful real version migration from this simulation. The existing pinned review server is intentionally unchanged. A separately verified two-build candidate and physical update test are still needed; do not clear storage, uninstall the app, change its origin or bypass verification. Older caches are retained intentionally; quota/long-term cleanup remain unverified. Release remains NO-GO.

Local command after updating the review checkout: node tests/run-m14-cache-update.mjs

Perform the M13 ten-step backup and recovery test first using disposable fictional records only. Preserve a private backup before any update. No deployment.
