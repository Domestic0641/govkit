## Context

The credential responder sends a JSON request and then half-closes its writable side. The server currently uses Node's default `allowHalfOpen: false` and writes from the socket `end` event. Native Windows named-pipe behavior can close the server's writable side before that response, producing the observed unhandled `EPIPE` at `socket.end(...)`.

This is historical context. The accepted `simplify-toolkit-setup-and-upgrade` architecture later removed the custom credential responder and copied bootstrap path entirely.

## Goals / Non-Goals

**Goals:**

- Preserve the current request/response protocol and transient secret boundary.
- Make normal half-close behavior portable and make premature disconnects process-safe.
- Keep proof in the existing release-authentication test family.

**Non-Goals:**

- Add open-ended retries, another credential helper or source, environment-token discovery, or account switching.
- Suppress server-listen, authentication, or Git-operation failures.
- Change installation classification, approval, mutation, or release selection.

## Decisions

### Retire this design as a production owner

Preserve the corrections and their evidence, but do not restore or synchronize this design. Current acquisition uses a verified release bundle and GitHub CLI directly; current recognition uses manifests rather than the history-heavy assessment below. Archive without specification updates. The remaining sections document the retired implementation and are not current architecture instructions.

### Use Node's bidirectional socket contract directly

Create the credential server with `allowHalfOpen: true`. This keeps its writable side available after the client finishes its request, matching the protocol already implemented in the `end` handler. Add a connection-local error listener that contains transport errors after a client disconnects; operation-level failures still surface from Git and retain existing sanitized diagnostics.

This is smaller than changing message framing, keeping clients open with timers, retrying credentials, or replacing the named pipe. Those alternatives add states without improving the trust boundary.

### Make the transport policy observable without emulating Windows

Allow the existing internal sealing function to receive a server factory for focused tests. A minimal fake server/socket records `allowHalfOpen`, exercises one valid request, and emits `EPIPE` to prove it is handled. Retain the existing real Git credential-fill round trip as integration evidence. Native Windows remains the required Human Acceptance environment.

### Separate transport failure from rejected credentials

The real Windows `git credential fill` and release `git ls-remote` observations supersede the earlier assumption that the injected socket case was sufficient native proof. Correct the transient responder or its Git helper invocation so native Windows Git can complete the existing repository-scoped exchange without persistence or shell-dependent quoting. Preserve one protocol and one credential source across platforms; do not fall back to a global helper or embed the credential in a URL, argument, file, or diagnostic.

An attended release may offer one explicit re-login only after evidence identifies rejection of the selected GitHub CLI credential rather than responder transport failure or general Git failure. The prompt names the same host and account route. If approved, GitHub CLI performs the login, the workflow re-discovers and requalifies the resulting identity once, and proceeds only if host and account remain stable and canonical access succeeds. Decline, unattended execution, identity drift, repeated rejection, or indeterminate failure stops. This is finite recovery, not an automatic retry or alternate authentication path.

### Keep release qualification platform-faithful

The release candidate clone must run the same safety inventory on native Windows. Test executables must use the repository's Windows PATH/PATHEXT and restricted command-script launch contract instead of extensionless POSIX fixtures or direct bare npm spawning. Identity-drift fixtures must retain their observable filesystem-identity change without requiring Windows symbolic-link privilege; POSIX launcher behavior remains covered only where a POSIX runtime is actually available. Text-contract assertions compare semantic line boundaries across LF and CRLF. These are fixture and harness corrections, not skips of Windows-relevant behavior or relaxations of production validation.

### Compare canonical filesystem identities

Source qualification must canonicalize Git's reported top-level path through `realpath` before comparing it with the already-canonical source root. This preserves the strict same-directory check while treating Windows slash representation and equivalent filesystem spelling as one identity. It does not permit a parent, child, symlink, or different checkout.

### Reuse one bounded target assessment snapshot

Build one target repository snapshot containing identity, commit, tree, branch, status, tracked paths, topology, and safe local Git configuration, then reuse it through route classification, collision checks, and plan construction. Do not repeat full `status --untracked-files=all` or `ls-files` scans during one assessment. Run Git subprocesses with a finite timeout and return an operation-specific, secret-safe timeout code. Report the exact assessment step before potentially material work. Preserve the established Linux decisions and all callback, attribute, cleanliness, topology, collision, drift, and approval gates; this is a performance and observability correction, not a trust relaxation.

## Risks / Trade-offs

- **Containing a disconnect could hide the immediate socket symptom:** Git still receives no credential and returns the existing controlled acquisition failure; only the unhandled process crash is suppressed.
- **Linux cannot reproduce every named-pipe detail:** injected transport-policy proof plus the existing real round trip is proportional, and native Windows HA closes the platform-specific gap.
- **Re-login could conceal a transport defect:** it is offered only for classified credential rejection. Named-pipe/helper failure remains a distinct terminal error and must never trigger login.
- **A repaired login could select another identity:** rediscovery must preserve the same host/account and reject drift before any release access or publication step.
- **Platform adaptations could hide a real failure:** retain every Windows-relevant assertion and gate only tests whose subject is explicitly the POSIX launcher; require the complete canonical fast inventory to pass in the fresh Windows candidate clone.
- **Caching could conceal target drift:** the cached snapshot is valid only for one pre-approval assessment. The existing fresh post-approval assessment remains authoritative and must build a new snapshot before mutation.
- **A timeout could reject a valid but unusually slow repository:** fail closed with the exact Git operation and no mutation; do not silently continue or increase the bound indefinitely.

## Migration Plan

No further publication, bootstrap retry, or repository migration is required for this change. The accepted updater architecture replaces the old route. Archive with specification synchronization disabled so the obsolete acquisition requirements cannot regress the current contract.

### Keep the PowerShell bootstrap native and verified

Replace `gh --jq` expressions containing quoted string literals with `ConvertFrom-Json` and explicit PowerShell property checks. This avoids Windows native-argument quote loss while preserving annotated-tag type validation. Invoke the already blob-verified temporary `.ps1` through `powershell.exe -NoProfile -ExecutionPolicy Bypass -File`; this override applies only to that child process and must occur after content binding. Do not change machine/user execution policy or pipe network content directly to PowerShell.

## Documentation Plan

- Preserve the historical documentation evidence in this change record.
- Make no current documentation edit: `.openspec-kit/docs/install-or-upgrade.md` owns the accepted user journey.
- Recreate no copied PowerShell bootstrap, Getting Started procedure, credential responder, or history-based recovery guidance.
