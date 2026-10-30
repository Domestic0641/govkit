# Tasks

## 1. Profile loading

- [ ] 1.1 In `.openspec-kit/lib/session-handoff/profiles.mjs`, add `hostProfilePath({ env, platform })` per design D2.
- [ ] 1.2 Rework `loadProfiles` to the ordered layer list in design D1 (`kit`, `host`, `project`, `change`), with `change`, `env` and `platform` parameters, the change-name guard, the existing per-tier merge applied per layer, final-merge checks, and display-path `source`.
- [ ] 1.3 Record `origins` and the `launch-approval` layer per design D3; add `layer` to model-role `selectPair` results and report layers in `inspectProfiles`.
- [ ] 1.4 In `.openspec-kit/lib/session-handoff/paseo.mjs` (`profilesOf`) and `review.mjs`, pass the launch's change name to `loadProfiles`. Pass the change to the `profile` preview when the caller supplies one.

## 2. Host seeding

- [ ] 2.1 Add `seedHostProfile({ kitDefaultsPath, env, platform })` to `profiles.mjs` per design D4: no-overwrite, `wx` create, `0700` directory, `0600` file, roles without `workflows`, header comment, statuses `created`/`exists`/`skipped`/`failed`.
- [ ] 2.2 In `.openspec-kit/bin/osgk-updater.mjs` `run`, call it after a successful `publishPrepared` and on `already-current`, never for prepare-only, declined or failed runs; add `hostProfile` to the result; add the `Host profile:` line to the disclosed sequence.

## 3. Documentation

- [ ] 3.1 Revise the Model roles section of `.openspec-kit/standards/harness-workspaces.md` per the Documentation Plan.
- [ ] 3.2 Revise the model-roles paragraph in Step 6 of `.openspec-kit/docs/install-or-upgrade.md` per the Documentation Plan.
- [ ] 3.3 Update the header comments of `.openspec-kit/config/model-roles.yaml` per the Documentation Plan. Change no values.

## 4. Tests

- [ ] 4.1 Add the profile-loading, change-guard, host-path, origin and preview tests from the Evidence and Acceptance Plan to `tests/session-handoff.test.mjs`.
- [ ] 4.2 Add the `seedHostProfile` tests to `tests/session-handoff.test.mjs`.
- [ ] 4.3 Add the updater call-point and disclosure tests to `tests/osgk-updater.test.mjs`.
- [ ] 4.4 Run both suites and the full repository suite with `HOME` and `XDG_CONFIG_HOME` pointed at an empty temporary directory; confirm the real `~/.config/osgk` was not created by the run; record results in `evidence.md`.
- [ ] 4.5 Run the live behaviour check for an owner-named model without a level, as in the Evidence and Acceptance Plan; record the session, answer and verdict.

## 5. Host checks

- [ ] 5.1 Run `openspec validate host-model-role-defaults --strict`.
- [ ] 5.2 Ask the owner for a yes to create this host's `~/.config/osgk/model-roles.yaml`, stating the path and that it's created only if absent.
- [ ] 5.3 After that yes, call `seedHostProfile` once with this checkout's kit defaults; record the status. Then run the live `profile` preview for `osgk-change-execute` and record the layers and `ok` per tier.
