# Proposal: executor-blockers-reach-planner

## Why

Change executors are returning decisions straight to the owner instead of
escalating to Plan Review. A read-only scan of Pi sessions from 2026-11-21 to
2026-11-23 found two failures:

1. **Direct owner asks.** Executors stopped and asked the owner. Examples:
   `typed-raw-dax-tables` (2026-11-23 06:06), `move-rdp-etl-storage-to-e-drive`
   (2026-11-22, the 6.4a waiver), and `slow-lane` and `shared-transform-helpers`
   (2026-11-21). Several plans say "stop and return to the owner", and the
   executor followed that wording. Among executor sessions that needed to
   escalate, the share that asked the owner rose from about 15-20% to about
   45% over 2026-11-21 to 23.
2. **Wrong command.** When the owner said "Return to planner", executors ran
   `return --work-id` (the work route) instead of
   `start --entry osgk-plan-review`. This happened in `typed-raw-dax-tables`
   (2026-11-23), which got `planner-not-found`, and in
   `catalogue-document-intake` (2026-11-22), which had no work id. The change's
   planner existed both times. The pattern began on 2026-11-17, after `return`
   reached dagster-etl with kit v2.5.0.

The accepted change-execution requirement "Execute escalates only to Plan
Review Stage 2" already forbids both failures. This change restores that
behaviour.

## Origin and roadmap trace

- **Source:** owner direction on 2026-11-23 in canonical-checkout session
  7127e1b1. The owner first asked for a DIRECT edit, then withdrew it: "I
  withdraw this . Revert and do a governed chnage". The direct edits were
  reverted with no commits, and the canonical checkout is at `main@1d78dbb70`.
- **Roadmap relationship:** standalone owner objective. No active roadmap item
  covers this work. The nearest is
  `owner-configured-models-toward-automated-lifecycle-handoffs` item B,
  "Return planning work to the change's planner". That item is Done, and this
  change fixes a defect in what it delivered. The action-framework cutover will
  later replace the helper. The owner received this disclosure and approved the
  standalone route ("Approve."). No roadmap item is created or changed.
- **Packet scan** (`improvements/`): no packet is related.
  `features/title-close-and-resume-job-workers` and the rest are unrelated and
  stay unchanged.
- **Precedent:** archived `2026-11-16-fix-work-return-to-change-executor` lets
  an executor act as a work planner. This change must keep that working. An
  executor that receives work returns is unaffected; the refusal applies only
  when an executor calls `return` and no work planner exists.

## Confirmed meaning

The owner confirmed this outcome and scope with "Approve." on 2026-11-23.

**Outcome:** when an executor hits a decision, it gets the decision to the
change's planner through `start --entry osgk-plan-review`. This holds when the
plan says to stop for, ask or return to the owner, and when the owner says
"return to planner". If an executor calls `return --work-id` and no work
planner exists (the lookup reports `planner-not-found`), the helper refuses,
names the right command, and gives the executor no owner packet to fall back
on. Exits that happen before the lookup (`launch-approval: always-external`,
`launcher-unavailable`, an invalid `--work-id`) keep their current behaviour.
In those cases only the skill paragraph and the help text apply, as in the
`catalogue-document-intake` incident, which had no work id.

**Baselines:** a skill sentence on its own would not stop the wrong command,
because agents follow `--help` and the helper's result. A helper change on its
own would not stop direct owner asks, which are the larger failure. Both are
needed. Planning guidance, an Initiate or Plan Review lint for plan wording, and
any routing redesign are deferred to the action-framework cutover. No roadmap
item or improvement packet tracks that deferral yet (Plan Review round 1, A9).

Confirmation approves these planning writes and the effect envelope below, and,
once Plan Review returns the plan stable, Change Execute.

## What Changes

- `.openspec-kit/lib/session-handoff/paseo.mjs`, `returnToWorkPlanner`: on
  `planner-not-found`, when the caller is this change's labelled executor, the
  helper refuses with reason `return-from-change-executor`, with or without
  `--approval`, and returns no manual packet. The refusal's fix names `start --entry osgk-plan-review` for a
  blocker and `start --entry osgk-change-review` for a delivery.
- `.openspec-kit/bin/session-handoff.mjs`: the `return` USAGE text says change
  executors do not use it and names the two start routes.
- `.agents/skills/osgk-change-execute/SKILL.md`, "Stop and return": one
  paragraph on reading owner-directed wording as Plan Review.
- `.openspec-kit/standards/harness-workspaces.md`: one line on the refusal.
- `tests/session-handoff.test.mjs`: tests for the refusal and the cases that
  must keep working.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-execution`: "Execute escalates only to Plan Review Stage 2" gains a
  scenario for plan or owner wording that directs a decision to the owner.
- `governed-work`: "Work sessions return to their work identity's planner"
  gains a scenario for `return` from a change executor when no work planner
  exists.

## Impact

- Kit payload: helper library, helper CLI help text, the Execute skill and one
  standard. No new dependency, label or command.
- Effect envelope: local edits and tests; one `execute:` working commit or
  more on `change/executor-blockers-reach-planner`; one live behaviour check
  run in a scratch copy under the real Pi runtime with model
  `claude-bridge/claude-sonnet-5-5`, with launchers stubbed so they log and
  refuse. No push, release, roadmap write or Windows-host action.
- Not included: cutting a kit release and upgrading dagster-etl. These are
  separate operations after Change Complete and will be asked for separately.
- The `index.mjs` comment on `handoffResult` records the one exception to its
  "complete fallback packet" rule.
