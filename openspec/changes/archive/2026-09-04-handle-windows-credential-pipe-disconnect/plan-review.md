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

## Reopened native authentication correction

Native release qualification reproduced the real Windows Git credential failure after GitHub CLI independently proved the selected account and canonical repository access. The owner confirmed that Windows is a required operating environment and that genuine credential rejection must offer an attended opportunity to sign in again. This invalidates the prior nonblocking disposition and reopens the plan for Tasks 4.1–4.4.

The correction preserves one GitHub CLI source, repository scoping, transient secret handling, explicit identity, and fail-closed publication. It adds no automatic account selection or general retry: only classified credential rejection may offer one explicit same-account re-login and one requalification. Transport or indeterminate failures remain terminal. The revised plan returns through bounded Plan Review before execution.

## Native authentication correction review

Automatic Preflight classified the Update return as bounded with Focused rigor. The affected surfaces are the existing transient responder/helper boundary, release authentication recovery, their focused tests, and dependent publication/acceptance ordering. The PowerShell bootstrap correction, immutable `v1.9.3`, target approval, secret boundary, repository scope, and roadmap status remain unchanged.

Context-integrated Stage 1 found the plan complete and the alternatives proportionate. Re-login alone cannot repair the observed Windows helper transport failure, so the plan correctly requires a native transport fix and proof first. Conversely, terminating every genuinely rejected saved credential would fail the owner's attended recovery outcome. One explicit same-host/account re-login followed by one rediscovery and access requalification is the smallest finite recovery path. Persisted helpers, environment tokens, automatic account switching, general retry, and ambiguous failure recovery remain excluded.

Stage 2 finds the corrected delta archive-applicable and the plan stable for Tasks 4.1–4.4. Execution authority is preserved by the owner's direction to make the workflow operate on Windows with attended re-login for unusable credentials. Publication, Task 3.4, and mutation of `C:\Dev\dagster-etl` remain outside execution authority and blocked until the corrected delivery passes Change Review.

## Reopened target-assessment performance correction

Native Windows HA against immutable `v1.9.6` passed release binding, authentication, source qualification, and the contained canary, then remained at `Assessing the selected target.` for several minutes. Live read-only inspection showed the responsive Node coordinator repeatedly spawning Git children before approval; `C:\Dev\dagster-etl` remained clean at its original commit after the owner terminated the terminal. The owner requires the previously responsive Linux pathway to remain intact and clean install/upgrade assessment to be effectively immediate.

Stage 2 classifies this as a same-change correction because it directly blocks Task 3.4 and corrects orchestration added along the Windows recovery path. Protected safety meaning is preserved: collect the same facts once per assessment, retain the fresh post-approval drift assessment, bound subprocess duration, expose exact progress, and fail closed. No publication, persistent policy change, binding relaxation, network activity during target assessment, or Dagster mutation is authorized. Tasks 8.1–8.3 return through Plan Review before execution and then through the originating Change Review.

## Target-assessment performance Plan Review

Preflight verified a complete spec-driven correction at successor checkpoint `2c10cbf`, strict OpenSpec validity, and no unrelated working-tree change. Human-origin review remains context-integrated with bounded coverage and Focused rigor because the correction changes orchestration performance and failure behavior while retaining the established trust boundary.

Stage 1 finds one reusable per-assessment repository snapshot to be the simplest complete correction. It removes redundant full status and tracked-file scans without weakening their results; the separately invoked post-approval assessment obtains a new snapshot and therefore preserves drift detection. A finite Git subprocess timeout is a fail-closed availability bound, not a bypass. Exact step reporting addresses the observed opaque wait without exposing paths beyond the already-approved disclosure or any credential material. Existing focused toolkit-sync and bootstrap tests can prove scan counts, timeout classification, and a practical seconds-scale path without constructing a privileged or production-sized fixture.

Stage 2 finds the corrected delta archive-applicable and the plan stable for Tasks 8.1–8.3. Execution authority follows from the owner’s exact direction to fix the confirmed regression now. Preserve Linux semantics, all existing safety checks, no-network pre-approval behavior, and no target mutation before approval. Delivery returns to the originating Change Review; publication and `C:\Dev\dagster-etl` mutation remain outside authority.

## Supersession correction packet

The owner's 2026-09-04 direction supplies a qualified protected-meaning
correction after completion of `simplify-toolkit-setup-and-upgrade`. Preserve
all genuine historical corrections and observations, but make the accepted
release-bundled updater architecture the sole current owner. Replace the sole
unchecked old-bootstrap Task 3.4 with an explicit supersession disposition;
do not execute it or represent its Human Acceptance as passed.

The correction changes only this change's existing planning and lifecycle
records, sets `skip_specs: true`, and removes the obsolete
`private-release-acquisition` delta. It authorizes no implementation,
documentation, publication, Pi installation, external mutation, or
accepted-spec edit. The return route is bounded Plan Review, Change Review of
the terminal evidence disposition, then Change Complete with `--skip-specs` if
every guard passes.

## Supersession bounded Plan Review

Preflight admitted OpenSpec 1.8.0 at update checkpoint `855d2e3` and confirmed
the complete spec-driven plan, 24 completed tasks, skipped specs artifact, zero
deltas, and repository-local action context. Coverage is bounded and Focused;
the human-origin disposition and replacement architecture are fixed, so Stage
1 remained context-integrated.

Stage 1 found no critical issue, warning, or suggestion. Repository inspection
confirms `release-auth.mjs` and `toolkit-sync.mjs` are absent. The accepted
acquisition contract forbids a custom credential responder and copied release
discovery, while the accepted updater/release contracts own native Windows,
bundle verification, current-state recognition, and proportional platform
evidence. No accepted specification, implementation, or current documentation
changed in this update.

Stage 2 finds the corrected plan stable without another Execute run. Task 3.4
is truthfully complete as a supersession disposition and was not performed;
performing it would exercise deleted behavior and conflict with the accepted
architecture. Historical Automated Evidence retains its recorded results and
limitations; Human Acceptance 1 is terminal as superseded, not passed. The
`skip_specs: true` classification is coherent because the schema reports zero
deltas and closure changes no accepted behavior. Strict validation and `git
diff --check` pass. The next eligible action is Change Review, then Change
Complete with `--skip-specs`.
