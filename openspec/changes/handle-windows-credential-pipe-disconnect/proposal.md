## Why

On native Windows, the transient Git credential named-pipe server crashes with an unhandled `EPIPE` when its client finishes sending the request before the server writes the response. This prevents source-free install and upgrade even though authentication and repository state are otherwise valid.

## What Changes

- Preserve the real socket, credential, PowerShell, release-qualification, and target-assessment corrections as historical evidence.
- Record that `simplify-toolkit-setup-and-upgrade` removed the source-free bootstrap, custom credential responder, early-bootstrap graph, and history-heavy assessment that this change targeted.
- Supersede rather than perform the outstanding old-architecture native Windows Human Acceptance task; rely on the separately reviewed native Windows and Dagster evidence for the replacement architecture.
- Archive this change without applying its obsolete acquisition delta to current accepted specifications.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The historical `private-release-acquisition` delta targets mechanisms removed by the accepted replacement architecture and must not update the current specification.

## Impact

The change remains standalone. Its delivered `release-auth.mjs`, copied PowerShell bootstrap, source-free coordinator, history-based assessment, and focused tests are historical rather than production owners. Completion changes no implementation, documentation, or accepted behavior. The surviving Pi change remains independent.

## Evidence and Acceptance Plan

- **Automated Evidence 1 — connection policy:** The existing authentication test proves a successful secret-bearing credential round trip, while a focused injected socket proves the server requests half-open behavior and contains an `EPIPE` disconnect without an uncaught error or secret-bearing diagnostic.
- **Automated Evidence 2 — retained authentication safety:** Existing authentication tests remain authoritative for repository scope, secret redaction, cleanup, drift, and Git credential-fill integration; run only the named authentication cases in their existing release-command file.
- **Automated Evidence 3 — PowerShell command and structure:** Focused documentation behavior proves PowerShell-native JSON parsing, immutable blob verification before execution, the exact target argument, and process-scoped execution-policy handling. Syntax, strict OpenSpec, inventory, and `git diff --check` pass.
- **Automated Evidence 4 — native Windows credential and recovery route:** The existing authentication family proves a real native Windows `git credential fill` and authenticated `git ls-remote`, distinct transport versus credential rejection, one explicit attended same-account re-login followed by one requalification, and fail-closed unattended, drift, declined, or still-rejected results without secret-bearing diagnostics.
- **Automated Evidence 5 — native Windows release qualification:** The canonical fast-test inventory passes from the release candidate clone on native Windows. Fixtures use Windows-resolvable launchers, privilege-free identity substitutions, platform-appropriate POSIX coverage, native npm resolution, and line-ending-neutral semantic assertions without weakening the production release gates.
- **Human Acceptance 1 — native Windows recovery and installed baseline:** Preserve the successive contradicted and partial native Windows observations, then record this old-bootstrap acceptance as superseded by the accepted release-bundled updater’s native Windows and real Dagster evidence. Do not run the retired bootstrap to manufacture a pass.

## Supersession disposition

The original corrections were useful and their evidence remains historical. The accepted `simplify-toolkit-setup-and-upgrade` architecture deliberately removed their production mechanism and replaced it with one release-bundled updater, native cross-platform commands, GitHub CLI release acquisition, and current-state manifest recognition. This change has no remaining implementation or specification effect. Its archive uses `skip_specs: true`; the obsolete delta is removed rather than merged over the replacement contract.
