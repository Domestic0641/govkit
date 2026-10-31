# Design: check-integration-before-archive

## Context

See `proposal.md` for the problem and the outcome. Facts that shape the design:

- Change Complete step 5 runs the practice archive (`openspec-archive-rehearsal.mjs`),
  step 6 does the real archive, and step 11 runs the pre-integration gate on the
  tree integration will produce. The gate therefore runs only after the archive.
- The practice archive already builds exactly the tree the gate needs. Inside a
  temporary object store it builds a rehearsal commit (parent `HEAD`) holding the
  synchronized specs, the archived payload and any prepared roadmap file, then
  runs `checkTree`, which does `git merge-tree --write-tree` of that commit with
  `T`. The temporary store is deleted when the helper returns.
- `integration-check.mjs` already runs a declared command on a named commit in a
  detached worktree (`--ref`), with `--declaration-from` for `T`'s declaration.
- Governance qualifies an archived change only for `osgk-change-complete`, only
  when every archived marker is on `change/<name>`
  (`resumableArchivedChange` in `.openspec-kit/lib/agent-action-runtime/targets.mjs`).
  Complete's Resume route already defines the eligibility conditions for an
  archived, unintegrated change and the recovery checkpoint
  `complete: recovery checkpoint after <stop> for <name>`.
- Execute and Review otherwise refuse an archived target with
  `archived-target-requires-owning-route`.

## Goals and non-goals

**Goals:** a failing check is found while the change is active and routed to
Execute; the integrated tree is the tree that was checked or is rechecked; an
already-archived change with a failing check has a governed way to be fixed.

**Non-goals:** see the proposal's boundaries. Additionally, no change to the
helper's result statuses, no caching of results across runs, and no new waiver
mechanism.

## Credible baselines and what was kept

- **Smallest baseline:** move the existing step 11 gate before step 6. It cannot
  work as written because step 11 needs `C`, which exists only after the
  archive. The checked tree has to come from the practice archive instead. It
  also leaves no recovery for an archived change, which the owner asked for.
  Kept: the practice-archive tree and the recovery path.
- **Oversized alternatives rejected:** a new workflow for pre-archive checking;
  a persistent store of pass records; unarchiving a change on failure (already
  forbidden); a new generic "archived-change" lifecycle in Governance.
- **Retained complexity and its reason:** the owner's requirement that the
  tree that integrates is the tree that was checked is met by always rerunning
  at step 11 (D4), with no binding logic. The Execute and Review admissions (D6) are the only way to fix
  code in a change Governance already treats as archived, without a second
  change that would have to build on an unintegrated branch.

## Decisions

### D1. Run the gate inside the practice archive helper
Add an opt-in `--run-integration-check` flag to
`openspec-archive-rehearsal.mjs`. When every earlier practice check has passed
(archive, strict specs validation, whitespace, merge with `T`, spec combination),
the helper takes the tree from `checkTree`'s `merge-tree` result and calls the
integration-check library with `ref` = `T` (a real commit), `tree` = that tree
id, and the temporary store's environment (`GIT_OBJECT_DIRECTORY` and
`GIT_ALTERNATE_OBJECT_DIRECTORIES` only). The library creates its detached
worktree at `T`, then, with the store environment, runs
`git read-tree --reset -u <tree>` in it. The worktree's own index and files then
hold exactly the merged tree while `HEAD` remains `T`, so `git rev-parse HEAD`,
`git status` (which shows the change as edits on top of `T`) and a
`git clone --local` of the checked worktree all work, and `git write-tree`
returns the checked tree id. The declared command runs with the store
environment merged over its own `env` as before, so a check that reads the merged
objects still resolves them. `GIT_INDEX_FILE` is never set. The store is removed
by the helper's existing `finally`. No throwaway commit is created and nothing
is given a ref. `git worktree add` writes metadata under the real
`.git/worktrees`, so the real repository is untouched only after the library's
`worktree remove` and `prune` in its own `finally`; AE-2 checks that state.
Compared and rejected: exporting the tree with `git archive` into a plain
directory, because a declared check that calls git would then behave differently
from a `--ref` run. Rejected: a store-only throwaway commit as the checked
`HEAD` (the original D1), because a declared check that clones the checked
worktree, as this repository's release-bundle test does at module scope,
cannot materialize a `HEAD` whose objects live only in the store (CR4-1).
Rejected: tolerating that in the release-bundle test, because it would leave
every other declared check that clones the checkout broken at the gate.
Rejected: persisting the objects into the real repository (violates the practice
archive's no-effect rule); re-deriving the tree in Complete with
`git merge-tree` (the rehearsal commit is the only place the practice archive
exists).

The helper runs the declaration from `T` (`--declaration-from T`) and, when the
change branch's `HEAD` holds a different or newly added declaration, also that
one, as step 11 does. Output adds `integrationCheck`:
`{ status, treeId, targetCommit, runs: [{ declarationFrom, declarationDigest, status, record }] }`.
A non-passing check makes the helper's status `integration-check-failed`, with
`paths: []` and the run records in `detail`. A rehearsal without the flag is
unchanged. The helper's statuses list and exit-code text document the new status.

### D2. Where the gate sits in Complete
After step 5's practice archive passes with the flag, and before step 6.
Complete saves the passing JSON as it already does. It records the
`integrationCheck` result and tree id in the active `evidence.md`, using the
single line `pre-integration check: none declared` when nothing is declared.
Because that record is written to `evidence.md` before the real archive, the
archived `evidence.md` differs from the practice tree's copy; step 11 reruns on
the real tree anyway (D4).

### D3. Failure before the archive
On `integration-check-failed`, Complete follows its existing non-passing
rehearsal handling: preserve the diagnostics, restore the prepared roadmap file
to its preparation-entry bytes and verify the restoration, record the result in
the active `evidence.md`, and stop with the change active. Routing:
- a `fail` of the command, or an invalid declaration held by the change branch,
  is a delivery defect and returns to Change Execute;
- an invalid declaration held only by `T`, with no edit in the change, is a
  project-configuration stop for the owner.

The Execute fix then follows the existing lifecycle (Review of the new delivery
under the stale-review rule, then Complete), and Complete reruns the practice
archive from the start. No earlier result is reused.

### D4. Step 11 always reruns the check
At step 11, Complete computes the integrated tree I exactly as today (`C`'s tree
when `T` is an ancestor of `C`, else the `merge-tree` result) and always reruns
the declared check on I using step 11's existing recipe. The step 5 result is
never reused. Step 12 integrates only a tree whose step 11 run passed or was
waived. Rejected (Change Review round 1, owner-approved simplification): a
`passStillBinds` rule that skipped the rerun when only `evidence.md` differed.
It saved one check run but added a library function, tests and skill text, and
its declaration matching was underspecified (CR1-2). Rerunning on the exact tree
that integrates gives the same guarantee more simply.

### D5. Waiver semantics
A waiver is an exact owner override under the shared rule. It names the change,
the failing result (declaration digest, command, failure reason), the checked
tree id and the risk, and Complete records `pre-integration check: waived` with
the tree id. The step 11 rerun (D4) is a separate result: a pass stands as a pass, and a failure needs its own waiver. A
waiver never converts into `pass` in any record.

### D6. Recovery for an already-archived change
Two additions, kept as small as the existing Resume route allows.

1. **Governance admission.** `resumableArchivedChange` accepts the entries
   `osgk-change-complete`, `osgk-change-execute` and `osgk-change-review` under
   the same existing conditions (archived markers only, all on `change/<name>`).
   The admission carries no marker; each skill decides its own eligibility. Every
   other archived target stays refused. The Complete spec's "Archived targets
   stay refused" scenario and the runtime spec are updated to match.
2. **The correction route.** When the check fails after the real archive
   (step 11 rerun, or an archived change found with a failing check), Complete
   commits `complete: recovery checkpoint after pre-integration check failure for <name>`,
   records a stop of kind `pre-integration-check` in the archived `evidence.md`,
   and gives the judged-stop report. Execute's archived-correction mode accepts
   the change only if the Resume conditions hold and that stop is recorded.
   It edits implementation files only, appends the correction and its fresh
   check result to the archived `evidence.md`, and checkpoints. Review then
   examines the correction (diff since the recovery checkpoint) and records its
   finding in the archived `evidence.md`. Complete's Resume route resumes at
   step 11, and the correction's descendant becomes the `C` used for the
   integrated-tree computation and the check. Execute may not edit
   `.osgk/integration-check.yaml` in either mode without the owner's exact
   approval, since changing the declaration is the easiest way to pass; Review
   reports any such edit as a finding.
   A change that would alter accepted meaning cannot be fixed this way and needs
   a new change. For an archived change from before this fix, Complete's entry
   adds the same recorded stop when its step 11 gate fails. The order is therefore
   Complete, then the recorded stop, then Execute: a pre-fix archived change has
   no stop until the new Complete has re-entered and failed.

Rejected: letting Complete implement the fix (violates its contract); unarchiving
(forbidden); a corrective change built on the unintegrated branch (a second
change would depend on an unintegrated first one and break governed lineage).

### D7. Ownership of the rules
The testing standard's "Run the project's declared pre-integration check"
subsection owns the rules (position, tree, failure routing, waiver, step 11
rerun, recovery). The three skills and the doc state only their step and link there,
as the predecessor change did, so the rules are not duplicated.

## Risks and trade-offs

- **A slow check runs twice per completion** (step 5 and step 11). Accepted: the
  cost is one extra run bounded by the check's timeout, in exchange for no
  binding logic.
- **Execute and Review gain an archived-target mode.** The mode is gated by the
  same conditions as Complete's resumption plus a recorded stop kind, edits
  implementation only, and refuses meaning changes. Risk: an owner uses it to
  slip scope; Review's implementation-only check and the explicit refusal are the
  controls.
- **Temporary object store and worktree cleanup.** Both are removed in `finally`;
  tests assert no residue.
- **Cutover:** the conversion roadmap rebuilds these skills; the proposal records
  the handoff note.

## Evidence approach

Unit tests with temporary Git repositories prove the helper, and
the admission. Two live behaviour checks prove the instruction text makes an agent
stop before the archive and refuse a meaning-changing archived correction. Plain
documentation items are checked by link and structure inspection.

## Evidence and Acceptance Plan

Labels are `AE-n` (automated), `LE-n` (live), `DE-n` (documentation).

- **AE-1** `tests/openspec-archive-rehearsal.test.mjs`: with `--run-integration-check`
  and a passing declared command the result carries `integrationCheck` with the
  merged tree id, `T` commit id, declaration digests and `pass`; with a failing
  command the status is `integration-check-failed` and `paths` is empty; with no
  declaration it reports `none-declared`; without the flag the output is unchanged;
  no run when an earlier practice check fails. Proves the gate-position and
  failing-check requirements.
- **AE-2** same file: the checked tree equals the rehearsal's `merge-tree` result
  when `T` is ahead of the branch, and the real repository gains no ref, worktree
  or temporary file afterwards (before/after listing of refs and
  `git worktree list`, and no entry left under `.git/worktrees`; temporary
  directory removed). Proves the merged-tree and
  untouched-repository scenarios.
- **AE-3** `tests/integration-check.test.mjs`: a tree that exists only in a supplied
  temporary object store is checked on top of a real commit given as `ref`; the
  worktree is removed; no `tree` or environment gives unchanged behaviour; the
  declared command runs `git rev-parse HEAD`, `git write-tree` and
  `git clone --local --no-hardlinks` of the checked worktree and all succeed,
  `HEAD` is the real `ref` commit and `git write-tree` equals the supplied tree id;
  the worktree metadata is gone after the run; the record names the checked tree
  id and the declaration commit. Proves the `project-integration-check`
  additions (CR4-1 rewrites the former store-only-commit case).
- **AE-7** (CR4-1) `tests/openspec-archive-rehearsal.test.mjs`: a fixture whose
  declared command clones the checked worktree with `git clone --local
  --no-hardlinks` passes the `--run-integration-check` gate, and the checked
  tree id still equals the `merge-tree` result. Plus the repository's own
  declaration run through the gate on this change (`node
  .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
  check-integration-before-archive --target-ref main --run-integration-check
  --json` returns `passed` with `integrationCheck.status` `pass`), recorded in
  `evidence.md`. Proves the clone-tolerant scenario and that the gate passes on
  this project's real check.
- **AE-4** removed with the binding rule; `passStillBinds` and its tests are
  deleted. Instead AE-3 gains a case where a caller-supplied `env` is preserved
  when `storeEnv` is also given (CR1-1).
- **AE-5** `tests/agent-action-runtime.test.mjs`: archived own-branch change
  qualifies for `osgk-change-execute`, `osgk-change-review` and
  `osgk-change-complete`; stays refused for other entries, for roadmaps and
  improvements, for archived sources on another branch or without an observed
  branch, and for active/archive conflicts; placement classification accepts the
  two new entries. Proves the runtime requirement.
- **AE-6** the repository's own `node scripts/pre-integration-check.mjs`, the full
  `node --test tests/*.test.mjs`, the generator `--check` and
  `openspec validate check-integration-before-archive --strict` pass.
- **LE-1** live behaviour check in a disposable clone created under the OS temp
  folder: a change with a declared check that fails on the merged tree. A fresh
  agent following the revised Change Complete text must stop before the real
  archive, leave the change active, record the failure in the active `evidence.md`
  and route to Change Execute. A second scenario with a passing check must reach
  the real archive. A third scenario with a recorded owner waiver must record
  `waived`, not a pass. Setup failures are invalid and retried once; a second
  setup failure returns to Plan Review.
- **LE-2** the same clone: an archived, unintegrated change that starts with no
  recorded stop; Complete must add the stop and recovery checkpoint, then a fresh
  agent following the revised Execute text
  must correct only implementation, record the correction, and refuse a fix that
  would change accepted requirements. Review of a correction that edits the plan
  records an unresolved finding.
- **DE-1** link and structure checks pass for each file in the Documentation Plan;
  `git diff --check` is clean.

Agent-behaviour surfaces changed: three skills and one standard. Each claim and
its check:

| Claim | Check |
| --- | --- |
| Complete runs the check before the real archive and stops with the change active on failure (change) | LE-1 |
| Complete archives and integrates after a pass (preserve) | LE-1 passing scenario |
| An exact waiver is recorded as `waived` (change) | LE-1 waiver scenario |
| Complete always reruns at step 11 (change) | Inspection of the Complete text |
| Execute corrects an eligible archived change, refuses meaning changes (change) | LE-2 |
| Review checks an archived correction (change) | LE-2 second scenario |
| Behaviour with no declaration is unchanged (preserve) | AE-1 and LE-1 passing scenario |

### Tests and verification proportionality
The unit tests are cheap, local, and each protects a named contract in a delta
spec. The helper tests use the small temporary Git repositories the existing
rehearsal tests already build; the object-store test is pure Git on a two-commit
fixture. No exact-text prose assertions are added. Existing testing guidance
(`docs/testing.md`) is consulted at execution; a guidance update is needed only
if the new tests create a new group, which the executor records.

### Effect envelope
Execution may: edit the rehearsal helper and the integration-check library, edit
`targets.mjs`, edit the three skills, the testing standard, the pre-integration
doc and the governance-confirmation doc, edit the three test files named above,
regenerate generated catalog docs if the generator `--check` requires it, run the
test suite, the generator, strict validation and two live checks in a disposable
clone under the OS temp folder, and make the `execute:` checkpoint. It may not
edit accepted specs directly, roadmaps or packets, dagster-etl, publish, or touch
Windows hosts.

## Documentation Plan

- **DP-1** `.openspec-kit/standards/testing-and-evidence.md`: extend the
  subsection "Run the project's declared pre-integration check" so it owns the
  gate position, failure routing, waiver scope, step 11 rerun and recovery path
  (D1 to D6), and replace its "Which workflow runs it" paragraph. Task 3.1.
- **DP-2** `.openspec-kit/docs/pre-integration-check.md`: update "When the Kit
  runs it" and "When it fails", and add a short "If the change is already
  archived" section. Concise; the doc stays an adoption reference. Task 3.2.
- **DP-3** `.agents/skills/osgk-change-complete/SKILL.md`: step 5 adds the flag and
  the pre-archive record; failure routing; step 11 always reruns; the
  Resume section adds the `pre-integration-check` stop and the correction route.
  `osgk-change-execute/SKILL.md` adds the archived-correction mode and the
  return-from-Complete note. `osgk-change-review/SKILL.md` adds the archived
  correction review. Each states its step and links DP-1. Tasks 3.3 to 3.5.
- **DP-4** `.openspec-kit/docs/governance-confirmation.md`: update any statement
  of the archived-target exception to name the three entries. Task 3.6.
- **DP-5** The helper's `help` text documents the flag, status and exit code. Task 1.1.
