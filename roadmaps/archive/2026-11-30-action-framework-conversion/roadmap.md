# Action framework conversion

## Objective and audience

Finish the action framework's design and adopt it as one text, so that the
runtime can be built from it and the kit can later cut over to it. The design
replaces OSGK's workflow layer (skills, their standards and specs) with
thirteen actions, a shared rule catalogue, records in ledgers, and action
commands that render each action for its agent.

This roadmap is for the kit's owner and the agents who carry out its items.
Its companion, the `action-framework` runtime roadmap, builds the runtime,
proves it and makes the cutover. That roadmap is written next, through its own
Roadmap Develop run.

## Source direction

- **Owner, 2026-10-27.** Develop a new roadmap from the `osgk-design` closing
  draft (`docs/kit-roadmap-draft.md` and `HANDOFF.md` at tag
  `osgk-design-final`, commit `88b464a`). The draft's objective, groups A, B
  and C, order and dependencies, owner decisions and item C9 are owner
  direction. Supersede `cli-agent-actions`. The first item is the bootstrap
  change that imports the workspace as `openspec-kit2/`.
- **Owner, 2026-10-28.**
  - Conversion is its own roadmap, captured in full: what is done and why.
    Its operations get their own models, because the kit's default roles do
    not suit it.
  - There is no selector. The new framework (v2) is a separate test product,
    tested in a controlled environment and adopted only once proven. The kit
    in use (v1) stays unchanged until then.
  - All conversion work comes into the kit, as support material or as
    governed outputs.
  - Before cutover, the kit needs a workflow that relates ideas to one
    another (described in A6), and a way to track sessions and content by
    idea so any session can be forked into a new or existing idea.
  - Conversion and runtime work run concurrently.
- **Owner, 2026-10-28, later.**
  - **Seamless routing at cutover.** Routing must work without manual owner
    steps from the start, in the same context or a fresh one, as the
    current kit's automatic handoffs already do.
  - **Scope check on every message.** The per-turn binding exists to catch an
    owner redirecting the conversation outside the current frame. v2 keeps a
    per-message scope check and drops the session-integrity binding.
  - **Move things upstream.** Session management belongs in Pi, not Paseo, so
    the kit can later work in Pi without Paseo.
  - **Escalation ladder after cutover.** Retries escalate to higher models,
    and beyond a set point the agent asks the owner. This is built after
    cutover; cutover keeps today's tiers and the round limit.
  - Today's Paseo interaction, session management and Governance routing keep
    working; rebuilding them is not part of the minimum for cutover.

- **Owner, 2026-11-02.** The kit has moved on since the conversion's
  checkpoint (`fdc4dc43`, 2026-10-24). Bring the later commits into scope or
  disposition them safely: add a standing drift rule and a first item, A0,
  that moves the checkpoint to current `main`. A0's sittings use the lowest
  viable models, starting from the host defaults.

- **Owner, 2026-11-15.** After a design review by a fresh Fable 5.2 session
  ([evidence](evidence/2026-11-15-simplest-design-review.md)), the owner
  approved these decisions, each with the recommendation given:
  - **Start from the simplest design.** Use what agents already do well:
    follow instructions and keep track of a list. Add machinery only on
    evidence.
  - **Follow-ups.** Anything noticed during work that belongs to another
    target is written as one follow-up line in the current target's ledger:
    what was noticed, where the evidence is, and a suggested destination (a
    new idea, an existing idea or a roadmap). It needs no approval and does
    not switch the target. Workers put follow-ups in their returns. The agent
    raises follow-ups itself, from its own findings, from review findings
    that belong elsewhere, and from the owner's feedback, not only when the
    owner asks. Each time it says so in one sentence and asks "later or now?";
    later is the default and leaves the line for the next steps at
    completion; now opens a fresh planner session for that target, with the
    line as its input, and the current work continues.
  - **`idea.intent` gains "approve and leave for now"**, a route that ends
    after the commit and writes no parked state.
  - **Next steps after completion.** After the archive, `change.complete`'s
    closing message lists the open follow-ups, each with a recommendation;
    the owner's reply starts ordinary actions, one after the other.
  - **One owner-facing session per target**, the target's planner session.
    Other sessions return to their caller. A worker that needs the owner
    returns blocked with its exact question, which the planner quotes at a
    stop; the answer reaches the next worker in the owner's words, from the
    records. Until the inbox exists, this sets aside the 2026-10-18 "control
    interface" and the proposed "no relay agent" line.
  - **No per-message hook.** This replaces the 2026-10-28 "scope check on
    every message" above: the check stays as a static rule the agent applies.
    Focus comes from static rules, one session label written by an `osgk`
    command, admission when each action starts, and route commands that
    make governed commits. A session with no label is READ-ONLY. DIRECT
    records the owner's approved scope in the label; OPERATE names its
    operation. No tool guard on writes. A one-line reminder from the label is
    held in reserve, used only if the long-session proof fails.
  - **Execution.** One fresh executor runs at the highest level the plan
    marks, does the tasks at its own level itself, and hands down only the
    task groups the plan marks for a lower level or for isolation. This
    partly changes Q7 point 1 of the execute workflow's owner answers
    (always-strong orchestrator that does no work); revisit after the
    runtime's B5. The drafted `do-here` and `delegate-tasks` pair stays, and
    Q7 point 2's single delegate step and its schema rule are dropped.
  - **Fork.** The first form of fork is a fresh planner session started
    from a follow-up. Pi's own context-carrying fork is added only on
    evidence. This narrows the 2026-10-28 direction above. No session index
    is stored: an idea's sessions and content are found from its commits
    and their trailers, which is how the 2026-10-28 "track sessions and
    content by idea" is met.
  - **Split A6** into A6a and A6b, with no separate checkpoint item: each
    item applies the drift rule to the sources it reads.
  - **Easy to port.** Claude Code support is not needed now, but the design
    should make it easy to add. Governance never lives in a harness
    extension, and harness-specific parts sit behind one small adapter in
    the session helper. This refines the 2026-10-28 "session management
    belongs in Pi": Pi is the first adapter, not a dependency of the design.

- **Owner, 2026-11-16.** While A6b was being started, the owner set three
  directions:
  - **The design is the kit after cutover.** Everything this roadmap
    designs describes how OSGK runs after cutover. Today's kit and Paseo keep
    running unchanged until then.
  - **No Paseo after cutover.** "we can keep using the Passio Harness, but
    once we cut over it to the new version I don't wanna use it anymore. I
    wanna have a Harness Neutral session interface." Pi is that interface's
    first adapter, and a Claude Code adapter can be added beside it.
  - **Flexible orchestration.** The default pattern of routes, profiles
    and models is never a fixed one. When the owner's intent or objective is
    best met by a specific sequence of orchestrated agents and models, the
    framework accommodates it, whether the owner prescribes the sequence or
    asks the agent to design it: "we shouldn't be stuck with a default
    pattern. there should be flexibility."

  For the kit after cutover, this replaces the 2026-10-28 "Today's Paseo
  interaction … keep working" and widens the 2026-11-15 "one small adapter"
  into a full session interface.

- **Owner, 2026-11-16, after A6b's audit.** The owner said that they work
  through Paseo: "i can't use this tool without some kind of control
  panel. i dont use CLI tools directly. i use paseo so i would need at
  least to see the sessions in paseo workspaces." They then chose to keep
  Paseo, as one adapter of the session interface: "my requierment is that
  each idea/change is listed in a workspace and i can click and see the
  planning agent and its underlying sessions/subagents, to track
  everyhting happening. hoping we can adapt paseo to meet this
  requirement. sounds like A is the best option." For the kit after
  cutover, this replaces "No Paseo after cutover" above. No rule or
  command text depends on Paseo, and the kit can still run through
  another adapter. All eight messages are in
  [the held note for the roadmap](workspace/drafts/sessions.mapping.md#held-note-for-the-roadmap-paseo-and-the-control-panel)
  (A6b's departure D7).

The draft and handoff were local-only until A5 imported them; they are now
at `roadmaps/action-framework-conversion/workspace/docs/kit-roadmap-draft.md` and `roadmaps/action-framework-conversion/workspace/HANDOFF.md`.
Open-item numbers below refer to `HANDOFF.md` §c.

The full method, its reasons, its evidence and its models are in the
[conversion process brief](conversion-process.md).

## Supersedes

This roadmap supersedes the archived
[CLI agent actions roadmap](../../archive/2026-10-28-cli-agent-actions/roadmap.md).
Its [superseded disposition](../../archive/2026-10-28-cli-agent-actions/roadmap.md#superseded-disposition)
records what carries over as input (the accepted `confirm-governed-frame`
runtime, the behaviour-evidence procedure and the promotion rule), what is not
pursued, and where each remaining item's intent now goes. The native session
reader it designed was never built; it is a design input, not a delivered
capability.

## The cutover line

The cutover itself belongs to the runtime roadmap. This line says which design
work must be finished here before it.

**Needed before cutover:**

- all thirteen actions drafted, reviewed and adopted into `framework.md`;
- a design for routing and idea relationships (A6a and A6b) that covers:
  - the adapter between the actions and today's Governance routing;
  - follow-ups, kept in one project follow-up list, and the next steps
    offered at completion;
  - the related-ideas rules, *primary idea first* and *close with a
    trace*;
  - focus without a hook, in all four working modes;
  - the session label, and a fresh planner session from a follow-up;
  - automatic route launches through one harness-neutral session
    interface, with adapters for Pi and for Paseo, the one the owner's
    installation uses, and no rule that depends on a harness; and one
    owner-facing planner session per target;
  - flexible orchestration: the owner's own sequence of agents and models,
    prescribed or agent-designed, in place of the default pattern;
  - cleanup of dead branches and other leftovers at every integration;
- the answers to the owner's open questions (A3).

**After cutover, under the revised
[owner-configured models roadmap](../2026-11-30-owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md):**

- the escalation ladder and the inbox;
- the session graph and project control panel;
- the isolated-review tuning.

That roadmap is revised separately, after this one and the runtime roadmap
exist.

**Also after cutover:**

- domain packs, captured separately as an improvement;
- moving an active change under a new sequence (A6a's held item H-X2), an
  open question for the runtime's idea-relationship build.

## Principles

- **The full mapping method.** Every kit statement gets one mapping row and
  one destination. Each workflow runs in three sittings with an independent
  audit. A step is simplified only where an audit shows it added nothing.
  [Why](conversion-process.md#why-each-step-exists).
- **Track the kit as it moves.** v1 keeps changing during the conversion;
  the conversion follows it rather than freezing it.
  - Every ledger records the kit commit its locators were read at.
  - Each conversion item's Change Initiate diffs that ledger's sources from
    the recorded commit to the item's base, lists every change archived in
    that range, and records the drift in the plan.
  - The drift is handled by the checkpoint-move method in the mapping brief.
    Unchanged locators carry forward. Changed or new statements get new rows,
    and the rows they replace are marked `superseded`. Removed statements get
    a "removed from kit" disposition.
  - Pass 5a audits the drift coverage.
  [Why](conversion-process.md#kit-drift).
- **Models set per operation.** Each conversion change's plan names the agent
  for each sitting from the
  [model table](conversion-process.md#models-for-each-operation), overriding
  the kit's default roles.
- **`openspec-kit2/` is non-normative** and stays outside the release payload
  that `.openspec-kit/distribution.txt` fixes. Nothing in it governs behaviour
  until the runtime roadmap's cutover makes it normative.
- **The front end stays working.** `bin/framework-server.mjs` must work after
  every item. Any item that moves, renames or retires something the server
  reads updates the server in the same change, and its verification includes
  `node bin/check-server.mjs` with 0 problems. The host service that runs the
  server is changed only through actions the owner approves in a plan.
- **Runtime builds only from adopted text.** The runtime roadmap starts an
  item only from text adopted into `framework.md` (A4a or A4b). Every
  conversion item's review names any effect on runtime items already built or
  in progress.
- **Move things upstream.** Use what the harness, Git and OpenSpec provide
  natively, and write kit code only where they lack something. Until
  cutover, Paseo is a display and convenience layer, never the record or the
  launcher of record. After cutover no rule depends on Paseo; it is one
  adapter of the session interface, the one the owner's installation uses
  (owner, 2026-11-16, after A6b's audit).
- **Simplest design first; no governance in harness extensions.** Start from
  the simplest design that meets the goal, and use what agents already do
  well: follow instructions and keep track of a list. Rules live in the
  static instruction file; admission, the session label and governed commits
  live in `osgk` commands. A harness extension holds only optional
  conveniences. What depends on the harness sits behind one harness-neutral
  session interface (A6b), with Pi as its first adapter, so that adding
  Claude Code is one more adapter. Owner, 2026-11-15 and 2026-11-16.
- **The agent does the thinking.** Where a design needs judgment (idea
  relationships, routing), the design relies on the agent's own analysis and
  records it, and adds no engine, store or state machine. Consistency comes
  from approvals, ledger entries and checks.

## Concurrency with the runtime roadmap

| Phase | This roadmap | Runtime roadmap, in parallel |
|---|---|---|
| Start | A5, then A0 | — |
| After A0 | A2 (A3 can start with A0), then A4a | B1, then B1b; B3 |
| Middle | A1a, A1b, A1c, then A6a and A6b | C1 (needs A4a); C2 (needs B3, and A1a for the `of:` shape) |
| Late | A1d, then A4b | C3 to C6 as their workflows are adopted; the idea-relationship build after A6a |

The runtime roadmap owns its own items and dependencies. This table only shows
where the two meet.

## Current sequence (2026-11-15)

### A5. Bootstrap `openspec-kit2/`

- **Status:** Done; [bootstrap-openspec-kit2](../../../openspec/changes/archive/2026-10-28-bootstrap-openspec-kit2/).
- **Outcome:** The kit holds the `osgk-design` workspace, sorted by role,
  with a README and pointers from `AGENTS.md`, `docs/README.md` and the
  documentation map:
  - `openspec-kit2/` holds the canonical items: the design source, the
    schema, the settled design docs, the templates and the front-end scripts.
    It is marked as not governing behaviour (item 37).
  - `roadmaps/action-framework-conversion/workspace/` holds the active
    conversion working files that later items edit.
  - The superseded history is in the archived change
    `bootstrap-openspec-kit2` (`imported/`), with a manifest that maps every
    source file to its destination.

  The front end runs from `openspec-kit2/` and is read-only.
- **Why first:** Every later item, on both roadmaps, works on that text in
  the kit.
- **Dependencies:** None.
- **Boundaries:**
  - The history was kept: the 259 commits were rewritten under
    `openspec-kit2/` and pushed to `origin` as the branch
    `archive/osgk-design`, with the original tag `osgk-design-final`.
  - The release payload did not change.
  - The owner's service `osgk-framework.service` now runs from
    `openspec-kit2/` and is registered in `vps-infra` as
    `openspec-governance-kit/framework`, at the same URL.
  - `osgk-design` was deleted, not archived read-only, after every manifest
    row passed.
- **Primary real-use proof:**
  - The owner opens the served front end and sees the same views, now served
    from `openspec-kit2/`.
  - `node bin/check-server.mjs` reports 0 problems.
  - The payload check shows no change.

### A0. Move the kit checkpoint to current `main`

- **Status:** Done; [move-conversion-kit-checkpoint](../../../openspec/changes/archive/2026-11-02-move-conversion-kit-checkpoint/).
- **Outcome:**
  - The planning, frame and change ledgers point at the item's base commit.
    Every source diff since `fdc4dc43` has rows and a disposition.
  - A drift register lists every change archived since `fdc4dc43`, each
    with one disposition:
    - absorbed into a ledger;
    - held for A1a, A1b or A1c;
    - held for A6;
    - for the runtime roadmap;
    - no agent-behaviour content, with the reason.
  - The checkpoint-move method is written into the mapping brief.
  - The checker is back at its pre-move counts, or each difference is
    explained by a new row.
  - Any affected draft is updated or carries a named held item.
- **Why first:** A2 and A4a adopt drafts whose sources have moved. The
  frame sources moved the most (`governed-work`, `harness-workspaces`,
  `operations-and-handoffs`, `governed-review`, the helpers and the model
  roles), and A6 must match today's launch and handoff behaviour.
- **Dependencies:** A5. A3 can run alongside it.
- **Boundaries:**
  - No new design. A conflict that needs an owner decision goes to A3.
  - The review, execute and complete workflows have no ledgers yet. Their
    changes are only registered, for A1a to A1c's pass 0.
  - Models: converter at Opus 5.5 medium, then an independent audit at
    Opus 5.5 high in a fresh session. These are the lowest the
    [model table](conversion-process.md#models-for-each-operation) allows.
- **Primary real-use proof:**
  - Every changed source hunk maps to rows.
  - Every archived change in the range has a disposition.
  - The audit samples the register against the diffs and finds no miss.

### A2. Planning hygiene (R3) and the AU12 rows

- **Status:** Done; [clean-planning-mapping](../../../openspec/changes/archive/2026-11-02-clean-planning-mapping/).
- **Outcome:** The planning mapping is clean:
  - PA16, PA17 (the 26 AU12 rows), PA18 and PA29 are resolved;
  - `check-mapping planning` shows 0 warnings;
  - the `record-header` command is declared.
  This covers items 1 to 6, starting with the launch prompt that was never
  written.
- **Why here:** The planning drafts must be clean before A4a adopts them.
- **Dependencies:** A0. It can run alongside A3.
- **Boundaries:** Only the planning workflow's ledger, distillation and
  drafts. No new design.
- **Primary real-use proof:** The checker reports 0 warnings. The ten PA16
  rows sit in Part A groups, and every condition they carried is either in
  `drafts/planning.md` or recorded as dropped with a reason.

### A3. The owner's open questions

- **Status:** Done; [answer-conversion-open-questions](../../../openspec/changes/archive/2026-11-03-answer-conversion-open-questions/).
- **Outcome:** Every open question in `HANDOFF.md` §c (items 10, 12 to 21
  and 28) has a dated answer in the decision record, and the drafts carry it.
  The questions include:
  - the verify-units fold;
  - the superseded sequence entry;
  - the idea-ledger `subject` value;
  - the unconfirmed defaults;
  - the explorer profile;
  - the infrastructure questions;
  - the two conflicts, `blocked-route` and `project.context`.
  It also covers the owner's spot-read of the planning drafts and review of
  the change drafts, and three audit-rerun items that A2 left open:
  - PA20: what `idea.intent`'s Context contingency reads;
  - PA32: a home for support material;
  - PA33: a home for a deferrable design question.
- **Input from B1:** the runtime's B1 run
  ([design inputs](../2026-11-30-action-framework/b1-design-inputs.md)) raises:
  - applying the existing `planning.protected-meaning` rule to
    `idea.intent`: say which parts of an objective are its shape (outcome,
    done items, boundaries) for the owner to approve, and which details the
    agent decides; and use one owner stop, not two (the runtime's B1b tests
    this as H1);
  - the other questions listed there for A3 and A4a, including H7 (serving
    an action as structured data).
- **Moved at delivery:** H7 went to the runtime's C1, not A3 or A4a.
  HANDOFF §c item 14 stayed out of A3; A1a, A1b and A4a take it.
- **Why here:** A4a adopts the drafts these answers change, and A1b needs the
  fold answer before execute drafting.
- **Dependencies:** A5.
- **Boundaries:** Owner decisions and their propagation into the drafts only.
  A question that turns out to need new design moves to the item that owns
  that design.
- **Primary real-use proof:** The owner reads the planning and change drafts
  and finds them consistent with their answers.

### A4a. Adopt the planning, frame and change drafts

- **Status:** Done; [adopt-planning-frame-change-drafts](../../../openspec/changes/archive/2026-11-03-adopt-planning-frame-change-drafts/).
- **Outcome:** `framework.md` is the one normative design text for the
  finished workflows:
  - the rules (Intent, Statement style, rigor labels), Facts, Commands,
    profiles and preamble topics;
  - the planning, frame and change actions.
  It also carries the schema wording that decided items still lack: audit
  PA10, a `Command` field on any route, and `when:` on Records (items 23,
  24, 26 and 27; decision A). The adopted drafts are retired to history.
  Before adoption, the prose that A2 left naming retired destinations is
  fixed: frame G62's heading (audit-rerun PA35) and planning Part A G17 and
  G21, which still say `review.sequence`.
  It also takes two HANDOFF §c items:
  - item 42: a step stops only where its `Stop` field permits, reconciled
    with the `blocked-route` sentence A3 kept;
  - item 14's shared-rule part: an Information item for each kind of
    information the rules name but nothing declares.
- **Why here:** It lets the runtime start C1 and C3 while the remaining
  workflows are still being drafted.
- **Dependencies:** A2, A3.
- **Boundaries:**
  - The review, execute and complete drafts stay drafts.
  - The front end shows every view; `/drafts` keeps working for the drafts
    that remain.
- **Adopted improvement:** [documentation family authoring in
  planning](../../../improvements/archive/2026-10-28-documentation-family-authoring-in-planning/disposition.md).
  Its rules and documentation step land here. Its tasks-template part
  landed as the documentation duties of `change.write`'s
  `plan-documentation` and `write-specs-and-tasks` steps; the template file
  is left to A1b and the runtime's C1 template work (HANDOFF §c item 43
  (b)). Its enforcement criteria land in A1a and A1b.
- **Delivered status of merged rules:** The ten rules whose kit text was
  merged in stay `draft`. Their `owner` status waits until the intended
  behavioural outcomes are achieved (owner, at A4a's acceptance).
- **Primary real-use proof:** The runtime's renderer (C1) renders
  `idea.intent` from the text adopted here and reproduces the card that B1
  ran on the draft. This wording may need to change to "the card the
  runtime's B1b accepts". `framework.md`'s check is at zero, and `check-server`
  reports 0 problems.

### A1a. Draft the review workflow

- **Status:** Done; [draft-review-workflow](../../../openspec/changes/archive/2026-11-09-draft-review-workflow/).
- **Outcome:** Drafts of `review.planning`, `review.delivery`,
  `review.worker` and `review.dispose`, to the standard of the planning and
  change drafts: steps, routes, records, cited rules, catalogue items and a
  mapping file. They include:
  - `of:` on review lines and the review template sentence (items 7 and 11);
  - `review.dispose`'s one route to the earliest reach, `overtaken`, the
    round limit, the disposition entry and `execution-stop` (item 30);
  - a decision on the `change.write` weak point (item 29);
  - item 14's review part, such as declaring `review.dispose`'s disposition
    entry, which has no template;
  - item 43 (a): the `review.dispose` card's sentence on routing an owner
    need, and where a line resolved on `idea.propose-sequence`'s single
    change path is recorded (A6 takes the routing side).
- **Why here:** The review actions gate every later workflow. `of:` sets the
  runtime ledger's shape (C2).
- **Dependencies:** A3. It can run alongside A6.
- **Boundaries:** Three sittings in the compressed shape plus remediation.
  Pass 0 reads the sources at the item's base and takes A0's held entries
  for the workflow. It does not adopt into `framework.md`.
- **Primary real-use proof:** The checker is at zero for the workflow, in
  normal and strict modes. The independent audit replays a real request
  through the drafted chain and finds no unrecorded difference from the kit.
  The owner reads the drafts.

### A1b. Draft the execute workflow

- **Status:** Done; [draft-execute-workflow](../../../openspec/changes/archive/2026-11-09-draft-execute-workflow/).
- **Outcome:** Drafts of `change.execute` and `execute.worker`. They include:
  - the 24 held rows;
  - `task` on evidence and verify-not-redo on re-entry (items 8 and 9);
  - re-entry with a revised plan (item 31);
  - item 14's execute part;
  - item 43 (b): template lines for the declarations A4a added, such as the
    evidence result vocabulary, and the tasks template's Documentation
    section, shared with the runtime's C1 template work.
- **Why here:** It needs the review drafts it routes to, and the fold answer.
- **Dependencies:** A1a; A3's verify-units fold answer.
- **Boundaries:** As A1a.
- **Primary real-use proof:** As A1a, with a replay that includes an
  interrupted execution.

### A1c. Draft the complete workflow

- **Status:** Done; [draft-complete-workflow](../../../openspec/changes/archive/2026-11-10-draft-complete-workflow/).
- **Outcome:** A draft of `change.complete`:
  - acceptance as the one stop;
  - the realized question read against derived statuses through
    `sequence-status`;
  - pending success measures (items 32 and 34).
  After A1c, all thirteen actions have drafts.
- **Why here:** It needs the delivery review and the dispositions it reads.
- **Dependencies:** A1b.
- **Boundaries:** As A1a.
- **Primary real-use proof:** As A1a, with a replay of a delivered change
  through acceptance.

### A6a. Design routing, follow-ups, related ideas and focus

- **Status:** Done; [design-routing-follow-ups-and-focus](../../../openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/).
- **Delivered differently (owner decisions, 2026-11-15 and 2026-11-16).**
  The delivered design is in `workspace/drafts/routing.md` and
  `workspace/drafts/routing.mapping.md` ("Departures"). It differs from
  the outcome below in these ways:
  - There is no related-ideas planner action. Two rules replace it:
    *primary idea first* and *close with a trace*.
  - Follow-ups are files in one project list, `follow-ups/` on the
    `ideas` branch, written through the helper `osgk follow-up`. Each has
    exactly one primary target (a new idea, an existing idea or an
    existing change) and an analysis note. The owner approved that this
    list crosses the "no new engine, store or state machine" boundary
    below: each file is the follow-up itself, nothing indexes it, and its
    status is its only state.
  - A follow-up for a new idea not yet created is a proposed idea. It is
    brought forward only where planning finds it aligned with the work,
    and it is never orphaned.
  - Held rows are placed one of four ways, not three: `superseded` is the
    fourth.
  - The trace table is a closing rule for an idea, not a review step.
  - The footer is not designed here; A6b decides it (held item H-A6b-7).
  - Live testing stopped on the owner's decision. The DIRECT say-back and
    the label re-read are held for A4b (H-A4b-3, H-A4b-4).
- **Outcome:** One agreed design, drafted as actions and rules in the
  schema's shape, for the owner's scenarios of 2026-11-15. A6a and A6b
  together replace the earlier item A6; a reference to A6 in the source
  direction, a done item or the conversion process brief means both, and
  the held routing rows are A6a's. A6a covers:
  - **The routing adapter.** Every row the ledgers hold as
    `routing-layer:<topic>` is resolved one of three ways: handled by today's
    Governance, adapter work, or after cutover. The `routing.*` rules are
    made final. The adapter teaches Governance the new target kinds (ideas,
    sequences) and entry actions, writes owner feedback on drafted work as an
    open line for `review.dispose`, and takes the "route elsewhere" and
    "withdraw" escapes.
  - **Follow-ups.** One preamble topic, like `open-items`, and one
    `follow-up` entry in each ledger. Any action may write a follow-up line
    to its own target's ledger: what was noticed, where the evidence is, and
    the suggested destination. It needs no approval and is committed by the
    action's ordinary route. The agent raises follow-ups itself, from its own
    findings, from review findings that belong to another target, and from
    the owner's feedback, and asks "later or now?". Later leaves the line for
    completion. Now starts a fresh planner session for the destination
    (A6b), and the line is marked taken. Workers put follow-ups in their
    returns. Work outside GOVERNED, which has no target ledger, records an
    item through `idea.intent`'s "approve and leave for now" or offers it at
    the end of the session.
  - **"Approve and leave for now"** at `idea.intent`'s approval stop: a
    route that ends after the commit and writes no parked state.
  - **Next steps at completion.** `change.complete`'s `record-completion`
    lists every open follow-up with a recommended destination; after the
    archive, the closing message offers them, numbered. The owner's reply is
    an ordinary owner message, and each item taken enters its ordinary
    action. Anything not taken now is recommended as an idea left at its
    intent, so that it is read with the other ideas' summaries. The same
    closing list is offered when the owner ends work on an idea without a
    change.
  - **Operations across related ideas.** One small planner action, entered
    from routing. It reads the ideas' summaries and sequence status, opens
    in full only the ideas that look related, and recommends a list of
    operations built from three writes: add to an idea, remove from an idea,
    and close an idea with a disposition that names where its content went.
    Redirecting, merging, splitting, reducing overlap, folding into a
    sequence and coordinated actions are combinations of these. The owner
    approves the list once. Each line is carried out by the affected idea's
    own action as an open item, which asks again only when the result
    differs from what the list showed. No planning lead, no stored
    relationships and no index.
  - **The content-trace rule.** Before an idea is closed, a review step
    fills one table: every part of the idea, taken from its template's
    headings, against where it now lives or "dropped, owner approved". An
    empty cell leaves the idea open.
  - **Focus without a hook.** The rules are static in the instruction file.
    One session label, written by an `osgk` command, records the working
    mode and, by mode, the target and action (GOVERNED), the owner's approved
    scope (DIRECT) or the named operation (OPERATE). A session with no label
    is READ-ONLY. Admission is checked when each action starts, and the
    action command shows the always-on rules again. Only route commands make
    governed commits. A mode switch needs the owner's yes and rewrites the
    label. There is no per-message injection, no context binding and no tool
    guard. A one-line reminder from the label is held in reserve.
- **Inputs:**
  - the held routing rows;
  - `openspec-kit2/docs/roadmap-as-idea.md`, with
    `workspace/docs/planning-lead.md` for its reasoning only (it is
    superseded);
  - `openspec-kit2/docs/infrastructure-requirements.md` §1, §2 and §4;
  - the [2026-11-15 design review](evidence/2026-11-15-simplest-design-review.md),
    including its list of conflicts and gaps in the adopted design and
    drafts;
  - today's `AGENTS.md` block and Pi extension, as the baseline the focus
    design replaces;
  - the improvement packets
    [`add-bounded-cheap-classifier`](../../../improvements/archive/2026-11-30-add-bounded-cheap-classifier/)
    (read only to confirm that the reserve reminder, a static line from the
    label, needs no classifier) and
    [`guard-bulk-rewrite-commands`](../../../improvements/archive/2026-11-30-guard-bulk-rewrite-commands/)
    (a v1 guard, consistent with "no tool guard" in v2), read as inputs and
    left in place.
- **Why here:** The cutover needs it, and the runtime builds it after C3. It
  needs A3's answers to the infrastructure questions. It is text only, so it
  comes before the session mechanics that depend on it.
- **Dependencies:** A3. It can start now. Routing rows that later
  sittings produce are placed against A6a's design, or held for A4b.
- **Boundaries:**
  - Its first sitting applies the drift rule to the sources it reads, from
    `64424a6f` to its base, with a sampled audit.
  - The full session graph, control panel, inbox and escalation ladder are
    not designed here. Today's model tiers and the round limit stay.
  - No new engine, store or state machine.
  - Today's working modes, frame confirmation and footer stay in v1 until
    cutover.
  - The real-use proofs run in Pi only; no proof is required in another
    harness.
- **Primary real-use proof:**
  - In a replayed real change, an insight for another idea is written as a
    follow-up without leaving the action, is raised by the agent with
    "later or now?", and reaches that idea's destination at completion.
  - On two real overlapping ideas, one approved list merges them, and the
    trace table accounts for every part of the closed idea.
  - Late in a long session, with no hook, an owner message that switches
    target is routed; a DIRECT request is confirmed and labelled; a session
    with no label writes nothing. If the switch is missed, the reserve
    reminder is adopted and the proof rerun.
  - The audit confirms that every `routing-layer:<topic>` row held when A6a
    runs has a destination.

### A6b. Design the planner session, route launches and new sessions

- **Status:** Done; [design-planner-session-and-launches](../../../openspec/changes/archive/2026-11-17-design-planner-session-and-launches/).
- **Delivered differently (owner decisions, 2026-11-16).** The delivered
  design is in `workspace/drafts/sessions.md` and
  `workspace/drafts/sessions.mapping.md` ("Departures" and "Held for
  others"). It differs from the outcome below in these ways:
  - A return to a planner session that cannot take it now is left in the
    records, not delivered (D1).
  - An executor profile is proposed; a profile never fixes a model (D2).
  - Two clauses of today's launch baseline are not carried, and
    `session-launch` keeps its id and heading (D3, D4).
  - A context-carrying branch is designed now, not only "if a real case
    shows" it is needed. A branch may also run on another model (D5).
  - Execution follows the owner's approval of the meaning, with no
    separate execution approval. The replacement text for the planning
    actions and three shared rules, H-S23 to H-S29, lies outside this
    item and is held for A4b (D6).
  - Paseo stays, as one adapter of the session interface, with one Paseo
    workspace for each idea and each change. The rules and command text
    name no harness (D7).
  - A change's planner session works in the primary checkout, and the
    cleanup after an integration brings that checkout's default branch up
    to date when it is clean.
  - Held for others: the exact texts H-S1 to H-S30 and the open point on
    sessions that share the primary checkout, for A4b; the live proofs of
    every adapter line, and the Paseo adapter with its gaps, for the
    runtime; the model each planning step uses, for the owner as a later
    item.
- **Outcome:** One agreed design, drafted as actions and rules in the
  schema's shape, for working through one session:
  - **One owner-facing session per target**, the target's planner session.
    Every action with Profile `planner` and Context `same` runs in it, and
    the schema's `same` is reworded to mean "the session of this action's
    profile for this target", not "the invoking session".
  - **Every route says one of three things:** continue here; start a fresh
    session, which returns to its caller; or return to the target's planner
    session.
  - **Questions come through the planner.** A worker or executor that needs
    the owner returns blocked, with its exact question. It does not wait.
    The planner quotes the question at a stop, naming the session that
    asked, and the owner's answer reaches the next worker in the owner's
    words, from the records.
  - **Route launches without manual owner steps**, with the model the
    plan or the agreed orchestration names, and under `launch-approval`, through the harness-neutral session
    interface. They match or beat today's handoffs and work sessions, which
    are the baseline. An idea's planner session gets a label, as a change's
    does.
  - **A new session from a follow-up.** One step turns a follow-up taken
    "now" into a fresh planner session for its destination, found later
    from the idea's commits and their trailers. Pi's own context-carrying
    fork is added only if a real case shows that the conversation itself was
    the needed input.
  - **A harness-neutral session interface.** One interface in the `osgk`
    helper covers what depends on the harness: start a session with its
    profile, model and label; send a return; wait for or read a result;
    find a target's sessions; read or write the label; and close. The Pi
    adapter uses Pi's own session creation, which the runtime's B3 spike
    proved. Every operation names what a Claude Code adapter would need.
    Nothing in the design depends on Paseo. A6b lists every place where
    adopted `framework.md` text or A6a's drafts name Paseo or today's
    `session-launch`, and drafts the replacement, held for A4b.
  - **Flexible orchestration.** The framework's routes, profiles and
    models are a default pattern, never a fixed one. When the owner's
    intent or objective is best met by a specific sequence of orchestrated
    agents, sessions and models, the framework accommodates it in either
    of two ways: the owner prescribes the sequence, in any detail, from
    naming one model to laying out every step; or the owner asks the agent
    to design it, and the agent proposes the sequence, with models and
    sessions for each part. Changing the orchestration needs no design
    change, and the default pattern applies only where the owner or an
    agreed orchestration says nothing. The plan-named model, the model
    tiers and the executor-level rule are parts of the default pattern.
    A6a's sittings table is an example of a sequence the agent designed
    and the owner approved. A6b proposes, for the owner's decision: an
    agent-designed sequence is approved by the owner before use; the agreed
    sequence is recorded with the target; a departure from it returns to
    the owner; and an orchestration changes who does the work and with
    which model, not which records, approvals and reviews apply.
  - **Cleanup at every integration** (A6a's held item H-L1, widened by the
    owner on 2026-11-16). In today's kit the sweep of other leftovers runs
    in Roadmap Develop. In the new framework, every route that integrates a branch
    into the default branch, whatever its target, ends with cleanup: the
    integrated branch and its worktree, and the dead branches, stale
    worktrees, ended sessions and other leftovers found then. What the
    owner has released, or what the operation itself created and finished
    with, is removed; everything else is listed for the owner with a
    recommendation, and the owner's answer is applied. The same cleanup is
    a third moment for `osgk follow-up list --orphaned`, so A6b amends
    A6a's rule that lists orphaned follow-ups at two moments only. It also
    covers proposed ideas that never align with any
    work. The design decides which leftovers are covered, and starts from
    today's `osgk branch-cleanup` and its release rules.
- **Inputs:**
  - A6a's design, with its held items H-A6b-1 to H-A6b-8 in
    `workspace/drafts/routing.mapping.md`. Among them, H-A6b-7 is the
    footer: whether a session shows its state in each turn, and how. The
    owner answered that A6b decides it, starting from what the harness's
    own display shows (Pi's, not Paseo's), without depending on it;
    an agent-written line is added only if A4b's live test shows the label
    is not kept in view without one;
  - the [2026-11-15 design review](evidence/2026-11-15-simplest-design-review.md),
    section 3 items 2 (`same` once Execute runs fresh) and 7 (where an
    executor's owner question is asked);
  - the current kit's `session-handoff` helper, planner and executor labels,
    work sessions and work returns, as the baseline the launches must match;
  - the improvement packets
    [`title-close-and-resume-job-workers`](../../../improvements/archive/2026-11-30-title-close-and-resume-job-workers/),
    [`kit-work-return-across-worktrees`](../../../improvements/archive/2026-11-21-kit-work-return-across-worktrees/)
    and
    [`optimize-harness-context-compaction`](../../../improvements/archive/2026-11-30-optimize-harness-context-compaction/)
    (the planner session is long-lived), read as inputs and left in place;
  - held item H-L1 in `workspace/drafts/routing.mapping.md` and A6a's
    cleanup moments (`routing.follow-up-outcomes` › "Cleanup"), with
    today's cleanup rules in `.openspec-kit/standards/operations-and-handoffs.md`
    ("Assess and clean integrated residue");
  - the escalation rules of the owner-configured models roadmap;
  - the runtime's B3 spike on commit trailers and sessions.
- **Why here:** It depends on A6a's routes and follow-ups, and on the helper
  as it is now.
- **Dependencies:** A6a.
- **Boundaries:**
  - Its first sitting applies the drift rule to the launch and session
    sources it reads, from the frame ledger's recorded base to its own.
  - No inbox, no two-way messaging and no session graph. A harness display
    may show sessions, but the kit does not depend on one. Delivering the
    owner's reply live to the session that asked waits for the inbox, after
    cutover.
  - One session interface, with Pi as the only adapter designed in full.
    No Claude Code adapter is built. No stored session index.
  - Design only: nothing is built. The live proofs of the interface are
    the runtime's, which builds it.
  - If Change Initiate finds it too large for one change, A6b splits
    through a roadmap update into the planner session and routes, then the
    session interface, orchestration and cleanup.
  - No new engine, store or state machine.
- **Primary real-use proof:** paper replays of real sessions from today's
  kit against the design:
  - the owner speaks only to the planner session; an executor's question
    reaches the owner there, quoted, and the answer reaches the next worker
    in the owner's words;
  - a route to a fresh-context review launches without manual steps and
    returns to the planner session;
  - a follow-up taken "now" opens a new planner session for a new idea in
    one step, and that session is found from the idea's commits;
  - a real orchestrated sequence, such as A6a's sittings, is expressed in
    the design and traced step by step through the interface's operations,
    with nothing missing;
  - the interface's operations are listed, and none names Paseo or
    something only Pi has;
  - the cleanup at integration, replayed against a real change's
    completion and a real roadmap's publication, removes the
    integrated branch and the leftovers the owner released, and lists every
    other dead branch, stale worktree and orphaned follow-up for the owner.

### A1d. Account for every mechanical step and code-held behaviour

- **Status:** Done; [account-for-mechanics-and-code](../../../openspec/changes/archive/2026-11-17-account-for-mechanics-and-code/).
- **Outcome:** One inventory, kept in the roadmap workspace, that works in
  four directions:
  - **Steps to helpers.** Every step in the thirteen actions and the A6a
    and A6b designs that reads or writes by fixed procedure is named to an existing
    kit command, a fact and the helper that reads it, an existing H item in
    `openspec-kit2/docs/rule-mechanics.md`, or a new H item. This
    includes A6a's held item H-A1d-1, the implementation of the helper
    `osgk follow-up`: writing a follow-up file for the `ideas` branch from
    a checkout on another branch, making follow-ups that are written but
    not yet committed visible to the next action, and publishing the
    `ideas` branch under the repository's publication policy.
  - **Code to design.** Every guard, hook, failure code with its recovery
    class, and rule held only in code, in the kit's Pi extension and
    `.openspec-kit/lib/`, gets a home in the design: a rule, a helper, a
    runtime guard, or a drop the owner approves. Each part of the Pi
    extension is classed as dropped, moved into an `osgk` command, or kept in
    the Pi adapter, behind one of A6b's interface operations; a part that
    fits no operation is a gap returned to A6b's design. Each part of
    today's kit that depends on Paseo is classed as retired at cutover or
    moved behind the session interface; for the owner's installation, that
    means into the Paseo adapter (A6b's departure D7). The failure codes of the context binding take
    one disposition, retired with the binding, when A6a retires it.
    Examples are the Governance
    reminder on each owner message, the recovery classes (`retry-safe`,
    `re-establish`, `new-session`, `owner-action`, `stop`), the refusal of
    overlapping Bash calls and the "do not rerun" rule after a timeout.
  - **Tests to drafts.** Each test file in the kit's suite is matched to
    the draft rule or helper that covers its behaviour, or recorded as a
    gap. Tests of code that v2 retires, such as the context binding, are
    recorded as retired with it.

  - **Facts and observations.** Every fact that an action or step needs, in
    `framework.md` and in every draft (A1a, A1b, A1c, A6a and A6b), is
    listed: what it is, where it comes from and when it is read. Each one
    is given an observer: an existing kit command or library function that
    already reads it, or a new H item. Each helper and library function
    that reads project, Git, OpenSpec or session state is matched to the
    facts it can supply, so that facts read twice or not at all show. Where
    a step relies on a fact that the agent would otherwise remember or
    reconstruct, a drafted observe step or fact definition is held for
    A4b. Owner, 2026-11-17.

  Steps that now spell out the mechanics in prose, and any gap found, get
  drafted rewrites held for A4b.
- **Why here:** The conversion read the kit's standards, skills and specs,
  but hardly its code or tests. The A1a and A1b drafts were not checked
  against `rule-mechanics.md`, which has not been revisited since 2026-10.
  The extension's failure codes and most `.openspec-kit/lib/` rules appear
  nowhere in the design. `framework.md` defines eight facts, each with the
  helper that observes it. No one has checked whether the drafts' steps
  read every fact they need through a defined fact and its observer. Accounting for them before adoption keeps the
  cutover from dropping them silently, and is cheaper than revising adopted
  text later.
- **Dependencies:** A1c, A6a, A6b.
- **Boundaries:**
  - Names and drafts; builds no helper or guard. The runtime roadmap builds
    them.
  - Nothing under `openspec-kit2/` changes; A4b carries the results there.
  - If Change Initiate finds it too large for one change, A1d splits through
    a roadmap update: facts, observations and steps to helpers first, then
    code and tests.
- **Primary real-use proof:** Replay `draft-execute-workflow`'s Change
  Complete run against the drafted `change.complete`. Every step done there
  by hand maps to a named helper or H item, including the pre-integration
  check on the merged tree, the session-file mapping for the cost record,
  and the link and evidence steps. Every failure code that run hit
  (`osgk-native-bash-overlap-unsupported`, `osgk-native-timeout`) maps to
  its home in the design. Every fact that run used maps to a defined fact
  and its observer.

### A4b. Adopt the remaining drafts

- **Status:** Done; [adopt-remaining-drafts](../../../openspec/changes/archive/2026-11-18-adopt-remaining-drafts/).
- **Outcome:** `framework.md` holds all thirteen actions and the A6a and A6b
  designs.
  All drafts are retired to history. `framework.md` is the one design text.
  It also takes item 43 (d): schema §5's list of conditional records, and
  the schema's opening paragraph that still calls it a draft. It applies the
  owner's 2026-11-15 execution decisions at adoption, as recorded decisions
  and not new design: `change.execute` at Context `fresh` with the
  executor's level taken from the plan's marks, the `do-here` and
  `delegate-tasks` pair, and the matching wording in the tasks template,
  `change.write` and the `worker` profile. The executor-level rule is
  revisited after the runtime's B5. It updates
  the helper list in `rule-mechanics.md` from A1d's inventory.
  From A6a it adopts the held items in `workspace/drafts/routing.mapping.md`
  with their exact text: H-R1 to H-R20, H-A4b-1 to H-A4b-6 (the two
  borderline omissions of H-A4b-6 stand) and the carried items C3-1 to
  C3-3. It applies the owner's answer to Q14: "roadmap" and "improvement"
  end at cutover, so A4b removes the sentence of `routing.target` that
  names them. From A6b it adopts the held items in
  `workspace/drafts/sessions.mapping.md` with their exact text: H-S1 to
  H-S30, including the replacements for adopted text that names Paseo or
  today's `session-launch`. No rule or command text in `framework.md` then
  names Paseo; only the adapter tables do. From A1d it adopts the held items
  in `workspace/drafts/mechanics.mapping.md` with their exact text: the 78
  items marked held among H-M1 to H-M88. The 10 withdrawn items are not
  adopted.
- **Why last:** It closes the design that the cutover makes normative.
- **Dependencies:** A1c, A6a, A6b, A1d.
- **Boundaries:**
  - Adoption only, with no new design, except the two live proofs A6a
    held for it: the DIRECT wording (H-A4b-3) and the label re-read
    (H-A4b-4), each proved live in the adopted rule set before cutover.
    A6b adds three exceptions: the live proof that admits
    `sessions.planner` to the always-on set; the written state line, added
    only if that live test shows the label is lost without one; and the
    owner's decision on the two cases where several sessions share the
    primary checkout (`workspace/drafts/sessions.mapping.md`, "Sessions
    that share the primary checkout: the two cases").
  - A final drift sweep runs for every ledger from its own recorded base to
    A4b's base, so the adopted text matches the kit at cutover. It also
    places the accepted requirements that reached `main` after the ledgers
    were written, such as the two A6a recorded as "not in ledger"
    (`governed-review`, "A running local review is polled until it ends",
    and `change-completion`, "A reused result is recorded as reused").
  - The front end shows every view, and `/drafts` is either reworked or
    deliberately retired, never left broken.
- **Primary real-use proof:** Every `routing-layer:<topic>` row in every
  ledger has a destination. The runtime's C4 to C6 and the idea-relationship
  build start from this text without needing any draft. `framework.md`'s
  check is at zero, and `check-server` reports 0 problems.

## Completion

The roadmap is complete when A4b is accepted. The runtime roadmap's cutover
then decides how and when `framework.md` becomes normative. This roadmap
grants no implementation, planning or publication authority. Each item starts
only through Change Initiate.

- **Status (2026-11-18):** Realized. A4b was accepted and completed as
  [adopt-remaining-drafts](../../../openspec/changes/archive/2026-11-18-adopt-remaining-drafts/),
  merged as `main@85b167f0`, so every item is Done. `framework.md` is the
  one design text, and the drafts are retired to
  `workspace/history/adopted-drafts/`. A4b's live proofs are partly met:
  claim LC3 is proved live, and LC1, LC2 and LC4 are recorded limitations
  that the owner handed to the runtime to prove before cutover
  (`workspace/HANDOFF.md`, item 44 (e)).
- **This collection stays in place.** The runtime roadmap, `AGENTS.md`,
  the documentation map, the `openspec-kit2` README and docs and two
  improvement packets link into `workspace/`. Archiving the collection is
  a separate Roadmap Develop decision, taken when those links can move.
