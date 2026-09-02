# Plan Review

## Preflight

- Automatic review of first plan `4fc90e8`; standalone owner-authorized defect correction.
- Focused isolated Stage 1 was selected because credential transport and a native Windows failure are security- and platform-sensitive.
- No active roadmap or change owns this socket boundary; the Pi and rebase changes are independent.

## Stage 1 findings and Stage 2 disposition

1. The delta used `MODIFIED` for a requirement absent from the accepted capability. Corrected to one narrow `ADDED` requirement so archive applicability is exact.
2. The evidence wording proposed the whole release-command test file while tasks excluded integration. Corrected to named authentication cases in the existing file only.
3. The disconnect scenario allowed another exchange despite the no-retry boundary. Corrected so a true disconnect ends in the existing controlled secret-safe failure; only a normal half-close continues successfully.

## Stable plan

The smallest sufficient implementation remains `allowHalfOpen: true` on the transient credential server plus a connection-local socket error listener. A `try/catch` around `socket.end()` cannot contain an asynchronously emitted `EPIPE`; changing framing, adding timers/retries, or replacing named pipes would add unnecessary states. Server-listen and Git-operation failures remain visible. The optional server-factory seam is limited to observing this exact transport policy and error containment; the existing real credential-fill case retains end-to-end success coverage. Native Windows HA remains required.

The corrected delta is archive-applicable as one added private-release-acquisition requirement. Documentation, dependencies, commands, authentication selection, cleanup, publication, and target mutation remain unchanged. The plan is stable for execution under the owner's existing “fix Windows” authority.

After delivery, recovery-path review clarified that an installed coordinator containing this defect cannot acquire its own correction. Native Windows HA therefore uses the already-supported external PowerShell bootstrap once, then verifies the newly installed repository-bound launcher. No runtime or documentation change follows from this sequencing correction.
