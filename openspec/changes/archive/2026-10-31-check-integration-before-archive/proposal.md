# Check integration before archive

## Why

Change Complete archives a change on its branch (step 6) and only afterwards
runs the project's declared pre-integration check (step 11). When the check
fails, the change is already archived. Change Execute refuses archived targets
(`archived-target-requires-owning-route`) and Change Complete does no
implementation, so a failing check leaves no governed route to fix the code.
The owner observed this on 2026-10-31 in an installed project, on a change named
`add-branch-proof-candidates`, and calls it a Kit defect.

A failing check is a delivery defect. It should be found while the change is
still active, where Change Execute can correct it, and not after the archive.

## What Changes

- **Gate before the archive.** Change Complete runs the declared check on the
  exact tree the integration would produce: the default tip `T` merged with the
  change branch plus the practice archive. This happens after the practice
  archive passes (step 5) and before the real archive (step 6). The practice
  archive helper (`openspec-archive-rehearsal.mjs`) gains an opt-in
  `--run-integration-check` mode. In that mode, after every other practice
  check has passed, it checks out `T` in a detached worktree, replaces that
  worktree's index and files with the merged tree read from its temporary
  object store, runs the existing check helper there and reports the result.
  `HEAD` stays the real commit `T`. Nothing is added to the real repository.
- **Failure leaves the change active.** A `fail` or `invalid-declaration`
  result makes no archive, link, roadmap or integration effect. Complete
  restores any prepared roadmap file, records the full result in the active
  `evidence.md` and returns the change to Change Execute when the defect is in
  the change (the command fails, or the change's own declaration is invalid).
  An invalid declaration at `T` is not a delivery defect and goes to the owner
  as a project-configuration stop.
- **Waiver.** Only an exact owner override under the shared rule can continue
  past a failing check. It names this change, the failing result, the checked
  tree and the risk. Complete records `pre-integration check: waived`, never a
  pass. The waiver covers that result only; a different failure on a different
  tree needs a new waiver.
- **What the pass is bound to.** A pass is bound to the checked tree id, the
  `T` commit id and the SHA-256 digests of the declarations it ran. At step 11,
  after the real archive and completion checkpoint `C`, Complete recomputes the
  tree integration will produce. The earlier pass stands only when `T` and the
  declaration digests are unchanged and the two trees differ only in the
  archived change's own `evidence.md`. Otherwise Complete reruns the check on
  the new tree, which becomes the bound pass. Step 12 integrates only a tree
  that has a bound pass or a recorded waiver.
- **Recovery for an already-archived change.** A change archived on its own
  unintegrated branch whose check then fails (including one archived by an
  earlier Kit version, and a failure from the step 11 rerun) takes a narrow
  recovery path. Governance additionally admits Change Execute and Change
  Review for that archived target under the same conditions that already admit
  Change Complete's resumption. Execute may change only delivered
  implementation to make the check pass, records the correction in the archived
  `evidence.md`, and checkpoints. Review checks the correction. Complete then
  resumes at step 11 and reruns the gate. A fix that would change accepted
  meaning is refused and needs a new change.

## Origin

- **Owner direction (2026-10-31):** "Run `osgk-change-initiate` for a new
  Governance Kit change named `check-integration-before-archive`." The problem,
  observed in dagster-etl on `add-branch-proof-candidates`, is a pre-integration
  check that runs only after the archive. The desired outcome is the check on
  the would-be merged tree before the real archive, a failure that leaves the
  change active and routes to Change Execute, and an archive and integration
  that happen only after a pass. The owner also asked for failure and waiver
  semantics, the step 11 rerun, and a recovery path for an already-archived
  change. Keep it generic; stop at a complete plan.
- **Confirmation:** the owner confirmed this protected meaning and the
  standalone route with "Appprve standalone and meaning go" (2026-10-31).
- **Roadmap relationship: standalone.** The nearest roadmap is the
  action-framework conversion (`roadmaps/action-framework-conversion`), which
  rebuilds the skills this change edits. The owner chose the standalone route.
  The roadmaps get no edits or status changes. Handoff note for that
  conversion: its cutover must carry the pre-archive gate, the step 11 rerun and
  the archived-correction path into the replacement workflows.
- **Predecessor:** `2026-10-30-project-declared-pre-integration-check`
  introduced the declaration, the helper and the step 11 gate. This change
  moves the gate and does not alter the declaration shape.
- **Improvement packet scan:** the active packets
  (`add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `domain-packs`, `optimize-harness-context-compaction`) are unrelated. None is
  used or dispositioned.
- **dagster-etl is not edited.** Its stuck change is the motivating case and is
  recovered by the archived-correction path once this change is delivered.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-completion`: the pre-archive gate on the practice archive's merged
  tree, failure routing, waiver scope, step 11 rerun and the recovery path's
  Complete side.
- `change-execution`: Execute's archived-correction mode.
- `change-review`: Review of an archived correction.
- `agent-action-runtime`: Governance qualification of an archived own-branch
  change for Change Execute and Change Review in addition to Change Complete.
- `project-integration-check`: the check can run on a tree that exists only in
  a temporary object store, and reports the declaration commit it used.

## Boundaries and non-goals

- No change to the declaration file, its keys, its timeout rules or the
  `none-declared` behaviour.
- One check, rerun at step 11. No binding rule, no registry of pass records, no new persistent
  state, no new workflow, no CI integration.
- Unarchiving a change stays forbidden. The recovery path never moves an
  archived change back and never edits its plan, specs, acceptance or earlier
  review records.
- The step 11 gate stays and always reruns on the tree that integrates.
- Existing archived changes and installed projects are not migrated. Linux and
  macOS are exercised; no Windows host action is planned.
- No roadmap writes, no push or publication beyond the normal integration.

## Impact

- **Code:** `.openspec-kit/bin/openspec-archive-rehearsal.mjs` (opt-in mode and
  result field); `.openspec-kit/lib/integration-check.mjs` (object-store
  environment option);
  `.openspec-kit/lib/agent-action-runtime/targets.mjs` (archived own-branch
  admission for two more entries).
- **Skills and standards:** `.agents/skills/osgk-change-complete/SKILL.md`
  (steps 5, 6, 11 and the Resume section), `osgk-change-execute/SKILL.md`,
  `osgk-change-review/SKILL.md`, and the pre-integration subsection of
  `.openspec-kit/standards/testing-and-evidence.md`, which owns the rules.
- **Docs:** `.openspec-kit/docs/pre-integration-check.md` and
  `.openspec-kit/docs/governance-confirmation.md` (archived-target admission).
- **Tests:** `tests/integration-check.test.mjs`,
  `tests/agent-action-runtime.test.mjs` and `tests/openspec-archive-rehearsal.test.mjs`
  test file.
- **Release payload:** all edited paths are already inside the payload; no
  `distribution.txt` change.
- **Host effects:** none beyond temporary directories created and removed by
  tests and live checks. No Windows host actions.
