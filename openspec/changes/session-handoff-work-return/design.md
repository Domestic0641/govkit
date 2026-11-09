# Design: Return work sessions to their planner

## Context

`.openspec-kit/lib/session-handoff/paseo.mjs` already has the change-lifecycle
return route:

- `roleLabels(change, role)` gives `osgk-change=<change>` and
  `osgk-role=<role>`.
- `labelledIds` / `findRoleAgents` list and inspect agents by those labels.
- `returnToPlanner` (inside `startLifecycle`) checks exactly one live, idle,
  `pi` planner in the same worktree, applies `launch-approval`, makes one
  `paseo send` through `sendPacket`, and otherwise reports a `plannerFallback`
  reason.
- `markPlanner` labels the calling agent.

Work sessions (`start --work`) get no labels, so nothing can return to the
session that started them. This change generalizes the same mechanism to a
project-chosen work identity.

## Decisions

### D1. Work identity labels

- New flag `--work-id <id>`. Valid ids match
  `^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$`; anything else is refused before any
  Paseo command as `work-id-invalid`.
- `workLabels(id, role)` returns `osgk-work=<id>` and `osgk-role=<role>`.
- `start --work --work-id <id>` launches with `workLabels(id, role)`, where
  `role` is `--role` when given, otherwise `worker`. Without `--work-id`, a work
  session still carries no labels.
- A work session never carries `osgk-change=<change>`. So `close-source`, the
  "Source session close" lists and the change return route never see it.
- `--work-id` is refused (`option-outside-work`) on lifecycle, review and
  non-change starts.

### D2. `mark-planner --work-id <id>`

- Labels only the calling agent (`PASEO_AGENT_ID`) with
  `workLabels(id, 'planner')`, then confirms by label-filtered listing, as plain
  `mark-planner` does. The result codes are the same: `planner-marked`,
  `mark-planner-identity-missing`, `mark-planner-unknown`,
  `mark-planner-not-confirmed`, `mark-planner-outcome-unknown`.
- The work-id form needs no change branch. "Same worktree" means the agent's
  observed cwd equals the current Git top-level (`deriveTarget(cwd).repository`);
  otherwise `mark-planner-wrong-worktree`.
- If the caller is a labelled executor of the current change, it refuses with
  `mark-planner-role-conflict`, because one `osgk-role` label cannot hold both
  roles. Executors return through the existing change route instead.
- Plain `mark-planner` (no `--work-id`) is byte-for-byte unchanged in
  behaviour.
- `operation()`'s guard keeps requiring `change` for the change forms only; the
  work-id forms require `repository` and the work id.

### D3. One shared planner lookup-and-send function

Factor `returnToPlanner` into an exported module-level function:

```js
deliverToPlanner({ run, labels, cwd, approval, launchApproval, packet })
  -> { fallback: <reason> } | { status, reason, sessionId?, plannerId? }
```

- It lists agents by `labels` (generalized `labelledIds(run, labels)` and
  `findLabelledAgents(run, labels)`), then applies the existing checks in the
  existing order: `planner-lookup-failed`, `planner-not-found`,
  `planner-ambiguous`, `planner-provider-mismatch`, `planner-wrong-worktree`,
  `planner-busy`.
- `always-ask` without owner words gives `refused`/`launch-confirmation-required`
  with `plannerId`.
- It sends once through `sendPacket`. A thrown send gives
  `ambiguous`/`return-send-failed-no-retry`; success gives
  `returned`/`packet-delivered-to-planner`.
- The change route calls it with `roleLabels(change, 'planner')` and composes
  its packet exactly as today. `findRoleAgents` and `labelledIds(run, change,
  role)` remain as thin wrappers so existing callers and tests keep their
  meaning.
- The `always-external` check stays with each caller, where it already sits.

### D4. `return --work-id <id> --packet-file <f> [--approval "<owner words>"]`

A new Paseo operation, `returnToWorkPlanner`, routed from `index.mjs`.
`manual` reports `manual-unsupported` with the packet, as for `mark-planner`.

1. Guard: Linux and the local Paseo host only, like every Paseo operation.
   `--work-id` valid and `--packet-file` readable and non-empty; otherwise
   `refused` with `problems` before any Paseo command.
2. Compose the return packet from fields (no free packet text is sent as-is):
   - header: `Work return for <id>: <approval words, or "no launch approval
     needed under <setting>">, from <cwd>` plus the returning agent
     (`PASEO_AGENT_ID` when set), and the sentence: "This is a work return to
     this work identity's planner, not a lifecycle handoff. Verify your
     placement, then continue under your own Governance frame; this return
     grants no new authority."
   - `## Returned result (written by the returning session)` with the file
     text verbatim.
   - `## Source session` from `readSourceSession`, as other packets do.
3. `launch-approval = always-external`: no send and no launch; `fallback` /
   `launch-approval-always-external` with `manualHandoff`.
4. Otherwise call `deliverToPlanner` with `workLabels(id, 'planner')` and
   `cwd` = current Git top-level. Return its finished result unchanged.
5. On a `fallback` reason, start a fresh planner for this identity through the
   existing work-launch path (`startLifecycle` with `work: true`,
   `workId: id`, `role: 'planner'`, `workspace: <current top-level>`, the
   packet body as the task, `taskSource: 'agent'`). This reuses memory
   admission, pair resolution, placement (`placeNamed`), title, identity check
   and detach. The result carries `plannerFallback: <reason>`.
   - Without `--approval`, the fresh launch is not attempted: `fallback` /
     the reason, with `manualHandoff`, because every work launch needs owner
     words.
   - If role `planner` has no default tier in the merged profile, the launch
     is refused through the existing `model-choice-required` problem and the
     manual packet is returned.
6. No waiting, polling, retry, queue or stored state. A busy planner is a
   fallback, not a wait.

### D5. Project roles

`--role` already resolves any role with a default tier in the merged profile
(kit, host, project `.osgk/model-roles.yaml`, change). A project overlay may
define `planner`, `reviewer` and `worker` with `workflows: []`. This change
adds a test proving that path and documentation naming it; it adds no new
configuration key. dagster-etl's model pairs (planner Opus low, reviewer Opus
low, worker Sonnet low) belong in dagster-etl's overlay.

### D6. Documentation

In `.openspec-kit/standards/harness-workspaces.md`:

- *Return to the planner*: add a paragraph "Work sessions" describing D1–D4:
  the labels, `mark-planner --work-id`, `return`, the shared safeguards and
  fallback reasons, and that the route is the same mechanism keyed by work
  identity.
- *Work transitions inside a stage*: add `--work-id <id>` to the command and
  one sentence on project roles from `.osgk/model-roles.yaml`.
- Operations paragraph: add `return` to the exposed Paseo operations and keep
  the not-a-scheduler sentence.
- The `paseo send` sentence becomes "the helper's return routes (to a change's
  planner, or to a work identity's planner)".

In `.openspec-kit/bin/session-handoff.mjs`, extend `USAGE` with
`start --work ... [--work-id <id>]`, `mark-planner [--work-id <id>]` and the
`return` form.

`docs/testing.md`'s `session-handoff` row changes only if its scope wording no
longer covers the new cases; add "work-identity labels and return" if needed.

## Effect envelope

- Repository writes: the files in proposal § Impact, plus this change's
  `evidence.md`.
- Local Paseo effects during E5 only: start, label, send to and archive
  throwaway sessions created by E5 in this change's worktree. No other
  session is addressed. No push, publication, or Windows host action.

## Evidence and Acceptance Plan

- **E1 — Unit tests** in `tests/session-handoff.test.mjs`, with the existing
  injected `run` fake:
  - `start --work --work-id` labels `osgk-work`/`osgk-role` (default `worker`,
    and `--role reviewer`); without `--work-id`, no labels; `--work-id` on a
    lifecycle start and an invalid id are refused before any Paseo command.
  - `mark-planner --work-id`: labels the caller; wrong worktree refused;
    labelled change executor refused with `mark-planner-role-conflict`; works
    off a change branch.
  - `return`: `returned` with one send and no launch; each fallback reason
    (`planner-not-found`, `planner-ambiguous`, `planner-busy`,
    `planner-wrong-worktree`, `planner-provider-mismatch`,
    `planner-lookup-failed`) launches one fresh `planner`-labelled work session
    with `plannerFallback`; fallback without `--approval` launches nothing and
    returns `manualHandoff`; `always-external` sends nothing; `always-ask`
    without approval is refused; a failed send is `ambiguous` with no retry;
    the packet carries the returned-result heading and the source session.
  - A project overlay with `planner`/`reviewer`/`worker` and `workflows: []`
    resolves through `--role`.
- **E2 — Unchanged behaviour:** all existing session-handoff tests pass
  unmodified, except mechanical edits to shared helpers that do not change any
  assertion. Any changed assertion returns to planning.
- **E3 — Full suite** (`npm test` or the repository's test command) and
  `openspec validate session-handoff-work-return --strict`.
- **E4 — Documentation check:** the standard and `USAGE` name `--work-id`,
  `mark-planner --work-id` and `return`; the `paseo send` restriction names
  both routes; no other rule text changes. Classification: the standard is
  agent-facing; the new paragraph adds a route and preserves existing claims.
  E5 is the live behaviour check for the added route; E1/E2 are the
  mechanical proof that the preserved claims still hold.
- **E5 — Live check on this host's local Paseo (owner-approved, bounded):**
  run from this change's worktree with the implemented helper, using a cheap
  pair (for example `claude-bridge/claude-haiku-5-5`, low) and a work id
  `osgk-live-<timestamp>`:
  1. `start --work --work-id <id> --model <cheap> --thinking low` with a task
     telling the session to run `mark-planner --work-id <id>` and then stop
     (stay idle). `mark-planner` replaces its `osgk-role=worker` label with
     `osgk-role=planner`. Confirm `planner-marked` and that `paseo ls --label
     osgk-work=<id> --label osgk-role=planner` lists exactly it.
  2. From the executor session, write a short packet file and run
     `return --work-id <id> --packet-file <f>`. Expect `returned`; confirm the
     packet text appears as a new turn in the planner session (inspect or
     logs).
  3. Fallback: archive the planner, then run the same `return` without
     `--approval`. Expect `fallback`, `plannerFallback: planner-not-found`,
     `manualHandoff` present, and no new session.
  4. Archive every session E5 created; confirm none remain live.
  Record commands, outputs and session ids in `evidence.md`. A failure is
  recorded as such; it is not retried by changing the scenario.

## Risks / Trade-offs

- **Cutover migration:** the action-framework cutover will replace the
  `paseo send` route; this adds one more consumer to migrate. Owner accepted.
- **Label collisions:** two projects using the same work id in the same
  worktree would collide; the "same worktree" check and `planner-ambiguous`
  make this a fallback, not a misdelivery.
- **Refactor risk:** factoring `returnToPlanner` could change the change route.
  E2 guards this.

## Documentation Plan

| Target | Change | Task |
| --- | --- | --- |
| `.openspec-kit/standards/harness-workspaces.md` | D6 paragraphs | 3.1 |
| `.openspec-kit/bin/session-handoff.mjs` `USAGE` | D6 forms | 3.2 |
| `docs/testing.md` session-handoff row | only if scope wording no longer covers the cases | 3.3 |

No skill text changes: `osgk-change-initiate` keeps plain `mark-planner`.
