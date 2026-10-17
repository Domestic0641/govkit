# Change Review

## Preflight — automatic Execute handoff

### Authority and admission

Automatic entry follows completed Execute delivery, not a new human review
invocation. Owner authority remains `harden-release-command` /
`osgk-change-execute` from the approved Sol execution handoff. The owner later
approved bounded laptop diagnostics and an extended native test run; these
were execution permissions, not Human Acceptance or publication authority.

Delivery checkpoint: `b311272f278538f3948717df85cd55be1c60d1b9`.
Delivery tree: `358a1ea3ab1d0c2ecfc2f53288bae2f9963f4726`.
Reviewed-plan checkpoint: `c00cd7fc2bc78ca8bf0c4dab40b92bda1635792b`.
No prior substantive Change Review exists for this delivery. The complete
Plan Review in `plan-review.md` is stable but is not a delivery review.

Fresh exact-runtime preflight passed with OpenSpec 1.14.1, healthy Doctor,
repo-local Status/Apply context and complete planning. Apply reports 7/7 tasks
complete. Generic Git and actual-session placement are qualified in the unique
registered workspace at `change/harden-release-command`; clean at the delivery
checkpoint. No unrelated dirt or active Git operation was observed.

### Exact scope and baseline composition

Use the reviewed-plan checkpoint above as the target-specific review baseline.
Execute's frozen scope packet is evidence E8. Review every delivery-owned
surface and its dependencies:
- `scripts/release.mjs`: verification-only retry, unresolved result/code 2,
  canonical source fetch and detached worktree, selected-commit builder CLI,
  safe tag refusal, source binding and failure cleanup.
- `tests/osgk-release-bundle.test.mjs`: new deterministic verification cases,
  real local bare-remote/worktree preservation and binding/conflict cases,
  predecessor spawn-interface adaptation and existing publication sequence.
- `docs/release-readiness.md`: candidate-source and publication/verification
  passages only, including safe operator recovery.
- Change-local `design.md`: removal of a stray forced-tag marker already
  settled by Plan Review F2; `tasks.md`, `evidence.md` and captured logs:
  delivery ledger and actual proof/recovery/limits.

The exact diff from the reviewed-plan baseline also contains upstream
`update-default-model-roles` changes brought by merge
`67fbc6b2cd2085f813db72e2086cd630eefe7a6e`, whose parents are stopped-run
`ef53dea6` and upstream `4bf8cfcc9f68b08335f5f38e643e4922079eeb60`.
Those upstream model-role/standard/spec/test changes are not authored release
delivery. Preserve that composition and distinguish it from this target;
`git diff 4bf8cfcc..b311272f` independently exposes the whole change including
its prior planning. Do not omit any release-owned surface because the delivery
spans checkpoints. Do not reopen unrelated upstream protected meaning.

### Coverage and Stage 1 selection

Coverage: **new** — this is the first review of completed delivery. Automatic
new Change Review requires **isolated read-only Stage 1**. The following
factor evidence supports a focused whole-delivery challenge:
- Scope: two release-coordinator behaviors with explicit interfaces, caller
  preservation and documentation/proof consequences; all paths are known.
- Risk: production publication is irreversible, even though this delivery uses
  only local fixtures and fake GitHub calls. Preserve no-republication and
  approved-source binding, exact predecessor and immutable-publication gates.
- Complexity: bounded async retry plus Git worktree/process boundaries; no new
  framework or persisted coordination. The coordinator must use selected
  commit code rather than the caller's in-process builder.
- Uncertainty: one observed GitHub delay message, future wording/timing and
  live publication remain unproved. Windows proof is complete for one host.
- Reversibility: local implementation can be reverted before integration;
  no real release or remote source publication was performed.
- Invalidated/preserved claims: prior immediate-verification and caller-source
  behavior are intentionally replaced. Prior publication sequence, explicit
  tags, Pi/predecessor binding and immutable asset boundaries remain required.
- Alternatives: compare implementation with the stable plan's smallest complete
  worktree/helper solution; do not reopen the reviewed clone-vs-worktree choice
  absent a concrete contradiction.
- Direct provability: E1/E2 deterministic and real Git cases; E4/E8 Linux
  focused/default tier results; E7 complete native Windows 18/18 result.
  All checks have explicit limits and failed setup attempts remain preserved.

No delivery-stability or acceptance decision is made in Preflight. Review must
independently assess plan/spec/test/document fidelity, applicable delta scenario
preservation, smallest sufficient implementation and evidence claims.

### Proof and operational limitations

Final Linux results: 18 focused, 89 default-tier, all passed without skips;
strict validation and whitespace checks passed. Native Windows: E7 all 18
passed without skips at bundled `67fbc6b2`; production/test/guide bytes are
unchanged through delivery `b311272f`. Native command duration 127 seconds
shows why the earlier 120-second wrapper expired. Pending requests were
collected rather than replayed. The clone was removed and session cleanup
succeeded after the final run.

The original failed upload remains reported as unfinished residue; it is not
the tested clone. No whole-host cleanup or live GitHub result is claimed.
The separately owner-approved DIRECT plugin manifest repair is in
`paseo-remote-exec`, not this delivery. Laptop is running; RDP repair is
owner-requested but deferred and blocked on its configured source directory.
Do not bundle that work into release review or silently perform new host work.

### Planner-session continuation

Move to a fresh planner session because Preflight selected isolated Stage 1,
as required by Change Review's Execute-to-planner routing rule. The receiver
continues this recorded **automatic** review, not human entry; it dispatches
the contained Stage 1 and presides over Stage 2. Stage 1 has not been launched.

Current configured lifecycle planner profile is Opus 5.5 / low with
`ask-on-escalation`; default selection needs no further launch yes. The owner’s
Sol pair covered the prior Execute handoff only. The receiver resolves the
separate current isolated-review profile and any controlling review choice;
this Preflight does not grant arbitrary model substitution or escalation.

Checkpoint decision: delivery `b311272f` is relied upon and must remain.
Create one linked `execute:` record successor for this `findings.md` only,
message `execute: record automatic Change Review Preflight`. Mutation owner
was Execute; current review owner may checkpoint its exact record under the
retained lifecycle prefix. No amendment, implementation correction, acceptance,
archive or push is included. The receiver requalifies placement at that
successor and uses the frozen delivery checkpoint/baseline above.

Writing reconciliation: rewrote this handoff for the receiving planner around
entry authority, exact delivery, upstream composition, selection and stops;
kept required immutable identifiers and explicit proof/cleanup limitations.

## Stage 1 — isolated (planner continuation)

- **Selection source:** `model-role`, role `planner`, tier `default`,
  setting `ask-on-escalation`; the controlling plan has no `Review
  configuration` choice and no current Direction choice applies.
- **Selected / requested / observed:** `pi-reviewer`
  `claude-bridge/claude-opus-5-5`, thinking `low` (all three match; observed
  is helper-reported).
- **Session:** `paseo-session: contained (pi-reviewer)`, session
  `eef578ff-bbfb-4016-9566-2066eebb9d4a`, attempt marker `e1ed6fc9`, one
  attempt, cleanup and repository post-check completed. Limit: the post-check
  cannot detect pushes or writes outside the reviewed worktree.
- **Packet:** checkpoint `8c5cb918`, baseline `c00cd7fc`, no owner feedback.
- **Validation:** markers and Limitations present, 5972 bytes, no problems.
- **Result:** one material finding (CR-1); four non-material observations
  (upstream merge content out of scope, faithful design `+` removal, Windows
  upload residue disclosed, one long guide line).

## Stage 2 — assessment and disposition

### CR-1: worktree cleanup misses symlinked temp paths — accepted, blocking

- **Source:** Stage 1 Review Finding 1.
- **Defect:** `scripts/release.mjs:99-102` removes the candidate worktree only
  when `git worktree list --porcelain` prints exactly `join(tmpdir(), …)`.
  Git records the resolved real path. If any part of the temp path is a
  symlink (macOS `/var` → `/private/var`, or a symlinked `TMPDIR` on any
  host), `remove` is skipped and `prune` runs while the directory still
  exists. `rmSync` then deletes the directory and leaves a `prunable`
  registration in the caller's repository, and no
  `release-source-cleanup-failed` is raised.
- **Independent reproduction (Linux, Git, scratch repo):** with `TMPDIR`
  reached through a symlink, porcelain listed `…/real/wt` while the expected
  string was `…/link/wt`. After prune-then-delete, `git worktree list` showed
  the entry as `prunable`. Confirmed, not hypothetical.
- **Impact:** contradicts the release-readiness delta requirement that
  candidate construction leaves the caller's checkout unchanged, both on
  success and in the "Candidate construction fails" scenario. Production
  publication is not affected: the bytes built are correct, and the residue
  is local registration state only.
- **Class:** implementation defect. The plan and spec are correct; no plan,
  roadmap, or protected-meaning change is required.
- **Route:** Change Execute correction (implementation only). This planner
  session holds no Execute authority, so the owner must invoke it.

**Correction packet for Execute:**

- **Exact remediation:** make cleanup independent of path spelling. Either
  compare the registered path against `realpathSync(worktree)` (resolved
  while the directory exists, with slash normalization kept for Windows), or
  attempt `worktree remove --force` unconditionally and tolerate only Git's
  "not a working tree" error. In both cases, run `worktree prune` after
  `rmSync`, not before, so a leftover registration is pruned once its
  directory is gone. Failure of these steps must still raise
  `release-source-cleanup-failed`.
- **Affected surfaces:** `scripts/release.mjs` `buildCanonicalCandidate`
  cleanup block; `tests/osgk-release-bundle.test.mjs` real-Git source
  selection cases.
- **Preserved surfaces:** detached-worktree selection, selected-commit
  builder CLI, `--no-tags` and non-forced `v*` fetch, source binding and
  refusal codes, verification-only retry, publication sequence,
  `scripts/osgk-release-bundle.mjs` (untouched), guide text.
- **Test impact:** add one bounded real-Git case that sets `TMPDIR` (or
  injects the temp root) through a symlink, then asserts that
  `git worktree list --porcelain` in the caller is unchanged after both
  success and forced failure. Skip it only where symlink creation is
  unavailable (record that skip on Windows if it occurs).
- **Documentation impact:** none expected; the guide already promises an
  unchanged caller checkout.
- **Evidence to repeat:** focused release suite and `./osgk-test` default
  tier on Linux. Native Windows E7 remains reusable only if the change is
  confined to the cleanup block and the new test is skipped or passes on
  Windows; otherwise rerun the focused suite natively under a separately
  approved Windows action.
- **Completion condition:** the symlinked-temp case shows no residual or
  prunable registration; all prior release cases still pass; the evidence
  ledger records the new results.

### CR-2: delivery-range whitespace check overstated — accepted, nonblocking

- **Source:** Stage 2 independent check.
- **Observation:** `git diff --check c00cd7fc..8c5cb918` exits 1 on verbatim
  Windows captures (`windows-checkout-failure.log:7,263`,
  `windows-complete-tests.log:7`, `windows-partial-tests.log:7`). The logs
  are byte-faithful captures and should not be edited. Evidence states that
  the whitespace checks passed without naming their scope.
- **Disposition:** during the CR-1 Execute correction, scope the
  whitespace-check claim in `evidence.md` to authored files, and record that
  the captured logs are intentionally excluded. A path-scoped
  `.gitattributes` `-whitespace` rule for the change's `evidence/*.log` is
  acceptable only if Execute judges it the smaller fix. No delivery behavior
  is affected.

### Non-material observations

Upstream `update-default-model-roles` content is out of scope. The design
`+` removal faithfully applies Plan Review F2. The Windows upload residue is
already disclosed. The long guide line is cosmetic. None needs action.

### Stability and acceptance

Stage 2 is not stable: CR-1 blocks acceptance readiness. No Human Acceptance
is opened. After the Execute correction returns a scope packet, the
originating Change Review classifies it as a **bounded** return (cleanup
block, its test, evidence ledger) and reviews it in context.

## Bounded return — CR-1 / CR-2 correction at `98d79cc0`

- **Preflight:** automatic return from the owner-approved Execute correction.
  Coverage is **bounded** (the cleanup block, one test extension and the
  evidence ledger), so Stage 1 stays context-integrated.
- **CR-1:** resolved on Linux. The delete-then-prune sequence no longer
  depends on path spelling. The new symlinked-temp case failed before the fix
  and passes after it, and every other release case still passes (18/18 and
  89/89). Preserved surfaces are unchanged.
- **CR-2:** resolved. The scope of the whitespace claim is stated in
  `evidence.md`.
- **Open proof gap (Windows):** native evidence E7 predates the cleanup
  change. Windows behavior of deleting a registered worktree directory and
  then pruning is not proven. Release runs on Windows, and the plan required
  native proof, so acceptance should wait for one focused native rerun of
  `tests/osgk-release-bundle.test.mjs` at `98d79cc0` on the work laptop. That
  rerun needs owner approval. The owner may instead waive it, and the waiver
  will be recorded as waived, not passed.
- **Stage 2:** stable apart from the Windows decision. No other findings.

### Windows proof decision — resolved

The owner approved the focused native rerun. At `98d79cc0` on work-laptop it
passed 18/18 after one setup-only correction (the bundle lacked tags); see
`evidence.md`. With CR-1 and CR-2 resolved and Windows proof restored, Stage 2
is **stable**. The plan names no Human Acceptance observations. Acceptance of
the delivered change is the owner's explicit decision before Change Complete.

## Human Acceptance

The owner explicitly accepted the delivered change ("I accept.") on
2026-10-17. The decision followed the stable Stage 2 result at `09f1b1d4`,
with Linux 18/18 and 89/89 and native Windows 18/18 at `98d79cc0`. The
plan named no separate Human Acceptance observations. Archive, integration
and push remain with Change Complete.
