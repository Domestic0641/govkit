# Tasks

## 1. Helper

- [x] 1.1 Implement design Decision 1 in `returnToWorkPlanner` in `.openspec-kit/lib/session-handoff/paseo.mjs`: when the lookup reports `planner-not-found`, inspect the caller. If `closableRole` reports this change's executor, refuse with `return-from-change-executor`, with or without `--approval`, building the result with an empty packet so no packet text is returned. Leave every other path unchanged, including the early exits. Update the `handoffResult` comment in `.openspec-kit/lib/session-handoff/index.mjs` to name this exception. Verify with the tests in 2.1.
- [x] 1.2 Update the `return` USAGE segment in `.openspec-kit/bin/session-handoff.mjs` with the design Decision 2 text. Verify that `node .openspec-kit/bin/session-handoff.mjs --help` shows it.

## 2. Tests

- [x] 2.1 Add these tests to `tests/session-handoff.test.mjs`:
  - an executor caller with no work planner, both with and without approval: the result is `refused` with `return-from-change-executor`, there is no `paseo run` launch and no send, the manual packet is empty, and the fix names both start routes (C2);
  - an executor caller with one idle work planner gets `returned`, and with one busy work planner gets `queued` (P1);
  - a non-executor caller with no work planner still gets `fallback` without approval and `launched` with approval, and a missing `PASEO_AGENT_ID` or a failed `inspect` behaves the same way (P2);
  - the help text names both routes (C3).

  Verify with `node --test tests/session-handoff.test.mjs`.

## 3. Documentation

- [x] 3.1 Add the design Decision 3 paragraph to `.agents/skills/osgk-change-execute/SKILL.md` "Stop and return". Verify by reading the section.
- [x] 3.2 Apply design Decision 4 in the "Work sessions" paragraph of `.openspec-kit/standards/harness-workspaces.md`: qualify the `planner-not-found` fallback sentence and add the refusal sentence. Verify by reading the paragraph and checking links.

## 4. Evidence

- [x] 4.1 Run the full `./osgk-test` and `openspec validate executor-blockers-reach-planner --strict`, and record the results in `evidence.md`.
- [x] 4.2 Run the single live check (C1) from the design's Evidence and Acceptance Plan, following its setup, SETUP-OK, envelope and verdict rules. Record in `evidence.md` the verdict, the transcript locator, the launcher log, and the waivers for C4, C5 and P3, for extra runs and for the pre-fix recreation.

## Workflow follow-up

- A kit release and the dagster-etl upgrade happen after Change Complete, as separate owner-approved operations.
