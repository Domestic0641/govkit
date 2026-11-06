# Tasks

## 1. Paseo helper accepts `--branch-prefix`

- [ ] 1.1 Add exported `validateBranchPrefix` to `.openspec-kit/lib/governed-workspace.mjs` (design D1 refusal set) and a `branchPrefix = 'change'` parameter to `prepareCanonicalBranch` and `inspectPaseoCreationState`, comparing against `${branchPrefix}/${change}`. Proof: new `tests/governed-workspace.test.mjs` cases for an accepted `job` prefix, a mismatch naming `job/<change>`, the unchanged default error and the unsafe-value table pass.
- [ ] 1.2 In `.openspec-kit/bin/paseo-workspace.mjs`, read and validate `--branch-prefix` before launcher resolution and any Git or Paseo effect (design D1). Derive the default `--branch` (also for `--verify-session`, with no new mismatch check) from it, pass it into both library calls, keep the `--title` rule, and add it to the usage error. Add the Documentation Plan sentence to `.openspec-kit/standards/harness-workspaces.md`. Proof: the CLI case `--verify-session --branch-prefix job` in a `job/x` checkout reports `ready-for-scaffold`, an unsafe prefix exits with a refusal and no Git or Paseo effect, and the `harness-workspaces.md` diff adds only that sentence.

## 2. Cleanup accepts `--eligible-prefix`

- [ ] 2.1 In `.openspec-kit/lib/branch-cleanup.mjs`, add exported `validateEligiblePrefix` (design D2). Extend `eligibleBranch(branch, extraPrefixes = [])` and make `parseCleanupArgs` accept repeatable, de-duplicated `--eligible-prefix` into `options.eligiblePrefixes`, keeping every other key single-use. Pass the prefixes in `qualify` (line 88) and the sweep filter (line 177) without moving the default-branch check. Update `CLEANUP_HELP`. Proof: the extended "cleanup bounds selectors, families and local-only mode" test passes, covering extra-prefix eligibility, repeats, and refusal of unsafe values, a missing or doubled trailing `/`, `archive/` and `archive/x/`, and that `eligibleBranch('archive/a', ['archive/'])` is false.
- [ ] 2.2 Extend the production cleanup fixture in `tests/branch-cleanup.test.mjs` with contained `job/x`, contained `project/y` and unmerged `job/z`, reusing its release-file and `PASEO_CLI` stub setup (design D4). Proof: without the option `job/x` is retained as "excluded branch". With `--eligible-prefix job/`, `job/x` is removed under `--branch` and under `--sweep`, `project/y` stays excluded, and `job/z` is retained.
- [ ] 2.3 Document `--eligible-prefix` in the `branch-cleanup` step of `.openspec-kit/standards/operations-and-handoffs.md` (Documentation Plan). Proof: the diff adds only that sentence, and `./osgk branch-cleanup --help` shows the option.

## 3. Integrate passes `--eligible-prefix` to cleanup

- [ ] 3.1 In `.openspec-kit/lib/integrate.mjs`, accept repeatable `--eligible-prefix` in `parseIntegrationArgs` and validate it with the imported `validateEligiblePrefix`. Pass `eligiblePrefixes` in both `cleanupBranches` calls (lines 189 and 211) and nowhere else, and update `INTEGRATE_HELP` (design D3). Proof: parse tests in `tests/default-branch-integration.test.mjs` for accepted, repeated and unsafe values pass, and `git diff` shows no other use of the option.
- [ ] 3.2 Add the `job/x` integrate fixture test (design D4). Proof: without the option, status is `integrated` and `job/x` is retained as "excluded branch". With `--eligible-prefix job/`, status is `integrated` and cleanup removes `job/x`.
- [ ] 3.3 Add the `--eligible-prefix` sentence to the `integrate` invocation in `.openspec-kit/standards/operations-and-handoffs.md` (Documentation Plan). Proof: the diff adds only that option and sentence.

## 4. Delivery checks

- [ ] 4.1 Run the full suite (`node --test` over every test file listed in `scripts/test-inventory.mjs`) and `openspec validate add-caller-branch-prefixes --strict`. Record the commands and results in `openspec/changes/add-caller-branch-prefixes/evidence.md` against Automated Evidence 1–7. Proof: all pass.
- [ ] 4.2 Record in `evidence.md` the requester return items: the delivery commit, the option names, the item 3 departure, that removal still needs exact release evidence and a branch with no Paseo workspace, and the exact upgrade command read from `.openspec-kit/docs/install-or-upgrade.md`. Proof: the section exists and the command is quoted from that file.
