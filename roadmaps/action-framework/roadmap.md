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

## Principles

- **Build only from adopted text.** An item builds only from what
  `framework.md` holds after the conversion roadmap's A4a or A4b. It never
  builds from drafts still in progress. A later design change reaches built
  work as a bounded update.
- **The v2 test environment.** Before cutover, every live run of v2 happens
  in a dedicated test checkout where v2 is installed and v1 is not. The
  checkout uses real ideas, plans and changes, replayed there. The kit's own
  governed work stays on v1 until C7.
- **Reuse today's helpers.** Existing kit commands are reused or extended,
  not rebuilt. These include `session-launch`, `model-roles`, `worktree`,
  `reviewer-dispatch`, `integrate`, `branch-cleanup`, `admission`,
  `plan-readiness`, `target-creation-check`, the OpenSpec CLI and the kit's
  Pi extension. The draft's list of adapted and new tooling is the starting
  inventory. Each helper is confirmed against `.openspec-kit/bin/` when an
  item uses it.
- **The front end stays working.** `bin/framework-server.mjs` must work after
  every item. Any item that moves, renames or retires something the server
  reads updates the server in the same change. Its verification includes
  `node bin/check-server.mjs` with 0 problems.
- **Experiments come before the builds they test.** Each B item has pass and
  fail criteria. A failure changes the design of the build that follows it
  before that build starts.
- **Move things upstream.** Use what Pi, Git and OpenSpec provide natively,
  and write kit code only where they lack something. Paseo is a display and
  convenience layer, never the record or the launcher of record.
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
  good as the current kit's, through one launch interface;
- the per-message scope check;
- the ledger layer and `sequence-status`;
- the routing adapter, the workflow for related ideas, and the session index
  and fork;
- the front end as the governed way to configure the kit;
- B1, B2, B3 and B5 passed;
- a v1-versus-v2 comparison that meets the promotion rule;
- a migration rule for work in flight.

**After cutover, under the
[owner-configured models roadmap](../owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md)
once it is revised:**

- the escalation ladder and the inbox;
- Pi-native session creation, only if B3 shows it cannot be built before
  cutover;
- the draft's B4 (whether isolated review is worth its cost);
- B6 (the Paseo panel spike);
- C8 (the session graph, control panel and inbox).

Until that revision, those items stay recorded in the `osgk-design` draft and
here.

## Current sequence (2026-10-28)

Item letters follow the draft. R is new.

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
  Storage follows B3's result.
- **Why here:** Action commands write and read records through it.
- **Dependencies:** B3; conversion A4a for the adopted templates. It can run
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
    plan-named model under `launch-approval`.
  R later moves these launches behind the launch interface without changing
  the routes. This item also sets up the v2 test environment.
- **Why here:** It is the first end-to-end use of C1 and C2.
- **Dependencies:** C1, C2; conversion A4a.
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
  transition makes one commit and writes correct records. A second real
  idea starts from a vague request, and `idea.intent` stops as often as
  clarifying its objective needs (B1b's H1 limitation). The first live run
  also tests whether an agent understands step types, review steps,
  properties and routes without the step legend that H5 removed (C1's
  review). If it does not, the legend or an equivalent is restored.

### C4. `change.write` and `review.planning` with the execution approval

- **Status:** Proposed.
- **Outcome:**
  - The `change.write` command and route, with `plan-readiness` before the
    commit.
  - `review.planning`'s six judgments, with isolation decided by
    `review.isolation` through `reviewer-dispatch` and `review.worker`, then
    the execution approval.
  - A check that the archive rehearsal ignores `drafts/` (open item 33).
  - Automatic handoffs on every route, as in C3, including a fresh-context
    isolated review.
- **Why here:** A plan must exist before execution can be built or tested.
- **Dependencies:** C3; conversion A4b.
- **Boundaries:** Planning review only; no execution.
- **Primary real-use proof:** In the test environment, a real change goes from
  its proposal to an approved plan. The plan gets an isolated review at
  Focused rigor and a recorded execution approval.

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

### R. Routing and idea relationships

- **Status:** Proposed.
- **Outcome:** Conversion item A6's design, built in five parts.
  - **The routing adapter.** Today's Governance learns the new target kinds
    (ideas, sequences) and entry actions. It writes owner feedback on
    drafted work as an open line for `review.dispose`. It carries out the
    "route elsewhere" and "withdraw" escapes. Working modes, frame
    confirmation, the footer and message classification stay as they are.
  - **The workflow for related ideas.** The agent recommends operations, the
    owner approves them once, and the agent carries them out step by step,
    one commit per step. The operations:
    - redirect an idea into another;
    - merge two ideas;
    - split an idea;
    - change two ideas so they overlap less;
    - act on several ideas together;
    - fold an idea into a sequence, or merge it into an existing one.
    A source idea is disposed of only when a reviewed trace accounts for all
    of its content.
  - **The session metadata entry, index and fork.** Each session gets one
    metadata entry when it starts: target, action, route commit and parent
    session. The index lists each idea's sessions and content. One command
    forks any session into a new or existing idea, using Pi's fork.
  - **The launch interface.** Every route launches through one kit
    interface. Its backend is Pi-native creation if B3 passed, otherwise
    today's Paseo launcher. C3 to C6's launches move behind it unchanged.
  - **The per-message scope check.** A Pi extension hook classifies each
    owner message against the session's target and action. A new request or
    target switch goes to routing. The current per-turn integrity binding is
    retired for v2.
- **Why here:** It needs the planning commands (C3) and adopted ledgers. The
  cutover needs it.
- **Dependencies:** C3, B3; conversion A4b (which adopts A6). It can run
  alongside C4 to C6.
- **Input from B1:** the related-targets view that shows ideas and changes
  together (through conversion A6).
- **Boundaries:**
  - No session graph, panel, inbox or escalation ladder.
  - If Change Initiate finds the five parts too large for one change, R
    splits through a roadmap update.
  - No engine or state machine: the agent analyses, and the workflow records
    and checks.
  - If A6 sizes this as more than one change, it splits here into consecutive
    items through a roadmap update.
- **Primary real-use proof:** In the test environment:
  - an owner message that switches target mid-action is caught and sent to
    routing;
  - a real change's routes launch through the interface with no manual
    step, and each session's metadata entry names its target, action and
    parent;
  - two real overlapping ideas are merged, and a third is redirected, after
    one approval;
  - the trace accounts for every piece of the source ideas' content;
  - a real session is forked into an existing idea and appears in its index.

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
  - each change in flight is finished under v1 first or converted.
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
