## 1. Credential transport correction

- [x] 1.1 Configure the transient credential server for half-open request/response behavior and contain only connection-level socket errors without changing authentication selection, secret handling, or cleanup.
- [x] 1.2 Add a narrow injectable server seam only as needed to prove the Windows-relevant transport policy and `EPIPE` containment in the existing authentication test family.

## 2. Evidence and review

- [x] 2.1 Run only the named credential-sealing and saved-authentication cases from the existing release-command file, plus syntax, strict selected-change OpenSpec, inventory, and diff validation; do not run the complete release-command file or any installer, acquisition, release, or integration family.
- [x] 2.2 Record findings and evidence, reconcile the modified requirement for archive applicability, checkpoint delivery, and hand off to Change Review.
- [x] 2.3 Keep publication and native Windows retry outside execution; after reviewed publication, use the canonical external PowerShell bootstrap once in the existing Windows Dagster repository, then verify its newly installed launcher for Human Acceptance.
