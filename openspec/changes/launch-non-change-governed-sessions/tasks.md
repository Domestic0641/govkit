# Tasks

## 1. Helper

- [x] 1.1 In `.openspec-kit/lib/session-handoff/paseo.mjs`, add the non-change entry branch to `startLifecycle` per design D1: target validation, skipped change identity, labels, planner return and close-agents; unchanged admission, selection and `launchSession`.
- [x] 1.2 Add `placeDefault()` per design D2 (`origin/HEAD` only) with injectable inspection and its refusal reasons.
- [x] 1.3 Add `composeNonChangePacket` per design D3 and use it for non-change entries.
- [x] 1.4 In `.openspec-kit/lib/session-handoff/launch.mjs`, add `Improvement` and `Roadmap` kinds (D4).
- [x] 1.5 In `.openspec-kit/bin/session-handoff.mjs`, add `--target` and the usage line (D4).
- [x] 1.6 In `.openspec-kit/config/model-roles.yaml`, add both entries to `roles.planner.workflows`.

## 2. Documentation

- [x] 2.1 Revise `.openspec-kit/standards/harness-workspaces.md` per design D5, D6 and the Documentation Plan.
- [x] 2.2 Revise `.openspec-kit/standards/operations-and-handoffs.md` ¶2 of "Hand off exact state between agents or environments" per design D5.

## 3. Tests

- [x] 3.1 Add the unit tests listed in the design's Evidence and Acceptance Plan to `tests/session-handoff.test.mjs`.
- [x] 3.2 Run `node --test tests/session-handoff.test.mjs` and the full repository test suite; record results in `evidence.md`.

## 4. Live checks

- [x] 4.1 From an agent session in this change worktree, run the helper non-change launch for target `osgk-live-check-non-change-launch`; as soon as it returns `launched`, stop and archive that session per the design's effect envelope; record session id, observed cwd, workspace, its steps before the stop, and the stop/archive result.
- [x] 4.2 Run the direct-launch live behaviour check on the `live-check` model and record the outcome.
- [x] 4.3 Run `openspec validate launch-non-change-governed-sessions --strict`.

## 5. Cross-project launch (owner-approved Change Review addition)

- [ ] 5.1 Add the D7 paragraph to `.openspec-kit/standards/harness-workspaces.md`.
- [ ] 5.2 Run the cross-project live test exactly as in the design's effect envelope; record the results in `evidence.md`.
- [ ] 5.3 Rerun `node --test tests/session-handoff.test.mjs` and `openspec validate launch-non-change-governed-sessions --strict`.
