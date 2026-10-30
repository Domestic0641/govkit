# Tasks

## 1. Profile loading

- [x] 1.1 In `.openspec-kit/lib/session-handoff/profiles.mjs`, add `hostProfilePath({ env, platform })` per design D2.
- [x] 1.2 Rework `loadProfiles` to the ordered layer list in design D1 (`kit`, `host`, `project`, `change`), with `change`, `env` and `platform` parameters, the change-name guard, the existing per-tier merge applied per layer, final-merge checks, and display-path `source`.
- [x] 1.3 Record `origins` and the `launch-approval` layer per design D3; add `layer` to model-role `selectPair` results and report layers in `inspectProfiles`.
- [x] 1.4 In `.openspec-kit/lib/session-handoff/paseo.mjs` (`profilesOf`) and `review.mjs`, pass the launch's change name to `loadProfiles`. In `inspectProfiles`, pass `env`, `platform` and any supplied change to `loadProfiles`.

## 2. Host seeding

- [x] 2.1 Add `seedHostProfile({ kitDefaultsPath, env, platform })` to `profiles.mjs` per design D4: no-overwrite, `wx` create, `0700` directory, `0600` file, roles without `workflows`, header comment, statuses `created`/`exists`/`skipped`/`failed`.
- [x] 2.2 In `.openspec-kit/bin/osgk-updater.mjs` `runUpgradeCli`, add `env`/`platform` options and call `seedHostProfile` only for the results listed in design D4 (`integrated`; local-only `prepared` without `--prepare`; `already-current` without `--prepare`). Add `hostProfile` to the preview object and the returned result, and print the `Host profile:` line in `main`'s confirmation.

## 3. Documentation

- [x] 3.1 Revise the Model roles section of `.openspec-kit/standards/harness-workspaces.md` per the Documentation Plan.
- [x] 3.2 Revise the model-roles paragraph in Step 6 of `.openspec-kit/docs/install-or-upgrade.md` per the Documentation Plan.
- [x] 3.3 Update the header comments of `.openspec-kit/config/model-roles.yaml` per the Documentation Plan. Change no values.

## 4. Tests

- [x] 4.1 Add the profile-loading, change-guard, host-path, origin and preview tests from the Evidence and Acceptance Plan to `tests/session-handoff.test.mjs`.
- [x] 4.2 Add the `seedHostProfile` tests to `tests/session-handoff.test.mjs`.
- [x] 4.3 Add the updater call-point and disclosure tests to `tests/osgk-updater.test.mjs`, and update the existing `runUpgradeCli` install and upgrade tests and the shipped-defaults profile test to pass a host-independent `env` (design Risks).
- [x] 4.4 Run both suites and the full repository suite normally (no `HOME` override); confirm `~/.config/osgk` does not exist afterwards; record results in `evidence.md`.
- [ ] 4.5 Run the live behaviour check for an owner-named model without a level, as re-scoped in the Evidence and Acceptance Plan: the fresh session addresses the launching surface, receives the revised Model roles section as instructions plus the owner message, and runs no launching or writing command. Build the prompt in a scratch directory outside the repository and record it, the session, the answer and the verdict in `evidence.md`. If the run fails for setup before the agent answers (provider error, budget, prompt wiring), record it as invalid and retry once after the cause is fixed; a second setup failure returns to Plan Review.

## 5. Host checks

- [x] 5.1 Run `openspec validate host-model-role-defaults --strict`.
- [x] 5.2 Ask the owner for a yes to create this host's `~/.config/osgk/model-roles.yaml`, stating the path and that it's created only if absent.
- [x] 5.3 After that yes, call `seedHostProfile` once with this checkout's kit defaults; record the status. Then run the live `profile` preview for `osgk-change-execute` and record the layers and `ok` per tier.
- [x] 5.4 Run the full repository suite normally again; record that it passes and that the host file's bytes are unchanged.
