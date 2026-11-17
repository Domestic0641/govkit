# Action framework runtime and cutover

## Objective and audience

Build the runtime for the action framework from the adopted `framework.md`,
prove it in a separate test environment, and cut the kit over to it. After
cutover, OSGK's workflow layer is thirteen actions run by action commands, with
records in ledgers, in place of today's skills.

This roadmap is for the kit's owner and the agents who carry out its items.
The design comes from the
[action framework conversion roadmap](../action-framework-conversion/roadmap.md),
which finishes the design and adopts it. This roadmap builds, proves and
adopts that design.

## Source direction

- **Owner, 2026-10-27.** Develop the roadmap from the `osgk-design` closing
  draft (`docs/kit-roadmap-draft.md` at tag `osgk-design-final`, at
  `roadmaps/action-framework-conversion/workspace/docs/kit-roadmap-draft.md` after conversion item A5). The
  following are owner direction:
  - the draft's objective;
  - groups B and C;
  - the order and dependencies;
  - the owner decisions;
  - item C9.
- **Owner, 2026-10-28.**
  - **No selector.** The new framework (v2) is a separate test product. It is
    tested in a controlled environment and adopted only once proven. The kit
    in use (v1) stays unchanged until cutover.
  - **The promotion rule is the cutover bar.**
  - **Before cutover the runtime must include:**
    - the routing adapter;
    - the workflow for related ideas;
    - the session index and fork.
  - **Today's tools keep working.** Paseo interaction, session management
    and Governance routing continue as they are. Rebuilding them is not part
    of the minimum for cutover.
  - **Later work moves to the owner-configured models roadmap.** The session
    graph, panel, inbox and escalation, the isolated-review tuning, and the
    Paseo panel spike come after cutover.
  - **Runtime and conversion work run concurrently.**
- **Owner, 2026-10-28, later.**
  - **Seamless routing at cutover.** Routes hand off without manual owner
    steps, in the same context or a fresh one, at least as well as the
    current kit.
  - **Scope check on every message.** A per-message scope check replaces
    the per-turn integrity binding.
  - **Move things upstream.** Session management moves from Paseo into Pi.
  - **Escalation ladder after cutover.** Cutover keeps today's model tiers
    and the round limit.
- **Owner, 2026-11-15, 2026-11-16 and after A6b's audit.** The design
  decisions are recorded in the conversion roadmap's
  [source direction](../action-framework-conversion/roadmap.md#source-direction);
  this roadmap builds them. Here they change the entries above as follows:
  - **The simplest design (2026-11-15).** There is no per-message hook:
    the scope check is a static rule the agent applies, with the session
    label and admission at each action start. No session index is stored:
    a target's sessions are found from its commits and their trailers.
    Anything noticed for another target is written as a follow-up, and
    each target has one owner-facing planner session. "The workflow for
    related ideas" is met by two rules, *primary idea first* and *close
    with a trace*, with no separate action or approved list of operations.
  - **The kit after cutover (2026-11-16).** The design describes how the
    kit runs after cutover. "Today's tools keep working" holds until
    cutover. Route launches go through one harness-neutral session
    interface, which replaces "Session management moves from Paseo into
    Pi". The framework accommodates any orchestrated sequence of agents
    and models that the owner prescribes or asks the agent to design. Every
    route that integrates a branch ends with cleanup (conversion A6b; the
    owner's direction of 2026-11-16 is in that roadmap's review record).
  - **Paseo stays, as one adapter (after A6b's audit, 2026-11-16).** The
    owner works through Paseo and chose to keep it as one adapter of the
    session interface, with one Paseo workspace for each idea and each
    change. No rule or command text depends on Paseo, and the kit can still
    run through another adapter.
  - **Fork.** "The session index and fork" becomes no stored index, a new
    planner session from a follow-up, and the interface's `branch`
    operation: a new session that carries a
    conversation, possibly on another model.
- **Owner, 2026-11-17: where ideas and changes live in Git.** After an
  independent assessment of four options, the owner chose option 3. Ideas
  stay together on the orphan `ideas` branch, as designed. Each change gets
  its own branch and worktree when its meaning is approved at
  `change.propose`, and keeps them until it completes. This reverses
  principle 15's "planning does not fork" (settled 2026-10-25) for changes,
  and keeps it for ideas. The owner's criteria were fewer commits to
  `main`, no conflicts between agents, and less overhead and complexity.
  The options, evidence, conditions and revisit points are in
  [placement-decision.md](placement-decision.md). Item P adopts the
  decision into the design text before C3 and R build on it.

## Principles

- **Build only from adopted text.** An item builds only from what
  `framework.md` holds after the conversion roadmap's A4a or A4b. It never
  builds from drafts still in progress. A later design change reaches built
  work as a bounded update. A design change the owner decides after
  adoption is adopted into `framework.md` by its own item before the items
  that build it, as P does for the placement decision.
- **The v2 test environment.** Before cutover, every live run of v2 happens
  in a dedicated test checkout where v2 is installed and v1 is not. The
  checkout uses real ideas, plans and changes, replayed there. The kit's own
  governed work stays on v1 until C7.
- **Reuse today's helpers.** Existing kit commands are reused or extended,
  not rebuilt. These include `session-launch`, `model-roles`, `worktree`,
  `reviewer-dispatch`, `integrate`, `branch-cleanup`, `admission`,
  `plan-readiness`, `target-creation-check`, the OpenSpec CLI and the parts
  of the kit's Pi extension that conversion A1d keeps in the Pi adapter. The draft's list of adapted and new tooling is the starting
  inventory. Each helper is confirmed against `.openspec-kit/bin/` when an
  item uses it.
- **The front end stays working.** `bin/framework-server.mjs` must work after
  every item. Any item that moves, renames or retires something the server
  reads updates the server in the same change. Its verification includes
  `node bin/check-server.mjs` with 0 problems.
- **Experiments come before the builds they test.** Each B item has pass and
  fail criteria. A failure changes the design of the build that follows it
  before that build starts.
- **Move things upstream.** Use what the harness, Git and OpenSpec provide
  natively, and write kit code only where they lack something. Until
  cutover, Paseo is a display and convenience layer, never the record or
  the launcher of record. After cutover no rule depends on Paseo; it is one
  adapter of the session interface, the one the owner's installation uses.
- **Simplest design first; no governance in harness extensions.** Build the
  simplest design that meets the goal. Rules live in the static instruction
  file; admission, the session label and governed commits live in `osgk`
  commands. A harness extension holds only optional conveniences. What
  depends on the harness sits behind the session interface's adapters.
- **Enforce the existing protected-meaning rule.** The runtime applies
  `planning.protected-meaning` as the design states it: the owner approves
  the overall intent and shape, and the agent records it. Corrections inside
  the approved intent need no second stop; only a substantive change goes
  back to the owner. This is not a new principle. The owner restated it
  after B1 (Human Acceptance 2); how it applies to `idea.intent` is design
  input ([B1 design inputs](b1-design-inputs.md)).
- **The agent does the thinking.** The runtime renders, records, checks and
  commits. It adds no engine that makes judgments the action leaves to the
  agent.

## The cutover line

**Needed before cutover:**

- all thirteen actions running from action commands, with route commits;
- automatic route handoffs, in the same context or a fresh one, at least as
  good as the current kit's, through one harness-neutral session interface
  with adapters for Pi and for Paseo;
- focus without a hook: the static scope rule, the session label and
  admission at each action start;
- the ledger layer and `sequence-status`;
- the routing adapter; follow-ups; the related-ideas rules *primary idea
  first* and *close with a trace*; one planner session per target and a
  new planner session from a follow-up; the `branch` operation, or its
  written fallback where an adapter cannot branch; flexible orchestration;
  and cleanup at every integration;
- the front end as the governed way to configure the kit;
- B1, B2, B3 and B5 passed;
- a v1-versus-v2 comparison that meets the promotion rule;
- a migration rule for work in flight.

**After cutover, under the
[owner-configured models roadmap](../owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md)
once it is revised:**

- the escalation ladder and the inbox;
- the draft's B4 (whether isolated review is worth its cost);
- B6 (the Paseo panel spike); whether it returns, now that Paseo stays as
  one adapter, is that roadmap's decision;
- C8 (the session graph, control panel and inbox).

Until that revision, those items stay recorded in the `osgk-design` draft and
here.

## Current sequence (2026-10-28)

Item letters follow the draft. R is new, and P was added on 2026-11-17.

### B1. Hand-rendered card run

- **Status:** Done; [runtime-hand-rendered-card-run](../../openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run).
- **Question:** Can an agent run a real idea through `idea.intent` from a
  card rendered by hand, and write a correct intent entry and review line?
  The card holds:
  - the action;
  - its cited rules, pasted or linked;
  - the open-items block;
  - the record template.
- **Pass:** On one real idea, the agent:
  - follows the steps in order;
  - stops for the owner's approval where the card says;
  - writes an intent entry that matches the template and the approved
    objective;
  - has the review step check that entry.
  The owner judges it no worse than today's Change Initiate start.
- **Fail:** The agent skips or merges steps, or needs material the card does
  not carry. The failure is recorded as a renderer requirement for C1.
- **Why first:** It tests whether the renderer's output is enough before the
  renderer is built.
- **Dependencies:** Conversion A5. It runs on `idea.intent` as drafted. If
  A4a has already adopted it, it runs on the adopted text.
- **Boundaries:** Experiment only; nothing is built.
- **Primary real-use proof:** The run itself, on a real idea.

### B1b. Card efficiency (phase 2)

- **Status:** Done; [runtime-card-efficiency](../../openspec/changes/archive/2026-10-29-runtime-card-efficiency/).
- **Question:** Can the card be made smaller, and need fewer owner stops,
  without losing compliance? Source: B1's
  [report](../../openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run/report.md),
  section 7.
- **Steps:**
  1. Fix the card for compliance rows 3 (reading full spec text) and 15
     (the research template's `outcome` line). H4 and H6 depend on these.
  2. Test the hypotheses one at a time, in this order:
     - H1, the decision boundary for objectives (one stop instead of two);
     - H6, templates by reference;
     - H3, always-on rules and the preamble in `AGENTS.md`;
     - H5, a shorter how-to and step legend;
     - H4, facts on demand;
     - H2, thin references for rules.
  3. Combine hypotheses only after each passes alone.
- **Pass and fail:** Each hypothesis uses its test in report section 7. A
  failure keeps B1's layout for that part.
- **Why here:** It settles the card layout before C1 builds the renderer.
- **Dependencies:** B1. It can run alongside B3.
- **Gates:** C1's card layout. The H3 result also feeds C3's split between
  the card and `AGENTS.md`.
- **Boundaries:**
  - Experiment only: reruns on cards in a scratch clone, as in B1. Nothing
    is built.
  - H7 (serving the action as structured data) is excluded; it needs its own
    design and goes to C1 (conversion A3 moved it there).
- **Primary real-use proof:** The reruns on a real idea, each with its
  compliance table.

### B3. Git and Pi spike

- **Status:** Done; [runtime-git-pi-spike](../../openspec/changes/archive/2026-10-28-runtime-git-pi-spike).
- **Result used:** B3 passed, so the fallback below to "today's Paseo
  launcher" no longer applies. R builds the Pi adapter on Pi's own session
  creation. The Paseo adapter is built from today's helper (R). R stores no
  session index: sessions are found from the commit trailers this spike
  proved.
- **Question:** Can a helper commit a record entry onto the `ideas` branch
  without a checkout, with commit trailers naming the Pi session and entry?
  Can the entry then be found from either side? And can Pi itself create a
  session with a parent link and a metadata entry, which Paseo then imports
  and shows (the old provenance roadmap's 2a test)?
- **Pass:**
  - The commit lands on `ideas` while the working tree stays on another
    branch.
  - `git log --grep` finds every commit for the target.
  - A lookup from the trailers opens the right Pi session entry.
  - Pi creates a session with its parent link and metadata entry, and Paseo
    imports and shows it.
- **Fail:** Any of the first three needs a checkout or a manual step. C2's
  storage design then changes before it is built. If Pi-native creation
  fails, R builds the launch interface on today's Paseo launcher, and
  Pi-native creation moves to after cutover.
- **Why here:** C2's storage, R's session index and R's launch backend all
  depend on the answer.
- **Dependencies:** Conversion A5. It can run alongside B1.
- **Boundaries:** Spike only, in the test environment.
- **Primary real-use proof:** The three checks above, on a real idea's entry.

### C1. Renderer, parser and invariant checker

- **Status:** Done; [runtime-renderer-parser-checker](../../openspec/changes/archive/2026-11-03-runtime-renderer-parser-checker/).
- **Outcome:** The workspace's tooling becomes kit tooling:
  - `lib/framework.mjs` parses, serializes and checks;
  - `render.mjs` renders;
  - `check-mapping.mjs` is kept where still useful.
  The parser keeps every decided text, including `when:` on Records and
  `Command` on routes. The renderer produces the card an action command
  pastes. The checker enforces the schema's invariants. The stale `tick`
  comment and the tooling notes are fixed on the way (open items 22 and 25).
  C1 also decides whether to serve an action as structured data or as a
  schema excerpt (H7), which needs its own design.
- **Why here:** Every action command renders through it.
- **Dependencies:** B1, B1b; conversion A4a.
- **Input from B1:** renderer requirements 1 to 12 in report section 2.
- **Input from B1b** ([B1b report](../../openspec/changes/archive/2026-10-29-runtime-card-efficiency/report.md)):
  - Adopt H1's decision boundary (the agent decides inside the stated
    outcome and stops once, at approval), H6 (templates without comments)
    and H5 (no step legend).
  - H1 is proven only for a clear request. A vague request must still get
    as many conversational stops as clarifying the objective needs; C3's
    proof tests this before H1 is relied on.
  - H2, H3 and H4 are layout choices, not size savings: their text came
    back in full. If a thin layout is used, templates go where they survive
    compaction (`card-ref/` or `AGENTS.md`), not on the card.
  - Row 3 is not fixed. Replace its sentence with a proportional rule: read
    whole the specs the objective rests on; for a very large spec, read the
    matched requirements with their scenarios and say so.
- **Boundaries:** Tooling only; no action commands.
- **Primary real-use proof:**
  - `framework.md` round-trips without loss.
  - The renderer reproduces the card B1b accepts from the adopted
    `idea.intent`: B1's card with the row 15 fix, the proportional row 3
    rule and the adopted edits above.
  - The front end runs on the moved tooling (`check-server` passes).

### C2. Ledger layer

- **Status:** Proposed.
- **Outcome:** The record writer and reader:
  - front-matter headers;
  - entry numbering per ledger;
  - artifact versions;
  - derived state, including idea state and item status;
  - the `sequence-status` helper (open item 34);
  - the grouped view, which shows an entry with its reviews, dispositions
    and supersessions (`of:`, `task`; open items 7 and 8).
  Storage follows B3's result and P's placement: the reader also reads
  records on `change/*` branches, local and published, without a checkout;
  the writer keeps idea and follow-up drafts off the default branch and
  commits to `ideas` with the old-tip guard, retrying when the tip moved or
  a push was rejected. If C2 is built before P is adopted, these reach C2 as
  a bounded update.
- **Why here:** Action commands write and read records through it.
- **Dependencies:** B3; conversion A4a for the adopted templates; P for
  where records are stored, or a bounded update if C2 comes first. It can run
  alongside C1. The `of:` shape is set in conversion A1a. If C2 is built
  before A4b adopts that shape, the shape reaches C2 as a bounded update; C2
  does not build from the draft.
- **Input from B1:** the record writer writes the header and the agent
  writes only the body; a duplicate `kind` key is a hazard. Also settle the
  derived status of ideas, sequences and changes, and whether a helper
  pre-fills an entry with its template's headings.
- **Input from C1:** decide whether the record writer pre-fills an entry's
  front-matter header and its template's headings, so the agent writes only
  the bodies. C1's review recommends yes.
- **Boundaries:** Records only; no action commands.
- **Primary real-use proof:**
  - Every template's entries can be written and read back mechanically.
  - `sequence-status` reports derived statuses for a real sequence.
  - The grouped view works on the example runs.
  - The reader finds a record on an unmerged change branch without a
    checkout, and a guarded commit to `ideas` succeeds on retry after the
    tip moved. If C2 is built before P, this proof belongs to the bounded
    update.

### P. Where ideas and changes live in Git

- **Status:** Proposed.
- **Outcome:** The adopted design text carries the owner's placement
  decision of 2026-11-17 ([placement-decision.md](placement-decision.md)):
  - `change.propose`'s route creates the change's branch and worktree and
    commits the change folder there. The idea's entries still go to `ideas`.
    `change.write`, `review.planning` and execution reuse the same branch and
    worktree (helper `worktree`).
  - A change's planner session stays in the primary checkout and runs every
    command for the change inside its worktree from meaning approval on, not
    only from execution.
  - Actions that read active changes read them from `change/*` branches,
    local and published, without a checkout: `idea.intent`'s
    `read-context`, the solution overlap check at `change.propose`,
    `sequence-status` and routing.
  - Idea and follow-up drafts never reach the default branch (for example,
    `ideas/` and `follow-ups/` are listed in its `.gitignore`). Commits to
    `ideas` use B3's method, which commits without a checkout, with the
    old-tip guard: the commit is refused if `ideas` moved since it was read.
    They retry when the tip moved or a push was rejected.
  - A change withdrawn before completion keeps its tip reachable under an
    archive ref (a Git reference kept outside the branch list, a new
    mechanism), so the idea ledger's link to it still resolves.
  - Principle 15 (`openspec-kit2/docs/principles.md`) and
    `openspec-kit2/docs/infrastructure-requirements.md` §3.2 and §3.7 to
    §3.10 are restated to match.
  - Q2 to Q9, the shared-checkout questions that A4b handed on unanswered,
    are decided again with the owner under option 3. Most are expected to
    fall away. The recommended answers in A4b's owner file are input. The
    answers are recorded in the adopted text and in P's own change record.
- **Why here:** Items build only from adopted text. C2, C3 and R would
  otherwise build planning on the default branch.
- **Dependencies:** Conversion A4b, which edits the same text. It can run
  alongside C2.
- **Boundaries:**
  - Design text only; nothing is built.
  - The `ideas` orphan branch stays as designed.
  - The conversion roadmap and its records are not edited. Item 44 of the
    conversion workspace's `HANDOFF.md`, which lists Q2 to Q9 as waiting,
    is answered by P and left as written.
- **Primary real-use proof:**
  - `framework.md`'s check is at zero, and `check-server` reports 0
    problems.
  - No adopted passage still has a change planned on the default branch.
  - The owner confirms the answers to Q2 to Q9.

### C3. Planning action commands and route commits

- **Status:** Proposed.
- **Outcome:** There is one command per planning action. Each command:
  - runs admission;
  - reads the records;
  - pastes the rendered card with its open-items block (header line, lines,
    diffs against the base commit, downstream list);
  - fills the fact slots in the pasted card, as it does the open-items
    block;
  - makes one commit per route transition, carrying that route's writes and
    trailers;
  - hands off to the next action as the route says: it continues in the same
    context, or launches a fresh session through `session-launch` with the
    plan-named model under `launch-approval`;
  - at `change.propose`, creates the change's branch and worktree and
    commits the change folder there, as P adopts.
  R later moves these launches behind the session interface without
  changing the routes. This item also sets up the v2 test environment.
- **Why here:** It is the first end-to-end use of C1 and C2.
- **Dependencies:** C1, C2, P; conversion A4a.
- **Input from B1:** decide what an action command pastes, and how content
  divides between the card and `AGENTS.md`. B1b's H3 result: moving rules
  to `AGENTS.md` saves no context, because they load in the system prompt
  instead. Its remaining case is that `AGENTS.md` text survives compaction,
  which no run has tested.
- **Boundaries:** Planning actions only. Today's Governance routing reaches
  them through R, which comes later. Until then the owner starts them
  directly in the test environment.
- **Primary real-use proof:** In the test environment, a real idea runs from
  `idea.intent` to `change.propose` with no manual handoff step. Each
  transition makes one commit and writes correct records. When the idea
  becomes a change, the change's planning commits land on its own branch:
  the test checkout's default branch gets none, and its primary checkout's
  branch, index and tracked files are unchanged.
  A second real
  idea starts from a vague request, and `idea.intent` stops as often as
  clarifying its objective needs (B1b's H1 limitation). The first live run
  also tests whether an agent understands step types, review steps,
  properties and routes without the step legend that H5 removed (C1's
  review). If it does not, the legend or an equivalent is restored.

### C4. `change.write` and `review.planning` with the acceptance preview

- **Status:** Proposed.
- **Outcome:**
  - The `change.write` command and route, with `plan-readiness` before the
    commit.
  - `review.planning`'s six judgments, with isolation decided by
    `review.isolation` through `reviewer-dispatch` and `review.worker`, then
    the acceptance preview. There is no separate execution approval:
    execution follows the owner's approval of the meaning, unless the owner
    said "plan only" (A6b's departure D6, adopted by conversion A4b).
  - A check that the archive rehearsal ignores `drafts/` (open item 33).
  - Automatic handoffs on every route, as in C3, including a fresh-context
    isolated review.
- **Why here:** A plan must exist before execution can be built or tested.
- **Dependencies:** C3; conversion A4b.
- **Boundaries:** Planning review only; no execution.
- **Primary real-use proof:** In the test environment, a real change goes from
  its proposal to a reviewed plan. The plan gets an isolated review at
  Focused rigor. The "plan passed" route is taken with no owner stop and
  records that execution is approved by the approval of the meaning; the
  reply shows the acceptance preview, with each task's mark, and asks
  nothing. A second plan approved as "plan only" ends at held until the
  owner starts it. Starting execution itself is proven in C5.

### B2. Whole-action re-entry, three entry cases

- **Status:** Proposed.
- **Question:** Does one action behave correctly in three entry cases?
  1. A first run.
  2. A routed correction.
  3. A change in the records it depends on.
- **Pass:** For each case, on at least one planning action and on
  `change.write`, the agent:
  - runs the whole procedure;
  - does not re-ask an unchanged approval;
  - resolves each pasted line, including `overtaken`;
  - leaves untouched records byte-identical.
  The item adds the third example run, then one spec scenario per case (open
  item 35).
- **Fail:** The agent restarts work it should only confirm, or applies a
  stale correction. The action command's re-entry handling is fixed before
  C6.
- **Why here:** Re-entry is how every correction works, so it must hold
  before review routing (C6) depends on it.
- **Dependencies:** C3 for the planning cases; C4 for `change.write`. The
  example run can come earlier.
- **Compaction (from B1b):** compaction mid-action is a form of re-entry.
  In B1b's combined run, the host's Pi setting (`reserveTokens` 810,000)
  compacted the session; the summary dropped the card's templates and the
  idea summaries, while `AGENTS.md` text survived and `card-ref/` text could
  be fetched again. Each case records whether compaction occurred.
- **Boundaries:** Experiment and scenarios only.
- **Primary real-use proof:** The three cases run live in the test
  environment.

### B5. Cheap executor on a `change.write` plan

- **Status:** Proposed.
- **Question:** Can a cheap model execute a plan written by `change.write`,
  task by task, without making decisions the plan did not make?
- **Pass:** On a real change:
  - the executor completes the tasks with their proofs;
  - the owner finds no unapproved decision in the delivery;
  - wherever the executor had to choose, the choice was incidental and is
    recorded.
  This also tests the `change.write` weak point (open item 29).
- **Fail:** The executor stalls or makes choices that are not incidental.
  `change.write`'s task-writing duties are then tightened before C5.
- **Why here:** It decides how strict `change.write` must be before
  execution is built.
- **Dependencies:** C4.
- **Boundaries:** Experiment only. Model choice follows the kit's model roles.
- **Primary real-use proof:** The run itself, on a real change.

### C5. Execute and delivery, including re-entry and `execution-stop`

- **Status:** Proposed.
- **Outcome:**
  - `change.execute` and `execute.worker`.
  - Execution reads progress through the OpenSpec CLI.
  - The supervisor ticks tasks.
  - On re-entry, work that already has drafted evidence is verified, not
    redone.
  - `review.delivery`.
  - The `execution-stop` route command, which stops a live execution and
    closes its worker sessions.
  - Automatic handoffs on every route, as in C3, including the return of a
    planning problem to the change's planner.
- **Why here:** It needs an approved plan (C4) and B5's verdict on plan
  strictness.
- **Dependencies:** C4, B5; conversion A4b.
- **Boundaries:** Delivery only; no completion.
- **Primary real-use proof:** In the test environment, a real change:
  - executes;
  - survives an interrupted session and a plan correction mid-run;
  - passes a delivery review that produces evidence for each done item.

### C6. `change.complete` and `review.dispose` routing

- **Status:** Proposed.
- **Outcome:**
  - `change.complete`: the acceptance stop, then mechanical archive,
    integration and cleanup.
  - `review.dispose`, which sets each finding's class, reach and coverage.
    It takes one route to the earliest reach, and stops for the owner at the
    round limit. Downstream actions pick up their own lines.
  - Automatic handoffs on every route, as in C3, including each correction
    route to the earliest reach.
- **Why here:** It closes the change lifecycle and the correction loop.
- **Dependencies:** C5, B2; conversion A4b.
- **Boundaries:** None beyond the adopted design.
- **Primary real-use proof:** In the test environment:
  - a real change completes end to end;
  - a correction that reaches the objective routes back up and down again
    correctly (B2's case, on live actions).

### R. Routing, follow-ups and sessions

- **Status:** Proposed.
- **Outcome:** Conversion items A6a and A6b's designs, as A4b adopts them
  into `framework.md`, built in five parts.
  - **The routing adapter and focus without a hook.** The routing rules and
    adapter items A1 to A6 replace today's Governance routing: the target
    kinds idea and change, the entry-action table, owner feedback written
    as an open line for `review.dispose`, the "route elsewhere" and
    "withdraw" escapes, and the session label in place of the confirmed
    frame. Focus comes from the static scope rule, the session label
    written by an `osgk` command, and admission at each action start. A
    session with no label is READ-ONLY. There is no per-message hook, and
    the current per-turn integrity binding is retired for v2.
  - **Follow-ups and related ideas.** The `osgk follow-up` helper writes
    follow-ups to the project list on the `ideas` branch, each with one
    primary target and an analysis note. `change.complete` settles the open
    ones at its acceptance stop and offers the next steps when it closes. Related ideas follow the two rules *primary idea
    first* and *close with a trace*: a source idea is closed only when its
    trace accounts for all of its content.
  - **The session interface.** One `osgk session` command with nine
    operations: start, branch, send, return, wait, read, find, label and
    close. The **Paseo adapter** is built first, because the owner's
    installation uses it: from today's helper, with one Paseo workspace for
    each idea and each change. It carries today's recovery rules into the
    adapter and says what it improves, since the owner finds today's
    orchestration through Paseo clunky and error-prone. It proves or closes
    its two gaps: `branch` (until then a reset is a fresh session), and a
    session placed in its target's workspace while it works in a change's
    worktree (with the written fallback). Before it archives a target's
    workspace, it proves that this leaves the primary checkout untouched. The **Pi adapter** uses Pi's own session
    creation (B3). No Claude Code adapter is built. No session index is
    stored: a target's sessions are found from its commits and their
    trailers.
  - **The planner session and launches.** One planner session per target,
    in the primary checkout. Every route does one of three things: continue
    here; hand the work to another session, which returns to its caller;
    or return to the target's planner session. Work goes back to the
    session that already holds it by default (resume); a reset is a fresh
    session, or a branch when the conversation itself is needed. A worker's question for the owner comes
    back through the planner. A follow-up taken "now" starts a new planner
    session for its target in one step. C3 to C6's launches move behind the
    interface unchanged.
  - **Flexible orchestration and cleanup.** An owner-prescribed or
    agent-designed sequence of agents, sessions and models runs in place of
    the default pattern, under the rules A4b adopts. Every route that
    integrates a branch ends with cleanup of the integrated branch, its
    worktree and the leftovers the owner released, and lists the rest.
- **Why here:** It needs the planning commands (C3) and adopted ledgers. The
  cutover needs it.
- **Dependencies:** C3, B3, P; conversion A4b (which adopts A6a and A6b). It
  can run alongside C4 to C6.
- **Input from B1:** the related-targets view that shows ideas and changes
  together. Since 2026-11-15 the related-ideas rules read summaries and
  sequence status instead, so this view is optional.
- **Boundaries:**
  - No session graph, panel, inbox or escalation ladder.
  - No engine or state machine: the agent analyses, and the workflow records
    and checks.
  - If Change Initiate finds the five parts too large for one change, R
    splits through a roadmap update into consecutive items.
  - The parts that touch `change.execute` and `change.complete` (execution
    launches, follow-ups at the close, cleanup at integration) are proven
    once C5 and C6 exist; C6 builds the integration, and R the cleanup
    rules around it.
  - Moving an active change under a new sequence (A6a's held item H-X2) is
    an open question left for after cutover; R does not design it.
- **Primary real-use proof:** In the test environment:
  - late in a long session, an owner message that switches target is
    routed with no hook, and a session with no label writes nothing;
  - a real change's routes launch through the session interface with no
    manual step, and the change's sessions are found from its commits;
  - a follow-up taken "now" starts a new planner session for its target;
  - two real overlapping ideas are handled under *primary idea first*, and
    the trace accounts for every part of the closed idea;
  - a real orchestrated sequence runs through the interface;
  - the cleanup after a real integration removes the released leftovers
    and lists the rest;
  - every adapter line not yet proven is proven live, or returned to the
    design as a gap;
  - the kit runs through the Pi adapter alone, and no rule or command text
    names a harness.

### C9. The front end as OSGK's configuration surface

- **Status:** Proposed.
- **Outcome:** `bin/framework-server.mjs` is the kit's supported way to
  configure, review and edit OSGK. The item settles:
  - **Where saves land.** Either saves go to a working branch or worktree
    that a governed change then reviews, or the tool is read-only on `main`
    and edits only inside a change's worktree.
  - **Whether the tool ships** in the release payload for projects.
  - **Browser libraries.** Mermaid and marked are vendored or pinned instead
    of loaded from a CDN.
  - **Sign-in** stays at the gateway.
  - **Tests** beyond `check-server`.
- **Why here:** It must come before C7 makes `framework.md` normative, so
  that no edit bypasses the change process.
- **Dependencies:** C1. It can run alongside C3 to C6 and R.
- **Boundaries:** Any host or gateway change follows `~/Dev/vps-infra`'s
  `AGENTS.md` and is approved in the change's plan.
- **Primary real-use proof:** An edit made in the tool reaches the kit only
  through a governed change. The tool's place, kit-only or shipped, is
  decided and built.

### C7. Governed cutover

- **Status:** Proposed.
- **Outcome:** v2 replaces v1 through one governed change:
  - the old skills are retired;
  - the kit specs that describe the old workflow are rewritten;
  - the parts of `openspec-kit2/` that the specs rely on become normative.
  Work in flight is handled under a migration rule decided in the change:
  - each active improvement packet becomes an idea or is closed with its
    content traced;
  - each active roadmap becomes a sequence or is finished first;
  - each change in flight is finished under v1 first or converted;
  - each session running under today's helper at cutover is closed, or
    continues behind the session interface's Paseo adapter.
- **Why last:** It changes the default for every project.
- **Dependencies:** C1 to C6, R, C9, B2 and B5; the whole conversion roadmap.
- **Boundaries:**
  - The promotion rule is the bar. On the same real work, v2 must be no
    worse than v1 on correctness, authority handling and cost. Automatic
    handoffs must need no more owner steps than v1's.
  - The evidence comes from B1, B2 and B5, the live runs of C3 to C6 and R,
    and a direct v1-versus-v2 comparison.
  - There is no selector, so cutover is a straight replacement.
- **Primary real-use proof:** After cutover:
  - the kit's next real governed work runs on v2;
  - no kit path runs the old skills;
  - the specs describe the action framework;
  - the comparison shows the promotion rule is met.

## Completion

The roadmap is complete when C7 is accepted. It grants no implementation,
planning or publication authority. Each item starts only through Change
Initiate.
