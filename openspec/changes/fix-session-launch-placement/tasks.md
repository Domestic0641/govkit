# Tasks

## 1. Helper resolves a named Initiate target

- [ ] 1.1 In `.openspec-kit/lib/session-handoff/paseo.mjs` `startLifecycle`, add the D1 resolution for `osgk-change-initiate` with `options.target`. Place it after the source-session fallback and before the identity guard: the name check, the caller-branch check, worktree lookup through the existing hooks, binding `change`/`branch`/`checkpoint` from a single worktree, or switching to `placeDefault()` and `composeNonChangePacket` (kind `change`) when none exists. Proof: new injected-option tests in `tests/session-handoff.test.mjs` cover the worktree route, the default route, `initiate-target-invalid` and `initiate-target-branch-mismatch` with zero Paseo calls, and both routes returning `source-session-unavailable` without a source session. The existing tests pass unchanged.
- [ ] 1.2 Update `USAGE` in `.openspec-kit/bin/session-handoff.mjs` with the `start --entry osgk-change-initiate --target <name>` form. Proof: the refusal output for an unknown option shows the new form.
- [ ] 1.3 Add the D4 command-level tests. They drive `main(args, cwd)` against a fixture repository (primary on `main` with `origin/HEAD`, an optional `change/demo` worktree, an optional `change/other` worktree) and a `PASEO_CLI` stub, saving and restoring `process.env`. Proof: Automated Evidence 1–4 pass. The run from `main` with a worktree reports `launched`, the stub's `run` received the change workspace id, and the packet names `change/demo@<worktree HEAD>`. Without `--target`, it still reports `handoff-authority-or-identity-missing`.

## 2. Documentation

- [ ] 2.1 In `.agents/skills/osgk-change-initiate/SKILL.md`, after `paseo-workspace --apply`, make the launch step use `session-handoff.mjs start --entry osgk-change-initiate --target <name>` from the current checkout. Return the manual continuation only when the result isn't `launched`. Proof: the diff changes only that step. Live Check 1 covers the behaviour.
- [ ] 2.2 In `.openspec-kit/standards/harness-workspaces.md`, describe `--target` for Initiate in the owner-approved launch section. Add the Initiate form to the cross-project example. Rewrite the "Offered direct launch" paragraph to the D3 hold-then-send rule. Proof: the diff touches only those three places, and the cross-project form matches the command that Automated Evidence 2 runs.
- [ ] 2.3 Check the `session-handoff` row in `docs/testing.md` and update it only if the setup description no longer fits (a fixture Git repository and a `PASEO_CLI` stub). Proof: either a diff of that row, or a note in `evidence.md` that it still fits.

## 3. Delivery checks

- [ ] 3.1 Run the full suite (`node --test` over every file in `scripts/test-inventory.mjs`) and `openspec validate fix-session-launch-placement --strict`. Record the commands and results in `openspec/changes/fix-session-launch-placement/evidence.md` against Automated Evidence 1–6. Proof: all pass.
- [ ] 3.2 Run Live Check 1 within the D5 envelope: scratch clone, scratch Paseo project and workspaces, one Pi session on the `live-check` pair, then cleanup. Record the per-run record (prompt, verdict, the `start` call and result, and the launched session's `paseo inspect` `Cwd`) and the cleanup confirmation in `evidence.md`. Proof: verdict pass, and no scratch Paseo project, workspace or session remains (`paseo project ls`, `paseo workspace ls`, `paseo ls` show none with the `osgk-livecheck-` prefix).
