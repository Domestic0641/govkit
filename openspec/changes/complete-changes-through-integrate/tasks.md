Plan Review round 3 reopened the tasks marked `[ ]` below and added 2.3, 2.4
and 4.5–4.6. The `[x]` tasks were delivered and reviewed in the first round
and stay valid. Design D2 and the proposal's Evidence and Documentation Plans
are the source for every reopened task.

## 1. Spec-combination proof

- [x] 1.1 Do design D4 in `rehearse`
  (`.openspec-kit/bin/openspec-archive-rehearsal.mjs`): second quarantined
  archive with **T**'s specs, byte comparison per touched spec,
  `spec-combination-mismatch` result with paths and digests. Update `--help`.
  Change no other result. Verify: Automated Evidence 1 fixtures pass.
- [x] 1.2 Add the three Automated Evidence 1 fixtures to
  `tests/openspec-archive-rehearsal.test.mjs`, reusing its existing
  repository setup. Verify: they fail on the unchanged helper where the new
  result is expected, and pass after 1.1.

## 2. Completion through `./osgk integrate`

- [x] 2.3 Do design D2's implementation: export `checkedTopicPaths` from
  `.openspec-kit/lib/integrate.mjs`, make `verifyTopicHistory` use it with no
  change to accepted or refused inputs, and add read-only
  `./osgk integrate-paths` (`.openspec-kit/bin/integrate.mjs`,
  `.openspec-kit/bin/osgk.mjs`, `--help`) with the D2 result shape and path
  safety rule. Verify: every existing `tests/default-branch-integration.test.mjs`
  case passes unmodified.
- [x] 2.1 Rework the Automated Evidence 2 fixtures in
  `tests/default-branch-integration.test.mjs` to take paths from
  `./osgk integrate-paths`, and delete the copied shell command. Add the
  Automated Evidence 2a cases (exact-set match, one-path-removed stop,
  ambiguous-ancestry `stopped` with unchanged repository). Verify: all pass,
  and the file contains no path algorithm.
- [x] 2.2 Revise `.agents/skills/osgk-change-complete/SKILL.md` step 12 to
  D2's two calls: run `./osgk integrate-paths`, stop on non-`ok` under the
  judged-stop or setup-failure route, then pass each reported path to
  `./osgk integrate`. Remove the Bash block and every other Git path
  computation. Keep D1's route split, result handling, `recoverableWorktree`
  handling, publish-then-cleanup order, the local-only route and the
  post-archive spec-change stop. Revise `## Resume after the real archive`
  so that integration re-enters step 12's route selection. Verify: the skill
  follows D2's logic-ownership table.
- [x] 2.4 Revise the Operations standard
  (`.openspec-kit/standards/operations-and-handoffs.md`) as the
  Documentation Plan states: `### Integrate approved work directly` names
  `integrate-paths`; `### Integrate accepted change checkpoints` loses the
  general local-M rule and “do not move it to the generic integrate command”
  and points the publishing route to the shared procedure; `### Clean
  integrated local state` limits separate cleanup to the local-only route.
  Verify: Review Evidence 5 finds no contradiction.

## 3. Judged stops

- [x] 3.1 Revise step 5 and `## Mechanical resolution and judged stops` to
  route `spec-combination-mismatch` to a judged stop and list design D3's three
  choices. Verify: text matches D3.

## 4. Documentation and verification

- [x] 4.1 Finish the Documentation Plan, including the `.openspec-kit/docs/`
  check and help text, and record the results in `evidence.md`.
- [x] 4.5 Run Review Evidence 5 (leftover search) with the exact commands and
  record every hit and its disposition in `evidence.md`. Fix any
  contradiction it finds within this plan's scope.
- [x] 4.2 Rerun Automated Evidence 3 (full suite, strict validation,
  generator `--check`, `git diff --check`) and Automated Evidence 4 (5-run
  consistency loop including 2a), and record results in `evidence.md`.
- [x] 4.3 Rename the existing Live Evidence 1 record in `evidence.md` to say it
  ran the rehearsal script, not an agent. No rerun is needed unless the helper
  changes (it does not).
- [x] 4.7 Implement design D5 in `.openspec-kit/bin/osgk-updater.mjs`
  (`generatedApprovalPaths` adds `<root>/.openspec-target` for each derived
  skill root that receives generated workflows; `scopeForPreparation` adds
  `openspec/specs/.gitkeep` and `openspec/changes/archive/.gitkeep` for
  install only). Leave `commitPreparedWorktree` and upgrade scope unchanged.
  Add Automated Evidence 6's two cases to `tests/osgk-updater.test.mjs`.
  Then rerun Automated Evidence 3 once, run Automated Evidence 6's local
  install check (no remote), and record all the results in `evidence.md`. Do
  this before 4.6; 4.6 starts only after the local install check passes.
- [ ] 4.6 Run Live Evidence 1b exactly as the proposal states (corrected after
  Execution Finding O4: local unpublished candidate installed into an empty
  throwaway repository, `installed-consumer` check before launch), including
  its recovery limits and throwaway-repository deletion. Record the session,
  commands, result and deletion in `evidence.md`. After Plan Review round 9
  corrected the step 5 cleanup expectation, the recorded run by agent
  `ccfc176b-3268-4b83-bcb8-781d5d121cb9` (candidate from `6b7079ae`) can
  satisfy this task without a rerun: check it against corrected step 5 and
  record that check.
- [x] 4.4 Update the Live Evidence 2 record in `evidence.md` with the corrected
  commands (`./osgk integrate-paths`, then `./osgk integrate`). It stays
  pending until Change Complete.
