## Why

On native Windows, the transient Git credential named-pipe server crashes with an unhandled `EPIPE` when its client finishes sending the request before the server writes the response. This prevents source-free install and upgrade even though authentication and repository state are otherwise valid.

## What Changes

- Keep the server side of each credential connection writable after the request side ends so the response can be returned on Windows named pipes.
- Contain connection-level disconnect errors so they cannot crash the launcher or expose credentials.
- Preserve the existing transient, repository-scoped credential route and Linux/macOS behavior.
- Add focused platform-faithful socket-policy and credential round-trip evidence, followed by one native Windows Human Acceptance retry.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `private-release-acquisition`: Require the transient credential responder to tolerate normal half-close and early-disconnect behavior across supported platforms without an unhandled process failure.

## Impact

The change is standalone and affects only `.openspec-kit/lib/release-auth.mjs`, its existing release-authentication test family, and change evidence. It adds no dependency, credential persistence, fallback authentication route, installation mutation, publication, or Linux/macOS workflow change. The active rebase and Pi changes remain independent.

## Evidence and Acceptance Plan

- **Automated Evidence 1 — connection policy:** The existing authentication test proves a successful secret-bearing credential round trip, while a focused injected socket proves the server requests half-open behavior and contains an `EPIPE` disconnect without an uncaught error or secret-bearing diagnostic.
- **Automated Evidence 2 — retained authentication safety:** Existing authentication tests remain authoritative for repository scope, secret redaction, cleanup, drift, and Git credential-fill integration; run only the named authentication cases in their existing release-command file.
- **Automated Evidence 3 — structure:** Syntax, strict OpenSpec, inventory, and `git diff --check` pass. No documentation edit is planned because the user command and supported behavior do not change.
- **Human Acceptance 1 — native Windows recovery and installed baseline:** After separately authorized publication, use the canonical external PowerShell bootstrap so the broken installed coordinator is not asked to acquire its own fix. Expected: it upgrades `C:\Dev\dagster-etl` without an unhandled `EPIPE`; then the newly installed launcher returns `already-current` or another controlled secret-safe result.
