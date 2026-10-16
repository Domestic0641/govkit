# Findings

## Plan Review Round 2 — Windows verification failures

### Preflight

- **Entry:** automatic, from Change Execute (task 2.3 blocked) through an
  owner-approved fresh session handoff. Context-integrated Stage 1.
- **Baseline:** `6051aa21` on `change/fix-windows-upgrade-recognition-line-endings`,
  based on `main` at `4aa43e9e`. The worktree was clean.
- **Plan readiness:** `isPlanningComplete: true`. Strict validation passes.
  `skip_specs: true` still applies.
- **Archive rehearsal:** `passed` against `main` with `--preserved-evidence`
  for the six captured logs in `evidence/`. The raw prospective-integration
  whitespace check returned status 2. Every finding was trailing whitespace
  inside those captured logs (Git `hint:` lines). That is preserved output,
  not a clean raw check and not a waiver.
- **Coverage:** `bounded`, limited to Automated Evidence 3 and task 2.3.
  **Rigor:** Focused.

### Stage 1 — inspection of `evidence/windows-focused.log`

The run had 41 passes, 11 failures and 1 skip. Both cases targeted by this
change passed on Windows: `platform journey …` and `upgrade recognition
survives checkout conversion …`.

- **W1. Ten failures come from tests that assume a POSIX host.** The tests
  spawn `./osgk` directly, which returns status `null` on Windows (4 tests).
  They call `which` or build shell shims made executable with chmod (3 tests),
  or call `tar` (3 tests). These failures happen before any recognition code
  runs. Change Execute modified none of these test files, and the changed test
  file adds only the regression case. So these failures are independent of
  this change and would occur at the reviewed base. The plan was wrong to
  require all four files to pass on `rdp`. Round 1 missed this.
- **W2. One failure is real line-ending behavior outside this change's
  scope.** In `preparation commits ignored managed entries … / install`, the
  test's own `git merge --ff-only` runs under the host's `core.autocrlf=true`
  (the Git for Windows default, confirmed by the `LF will be replaced by CRLF`
  warnings). Git therefore writes `AGENTS.md` with CRLF line endings, and
  `recognizeCurrentState` reads the working tree and reports
  `managed-drift`. This was reproduced on Linux at `6051aa21` with
  `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=true node --test --test-name-pattern='preparation commits ignored managed entries' tests/osgk-updater.test.mjs`:
  the result was `managed-drift` where `recognized` was expected.
  `prepareInstall` and the working-tree reader were not changed by `6ad0922d`.
  The same reader backs the runtime check in
  `.openspec-kit/lib/pi-bundled-source.mjs:42`. That check can therefore
  report `bundled-managed-drift` on Windows checkouts that Git converted to
  CRLF. This is the wider working-tree line-ending problem that the proposal
  excludes and assigns to `improvements/features/cross-platform-line-endings`.
  This change did not introduce it.

### Stage 2 — assessment and disposition

- **W1:** accepted as a plan defect in Automated Evidence 3 and task 2.3, which
  require a full pass on Windows. Proposed correction through Change Update:
  - Automated Evidence 3 requires the two targeted cases to pass on `rdp`.
    It also requires that every other failure in the four focused files is
    listed with its cause, along with evidence that the failure does not
    depend on this change.
  - Task 2.3 is satisfied by the existing preserved `windows-focused.log`.
    No new Windows action is needed.
  - The baseline run and the simpler alternative were weighed. A second
    Windows run at the reviewed base would only confirm what the error modes
    and the unchanged test files already show, so it is not proposed.
- **W2:** not a defect in this change, and not to be fixed under the current
  scope. It needs an owner decision:
  - **(a) Recommended:** keep this change's scope and record W2 as a known
    limitation in Automated Evidence 3. Route the finding to the
    `cross-platform-line-endings` improvement. Reword Human Acceptance 1 to
    "the reported upgrade-recognition blocker is removed", not "Windows is
    clean". The `v2.3.0` release run separately decides whether W2 blocks
    the release.
  - **(b)** Expand this change to cover working-tree recognition under
    autocrlf. This changes protected scope and the proposal boundary, and
    needs a fuller design and new proof.
- **Roadmap impact:** none.
- **Plan stability:** not stable until the owner confirms the W1 correction
  and the W2 route, and Change Update returns the plan to Plan Review.
  Task 2.3 stays unchecked.

### Owner decision and correction

The owner replied: "Alright, please just proceed as you recommend as long as
in the end we can still upgrade." This confirms the W1 correction and option
(a) for W2. The condition holds: upgrade recognition reads the committed base,
and the checkout-conversion regression (CRLF working tree, then `prepared`)
passed on `rdp`. Change Update revised Automated Evidence 3, added the known
limitation, reworded Human Acceptance 1, and updated the `design.md` risk and
task 2.3. `skip_specs: true` is unchanged. Before Change Complete, the W2
routing to the improvement packet needs its own improvement-capture approval.

## Plan Review Round 3 — corrected plan

- **Entry:** automatic, from Change Update at `980f4d31`. Baseline
  `01a6347d`. Coverage `bounded` (Automated Evidence 3, the known limitation,
  Human Acceptance 1, the design risk and task 2.3). Rigor: Verification,
  context-integrated.
- **Preflight:** `isPlanningComplete: true`. Strict validation passed.
  `git diff --check` passed. Archive rehearsal `passed` with the six captured
  logs preserved, the same as Round 2.
- **Stage 1:** W1 and W2 are fully realized in the repository. The targeted
  case names, the requirement to list failures with evidence, the known
  limitation and its affected paths, and the reworded acceptance all appear
  in the plan. Task 2.3 can be finished from the preserved log alone, with no
  new Windows action. Unchanged: the outcome, code scope, Automated Evidence 1
  and 2, and `skip_specs`. Proof is reduced, not expanded, and the reduction
  is justified by W1. The owner's upgrade condition is protected by the
  targeted cases and Automated Evidence 1.
- **Stage 2:** no new findings.
- **Acceptance preview:**
  - Automated Evidence 1 and 2 are already met.
  - Automated Evidence 3 is met after the evidence record is updated.
  - Human Acceptance 1 is pending, with the limitation disclosed.
- **Result:** the plan is stable. Resuming Change Execute (finishing task 2.3
  from the preserved log, with no Windows action) needs owner authority.

## Change Review Round 1 — Preflight

- **Entry:** automatic from Change Execute; confirmed entry remains
  `osgk-change-execute`. Delivery is `f65df2857a2b5cf8ba6606f7e68411557abe7e05`
  on the canonical branch/worktree. Fresh runtime and Git placement checks pass;
  Apply reports 5/5 complete. No Windows action occurred during reconciliation.
- **Baselines:** reviewed plan `b7e17ff5`; implementation `6ad0922d`;
  pre-delivery plan checkpoint `b34ddb634536c63a80c412c5f123209599f026db`
  supplies the delivery comparison. There is no prior independently reviewed
  delivery checkpoint. Plan Review Rounds 2–3 assessed proof strategy, not the
  whole implemented result.
- **Scope packet:** full delivery changes `.openspec-kit/bin/osgk-updater.mjs`,
  `tests/osgk-updater.test.mjs`, and this change's proposal/design/tasks,
  findings/evidence and six captured logs. The final Execute batch changes
  only `tasks.md` and `evidence.md` relative to `b7e17ff5`. Direct effects are
  committed-base recognition without a recognition checkout, injected readers
  with filesystem defaults, and regression/evidence coverage. No accepted spec,
  roadmap, improvement, generated workflow, release or host setting changes.
- **Claims/dependencies:** Automated Evidence 1–2 and original Windows output
  are reused unchanged. Automated Evidence 3 now uses the corrected targeted
  pass criterion and complete failure accounting. The old full-Windows-pass
  criterion is superseded, not passed. `skip_specs: true` remains the reviewed
  classification. Human Acceptance 1 remains pending.
- **Coverage:** `new`, because this target has no delivery-review baseline.
  Although this session only finishes a record, all implementation must receive
  first delivery review. Automatic new Change Review requires isolated Stage 1.
- **Factors:** scope/effects are known; implementation complexity is a small
  Git-object reader sharing drift logic; risks are reader parity, raw-byte
  limits and preserved refusal ordering. Reversion is local and straightforward.
  Direct proof includes the before/after regression and Linux/Windows logs.
  The rejected simpler checkout-setting alternative still permits attributes
  and filters. Uncertainty is bounded by the failed Windows suite, the unrelated
  Linux integration prerequisite and W2; no general Windows-clean claim is made.
- **Limits:** nine Windows leaf failures are host-dependent fixture/launch
  failures, one leaf and its parent are W2. W2's improvement routing needs
  separate approval before completion. No new Windows baseline run is claimed.
- **Stage 1 gate:** the controlling plan has no isolated-reviewer choice and
  current owner authority selects only the Execute producer. Request local or
  external review; local requires an owner-selected supported model/reasoning
  pair. No reviewer has been dispatched, no Stage 1 finding is admitted and
  no acceptance request is opened.
- **Checkpoint action:** the delivery identity is now relied on as the Review
  baseline and is preserved. Review owns only this Preflight record and its
  evidence reconciliation. Record the pending owner-choice gate in one linked
  terminal record successor with the predecessor's `execute:` prefix/message;
  do not amend delivery or publish.

### Stage 1 attempt and fallback

Owner choice: local Opus 5.5 / low. The single helper attempt at `608526fc`
returned `review-result-malformed`; cleanup and post-check completed. No
reviewer result is admitted. Actual runtime model/reasoning was unavailable.
See `evidence.md` for command, session, profile and limits. No retry, reviewer
follow-up, acceptance or publication occurred. External Stage 1 is required;
review remains incomplete pending a valid external result.

## Change Review Round 1 — Stage 2 after owner packet-use waiver

**Admission:** the owner explicitly directed use of the already-returned packet.
The helper malformed-result gate/external fallback prerequisite is **waived**,
not passed. The retrieved full result and original limitations are preserved in
`evidence.md`. No reviewer retry/follow-up or new dispatch occurred. The source
is isolated Opus 5.5 / low session `8c33abe2-2da3-4637-b038-a96f065c355c`,
reviewing `608526fc` against `b34ddb63`. The local configured-read-only and
post-check limits remain; the waiver does not establish a sandbox or acceptance.

### Review Finding 1 — AGENTS reader shape differences

- **Claim/source:** returned Stage 1, `committedTreeReader.readAgents` at
  `608526fc`; no blob/mode/size guard, unusual symlink/tree/submodule behavior.
- **Assessment:** the shape difference is real and already settled in Plan
  Review Round 1 N1 as an unsupported shape, not an unreviewed requirement.
  The claim that non-blob errors escape as thrown `git-failed` is incorrect:
  `recognizeCurrentState` catches `readAgents` errors and returns drift.
  A symlink's target text differs from old filesystem following; this remains
  the recorded unsupported-shape limitation. Existing AGENTS filesystem reads
  had no managed-file size guard; adding one would not preserve old behavior.
- **Disposition / response:** `defer` / `no change` for optional additional
  assurance; reject the uncaught-error assertion. Retain N1, without adding a
  new guard or widening this committed-base upgrade fix. No plan, requirement,
  interface, dependency, security, rollback, operation or acceptance change.
  No separate improvement or correction scope is created.
- **Resolution:** direct source inspection; fail-closed drift handling and
  the approved N1 limitation are preserved. No blocking defect remains.

### Review Finding 2 — Windows evidence checkpoint

- **Claim/source:** Stage 1 could not compare `6ad0922d` with `608526fc`, so
  requested proof that implementation/tests were unchanged.
- **Disposition / response:** `accept` / `no change`; the evidence gap is
  resolved by `git diff --exit-code 6ad0922d 608526fc -- .openspec-kit tests`
  returning 0 with no diff. Later review records also leave these paths
  unchanged. No rerun or implementation correction is needed.
- **Effects:** preserved Windows proof, scope, host permissions, accepted
  behavior and risk limitations; no baseline Windows run is invented.

### Review Finding 3 — current evidence buried below history

- **Claim/source:** Stage 1 documentation review found superseded blocked
  assessments before the current task-2.3 result.
- **Disposition / response:** `accept` / `local correction`, confined to
  Review-owned `evidence.md`: add the current result and next decision first,
  explicitly identify earlier entries as chronological history, and preserve
  captured observations and the returned packet verbatim.
- **Resolution:** the current summary now leads with targeted upgrade success,
  failed-suite limits, waiver, W2 and pending Human Acceptance 1. This is a
  record-readability correction, not changed protected planning, implementation,
  documentation architecture, proof strategy or acceptance meaning. Review owns
  this record; no Execute/Update mutation is required.

### Stability and acceptance readiness

The presiding assessment finds no blocking delivery defect. The implementation
remains the smallest complete reviewed fix: committed-object reader injection
removes checkout conversion without changing shared drift comparison,
transformation, host settings or release machinery. `skip_specs: true` still
fits accepted exact-base behavior. No roadmap dependency was changed.
All five tracked tasks are complete. Automated Evidence 1–3 are supported within
the corrected plan's conditions; nine host-dependent Windows failures, the W2
leaf/parent and the Linux integration prerequisite remain disclosed, not passed.
The bounded Linux two-case recheck passes. No repeated broader proof is needed
for these record-only changes.

Stage 2 is stable and **Human Acceptance 1 is pending**: the owner must confirm
that the reported Windows upgrade-recognition blocker is removed with W2
disclosed, and that `v2.3.0` may be rebuilt in its separate release run.
The safe alternative is to withhold acceptance and identify the unmet upgrade
condition; no release, installation, completion or publication follows from
this review. W2 improvement routing still needs separate approval before
Change Complete. The owner packet-use waiver is not Human Acceptance.

## Post-review Human Acceptance and completion admission

The owner said “Ok approve and complete” after the stable review and explicit
Human Acceptance 1 request. Human Acceptance 1 is approved with W2 disclosed.
The owner's request authorizes completion admission, not unrelated improvement
mutation. The existing prerequisite for separate improvement-capture approval
to route W2 remains unresolved. Completion stops before archive, specification,
link, integration or publication effects. Ask for exact routing authority or
an exact waiver of that prerequisite; no repeat acceptance is needed.
