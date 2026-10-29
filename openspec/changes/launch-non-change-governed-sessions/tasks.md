# Tasks

## 1. Helper

- [ ] 1.1 In `.openspec-kit/lib/session-handoff/paseo.mjs`, add the non-change entry branch to `startLifecycle` per design D1: target validation, skipped change identity, labels, planner return and close-agents; unchanged admission, selection and `launchSession`.
- [ ] 1.2 Add `placeDefault()` per design D2 with injectable git inspection and the three refusal reasons.
- [ ] 1.3 Add `composeNonChangePacket` per design D3 and use it for non-change entries.
- [ ] 1.4 In `.openspec-kit/lib/session-handoff/launch.mjs`, add `Improvement` and `Roadmap` kinds (D4).
- [ ] 1.5 In `.openspec-kit/bin/session-handoff.mjs`, add `--target` and the usage line (D4).
- [ ] 1.6 In `.openspec-kit/config/model-roles.yaml`, add both entries to `roles.planner.workflows`.

## 2. Documentation

- [ ] 2.1 Revise `.openspec-kit/standards/harness-workspaces.md` per design D5 and the Documentation Plan.

## 3. Tests

- [ ] 3.1 Add the unit tests listed in the design's Evidence and Acceptance Plan to `tests/session-handoff.test.mjs`.
- [ ] 3.2 Run `node --test tests/session-handoff.test.mjs` and the full repository test suite; record results in `evidence.md`.

## 4. Live checks

- [ ] 4.1 From an agent session in this change worktree, run the helper non-change launch for target `osgk-live-check-non-change-launch`; record session id, observed cwd and workspace; then stop and archive that session and record the result.
- [ ] 4.2 Run the direct-launch live behaviour check on the `live-check` model and record the outcome.
- [ ] 4.3 Run `openspec validate launch-non-change-governed-sessions --strict`.
