# Return work sessions to their planner

## Why

In dagster-etl job `award-bio-1`, the worker session escalated at 18:18, but
nothing reached the planner. The planner kept polling until the owner noticed at
18:55. The kit's return route only works inside the change lifecycle. It is
keyed to the labels `osgk-change=<change>` and `osgk-role=planner|executor`, and
only Plan Review or Change Review starts from the change's executor use it. A
project's own orchestrator cannot use it, and the shared rules forbid that
orchestrator from running `paseo send` itself.

## What Changes

- `start --work --work-id <id>` labels the session it starts with
  `osgk-work=<id>` and `osgk-role=<role>`. The role is `--role` when given,
  otherwise `worker`.
- `mark-planner --work-id <id>` labels the calling session as that work
  identity's planner (`osgk-work=<id>`, `osgk-role=planner`). Plain
  `mark-planner` is unchanged.
- A new operation, `return --work-id <id> --packet-file <f> [--approval "<owner
  words>"]`, sends a composed return packet to that identity's planner. It
  uses the same safeguards as the existing Return to the planner, through one
  shared lookup-and-send function. Only when no planner exists and
  `--approval` is given does it start a fresh planner for that identity with
  `--role planner` (`plannerFallback: planner-not-found`). For every other
  fallback reason it starts nothing and returns the manual packet, so a work
  identity never gets a second planner while one exists (owner decision, Plan
  Review round 1).
- The consumer's planner must end its turn after launching work and wait for
  the return without polling; a busy planner is a reported fallback.
- Project-defined roles (`planner`, `reviewer`, `worker`) already work through
  `--role` and a project overlay `.osgk/model-roles.yaml`. This change adds
  tests and documentation only; it adds no configuration surface.
- `.openspec-kit/standards/harness-workspaces.md`, the managed AGENTS block
  template and its copy in root `AGENTS.md` document the generalized route.

Change-lifecycle labels, the change return route, `close-source`, the helper
limits and the rule that `paseo send` happens only through the helper stay
unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: helper labels, the exposed Paseo operations, the return
  route, the `paseo send` restriction and work-launch roles.

## Impact

- `.openspec-kit/bin/session-handoff.mjs` (CLI parsing, usage)
- `.openspec-kit/lib/session-handoff/index.mjs` (operation routing)
- `.openspec-kit/lib/session-handoff/paseo.mjs` (labels, shared return
  function, `markPlanner`, new `returnToWorkPlanner`)
- `tests/session-handoff.test.mjs`
- `.openspec-kit/standards/harness-workspaces.md`,
  `.openspec-kit/templates/agents-block.md`, root `AGENTS.md` managed block,
  `docs/testing.md` row if its scope wording changes

First downstream consumer: dagster-etl change
`fix-change-etl-session-orchestration` (workspace `wks_ce3d85ef2228056c`),
after this change is released and installed there. That consumer is not part of
this change.

## Origin and roadmap trace

- **Origin:** owner request of 2026-11-09 from dagster-etl: "Could you start a
  change in the kit then for that return function? Make sure it's compatible
  with OSGK as well." Evidence: job `award-bio-1` timeline above.
- **Owner confirmation:** the owner confirmed the protected meaning, the
  standalone route, the change name and the launches, adding: "Okay, and make
  sure to choose an appropriately scoped live test to ensure that this works."
  The flag name `--work-id` was proposed and not objected to.
- **Roadmap relationship: standalone.** The closest roadmap is
  `owner-configured-models-toward-automated-lifecycle-handoffs`. Its remaining
  items (escalation, inbox, session graph) follow the action-framework cutover,
  which will replace the `paseo send` route. The owner accepted this as a
  standalone interim change with the disclosed risk: it adds one more user of
  the interim route that the cutover must migrate. It advances and changes no
  roadmap item.
- **Overlap:** no file overlap with the active `draft-execute-workflow` change.
- **Improvement packet scan:** all active packets in `improvements/` were
  checked. `features/live-check-design-lessons` informed E5's setup (role,
  quoted approval, SETUP-OK preflight, containment) as reference only; its
  outcome is a standard change outside this change, so it stays active and
  unchanged. `persist-isolated-review-results` and the rest are unrelated.

## Smallest sufficient change

- **Smaller baseline rejected:** documenting that projects reuse
  `osgk-change=<job>` labels. It fakes change identities, so `close-source`,
  closing-name lists and change checks would misfire on non-changes.
- **Larger baseline rejected:** a session registry or orchestrator in the kit.
  It breaks the helper's not-a-scheduler rule; orchestration stays in the
  project.
- **Retained complexity:** a new `return` operation, because a work session has
  no lifecycle start that could carry the return (the change route rides on
  Plan Review/Change Review starts). One shared function keeps the safeguards
  identical.

## Non-goals

- Returns across worktrees, cross-host returns, Windows or Pi-native routes.
- Any waiting, polling, retry, queue or registry.
- Changes to change-lifecycle labels, return route or `close-source`.
- Model pairs for dagster-etl roles (they live in dagster-etl's overlay).
- Migration to the action-framework cutover.

## Evidence and Acceptance Plan

See `design.md` § Evidence and Acceptance Plan (E1–E5).

## Specification impact and readiness

- **Delta:** `governed-work`: one rename, four modified requirements (accepted
  clauses kept verbatim), three added. Behaviour changes, so `skip_specs` is
  not set.
- **Unchanged-compatible owners:** `change-execution` and `plan-review` (both
  use the change return route, whose wording and behaviour stay unchanged;
  work and change sessions are kept disjoint by `mark-planner-role-conflict`).
- **Agent-behaviour live check** for the change claim is **waived** by the
  owner (design E4); E5 is the owner's requested live integration test.
- **Readiness:** re-run after the Plan Review round 1 correction; recorded in
  `plan-review.md`.
