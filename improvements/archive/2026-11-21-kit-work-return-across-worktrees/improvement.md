# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Work returns misreport a self-return
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

When a session finishes work, it uses the session-handoff `return` command
to send its report to the planner. If the sending session is itself the only
registered planner for the work id, the helper picks the sender as the target.
The sender is running, so the helper reports `planner-busy`. The real cause,
that the only planner is the sender, is never named, and the message suggests
waiting and retrying, which cannot help.

Desired outcome: the helper names a self-return clearly.

## Taken on elsewhere

- Change `fix-work-return-to-change-executor` took on the original problem 2
  (no work return across worktrees): the launching session registers as the
  work planner, and a work return reaches a planner in any worktree of the same
  Git repository. This packet now describes only the self-return problem.

## Current understanding and evidence

Source: a project consumer's change review findings (round 3, item L1). The
sender was the only session labelled planner for its `osgk-work` id, so
`return --work-id <id>` resolved to the sender and failed with `planner-busy`.

Code, in `.openspec-kit/lib/session-handoff/paseo.mjs`: `deliverToPlanner`
finds every non-archived agent with the planner labels. It never excludes the
calling agent (`PASEO_AGENT_ID`), and checks `planner.status !== 'idle'` →
`planner-busy` without first checking whether the planner is the sender.

Limitations: seen once.

## Exploration, ideas, and options

- Before the busy check, compare the matched planner's id with the caller's
  agent id and return a distinct reason such as `planner-is-sender`, with a
  test. Small and self-contained.

## Recommendation and likely value

Fix it as a small standalone change. Value: a clear failure message instead of
a misleading wait-and-retry suggestion.

## Related proposals and roadmap fit

- `owner-configured-models-toward-automated-lifecycle-handoffs`, item B
  (Done) built the change-planner return. Background only.
- The action-framework roadmaps are expected to replace the interim return
  route.

## Optional supporting material

- Detailed evidence: inline above
- Extended research: none
- References: none

## Boundaries and limitations

Not urgent for consumers: manual handoff works as a safe workaround. This
packet grants no roadmap, change, implementation or release authority.
