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

The draft and handoff were local-only until A5 imported them; they are now
at `roadmaps/action-framework-conversion/workspace/docs/kit-roadmap-draft.md` and `roadmaps/action-framework-conversion/workspace/HANDOFF.md`.
Open-item numbers below refer to `HANDOFF.md` §c.

The full method, its reasons, its evidence and its models are in the
[conversion process brief](conversion-process.md).

## Supersedes

This roadmap supersedes the archived
[CLI agent actions roadmap](../archive/2026-10-28-cli-agent-actions/roadmap.md).
Its [superseded disposition](../archive/2026-10-28-cli-agent-actions/roadmap.md#superseded-disposition)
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
- a design for routing and idea relationships (A6) that covers:
  - the adapter between the actions and today's Governance routing;
  - the operations across related ideas;
  - the content-trace rule;
  - the session index and fork;
  - automatic route launches through one launch interface, with the session
    metadata entry;
  - the per-message scope check;
- the answers to the owner's open questions (A3).

**After cutover, under the revised
[owner-configured models roadmap](../owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md):**

- the escalation ladder and the inbox;
- Pi-native session creation, only if the runtime's B3 shows it cannot be
  built before cutover;
- the session graph and project control panel, starting with the Paseo panel
  spike;
- the isolated-review tuning.

That roadmap is revised separately, after this one and the runtime roadmap
exist.

**Also after cutover:** domain packs, captured separately as an improvement.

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
- **Move things upstream.** Use what Pi, Git and OpenSpec provide natively,
  and write kit code only where they lack something. Paseo is a display and
  convenience layer, never the record or the launcher of record.
- **The agent does the thinking.** Where a design needs judgment (idea
  relationships, routing), the design relies on the agent's own analysis and
  records it, and adds no engine, store or state machine. Consistency comes
  from approvals, ledger entries and checks.

## Concurrency with the runtime roadmap

| Phase | This roadmap | Runtime roadmap, in parallel |
|---|---|---|
| Start | A5, then A0 | — |
| After A0 | A2 (A3 can start with A0), then A4a | B1, then B1b; B3 |
| Middle | A1a, A1b, A1c and A6 | C1 (needs A4a); C2 (needs B3, and A1a for the `of:` shape) |
| Late | A1d, then A4b | C3 to C6 as their workflows are adopted; the idea-relationship build after A6 |

The runtime roadmap owns its own items and dependencies. This table only shows
where the two meet.

## Current sequence (2026-11-02)

### A5. Bootstrap `openspec-kit2/`

- **Status:** Done; [bootstrap-openspec-kit2](../../openspec/changes/archive/2026-10-28-bootstrap-openspec-kit2/).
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

- **Status:** Done; [move-conversion-kit-checkpoint](../../openspec/changes/archive/2026-11-02-move-conversion-kit-checkpoint/).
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

- **Status:** Done; [clean-planning-mapping](../../openspec/changes/archive/2026-11-02-clean-planning-mapping/).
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

- **Status:** Done; [answer-conversion-open-questions](../../openspec/changes/archive/2026-11-03-answer-conversion-open-questions/).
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
  ([design inputs](../action-framework/b1-design-inputs.md)) raises:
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

- **Status:** Done; [adopt-planning-frame-change-drafts](../../openspec/changes/archive/2026-11-03-adopt-planning-frame-change-drafts/).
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
  planning](../../improvements/archive/2026-10-28-documentation-family-authoring-in-planning/disposition.md).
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

- **Status:** Done; [draft-review-workflow](../../openspec/changes/archive/2026-11-09-draft-review-workflow/).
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

- **Status:** Done; [draft-execute-workflow](../../openspec/changes/archive/2026-11-09-draft-execute-workflow/).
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

- **Status:** Done; [draft-complete-workflow](../../openspec/changes/archive/2026-11-10-draft-complete-workflow/).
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

### A6. Design routing, idea relationships and route launches

- **Status:** Proposed.
- **Outcome:** One agreed design, drafted as actions in the schema's shape,
  for six parts.
  - **The routing adapter.** Every row the ledgers hold as
    `routing-layer:<topic>` is resolved one of three ways: handled by today's
    Governance, adapter work, or after cutover. The adapter itself:
    - teaches Governance the new target kinds (ideas, sequences) and entry
      actions;
    - writes owner feedback on drafted work as an open line for
      `review.dispose`;
    - takes the "route elsewhere" and "withdraw" escapes.
  - **Operations across related ideas.** One lightweight workflow covers:
    - redirecting one idea into another;
    - merging two ideas;
    - splitting an idea;
    - changing two ideas so they overlap less;
    - taking coordinated actions across two or more ideas at once;
    - folding an idea into a sequence, or merging it into an existing one.
    The agent reads the ideas involved and recommends a list of operations;
    the owner approves the list once; the agent carries the operations out
    step by step, with ledger entries on every idea touched and one commit
    per step.
  - **The content-trace rule.** A source idea is disposed of only when every
    piece of its content is traced to the idea, sequence or entry that now
    holds it. A review step checks that trace before the disposal is written;
    until then the idea stays open. No intellectual content is lost.
  - **The session metadata entry, index and fork.** When a session starts,
    the kit writes one metadata entry into it: target, action, route commit
    and parent session. The entry is a label, not a binding; the ledgers and
    route commits stay the source of truth. With the commit trailers, a
    session can be found from a commit and a commit from a session. A small
    index lists each idea's sessions and content. One command forks any
    session into a new or existing idea, through Pi's own fork.
  - **Automatic route launches.** Each route says whether the next action
    continues in the same context or starts in a fresh one. Fresh sessions
    are launched without manual owner steps, with the plan-named model and
    under `launch-approval`, at least as well as the current kit's handoffs.
    Every route launches through one launch interface whose backend can
    change: Pi-native creation where the runtime's B3 shows it works,
    otherwise today's Paseo launcher.
  - **The per-message scope check.** A Pi extension hook classifies each
    owner message against the target and action in the session's metadata
    entry, using `routing.owner-messages`: an answer, a question, feedback,
    or a new request or target switch, which goes to routing. It replaces
    the current per-turn integrity binding, whose authority role the
    ledgers and admission take over. The design confirms that admission at
    each action's start gives the protection the binding gave.
- **Inputs:**
  - the held routing rows;
  - `docs/planning-lead.md`, extended rather than replaced;
  - `docs/infrastructure-requirements.md` §1, §2 and §4;
  - the escalation rules of the owner-configured models roadmap;
  - the current kit's `session-handoff` helper, model roles and Pi
    extension, as the baseline the launches must match;
  - from the runtime's B1 run, a related-targets view that shows ideas and
    changes together.
- **Why here:** The cutover needs it, and the runtime builds it after C3. It
  needs A3's answers to the infrastructure questions.
- **Dependencies:** A3. It can run alongside A1. Routing rows that the A1
  sittings produce after A6 is accepted are placed by those sittings against
  A6's design, or held for A4b.
- **Boundaries:**
  - The full session graph, control panel, inbox and escalation ladder are
    not designed here. Today's model tiers and the round limit stay.
  - No new engine, store or state machine.
  - Today's working modes, frame confirmation and footer stay until cutover.
  - If Change Initiate finds the six parts too large for one change, A6
    splits through a roadmap update into routing and idea relationships,
    then route launches and the scope check.
- **Primary real-use proof:** Replayed on two real overlapping ideas, the
  drafted workflow:
  - recommends a merge and a redirect;
  - after one approval, carries them out step by step;
  - leaves a trace that accounts for every piece of the source ideas'
    content.
  Replayed on a real change, a route to a fresh-context review launches
  without manual steps, and an owner message that switches target is caught
  and sent to routing.
  The audit confirms that every `routing-layer:<topic>` row held when A6 runs has a
  destination.

### A1d. Account for every mechanical step and code-held behaviour

- **Status:** Proposed.
- **Outcome:** One inventory, kept in the roadmap workspace, that works in
  three directions:
  - **Steps to helpers.** Every step in the thirteen actions and the A6
    design that reads or writes by fixed procedure is named to an existing
    kit command, a fact and the helper that reads it, an existing H item in
    `openspec-kit2/docs/rule-mechanics.md`, or a new H item.
  - **Code to design.** Every guard, hook, failure code with its recovery
    class, and rule held only in code, in the kit's Pi extension and
    `.openspec-kit/lib/`, gets a home in the design: a rule, a helper, a
    runtime guard, or a drop the owner approves. Examples are the Governance
    reminder on each owner message, the recovery classes (`retry-safe`,
    `re-establish`, `new-session`, `owner-action`, `stop`), the refusal of
    overlapping Bash calls and the "do not rerun" rule after a timeout.
  - **Tests to drafts.** Each test file in the kit's suite is matched to
    the draft rule or helper that covers its behaviour, or recorded as a
    gap.

  Steps that now spell out the mechanics in prose, and any gap found, get
  drafted rewrites held for A4b.
- **Why here:** The conversion read the kit's standards, skills and specs,
  but hardly its code or tests. The A1a and A1b drafts were not checked
  against `rule-mechanics.md`, which has not been revisited since 2026-10.
  The extension's failure codes and most `.openspec-kit/lib/` rules appear
  nowhere in the design. Accounting for them before adoption keeps the
  cutover from dropping them silently, and is cheaper than revising adopted
  text later.
- **Dependencies:** A1c, A6.
- **Boundaries:**
  - Names and drafts; builds no helper or guard. The runtime roadmap builds
    them.
  - Nothing under `openspec-kit2/` changes; A4b carries the results there.
  - If Change Initiate finds it too large for one change, A1d splits through
    a roadmap update into steps and code, then the tests pass.
- **Primary real-use proof:** Replay `draft-execute-workflow`'s Change
  Complete run against the drafted `change.complete`. Every step done there
  by hand maps to a named helper or H item, including the pre-integration
  check on the merged tree, the session-file mapping for the cost record,
  and the link and evidence steps. Every failure code that run hit
  (`osgk-native-bash-overlap-unsupported`, `osgk-native-timeout`) maps to
  its home in the design.

### A4b. Adopt the remaining drafts

- **Status:** Proposed.
- **Outcome:** `framework.md` holds all thirteen actions and the A6 design.
  All drafts are retired to history. `framework.md` is the one design text.
  It also takes item 43 (d): schema §5's list of conditional records, and
  the schema's opening paragraph that still calls it a draft. It updates
  the helper list in `rule-mechanics.md` from A1d's inventory.
- **Why last:** It closes the design that the cutover makes normative.
- **Dependencies:** A1c, A6, A1d.
- **Boundaries:**
  - Adoption only, with no new design.
  - A final drift sweep runs from the last checkpoint to A4b's base, so the
    adopted text matches the kit at cutover.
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
