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

### 1. A per-id planner label: `osgk-work-planner-<id>=yes`

Paseo labels are key=value pairs and `paseo agent update --label` adds or
*sets* a label, so a second value for the same key replaces the first. A fixed
key such as `osgk-work-planner=<id>` would let a session be planner for only
one work id, and each new launch would silently drop the earlier id. So the
work id goes in the key: add
`export const workPlannerLabel = id => \`osgk-work-planner-${id}=yes\``.
One session can then hold planner labels for several ids, alongside
`osgk-change` and `osgk-role`. `closableRole` and the change route never read
it, so `close-source` and change returns are unaffected. Work ids already
match `[A-Za-z0-9._-]`, which task 1.4 confirms Paseo accepts in a label key.

Rejected: relabelling the executor `osgk-role=planner` (breaks `close-source`
and change returns); a fixed-key label (one id per session, silent
overwrite).

### 2. Planner lookup over both label styles, limited to the repository

Add `findWorkPlanners(run, id, repositoryCwd, gitCommonDir)`: the agents from
`findLabelledAgents(run, [workPlannerLabel(id)])` plus
`findLabelledAgents(run, workLabels(id, 'planner'))`, deduplicated by agent
id, then **filtered to agents whose cwd is in the same Git repository as
`repositoryCwd`** (Decision 3). Filtering happens before counting, so a
planner with the same work id in another repository is ignored rather than
causing `planner-ambiguous`.

`deliverToPlanner` takes a `find` function instead of only `labels`. The change
route passes its existing lookup and keeps the exact-worktree check
(`sameDirectory`, `planner-wrong-worktree`). The work route passes
`findWorkPlanners` filtered to the returning cwd's repository and needs no
further directory check. The "exactly one" rule applies to the filtered list.
A work planner in another repository is therefore reported as
`planner-not-found`; `planner-wrong-worktree` is no longer produced by the
work route.

### 3. Same repository by Git common directory

Add `sameRepository(a, b, gitCommonDir = defaultGitCommonDir)`.
`defaultGitCommonDir(dir)` runs `git -C <dir> rev-parse --git-common-dir`
(no `--path-format`, which needs Git 2.31+), resolves a relative result
against `dir`, and returns its `realpath`. Two directories are the same
repository when both resolve and the results are equal. Any error means "not
the same repository". `gitCommonDir` is injectable through options for unit
tests; `expandHome` applies to agent cwds.

Rejected: trusting any cwd (would send to an unrelated repository's session);
agent-id addressing from the packet (lets a worker name any agent as target).

### 4. Auto-registration in `start --work --work-id`

In `startLifecycle`, when `work && options.workId && options.role !== 'planner'`,
run `ensureWorkPlanner` **after placement, admission and model selection,
immediately before `launchSession`**, so a start refused for any other reason
leaves no label. With `target` the placed workspace cwd:

1. `findWorkPlanners(run, workId, target)`; on error → refuse.
2. If any planner is found (including the caller), label nothing. This keeps
   an existing project planner in charge; more than one is reported later by
   `return` as `planner-ambiguous`, as today.
3. Otherwise refuse when `env.PASEO_AGENT_ID` is missing, when the caller
   cannot be inspected, or when the caller's cwd is not in the same Git
   repository as `target` (a return from there could never reach it).
4. `run(['agent', 'update', id, '--json', '--label', workPlannerLabel(workId)])`,
   then confirm with `listLabelled`. Any failure or unconfirmed label → refuse.

Every refusal is `result('refused', 'work-planner-not-registered')`, which
carries `manualHandoff`, and starts nothing. The `returnToWorkPlanner`
fallback start passes `role: 'planner'`, so it is exempt and unchanged.

### 5. `mark-planner --work-id`

Remove the `mark-planner-role-conflict` check and apply
`[workPlannerLabel(workId)]` for `--work-id`. The worktree and identity checks
stay. Change `mark-planner` (no `--work-id`) is unchanged. The reason
`mark-planner-role-conflict` is no longer produced; delete it from code, tests
and docs.

### 6. Test stub models label replacement

Change the fake runner's `agent update` handler
(`tests/session-handoff.test.mjs`, around line 1377) to set labels by key:
a new `key=value` replaces any existing label with the same key. This makes
the tests able to catch a same-key overwrite. Its `ls --label` filter must
keep matching on the full `key=value` pair.

## Risks / Trade-offs

- **Non-Paseo launchers now fail closed** without a registered planner. This is
  the requested behaviour; the refusal names the reason and includes the manual
  handoff.
- **Labels accumulate.** A session keeps one label per work id it launched;
  nothing removes them. They are inert once the work is done, and archived
  sessions are ignored.
- **Stale planner labels.** An archived planner is ignored (lookup inspects
  `Archived`). A live but unrelated planner from an earlier run keeps
  receiving returns; that is existing behaviour for `osgk-work` labels.
- **A6b may replace this code** at the v2 cutover. Accepted by the owner.

## Documentation Plan

Edit `.openspec-kit/standards/harness-workspaces.md` only:

- "Work sessions" (line 646 onward): replace the `mark-planner` sentence with
  the auto-registration rule (launcher labelled `osgk-work-planner-<id>=yes`,
  `--role planner` exempt, existing planner kept, refusal
  `work-planner-not-registered`, including a launcher outside the target's
  repository); state that the launching session, including a change
  executor, is the planner and must end its turn after launching and wait for
  the return, under the existing consumer contract; describe
  `mark-planner --work-id` as adding the calling session as a planner with
  the same label, with no role conflict; state that it does not remove other
  planners, so marking a second session for an id that already has a
  registered planner (for example the launcher) makes returns
  `planner-ambiguous`, and that a session which should receive the return
  should be the one that launches the work, or mark itself before any launch;
  state that `return` finds either label style and accepts a planner in any
  worktree of the same Git repository, while the change route keeps the exact
  worktree.
- "Return to the planner" (around line 626, reasons list): keep
  `planner-wrong-worktree` as a change-route reason only.
- Line 697 (`mark-planner` labels only the calling agent): keep; add nothing
  else.

No other documents change. Behaviour influence: this standard instructs agents
running work sessions. The live behaviour is the helper's; mechanical proof is
the unit tests (E1–E4). No live agent run is planned.

## Evidence and Acceptance Plan

All Paseo calls use the existing fake runner in `tests/session-handoff.test.mjs`.

- **E1 Auto-registration** (new test): a work start with `--work-id` and no
  planner labels the caller `osgk-work-planner-job-1=yes`, keeps its existing
  labels, then launches; a second start for `job-2` from the same caller adds
  `osgk-work-planner-job-2=yes` and keeps the `job-1` label; with an existing
  planner in the same repository, labels nothing; with `--role planner`,
  labels nothing; with no `PASEO_AGENT_ID`, a caller outside the target's
  repository, an unconfirmed label, a failed lookup, or a refusal from
  placement or admission (no label written), refuses `work-planner-not-registered`, has
  `manualHandoff`, and issues no `run`.
- **E2 mark-planner** (update the existing test at line 2405): `--work-id`
  labels the caller `osgk-work-planner-job-1=yes`; an executor or planner of a
  change gains the label and keeps `osgk-change`/`osgk-role`.
- **E3 Cross-worktree return** (new test): build a real temporary Git repo
  with `git init` and `git worktree add`; a planner in the main worktree
  receives a return from the linked worktree; a planner in a separate
  `git init` repo is ignored (`planner-not-found`), and one there with the
  same id does not make a planner here ambiguous. Also a planner found under
  the new label only, and one carrying both label styles counts once.
- **E4 Regression:** the stub change (Decision 6) keeps all existing tests
  passing. The temporary `world()` directories are not Git repositories, so
  `returnOptions` and the work-start helpers pass a `gitCommonDir` stub that
  maps the workspace to one repository and `elsewhere` to another. The
  change-route `planner-wrong-worktree` case (line 1469) passes unchanged.
  Two existing work-return expectations change, and only these: the E2 label
  expectations, and the work-route case at line 2459 (planner in
  `elsewhere`), which now behaves as `planner-not-found` (manual handoff
  without `--approval`; one fresh planner with it), because a planner in
  another repository is not this work's planner.
- **E5 Suites:** `node --test tests/session-handoff.test.mjs`, the full suite
  (`node scripts/test-rules.mjs`, as `docs/testing.md` describes), `openspec validate fix-work-return-to-change-executor --strict`,
  link checks and the staged whitespace check against the merge base.

Acceptance: E1–E5 pass and results are recorded in
`openspec/changes/fix-work-return-to-change-executor/evidence.md`. No new
testing guidance is needed (a few cheap unit tests in an existing file).
