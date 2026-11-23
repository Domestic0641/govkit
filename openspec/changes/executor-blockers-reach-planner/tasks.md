# Tasks

## 1. Helper

- [ ] 1.1 In `.openspec-kit/lib/session-handoff/paseo.mjs` `returnToWorkPlanner`, implement design Decision 1: on `planner-not-found`, inspect the caller and refuse with `return-from-change-executor` (no `manualHandoff`, with or without `--approval`) when `closableRole` reports this change's executor; leave every other path unchanged. Verify with the tests in 2.1.
- [ ] 1.2 Update the `return` USAGE segment in `.openspec-kit/bin/session-handoff.mjs` with the design Decision 2 text. Verify that `node .openspec-kit/bin/session-handoff.mjs --help` shows it.

## 2. Tests

- [ ] 2.1 In `tests/session-handoff.test.mjs`, add tests for: executor caller with no work planner, refused both with and without approval (no `run`, no send, fix names both start routes); executor caller with one idle work planner, `returned` (P1); non-executor caller with no work planner, still `fallback` without approval and `launched` with approval (P2); the help text names both routes (C3). Verify with `node --test tests/session-handoff.test.mjs`.

## 3. Documentation

- [ ] 3.1 Add the design Decision 3 paragraph to `.agents/skills/osgk-change-execute/SKILL.md` "Stop and return". Verify by reading the section.
- [ ] 3.2 Add the design Decision 4 sentence under "Return to the planner" in `.openspec-kit/standards/harness-workspaces.md`. Verify by reading the section and checking links.

## 4. Evidence

- [ ] 4.1 Run the full `./osgk-test` and `openspec validate executor-blockers-reach-planner --strict`, and record the results in `evidence.md`.
- [ ] 4.2 Run the single live check from the design's Evidence and Acceptance Plan (C1), and record the verdict, transcript locator and launcher log in `evidence.md`.

## Workflow follow-up

- A kit release and the dagster-etl upgrade happen after Change Complete, as separate owner-approved operations.
