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

After delivery, recovery-path review clarified that an installed coordinator containing this defect cannot acquire its own correction. Native Windows HA therefore uses the external PowerShell bootstrap once, then verifies the newly installed repository-bound launcher.

The first native attempt contradicted the assumption that the existing Windows command was usable: native argument handling broke its quoted `--jq` type filters, and restrictive execution policy blocked direct `.ps1` invocation. This remains within the same Windows recovery outcome. The correction uses PowerShell-native JSON objects and a process-scoped policy bypass only after blob verification; it adds no distribution mechanism, trust relaxation, or persistent policy change. Tasks 3.1–3.4 are reopened and require stable bounded Plan Review before execution.

## Bounded correction review

The owner's exact resume direction entered Plan Review as human input. Coverage is bounded and rigor is Focused: only the canonical Windows bootstrap, its existing documentation test, the three reopened delivery tasks, and their dependent evidence change. The published `v1.9.3` release and its socket delivery remain immutable; the contradicted native observation invalidates only bootstrap usability and leaves blob binding, authentication selection, target approval, publication authority, and the later native acceptance gate intact.

Context-integrated Stage 1 found the corrected plan complete and proportionate. PowerShell-native `ConvertFrom-Json` plus explicit annotated-tag and commit object checks is the smallest credible complete replacement for the quote-sensitive `gh --jq` filters. Starting a child `powershell.exe -NoProfile -ExecutionPolicy Bypass -File` only after exact Git-blob verification addresses the observed host policy without changing persistent policy or weakening content binding. Focused semantic assertions in the existing documentation test are sufficient automated proof; native execution remains Human Acceptance after a separately authorized superseding publication.

Stage 2 accepts the supplied correction with no further plan or roadmap change. The plan is stable for Tasks 3.1–3.3 under the preserved owner authority. Task 3.4, publication, tag mutation, and any access to `C:\Dev\dagster-etl` remain outside this execution scope.
