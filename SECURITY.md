# Security, privacy and information handling

**Baseline:** 1.0.0-spec · 4 December 2026 · Owner-approved requirements; not a software release.

Public-information visitor application only. No classified data, operational military planning, weapons procurement assistance, private surveillance or restricted venue data. No authentication in initial release; browser local storage is not access control. Device security and user responsibility remain essential.

| Threat / risk | Required mitigation |
|---|---|
| Private data in public repo | Separate stores and package types; public export allowlist; verify diff, asset manifest and CI secret scanning; block private fields and files. |
| Untrusted imported JSON/CSV | Schema validation, field allowlist, bounded input, reject malformed references and prototype pollution keys, preview and atomic rollback. |
| HTML/script injection | TextContent / safe framework rendering; no unsafe innerHTML, eval or executing imported documents; validate URLs and render as text when not needed. |
| Malicious attachments | MIME/signature/size validation; reject executable HTML/SVG imports, no macros or active content; safe local raster preview, documents treated as inert downloads. |
| CSV injection | Neutralise spreadsheet formula prefixes on export; quote cells correctly, retain raw data in JSON. |
| Data loss | Transactional saves, storage failure indicator, backups, restore drill, migration rollback, quota warning and export fallback. |
| Network exposure | No application tracking; portable connect-src none; web edition explicit public updates only, no private uploads by default. |
| Dependency compromise | Lock versions, reviewed licences, security scanning, reproducible builds, inspect release outputs. |
| Destructive operations | Confirm reset/delete/import replace; scoped clearing; recover where feasible. |
| Misleading source claim | Field assertions with provenance, approval, history and clear status; block false verified routes. |
| Contact privacy | Collect only appropriately shared business contacts; private by default, optional redaction in reports; no automatic outreach. |
| Map and document rights | Check permission, preserve attribution, do not publish restricted/unknown-rights assets. |

Optional encrypted backup may be added after approval using reviewed authenticated encryption and documented recovery limits; do not store keys in repository or claim encryption if not implemented. Local workspace not encrypted by default. No login or weak password illusion. Report/export preview warns about private content and allows omission of personal details. Data retention/export/deletion controls; confirm what is reset (public data vs private workspace). Review CSP in both builds, verify no network leaks, inspect attachments and dependencies. Security approval blocks release on critical/high defects. No security certification implied.
