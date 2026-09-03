## Context

The credential responder sends a JSON request and then half-closes its writable side. The server currently uses Node's default `allowHalfOpen: false` and writes from the socket `end` event. Native Windows named-pipe behavior can close the server's writable side before that response, producing the observed unhandled `EPIPE` at `socket.end(...)`.

## Goals / Non-Goals

**Goals:**

- Preserve the current request/response protocol and transient secret boundary.
- Make normal half-close behavior portable and make premature disconnects process-safe.
- Keep proof in the existing release-authentication test family.

**Non-Goals:**

- Add retries, another credential helper, token discovery, or Windows-specific shell logic.
- Suppress server-listen, authentication, or Git-operation failures.
- Change installation classification, approval, mutation, or release selection.

## Decisions

### Use Node's bidirectional socket contract directly

Create the credential server with `allowHalfOpen: true`. This keeps its writable side available after the client finishes its request, matching the protocol already implemented in the `end` handler. Add a connection-local error listener that contains transport errors after a client disconnects; operation-level failures still surface from Git and retain existing sanitized diagnostics.

This is smaller than changing message framing, keeping clients open with timers, retrying credentials, or replacing the named pipe. Those alternatives add states without improving the trust boundary.

### Make the transport policy observable without emulating Windows

Allow the existing internal sealing function to receive a server factory for focused tests. A minimal fake server/socket records `allowHalfOpen`, exercises one valid request, and emits `EPIPE` to prove it is handled. Retain the existing real Git credential-fill round trip as integration evidence. Native Windows remains the required Human Acceptance environment.

## Risks / Trade-offs

- **Containing a disconnect could hide the immediate socket symptom:** Git still receives no credential and returns the existing controlled acquisition failure; only the unhandled process crash is suppressed.
- **Linux cannot reproduce every named-pipe detail:** injected transport-policy proof plus the existing real round trip is proportional, and native Windows HA closes the platform-specific gap.

## Migration Plan

`v1.9.3` contains the socket correction but its canonical PowerShell bootstrap instructions failed live before execution. Preserve that immutable tag. After the documentation/command correction is reviewed, publish a superseding release. Existing Windows installations whose old launcher crashes then use the corrected external PowerShell bootstrap once; the resulting installation returns to the normal repository-bound upgrade path. Rollback is another superseding immutable release, never mutation of a published tag.

### Keep the PowerShell bootstrap native and verified

Replace `gh --jq` expressions containing quoted string literals with `ConvertFrom-Json` and explicit PowerShell property checks. This avoids Windows native-argument quote loss while preserving annotated-tag type validation. Invoke the already blob-verified temporary `.ps1` through `powershell.exe -NoProfile -ExecutionPolicy Bypass -File`; this override applies only to that child process and must occur after content binding. Do not change machine/user execution policy or pipe network content directly to PowerShell.

## Documentation Plan

- Update only the Windows block in `docs/getting-started.md`; Linux/macOS and installed-launcher instructions remain unchanged.
- Extend `tests/toolkit-documentation.test.mjs` with semantic checks for `ConvertFrom-Json`, absence of the fragile quoted `--jq` type filters, blob verification before execution, the real target placeholder, and process-scoped policy bypass.
- A Windows-native session must inspect the rendered command and run it only after a superseding release contains the correction.
