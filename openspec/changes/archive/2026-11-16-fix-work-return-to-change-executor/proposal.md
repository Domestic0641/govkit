# Proposal: fix-work-return-to-change-executor

## Why

In dagster-etl (change `migrate-powerbi-modelling-tables`), a Change Execute
session launched project work with
`start --work --work-id powerbi-modelling-tables`. When the worker finished,
its `return --work-id` had no automatic route back, for three reasons in
`.openspec-kit/lib/session-handoff/paseo.mjs`:

1. **No planner to find.** `return` looks for a session labelled
   `osgk-work=<id>` and `osgk-role=planner`; none existed (`planner-not-found`).
2. **The executor could not take the label.** A session holds one `osgk-role`
   value. The executor has `osgk-role=executor`, which `close-source` and the
   change return route rely on, so `mark-planner --work-id` refused it
   (`mark-planner-role-conflict`).
3. **Different worktrees.** The return route requires the planner's folder to
   equal the worker's. The planner was in the change worktree and the worker in
   the project worktree (`planner-wrong-worktree`).

Neither block was a deliberate policy. Both come from the setup the work route
was first built for: a project planner and its workers sharing one worktree.
The consumer change was blocked with only a manual handoff available.

## Origin and roadmap trace

- **Source:** owner direction in dagster-etl, 2026-11-16: "yes start a change
  in osgk", with the observed failure above.
- **Roadmap relationship:** standalone owner objective. The owner received the
  informed disclosure (closest strategy is `action-framework-conversion` A6b,
  which redesigns sessions for v2 and may later replace this code; no roadmap
  item is created or changed) and approved the standalone route
  ("standlaone route").
- **Packet scan** (`improvements/`):
  - [`bugs/kit-work-return-across-worktrees`](../../../../improvements/bugs/kit-work-return-across-worktrees/improvement.md): **partly used** (reconciled in this checkpoint). This change takes
    on its problem 2 (no cross-worktree work return). Problem 1 (self-return
    reported as `planner-busy`) stays in the packet; the owner left it out.
  - `features/title-close-and-resume-job-workers`: related, not used; unchanged.
  - `bugs/persist-isolated-review-results`: unrelated; unchanged.
  - The pending capture `worker-launch-requires-registered-planner` (another
    session, not yet written) is covered by this change's fail-closed start.
- **Overlap:** `change/design-planner-session-and-launches` (A6b) writes only v2
  design files under `roadmaps/action-framework-conversion/workspace/` and its
  own change folder. No shared files.

## Confirmed meaning

The owner asked for "the simplest solution that will allow this type of
flexible orchestration", and confirmed this plan with "approve.":

1. **The session that launches the work gets the return.** When
   `start --work --work-id <id>` launches a worker, it first labels the
   launching session `osgk-work-planner=<id>`. That label leaves the launcher's
   other labels alone, so an executor keeps `osgk-role=executor` and there is
   no conflict. No separate `mark-planner` step is needed. If the label cannot
   be added, the start is refused before anything launches (fail closed).
   Starting a planner session (`--role planner`) does not label the caller.
2. **Same repository instead of same worktree.** A work return reaches its
   planner anywhere in the same Git repository. Change-lifecycle returns keep
   the exact-worktree check.
3. **Existing planners keep working.** A return looks for both
   `osgk-work-planner=<id>` and the existing `osgk-work` + `osgk-role=planner`
   labels and still requires exactly one match. `mark-planner --work-id` stays
   available for handing the role to another session and now uses the new
   label, so it no longer conflicts.

Plan Review round 1 corrected the label spelling to `osgk-work-planner-<id>=yes`
(one label per work id, because Paseo replaces a label with the same key) and
limited the planner lookup to the current repository. The outcome is unchanged.

Confirmation authorizes these planning writes and, once Plan Review returns the
plan stable, Change Execute.

## What Changes

- `paseo.mjs`: auto-registration in `start --work --work-id` (label
  `osgk-work-planner-<id>=yes`, one per work id; see design Decision 1); new label in
  `mark-planner --work-id` without the role conflict; the work return looks up
  both label styles and accepts a planner in the same Git repository.
- `tests/session-handoff.test.mjs`: tests for each behaviour.
- `.openspec-kit/standards/harness-workspaces.md` "Work sessions" and the
  return-routes statement.
- `governed-work` spec delta for the three affected requirements.

## Boundaries and non-goals

- Not included: the self-return `planner-busy` mislabel, worker titles,
  closing and resuming, and any v2 design.
- Change-lifecycle return routes, `close-source` and change `mark-planner` are
  unchanged.
- No persistent registry, no waiting or polling, no new commands.
- No Windows-host actions.

## Impact

- Consumers that launch work from a change session (or any Paseo session)
  receive the return automatically.
- A launcher outside Paseo (no `PASEO_AGENT_ID`) can no longer start
  `--work --work-id` unless a planner is already registered for the id; it gets
  `work-planner-not-registered` and the manual handoff. This is the intended
  fail-closed behaviour.
