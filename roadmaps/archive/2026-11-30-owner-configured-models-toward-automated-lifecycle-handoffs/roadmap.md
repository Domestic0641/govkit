# Owner-configured models toward automated lifecycle handoffs

## Objective and audience

Move governed work from one lifecycle session to the next with less, and
eventually no, routine owner involvement, while each session still gets the
right context and the right model. The owner sets the limits: which models each
role uses, when the agent must ask, and which decisions stay the owner's. Agents
work within those limits.

From 2026-10-28 the remaining work also gives the owner one place to see all
sessions and targets, and one inbox to answer agents without being inside the
agent loop. It all comes after the action framework's cutover and builds on
it.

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

The owner revised the direction on 2026-10-28, while developing the
[action framework conversion](../2026-11-30-action-framework-conversion/roadmap.md) and
[runtime](../2026-11-30-action-framework/roadmap.md) roadmaps, and approved the revision
below ("I agree with all of your recommendations. Please go ahead."):

- This roadmap is revised to reflect the action framework's architecture.
- Routing must be seamless from cutover, in the same context or a fresh one,
  without manual owner steps. Route handoffs therefore belong to the runtime
  roadmap, not here.
- "Move things upstream": session management belongs in Pi, so the kit can
  later work without Paseo.
- Escalation is key: retries climb to higher models, and beyond a set point
  the agent asks the owner for approval. It comes after cutover.

## Principles

These principles govern the current kit until the action framework's cutover.
After it, the adopted `framework.md` carries them, and the post-cutover items
below build on it.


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
  `update-default-model-roles`. The action framework's profiles decide how
  it fits with the planner levels (3c, closed 2026-10-28). The worker
  delivers reviewed plans. Each profile's model is a
  setting, so changing models later doesn't change plans or profile names.
- **Plans name their agents.** Each protected-meaning proposal names the
  planning agent and the review agent, chosen from the same factors that set
  review depth: complexity, risk and size. One owner yes covers the meaning,
  the agents and the launch. There is no separate "complexity mode".
- **`launch-approval` settings.**
  - `always-ask`: as delivered in item 1.
  - `ask-on-escalation`: the agents named in the plan are used without asking;
    the owner is asked before any runtime escalation. Item 1 already delivered
    it for role defaults, and it is now the Kit default; item 5 gives it its
    meaning on the escalation ladder.
  - `never-ask`: the agent routes, launches and escalates sessions on its own
    judgment (item 5).

  No setting covers authority. Protected meaning, human acceptance,
  publication and any other authority requirement stay with the owner.
- **Transitions are actions (2026-10-28).** In the action framework, routes
  are the transitions. The runtime roadmap builds them with automatic
  handoffs; this roadmap adds escalation, the inbox and the session view on
  top.

## Accepted standalone delivery

[Autonomous recovery and plan-scoped effect grants](../../../openspec/changes/archive/2026-10-20-autonomous-recovery-and-plan-scoped-effect-grants/)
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

[Review isolation and round-limit enforcement](../../../openspec/changes/archive/2026-10-21-enforce-review-isolation-and-round-limit/)
was accepted and integrated at `main@5fcccfc5`. This standalone change enforces
current review routing: the helper refuses isolated review for bounded
coverage and requires an owner decision for rounds above 3. It does not
complete item 3b. Live observations support the tested scenarios, not reliable
compliance across other models or production conditions.

## Delivered sequence (2026-10-23)

The minimum sequence selected on 2026-10-23 was **A → B**. Both are done.

### A. Memory-aware session admission

- **Status:** Done; [session-memory-admission](../../../openspec/changes/archive/2026-10-23-session-memory-admission/).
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

- **Status:** Done; [return-planning-to-planner](../../../openspec/changes/archive/2026-10-24-return-planning-to-planner/).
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

## Delivered items

### 1. Configurable model selection

- **Status:** Done; [configurable-recoverable-session-handoffs](../../../openspec/changes/archive/2026-10-16-configurable-recoverable-session-handoffs/).
- **Relationship:** The change stays standalone in its own records, by the
  owner's decision. Only this roadmap records that the change is item 1. The
  two are matched up when the change completes; this roadmap makes no edit to
  the change or its branch.
- **Outcome:** Model roles in a Kit default file with a project overlay; the
  `launch-approval` setting (`always-ask`, `ask-on-escalation` or
  `always-external`), with a project override;
  launch checks; safe retry without duplicate sessions; and a model check after
  launch. Every step up to a stronger model needs the owner's approval.
- **Next usable state:** The owner configures models once on each host,
  overrides a single project or a single change where needed, and approves
  launches with a short yes instead of choosing a model each time.
- **Detail:** The change's proposal, design, specifications and review
  records own the exact behavior. `never-ask` was deferred from this change to
  item 3, and is now item 5. The standalone
  [update-default-model-roles](../../../openspec/changes/archive/2026-10-16-update-default-model-roles/proposal.md)
  change later changed the Kit defaults, made `ask-on-escalation` the default
  setting, and split isolated review into `stage-1-plan-review` (new
  `plan-reviewer` role) and `stage-1-change-review`.
  The standalone
  [host-model-role-defaults](../../../openspec/changes/archive/2026-10-30-host-model-role-defaults/proposal.md)
  change later added a host-wide file (`~/.config/osgk/model-roles.yaml`,
  seeded from the Kit defaults on install or upgrade), placed a change overlay
  above the project overlay, and made the `profile` preview name the layer that
  supplied each tier.

## Post-cutover sequence (2026-10-28)

These items start only after the
[action framework runtime roadmap](../2026-11-30-action-framework/roadmap.md)'s cutover
(C7) is accepted. They build on v2: action commands, route commits, ledgers,
the session metadata entry, the launch interface and the per-message scope
check. Cutover already delivers automatic route handoffs at least as good as
today's, so this roadmap no longer owns transitions.

The order is **5 → 6 (only if needed) → 7**, with 8 independent.

### 5. Escalation ladder and inbox

- **Status:** Proposed.
- **Outcome:**
  - **The escalation ladder.** When the same issue comes back unresolved,
    the agent retries on the same model up to a set number of times, then
    moves to the next model tier. Beyond a set point it asks the owner. The
    counts, tiers and threshold are settings in `model-roles.yaml`, with a
    project overlay. Each `launch-approval` setting has a definite meaning on
    the ladder; `never-ask` lets the agent climb the whole ladder without
    asking.
  - **The inbox.** Every question or approval that any session is waiting on
    appears in one list. The owner's reply reaches the session that asked,
    word for word. Nothing waits silently.
- **Why first:** Escalation is how the agent goes further without the owner.
  The inbox is how the owner answers without being inside the agent loop.
  Both reduce owner involvement directly.
- **Dependencies:** Runtime C7 accepted.
- **Boundaries:**
  - Escalation counts only the same unresolved issue, not each new one, and
    the assessment is situational (owner, 2026-10-16).
  - It aligns with the accepted recovery rules and `review.dispose`'s round
    limit, and does not reintroduce routine approvals.
  - No setting covers authority. Protected meaning, acceptance and
    publication stay with the owner.
  - No automatic difficulty detection.
- **Primary real-use proof:** In a real change, a recurring failure climbs
  the ladder to a stronger model without an owner step. A failure beyond the
  threshold appears in the inbox, and the owner's reply there reaches the
  waiting session unchanged.

### 6. Pi-native session creation (conditional)

- **Status:** Proposed, conditional.
- **Outcome:** The launch interface's backend creates sessions in Pi, with the
  parent link and metadata entry. Paseo only imports and displays them, so
  the kit can work in Pi without Paseo.
- **Condition:** This item exists only if runtime B3 showed that Pi-native
  creation could not be built before cutover. Otherwise runtime R already
  delivered it, and this item is closed as overtaken.
- **Dependencies:** Runtime C7 accepted.
- **Boundaries:** Only the backend behind the launch interface changes; routes
  and actions do not. Paseo never becomes the record. No hard deletion of
  sessions.
- **Primary real-use proof:** The sessions of a real change are created by
  Pi, their origin and parent can be read from the Pi session files alone, and
  Paseo shows them.

### 7. Session graph and control panel

- **Status:** Proposed.
- **Outcome:** One view of all governed work, from inception to completion:
  every target with its sessions, their parent links, roles and models, and
  what each is waiting on. The inbox (item 5) is part of it. The owner can see
  why each session got its context and model. Sessions that have handed off
  with no remaining work are archived in Paseo.
- **First step:** The Paseo panel spike (the draft's B6). Can a Paseo plugin
  list sessions grouped by target, with no worktree; show one session as
  waiting for the owner; and open its chat so that an answer typed in the
  panel arrives word for word? If not, a standalone panel links into Paseo.
  Installing a Paseo plugin runs trusted, unsandboxed code in the Paseo daemon
  and needs the owner's approval before installation.
- **Dependencies:** Item 5; item 6 if it exists.
- **Boundaries:** The panel only displays and relays; the ledgers and route
  commits stay the record. Paseo is a display.
- **Primary real-use proof:** The owner sees every active target's sessions
  and pending questions in one place, answers one from there, and finished
  sessions no longer accumulate.

### 8. Isolated-review tuning

- **Status:** Proposed.
- **Question (the draft's B4):** Does an isolated `review.worker` find what an
  in-context review misses often enough to justify its cost at Focused rigor
  and above?
- **Pass and fail:** set with the owner before the run. One form: on a set of
  real plans and deliveries, compare the material findings, tokens and time of
  in-context and isolated reviews. Keep the rigor gate if isolation finds
  material issues the in-context review missed at an agreed rate; otherwise
  lower it.
- **Dependencies:** Runtime C7 accepted. Independent of items 5 to 7.
- **Boundaries:** Changes only the `review.isolation` gate. Independent review
  stays independent where the gate requires it.
- **Primary real-use proof:** The comparison on real work, and the gate set
  from it.

## Closed items and where their intent went (2026-10-28)

The action framework redesigns agent profiles, context transitions, review
routing and session management. The owner approved closing these items, each
with its intent traced. Their full text is preserved in the
[pre-revision roadmap](references/2026-10-28-pre-action-framework-roadmap.md).
None was implemented except as noted. Older links to items 2, 3 and 4 land
here.

<a id="2-pi-native-session-provenance"></a>
<a id="3-agent-profiles-review-independence-and-escalation"></a>
<a id="4-transition-actions"></a>

| Item | Where its intent now lives |
|---|---|
| 2a. Feasibility proof | Runtime B3 tests Pi-native creation with a parent link and metadata entry. |
| 2b. Pi-native creation for launches | Runtime R's launch interface, if B3 passes; otherwise item 6. |
| 2c. Paseo display and archiving | Item 7. |
| 3a. Keep accepted findings visible | v2's open lines in the ledger and `review.dispose`, which verifies and routes every open line (conversion A1a). The adopted proposal's gap is a test case for runtime B2 and C6. |
| 3b. Proportional review routing | v2's `review.isolation` rule and `review.worker` (conversion A1a, runtime C4), and item 8. The standalone review-isolation enforcement stays in force until cutover. |
| 3c. Plan-named agent profiles | v2's profiles and per-sitting agent naming (conversion A3 settles the explorer profile); route launches use the plan-named model (runtime C3 to C6). |
| 3d. Runtime escalation and `launch-approval` | Item 5. |
| 4. Transition actions | v2 routes are the transitions: runtime C3 to C6 hand off automatically, and R moves launches behind one interface. Archiving the source session is in item 7. |

## Later direction

These are recorded direction, not items:

- **The full routing layer and planning lead.** Cutover delivers the routing
  adapter and the workflow for related ideas (conversion A6, runtime R). A
  planning lead holding a branching planning conversation across ideas is
  later direction, with ownership undecided. This replaces the earlier
  "orchestrator".
- **Boards that only display state** become part of item 7.
- The earlier "structured action for developing protected meaning" is v2's
  `idea.intent` and `change.propose`. The explorer role is conversion A3's
  question. The cheaper-worker supervisor is v2's `execute.worker`, tested by
  runtime B5. These leave this roadmap.

## Not included

- **Windows support.** Deferred by the owner, who is not using OSGK on Windows
  for now. The owner withdrew the [Windows Paseo workspaces and session handoffs proposal](../../../improvements/archive/2026-10-28-windows-paseo-workspaces-and-session-handoffs/disposition.md)
  on 2026-10-28.
- Automatic difficulty detection, workers choosing their own model, and model
  routing outside the configured profiles.
- Automatic sharing of session context beyond the principles above.
- Anything the action framework's conversion and runtime roadmaps own,
  including route handoffs, the session metadata entry and the scope check.
- Any edit to archived roadmaps or archived changes.

## Completion and next governed action

The objective is realized when real governed work moves between sessions
with owner involvement only at authority decisions, escalates only under item
5's ladder, and the owner sees and answers all pending work from one place.

Items A, B and 1 are done, with the accepted standalone deliveries above.
Until the action framework's cutover, the current kit's delivered behavior
stays in force and no item here starts. This revision starts no change and
grants no implementation, planning or publication authority.
