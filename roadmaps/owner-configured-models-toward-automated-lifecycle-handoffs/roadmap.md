# Owner-configured models toward automated lifecycle handoffs

## Objective and audience

Move governed work from one lifecycle session to the next with less, and
eventually no, routine owner involvement, while each session still gets the
right context and the right model. The owner sets the limits: which models each
role uses, when the agent must ask, and which decisions stay the owner's. Agents
work within those limits.

The audience is the owner, who wants fewer routine approvals, and the agents
that plan, review and deliver each item.

This file owns the strategy. [Review](review.md) records its current
assessment. Item statuses are snapshots, not lifecycle permission. Once a
change is initiated, its own artifacts and the owner's decisions in it own its
detailed plan, evidence and acceptance.

## Source direction

The owner set this direction on 2026-10-16, during Plan Review of
`configurable-recoverable-session-handoffs` (Paseo agent 426b7e76):

- "Escalation should only occur when the same issue comes up and is not
  resolved multiple times. Not for each new issue that comes up. The
  assessment should be situational."
- Escalation rules must be aligned with the recovery rules and the
  proportional review rules. Working out how they fit together belongs to the
  escalation item.
- The ultimate goal is to "reduce and even eliminate human involvement while
  preserving optimal context management and model choice".
- The handoff helper will later become effects in `cli-agent-actions`: "when
  you enter a certain lifecycle, part of that will automatically trigger the
  handoff". This roadmap proceeds separately and is woven in later.
- The owner left the order of items 2 and 3 open. During Roadmap Develop the
  owner approved the order below, deferred Windows support, and adopted the
  findings proposal into item 2.

## Items

### 1. Configurable model selection

- **Status:** In progress as the active change
  `configurable-recoverable-session-handoffs`, on branch
  `change/configurable-recoverable-session-handoffs`, in Plan Review.
- **Relationship:** The change stays standalone in its own records, by the
  owner's decision. Only this roadmap records that the change is item 1. The
  two are matched up when the change completes; this roadmap makes no edit to
  the change or its branch.
- **Outcome:** Model roles in a Kit default file with a project overlay; the
  `launch-approval` setting, starting at `always-ask`, with a project override;
  launch checks; safe retry without duplicate sessions; and a model check after
  launch. Every step up to a stronger model needs the owner's approval.
- **Next usable state:** The owner configures models once per project and
  approves launches with a short yes instead of choosing a model each time.
- **Detail:** The change's proposal, design, specifications and review
  records own the exact behavior. `never-ask` was deferred from this change to
  item 2.

### 2. Automatic escalation criteria, aligned with recovery and review depth

- **Status:** Proposed; no change initiated.
- **Outcome:** Written, checkable criteria for when an agent may step up to a
  stronger model without asking, and a real meaning for `never-ask`.
- **First part — keep accepted findings visible.** Escalation depends on
  knowing that the same problem came back unresolved. The adopted
  [preserve-accepted-findings proposal](../../improvements/archive/2026-10-16-preserve-accepted-findings-across-review-returns/improvement.md)
  closes an observed gap: an accepted Change Review finding was dropped when a
  later correction worked on a different task group, and acceptance was asked
  for anyway. Its recommendation clarifies the existing Execute handoff and
  Change Review rules so each accepted finding stays visible until it is
  resolved, rerouted with authority, or clearly pending. It adds no new record.
- **Second part — design how the rules fit together, then build it.** Start
  from the owner's rule: escalate only when the same problem comes back
  unresolved more than once, never for each new problem, and judge each case on
  its facts. Settle how it fits with:
  - the [recovery standard](../../.openspec-kit/standards/recovery.md), which
    already stops when "the same failure returns after a correction aimed at
    it" or two corrections leave it at the same point. The question is whether
    an escalation is an option at that stop before the work goes to the owner;
  - [review rigor](../../.openspec-kit/standards/review-and-response.md#calibrate-roadmap-and-plan-review-rigor)
    (Verification, Focused, Deep, Adversarial), which chooses how hard a review
    challenges the work. Rigor sets the starting model choice; on its own it is
    not a reason to escalate;
  - the [review convergence limit](../../.openspec-kit/standards/review-and-response.md#limit-repeated-correction-and-review),
    where a third correction cycle stops for an owner decision.

  The design decides what counts as "the same problem", how the agent shows its
  evidence, which tier an escalation reaches, which role and how far a trigger
  applies, and when the agent must still stop for the owner. It then defines
  `never-ask` as the owner's standing permission for escalations that meet the
  criteria.
- **Why second:** Automated handoffs are safe only once the rules say when the
  agent may step up a model and when it must stop.
- **Dependencies:** Item 1 accepted, so model roles, tiers and
  `launch-approval` exist.
- **Boundaries:** No automatic difficulty detection, no counting of unrelated
  issues, and no worker choosing its own model. The recovery and review
  standards stay the owners of their rules; this item aligns them rather than
  copying them. The first part and the design may be separate changes if that
  makes each smaller.
- **Primary real-use proof:** In real governed work, a problem that comes back
  unresolved leads to a justified escalation with the evidence shown, a new
  problem does not, and an accepted finding outside the latest task group stays
  visible until resolved.
- **Next usable state:** Under `never-ask`, the agent escalates on its own only
  when the criteria are met, and it still stops for the owner where required.

### 3. Automated lifecycle handoffs

- **Status:** Proposed; no change initiated.
- **Outcome:** At a lifecycle transition, the agent starts the next session
  itself with the right context and model. It asks the owner only where
  `launch-approval` or a protected decision still requires it.
- **Why third:** It removes the owner from routine transitions, which is safe
  only with item 2's criteria in place.
- **Dependencies:** Items 1 and 2 accepted. It reuses the existing
  [session-handoff route](../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch)
  and item 1's launch rules.
- **Relationship to `cli-agent-actions`:** This item builds and proves the
  handoff capability. The [`cli-agent-actions` roadmap](../cli-agent-actions/roadmap.md)
  later makes entering a lifecycle trigger it as an effect. This roadmap only
  records the link; neither roadmap waits for the other, and each item is owned
  by one roadmap.
- **Boundaries:** Protected-meaning decisions, human acceptance and
  publication stay with the owner unless the owner's rules say otherwise.
  Independent review stays independent. Development includes the handoffs
  item 1 left out, such as the Change Review to Change Complete handoff. No
  general scheduler or workflow engine.
- **One approval per decision point:** When a workflow asks the owner to
  approve protected meaning and the next step will start a new session, it
  asks both in one request. The request includes the launch and the proposed
  provider, model and reasoning level from item 1's configured roles, so one
  yes covers all of it. A separate question is needed only when the owner
  changes the model, or the launch needs a decision the combined request
  didn't include.
- **Primary real-use proof:** A real change moves through its lifecycle
  transitions under `never-ask`, with the owner involved only at the decisions
  that stay theirs. Each session uses the configured model and starts from the
  right context.
- **Next usable state:** Owners can let a governed change run from one session
  to the next and step in only where needed.

## Sequence and simpler alternative

Order: 1 → 2 → 3. Item 1 gives the configuration base. Item 2 settles when the
agent may step up a model and when it must stop. Item 3 removes the owner from
routine transitions.

A simpler two-item sequence would merge items 2 and 3, saving one planning
cycle. It would tie a judgment rule ("when to escalate") to an effect ("launch
without asking"); that combination took most of item 1's four Plan Review
rounds. Keeping them separate lets each be reviewed and used on its own.

## Not included

- **Windows support.** Deferred by the owner, who is not using OSGK on Windows
  for now. The [Windows Paseo workspaces and session handoffs proposal](../../improvements/features/windows-paseo-workspaces-and-session-handoffs/improvement.md)
  stays active and unchanged for later.
- Automatic difficulty detection, workers choosing their own model, and model
  routing outside the configured roles.
- Any edit to the `configurable-recoverable-session-handoffs` change or its
  branch.

## Completion and next governed action

The objective is realized when real governed changes move between lifecycle
sessions with owner involvement only at the decisions that stay theirs, using
the configured models and escalating only under item 2's criteria.

Item 1 continues in its own change. After stable roadmap review, item 2 is the
next candidate for separately authorized Change Initiate, once item 1 is
accepted. Nothing starts automatically.
