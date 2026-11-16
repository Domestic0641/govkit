# Design: fix-work-return-to-change-executor

## Context

All code is in `.openspec-kit/lib/session-handoff/paseo.mjs` (base
`8b457c73`):

- `workLabels(id, role)` (line 29) labels work sessions.
- `deliverToPlanner` (line 106) is shared by the change and work return routes.
  It refuses a planner whose cwd differs from the caller's with
  `planner-wrong-worktree` (line 114, `sameDirectory`).
- `startLifecycle` launches work sessions with `workLabels` (line 378).
- `markPlanner` (line 452) refuses a change-role session for `--work-id` with
  `mark-planner-role-conflict` (line 467) and applies `workLabels(id, 'planner')`.
- `returnToWorkPlanner` (line 486) looks up `workLabels(workId, 'planner')`.

Paseo agent labels are key=value pairs, so one agent cannot hold two
`osgk-role` values. `close-source` and the change return route identify
executors and planners through `osgk-change` + `osgk-role` (`closableRole`).

## Goals / Non-Goals

Goals: the confirmed meaning in the proposal. Non-goals: the self-return
mislabel, worker titles, close/resume, v2 design, any change to the change
lifecycle routes.

## Decisions

### 1. A separate planner label: `osgk-work-planner=<id>`

Add `export const workPlannerLabel = id => \`osgk-work-planner=${id}\``. It is a
distinct key, so it coexists with `osgk-change` and `osgk-role` on the same
agent. `closableRole` and the change route never read it, so `close-source`
and change returns are unaffected.

Rejected: relabelling the executor `osgk-role=planner` (breaks `close-source`
and change returns); a multi-valued role label (Paseo labels are single-valued).

### 2. Planner lookup over both label styles

Add `findWorkPlanners(run, id)`: `findLabelledAgents(run, [workPlannerLabel(id)])`
plus `findLabelledAgents(run, workLabels(id, 'planner'))`, deduplicated by agent
id. `deliverToPlanner` takes a `find` function (or a precomputed list) instead
of only `labels`, so the change route passes its existing lookup unchanged and
the work route passes `findWorkPlanners`. The "exactly one" rule then applies
to the deduplicated list.

### 3. Same repository for work returns only

Add a `scope` parameter to `deliverToPlanner`: `'worktree'` (default; change
route, existing `sameDirectory`) or `'repository'` (work route). For
`'repository'`, compare the realpaths of
`git -C <dir> rev-parse --path-format=absolute --git-common-dir` for the
planner's cwd and the returning cwd. Any error or mismatch keeps the existing
reason `planner-wrong-worktree` (no new reason; the spec scenario names it).
Implement as `sameRepository(a, b, gitCommonDir = defaultGitCommonDir)` with
`gitCommonDir` injectable through options for unit tests;
`defaultGitCommonDir` uses `execFileSync('git', …)` with `expandHome`.

Rejected: trusting any cwd (would send to an unrelated repository's session);
agent-id addressing from the packet (larger, and the owner chose the simplest
route).

### 4. Auto-registration in `start --work --work-id`

In `startLifecycle`, when `work && options.workId && options.role !== 'planner'`,
after `startProblems` and before admission or placement (so a refusal starts
nothing), run `ensureWorkPlanner({ run, workId, env })`:

1. `findWorkPlanners`; on error → refuse `work-planner-not-registered`.
2. If any planner is found (including the caller), do nothing. This keeps an
   existing project planner in charge; more than one is reported later by
   `return` as `planner-ambiguous`, as today.
3. Otherwise, if `env.PASEO_AGENT_ID` is missing → refuse.
4. `run(['agent', 'update', id, '--json', '--label', workPlannerLabel(workId)])`,
   then confirm with `listLabelled`. Any failure or unconfirmed label → refuse.

The refusal uses the normal `result('refused', 'work-planner-not-registered')`,
which carries `manualHandoff`. The executor must confirm, from the test stub
and the Paseo CLI help (`paseo agent update --help`), that `--label` adds a
label and keeps the agent's others, as `markPlanner` already assumes. If it
replaces them, stop and return to planning.

The `returnToWorkPlanner` fallback start passes `role: 'planner'`, so it is
exempt and unchanged.

### 5. `mark-planner --work-id`

Remove the `mark-planner-role-conflict` check and apply
`[workPlannerLabel(workId)]` for `--work-id`. The worktree and identity checks
stay. Change `mark-planner` (no `--work-id`) is unchanged. The reason
`mark-planner-role-conflict` is no longer produced; delete it from code, tests
and docs.

## Risks / Trade-offs

- **Non-Paseo launchers now fail closed** without a registered planner. This is
  the requested behaviour; the refusal names the reason and includes the manual
  handoff.
- **Stale planner labels.** An archived planner is ignored (lookup inspects
  `Archived`). A live but unrelated planner from an earlier run keeps
  receiving returns; that is existing behaviour for `osgk-work` labels.
- **A6b may replace this code** at the v2 cutover. Accepted by the owner.

## Documentation Plan

Edit `.openspec-kit/standards/harness-workspaces.md` only:

- "Work sessions" (line 646 onward): replace the `mark-planner` sentence with
  the auto-registration rule (launcher labelled `osgk-work-planner=<id>`,
  `--role planner` exempt, existing planner kept, refusal
  `work-planner-not-registered`); describe `mark-planner --work-id` as handing
  the role to the calling session with the same label, with no role conflict;
  state that `return` finds either label style and accepts a planner in any
  worktree of the same Git repository, while the change route keeps the exact
  worktree.
- "Return to the planner" (around line 626, reasons list): note that
  `planner-wrong-worktree` for a work return means "another repository".
- Line 697 (`mark-planner` labels only the calling agent): keep; add nothing
  else.

No other documents change. Behaviour influence: this standard instructs agents
running work sessions. The live behaviour is the helper's; mechanical proof is
the unit tests (E1–E4). No live agent run is planned.

## Evidence and Acceptance Plan

All Paseo calls use the existing fake runner in `tests/session-handoff.test.mjs`.

- **E1 Auto-registration** (new test): a work start with `--work-id` and no
  planner labels the caller `osgk-work-planner=job-1`, keeps its existing
  labels, then launches; with an existing planner, labels nothing; with
  `--role planner`, labels nothing; with no `PASEO_AGENT_ID`, unconfirmed
  label, or failed lookup, refuses `work-planner-not-registered`, has
  `manualHandoff`, and issues no `run`.
- **E2 mark-planner** (update the existing test at line 2405): `--work-id`
  labels the caller `osgk-work-planner=job-1`; an executor or planner of a
  change gains the label and keeps `osgk-change`/`osgk-role`.
- **E3 Cross-worktree return** (new test): build a real temporary Git repo
  with `git init` and `git worktree add`; a planner in the main worktree
  receives a return from the linked worktree; a planner in a separate
  `git init` repo yields `planner-wrong-worktree`. Also a planner found under
  `osgk-work-planner` only, and one carrying both label styles counts once.
- **E4 Regression:** the change-route `planner-wrong-worktree` case (line 1469)
  and all existing work-return tests pass unchanged except label expectations
  named in E2.
- **E5 Suites:** `node --test tests/session-handoff.test.mjs`, the full suite
  (`node scripts/test-rules.mjs`, as `docs/testing.md` describes), `openspec validate fix-work-return-to-change-executor --strict`,
  link checks and the staged whitespace check against the merge base.

Acceptance: E1–E5 pass and results are recorded in
`openspec/changes/fix-work-return-to-change-executor/evidence.md`. No new
testing guidance is needed (a few cheap unit tests in an existing file).
