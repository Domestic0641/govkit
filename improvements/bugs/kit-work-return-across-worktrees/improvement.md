# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Work returns misreport a self-return and cannot cross worktrees
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

When a session finishes work, it uses the session-handoff `return` command
to send its report to the planner. Two problems showed up in a real project
run:

1. **A self-return is reported as `planner-busy`.** If the sending session is
   itself the only labelled planner for the work id, the helper picks the
   sender as the target. The sender is running, so the helper reports
   `planner-busy`. The real cause, that the only planner is the sender, is
   never named. The message suggests waiting and retrying, which cannot help.
2. **No return route crosses worktrees.** A session in one worktree cannot
   return a report to a planner in another worktree, and a session cannot be
   labelled planner for a worktree other than its own. The only option is a
   manual handoff.

Desired outcome: the helper names a self-return clearly, and the kit either
supports an approved cross-worktree return or states plainly that manual
handoff is the supported route, so plans check for a route before relying
on one.

## Current understanding and evidence

Source: a project consumer's change review findings (round 3, item L1). In
that run, a session in a project worktree had to report to a change executor
in a different worktree. The sender was the only session labelled
`osgk-role=planner` for its `osgk-work` id. So `return --work-id <id>`
resolved to the sender and failed with `planner-busy`. The plan had assumed
an automatic route existed and never checked.

Code, in `.openspec-kit/lib/session-handoff/paseo.mjs`:

- `deliverToPlanner` finds every non-archived agent with the planner labels.
  It never excludes the calling agent (`PASEO_AGENT_ID`), and checks
  `planner.status !== 'idle'` → `planner-busy` without first checking whether
  the planner is the sender.
- The same function refuses a planner whose cwd differs from the returning
  session's cwd (`sameDirectory` → `planner-wrong-worktree`).
- `markPlanner` refuses to label a caller whose cwd is not the given
  repository (`mark-planner-wrong-worktree`).
- `harness-workspaces.md` states that the change-planner return and the
  work-identity `return` are the only two return routes.

Limitations: seen once. Nobody has assessed whether a cross-worktree return
would weaken the worktree isolation the `sameDirectory` checks protect.

## Exploration, ideas, and options

- **Problem 1:** before the busy check, compare the matched planner's id with
  the caller's agent id and return a distinct reason such as
  `planner-is-sender`, with a test. Small and self-contained.
- **Problem 2, option (a):** an owner-approved cross-worktree return that
  names the target planner by agent id and verifies its work or change labels
  before sending.
- **Problem 2, option (b):** document manual handoff as the supported
  cross-worktree route, and require plans that depend on a return to check
  that a route exists.
- **Smallest alternative:** fix only problem 1. Rejected as the whole answer,
  because problem 2 caused the failure; problem 1 only labels it correctly.

## Recommendation and likely value

Fix problem 1 now. For problem 2, design option (a) in a later change, and
adopt option (b)'s plan-time route check either way. Value: clear failure
messages and no plans that silently rely on a route that does not exist.

## Related proposals and roadmap fit

No overlapping active packet, `improvement/` branch, or open PR was found.

- `owner-configured-models-toward-automated-lifecycle-handoffs`, item B
  (Done) built the change-planner return; both problems are gaps in that
  design. Background only.
- Item 5 (escalation ladder and inbox) would surface an unroutable report for
  the owner to relay; a partial, post-cutover fit for problem 2.
- The action-framework roadmaps are expected to replace the interim
  `paseo send` route and are the likely long-term home for problem 2. Their
  route items were not checked in detail.

Recommended: treat problem 1 as a standalone fix; decide problem 2's roadmap
placement through a separate Roadmap Develop run.

## Optional supporting material

- Detailed evidence: inline above
- Extended research: none
- References: none

## Boundaries and limitations

Not urgent for consumers: manual handoff works as a safe workaround. This
packet grants no roadmap, change, implementation or release authority.
