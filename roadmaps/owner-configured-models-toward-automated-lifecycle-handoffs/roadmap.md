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
- The owner left the order of items 2 and 3 open. During the first Roadmap
  Develop the owner approved an order, deferred Windows support, and adopted
  the findings proposal into the escalation item.

The owner revised the direction on 2026-10-16, after reviewing the planning
session of item 1 and the related improvement proposals, and confirmed the
revision below ("I approve."):

- Each workflow handoff deliberately decides what context it passes. The
  written plan, evidence and implementation are canonical; the owner is
  "pretty negative on automatically sharing context".
- Agent profiles are named by responsibility and strength, and each plan
  names the agents that plan and review it.
- `never-ask` means "never ask me": the agent routes and escalates sessions on
  its own judgment. Authority decisions are never covered by it.
- Pi-native session provenance comes before escalation and transitions, so
  they are not built on a Paseo mechanism that will be replaced. Paseo becomes
  only a display of Pi sessions, and finished sessions are closed there.
- Transitions are rolled out one by one as separate changes.
- This roadmap stays separate from `cli-agent-actions`, which mechanizes the
  work inside workflows. This roadmap mechanizes the transitions between
  sessions and reduces the owner's session management. It uses the action
  runtime that `cli-agent-actions` has delivered.

## Principles

- **Context comes from the repository.** Each session works from the written
  plan, evidence and implementation. Session context is shared only when it
  holds evidence, feedback or information not yet written into the
  repository. Execution never receives planning context, planning never
  receives execution context, and isolated review always starts fresh. Today
  the only transition that refers to its source session is approved protected
  meaning → Change Initiate, because exploration, research, discussion and
  feedback all shape the plan. A later structured action for developing
  protected meaning will replace that reference with written output.
- **Agent profiles.** One planner role at three levels: planner, deep planner
  and architect. "Architect" is only the strongest planner level; it has the
  same responsibilities and no extra authority. The Kit already has a separate
  `plan-reviewer` role for isolated plan review, delivered by
  `update-default-model-roles`; 3c decides how it fits with the planner
  levels. The worker delivers reviewed
  plans. A supervisor and an orchestrator come later. Each profile's model is a
  setting, so changing models later doesn't change plans or profile names.
- **Plans name their agents.** Each protected-meaning proposal names the
  planning agent and the review agent, chosen from the same factors that set
  review depth: complexity, risk and size. One owner yes covers the meaning,
  the agents and the launch. There is no separate "complexity mode".
- **`launch-approval` settings.**
  - `always-ask`: as delivered in item 1.
  - `ask-on-escalation`: the agents named in the plan are used without asking;
    the owner is asked before any runtime escalation. Item 1 already delivered
    it for role defaults, and it is now the Kit default; 3d extends it to
    plan-named agents and runtime escalation.
  - `never-ask`: the agent routes, launches and escalates sessions on its own
    judgment.

  No setting covers authority. Protected meaning, human acceptance,
  publication and any other authority requirement stay with the owner.
- **Transitions are actions.** Session transitions are built as actions on
  the action runtime delivered by `cli-agent-actions`. This roadmap owns them;
  that roadmap owns the runtime.

## Items

### 1. Configurable model selection

- **Status:** Done; [configurable-recoverable-session-handoffs](../../openspec/changes/archive/2026-10-16-configurable-recoverable-session-handoffs/).
- **Relationship:** The change stays standalone in its own records, by the
  owner's decision. Only this roadmap records that the change is item 1. The
  two are matched up when the change completes; this roadmap makes no edit to
  the change or its branch.
- **Outcome:** Model roles in a Kit default file with a project overlay; the
  `launch-approval` setting (`always-ask`, `ask-on-escalation` or
  `always-external`), with a project override;
  launch checks; safe retry without duplicate sessions; and a model check after
  launch. Every step up to a stronger model needs the owner's approval.
- **Next usable state:** The owner configures models once per project and
  approves launches with a short yes instead of choosing a model each time.
- **Detail:** The change's proposal, design, specifications and review
  records own the exact behavior. `never-ask` was deferred from this change to
  item 3. The standalone
  [update-default-model-roles](../../openspec/changes/archive/2026-10-16-update-default-model-roles/proposal.md)
  change later changed the Kit defaults, made `ask-on-escalation` the default
  setting, and split isolated review into `stage-1-plan-review` (new
  `plan-reviewer` role) and `stage-1-change-review`.

### 2. Pi-native session provenance

- **Status:** Proposed; no change initiated.
- **Outcome:** Pi creates each governed session itself, with an origin record
  (why it exists, which workflow and target it serves) and a link to the
  session that created it. Paseo only imports and displays these sessions.
- **Adopted proposal:** [session provenance graph](../../improvements/archive/2026-10-16-session-provenance-graph/improvement.md),
  whole. Per-session metrics reuse the
  [`cli-agent-actions` session reader](../cli-agent-actions/roadmap.md#evaluation-capability--native-session-reader-and-behaviour-evidence).
  That reader doesn't provide the packet's graph queries, lineage views or
  review-loop views; they move to Later direction, with ownership undecided.
- **Parts, each its own change:**
  - **2a. Feasibility proof.** Evidence only: create a Pi session with a
    parent link, an origin record and a first message, then import it into
    Paseo. The result chooses between Pi-native creation and the packet's
    hybrid fallback.
  - **2b. Pi-native creation for lifecycle launches.** The existing helper
    creates sessions in Pi with the origin record and parent link. Paseo
    imports them, and launch recovery is redesigned around the import. Titles
    stay as they are.
  - **2c. Paseo display.** Numbered titles and labels generated from the
    session graph. Once a transition has verified that the next session
    started, and the source session has no remaining work, the source session
    is archived in Paseo. "No remaining work" means its checkpoint is
    recorded, no question to the owner is pending, nothing it started is
    still running, and it owes no further lifecycle work, such as an expected
    return. A session that launched an isolated reviewer still owes Stage 2,
    so it stays open; the reviewer is archived once its result is collected.
    Archiving is a soft delete; the Pi session file stays.
- **Why second:** Escalation and transitions launch sessions. Building them on
  `paseo run` would mean moving them later. Session history also gives the
  evidence for "the same problem came back".
- **Dependencies:** Item 1 accepted.
- **Boundaries:** Paseo is only a display; it never becomes the record. No
  hard deletion of sessions. If 2a shows Pi-native creation won't work, the
  item uses the hybrid fallback instead of being dropped. Under the fallback,
  Paseo still creates sessions; they get origin records and parent links, but
  Paseo as display only is not yet realized. Item 2 then returns to Roadmap
  Develop for an owner decision before 2b or any later item builds on it.
- **Primary real-use proof:** Sessions of a real change are created by Pi,
  their origin and parent can be read from Pi session files alone, Paseo shows
  them with numbered titles, and handed-on sessions are archived.
- **Next usable state:** The owner can see where each session came from, and
  Paseo no longer fills up with finished sessions.

### 3. Agent profiles, review independence and escalation

- **Status:** Proposed; no change initiated.
- **Outcome:** Plans name their agents, first reviews are isolated, and the
  agent escalates only under written criteria, with a real meaning for each
  `launch-approval` setting.
- **Parts, each its own change:**
  - **3a. Keep accepted findings visible.** The adopted
    [preserve-accepted-findings proposal](../../improvements/archive/2026-10-16-preserve-accepted-findings-across-review-returns/improvement.md)
    closes an observed gap: an accepted Change Review finding was dropped when
    a later correction worked on a different task group, and acceptance was
    asked for anyway. Its recommendation clarifies the existing Execute
    handoff and Change Review rules so each accepted finding stays visible
    until it is resolved, rerouted with authority, or clearly pending. It adds
    no new record.
  - **3b. Isolated first reviews.** The first Plan Review and the first Change
    Review of every change run in a fresh, isolated session.
    [The item 1 design](../../openspec/changes/archive/2026-10-16-configurable-recoverable-session-handoffs/design.md)
    deferred this to the escalation item.
  - **3c. Plan-named agent profiles.** Planner, deep planner and architect
    build on item 1's model roles and tiers, and on the existing
    `plan-reviewer` role. Each protected-meaning proposal
    names the planning agent and the review agent, and the Change Initiate
    launch uses them. Plan Review may revise them.
  - **3d. Runtime escalation and `launch-approval`.** Start from the owner's
    rule: escalate only when the same problem comes back unresolved more than
    once, never for each new problem, and judge each case on its facts.
    Runtime escalation moves to a stronger profile than the plan named. Settle
    how it fits with:
    - the [recovery standard](../../.openspec-kit/standards/recovery.md),
      which already stops when "the same failure returns after a correction
      aimed at it" or two corrections leave it at the same point. The question
      is whether an escalation is an option at that stop before the work goes
      to the owner;
    - [review rigor](../../.openspec-kit/standards/review-and-response.md#calibrate-roadmap-and-plan-review-rigor)
      (Verification, Focused, Deep, Adversarial), which chooses how hard a
      review challenges the work. Rigor informs the plan's choice of agents;
      on its own it is not a reason to escalate;
    - the [review convergence limit](../../.openspec-kit/standards/review-and-response.md#limit-repeated-correction-and-review),
      where a third correction cycle stops for an owner decision.

    The design decides what counts as "the same problem", how the agent shows
    its evidence, how far an escalation reaches, and when the agent must still
    stop for the owner. It then extends `ask-on-escalation` to plan-named
    agents and runtime escalation, and delivers `never-ask`, as defined in the
    principles.
- **Why third:** Profiles and escalation choose which session runs the work;
  they rely on item 2 for session creation and history. 3a and 3b don't
  depend on item 2 and may run whenever there is capacity.
- **Dependencies:** Item 1 accepted. 3c and 3d need item 2. 3d needs 3a, so
  that recurrence is visible.
- **Boundaries:** No automatic difficulty detection, no counting of unrelated
  issues, and no worker choosing its own model. The recovery and review
  standards stay the owners of their rules; this item aligns them rather than
  copying them.
- **Primary real-use proof:** In real governed work, a plan names its agents
  and they are used; a first review runs isolated; a problem that comes back
  unresolved leads to a justified escalation with the evidence shown, a new
  problem does not; and an accepted finding outside the latest task group
  stays visible until resolved.
- **Next usable state:** Under `never-ask`, the plan's agents are used and the
  agent escalates on its own only when the criteria are met, still stopping
  for every authority decision.

### 4. Transition actions

- **Status:** Proposed; no change initiated.
- **Outcome:** When a workflow phase completes or hits a blocker, one
  transition action routes the work to the right next session with the right
  context, profile and approval, and archives the source session.
- **Shape:** One shared action, with one route definition per transition.
  - Shared, built once in 4a: qualify the source state, write the handoff
    packet, choose the profile, apply `launch-approval`, create the session
    through item 2, check the result, and archive the source session.
  - Each route defines: the source workflow and state it leaves and why
    (completed or blocked); the destination workflow and its plan-named
    agent; what the handoff contains, and whether it refers to the source
    session; and when the route must not run. A route that needs its own
    judgment links its procedure from the route definition.
- **Rollout, each transition its own change with real-use proof before the
  next:**
  - **4a. Plan Review stable → Change Execute** (fresh worker). Frequent, a
    clear boundary and low authority risk. This change also builds the shared
    action, and qualifies any runtime extensions, effect contracts and
    recovery proof the action needs.
  - **4b. Isolated review launch and return.** Moves today's review launch
    onto the action.
  - **4c. Execute or Change Review → planner session**, when isolation is
    required or the consequence is a planning one.
  - **4d. Change Review → Change Execute** for delivery fixes.
  - **4e. Accepted → Change Complete.**
  - **4f. Approved protected meaning → Change Initiate.** Refers to the
    source session as a whole and uses the plan-named agents approved in the
    same request.
- **One approval per decision point:** When a workflow asks the owner to
  approve protected meaning and the next step will start a new session, it
  asks both in one request. The request includes the launch and the proposed
  agents with their provider, model and reasoning level, so one yes covers all
  of it. A separate question is needed only when the owner changes the agents,
  or the launch needs a decision the combined request didn't include.
- **Why fourth, with 4a early:** Transitions are safe under `always-ask` and
  `ask-on-escalation`, so 4a can follow item 2 before item 3 and give real
  transitions to learn from. Only `never-ask` needs item 3.
- **Dependencies:** Item 2 accepted. 4b–4f need 3c and 3d; 4f launches the
  plan-named agents that 3c introduces.
- **Relationship to `cli-agent-actions`:** Transitions reuse the
  [action runtime](../cli-agent-actions/roadmap.md) that roadmap has
  delivered. That roadmap's own boundary is no model router or orchestration
  framework; transitions use plan-named agents rather than a model router.
  Its post-review-routing exclusion applies only to its retained conditional
  item 4, and bounded effects sit in its follow-on candidates; 4a qualifies what the action
  needs from the runtime. This roadmap doesn't edit `cli-agent-actions`, and
  each item is owned by one roadmap.
- **Boundaries:** Authority decisions stay with the owner under every
  setting. Independent review stays independent. Transitions outside changes,
  such as to Improvement Capture or Roadmap Develop, are not part of this
  item. No general scheduler or workflow engine.
- **Primary real-use proof:** A real change moves through its lifecycle
  transitions under `never-ask`, with the owner involved only at authority
  decisions. Each session uses the plan-named agent, starts from the context
  its route defines, and the handed-on session is archived.
- **Next usable state:** Owners can let a governed change run from one session
  to the next and step in only where their authority is needed.

## Sequence and simpler alternative

Order: 1 → 2a → 2b → 2c → 4a → 3c → 3d → 4b → 4c → 4d → 4e → 4f. 3a and 3b
may run whenever there is capacity, but 3a must be accepted before 3d.

- Provenance comes first, so nothing is built on `paseo run` and then moved.
- 4a comes early because it works under the current settings and gives real
  transitions to learn from.
- `never-ask` becomes available only after 3d.

A simpler alternative puts escalation before provenance and builds transitions
on the current helper. `never-ask` would arrive sooner, but escalation,
transitions and session records would all be reworked when session creation
moves to Pi.

## Later direction

These are recorded direction, not items:

- An orchestrator, which takes over escalation and routing judgment.
- A structured action for developing protected meaning, whose output becomes
  the Change Initiate handoff instead of the source session.
- An explorer role.
- A supervisor dispatching work units to a cheaper worker, for example Luna or
  Haiku, while today's worker models become the supervisor. This follows
  measured evaluation in
  [`cli-agent-actions` item 5](../cli-agent-actions/roadmap.md#5-deliver-reviewed-work-through-a-bounded-lower-cost-worker).
- Boards that only display state.
- Session graph views: graph queries, lineage views and review-loop views
  from the [session provenance graph](../../improvements/archive/2026-10-16-session-provenance-graph/improvement.md)
  packet. The `cli-agent-actions` session reader covers only per-session
  metrics. Ownership is undecided.

## Not included

- **Windows support.** Deferred by the owner, who is not using OSGK on Windows
  for now. The [Windows Paseo workspaces and session handoffs proposal](../../improvements/features/windows-paseo-workspaces-and-session-handoffs/improvement.md)
  stays active and unchanged for later.
- Automatic difficulty detection, workers choosing their own model, and model
  routing outside the configured profiles.
- Automatic sharing of session context beyond the principle above.
- Handoffs outside changes. A separate Improvement Capture may record them.
- Any edit to the `cli-agent-actions` roadmap or to archived changes.

## Completion and next governed action

The objective is realized when real governed changes move between lifecycle
sessions with owner involvement only at authority decisions, created and
recorded by Pi, using the plan-named agents and escalating only under item 3's
criteria.

Item 1 is accepted and archived. After stable roadmap review, 2a is the next
candidate for separately authorized Change Initiate. Nothing starts
automatically.
