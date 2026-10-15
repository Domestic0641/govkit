# Disposition

- **Date:** 2026-10-15
- **Authority:** Owner direction in the 2026-10-15 improvement-proposal audit
- **Result:** Consolidated
- **Destination:** [`harden-release-command`](../../bugs/harden-release-command/improvement.md)
- **Source:** [`improvement.md`](improvement.md)

The packet was moved intact from `improvements/bugs/make-release-preparation-self-contained/`. `harden-release-command` keeps only the caller-checkout source problem. The Pi release-binding part was resolved by `keep-compatible-pi-extensions-working`, `automatic-pi-release-recommendation` and `project-scoped-version-pinned-pi-extension`. The DEV/PROD channel model was dropped for lack of evidence of need.
