# Execution findings

## ATI-EXEC-01: Canary omitted the accepted tracked generation configuration

- **Observed:** The first approved contained canary ran exact OpenSpec 1.8.0
  with isolated but blank `XDG_CONFIG_HOME`. `init` created healthy project
  state and the Codex marker; `update --force` generated only the six default
  workflows rather than the ten workflows selected by the reviewed contract.
- **Assessment:** Local implementation correction. The stable plan and archived
  OpenSpec 1.8 adoption evidence explicitly require copying
  `.openspec-kit/config/openspec-generation/openspec/config.json` into the
  isolated generation home. The trial omitted that input; it does not
  invalidate the accepted runtime or ten-workflow contract.
- **Disposition:** Correct the helper to seed the isolated home with the exact
  tracked custom, skills-only configuration. Treat the first trial as invalid
  evidence. Repeat the canary only after fresh exact Direction because the
  first approved temporary root was verified and removed.
- **Effects:** No source or Finance repository write occurred. The canary kept
  device `2049`, inode `7086488`, directory type, and mode `0700` through
  validation, then was removed without following links. No recovery remains.
- **Preserved claims:** Exact global runtime admission, source/Finance identity
  and clean state, selected Codex tool, isolated settings, cleanup safety, and
  all existing source test results.
- **Resolution evidence:** A fresh owner-approved canary at
  `/tmp/osgk-toolkit-canary-1dda1c43f2fbc1304510e139` copied the exact tracked
  config into its isolated OpenSpec home. `init` and `update --force` generated
  ten skills byte-identical to the source, Doctor was healthy, normal user
  configuration hashes were unchanged, and the root retained device `2049`,
  inode `7090317`, directory type, and mode `0700` before verified cleanup.
  The finding is resolved; no retained path or recovery remains.

## ATI-EXEC-02: Projection inventory selected the filename instead of skill directory

- **Observed:** Approved Finance apply created the isolated worktree, copied the
  kit, installed the managed block, and generated ten upstream skills. It then
  stopped before OSGK projection because `canonicalSkills` selected path segment
  `SKILL.md` rather than the `osgk-*` directory name.
- **Classification and authority:** Local implementation correction within the
  stable worktree plan. Correct the segment and add a nine-name regression test.
  Runtime, classifier, worktree, payload, managed-block, and generation meaning
  do not change.
- **Target state:** The worktree and branch are retained at the exact baseline
  with only untracked approved installation paths. Successful installed state,
  staging, and checkpoint are absent. The primary checkout remains clean and
  unchanged. No automatic cleanup or retry is authorized.
- **Invalidated and preserved proof:** Projection/apply success and the approved
  plan identities are invalidated by the new source checkpoint. Worktree
  isolation, exact baseline, source/target identity, canary, runtime, generated
  shape, cleanup, and primary-checkout preservation evidence remain reliable.
