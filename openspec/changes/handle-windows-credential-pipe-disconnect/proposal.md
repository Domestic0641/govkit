## Why

On native Windows, the transient Git credential named-pipe server crashes with an unhandled `EPIPE` when its client finishes sending the request before the server writes the response. This prevents source-free install and upgrade even though authentication and repository state are otherwise valid.

## What Changes

- Keep the server side of each credential connection writable after the request side ends so the response can be returned on Windows named pipes.
- Contain connection-level disconnect errors so they cannot crash the launcher or expose credentials.
- Preserve the existing transient, repository-scoped credential route and Linux/macOS behavior.
- Correct the canonical PowerShell bootstrap so GitHub API object parsing survives Windows native argument handling and a verified temporary launcher can run under a process-scoped execution-policy override without changing machine or user policy.
- Make the transient Git credential exchange work with native Windows Git, and offer one attended same-account GitHub CLI re-login when the selected credential is genuinely rejected.
- Make the canonical release qualification suite platform-faithful on native Windows without skipping Windows-relevant safety claims or requiring privileged symbolic-link creation.
- Keep clean-target install and upgrade assessment fast on every supported platform by reusing bounded repository observations instead of repeating whole-repository Git work, with exact progress and controlled timeout failure.
- Add focused platform-faithful socket-policy and credential round-trip evidence, followed by one native Windows Human Acceptance retry.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `private-release-acquisition`: Require the transient credential responder to tolerate normal half-close and early-disconnect behavior across supported platforms without an unhandled process failure.

## Impact

The change is standalone and affects `.openspec-kit/lib/release-auth.mjs`, `docs/getting-started.md`, their existing focused test families, and change evidence. It adds no dependency, credential persistence, alternate authentication source, installation mutation, or Linux/macOS workflow change. One explicit attended re-login may replace a rejected GitHub CLI credential for the same host and account; transport failure, access denial after requalification, account drift, and unattended execution still stop. The active rebase and Pi changes remain independent.

## Evidence and Acceptance Plan

- **Automated Evidence 1 — connection policy:** The existing authentication test proves a successful secret-bearing credential round trip, while a focused injected socket proves the server requests half-open behavior and contains an `EPIPE` disconnect without an uncaught error or secret-bearing diagnostic.
- **Automated Evidence 2 — retained authentication safety:** Existing authentication tests remain authoritative for repository scope, secret redaction, cleanup, drift, and Git credential-fill integration; run only the named authentication cases in their existing release-command file.
- **Automated Evidence 3 — PowerShell command and structure:** Focused documentation behavior proves PowerShell-native JSON parsing, immutable blob verification before execution, the exact target argument, and process-scoped execution-policy handling. Syntax, strict OpenSpec, inventory, and `git diff --check` pass.
- **Automated Evidence 4 — native Windows credential and recovery route:** The existing authentication family proves a real native Windows `git credential fill` and authenticated `git ls-remote`, distinct transport versus credential rejection, one explicit attended same-account re-login followed by one requalification, and fail-closed unattended, drift, declined, or still-rejected results without secret-bearing diagnostics.
- **Automated Evidence 5 — native Windows release qualification:** The canonical fast-test inventory passes from the release candidate clone on native Windows. Fixtures use Windows-resolvable launchers, privilege-free identity substitutions, platform-appropriate POSIX coverage, native npm resolution, and line-ending-neutral semantic assertions without weakening the production release gates.
- **Human Acceptance 1 — native Windows recovery and installed baseline:** `v1.9.3` is published, but its documented PowerShell bootstrap failed before execution. After a separately reviewed superseding release, use the corrected canonical external PowerShell bootstrap so the broken installed coordinator is not asked to acquire its own fix. Expected: it upgrades `C:\Dev\dagster-etl` without an unhandled `EPIPE`; then the newly installed launcher returns `already-current` or another controlled secret-safe result.
