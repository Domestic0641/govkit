## 1. Credential transport correction

- [x] 1.1 Configure the transient credential server for half-open request/response behavior and contain only connection-level socket errors without changing authentication selection, secret handling, or cleanup.
- [x] 1.2 Add a narrow injectable server seam only as needed to prove the Windows-relevant transport policy and `EPIPE` containment in the existing authentication test family.

## 2. Evidence and review

- [x] 2.1 Run only the named credential-sealing and saved-authentication cases from the existing release-command file, plus syntax, strict selected-change OpenSpec, inventory, and diff validation; do not run the complete release-command file or any installer, acquisition, release, or integration family.
- [x] 2.2 Record findings and evidence, reconcile the modified requirement for archive applicability, checkpoint delivery, and hand off to Change Review.
- [x] 2.3 Keep publication and native Windows retry outside execution; after reviewed publication, use the canonical external PowerShell bootstrap once in the existing Windows Dagster repository, then verify its newly installed launcher for Human Acceptance.

## 3. Correct contradicted Windows bootstrap HA

- [x] 3.1 Replace fragile quoted `gh --jq` object parsing in the canonical Windows block with PowerShell-native JSON parsing and explicit annotated-tag/commit checks; preserve immutable commit/tree/blob disclosure and fail-closed ordering.
- [x] 3.2 Invoke only the successfully blob-verified launcher through a child `powershell.exe` process with `-NoProfile -ExecutionPolicy Bypass -File`, pass the explicit target, and leave machine/user execution policy unchanged.
- [x] 3.3 Extend the existing documentation test with semantic command/order assertions, run only focused documentation/authentication/strict checks, and return through Change Review before any superseding publication.
- [ ] 3.4 In a Windows-native session after superseding publication, run the corrected external bootstrap against `C:\Dev\dagster-etl`, record its normal upgrade or controlled failure, then run the installed launcher to prove the final baseline.

## 4. Correct native Windows release authentication

- [x] 4.1 Reproduce and correct the native Windows transient Git credential exchange so real `git credential fill` and authenticated `git ls-remote` use the same repository-scoped GitHub CLI credential without persistence, shell-dependent helper quoting, or secret exposure.
- [x] 4.2 Classify credential rejection separately from responder transport and general Git failures; in an attended release offer one explicit same-host/account re-login, then rediscover and requalify once while refusing decline, unattended use, identity drift, repeated rejection, and indeterminate failure.
- [x] 4.3 Extend the existing authentication and release-command tests for native-safe helper invocation, finite re-login recovery, distinct terminal failures, cleanup, and secret-safe output; run only the affected focused cases plus strict structural checks.
- [x] 4.4 Return the corrected delivery through Change Review before any superseding publication or Task 3.4 Human Acceptance.

## 5. Correct native Windows release qualification

- [x] 5.1 Make OpenSpec and npm test executables use native Windows-resolvable command launchers while preserving exact executable-identity and diagnostic assertions.
- [x] 5.2 Replace privilege-dependent Windows symbolic-link fixtures with platform-faithful, privilege-free identity-drift fixtures; run POSIX-bootstrap cases only with an actual POSIX runtime and preserve their Linux/macOS coverage.
- [x] 5.3 Make documentation and policy text assertions treat LF and CRLF as equivalent semantic line boundaries without weakening their required-content checks.
- [x] 5.4 Run focused corrected families and the complete canonical fast-test inventory from a fresh Windows candidate clone, record sanitized evidence, and return through Change Review before publication.

## 6. Correct Windows canonical source-root comparison

- [x] 6.1 Canonicalize Git's reported top-level path before strict source-root identity comparison, preserving every subsequent source qualification check.
- [x] 6.2 Extend the existing source qualification tests with equivalent Windows path spelling and distinct-root rejection, run focused validation, and return through Change Review before any superseding publication.

## 7. Preserve the minimal bootstrap module boundary

- [x] 7.1 Remove the unavailable preflight-module dependency from the source-free bootstrap path and resolve the native OpenSpec command within the already-fetched early module set.
- [x] 7.2 Re-run direct qualification and the complete bounded-source install, upgrade, and already-current fixture; record the contradicted `v1.9.5` HA and return through Change Review before another superseding release.

## 8. Restore immediate cross-platform target assessment

- [ ] 8.1 Refactor install and upgrade assessment to collect and reuse one bounded target Git snapshot per assessment while preserving every cleanliness, identity, callback, attribute, topology, collision, and drift decision.
- [ ] 8.2 Give assessment Git subprocesses a finite timeout and operation-specific secret-safe failure, and emit exact progress for the active target-assessment step without adding network access or pre-approval mutation.
- [ ] 8.3 Extend existing toolkit-sync/bootstrap tests to prove full status and tracked-file scans are not repeated, timeout is controlled, Linux behavior is preserved, and a clean representative Windows assessment completes within a practical seconds-scale ceiling; run focused and strict validation and return through Change Review.
