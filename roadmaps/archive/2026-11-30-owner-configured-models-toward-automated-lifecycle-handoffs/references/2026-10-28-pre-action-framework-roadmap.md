# Owner-configured models toward automated lifecycle handoffs

> **Preserved text.** This is the complete roadmap as published at `main@345a444f`, kept on 28 October 2026 when the roadmap was revised for the action framework. Its pending statements describe that time, not current strategy. Only relative link destinations were adjusted for this location. The current strategy is in [roadmap.md](../roadmap.md).

## Objective and audience

Move governed work from one lifecycle session to the next with less, and
eventually no, routine owner involvement, while each session still gets the
right context and the right model. The owner sets the limits: which models each
role uses, when the agent must ask, and which decisions stay the owner's. Agents
work within those limits.

The audience is the owner, who wants fewer routine approvals, and the agents
that plan, review and deliver each item.

This file owns the strategy. [Review](../review.md) records its current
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

The owner set the review routing direction on 2026-10-16, after a Change
Review session launched to review a delivery stopped to ask for approval to
start a second session for the same Stage 1 review. The owner confirmed the
revision of item 3b below ("Yes"):

- One review should not take two new sessions. "The whole purpose of the
  isolated context is that the agent starts a new session with isolated
  context", so the session doing an isolated review needs no further
  separation from its own Stage 1.
- "The review process should be proportional to what is being reviewed": a
  small change is reviewed in the same context, a large change in a fresh one.
- "I think it's more convenient if we just don't go back to old sessions."
  Sessions get their context from the repository and their handoff input, and
  only exceptionally a reference to an earlier session log.
- "The person who comes up with" a plan, plan change or recommendation "should
  write it".
- Code fixes after an isolated review go to a new execution context; they
  "shouldn't stay in the planning context just because the model is too high".
- "If I ask for a review, it should always start in a fresh session. But if I
  give feedback, that gets routed to stage two review, then it stays in the
  same session."
- The owner later refined this by coverage: "If the request is general and
  the coverage is total, then that's isolated. If it's a question on a
  particular area, then there can be an assessment." Deep and Adversarial
  rigor "should probably always be fresh context", and a bounded Focused
  review may stay in the same context.
- Model profiles are not tied to lifecycle phases: "the roles themselves
  could be used for any life cycle phase."
- These rules go in place now, before transition mechanics are built on them.

The owner revised the direction on 2026-10-23, after the host repeatedly ran
out of memory and many escalation rounds each started a fresh planner
session, and confirmed the revision below ("approve."):

- "Each persona should have separate context. Execution vs planning.
  Execution can start fresh each time but planning persona by default should
  have long context." Planning work for a change, including escalations from
  Execute, goes back to that change's original planning session instead of a
  new one. This replaces "I think it's more convenient if we just don't go
  back to old sessions" for planning sessions only.
- New sessions must not push the host beyond its memory capacity.
- The owner chose an interim return route through `paseo send` now (option
  b), accepting that it will be replaced later.
- "I want the minimum necessary sequence." Pi-native session work is
  deferred until the action framework in the separate `osgk-design`
  workspace is planned, because that framework redesigns agent profiles,
  context transitions, delegation and routing.

## Principles


- **Context comes from the repository.** Each session works from the written
  plan, evidence and implementation. Session context is shared only when it
  holds evidence, feedback or information not yet written into the
  repository. Execution never receives planning context, planning never
  receives execution context, and isolated review always starts fresh. Today
  the only transition that refers to its source session is approved protected
  meaning → Change Initiate, because exploration, research, discussion and
  feedback all shape the plan; item B adds the return of planning work to the
  change's existing planning session. A later structured action for
  developing protected meaning will replace that reference with written
  output.
- **Separate context for each persona (2026-10-23).** Each change has one
  long-lived planning session. Initiate, same-context Plan Review, Change
  Update, escalations from Execute and planning problems found in Change
  Review return to it by default, carrying a written handoff; the repository
  stays the record. A fresh planner is used only when that session is gone,
  its context is near the model's limit, or the owner asks for one. The
  planning session is closed (archived in Paseo) when the change completes or
  is abandoned. Each new Execute run starts fresh; fixes after a same-context
  Change Review continue in that run. Planner and executor never share a
  session, and isolated review still starts fresh. For planning sessions,
  this principle governs any retained text below that routes planning work,
  including Change Update, to a fresh session or to a review session.
- **Sessions fit the host.** A session launch must not push the host beyond
  its memory capacity, and a session that has handed off with no remaining
  work is closed (archived in Paseo).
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

## Accepted standalone delivery

[Autonomous recovery and plan-scoped effect grants](../../../../openspec/changes/archive/2026-10-20-autonomous-recovery-and-plan-scoped-effect-grants)
was accepted and integrated at `main@333863b1`. It remains a standalone change,
not a completed roadmap item. Confirmed plans now grant their bounded effect
envelopes and execution after stable Plan Review; Execute recovers within
those limits and escalates to Plan Review, which alone returns unresolved
planning decisions to the owner. Approved lifecycle transitions supply launch
provenance under the configured policy without a redundant launch question.
Human acceptance, completion and other authority boundaries remain separate.

The evidence establishes instruction fidelity and one model's prompted
launch-policy decisions, not reliable live compliance or a measured reduction
in owner involvement. The conditional replay is not a net-benefit measurement.
Stronger-model escalation, plan-named profiles and 3b's replacement review
routing were not delivered. Those future items must build on the accepted
recovery and launch rules rather than reintroduce routine approvals.

[Review isolation and round-limit enforcement](../../../../openspec/changes/archive/2026-10-21-enforce-review-isolation-and-round-limit)
was accepted and integrated at `main@5fcccfc5`. This standalone change enforces
current review routing: the helper refuses isolated review for bounded
coverage and requires an owner decision for rounds above 3. It does not
complete item 3b. Live observations support the tested scenarios, not reliable
compliance across other models or production conditions.

## Current sequence (2026-10-23)

The minimum sequence is **A → B**. Item 3a remains optional and independent.
Items 2, 3c, 3d and 4 are deferred until the `osgk-design` action framework
is planned; that design then decides how much of them remains and in what
form. 3b stays indefinitely deferred; where its rules or scenarios route
planning work elsewhere, the persona principle above governs planning
sessions.

### A. Memory-aware session admission

- **Status:** Done; [session-memory-admission](../../../../openspec/changes/archive/2026-10-23-session-memory-admission).
- **Outcome:** The session-launch helper refuses a new session when
  available memory minus the expected cost of one session falls below a
  reserve, when memory pressure is high, or when the concurrent-session cap is
  reached. Thresholds are configurable, and long-lived planners count against
  them. A refusal gives a clear reason and the manual handoff, which the owner
  or agent retries later. A session that has handed off and has no remaining
  work, as item 2c defines it, is closed (archived in Paseo); a planner
  awaiting an expected return is kept open.
- **Open assumption:** Archiving in Paseo ends the session's process and
  returns its memory. The change verifies this; if it does not, it closes the
  session by the means that does.
- **Why first:** Repeated out-of-memory restarts of the host are the most
  urgent harm, and this item depends on nothing else.
- **Boundaries:** Linux hosts only; elsewhere the check is skipped and the
  launch says so. Only launches through the Kit are gated; a check inside the
  Paseo daemon is a separate upstream matter. No scheduler or queue service.
  Host operating-system settings (swap, out-of-memory killer, service limits)
  are host administration, not this item.
- **Primary real-use proof:** On this host, a launch is refused with the
  reason shown when memory is short and proceeds when it is not, and a
  handed-off session is closed with its memory shown returned to the host.
- **Next usable state:** Kit launches no longer start a session that would
  take available memory below the configured reserve or exceed the session
  cap.

### B. Return planning work to the change's planner

- **Status:** Done; [return-planning-to-planner](../../../../openspec/changes/archive/2026-10-24-return-planning-to-planner).
- **Outcome:** Change Initiate records the change's planning session. An
  escalation from Execute, or a planning problem found in Change Review, is
  delivered to that session through `paseo send` with a written handoff,
  instead of launching a fresh planner. The fallback is a fresh planner when
  the session is gone, its context is near the model's limit, or the owner
  asks. After the plan reaches stable Plan Review again, the planner starts a
  fresh Execute session as today. Change Complete, or owner-approved
  abandonment, closes the change's planning session.
- **Interim:** The `paseo send` route is deliberately interim, chosen by the
  owner; the action framework is expected to replace it. B's change amends
  the "never `paseo send`" rule (managed `AGENTS.md` block and the
  harness-workspaces standard) for this route only; until B is accepted, the
  rule stands.
- **Dependencies:** A, so that long-lived planners are counted in admission.
- **Boundaries:** Execute never receives planning context; isolated reviews
  still start fresh; authority decisions stay with the owner.
- **Primary real-use proof:** In a real change, an execution blocker returns
  to the original planning session, which updates the plan, reaches stable
  Plan Review and starts a fresh executor, with no new planner session
  created; when the recorded session is gone, a fresh planner is created
  instead; and the planning session is closed when the change completes.
- **Next usable state:** Escalation rounds no longer create a new planner
  session each time, and the planner keeps its context.

## Items

### 1. Configurable model selection

- **Status:** Done; [configurable-recoverable-session-handoffs](../../../../openspec/changes/archive/2026-10-16-configurable-recoverable-session-handoffs).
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
  [update-default-model-roles](../../../../openspec/changes/archive/2026-10-16-update-default-model-roles/proposal.md)
  change later changed the Kit defaults, made `ask-on-escalation` the default
  setting, and split isolated review into `stage-1-plan-review` (new
  `plan-reviewer` role) and `stage-1-change-review`.

### 2. Pi-native session provenance

- **Status:** Deferred (2026-10-23) until the `osgk-design` action framework
  is planned. Item A brings forward 2c's archiving of finished sessions;
  under the persona principle, a change's planner stays open until the change
  completes.
- **Outcome:** Pi creates each governed session itself, with an origin record
  (why it exists, which workflow and target it serves) and a link to the
  session that created it. Paseo only imports and displays these sessions.
- **Adopted proposal:** [session provenance graph](../../../../improvements/archive/2026-10-16-session-provenance-graph/improvement.md),
  whole. Per-session metrics reuse the
  [`cli-agent-actions` session reader](../../../archive/2026-10-28-cli-agent-actions/roadmap.md#evaluation-capability--native-session-reader-and-behaviour-evidence).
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
    return. Under 3b no session launches a reviewer and waits for its
    result, so a review session is archived like any other once its own work
    is finished. Archiving is a soft delete; the Pi session file stays.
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

- **Status:** Proposed. The initiated 3b change is indefinitely deferred;
  its intended routing is retained below, not implemented or the next item.
  On 2026-10-23, 3c and 3d were deferred until the `osgk-design` action
  framework is planned; 3a stays optional and independent. Parts of 3b's
  session rules are superseded as stated under "Current sequence".
- **Outcome:** Plans name their agents, reviews are routed in proportion to
  what they review, and the
  agent escalates only under written criteria, with a real meaning for each
  `launch-approval` setting.
- **Parts, each its own change:**
  - **3a. Keep accepted findings visible.** The adopted
    [preserve-accepted-findings proposal](../../../../improvements/archive/2026-10-16-preserve-accepted-findings-across-review-returns/improvement.md)
    closes an observed gap: an accepted Change Review finding was dropped when
    a later correction worked on a different task group, and acceptance was
    asked for anyway. Its recommendation clarifies the existing Execute
    handoff and Change Review rules so each accepted finding stays visible
    until it is resolved, rerouted with authority, or clearly pending. It adds
    no new record.
  - **3b. Proportional review routing.** Indefinitely deferred. Its initiated
    change, `proportional-fresh-context-review-routing`, and its planning
    history remain preserved on their own branch. Resumption requires separate
    owner direction and reconciliation with the accepted standalone delivery
    above. The following rules, chart and scenarios retain the intended future
    outcome; they do not describe current Kit behavior or authorize execution.
    Helper flags, reviewer retirement, model-key migration and test design
    belong to that change's plan, not a new roadmap commitment.
    If resumed, 3b must reconcile its bounded Deep/Adversarial fresh-session
    routing with the accepted isolation guard, which currently refuses
    `bounded` coverage regardless of rigor. The retained chart and scenarios
    below remain future intent, not current behavior. This compatibility
    condition neither resumes 3b nor changes its intended outcome or sequencing.

    Replaces the earlier "isolated
    first reviews" wording, which said only that the first Plan Review and
    first Change Review run in a fresh, isolated session.
    [The item 1 design](../../../../openspec/changes/archive/2026-10-16-configurable-recoverable-session-handoffs/design.md)
    deferred isolation to the escalation item; the retained 3b proposal would
    deliver it separately from the rest of item 3. The rules:
    1. **No returning to old sessions.** Each session works from the
       repository and its handoff input. A reference to an earlier session
       log is the exception, not the default.
    2. **Reviews are proportional.** A bounded change is reviewed in the
       same context at Verification or Focused rigor; Deep or Adversarial
       rigor moves it to a fresh session (placement chart below). A new or
       large change is reviewed in one fresh
       session that runs both Stage 1 and Stage 2. No session dispatches a
       separate reviewer and waits for its result.
    3. **Plan Review fixes are written where the review ran.** In a
       same-context Plan Review the planner writes the fix. In an isolated
       Plan Review the fresh review session runs Change Update. The fix is
       then re-reviewed according to the placement chart below.
    4. **Code fixes go to execution, never to the review session.** After a
       same-context Change Review they continue in the same Execute context.
       After an isolated Change Review they go to a new Execute context. A
       review session does not implement fixes because it runs on a stronger
       model.
    5. **Planning problems found in Change Review.** An isolated Change Review
       session writes the plan fix itself (Change Update) and re-reviews it in
       proportion. A same-context Change Review inside Execute sends the
       problem to a fresh planning session, which dispositions it, writes the
       fix and re-reviews it. The implementer never edits the plan its
       delivery is judged against.
    6. **Owner-requested reviews follow coverage.** A general review of the
       whole plan or the whole implementation has total coverage and starts in
       a fresh session. A question about one area is bounded and is assessed
       in the current context according to the placement chart below.
    7. **Owner feedback goes straight to Stage 2 in the current session.**
       During planning the planner handles it as a bounded change. During
       execution it enters Change Review Stage 2 in the Execute context; a
       planning consequence then follows rule 5's same-context route.

    The underlying principle: an implementer never judges its own new or
    large delivery and never edits the plan. Everything else stays in the
    current context only when the placement chart permits it.

    3b removes in-session reviewer dispatch, the extra move from Execute to a
    planner session solely to dispatch that reviewer, and Stage 2 returning
    to the author's context. The planning-problem route in rule 5 remains. Each
    review becomes at most one session launch, so one launch approval covers
    the whole review.

    **Placement chart.** Coverage and rigor are separate dimensions; together
    they decide where a review runs. Rigor still sets how hard the review
    challenges the work.

    | Coverage ↓ / Rigor → | Verification | Focused | Deep | Adversarial |
    | --- | --- | --- | --- | --- |
    | New or effectively new | Fresh | Fresh | Fresh | Fresh |
    | Bounded | Same context | Same context | Fresh | Fresh |
    | Unbounded | Stop and rescope | Stop | Stop | Stop |

    Any new plan and any first delivery therefore gets a fresh review session.

    **Scenarios.** Every case the rules must handle. Re-review placement
    follows the chart, including after a plan or code fix; a correction is not
    automatically bounded or low-rigor.

    | # | Situation | Where it runs | What happens next |
    | --- | --- | --- | --- |
    | 1 | New plan from Change Initiate | Plan Review in a fresh session, both stages | Plan fixes: that review session runs Change Update |
    | 2 | Bounded plan change at Verification or Focused rigor | Plan Review in the same planner context | The planner writes the fix |
    | 3 | Re-review of a plan fix | Same or fresh Plan Review according to the placement chart | — |
    | 4 | New or first delivery from Execute | Change Review in a fresh session, both stages | — |
    | 5 | Code fixes from an isolated Change Review | A new Execute context | Row 6 |
    | 6 | Re-review of those code fixes | Assess coverage and rigor in the new Execute context; same-context Change Review only when the placement chart permits | — |
    | 7 | Planning problem from an isolated Change Review | The same review session | It runs Change Update, re-reviews in proportion, then row 8 |
    | 8 | Implementing a corrected plan (after row 7 or 10) | A new Execute context | — |
    | 9 | Code fixes from a same-context Change Review | The same Execute context | — |
    | 10 | Planning problem from a same-context Change Review | A fresh planning session | It dispositions the problem, writes the fix, re-reviews it, then row 8 |
    | 11 | Owner feedback during planning | Plan Review Stage 2 in the same session, as a bounded change | — |
    | 12 | Owner feedback during execution | Change Review Stage 2 in the Execute context | A planning issue follows row 10 |
    | 13 | Owner asks for a general review of the whole plan or implementation | A fresh session (total coverage) | — |
    | 14 | Owner asks a targeted review question | The current context, by the placement chart | — |
    | 15 | Any session handoff | No return to an old session | Context from the repository and the handoff; a session-log reference only by exception |
    | 16 | Deep or Adversarial rigor on a bounded change | A fresh session, by the placement chart | — |

    **Policy standard.** The change creates
    `.openspec-kit/standards/context-and-handoffs.md` as the single owner of
    this policy: when a fresh context is required (the chart), the seven
    rules and scenarios, who writes fixes, and what each handoff carries.
    `harness-workspaces.md` and `operations-and-handoffs.md` keep only the
    mechanics of launching and coordinating sessions and link to the policy;
    the review standards and lifecycle skills link to it instead of restating
    it.

    Left to the change design: the full inventory of specifications,
    standards, skills, helper code and tests that restate or implement the
    current routing, and how the contained read-only Stage 1 reviewer is
    retired from Plan Review and Change Review. 3b does not change model roles
    or `model-roles.yaml`; fresh review sessions use the existing workflow
    mappings until 3c. 3b launches sessions through today's session-handoff
    helper; 4b later moves those launches onto the transition action.
  - **3c. Plan-named agent profiles.** Planner, deep planner and architect
    build on item 1's model roles and tiers, and on the existing
    `plan-reviewer` role. Each protected-meaning proposal
    names the planning agent and the review agent, and the Change Initiate
    launch uses them. Plan Review may revise them. The owner set the
    configuration model on 2026-10-16:
    - Profiles describe capability, not lifecycle phase: planner, deep
      planner, architect and worker. Any profile may serve any workflow, for
      example a reviewer that executes or an architect that plans.
    - The configuration has two sections: each profile mapped to a model
      slug, and each lifecycle workflow mapped to a profile.
    - A repository overlay mirrors the exact structure of the Kit default.
    - A plan overlay, in the plan artifacts, contains only workflow-to-profile
      assignments and overrides.
    - Plans reference profile names, never lifecycle-specific role names.
      3c decides how today's lifecycle-named entries, such as
      `stage-1-plan-review` and the `plan-reviewer` role, migrate to this
      model.
  - **3d. Runtime escalation and `launch-approval`.** Start from the owner's
    rule: escalate only when the same problem comes back unresolved more than
    once, never for each new problem, and judge each case on its facts.
    Runtime escalation moves to a stronger profile than the plan named. Settle
    how it fits with:
    - the [recovery standard](../../../../.openspec-kit/standards/recovery.md)
      and accepted standalone delivery above, which already govern bounded
      corrections, recurrence and Execute → Plan Review escalation. Stronger-
      model escalation is a distinct future choice, not another permission
      gate for effects already granted by the plan;
    - [review rigor](../../../../.openspec-kit/standards/review-and-response.md#calibrate-roadmap-and-plan-review-rigor)
      (Verification, Focused, Deep, Adversarial), which chooses how hard a
      review challenges the work. Rigor informs the plan's choice of agents;
      on its own it is not a reason to escalate;
    - the [review convergence limit](../../../../.openspec-kit/standards/review-and-response.md#limit-repeated-correction-and-review),
      preserving the accepted per-blocker correction and owner-decision rules.

    The design decides when a recurring blocker justifies a stronger profile,
    how the agent shows its evidence, how far that model escalation reaches,
    and when the agent must still stop for the owner. It reuses the accepted
    recurrence and recovery rules rather than resetting their counts or
    redefining them here. It then extends `ask-on-escalation` to plan-named
    agents and runtime escalation, and delivers `never-ask`, as defined in the
    principles. None of those future capabilities is claimed as delivered.
- **Why third:** Profiles and escalation choose which session runs the work;
  they rely on item 2 for session creation and history. 3a and 3b do not
  depend on item 2. The intended review rules still precede the transition
  routes that depend on them, but 3b is deferred, not the next action. 3a may
  run whenever there is capacity under separate owner authority.
- **Dependencies:** Item 1 accepted. 3c and 3d need item 2. 3d needs 3a, so
  that recurrence is visible.
- **Boundaries:** No automatic difficulty detection, no counting of unrelated
  issues, and no worker choosing its own model. The recovery and review
  standards stay the owners of their rules; this item aligns them rather than
  copying them.
- **Primary real-use proof:** In real governed work, a plan names its agents
  and they are used; review placement follows 3b's chart, with each fresh
  review session doing both stages; a problem that comes back
  unresolved leads to a justified escalation with the evidence shown, a new
  problem does not; and an accepted finding outside the latest task group
  stays visible until resolved.
- **Next usable state:** Under `never-ask`, the plan's agents are used and the
  agent escalates on its own only when the criteria are met, still stopping
  for every authority decision.

### 4. Transition actions

- **Status:** Deferred (2026-10-23) until the `osgk-design` action framework
  is planned. When resumed, 4c routes a planning problem to the change's
  original planning session, as item B does in the interim.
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
  - **4b. Fresh review session launch.** Change Initiate → fresh Plan
    Review, and Change Execute → fresh Change Review, under 3b's rules. The
    source session receives no return.
  - **4c. Change Review planning problem → the change's planning session**
    (originally "→ fresh planning session"), for a
    planning problem found by a same-context Change Review (3b rule 5).
  - **4d. Change Review → Change Execute** for delivery fixes: the same
    Execute context after a same-context review, a new Execute context after
    an isolated review (3b rule 4).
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
- **Dependencies:** Item 2 accepted. 4b–4d follow 3b's routing rules.
  4b–4f need 3c and 3d; 4f launches the plan-named agents that 3c introduces.
- **Relationship to `cli-agent-actions`:** Transitions reuse the
  [action runtime](../../../archive/2026-10-28-cli-agent-actions/roadmap.md) that roadmap has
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

The current sequence is A → B (see "Current sequence" above). The following
paragraphs record the earlier ordering and its reasons.

The previously approved order was 1 → 3b → 2a → 2b → 2c → 4a → 3c → 3d →
4b → 4c → 4d → 4e → 4f. It is retained as historical sequencing, not an active
instruction: 3b is indefinitely deferred. The earlier statement that no
replacement next item was selected is superseded by the 2026-10-23
selection of A → B. Existing genuine dependencies remain. 3a still must be accepted before 3d.

- The original reason for putting 3b first was to settle the review routing
  rules that 4b–4d turn into actions. That dependency is retained; it does not
  require resuming 3b now or block independent work merely by sequence.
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
  [`cli-agent-actions` item 5](../../../archive/2026-10-28-cli-agent-actions/roadmap.md#5-deliver-reviewed-work-through-a-bounded-lower-cost-worker).
- Boards that only display state.
- Session graph views: graph queries, lineage views and review-loop views
  from the [session provenance graph](../../../../improvements/archive/2026-10-16-session-provenance-graph/improvement.md)
  packet. The `cli-agent-actions` session reader covers only per-session
  metrics. Ownership is undecided.

## Not included

- **Windows support.** Deferred by the owner, who is not using OSGK on Windows
  for now. The [Windows Paseo workspaces and session handoffs proposal](../../../../improvements/archive/2026-10-28-windows-paseo-workspaces-and-session-handoffs/improvement.md)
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
criteria, as revised if the `osgk-design` framework reshapes items 2–4.

Item 1 is accepted and archived. The accepted standalone recovery change is
linked above; it does not complete 3b, 3c or 3d. Item 3b is indefinitely
deferred, with its strategic intent and paused change history retained.
On 2026-10-23 the owner selected item A as the next item, followed by B;
this roadmap update itself starts no change and authorizes no resumption.
The overall objective remains active,
not realized or archived by this delivery.
