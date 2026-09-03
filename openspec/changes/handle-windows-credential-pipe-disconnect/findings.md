# Findings

No implementation finding changed the reviewed plan. The fix required only Node's existing half-open server option, one connection error listener, cleanup of the server-held secret reference, and a narrow server-factory seam for deterministic transport-policy proof.

## Human Acceptance Finding 1: Canonical PowerShell bootstrap fails before the corrected launcher runs — open

- **Observation:** Native Windows selected `v1.9.3`, but `gh --jq 'select(.object.type == "tag")'` reached GitHub CLI without the quoted string literal and failed as `function not defined: tag/0`. Dependent commit/tree/content requests then failed, leaving an empty temporary file whose blob check correctly returned `bootstrap-content-binding-failed`. Direct invocation was separately blocked by the host's script execution policy. No bootstrap or target mutation occurred.
- **Cause:** The canonical guide relied on POSIX-like native argument quoting and direct script invocation rather than PowerShell-native JSON parsing and an explicitly process-scoped execution-policy route.
- **Disposition:** Same-change correction. Preserve `v1.9.3`; correct and review the Windows command, publish a superseding immutable release, then repeat native HA.

## Delivery Finding 2: Native authentication diagnostic differs from retained focused evidence — nonblocking limitation

- **Observation:** The unchanged named authentication slice was rerun on native Windows. Saved-login selection and injected half-open containment passed, while the real `git credential fill` assertion returned status 1 with empty diagnostics.
- **Assessment:** Tasks 3.1–3.3 change only documentation and its semantic test. The previously reviewed three-case authentication evidence remains bound to unchanged implementation and assumptions; this fresh result neither exercised the corrected external bootstrap nor produced evidence that changes its command contract.
- **Disposition:** Preserve as inconclusive environment-specific evidence. Do not change authentication code or tests in this correction. Native bootstrap and installed-launcher behavior remain Human Acceptance after separately authorized publication.

## Bounded Change Review: PowerShell bootstrap correction — stable

Context-integrated Stage 1 found no implementation defect in Tasks 3.1–3.3. The command validates the annotated-tag reference and peeled commit as PowerShell objects, resolves the immutable commit/tree/content identities, decodes the Contents API response, and performs the independent Git-blob comparison before identity display or child-process execution. The execution-policy bypass is confined to the child process; no persistent policy command or alternate content path exists. Cleanup remains in `finally`.

Stage 2 accepts the correction with no plan or roadmap change. The inconclusive native authentication diagnostic is retained as a limitation and does not invalidate the unchanged earlier evidence or the corrected command's focused proof. The delivered slice is reviewed; the complete change is not acceptance-ready because publication lacks authority and Task 3.4 Human Acceptance remains pending.
