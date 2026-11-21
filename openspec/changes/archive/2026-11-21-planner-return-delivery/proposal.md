# Proposal: planner-return-delivery

## Why

In the dagster-etl change `arbor-dax-column-migration` (2026-11-16 to
2026-11-21), work returns often did not reach the planner. `return --work-id`
fell back with `planner-not-found` once, `planner-ambiguous` about ten times
and `planner-busy` during one batch. The owner then relayed results by hand
("Worker done", "Review is done"). About 20 owner messages in the main planner
sessions were status pings.

The causes are in `.openspec-kit/lib/session-handoff/paseo.mjs`:

1. **Busy means fallback.** `deliverToPlanner` sends once, and only to an idle
   planner. A planner that is mid-turn makes the work route return a manual
   handoff, and makes the change route (an executor starting Plan Review or
   Change Review) launch a fresh planner session.
2. **A second planner is easy to add.** `mark-planner --work-id` adds a planner
   label without checking for an existing one, and `start --work --work-id`
   launches when several planners are registered. Every later return is then
   `planner-ambiguous`.
3. **A self-return is misreported.** When the sender is the only planner, the
   helper reports `planner-busy`, which suggests waiting. Waiting cannot help.

## Origin and roadmap trace

- **Source:** owner direction 2026-11-21 in the dagster-etl
  `arbor-dax-column-migration` review session: "can you immediately start ...
  the planner return delivery" (item 7 of the accepted review
  recommendations).
- **Roadmap relationship:** standalone owner objective. The owner received an
  informed disclosure and approved it with "Approve" (2026-11-21). The
  disclosure said:
  - no roadmap item covers this. Item B of
    `owner-configured-models-toward-automated-lifecycle-handoffs` (the return
    to the planner) is Done, and its item 5 (escalation ladder and inbox) is
    about something else;
  - the work conflicts with `action-framework-conversion` design A6b,
    decision D1. D1 says a return to a planner that can't take it "is left in
    the records, not delivered". That design is not normative and governs
    nothing yet. When the action framework is built, D1 must be revisited to
    keep or replace this behaviour;
  - no roadmap is written. The D1 conflict is not recorded in that roadmap
    until a Roadmap Develop run takes it up.
- **Packet scan** (`improvements/`):
  - [`bugs/kit-work-return-across-worktrees`](../../../../improvements/archive/2026-11-21-kit-work-return-across-worktrees/improvement.md):
    **fully used**. Its self-return problem is item 2 below. Archived as
    adopted in this checkpoint. Known stale references, left unchanged
    because this change writes no roadmap or other packet:
    `roadmaps/action-framework-conversion/roadmap.md` line 738 links the old
    active path, and that link now breaks; plain-text mentions remain in the
    roadmap workspace, `openspec-kit2/framework.md` and
    `features/title-close-and-resume-job-workers`. A later Roadmap Develop run
    owns the roadmap link.
  - `features/title-close-and-resume-job-workers`: related (work sessions),
    not used; unchanged.
  - `bugs/persist-isolated-review-results`: unrelated; unchanged.
- **Related finding, split off:** during this planning the owner asked why
  native bash commands end with `osgk-native-timeout` when no timeout was
  set. The cause is `pi-claude-bridge`, which applies a 120 s default. The
  owner approved a separate change, `bash-timeout-diagnostics`, for it. This
  change includes none of that work.
- **Overlap:** `bash-timeout-diagnostics` edits
  `.openspec-kit/pi/package/extensions/index.ts`; this change does not edit
  it. No other active change edits `session-handoff` files.

## Confirmed meaning

The owner confirmed this with "Approve" (2026-11-21):

1. **Delivery when the planner is next idle.** When exactly one planner is
   found and it is busy, the helper starts a small detached process and
   reports `queued`. That process waits until the planner is idle
   (`paseo wait`, default limit 24 hours). It then checks again that the same
   single `pi` planner is still there and idle, and sends once. It writes the
   final result to a result file whose path is reported. If the wait times
   out or the second check fails, the file holds the fallback reason and the
   manual handoff. This applies to the work route and the change route. On
   the change route it replaces the fresh-planner launch for a busy planner.
2. **Self-return named.** If the only planner is the sender, the helper reports
   `planner-is-sender`, not `planner-busy`.
3. **Exactly one planner at work launch.** `start --work --work-id` refuses
   with `work-planner-ambiguous` and names the planner ids when more than one
   is registered. With none registered, it labels the caller as today, and
   refuses as today if it can't. `mark-planner --work-id` refuses when another
   live planner already exists. With `--replace`, it moves the role: it labels
   the caller, then removes the registration from the others.
4. **Documentation and spec.** Update "Return to the planner" and "Work
   sessions" in `.openspec-kit/standards/harness-workspaces.md`. That includes
   the consumer contract, which today says "a busy planner is a reported
   fallback, never a wait". Add the matching spec delta.

**Plan Review correction, confirmed by the owner with "Appprve" (2026-11-21)**
(round 1 Q1 and Q2 in [`plan-review.md`](plan-review.md)):

- **Q1.** Only one queued return at a time is delivered to a given planner,
  under a lock per planner. A waiter that finds the planner busy again waits
  again, within the same 24 h limit. Each return is still sent at most once.
  This replaces "checks again ... and sends once" for that case.
- **Q2.** When a queued change-route return fails, the waiter launches a fresh
  planner, as a busy planner does today. A work-route `queued` result includes
  the result-file path, and the sender includes that path in its final report
  to the owner. Nothing new is sent to any session.

Confirmation covers these plan files, the adopted packet archive, Plan Review,
and then Change Execute once the plan is stable. The live check is part of
execution.

**Baselines and reductions (as confirmed):**

- **Smallest complete outcome:** the two outcomes the owner named (a return is
  delivered once the planner is idle; a launch needs exactly one planner), plus
  the self-return fix, which is in the same function.
- **Rejected:** blocking the sender in `paseo wait`. It holds the sender's turn
  and memory open for hours, and the return is lost if that session stops.
- **Rejected:** sending to a busy agent. What Paseo does with a message to a
  running agent is unverified, and it might interrupt the turn.
- **Rejected:** a queue service or inbox. That belongs to roadmap item 5.
- **Not in scope:** stopping two workers from running at once. The owner did not
  ask for it.
- **Already fixed:** a worker with no registered planner was fixed by
  `fix-work-return-to-change-executor`. A regression test confirms it.
- **Retained complexity:** `--replace`. Without it, moving the planner role
  still needs `close-source` or manual label edits.

## What Changes

- `deliverToPlanner` gains a self-return check and a deferred-delivery path for
  a busy single planner, shared by both routes.
- Waiter state lives in a per-user state directory, not `/tmp`.
- A new detached waiter module performs the wait, recheck, single send and
  result-file write.
- `start --work --work-id` refuses an ambiguous planner registration.
- `mark-planner --work-id` refuses a second planner and accepts `--replace`.
- The standard and the `governed-work` spec describe the new behaviour.

## Boundaries and non-goals

- No prevention of concurrent workers.
- No inbox, queue service or persistent registry. Each waiter handles one
  return.
- The sender never blocks in a wait, and nothing is sent to a busy agent.
- `planner-ambiguous`, `planner-not-found`, `planner-wrong-worktree`,
  `planner-provider-mismatch` and `planner-lookup-failed` keep their current
  results.
- No Windows host actions and no roadmap writes.

## Impact

- Code: `.openspec-kit/lib/session-handoff/paseo.mjs`, a new
  `.openspec-kit/lib/session-handoff/deferred-return.mjs`, the CLI option
  parsing in `.openspec-kit/bin/session-handoff.mjs` (`--replace`).
- Tests: `tests/session-handoff.test.mjs`.
- Documentation: `.openspec-kit/standards/harness-workspaces.md`.
- Spec: `openspec/specs/governed-work/spec.md` (delta in this change).
- Consumers: the documented consumer contract changes. A busy planner now
  receives the return once it is idle.
