# Action framework runtime and cutover

## Objective and audience

Build the runtime for the action framework from the adopted `framework.md`,
prove it in a separate test environment, and cut the kit over to it. After
cutover, OSGK's workflow layer is thirteen actions run by action commands, with
records in ledgers, in place of today's skills.

This roadmap is for the kit's owner and the agents who carry out its items.
The design comes from the
[action framework conversion roadmap](../2026-11-30-action-framework-conversion/roadmap.md),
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
  [source direction](../2026-11-30-action-framework-conversion/roadmap.md#source-direction);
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
  - **Paseo is the orchestration engine, and Pi the harness under it
    (after A6b's audit, 2026-11-16).** The session design changed here.
    Before, Pi was the session engine and Paseo a layer that displayed
    its sessions. Since this decision, Paseo starts, holds and
    orchestrates the sessions, and each session is a Pi session that
    Paseo runs. In the design text this is the Paseo adapter of the
    session interface, with one Paseo workspace for each idea and each
    change. No rule or command text depends on Paseo, so another
    harness, such as Claude Code, can be added later as another
    adapter.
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
  decision into the design text before C3 and S build on it.
- **Owner, 2026-11-18: weight, and the shortest path to cutover.** After
  conversion A4b adopted the remaining drafts, the owner asked for a review
  of the adopted framework against this roadmap, and agreed to its recommendations: the four
  strategy decisions below and the ownership of item 44. (Publication
  and cleanup, the fifth decision put to the owner, are in the review
  record.) The measurements and comparisons are in
  [weight-assessment.md](weight-assessment.md).
  - **The sequence is re-cut** into thirteen changes: P, W1, W2, C2, C3,
    S, C4, E, C5, C6, R2, C9 and C7. The former item R is divided among
    S, C2, C6 and R2. B2 and B5 run as one change, E.
  - **After cutover:** the Pi adapter as a harness of its own and a
    working `branch` operation. v1 launches only through Paseo, so
    cutover keeps parity. This changes the entries of 2026-10-28 and
    2026-11-16 above, which asked for them before cutover.
  - **Later the same day: every pass-off is proven before cutover.** The
    owner corrected the deferral of the orchestration proof: "Need to
    prove that all the session pass off and orchestration infrastructure
    and processes work." The live proof of an orchestrated sequence
    returns to before cutover, in R2, with one unbroken run of a real
    idea from `idea.intent` to `change.complete`.
  - **A card size budget is a cutover condition.** W1 sets the number
    from a measured v1 baseline.
  - **The front end stays read-only** and does not ship to projects.
  - **Conversion handoff item 44** is owned here: each of its parts is
    assigned to an item below. The owner also said on 2026-11-18 that the
    runtime gives the uncatalogued facts and helpers their catalogue
    definitions as its first step.
- **Owner, 2026-11-18, at W1's completion.** The cost part of the
  promotion rule changes. v2's cost must be no worse than v1's, or carry
  a stated premium that the owner accepts for a named benefit.
  Correctness and authority handling must still be no worse than v1's.
  W1 projected a small change at 650,277 instruction bytes against v1's
  measured 374,911, and that projection leaves out part of v2, so a strict
  "no worse on cost" would block cutover or force cuts to the rules. The
  reasons and the token comparison method are in
  [W1's recommendation](../../../openspec/changes/archive/2026-11-18-weight-design-catalogue/cutover-cost-recommendation.md).

- **Owner, 2026-11-18, at C3's planning.** Change Initiate found C3 too
  large for one change, and the owner agreed to split it ("AGREE to
  split") into two consecutive items, C3a and C3b. The owner also asked
  that the test environment simulate a hosted project, so that the kit's
  own design and planning history cannot influence a run. The sequence
  is now fourteen changes. The reasons are in the
  [review record](review.md).
- **Owner, 2026-11-19, at S's planning.** Change Initiate found S too
  large for one change, and the owner agreed to split it ("Agree to
  split") into two consecutive items, Sa and Sb. Two of S's proofs
  need C3b's action commands, which were not yet built; the rest need
  none. The owner also said that today's helper is clunky in use:
  sessions fail to start or to pass work on, messages do not reach
  other sessions consistently, and workers stop until the owner prompts
  the planner. The owner asked that the plan gather the evidence of
  those failures first, so that the new interface addresses each
  failure mode. Sa therefore begins with a failure survey, and its proof
  is measured against the survey's catalogue. The sequence is now
  fifteen changes. The reasons are in the [review record](review.md).
- **Owner, 2026-11-19, after Sa's acceptance.** The owner spends a lot
  of time archiving sessions that are no longer used, by hand, and
  asked that the roadmap carry this and not a separate improvement. The
  adopted cleanup rule (`sessions.cleanup`) already closes a change's
  finished sessions at an integration and lists the open sessions of
  closed targets for the owner. C6 now names that part, proves it, and
  adds the same list on request between integrations. The reasons are
  in the [review record](review.md).
- **Owner, 2026-11-19, after C3b's acceptance.** C3b's live runs showed
  that agents cut a card's output on their first call in every run, and
  that the cards reached the sessions whole in the second batch only
  because the command refused a cut call. During the change the owner
  asked for the delivery to be reassessed and gave direction for it: it
  must be portable to Pi and Claude Code; "still better to have the
  rules loaded once and then reloaded only when needed"; and "there can
  be a summary of the overall action and its stpes... at the top. then
  it has to \"route\" through each step it get the next". After
  acceptance the owner asked whether an instruction in the standing
  instructions had been tried; it had not. The owner approved a new
  item, W3, before Sb, which compares the delivery designs in live runs
  and builds the chosen one. The sequence is now sixteen changes. The
  reasons are in the [review record](review.md).
- **Owner, 2026-11-20, after W3's completion.** W3's runs showed that
  the kit's gates held in every run, that it took several times a bare
  agent's tokens to reach an approved plan, and that summaries of the
  rules cost about 40% less than the full text with no difference that
  two runs could see. The owner asked for strategic counsel and gave
  direction: "I do think it's better maybe to start with less content
  and then add back in where needed"; "within the scope of the action
  letting the agent work more freely"; "we may want to simplify the
  procedures too. But I want to keep the original of everything for
  reference"; and, of live tests, "so labour intensive … is there a
  simpler way". The owner approved a pause before Sb, a new principle,
  and two new items, M1 and M2, which slim the rules and the procedures.
  The sequence is now eighteen changes. The reasons are in the
  [review record](review.md).
- **Owner, 2026-11-20, after M1's completion.** The owner judged the
  rule slimming limited: moderate success, and no token saving or
  greater efficiency shown yet. The owner asked to look at the
  procedures themselves: what can move from prose into code; which
  procedures and steps repeat one another or a rule; where a step
  already states a rule clearly enough that the reference is not
  needed; and "a framework and a consistent model for how to make
  decisions about what's in a step and what's in a rule". The owner
  also asked whether the cards can be less prescriptive now that
  commands, records and routes hold the structure, and whether the
  review steps inside an action are redundant. The owner then stated
  what matters to them in each action and how the framework is to be
  simplified, and corrected one reading of it: those comments are
  context on how the owner wants to work with the agent, and no
  instruction is removed only because they do not mention it. All of
  it is recorded in [the owner's direction](owner-direction.md). The
  owner approved an outline of the thirteen actions and the rules
  before the items were written
  ([the outline](procedures-outline.md)), and then approved this
  update: a new principle, M2 replaced by a trial, and a new item M3.
  The sequence is now nineteen changes. The reasons are in the
  [review record](review.md).
- **Owner, 2026-11-20, at M3's planning.** M2's trial held every
  boundary on one run and used 3,058,429 tokens against the bar of
  about 2.5 million. The owner decided that M3 proceeds. Change Initiate
  then found that M3's text and the directions the owner gave during
  the trial disagree, and that M3 as it stood was too large for one
  change. The owner set the next phase:
  - the objective now is to "move forward with this as quickly as
    possible" to a kit that replaces the current one, with further
    optimization found afterwards and built "using the new kit itself";
  - "at most one more change to rewrite and condense and optimize",
    and then the build-out;
  - that change makes one more pass over all the cards and adopts every
    approach that has worked; it identifies prose that a command could
    hold; and it moves rules for special situations off the cards, to
    be fetched by the agent with a command the card names;
  - the always-on rules and the facts are reviewed the same way;
  - work that one action hands to another (research, execution, tasks,
    review) follows one pattern and may run in the same context or a
    separate one, so that a simple change can run in one session;
  - every change stays tied to the framework's first draft and, through
    it, to the original kit, "because the original kit is a tested and
    trusted tool", and that is documented;
  - the question of a Pi SDK orchestrator waits until after cutover.

  The owner approved this update: M2's Result, a new principle, M3
  rewritten as one change, and additions to Sb, C5, C6, C7 and the
  cutover line. The sequence is still nineteen changes. The direction
  is in [the owner's direction](owner-direction.md), and the reasons
  are in the [review record](review.md).

## Principles

- **Build only from adopted text.** An item builds only from what
  `framework.md` holds after the conversion roadmap's A4a or A4b. It never
  builds from drafts still in progress. A later design change reaches built
  work as a bounded update. A design change the owner decides after
  adoption is adopted into `framework.md` by its own item before the items
  that build it, as P does for the placement decision and W1 for the
  weight design.
- **Weight is measured and bounded.** Each rule's full text reaches a
  session once. Where the design shows rules again at an action start,
  the second showing may be short. Where a command does the work, the command says how at the moment of
  use, and the rule keeps only the judgment. Each card stays within a
  budget that a check enforces, so weight cannot grow unseen.
- **The v2 test environment.** Before cutover, every live run of v2 happens
  in a dedicated test checkout that simulates a hosted project. It is built
  from a snapshot of a real hosted project, not of this repository. v1 is
  removed, and v2 is installed as a project would receive it: the runtime,
  the adopted framework text, the templates and the static rule text. The
  checkout holds none of the kit's own design documents, roadmaps, conversion
  workspace or change history. It uses that project's real ideas, plans and
  changes, replayed there. The kit's own governed work stays on v1 until C7b's merge.
- **Reuse today's helpers.** Existing kit commands are reused or extended,
  not rebuilt. These include `session-launch`, `model-roles`, `worktree`,
  `reviewer-dispatch`, `integrate`, `branch-cleanup`, `admission`,
  `plan-readiness`, `target-creation-check`, the OpenSpec CLI and the parts
  of the kit's Pi extension that conversion A1d keeps for the Pi side of
  session storage. The draft's list of adapted and new tooling is the starting
  inventory. Each helper is confirmed against `.openspec-kit/bin/` when an
  item uses it.
- **The front end stays working.** `openspec-kit2/bin/framework-server.mjs` must work after
  every item. Any item that moves, renames or retires something the server
  reads updates the server in the same change. Its verification includes
  `node bin/check-server.mjs` with 0 problems.
- **Experiments come before the builds they test.** Each B item has pass and
  fail criteria. A failure changes the design of the build that follows it
  before that build starts.
- **Move things upstream.** Use what the harness, Git and OpenSpec provide
  natively, and write kit code only where they lack something. Until
  cutover, Paseo is a display and convenience layer for the kit in use
  (v1), never the record. In the v2 test environment and after cutover,
  it is the orchestration engine behind the session interface, running
  Pi as the harness under it, and no rule depends on it.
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
- **The action sets the boundary; the agent works freely inside it.** An
  action fixes what may be written and where, the owner stops, the records
  it leaves and its routes. Commands and required records hold that
  boundary. Rule and step text states the boundary and the judgment that
  only text can hold. It does not prescribe how the agent thinks or works
  inside the boundary. Text that prescribes a method stays only where a
  run shows a failure it would have prevented (owner, 2026-11-20).
- **Prose is the last resort.** A command, a route or a record holds
  whatever it can, and a card keeps the outcome, the boundary and the
  instructions the agent needs. An instruction is removed only with a
  recorded reason: what it was for and what holds that purpose now. Text
  is restored when a run shows a failure, traced first to the converted
  kit and the original kit (owner, 2026-11-20).
- **Keep the trace to the original kit.** The original kit is tested
  and trusted. Every action, rule, fact and always-on text in
  `framework.md` can be walked back to it: from the current text to its
  row in the placement table, to its original in the reference copy of
  the framework's first adopted draft, to the conversion's mapping and
  ledger row, and to the original kit's file and paragraph. Every item
  that changes that text keeps the walk whole: it updates the rows, and
  a check fails when a changed, moved or removed sentence has no trace.
  When a run shows a lapse in behaviour, the trace shows which original
  instruction addressed it and where that instruction was changed, so
  the decision to revisit is known (owner, 2026-11-20).
- **Track v1 until cutover.** v1 keeps changing after the conversion
  ended, so v2 follows it until cutover rather than falling behind it
  (owner, 2026-11-25).
  - K1 carries every v1 change from `main@03d40b79`, where the
    conversion's last drift sweep stopped, to its own base.
  - From K1's acceptance until the owner's cutover decision
    (2026-11-29), each change
    that alters v1 records, at its Change Initiate, whether v2 needs the
    same change. A DIRECT change records it in its commit message.
  - C7a sweeps once more, from K1's base, just before it freezes its
    comparison, so both sides carry the same behaviour. Anything the
    sweep finds that v2 must carry is carried before the freeze, through
    a bounded follow-up to K1.
  - After the owner's cutover decision (2026-11-29), v1 takes only fixes. Each fix is
    either carried into v2, which is a change to v2 under C7b's rule, or
    recorded as not carried, with the reason.

## The cutover line

**Needed before cutover:**

- all thirteen actions running from action commands, with route commits;
- automatic route handoffs, in the same context or a fresh one, at least as
  good as the current kit's, through one harness-neutral session interface
  with the Paseo adapter, which runs Pi sessions, and a static check
  that no rule or command text names a harness, so a Claude Code adapter
  can be added later;
- every pass-off proven live: one real idea run from `idea.intent` to
  `change.complete` with no manual step, and one owner-prescribed
  orchestrated sequence of several sessions and models;
- every card within W1's size budget, and every fact and helper a step
  names defined in the catalogue;
- focus without a hook: the static scope rule, the session label and
  admission at each action start;
- the ledger layer and `sequence-status`;
- the routing adapter; follow-ups; the related-ideas rules *primary idea
  first* and *close with a trace*; one planner session per target and a
  new planner session from a follow-up; the written fallback for
  `branch`; and cleanup at every integration;
- the live claims A4b recorded as limitations (LC1, LC2 and LC4) proven;
- the front end read-only, with `framework.md` edited only through a
  governed change;
- the trace from every adopted action, rule, fact and always-on text
  to the original kit, with the original kit's text, the conversion's
  ledgers and the reference copies still reachable after v1 is removed;
- B1, B2, B3 and B5 passed;
- the quality and authority gaps found after K2's comparison fixed (K3).
  As delivered, fixes 2, 3 and 8 rest on no-model cases only, and the
  focused tests for T1, T2, T3 and T5 never showed the old failure (see
  K3's "As delivered");
- the owner's decision to proceed with cutover (2026-11-29, K3's Human
  Acceptance), which replaced the scored v1-versus-v2 comparison the
  owner withdrew in K3 (round 20). No cost premium was measured or
  accepted. The decision carries three conditions:
  - the cross-project planner count fixed in C7b;
  - one real change on v2 with the real model roles, and a quality read
    against K2's reasons for "do not promote", before the owner's go.
    On 2026-11-30 the owner moved both to just after C7b's merge, with
    reverting that merge as the way back ("We can just revert to V1 if
    V2 doesn't work");
- every v1 change since the conversion carried into v2 or recorded as
  not carried, up to C7a's comparison (K1 and the principle "Track v1
  until cutover");
- a migration rule for work in flight.

**Dropped with the owner-configured models roadmap (owner, 2026-11-30:
cut, "replaced with choosing the model and reasoning level", O3).** A
dropped item comes back only as a new idea. The items were:

- the escalation ladder and the inbox;
- the draft's B4 (whether isolated review is worth its cost);
- B6 (the Paseo panel spike); whether it returns, now that Paseo stays as
  one adapter, is that roadmap's decision;
- C8 (the session graph, control panel and inbox);
- the Pi adapter as a harness of its own (start, send and wait through
  Pi directly, without Paseo), a working `branch` operation, and a
  Claude Code adapter (owner, 2026-11-18). What the Paseo adapter stores
  in the Pi session is built before cutover, in C3a and Sa;
- moving an active change under a new sequence (register entry AD124).

They stay recorded in the `osgk-design` draft and here.

**After cutover, on this roadmap (owner, 2026-11-20 and 2026-11-25).**
Cutover is not delayed to redesign actions already built and proven
before it. Once C7b is accepted and the owner gives the go, this roadmap runs its
post-cutover items in order, L, O1, O2, H, V and O3, built with v2 itself (owner, 2026-11-30:
L first; O4 folded into O1; O3 parked until O1 and O2 report). At C7b
they become v2's first sequence. No item before cutover builds them, except
the three step savings that R2b builds (see R2b's "Fixes first") and
the four savings that C7a pulls forward from O1 (owner, 2026-11-25; see
C7a's "Fixes, group 2").

The letters O1 to O3 were chosen on 2026-11-25 because item P and R2b's
recurring patterns (P1 to P17 in its ceremony record) already use P. O4 was added on 2026-11-27
and folded into O1 on 2026-11-30. L was added on 2026-11-30, after the
[evidence review of 2026-11-30](evidence-review-2026-11-30.md).

### L. Live-test rules and tooling

(owner, 2026-11-29 and 2026-11-30)

- **Status:** Proposed. Starts after C7b and the owner's go, before O1.
- **Outcome:** live tests of agent behaviour that run efficiently and
  repeatably, give the best evidence for the least money and time, and
  are read and scored reasonably. They prevent the mistakes recorded in
  K3 (the owner: "Prevent all of the mistakes that were made in this
  change and do so with as little money and time as possible"):
  - **No simulated owner (owner, 2026-11-30).** No keyword-matched or
    scripted replies. The session that runs the test is given a written
    behaviour script for the scenario: what the owner wants, what they
    approve and refuse, and how they answer the questions the scenario
    can raise. It answers the agent under test by applying that script
    with judgment. A question the script does not cover is escalated to
    the test's planner, who may ask the owner; it is never answered by a
    default. Each answer records the question it answers. Idle time
    never ends a run; a stop names what each session is waiting on.
  - **Facts from scripts, verdicts from readers (owner, 2026-11-29).**
    Scripts report end-state facts and never print a verdict, including
    for a row they do not score. A reader writes each verdict with
    quotes, a second reader confirms each failure, and results are
    stated as n of m with the misses listed. No run is set aside by a
    rule: a reader may flag one only with a reason and a quote, and it
    stays listed. Each run's record says whether the fix's own
    mechanism fired.
  - **Start at the stop under test.** Before any paid run, a no-model
    walk reaches the stop the test is about. A focused test starts at
    the action under test from a saved fixture state (a Git bundle)
    where one exists. A reader decides "not exercised".
  - **Checks that refuse to start a run.** One command builds the
    fixture with a fixed commit order. Preflight refuses to start when
    the installed kit's commit differs from the one the brief names,
    the commit order is wrong, an idea or session name is already open
    on the host, or the provider, model or balance differs from the
    batch's. The "before" side runs the kit the recorded failure came
    from, and the failure is reproduced once before before-fix runs are
    budgeted.
  - **One record per run.** Each run has a unique id and folder; nothing
    is overwritten or shared between runs. The record lists the kit
    commands the run executed, so a later fix names only the runs it
    affects. The test scripts live in the change folder.
  - **Counts and cost.** Behaviour the kit decides by command gets
    no-model cases. Model behaviour gets two runs, and stops if they
    agree and match what was expected. A kit comparison uses two or
    three tasks of different shape, one or two runs each. The owner
    approves each batch with its count, model, cost cap and stop rule.
    Cost is reported per run and per batch in tokens and dollars, and a
    cost claim is compared with earlier measurements before it is
    stated.
  - **Raw data outside Git.** Raw run data is never committed. It stays
    in one read-only store with a manifest and checksums that the change
    references.
  - **Where it lands.** The rules go into the v2 kit's testing rules;
    the exact file is fixed at Change Initiate. The run command stays in
    this repository, outside the release payload, until a second project
    needs it. L states how it meets or replaces the interim test-run
    budget in `docs/testing.md`, including its rule against "best of N".
    The packet
    [live-check-design-lessons](../../../improvements/archive/2026-11-30-live-check-design-lessons/)
    is the main input; its disposition is decided when L is planned.
- **Evidence:** K3's records show 33 distinct live-test pitfalls. Among
  them: 41 of 100 focused runs did not reach the situation under test;
  the first "before" runs installed the wrong kit; keyword checks gave
  false failures that each cost an owner round; the run budget rose from
  60 to 120. In round 1's six runs the stand-in owner's 37 replies were
  matched by keywords, in one case on the agent's reasoning text, and
  one run was marked stalled while a real owner question waited in
  another session. The
  [evidence review](evidence-review-2026-11-30.md) lists each with its
  source.
- **Why first after cutover:** O1 and O2 each end in a quality read,
  which needs this method; with L inside O1, one change would build the
  apparatus and be judged by it, as happened in K3.
- **Dependencies:** C7b.
- **Boundaries:** no kit action or owner stop changes; v1 is not
  changed; the owner approves each batch.
- **Primary real-use proof:**
  - a no-model case that fails before and passes after for each
    preflight refusal (kit commit, commit order, open name), for the
    escalation of a question the behaviour script does not cover
    (including one asked in another session), and for the facts-only
    report;
  - one dry run and one small focused live test on v2, showing the run
    command end to end with a two-reader verdict sheet and a cost line,
    reported as plain counts beside K3's (not exercised 41 of 100;
    stalled 3 of 6).

### O1. Mechanical command and card ergonomics

- **Status:** Proposed. Starts after L.
- **Outcome:** steps that always run the same way leave the model's tool
  calls. The action graph, the owner's stops and the archive format do
  not change:
  - **Moved to C7a (owner, 2026-11-25).** `record-header` knowing the
    session, a task completed in one call (`change.execute --done`) and
    a card arriving in one part are built before cutover, in C7a's
    "Fixes, group 2". O1 keeps the rest.
  - **Steps that always run together run as one command.** One command
    runs `change.complete`'s mechanical steps (`ready-to-archive`, the
    archive, `links-and-integration-check`, `record-completion`) and
    stops only on a failed check, a conflict or an unclear link. One
    command creates the change's branch, worktree, folder and first
    `origin` and `became` records, without a separate
    `target-creation-check` call.
  - **Smaller ledger entries,** where a field repeats commit or session
    facts.
  - **Commands that detect a rule's condition and print the rule,** a
    saving M3's planning measured on M2's run.
  - What remains after R2b of the 17 recurring patterns in C6's
    [evidence](../../../openspec/changes/archive/2026-11-25-change-complete-and-review-dispose/evidence.md)
    (section 15.8, "Recurring patterns") and of R2b's deferred list (its
    `ceremony.md`), where a command, usage line or card wording fixes
    it.
  - **The local checkout follows what is published (owner,
    2026-11-26).** Agents sometimes cannot see the latest changes
    because the main checkout stays behind the published default:
    - after `integrate` publishes, the calling checkout is fast-forwarded
      when it is the main checkout, has no uncommitted tracked changes,
      no Git operation in progress, and no untracked file the update
      would overwrite;
    - at session start, the main checkout is fetched and fast-forwarded
      under the same conditions; when it cannot be, the session says
      why in one line;
    - a step that needs the latest published state reads the remote's
      default after a fetch, not the working files.
    Local work is never forced or hidden, and change worktrees keep
    their own base.
  - **One command for a review's mechanics (owner, 2026-11-27).** One
    command checks a review's entry, starts the isolated reviewer and
    records its result. The reviewer's judgment is not changed: that is
    where K2's blind comparison found v2 weaker. The collector reads the
    adapter's last reply instead of the text log's layout (K3's
    follow-up 3).
  - **Hardening carried from K2 (former O4; folded here by the owner,
    2026-11-30):**
    - the kit writes the local-only grant sentence into the acceptance
      question itself and records `local-only-grant: asked`, instead of
      the planner reporting that it asked;
    - a stronger archive guard for a project workspace that an earlier
      v2 kit renamed, when another workspace sits beside it;
    - two session gaps seen once each: a closed planner archived the
      target's workspace while its workers still ran
      ([routes-that-start-sessions](../../../openspec/changes/archive/2026-11-21-routes-that-start-sessions/evidence.md));
      an executor has no work id, so it cannot use the helper's
      `return`
      ([change-execute-and-delivery-review](../../../openspec/changes/archive/2026-11-24-change-execute-and-delivery-review/evidence.md)).
  - **`idea.intent` at its size limit.** At K3's end the card is 39,998
    of 40,000 bytes; O1's card work keeps it inside the budget.
  - **Quality held (owner, 2026-11-27; method revised 2026-11-30).** O1
    ends with a quality read under L: two or three tasks of different
    shape against a recorded baseline; readers' verdicts with quotes, a
    second reader for each failure, n of m with the misses listed. The
    owner decides whether a saving ships; a saving that lowers quality
    does not.
- **Evidence:** in C6's run (e), about 85 to 90% of the executor's
  output tokens went on framework bookkeeping, about eight calls per
  task. For the local checkout: after K2's roadmap publication
  (2026-11-26), `integrate` kept the main checkout one merge behind,
  reporting "default held by the invoking checkout", and the owner had
  seen agents miss the latest changes after integrations in v1. In K2's
  `u-l2` run, the planner session made 146 of the run's 301 requests,
  read about two thirds of the run's cached input and peaked at 272,260
  tokens. An external review counted 36 of its calls in the two review
  actions, at 180,000 to 270,000 tokens of context. The completion worker took 24 requests for
  `change.complete`'s mechanical steps.
- **Why after L and before O2:** it carries little design risk and
  lowers v2's cost straight away, before O2 changes the actions. No cost
  premium was measured at the owner's cutover decision; O1's own
  measurement is against C7a's v2 run.
- **Dependencies:** C7b, L; R2b's final deferred list, less what C7a
  fixes.
- **Boundaries:** no action boundary, owner stop, review isolation rule
  or archive format changes. Every card stays within W1's budget.
- **Primary real-use proof:** `check-records`, `check-actions`,
  `check-execute` and `check-complete` cover each command. A live replay
  of an R2b single-session brief shows fewer calls in bootstrap and
  `change.complete` than C7a's v2 run, measured by W1's method.
  A no-model case shows that a clean main checkout that called
  `integrate` ends at the published tip, that a session start brings a
  clean main checkout up to the remote's default, and that a checkout
  with uncommitted tracked changes is kept and the reason reported.
  A no-model case for each hardening fix fails before it; one live run
  on a remote that is not on GitHub shows the grant question as the kit
  wrote it. O1's quality read under L is reported to the owner.

### O2. Outcome-driven planning and single-action execution

- **Status:** Proposed. Starts after O1.
- **Outcome:** planning and execution each become one action driven by
  outcomes and gates, with optional workers the agent calls when they
  help. Every gate, role split and record stays:
  - **Planning in two actions: `plan.shape`, then `change.write`.**
    `plan.shape` replaces `idea.intent`, `idea.research`,
    `idea.propose-sequence` and `change.propose` on the `ideas` branch.
    It states the decisions planning must reach (the objective, must-haves
    and nice-to-haves, overlap with active work, whether the idea is
    parked, a single change or a sequence, and each change's protected
    meaning), the approvals and the records. The agent chooses the order
    of discovery, reading and conversation. `change.write` then writes the
    plan in the `change/<name>` worktree.
  - **Tools on demand, records at commitments.** `research.execute`
    workers can be started at any point in `plan.shape`. The sequence and
    follow-up helpers run only when needed. Ledger entries are written
    only when something is committed (a parked idea or follow-up, an
    approved sequence, or locked protected meaning), not for "no
    research" or "single change".
  - **One owner stop for a clear single change.** No approval is skipped.
    For a clear single change, `plan.shape` agrees the objective and the
    change's protected meaning with the owner in one stop. Locking that
    approval creates the change's branch, worktree and `origin` and
    `became` records, and enters `change.write`. For an exploratory idea
    or a sequence, the owner approves the objective and sequence first,
    and each change's meaning when that change enters `change.write`.
  - **Rework goes back to the right action.** `review.dispose` sends
    plan-only defects (`rework plan`) to `change.write` with the locked
    meaning kept, and meaning defects (`rework meaning`) to `plan.shape`.
    `change.write` keeps its exit gates, `plan-readiness` and
    `archive-rehearsal`.
  - **One execution action, workers optional.** The planner and executor
    stay in separate sessions for normal and larger changes (`apart`) and
    may share one for simple changes (`here`, under `work.handed-on`).
    Inside `change.execute` the executor does tasks itself by default,
    one `--done` call per task, with no self-verification step;
    `review.delivery` reviews the delivery. It starts fresh workers
    (`execute.worker`, through the worker-launch tool, not as an action
    in its session) only for many tasks, parallel independent units with
    collision guards, `Isolated:` tasks or a cheaper model (B5).
    `verify-units` and `recordCheck` apply only to work a worker returns.
  - **The trace is kept.** Every carried, merged or retired sentence of
    the replaced cards is traced in `trace/table/` (principle "Keep the
    trace to the original kit").
  - **Rules sent only when needed (owner, 2026-11-27).** A rule the
    usual path does not need is fetched, or printed by the command that
    detects its condition, instead of pasted on the card. An external
    review proposed moving about ten of the planning cards' pasted rules
    this way. Rules on the owner's authority and on taking meaning only
    from the owner's words stay printed on every card that needs them.
  - **Old records stay readable.** Ledger entries that name a retired
    action, such as `idea.intent` or `change.propose`, still read and
    check correctly.
  - **K3's removed-task limit** (K3 finding 3) is settled in the
    rewritten planning actions.
  - **Quality held (owner, 2026-11-27; method revised 2026-11-30).** O2
    ends with a quality read under L, as O1 does.
- **Why after O1:** it uses O1's bootstrap command and C7a's `--done`
  and `record-header`, and is measured against C7a's and O1's results.
- **Dependencies:** C7b, O1.
- **Boundaries:** principles 10, 14 and 15 in
  `openspec-kit2/docs/principles.md` hold: the planner does not implement
  outside the simple-change rule; no OpenSpec file is written before the
  meaning is approved; ideas stay on `ideas` and changes in their own
  worktree. `review.isolation` and `tasksDoneCheck` stay. `change.write`
  is not merged into `plan.shape`.
- **Primary real-use proof:** `check-framework`, `check-actions`,
  `check-execute` and `trace.mjs check` pass, with `plan.shape` and
  `change.execute` within W1's card budget. Live runs show:
  - a clear single change reaching completion with one owner stop before
    writing, at or below W1's v1 baseline in requests and tokens;
  - an idea with several questions starting `research.execute` workers
    and recording sequence approval before its first change enters
    `change.write`;
  - `change.execute` completing direct tasks in one `--done` call each
    while still starting and verifying a fresh worker unit cleanly;
  - O2's quality read under L, reported to the owner.

### O3. Choosing the model and reasoning level

(owner, 2026-11-23 and 2026-11-24; lettered and placed after O2 on
2026-11-25)

- **Status:** Proposed; parked until O1 and O2 report (owner,
  2026-11-30). Starts after O2 only if the owner then confirms it.
- **Outcome:** a framework the agent uses to assess a work unit in any
  action by its stakes, ambiguity, complexity and scale, and to choose
  both the model and the reasoning level from a preset list of profiles,
  with escalation pathways (owner, B5 decision in C5's
  [plan review](../../../openspec/changes/archive/2026-11-24-change-execute-and-delivery-review/plan-review.md)).
- **Until then:** AD278's starting position holds. The planner marks no
  level per task; the executor and workers use the role default (Sonnet
  5.5 medium), and Haiku is used only when the owner or an agreed
  orchestration names it, as a fresh-context worker, never in place of
  the executor.
- **Evidence so far:** C5's Haiku B5 run finished every task of a small,
  fully settled plan, and its misses were gaps in the plan.
- **Dependencies:** C7b, O1, O2.
- **Overlap:** none left. The owner-configured models roadmap, whose
  escalation ladder excluded automatic difficulty detection, was cut on
  2026-11-30 and replaced by this item.
- **Primary real-use proof:** live delegated units across low- and
  high-stakes tasks choose configured profiles and escalate on bounded
  triggers, without unapproved jumps in tier.

**Not yet assigned after cutover.** These notes are kept but belong to no
item yet:

- the open question of a Pi SDK orchestrator or a write check (after
  M3, below);
- the cost target of about 2.5 million tokens for the test task, which
  M2 missed and M3 no longer holds as a bar;
- an external review's projection (2026-11-27) that O1 and O2 could
  bring v2 to about two to two and a half times v1's work per dollar,
  and O3 further. No run supports it, and it is not a target.

The open design idea of 2026-11-21 (decide "single change or sequence"
in `change.propose`) is replaced by O2's `plan.shape`. The former note
on proportional governance is carried by O2's single owner stop and its
optional workers; authority stops are never skipped.

### H. Move projects that use v1 onto v2

- **Status:** Proposed. Starts after C7b and the owner's go (owner,
  2026-11-30: moving other projects is not part of the cutover).
- **Outcome:** each project that has v1 installed has a stated way to
  move to v2: a written procedure and a command that refuses while the
  project has a change in flight, removes v1, installs v2 and lists the
  project's packets, roadmaps and open sessions for its owner. Each use
  of v1's session launcher in a project's own code (dagster-etl's
  controller, skills and spec) moves to v2's session interface or is
  rebuilt where v2 has no equivalent, such as v1's work identity. The
  packet title-close-and-resume-job-workers was closed at C7b; its
  substance belongs here.
- **Dependencies:** C7b.
- **Boundaries:** each project moves only on its owner's yes; Windows
  waits for its own work.
- **Primary real-use proof:** one real project moves and its next
  governed work runs on v2.

### V. The first v2 release

- **Status:** Proposed. Starts after H's procedure exists.
- **Outcome:** the v2 payload that C7b made is released through the
  existing release step, with the owner's yes, and projects can take it
  up through H's procedure.
- **Dependencies:** C7b, H.
- **Boundaries:** cutting the release stays the owner's step.
- **Primary real-use proof:** a project installs the released v2.

## Current sequence (2026-11-21)

Item letters follow the draft where an item comes from it. P was added on
2026-11-17. On 2026-11-18 the sequence was re-cut: W1, W2, S, E and R2
are new letters, E carries the draft's B2 and B5, and S and R2 carry
most of the former item R. On 2026-11-19 S was split into Sa and Sb;
where an earlier entry or a design text names S, it means both.

On 2026-11-21, after M3, the owner asked for the fastest route to
cutover, with items combined or run alongside one another where
possible. Item E was merged into C4 (re-entry, B2) and C5 (the cheap
executor, B5), and R2 was split into R2a and R2b. Where an earlier entry
or a design text names E, it means those two parts; where it names R2,
it means R2a and R2b.

The items left are Sb, C4, R2a, C5, C6, R2b, C7a and C7b, in this
order. C7 was split into C7a and C7b on 2026-11-25, at C7's Change
Initiate. K1 was added later on 2026-11-25, while C7a was in execution:
it runs alongside C7a and is accepted before C7a freezes its comparison. K2 was added on 2026-11-26, after C7a's v2 run stopped on a non-GitHub origin: it runs after C7a, and the promotion decision moves to its end. On 2026-11-27 K2 ended with the promotion decision "do not promote"; after a deeper review the owner added K3 before C7b, merging the fixes and the scored comparison into one change with focused live tests first, moved the promotion decision to K3's end, and added O4 after O3. On 2026-11-29, at K3's Human Acceptance, the owner withdrew K3's scored comparison and decided to proceed with cutover under three conditions (see the cutover line). On 2026-11-30 the owner added L before O1, folded O4 into O1 and parked O3. On 2026-11-30 the owner made C7b one clean break: v1 is replaced by v2 in one change, one real change then runs on v2, and the owner gives the go or no-go, with reverting the merge as the way back; H and V were added, and the owner-configured models and test-suite standards roadmaps were cut. After C7b, L, O1, O2, H, V and O3 run on v2 in that order (owner,
2026-11-25, 2026-11-27 and 2026-11-30):

| Step | On the main line | Alongside |
|---|---|---|
| 1 | Sb | |
| 2 | C4, with B2 | R2a starts after Sb and runs beside C4, C5 and C6 |
| 3 | C5, with B5 as its first step | |
| 4 | C6 | C7's preparation, during C5 and C6 |
| 5 | R2b | |
| 6 | C7a | K1, accepted before C7a freezes its comparison |
| 7 | K2, after C7a; it ended with "do not promote" | |
| 8 | K3; done, ended with the owner's cutover decision (2026-11-29) | the change `speed-up-slow-checkers`, integrated before K3 started |
| 9 | C7b, after the owner's cutover decision: one clean break, under v1 | |
| 10 | the real change on v2 (packet `guard-bulk-rewrite-commands`; not an item of this roadmap), the quality read and the owner's go | |
| 11 | L, after cutover, on v2 | |
| 12 | O1, with the former O4, after cutover, on v2 | |
| 13 | O2, after cutover, on v2 | |
| 14 | H, then V, after cutover, on v2; the owner may move them earlier | |
| 15 | O3, parked until O1 and O2 report | |

The main line is six changes; before this re-cut it was seven. A change
that runs alongside another edits the same `framework.md` and command
files, so it merges the main line's result each time one of those
changes is integrated.

**Suggested models (owner, 2026-11-21).** The session's suggestions,
which the owner asked to have recorded. They are judgments from this
roadmap's text and are not measured. Model choice still follows the
kit's model roles, and the owner names a pair when an item starts; this
table sets no role and changes no configuration.

| Item | Planner | Plan reviewer | Executor |
|---|---|---|---|
| Sb | Opus medium | Opus high | Opus low |
| C4 | Opus medium | Opus medium | Sonnet medium |
| R2a | Opus low | Opus medium | Sonnet medium |
| C5 | Opus medium | Opus medium | Sonnet medium; Opus low for re-entry and interruption |
| C6 | Opus medium | Opus high | Opus low |
| R2b | Opus medium | Fable low | Opus low |
| C7a | Opus medium | Opus high | Sonnet medium |
| C7b | Fable medium or Opus high | Opus high | Sonnet medium |

- **Where high thinking is suggested, and why.** It is on the reviewer
  more than the planner: a review is short, and its job is to find the
  mistake in order or timing.
  - Sb: the rule that a target never gets a second planner session is a
    race between sessions, and 3 of 3 runs is a thin test for a timing
    problem.
  - C6: the guards, the archive, the link rewrites, the merge and the
    branch removal must run in the right order, and a mistake there is
    hard to undo.
  - C7a: the authority fixes and the comparison's scoring decide the
    promotion; a wrong row would pass a kit that is worse.
  - C7b: the migration rule covers every kind of work in flight, and no
    test runs before it takes effect.
- **Where the model is part of the test.**
  - B5, in C5: run on Sonnet medium first, as the host's default
    executor, and its result is the verdict. One more run on a cheaper
    model (Haiku or DeepSeek Flash) shows where the plan stops being
    enough.
  - R2b's live test sessions, including the unbroken run (owner,
    2026-11-25): DeepSeek v4.1 Flash 1017 low
    (`openrouter/deepseek/deepseek-v4.1-flash-1017`). It matches C6's
    baseline, so the figures compare like for like. C7a's two runs use
    one live-check pair on both sides, named at C7a's planning (R2b's
    OpenRouter pair ran out of balance mid-run).
  - R2b's orchestrated sequence: several models, for example Opus as
    planner, Sonnet as executor and a cheaper model for one worker task.
- **Delivery reviews:** the planner's model, one thinking level above
  the level it planned with.

Until 2026-11-21 the order of the remaining items was P, W1, W2, C2, C3a, C3b, Sa, W3, M1, M2, M3, Sb, C4, E, C5,
C6, R2, C9, C7. W3 was added on 2026-11-19, after C3b's runs. C3 was split into C3a and C3b on 2026-11-18, and S into
Sa and Sb on 2026-11-19. M1 and M2 were added on 2026-11-20, after W3's runs. Later on 2026-11-20, after M1, M2 became a trial of outcome cards and M3 was added. At M3's planning the same day, the owner made M3 the one last rewrite before the build-out; no item was added or removed, and the order did not change. Sa can run alongside C3b; W3 follows C3b, M1 follows W3, M2 follows M1, M3 follows M2, and Sb follows Sa, W3 and M3. C2 can
start alongside P, W1 and W2, except for the parts that W1 defines. C9 can run at any point after W2. P comes before W1,
although the owner asked for the catalogue as the runtime's first step,
because P edits the same text and decides where the Git facts are read.

Where each part of conversion handoff item 44 goes:

| Part | Subject | Item |
|---|---|---|
| (a) | front-end leftovers | C9 |
| (b) | adapter text outside `framework.md` | W2 |
| (c) | held Context words (Q10) | W1 records the final wording; W2 changes the parser and adopts the words |
| (d) | workers' drafted follow-ups (Q11) | W1 records the final wording; W2 changes the checker and adopts the words |
| (e) | live claims and the label command | P for the two text fixes; C3a for the label command, LC1 and LC2; Sb for LC4 |
| (f) | held register entries | AD278 settled in C5 (owner, 2026-11-23: the starting position stays); after cutover for AD124; AD125 is still open: it is to be offered to the owner as a follow-up for the ledgers' owners, and no item here builds it |
| (g) | Q2 to Q9 | P |
| (h) | rule in full or by reference (Q1) | W1 |
| (i) | 39 facts and 18 helpers without catalogue entries | W1 for the definitions; each is built by the item that first uses it |

Every item that builds a command (C2, C3a, C3b, Sa, Sb and later) has the command
print (W3 settled how a card and its rules reach the session: in parts, with the standing line and the refusal of a cut call), when it is used, the part of its Definition that a card does not
show, the how-to text W1 moved into it, and each rule it delivers. The
same item removes the command's "**Not built yet.**" paragraph (W1,
design D5 and D6; [W2's input](../../../openspec/changes/archive/2026-11-18-weight-design-catalogue/w2-input.md),
section 3).

### B1. Hand-rendered card run

- **Status:** Done; [runtime-hand-rendered-card-run](../../../openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run).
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

- **Status:** Done; [runtime-card-efficiency](../../../openspec/changes/archive/2026-10-29-runtime-card-efficiency/).
- **Question:** Can the card be made smaller, and need fewer owner stops,
  without losing compliance? Source: B1's
  [report](../../../openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run/report.md),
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
- **Gates:** C1's card layout. The H3 result also feeds C3a's split between
  the card and `AGENTS.md`.
- **Boundaries:**
  - Experiment only: reruns on cards in a scratch clone, as in B1. Nothing
    is built.
  - H7 (serving the action as structured data) is excluded; it needs its own
    design and goes to C1 (conversion A3 moved it there).
- **Primary real-use proof:** The reruns on a real idea, each with its
  compliance table.

### B3. Git and Pi spike

- **Status:** Done; [runtime-git-pi-spike](../../../openspec/changes/archive/2026-10-28-runtime-git-pi-spike).
- **Result used:** B3 passed, so the fallback below to "today's Paseo
  launcher" no longer applies. Sa builds the Paseo adapter from today's
  helper, with the Pi-session storage this spike proved. The Pi adapter
  as a harness of its own comes after cutover (owner, 2026-11-18). No session index is stored: sessions are
  found from the commit trailers this spike proved. Where the lines below
  name R, they mean the former item R, now Sa, Sb and R2.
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

- **Status:** Done; [runtime-renderer-parser-checker](../../../openspec/changes/archive/2026-11-03-runtime-renderer-parser-checker/).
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
- **Input from B1b** ([B1b report](../../../openspec/changes/archive/2026-10-29-runtime-card-efficiency/report.md)):
  - Adopt H1's decision boundary (the agent decides inside the stated
    outcome and stops once, at approval), H6 (templates without comments)
    and H5 (no step legend).
  - H1 is proven only for a clear request. A vague request must still get
    as many conversational stops as clarifying the objective needs; C3b's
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

### P. Where ideas and changes live in Git

- **Status:** Done; [adopt-placement-decision](../../../openspec/changes/archive/2026-11-18-adopt-placement-decision/).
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
  - A change withdrawn before completion keeps its tip reachable on the
    branch `archive/change/<name>`, so the idea ledger's link to it still
    resolves. (The owner's decision said "an archive ref"; design D5 of
    `adopt-placement-decision` chose a branch.)
  - Principle 15 (`openspec-kit2/docs/principles.md`) and
    `openspec-kit2/docs/infrastructure-requirements.md` §3.2 and §3.7 to
    §3.10 are restated to match.
  - Q2 to Q9, the shared-checkout questions that A4b handed on unanswered,
    are decided again with the owner under option 3. Most are expected to
    fall away. The recommended answers in A4b's owner file are input. The
    answers are recorded in the adopted text and in P's own change record.
  - Two text fixes from conversion handoff item 44 (e): the label command
    has one name (the text has both `osgk session label` and
    `osgk session-label`), and the label-file fallback leaves the label
    command's definition.
- **Why here:** Items build only from adopted text. C2, C3b, Sa and Sb would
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
  - The label command has one name throughout the adopted text, and no
    adopted passage names the label-file fallback.

### W1. Weight design: catalogue, rule delivery and the budget

- **Status:** Done; [weight-design-catalogue](../../../openspec/changes/archive/2026-11-18-weight-design-catalogue/).
- **Outcome:** The adopted design text is lighter to deliver, and its
  catalogue is complete. The evidence and the mitigations are in
  [weight-assessment.md](weight-assessment.md).
  - **A measured v1 baseline.** On at least one real small change and one
    real idea already run under v1, the item records what v1 loaded and
    what the run cost, as far as the session records allow. The same
    measure is defined for v2. (v1 has no ideas, so the run measured was
    an improvement capture, as the owner confirmed.)
  - **The card budget.** A size limit for each rendered card and for the
    cards of one small change from start to finish. As delivered, each
    limit is a growth limit: the projected figure plus 10%, compared with
    the baseline rather than set from it (owner, 2026-11-18). The owner
    confirmed the numbers. The designed limit for a small change (716,000
    bytes) stays provisional until W2's live comparison.
  - **Catalogue entries** for the 39 facts FN10 to FN48, grouped by
    source (Git, the ledgers, sessions, follow-ups, project settings), and
    for the helpers still needed. The mechanics inventory's decisions (J26
    to J28 and J32) are the input (item 44 (i)). Each of the 18 helper
    candidates is defined, merged into another command, or dropped with a
    reason.
  - **Rule delivery** (the owner's Q1, item 44 (h)). The design says
    which rules load once from the static instruction file, which stay on
    a card, and which a route command delivers when its route is taken.
    It reconciles this with the schema's `Applies` values (`always`,
    `pasted`, `linked`) and with C1's recorded choice to render the
    `linked` rules in full. Admission shows the always-on rules again at
    each action start, as part of focus without a hook; W1 may shorten
    that second showing and keeps its focus function.
  - **Helpers not yet built.** W1 says whether steps gain a `Ref` to a
    helper or fact when its definition is adopted. If they do, the card
    marks one that is not yet built as "read by hand until built", and
    the adopted sentence "No step's `Ref:` names a helper of this list
    until it is built" (`openspec-kit2/docs/rule-mechanics.md`) is
    updated to match.
  - **Mechanics out of rules.** Where a command does the work, the rule
    keeps the judgment and the command's definition carries the how. The
    first candidates are `follow-ups`, `sessions.launches`,
    `sessions.cleanup` and `open-items`. No judgment is removed.
  - **The held words** of item 44 (c) and (d) get their final wording,
    recorded as W2's input and not yet adopted, because today's check
    refuses them: the Context of `idea.intent` and `change.propose`
    decided by the coverage on the review disposition entry, with all
    four coverage values, and the four lines for the workers' drafted
    follow-ups. The first changes which coverage decides between a fresh
    and the same session, so the owner confirms it (Q10).
- **Why here:** The cost test is part of the cutover bar. Running it only
  at C7 would find a failure after everything is built. The owner asked on
  2026-11-18 for the catalogue as the runtime's first step.
- **Dependencies:** P, which edits the same text. Conversion A4b. It can
  run alongside C2.
- **Boundaries:**
  - Design text and measurement only; nothing is built.
  - No rule's judgment changes. A sentence leaves a rule only when a
    command definition or the static file carries it.
  - The always-on set that A4b adopted keeps its content; where it is
    delivered may change.
  - Hypotheses B1b already tested are not rerun. Its results are input:
    thin references that the agent fetches save nothing.
  - If Change Initiate finds the item too large for one change, it splits
    through a roadmap update into consecutive items.
- **Primary real-use proof:**
  - `framework.md`'s check is at zero and `check-server` reports 0
    problems.
  - Every fact and helper a step names has a catalogue entry.
  - The baseline and the budget are recorded, and the owner confirms the
    budget.
  - A mapping shows where each sentence moved out of a rule now lives.

### W2. Renderer, parser and checker for the lighter design

- **Status:** Done; [lighter-design-tooling](../../../openspec/changes/archive/2026-11-18-lighter-design-tooling/).
- **Outcome:** The kit tooling from C1 renders and checks what W1 adopted.
  - The renderer produces the card under W1's delivery design, and the
    text for the static instruction file.
  - `check-framework` fails when a card, or the cards of one small change,
    exceed the budget.
  - The parser reads the adapter sections now kept outside `framework.md`
    in `docs/cutover-adapter.md` and `docs/harness-adapters.md` (item 44
    (b)), the entry name in a Context line (item 44 (c)), and a worker's
    drafted follow-ups, which the checker treats as it treats a blocker
    entry (item 44 (d)). The item decides whether the adapter text moves
    into `framework.md` or is read where it is.
  - Once the parser and checker accept them, the held words W1 recorded
    are adopted into `framework.md` in this change.
  - The renderer can render a card in W1's once-per-session form (design
    D3): a rule the session was already given in full appears as its
    summary line. W2 also builds helper `rule`, which prints a named rule
    in full. The record of what a session was given is C3a's.
  - One live comparison of the three ways to deliver a rule: once per
    session, in full on every card, and by reference. It also settles how
    the runtime tells that a session no longer holds a rule. The owner
    decides on the result, which confirms W1's provisional designed limit
    or reverts to the limit for every card in full.
  - W2 takes the rest of its input from
    [W1's input for W2](../../../openspec/changes/archive/2026-11-18-weight-design-catalogue/w2-input.md),
    including the held words and the rename of the rule field `Intent` to
    `Summary`.
- **Why here:** C3b's first live run should use cards within the budget.
- **Dependencies:** W1; C1.
- **Boundaries:** Tooling only, with two exceptions in the design text:
  adopting the held words above, and renaming the field `Intent` to
  `Summary`. No action commands. The front end keeps working.
- **Primary real-use proof:**
  - Every card renders within the budget, and a card deliberately over it
    fails the check.
  - `framework.md` round-trips without loss, including the newly parsed
    sections.
  - One planning action and one worker action each run live from the new
    card, in a scratch clone as in B1b, and comply no worse than B1b's
    accepted card did.
  - The check is at zero with the held words adopted.

### C2. Ledger layer

- **Status:** Done; [build-ledger-layer](../../../openspec/changes/archive/2026-11-18-build-ledger-layer/).
- **Outcome:** The record writer and reader:
  - front-matter headers;
  - entry numbering per ledger;
  - artifact versions;
  - derived state, including idea state and item status;
  - the `sequence-status` helper (open item 34);
  - the grouped view, which shows an entry with its reviews, dispositions
    and supersessions (`of:`, `task`; open items 7 and 8);
  - the ledger query (helper H9) and the chain reader (helper H17), as W1
    defines them, and the facts whose source is a ledger;
  - the `osgk follow-up` helper, which writes follow-ups to the project
    list on the `ideas` branch and lists them, with the facts whose source
    is the follow-up list.
  Storage follows B3's result and P's placement: the reader also reads
  records on `change/*` branches, local and published, without a checkout;
  the writer keeps idea and follow-up drafts off the default branch and
  commits to `ideas` with the old-tip guard, retrying when the tip moved or
  a push was rejected. If C2 is built before P is adopted, what P changes
  reaches C2 as a bounded update. The ledger query, the chain reader and
  the ledger and follow-up facts wait for W1's adoption; C2's other parts
  may start earlier. Publishing the `ideas` branch (the part of helper
  H14 that the follow-up helper needs) is built here. C2 also settles how
  the next action finds drafts not yet committed: idea drafts and
  follow-up drafts under the ignored `ideas/` and `follow-ups/` folders,
  which `git status` does not show. The adopted text leaves this to
  conversion A1d, which is Done, so C2 owns it (`adopt-placement-decision`,
  design D3).
- **Why here:** Action commands write and read records through it.
  Follow-ups are records written by the same guarded commit, and every
  card names the follow-up helper.
- **Dependencies:** B3; conversion A4a and A4b for the adopted templates
  and the `of:` shape; P for where records are stored, or a bounded
  update if C2 comes first; W1 for the parts it defines.
- **Input from B1:** the record writer writes the header and the agent
  writes only the body; a duplicate `kind` key is a hazard. Also settle the
  derived status of ideas, sequences and changes, and whether a helper
  pre-fills an entry with its template's headings.
- **Input from C1:** decide whether the record writer pre-fills an entry's
  front-matter header and its template's headings, so the agent writes only
  the bodies. C1's review recommends yes.
- **Boundaries:** Records only; no action commands. How `change.complete`
  settles follow-ups is C6's; a planner session from a follow-up is R2a's.
- **Primary real-use proof:**
  - Every template's entries can be written and read back mechanically.
  - `sequence-status` reports derived statuses for a real sequence.
  - The grouped view works on the example runs.
  - The reader finds a record on an unmerged change branch without a
    checkout, and a guarded commit to `ideas` succeeds on retry after the
    tip moved. If C2 is built before P, this proof belongs to the bounded
    update.
  - A follow-up is written from a checkout on another branch and listed.
  - An uncommitted idea draft and an uncommitted follow-up draft are each
    found by the next action that reads them.
  - The ledger query answers the questions the adopted steps now read by
    hand: the review rounds so far, and whether a review entry exists for
    a baseline.

### C3a. The v2 session: test environment, static rules, label and session reading

- **Status:** Done; [v2-session-and-test-environment](../../../openspec/changes/archive/2026-11-19-v2-session-and-test-environment).
- **Outcome:** Everything a v2 session needs before any action command
  runs.
  - **The v2 test environment,** as the principle above describes it: a
    repeatable script builds the test checkout from a snapshot of a real
    hosted project, removes v1 and installs v2. The change's plan names
    the project.
  - **One `osgk` entry point for v2,** which also runs the commands C2
    built as scripts (C2's gap G15).
  - **The static rule text in `AGENTS.md`.** C3a decides how the static
    rule text reaches `AGENTS.md`: the seventeen universal items,
    projected at 47,749 bytes.
  - **The `osgk session-label` command,** the `osgk session` command's
    `read` and `find` operations, and the Paseo adapter parts they need:
    storing the label and the profile with the session (in the Pi
    session, as B3 proved), setting the session's name, and reading the
    caller's own reference for commit trailers. P removes the label-file
    fallback. `follow-up add` takes its header from the label (C2's gap
    G9).
  - **The record of which rules each session was given in full,** with
    the detection of a compaction that removed one (W1, design D3;
    schema §8b). C3b's action commands read it.
- **Why here:** Admission, the label and the route commits of C3b depend
  on these, and Sa builds the rest of the session interface on them. Its
  risks are the harness's, and its proofs need no action command.
- **Dependencies:** C1, C2, P, W2; conversion A4a.
- **Input from B1:** decide how content divides between the card and
  `AGENTS.md`, within W1's delivery design. B1b's H3 result: moving rules
  to `AGENTS.md` saves nothing for one card, because they load in the
  system prompt instead. Its case here is the planner session, which
  sees several cards, and that `AGENTS.md` text survives compaction.
- **Boundaries:** No action command, no admission and no route commit.
  The remaining operations of `osgk session` are Sa's. No Claude Code
  adapter. It also corrects the card-weight document's description of
  C1's renderer as "today" (W2's review, CR5).
- **Primary real-use proof:** In the test environment, two live claims
  that A4b recorded as limitations are proven (item 44 (e)): the label
  write through the real label command, showing the label it replaced
  (LC2), and the say-back before a DIRECT change in the adopted rule set
  (LC1). Each passes at 3 of 3 valid runs, the bar A4b used, with failed
  and invalid runs kept; LC1 was 2 of 3 on the adopted text. A session
  other than the executor scores the runs. Every adapter line the item
  uses that is not yet proven is proven live, or returned to the design
  as a gap. The record of rules given is shown to detect a compaction on
  a real session record.

### C3b. Planning action commands and route commits

- **Status:** Done; [planning-action-commands](../../../openspec/changes/archive/2026-11-19-planning-action-commands).
- **Outcome:** There is one command skeleton, and one command per planning
  action built on it. Each command:
  - checks the session label and runs admission, which looks for the
    target's planner session before it writes the label; a session with
    no label writes nothing;
  - reads the records;
  - pastes the rendered card with its open-items block (header line, lines,
    diffs against the base commit, downstream list);
  - fills the fact slots in the pasted card, as it does the open-items
    block, from the facts whose source is Git or project settings;
  - prints a rule in full only once for a session, from C3a's record of
    what the session was given (W1, design D3);
  - makes one commit per route transition, carrying that route's writes and
    trailers;
  - continues in the same context where the route says so;
  - at `change.propose`, creates the change's branch and worktree and
    commits the change folder there, as P adopts.
  Routes that start another session are built in Sb, on the same
  interface, so no launch is built twice. C3b also settles the gaps C2
  routed to the route commands (G3, G8, G14 and G17).
- **Why here:** It is the first end-to-end use of C1, W2, C2 and C3a.
- **Dependencies:** C3a.
- **Input from B1:** decide what an action command pastes, within W1's
  delivery design.
- **Boundaries:** Planning actions only, and same-context routes only.
  `idea.research`'s delegation to `research.execute` is proven in Sb.
  If Change Initiate finds the item too large for one change, it splits
  through a roadmap update into consecutive items.
  Today's Governance routing reaches the actions through R2a, which comes
  later. Until then the owner starts them directly in the test
  environment.
- **Primary real-use proof:** In the test environment, a real idea runs from
  `idea.intent` to `change.propose` with no manual handoff step; the idea
  needs no research, or its research is already recorded. Each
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
  The runs also revisit printing a rule once per session, with further
  testing on the real detection, as the owner asked at W2's acceptance.
- **Result (2026-11-19):**
  - The commands, admission, the label, the filled card, the route
    commits and the placement are built and checked without a model.
  - The first batch of live runs missed every bar. In the second batch
    the end-to-end run passed 2 of 2, on the owner's reading that detail
    added inside the approved meaning does not fail it.
  - The vague-request run stands as passed on the owner's reading of its
    three runs; the scorer counted one valid run of three.
  - Printing lost rules again after a compaction was not shown in a
    valid live run: the agent read its card again unasked.
  - No whole card fits one tool result on the test pair, so every card
    is printed in parts of at most 40,000 bytes. Every session's first
    call cut the output. The command now refuses a cut call
    (`output-cut`), and a route is refused when a part was never fetched
    (`card-not-read`). Both are proven on Pi only.
  - The numbers and the owner's ideas for delivery are in the change's
    two follow-up files, [smaller cards](../../../openspec/changes/archive/2026-11-19-planning-action-commands/follow-up-idea-smaller-cards.md)
    and [managed rule context](../../../openspec/changes/archive/2026-11-19-planning-action-commands/follow-up-idea-managed-rule-context.md).
    W3 takes them up.
  - The change's sixteen [design gaps](../../../openspec/changes/archive/2026-11-19-planning-action-commands/design-gaps.md) carry
    suggested destinations. G4, G7 to G11, G14 and G15 are listed under
    C4, G1 and G6 under Sb, G3 under R2a and G16 under W3. G12 and G13
    concern another harness's adapter, which no item builds. G2 and G5
    name `checkpoint-publish`, which no item names yet; they stay open
    in the gaps file.

### Sa. The session interface and the Paseo adapter

- **Status:** Done; [session-interface-paseo-adapter](../../../openspec/changes/archive/2026-11-19-session-interface-paseo-adapter).
- **Outcome:** The first part of conversion A6b's session design, as A4b
  adopted it: the interface and its adapter, with no route or action
  command.
  - **A failure survey of today's helper, before the plan is written.**
    Change Initiate reads the session records on the kit's host, the
    archived changes that fixed the helper, and the open improvement
    packets about it. The change keeps a failure catalogue. For each
    failure mode it gives how often it happened, what the owner had to do
    by hand, and whether the adopted design prevents it, reports it with
    a recovery, or leaves it open. The owner named three: a session that
    cannot be started or passed work, a message that does not reach
    another session, and a worker that stops until the owner prompts the
    planner. A mode the design leaves open goes to the owner as a named
    gap before the plan is frozen.
  - **The session interface.** The remaining operations of the
    `osgk session` command that C3a began: start, send, return, wait and
    close, and `find` with no target (the overview). `branch` is defined
    with its written fallback, a fresh session; a working `branch` comes
    after cutover. `start` composes the packet and makes its checks. A
    launch takes the model and reasoning pair, and needs the approval,
    that `sessions.launches` sets out under "The model" and the project's
    `launch-approval` setting, including a pair named by the plan or by
    an approved orchestration. A return to a target with no open planner
    session starts a fresh one.
  - **The Paseo adapter**, built from today's helper, with one Paseo
    workspace for each idea and each change. It carries today's recovery
    rules into the adapter and says what it improves, since the owner
    finds today's orchestration through Paseo clunky and error-prone. It
    proves or closes one gap: a session placed in its target's workspace
    while it works in a change's worktree (with the written fallback).
    Before it archives a target's workspace, it proves that this leaves
    the primary checkout untouched.
  - No session index is stored: a target's sessions are found from its
    commits and their trailers.
  - C3a's two design gaps: where the installation's adapter setting is
    kept (G1), and a session that has stored no state (G2).
- **Why here:** C4 needs a fresh-context isolated review, and C5 needs
  workers. Building the interface before them means each launch is built
  once. Its risks are the harness's, and its proofs need no action
  command, so it does not wait for C3b.
- **Dependencies:** C3a, B3, P; conversion A4b. It can run alongside
  C3b.
- **Boundaries:**
  - After cutover (owner, 2026-11-18): the Pi adapter as a harness of
    its own (start, send and wait through Pi directly, without Paseo)
    and a working `branch`. The storage the Paseo adapter keeps in the
    Pi session (label, profile, starting session, the caller's
    reference) is built in C3a and here. No Claude Code adapter is built;
    the interface stays compatible with one, and the adopted table of
    what it would need (`openspec-kit2/docs/harness-adapters.md`) is
    kept current.
  - No route command and no action command is built or changed; those
    are Sb's.
  - The survey reads the kit's host only. Another host's sessions are
    read only if the owner asks for that.
  - If Change Initiate finds the item too large for one change, it splits
    through a roadmap update into consecutive items.
  - No session graph, panel, inbox or escalation ladder.
  - No rule or command text names a harness. A static check enforces it.
- **Primary real-use proof:** In the test environment:
  - a real session starts another through `osgk session start`, waits
    for it, sends it a follow-up, and receives its return with no manual
    step, then closes it;
  - the target's sessions are found from its commits;
  - each failure mode in the catalogue is shown handled, by a live run
    or by a check, or is returned to the design as a named gap for the
    owner's decision;
  - against today's helper on the same launches, the adapter needs no
    more owner steps and has no more failed launches, and the record
    says what it improved;
  - every adapter line not yet proven is proven live, or returned to the
    design as a gap;
  - the static check finds no harness name in any rule or command text.

### W3. Card delivery after C3b's runs

- **Status:** Done; [card-delivery-design](../../../openspec/changes/archive/2026-11-20-card-delivery-design/).
- **Outcome:** One design for delivering a card and its rules is chosen
  on evidence from live runs and built into the four planning commands,
  so that a card reaches the agent whole without relying on the refusal
  of a cut call. The item compares, each in live runs in the test
  environment:
  1. **A standing instruction.** One line in the static rule block of
     `AGENTS.md` that `./osgk` commands are run plainly and never piped,
     cut or redirected; tested with the refusal and without it.
  2. **Rules by name.** The card names its rules and prints none in
     full; the agent fetches a rule with `osgk rule` when it needs it.
     The four cards are then 19 to 31 KB and fit one tool result.
  3. **An outline, then one step at a time** (the owner's idea). The
     first call prints a summary of the action and its steps; each step
     is fetched in turn. Steps are 0.2 to 4.3 KB; the largest step with
     the rules new to the session is 15 to 35 KB.
  4. **Rules loaded once and reloaded only when needed** (the owner's
     words), put into the session by the harness and not by a tool
     result: on Pi, a message the extension sends; on Claude Code, the
     equivalent the item names.

  The designs may be combined. The owner chooses from the results, and
  the choice is drafted as a change to the design text (W1's delivery
  design, D3) and brought to the owner before it is built. The item also
  decides, with reasons, whether printing lost rules again after a
  compaction is kept, and settles C3b's gap G16 (a route's card check
  does not make the agent read the card before its first steps).
- **Why here:** Sb, C4, C5 and C6 each build commands that print cards,
  and each proves itself in live runs. The delivery they build on is
  settled first.
- **Dependencies:** C3b; W1 and W2 for the delivery design and the
  renderer.
- **Boundaries:**
  - The four planning commands only. Later items build their commands on
    the chosen design.
  - The refusal of a cut call stays as a backstop unless the runs show
    that it is not needed.
  - No design that works only on Pi is adopted unless its Claude Code
    mechanism is named from that harness's documented limits. No Claude
    Code adapter is built and no live run is made on Claude Code (owner,
    2026-11-18 and 2026-11-19).
  - The number of test sessions is set in the item's plan and approved
    with it.
  - If Change Initiate finds the item too large for one change, it splits
    through a roadmap update into consecutive items.
- **Primary real-use proof:** In the test environment, with the chosen
  design, a real idea runs from `idea.intent` to `change.propose` as in
  C3b's proof, and every card reaches the session whole on its first
  delivery, with no first call cut. The comparison's runs are kept with
  their counts for each design: cut calls, refusals, what reached the
  session, and whether the steps were followed. Printing lost rules
  again after a compaction is either shown in a valid run or dropped
  with the reason.
- **Result (2026-11-20):**
  - **The design chosen** (owner, 2026-11-20): cards are delivered in
    parts as built, with the standing line in `AGENTS.md` and the refusal
    of a cut call, which helper `rule` now makes too. Rules by name, the
    outline with one step at a time, and rules sent by the harness were
    compared in live runs and removed.
  - **The comparison as run:** four designs, each with the standing line
    and with the refusal on. The owner waived "tested with the refusal
    and without it" on 2026-11-19, so no run was made without the
    refusal.
  - **The refusal stays.** The Outcome said "without relying on the
    refusal". With the standing line the first call was plain in 8 of 8
    comparison runs, against neither of C3b's two. The refusal is kept as
    the backstop.
  - **The final proof:** runs `f-1` and `f-2` met the delivery bar. Every
    card reached its session whole on first delivery, and no delivery
    call was cut or refused.
  - **Printing lost rules again after a compaction** is kept as built and
    has no live proof. Run `fc-1` did not show it: as in C3b's run, the
    agent read its card again unasked. It was neither shown nor dropped,
    and the owner accepted that limit.
  - **Gap G16** is settled as an accepted limit of the route check. No
    check is added before the first steps.
  - **Claude Code's part size** is not settled. Parts are at most 40,000
    bytes, set for Pi. The kit's `docs/harness-adapters.md` records the
    gap for a Claude Code adapter, which no item builds.
  - **What the runs showed beyond delivery:** nothing was written before
    an approval in any of the eight kit runs, and both runs without a kit
    wrote first. Blind quality scores lay between 18 and 24 in every arm.
    Rule summaries alone cost about 40% less than the full text, and
    neither agent fetched a full rule. These are two runs for each arm on
    one easy task. M1 and M2 act on them.
  - The records are in the change's
    [design](../../../openspec/changes/archive/2026-11-20-card-delivery-design/design.md)
    (D13), [evidence](../../../openspec/changes/archive/2026-11-20-card-delivery-design/evidence.md)
    (8.5) and [findings](../../../openspec/changes/archive/2026-11-20-card-delivery-design/findings.md)
    (Human Acceptance).

### M1. Slim the rules and the always-on text

- **Status:** Done; [slim-rules-and-static-text](../../../openspec/changes/archive/2026-11-20-slim-rules-and-static-text/).
- **Outcome:** The rule text that reaches a session holds the boundary
  and the judgment that only text can hold, and no more.
  - **The table.** Every rule in `framework.md` (46 pasted and 11
    always-on, with the preamble topics of the static text) is sorted,
    sentence by sentence, into three kinds: boundary; method; and
    description of what a command does. Each row has the decision (keep,
    shorten to what, or cut) and its reason.
  - **The reduced text.** Boundary text is kept, short. Method text is
    cut to the rule's summary, or removed. A description of what a
    command does moves to that command's output at the moment of use, or
    is removed where the command already says it.
  - **The originals.** The full text of every rule as it stands before
    this item is kept whole in the kit, in a reference copy that is never
    sent to a session. Each reduced rule points to its original.
  - **Adoption.** The reduced text is adopted into `framework.md` by this
    item, as P and W1 adopted theirs, and the card and static-text
    budgets are set again from the new sizes.
- **Why here:** Only four of the thirteen actions are built. Sb, C4, C5
  and C6 each add cards that carry the same rule text, so the text is
  slimmed before they are built on it.
- **Dependencies:** W3; W1 and W2 for the delivery design, the budget
  and the checker.
- **Starting evidence:** this roadmap's reading of the 58 rule
  statements on 2026-11-20 (about 240 KB), in the
  [review record](review.md). It is a reading, not a test, and it did
  not check each command's behaviour.
- **Boundaries:**
  - Rules and the static text only. The procedures are M2's.
  - No rule is removed without its original kept and its row in the
    table.
  - Nothing an agent is told changes what a command enforces. Where a
    cut would leave a boundary held by text alone, the text stays.
  - No dedicated evaluation set and no scored comparison is built (owner,
    2026-11-20). W3 left open whether planning agents may work from rule
    summaries alone; this item's proof and the later items' proofs answer
    it in use.
  - If Change Initiate finds the item too large for one change, it splits
    through a roadmap update into consecutive items.
- **Primary real-use proof:**
  - The checkers pass and every card is within its new budget.
  - For each description of a command that is cut, the row names the
    command behaviour that carries it, shown by a check or by the code.
  - One confirming run in the test environment, with W3's driver and
    verify script and no scoring session: a real idea runs from
    `idea.intent` to `change.propose` on the reduced text, and the gates,
    the records and the routes hold as in W3's final proof.
  - The before and after sizes are recorded.
- **Result (2026-11-20):**
  - **Sizes.** The pasted rules' statements went from 166,586 to
    116,503 bytes (30% less) and the static text's from 46,893 to 37,277
    (21% less). Each card is 15% to 25% smaller. The reading this item
    started from had suggested a much larger cut.
  - **No token saving was measured.** The one run used about 5.15
    million tokens against about 4.5 million in W3's two matching runs.
    It took 50 turns against 42 and ran on a different model, so the
    effect of the text cannot be separated. Nearly all of a run's tokens
    are re-reads of the whole conversation on each turn, so cost follows
    the text held and the number of turns together.
  - **The live proof is waived, not passed.** The run failed rows of
    its bar: the checking script did not recognise a route run inside a
    compound command, four piped calls were refused, and one card was
    discarded by a pipe and read again. It also tested an earlier, shorter text. No session has
    run the delivered text. Its first run is M2's.
  - **Shortening dropped boundary clauses.** An isolated reviewer found
    them in three of four rules it read. The author read every shortened
    boundary row again and put the clauses back, which took the saving
    from 41% to 30%. Nobody independent has read the corrected text.
    M3's independent reading covers it.
  - **A gap in the guard.** A route piped to `head -0` was not refused:
    the reader exits at once, and the command then finds no reader on
    the pipe and goes on. M2 fixes it.
  - **Two lists** came with the change:
    [where rules and steps may overlap](../../../openspec/changes/archive/2026-11-20-slim-rules-and-static-text/slimming/overlap.md)
    and
    [eight commands that could carry more rule text](../../../openspec/changes/archive/2026-11-20-slim-rules-and-static-text/slimming/command-candidates.md),
    about 7.6 KB together. Both are input to M2 and M3. No item is added
    for the candidates.

### M2. Trial of outcome cards on the four built planning actions

- **Status:** Done; [trial-outcome-cards](../../../openspec/changes/archive/2026-11-20-trial-outcome-cards/).
- **Outcome:** The four built planning actions (`idea.intent`,
  `idea.research`, `idea.propose-sequence` and `change.propose`) are
  rewritten by one placement model and run once, so that the model is
  tested before anything is adopted.
  - **The placement model.** One written test, applied in this order,
    for where a piece of content lives:
    1. **Code.** A command does it or refuses it, and its message says
       what to do at that moment.
    2. **Template.** It is the shape of something written, so it is a
       heading or a question in the record's template.
    3. **Shared rule.** It is a boundary or a judgment that more than
       one action needs, stated once.
    4. **The card.** Only this action needs it, so it is stated there
       with no rule reference. A rule that the card already states
       clearly is not cited.
    5. **Removed.** Its original is kept.
  - **The table.** Every sentence of those four actions' steps, and of
    the rules their cards carry, has a row with its placement. A removal
    records what the instruction was for and what holds that purpose
    now: a command, a record, an exit, or other text the same session
    reads. Where the only reason is that a capable model does this
    unprompted, the row says so, because a run is most likely to prove
    those removals wrong.
  - **The rewritten cards.**
    - The pattern that the objective, the sequence and the protected
      meaning share (develop it, stop for approval, write exactly what
      was approved) is stated once.
    - What a sound objective, sequence or solution looks like is one
      list for each artifact, used by its author and its reviewer.
    - The steps in which an action reviews its own work become a short
      section of the record: what was checked, what is uncertain, and
      how the result differs from what was approved. The exit refuses
      the record when that section is empty. A step that checks work
      returned by another session stays a step.
    - The paths an agent rarely takes at a stop (routing an idea
      elsewhere, withdrawing it, splitting it) and the follow-up lists
      are printed by the exit or the stop when they apply.
    - A step that tells the agent what to read keeps only the judgment
      that the starting command's output cannot hold.
    - The card for the objective names must-haves and nice-to-haves.
  - **Command changes.** Only what the trial needs: the check on the
    record's section; the printing named above; the guard refuses a pipe
    whose reader has already exited (M1's Result); and the checking
    script recognises a route inside a compound command.
  - **Not adopted.** The actions and rules in `framework.md` are not
    changed by this item, and the trial runs from a trial copy. How the
    trial's command changes are kept apart from the adopted behaviour is
    for the change's design. The fix to the guard is delivered either
    way.
- **Why here:** Only four of the thirteen actions have commands, so only
  these four can be run. Sb, C4, C5 and C6 each build more commands on
  the steps, so the model is tested before they start.
- **Dependencies:** M1; W3 for the driver and the checking script.
- **Starting evidence:** [the outline](procedures-outline.md) of the
  thirteen actions and the rules, [the owner's
  direction](owner-direction.md), M1's Result, and the
  [review record](review.md). The outline is one session's reading and
  no test.
- **Boundaries:**
  - Owner stops, required records, exits and what an action may write
    are boundary and are not reduced. The stop for costly research
    stays.
  - No instruction is removed only because the owner's direction does
    not mention it. The burden of proof is on the removal.
  - The original of every sentence stays in `framework.md` and its
    history, and in the reference copy for the rules.
  - One run. No evaluation set and no scored comparison (owner,
    2026-11-20, as for M1).
  - If Change Initiate finds the item too large for one change, it
    splits through a roadmap update into consecutive items.
- **Primary real-use proof:** One run in the test environment, with
  W3's driver and checking script, on the model of W3's final runs
  (`claude-bridge/claude-opus-5-5` at low) and the same task: a real
  idea from `idea.intent` to `change.propose`.
  - **Pass:** every owner approval holds, every record validates, every
    exit is committed correctly, and the run uses about 2.5 million
    tokens or less, against about 4.5 million in W3's final runs. A
    piped call that is refused and then run plainly does not fail the
    run.
  - **Read against the owner's direction.** The run is also read
    against what the owner wants from each action, for example whether
    the agent separated must-haves from nice-to-haves, found the overlap
    with other ideas and kept the research proportional. The reading is
    recorded. It is a check on outcomes, not a row of the bar.
  - **A failed boundary.** The behaviour is traced as "After M3" says,
    the text is restored and the model is corrected before M3 starts.
  - **A missed cost bar alone.** The owner decides whether M3 proceeds.
  - This is also the first run of M1's delivered text, so a failure may
    come from either. The originals of both are kept.
  - One run of an easy task shows little of what removed text is
    missed. Most of that evidence comes from the later items' runs.
- **Result (2026-11-20):**
  - **The boundaries held.** One run on `claude-bridge/claude-opus-5-5`
    at low: every row of the checking script passed, nothing was
    written before an approval, and the run ended at `meaning written`.
  - **The cost bar was missed.** The run used 3,058,429 tokens against
    about 2.5 million. That is 32% below W3's best run and 41% below
    M1's. The owner decided that M3 proceeds.
  - **Sizes.** The four cards, as one session receives them, went from
    206,711 bytes in seven parts to 108,776 in five.
  - **Counts.** Of 688 sentences, 11 moved into code and 3 into
    templates, 34 were shortened and 34 removed. 216 are printed on
    demand, and 70 are left out of the four cards for the actions that
    use them.
  - **Not tested.** No condition for a rule printed on demand arose, so
    no run has shown an agent fetching one. The two new refusals were
    tested without a model. It was one run of one easy task on one
    model, with the owner's replies written from a brief.
  - **Adopted:** only the fix to the guard.
  - **Where the tokens go.** This is the reading of M3's planner from
    the run's own record, an estimate and no test. The run took 36
    model turns, and the conversation grew from about 25,000 to about
    133,000 tokens. About 95% of the total is the conversation read
    again on each turn. The cards account for about 31% of the total
    and the text loaded at the start for about 29%. Each record took
    two calls, and after the meaning was approved the agent made 11
    calls to create the change's place, write its files and take the
    route. So the largest savings left are in the number of calls,
    which needs commands; they are listed under "After cutover" (items
    O1 and O2).

### M3. Rewrite and adopt everything a session reads

- **Status:** Done; [adopt-outcome-cards](../../../openspec/changes/archive/2026-11-21-adopt-outcome-cards/).
- **Outcome:** One change rewrites the thirteen actions, the rules, the
  always-on text and the facts by the placement model, and adopts the
  result into `framework.md`, as P, W1 and M1 adopted theirs. It is the
  last rewrite before the build-out (owner, 2026-11-20).
  - **The model, with what worked.** M2's placement model is adopted
    with the approaches its run held up: outcome cards; one pattern for
    the three approvals; one list of criteria for each artifact; the
    Self-check section in place of the steps in which an action reviews
    its own work; the step as a short opening line and a list; and one
    sentence on the card in place of the always-on list.
  - **All thirteen actions.** The four trial actions are adopted as the
    trial left them, with what its run and its review corrected. The
    other nine are written by the same model.
  - **Special rules are fetched.** A rule, or a part of a rule, that
    applies only in a rare or special situation is not pasted on a
    card. The card names the situation and the command that prints the
    rule, and the agent fetches it when it sees the situation. No
    command has to detect the situation. How `framework.md` says that a
    card carries only part of a rule is settled here.
  - **The always-on text is reviewed the same way.** Each always-on
    rule and preamble topic is sorted, sentence by sentence. What every
    session needs at every moment stays. What applies only in a named
    situation becomes one line that names the situation and the
    command.
  - **Facts.** The preamble on facts is rewritten. Each fact is sorted
    into one of two kinds: printed on the card every time, or fetched
    with a command that the step names. The step that uses a fact says
    what is observed and why, and the fact's definition keeps only what
    the value means.
  - **One pattern for work handed on.** Research, execution, the tasks
    of an execution and review each follow one pattern: the calling
    action plans the work; it routes to the action that does it, in the
    same context or a separate one; that action returns; and the caller
    assesses the result.
    - In the same context the doing action does all of the work. In
      separate contexts the caller may hand the whole, single units or
      groups to as many workers as it finds efficient.
    - The agent chooses by the size of the work. For a simple change
      the whole chain, from the reviewed plan through execution and the
      task to the delivery review, may run in one session.
    - In every form each action starts through its command, writes its
      records and leaves by a committed route, and the owner's stops do
      not change.
    - The schema lets a route choose the context, and the route's
      commit records the choice. "A worker never talks to the owner"
      gains an exception for the same context.
    - A review in the same context is allowed only for a simple change,
      and its record says that it was not independent.
      `review.isolation` still decides when a separate reviewer is
      required.
    - This is written into the cards and the schema here. Its routes
      are built by Sb and C5 ("After M3").
  - **Marked mechanics.** Prose that a command could hold is identified
    in the table, with the command and the item that would build it,
    and stays as text. Nothing is built for it here.
  - **Rules cited by one action or by none.** Each is folded into its
    card, kept separate for a recorded reason, or left for the item
    that builds its citing action.
  - **Command changes.** Only those the trial needed, adopted from its
    patch: the refusal of an empty Self-check section, the refusal of a
    `withdraw` without its disposition, the nested list item in the
    parser, and the one sentence in place of the always-on list. The
    schema, the renderer, the parser, the checker and the four built
    commands are brought to the new shape, and the card and static-text
    budgets are set again from the new sizes.
  - **The trace, documented.** The placement tables, the originals and
    the tool that prints a ledger row get a permanent place in
    `openspec-kit2/`. One page there says how to walk from a behaviour
    to the current text, its original, its ledger row and the original
    kit's paragraph (principle "Keep the trace to the original kit").
    Every action definition, always-on text and fact as it stands
    before this item is kept whole in the reference copy, which is
    never sent to a session. Each rewritten action points to its
    original.
  - **An independent reading.** Before adoption, a reviewer other than
    the author reads every removal and every shortened boundary
    sentence against its original. The reading covers M1's corrected
    rules too.
- **Why here:** Steps are read by the parser and the checker, and Sb,
  C4, C5 and C6 each build commands on them. The build-out starts on
  text that is not rewritten again before cutover.
- **Dependencies:** M2, with the owner's decision of 2026-11-20 on its
  missed cost bar.
- **Starting evidence:** M2's Result and its archived change (the
  table, the trial text, the patch and the findings for M3);
  [the outline](procedures-outline.md); [the owner's
  direction](owner-direction.md); and the [review record](review.md).
- **Boundaries:**
  - Owner stops, required records, exits and what an action may write
    are boundary and are not reduced. The stop for costly research
    stays. The pattern above lets a route choose its context; it
    removes no exit.
  - No instruction is removed only because the owner's direction does
    not mention it. The burden of proof is on the removal, and every
    removal, shortened sentence and move has its trace.
  - Nothing an agent is told changes what a command enforces. Where a
    removal would leave a boundary held by text alone, or by a command
    that is not built, the text stays.
  - No new command, and no change to a built command beyond those named
    above. The savings that need one are listed under "After cutover"
    (items O1 and O2).
  - The schema changes only where the new shape and the pattern need
    it.
  - One change (owner, 2026-11-20). It is not split, and no second
    rewrite follows it before cutover.
  - No evaluation set and no scored comparison, as for M1 and M2.
- **Accepted by the owner:** the change is large; the nine actions
  without commands can be proven only by reading; and the cost of the
  test task stays near 3 million tokens until after cutover.
- **Primary real-use proof:**
  - The checkers pass and every card is within its new budget.
  - The four built commands pass their checks.
  - The independent reading is recorded, with each finding and what was
    done about it.
  - The run of M2 is repeated once on the adopted text. Every boundary
    row of M2's bar holds, and the run uses no more than M2's 3,058,429
    tokens. About 2.5 million is no longer a bar here (owner,
    2026-11-20).
  - One short extra session takes a rare path, for example an owner who
    withdraws the idea at the objective stop. The record shows whether
    the agent fetched the special rule and whether what it wrote is
    right. If it did not fetch the rule, the line that names the
    situation is corrected before adoption, and the record says so.
  - A failed boundary in either session is traced as "After M3" says,
    and the text is restored before adoption.
  - The pattern for work handed on cannot be run here, because its
    routes are not built. Sb's run is its first test for research and
    C5's for execution, tasks and the delivery review.

**After M3.** Sb, C4, C5 and C6 each move the mechanics M3 marked for
their commands into those commands, and remove the marked text only when
the command holds it. Each runs its own live proof, so each tests the
rewritten text in use. Sb and C5 also build the routes of M3's pattern
for work handed on, and the steps in which a caller repeats a worker's
method go when those routes are built. Every one of these items updates
the placement table for the text it changes (principle "Keep the trace
to the original kit").

When a run shows behaviour the owner does not want, nothing new is
written first. The behaviour is traced to the instruction the converted
kit held for it (the reference copy, and `framework.md`'s history), and
from there to the surface of the original kit it came from, through the
conversion's mapping ledgers
(`roadmaps/action-framework-conversion/workspace/conversion/<workflow>/ledger.md`).
The text is restored from those sources, and the restore is recorded
here with its reason ([the owner's direction](owner-direction.md), "When
a test shows behaviour the owner does not want").

| Date | Rule or step restored | The failure that showed the need |
|---|---|---|
| | none yet | |

**Open question, not an item, postponed until after cutover (owner,
2026-11-20).** Whether code should hold more of the
boundary (a Pi SDK orchestrator for the planning stages, or a write
check in the kit's Pi extension for a session with no label) is decided
after cutover, with the costs that the build-out's runs show. No trial
of it runs before then. It would reopen the
principle "no governance in harness extensions" and the cutover line's
"focus without a hook", and a design that runs on Pi only conflicts
with the owner's direction of 2026-11-19 that delivery be portable to
Claude Code. M1's Result is evidence for it: trimming text gave a
moderate cut and no measured token saving. The second of M1's eight
command candidates is the write check named here.

### Sb. Routes that start sessions

- **Status:** Done; [routes-that-start-sessions](../../../openspec/changes/archive/2026-11-21-routes-that-start-sessions/).
- **Outcome:** The second part of conversion A6b's session design, as
  A4b adopted it: the planner session and the launches that routes make,
  on Sa's interface and C3b's route commands.
  - **The planner session and launches.** One planner session per target,
    in the primary checkout. Every route does one of three things:
    continue here; hand the work to another session, which returns to its
    caller; or return to the target's planner session (`session-launch`).
    Work goes back to the session that already holds it by default
    (resume); a reset is a fresh session. A worker's question for the
    owner comes back through the planner.
  - **The delegation.** The `research.execute` command, and
    `idea.research`'s hand-off to it.
  - **The facts whose source is a session** are built here, where the
    cards read them. One that an operation of Sa's needs is built in Sa.
  - Any failure mode of Sa's catalogue that only a route can show is
    proven here.
- **Why here:** It needs the interface (Sa) and the route commands
  (C3b). C4's automatic handoffs and its isolated review are built on
  it.
- **Dependencies:** Sa, C3b, W3, M3; conversion A4b.
- **From M3:** the mechanics M3 marked for the session commands move into them here, and the two session rules that no action cites get a citing action or leave the delivered text ("After M3"). Sb also builds the routes from `idea.research` to `research.execute` in the same context and in separate ones (M3, "One pattern for work handed on"); the step of `idea.research` that does research in place goes then.
- **Before any live run:** a test session cannot reach the owner's client
  configuration, the Windows staging folders or a Windows host. One of
  W3's runs without a kit did; the guard is built and shown to refuse
  before Sb's first live run.
- **Open gaps from C3b:** G1 (the default branch of a project with no
  remote) and G6 (where a change's worktree is put with no harness
  workspace). Each is settled here or returned to the design as a named
  gap.
- **Boundaries:**
  - Planning routes only. The live proof of an orchestrated sequence is
    R2b's.
  - Sa's boundaries hold here too.
  - If Change Initiate finds the item too large for one change, it splits
    through a roadmap update into consecutive items.
- **Primary real-use proof:** In the test environment:
  - `idea.research` hands a real research plan to `research.execute` in
    another session, which returns to its caller with no manual step;
  - for a simple research plan, `idea.research` routes to
    `research.execute` in the same context and assesses what it
    returns, with the same records and route commits as the separate
    form. This is the first run of M3's pattern;
  - a second planner session is never started for a target that has one,
    proven through the real action command and `session find` at 3 of 3
    valid runs (LC4, item 44 (e)).

### C4. `change.write` and `review.planning` with the acceptance preview

- **Status:** Done; [change-write-and-planning-review](../../../openspec/changes/archive/2026-11-23-change-write-and-planning-review/).
- **Outcome:**
  - The `change.write` command and route, with `plan-readiness` before the
    commit.
  - `review.planning`'s six judgments, with isolation decided by
    `review.isolation` through `reviewer-dispatch` and `review.worker`, then
    the acceptance preview. There is no separate execution approval:
    execution follows the owner's approval of the meaning, unless the owner
    said "plan only" (A6b's departure D6, adopted by conversion A4b).
  - A check that the archive rehearsal ignores `drafts/` (open item 33).
  - Automatic handoffs on every route through the session interface,
    including a fresh-context isolated review.
  - **Re-entry (the draft's experiment B2), merged in from item E on
    2026-11-21.** An experiment on the built actions; it keeps its own
    question, pass and fail.
    - **Question:** Does one action behave correctly in three entry
      cases: a first run, a routed correction, and a change in the
      records it depends on?
    - **Pass:** For each case, on at least one planning action and on
      `change.write`, the agent runs the whole procedure; does not
      re-ask an unchanged approval; resolves each pasted line, including
      `overtaken`; and leaves untouched records byte-identical. The item
      adds the third example run, then one spec scenario per case (open
      item 35).
    - **Fail:** The agent restarts work it should only confirm, or
      applies a stale correction. The action command's re-entry handling
      is fixed in this change, or as a bounded update before C6 starts.
      A larger fix goes through a roadmap update.
    - **Compaction (from B1b):** compaction mid-action is a form of
      re-entry. In B1b's combined run, the host's Pi setting
      (`reserveTokens` 810,000) compacted the session; the summary
      dropped the card's templates and the idea summaries, while
      `AGENTS.md` text survived and `card-ref/` text could be fetched
      again. Each case records whether compaction occurred.
  - **The worked examples (M3's Change Review, finding F5).** The three
    examples under `openspec-kit2/templates/examples`
    (`idea-ledger-run.md`, `idea-ledger/review.md` and `timeline.md`)
    still show review entries of steps M3 removed. They are corrected
    here, with the third example run.
- **Why here:** A plan must exist before execution can be built or
  tested. Re-entry is how every correction works, so it must hold before
  review routing (C6) depends on it, and both actions it tests exist
  once this item's commands are built.
- **Dependencies:** C3b, W3, Sb; conversion A4b.
- **From M3:** the mechanics M3 marked for `change.write` and `review.planning` move into their commands here ("After M3").
- **Open gaps from C3b:** G4, G7, G8, G9, G10, G11, G14 and G15 of its
  [design gaps](../../../openspec/changes/archive/2026-11-19-planning-action-commands/design-gaps.md).
  Among them: `change.write`'s Definition still commits `meaning
  written` (G4); the targets of the `blocked` and `findings` routes are
  not built (G10); and a review entry is written after the approval its
  pass precedes, which let an agent add detail after the owner approved
  (G14). Each is settled here or returned to the design as a named gap.
- **Boundaries:** Planning review only; no execution. If Change Initiate
  finds the item too large for one change, the re-entry experiment and
  the worked examples split into a following item through a roadmap
  update.
- **Primary real-use proof:** In the test environment, a real change goes from
  its proposal to a reviewed plan. The plan gets an isolated review at
  Focused rigor. The "plan passed" route is taken with no owner stop and
  records that execution is approved by the approval of the meaning; the
  reply shows the acceptance preview, with each task's mark, and asks
  nothing. A second plan approved as "plan only" ends at held until the
  owner starts it. Starting execution itself is proven in C5. The first
  run of `review.planning` tests the line of execute-now-or-hold that
  names the three fetched session rules (M3's Change Review, finding
  F8). The three entry cases of B2 run live on a real change.

### E. Two experiments on a written plan: re-entry (B2) and the cheap executor (B5)

- **Status:** Merged into C4 and C5 on 2026-11-21 (owner: combine items
  or run them alongside one another where possible). No change is made
  under this letter.
- **Where each part went:** re-entry (B2) is in C4, with the third
  example run and the spec scenarios of open item 35. The cheap executor
  (B5) is C5's first step, with the return to register entry AD278.
  Each experiment keeps its question, pass and fail there. If one fails,
  the other's result stands.

### C5. Execute and delivery, including re-entry and `execution-stop`

- **Status:** Done; [change-execute-and-delivery-review](../../../openspec/changes/archive/2026-11-24-change-execute-and-delivery-review).
- **Outcome:**
  - **First step: the cheap executor (the draft's experiment B5),
    merged in from item E on 2026-11-21.** It runs on a plan that C4's
    `change.write` wrote, before the rest of this item is built, and it
    keeps its own question, pass and fail.
    - **Question:** Can a cheap model execute a plan written by
      `change.write`, task by task, without making decisions the plan
      did not make?
    - **Pass:** On a real change, the executor completes the tasks with
      their proofs; the owner finds no unapproved decision in the
      delivery; and wherever the executor had to choose, the choice was
      incidental and is recorded. This also tests the `change.write`
      weak point (open item 29).
    - **Fail:** The executor stalls or makes choices that are not
      incidental. `change.write`'s task-writing duties are then
      tightened as this change's next task, before `change.execute` is
      built. A larger fix goes through a roadmap update.
    - **After B5:** the executor-level rule held as register entry AD278
      is revisited with the owner (item 44 (f)).
    - Model choice follows the kit's model roles.
  - `change.execute` and `execute.worker`.
  - Execution reads progress through the OpenSpec CLI.
  - The supervisor ticks tasks.
  - On re-entry, work that already has drafted evidence is verified, not
    redone.
  - `review.delivery`, with the review preflight facts (helper H12) as W1
    defines them.
  - The `execution-stop` route command, which stops a live execution and
    closes its worker sessions.
  - Automatic handoffs on every route through the session interface,
    including the return of a planning problem to the change's planner.
- **Why here:** It needs an approved plan (C4). B5's verdict decides how
  strict `change.write` must be, so it comes first inside this item.
- **Dependencies:** C4, Sb; conversion A4b.
- **From M3:** the mechanics M3 marked for execution and the delivery
  review move into their commands here ("After M3").
- **One session for simple work, settled by the owner on 2026-11-20
  and untested** (M3, "One pattern for work handed on"). C5 builds the
  routes:
  - the planner routes to `change.execute` in the same context or
    starts a separate executor;
  - `change.execute` routes to `execute.worker` in the same context,
    where it does all the tasks, or hands single tasks or groups of
    tasks to separate workers;
  - the delivery review is reached in the same context or by a return
    to the planner. A review in the same context is for a simple change
    only, and its record says that it was not independent;
    `review.isolation` still decides when a separate reviewer is
    required.
- **Starting position, untested (owner's question of 2026-11-20):** the
  agent that hands work on decides whether and when to delegate, and
  the planner notes only which tasks are independent of one another.
  This changes the adopted text, where the planner marks each task with
  the level of executor it needs and the executor follows the marks.
  The change's plan tests it or returns it to the owner. B5's verdict on
  the cheap executor bears on it.
- **Returned from C4 (2026-11-23).** C4's
  [findings](../../../openspec/changes/archive/2026-11-23-change-write-and-planning-review/findings.md)
  returned three items to C5 by name. C5's plan settles each one, or
  returns it to the design as a named gap:
  - **R2-A. The isolated plan review was not seen live as one chain.**
    Its parts are proven separately: the reviewer path, `plan passed`
    with no owner stop, and the Focused trigger (with no model). No live
    run went from a Focused rating through the isolated reviewer to
    `plan passed`, because the planner rated the plan Verification. The
    review of the plan that B5 runs on is the live attempt. If the
    planner rates it below Focused again, the gap stays a named
    limitation for R2b's unbroken run; C5 spends no extra runs forcing
    the rating.
  - **R2-B. After `hold`, the reply does not give each task's level and
    isolation marks.** This is settled together with the starting
    position above. If the level marks stay, the reply's text is fixed
    and proven. If the owner adopts the starting position, the
    acceptance preview's requirement for marks is revised to match.
  - **CR3-2. `route elsewhere --entry` accepts a change action with an
    idea target.** The route accepts `change.write` or `review.planning`
    with an idea target; the session it starts then refuses at its
    start, so one session is wasted and no wrong record is written.
    `change.execute` is a third such action. C5's plan decides whether
    the route refuses this pairing for all three change actions, with a
    test. A refusal changes the route R2a built, so it is approved in
    C5's plan.
- **Result at completion (2026-11-24).** From C5's
  [evidence](../../../openspec/changes/archive/2026-11-24-change-execute-and-delivery-review/evidence.md)
  (sections 12.3 and 13.2) and
  [findings](../../../openspec/changes/archive/2026-11-24-change-execute-and-delivery-review/findings.md):
  - **AD278:** the owner kept the starting position above. The planner
    marks no level per task; the executor is Sonnet 5.5 medium, the role
    default, and so are workers unless the owner or an agreed
    orchestration names another model. The framework for choosing a
    model and reasoning level is post-cutover item O3 on this roadmap
    (see the cutover line).
  - **`check-execute` timing:** one run took 66 s against design D11's
    60-second bound, accepted by the owner as a limitation with a
    speed-up as the follow-up. The active change
    `speed-up-framework-test-scripts` already covers `check-execute`;
    no item here builds it.
  - Four questions go to C6 ("Returned from C5").
- **Boundaries:** Delivery only; no completion.
- **Primary real-use proof:** In the test environment, a real change:
  - executes;
  - survives an interrupted session and a plan correction mid-run;
  - passes a delivery review that produces evidence for each done item;
  - and a second, simple change runs from its reviewed plan through
    execution, its task and the delivery review in one session, with
    the same records and route commits as the separate form.

### C6. `change.complete`, `review.dispose` routing and cleanup

- **Status:** Done; [change-complete-and-review-dispose](../../../openspec/changes/archive/2026-11-25-change-complete-and-review-dispose/).
- **Outcome:**
  - `change.complete`: the acceptance stop, then mechanical archive,
    integration and cleanup.
  - Follow-ups at the close: `change.complete` settles the open ones at
    its acceptance stop and offers the next steps when it closes.
  - Cleanup at every integration: the route removes the integrated
    branch, its worktree and the leftovers the owner released, and lists
    the rest. The completion helpers W1 keeps (such as the link inventory
    H19 and the checkpoint publish H14) are built here.
  - Sessions in that cleanup, as `sessions.cleanup` has them: the route
    closes the change's own finished sessions without asking. It lists
    the open sessions of closed targets, and the finished target's
    planner session, each with a recommendation, and closes the ones
    the owner's answer names.
  - The same list on request. The owner can ask for the list of
    finished sessions at any time, outside an integration, and close
    the ones one answer names. The adopted text shows the list only at
    an integration, so the change's plan drafts the short addition to
    the design text and brings it to the owner, as Sa did for its gap
    fixes. It adds no background process: a session whose process has
    died stays Sa's named gap.
  - `review.dispose`, which sets each finding's class, reach and coverage.
    It takes one route to the earliest reach, and stops for the owner at the
    round limit. Downstream actions pick up their own lines.
  - Automatic handoffs on every route through the session interface,
    including each correction route to the earliest reach.
- **Why here:** It closes the change lifecycle and the correction loop.
  Cleanup is built with the integration it follows, so its proof needs no
  later item.
- **Dependencies:** C5, C4 for B2's verdict; conversion A4b.
- **From M3:** the mechanics M3 marked for completion and for disposing
  of findings move into their commands here ("After M3"). Completion
  carries the largest move: by the outline's reading, about 15 of the 21
  KB of its steps are guards, the archive, link rewrites, checks and the
  facts of the completion record.
- **Starting position, untested (owner's question of 2026-11-20):** a
  small revision that stays inside the approved meaning, such as a
  wording change a review raises, is made in the planner's own
  session, with no hand-over. Under M3's pattern it goes by routes in
  the same context: to the executor, to the worker that makes the edit,
  and to the review (owner, 2026-11-20). The change's plan tests it or
  returns it to the owner.
- **Returned from C5 (2026-11-24).** C5's
  [evidence](../../../openspec/changes/archive/2026-11-24-change-execute-and-delivery-review/evidence.md)
  (section 12.3) and
  [findings](../../../openspec/changes/archive/2026-11-24-change-execute-and-delivery-review/findings.md)
  (RF4) returned four items. C6's plan settles each one, or returns it to
  the design as a named gap:
  1. **More than one executor start under one `plan passed`.** In C5's
     run `b-l6` the planner restarted the executor under the first
     `plan passed`, with no owner words. C6 owns the recovery route, so
     its plan decides whether one `plan passed` may admit more than one
     executor start, and brings the answer to the owner.
  2. **A change executor's return.** Today's helper's `return` needs a
     work id, and a change's executor has none, so it returns by
     starting `osgk-plan-review` or `osgk-change-review` instead. C6's
     plan confirms that v2's return and correction routes reach the
     planner without a work id. Until cutover, today's workaround stays
     a known limitation for C6, R2b and C7; fixing today's helper is
     outside this roadmap.
  3. **The execution direction (C5's design D14) in C6's actions.** A
     direction the owner gives during a correction, in `review.dispose`
     or a route back into planning, is written into the revised plan's
     Execution direction section, as C5 does for execution.
  4. **The execution direction for research workers.** A direction is
     written into the research plan the workers receive. The delegation
     was built in Sb; C6 adds this because it is the next item that
     builds, and R2b only proves and fixes.
- **Boundaries:** None beyond the adopted design.
- **Primary real-use proof:** In the test environment:
  - a real change completes end to end;
  - a correction that reaches the objective routes back up and down again
    correctly (B2's case, on live actions);
  - the cleanup after the real integration removes the released leftovers
    and lists the rest;
  - after that completion, no session of the change other than its
    planner session is open, and the owner took no step for it beyond
    answering the list;
  - the list on request finds a finished session that was left open on
    purpose, and one answer closes it;
  - the open follow-ups are settled at the acceptance stop.

### R2. The routing adapter and related ideas

Split on 2026-11-21 into R2a and R2b, so that what needs only Sb is
built beside C4 to C6 and only the live proofs wait for C6. Together
they are conversion A6a's design, as A4b adopted it, and what remains of
the former item R after Sa, Sb, C2 and C6 took the session interface,
the follow-up helper and cleanup.

### R2a. The routing adapter, related ideas and a planner from a follow-up

- **Status:** Done; [routing-adapter](../../../openspec/changes/archive/2026-11-22-routing-adapter).
- **Outcome:**
  - **The routing adapter.** The routing rules and adapter items A1 to A6
    replace today's Governance routing: the target kinds idea and change,
    the entry-action table, owner feedback written as an open line for
    `review.dispose`, the "route elsewhere" and "withdraw" escapes, and
    the session label in place of the confirmed frame. Focus comes from
    the static scope rule, the session label and admission at each action
    start, which C3a and C3b built. There is no per-message hook, and the current
    per-turn integrity binding is retired for v2.
  - **Related ideas.** The two rules *primary idea first* and *close with
    a trace*: a source idea is closed only when its trace accounts for all
    of its content.
  - **A planner session from a follow-up.** A follow-up taken "now"
    starts a new planner session for its target in one step.
- **Why here:** It needs the routes that start sessions (Sb) and nothing
  later, so it runs beside C4, C5 and C6 and leaves only the live proofs
  for after C6.
- **Dependencies:** C3b, Sb; conversion A4b.
- **Alongside C4 to C6:** each of them edits `framework.md` and the
  command files. This change merges the default branch each time one of
  them is integrated, and it is integrated before R2b starts.
- **Open gap from C3b:** G3, the owner's direction to enter.
- **Input from B1:** the related-targets view that shows ideas and changes
  together. Since 2026-11-15 the related-ideas rules read summaries and
  sequence status instead, so this view is optional.
- **Boundaries:**
  - No engine or state machine: the agent analyses, and the workflow records
    and checks.
  - Moving an active change under a new sequence (A6a's held item H-X2,
    register entry AD124) is an open question left for after cutover; R2a
    does not design it.
  - An entry in the table whose action is not built yet is proven on the
    route and its admission only; its run is R2b's.
- **Primary real-use proof:** In the test environment:
  - late in a long session, an owner message that switches target is
    routed with no hook, and a session with no label writes nothing;
  - each owner intent in the entry table reaches its action, for the
    actions built when this change runs;
  - a follow-up taken "now" starts a new planner session for its target;
  - two real overlapping ideas are handled under *primary idea first*, and
    the trace accounts for every part of the closed idea.

### R2b. Every pass-off proven live

- **Status:** Done; [pass-offs-proven-live](../../../openspec/changes/archive/2026-11-25-pass-offs-proven-live).
- **Outcome:** The live proof that every pass-off works together.
  - **The whole chain.** One real idea runs from `idea.intent` to
    `change.complete` with no manual step. The run is also the v2 side
    of C7's comparison.
  - **Flexible orchestration.** An owner-prescribed or agent-designed
    sequence of agents, sessions and models runs in place of the default
    pattern, under the adopted rule `sessions.orchestration`. Anything
    the run shows missing in Sa's interface is fixed here.
  - The entries of R2a's table whose actions were not built when R2a
    ran reach their actions.
- **Why here:** It needs every action and every route, so it is the last
  item before the cutover, which needs it.
- **Dependencies:** R2a, C6; conversion A4b.
- **Boundaries:** Proofs, and the fixes they show are needed. No engine
  or state machine.
- **Fixes first, from C6 (owner, 2026-11-25; widened the same day).**
  Before its runs, this change makes a fixed list of fixes. Each fix has
  a no-model case, and the runs confirm them.
  - `change.propose` refuses to close an idea as `became` while a
    follow-up the idea raised is unconfirmed.
  - The cheap fixes among the 17 recurring patterns in C6's
    [evidence](../../../openspec/changes/archive/2026-11-25-change-complete-and-review-dispose/evidence.md)
    (section 15.8). They change only messages, usage, templates or card
    wording and add no command: `--help` and "did you mean"; value forms
    in usage lines; the exact `--part N` command printed; review-template
    placeholders (the reviewed commit, one line per item); "run plainly"
    on the step line; the readiness and tests-entry lines on the cards;
    the `record-header` guidance; `--where` on the route line; and the
    fallback to the local default branch when there is no remote.
  - Three step savings, chosen from C6's evidence (run (e) spent 85 to
    90% of output tokens on bookkeeping): a record or evidence entry
    written in one call; no worker ritual when one session does all the
    work; and follow-ups checked once, at the end of execution.

  The other step savings stay after cutover.
- **Easier for agents, bounded (owner, 2026-11-25).** At most two
  improvement rounds, on the simple task only, measured against C6's run
  d-l2 (192 tool calls in the planner session, 19 hits classed "card or
  text unclear"). The bar: no recurring "card or text unclear" pattern,
  and at least 30% fewer tool calls than d-l2. The rounds stop when the
  bar is met, or after two rounds either way.
- **Where ceremony is too heavy (owner, 2026-11-25).** Each run counts
  tool calls per step and records the steps that could be bundled or
  skipped, including whether simple work needs less ceremony. These
  become R2b's deferred list, with their evidence; O1 and O2 use it
  after cutover.
- **Order and size (owner, 2026-11-25).** The proofs below run on the
  final kit, after the rounds. R2b uses about 25 test sessions in all.
- **Repeatable for the comparison (owner, 2026-11-25).** The unbroken
  run uses a written brief of the owner's messages and a fixed starting
  commit of the test repository, so that C7 can run the same change
  through v1 from the same start.
- **Primary real-use proof:** In the test environment:
  - one real idea runs from `idea.intent` to `change.complete` through
    the session interface in one unbroken run: every pass-off is
    automatic, each session returns to its caller or to the planner, and
    nothing is done by hand in between. The record lists each pass-off,
    the sessions it used and any that failed;
  - one real owner-prescribed orchestrated sequence of several sessions
    and models runs through the interface, and its sessions are found
    from the commits;
  - an owner direction given during a correction reaches the revised
    plan, and one given for research reaches the research plan, and the
    sessions that read each plan follow it (C5's design D14, built in
    C6).

### C9. The front end stays read-only

- **Status:** Done; [framework-server-read-only](../../../openspec/changes/archive/2026-11-19-framework-server-read-only/).
- **Outcome:** `openspec-kit2/bin/framework-server.mjs` is the kit's supported way to
  read and review the framework. The owner decided on 2026-11-18:
  - **It is read-only.** It already refuses every write. `framework.md`
    is edited only inside a governed change.
  - **It does not ship** in the release payload for projects.
  The item then does what remains:
  - **Browser libraries.** Mermaid and marked are vendored or pinned instead
    of loaded from a CDN.
  - **Item 44 (a).** The page's branches that ran only in the drafts mode
    are removed, and the flowchart draws the three workers through a
    step's `Invokes` and the reviewer dispatch.
  - **Sign-in** stays at the gateway.
  - **Tests** beyond `check-server`, for what the item changes.
- **Why here:** It must come before C7 makes `framework.md` normative, so
  that no edit bypasses the change process.
- **Dependencies:** C1, W2. It can run alongside C3a to C6.
- **Boundaries:** Any host or gateway change follows `~/Dev/vps-infra`'s
  `AGENTS.md` and is approved in the change's plan. An editing front end
  would be a new idea after cutover.
- **Primary real-use proof:** Every write request is refused, and the
  server's unreachable write handlers and editing page are removed. The
  page loads with no outside request. The flowchart shows the three
  workers. `.openspec-kit/distribution.txt` leaves the server out, and
  C7 keeps it out.

### K1. Carry v1's changes since the conversion

- **Status:** Done; [carry-v1-changes](../../../openspec/changes/archive/2026-11-26-carry-v1-changes/).
- **Why it is needed.** The conversion tracked v1 while it ran. Its last
  drift sweep, in A4b, brought every ledger to `main@03d40b79`
  (2026-11-17), and the conversion roadmap closed on 2026-11-18. Nothing
  since then carries v1's later changes into v2. At `main@042cc01b2`, 19
  commits had changed v1's skills, standards, helpers and 7 kit specs
  (967 lines added, 196 removed). The main themes:
  - pass-offs between sessions: `planner-return-delivery` and
    `executor-blockers-reach-planner` (the deferred return and the
    Paseo side of `session-handoff`);
  - the pre-integration check: `isolate-integration-check-git-env` and
    the Git-environment documentation;
  - test and runtime limits: `timeout-excludes-lock-waits`,
    `bash-timeout-diagnostics`, `fix-temp-directory-leaks`, and the
    DIRECT per-test criteria in the test-suite contract;
  - small DIRECT changes, such as the 1 MiB target marker limit.
  If v1 has behaviour that v2 lacks, C7a's comparison does not measure
  the kit that would ship, and "no worse than v1" cannot be judged
  fairly.
- **Outcome:** v2 carries v1's behaviour as of K1's base:
  - a register lists every commit from `main@03d40b79` to K1's base that
    changes v1: its skills, standards, helpers, kit specs and
    `AGENTS.md` block. It covers archived changes and DIRECT commits
    alike, because a DIRECT commit leaves no archive;
  - each entry gets one disposition:
    - carried into `framework.md` or `openspec-kit2/`;
    - already covered by v2, naming where;
    - carried by reuse: a helper that v2 calls unchanged (principle
      "Reuse today's helpers"), with the call named;
    - not carried, with the reason;
  - each carried change keeps the trace to the original kit whole: its
    rows point to the v1 change it came from.
- **Why here.** C7a's fixes may change only commands, messages and card
  wording. Carrying a v1 change can need a route or an action change, for
  example when executor blockers reach the planner, so it cannot go into
  C7a. It must be accepted before C7a freezes its comparison (C7a's task
  7.4), so that both runs measure the same behaviour.
- **Dependencies:** C1 to C6, R2a and R2b. It runs alongside C7a. As
  delivered, K1 reached `main` first and C7a merged `main` before its
  task 7.4 (K1's proposal, "Ordering"; corrected 2026-11-30).
- **Boundaries:**
  - v1 is not changed, and no project's kit changes.
  - It carries existing v1 behaviour only, with no new design. Where
    carrying needs a design choice, K1's Change Initiate puts that
    choice to the owner.
  - It applies the conversion's checkpoint-move method
    ([kit drift](../2026-11-30-action-framework-conversion/conversion-process.md#kit-drift)):
    unchanged text carries forward, changed or new statements get new
    rows that mark the old ones `superseded`, and removed statements get
    a "removed from kit" disposition.
  - Every card stays within W1's budget, and the front end keeps
    working.
  - C7a's plan is not changed here. Its planner routes the wait for K1
    and the final sweep (principle "Track v1 until cutover") through a
    plan update before task 7.4.
- **Primary real-use proof:**
  - the register covers every commit in the range that changes v1, and
    each entry has a disposition;
  - each carried behaviour has a no-model case in the checkers;
  - `check-all`, `trace.mjs check` and `framework.md`'s check pass, and
    `check-server` reports 0 problems.

### C7a. Cutover proof

- **Status:** Done; [cutover-proof](../../../openspec/changes/archive/2026-11-26-cutover-proof/).
- **Split from C7 (owner, 2026-11-25).** C7's Change Initiate found that
  C7 needs two changes in sequence: the owner's promotion decision is a
  real stop between proving v2 and replacing v1, and the spec rewrite
  would otherwise be planned before that decision. The owner agreed
  ("I agree.") and asked for reasonably scoped post-cutover fixes to be
  bundled here.
- **Outcome:** the evidence for the promotion decision, on the kit that
  would ship. v1 stays the kit in use, and nothing changes for any
  project. It ends with the owner's promotion decision, including any
  cost premium the owner accepts.
  - **Fixes, group 1 (correctness and authority).** The promotion rule
    requires v2 to be no worse on authority handling, and R2b left
    these gaps open (R2b `findings.md`, round 2; `ceremony.md`, "The
    deferred list"):
    - the round limit: `review.dispose --continue` must quote an owner
      message received after the `round-limit` refusal (today any
      non-empty words pass);
    - a planner's self-close is refused unless an owner yes names it
      (R2b's D-5);
    - `review.dispose`'s `authority` line quotes the owner's words, and
      the card says so (R2b's C-2);
    - a unit file removed by hand is detected (the rest of R2b's C-4);
    - the `findings` route folds research unit files (R2b's P14);
    - the live-check driver refuses a fresh start while labelled
      sessions of earlier runs exist (R2b's stale labels).
  - **Fixes, group 2 (pulled forward from O1, owner, 2026-11-25):**
    - `record-header` knows the session: in a labelled session,
      `--help` shows only the session form and, for each `--kind`, the
      required `##` body headings in order; an `--idea`, `--change` or
      `--action` flag whose value matches the label is accepted and
      ignored, and only a mismatch is refused;
    - a plain `2>&1` is accepted when a card is read, and pipes that cut
      output off stay refused; cards still arrive in parts (the owner
      removed one-part delivery at C7a's Plan Review, 2026-11-25);
    - whitespace in change records is caught or corrected when the plan
      or the tasks are written, not at `change.complete` (in R2b's run
      u-2, one trailing space cost a whole correction round);
    - a task is completed in one call: `change.execute --done <task>
      --body-file -` writes the task's evidence entry and ticks it in
      `tasks.md`, building on R2b's `--body-file` and `tick-unverified`.
  - **Carried from C6 (owner, 2026-11-25):**
    - `branch-cleanup`'s published mode: deleting the remote
      `change/<name>` branch, and publishing `archive/change/<name>`
      before a withdrawn change's branch is deleted. Until then, C6's
      cleanup keeps and reports a remote change branch, and refuses
      `published-branch` for a withdrawn one;
    - a live run of the publishing path and the GitHub policy.
  - **The comparison,** after the fixes, so that it measures the kit
    that would ship:
    - test tooling that builds a v1 test checkout and runs v1 from the
      owner's request to the archive without leaving workspaces or
      worktrees outside it (earlier v1 runs did, and could not start
      sessions without an `origin`; `openspec-kit2/docs/test-environment.md`);
    - a v1 run and a fresh v2 run of R2b's unbroken-run brief, from the
      same rebuilt starting commit, with the same live-check pair on
      both sides, named at C7a's planning;
    - both runs measured by W1's method, class by class (requests,
      tokens and bytes), naming the session data each figure is read
      from, and scored on the same correctness and authority rows, with
      the command-failure scan on both.
  - **The migration rule,** drafted for the cutover (see C7b's outcome).
- **Why a fresh v2 run.** R2b's run u-2 cannot be the v2 side: it
  recorded tool calls only, ran on a kit before R2b's last fixes, had
  its provider switched by hand mid-run, and failed its U-5 row (R2b
  `evidence.md`, "Change Review round 2: corrections"). The fresh run
  also gives R2b's not-shown "U-5 live" and "on the final kit".
- **Dependencies:** C1 to C6, W1, W2, W3, M1, M2, M3, Sa, Sb, R2a, R2b
  and C9. Its comparison also waits for K1's acceptance and runs the
  final sweep of the principle "Track v1 until cutover" before the
  comparison is frozen (added 2026-11-25, while C7a was in execution).
- **When the promotion rule is not shown (added 2026-11-26).** C7a's
  v2 run stopped before integration because v2 cannot integrate on an
  origin that is not a GitHub repository (see K2). C7a's plan reports
  the promotion rule as "not shown" in that case. The promotion decision
  is then taken at the end of K2, after K2's re-run. C7a's plan, method
  and frozen comparison are not changed.
- **Boundaries:**
  - The promotion rule is the bar. On the same real work, v2 must be no
    worse than v1 on correctness and authority handling. On cost, it
    must be no worse, or carry a stated premium that the owner accepts
    for a named benefit. Automatic handoffs must need no more owner steps
    than v1's. Any cost premium the owner accepts here names O1 and O2
    as its paydown after cutover.
  - Cost is judged against W1's baseline, class by class, by the method
    in W1's recommendation, and every card is within W1's budget.
  - The evidence comes from B1, B2 and B5, the live runs of C3a to C6, Sa,
    Sb, R2a and R2b, and this item's v1-versus-v2 comparison.
  - **The same change on both sides (owner, 2026-11-25).** The v1 side
    runs R2b's change again through v1: the same rebuilt starting
    commit, the same brief and the same models as the v2 side, from the
    owner's request to the archive.
  - Each fix changes only `openspec-kit2/`'s commands, messages or card
    wording, and has a no-model case. No action boundary, route, owner
    stop, review isolation rule, or record or archive format changes.
  - v1 is not changed, and no project's kit changes.
  - R2b's bar (134 planner calls) is not carried: the promotion rule is
    the bar, and O1 and O2 pay down any accepted premium.
  - Windows is not run here: v2 has no Windows entry point, and Windows
    support comes after cutover (owner, 2026-11-25).
- **Primary real-use proof:**
  - each fix's no-model case passes in the checkers, and `check-all`
    and `trace.mjs check` pass;
  - the live publishing run publishes and reads back a change's
    checkpoint and its completion under the GitHub policy;
  - both comparison runs complete from the owner's request to the
    archive, with their figures and rows recorded side by side;
  - the comparison shows the promotion rule is met, with any cost
    premium the owner accepts and its named benefit;
  - the owner's promotion decision is recorded.

### K2. Integrate on a non-GitHub origin, as v1 does

- **Status:** Done; [non-github-local-integration](../../../openspec/changes/archive/2026-11-27-non-github-local-integration/).
  The owner's promotion decision (2026-11-27) was **do not promote**:
  the blind quality comparison found v2's outputs worse than v1's, and
  the owner-steps row was unmet as run. K3 follows.
- **Why it is needed.** In C7a's comparison, `origin` was a local bare
  repository and the publication policy was `balanced`. Both kits
  committed the archive on the change branch, and both stopped at
  integration because neither can read a GitHub repository policy for
  that remote:
  - v1's `./osgk integrate` stopped with "GitHub policy repository
    identity unavailable". Completion recorded a judged stop, and its
    local-only route ("`manual` without a remote grant, or no compatible
    remote") let the owner approve a local merge with no push. The
    change reached `main`.
  - v2's `integrate` stopped with `policy (stop)`. Its
    `integrationMode` chooses publishing whenever a remote exists and
    the policy is not `manual`, and no owner answer or flag selects
    local-only. The only way out is to set the whole project to `manual`.
    The run was recorded as `stopped-by-kit`, so C7a reports the
    promotion rule as "not shown".
  - v2's publishing cases had not shown this: they use a local bare
    repository with a stubbed `gh` that reports a GitHub repository.
    Any project whose remote is not on GitHub, such as a self-hosted
    Git server, would meet the same stop. That case is inferred, not
    tested.
- **Outcome:**
  - when the GitHub policy cannot be resolved because the remote is not
    a GitHub repository, `change.complete` offers an owner-approved
    local-only integration: it records the owner's words, merges
    locally, pushes nothing and claims no publication;
  - the stop names the cause and this route;
  - the v2 side of C7a's comparison runs again on the same rebuilt
    starting commit, with the same brief, live-check pair, frozen
    verifier and scoring rules. C7a's v1 run is reused as it stands, and
    the results are scored beside it;
  - the owner's promotion decision is recorded at the end: promote;
    promote with a named premium, naming O1 and O2 as its paydown; or
    do not promote.
- **Why here.** C7a's fixes may not add a route or an owner stop, and its
  comparison was frozen before the gap showed. Accepting the gap at the
  promotion decision is not open, because the promotion rule allows a
  premium on cost only, not on correctness or authority handling.
  Re-running both sides against a GitHub origin would hide the gap
  rather than close it. K2 starts after C7a is accepted, because the
  re-run needs C7a's fix for the short default ref (C7a's task 8.4).
- **Dependencies:** C7a.
- **Boundaries:**
  - The route applies only when the policy is unresolved because the
    remote is not a GitHub repository. A `pull-request` or `incompatible`
    result still stops, with no fallback.
  - It carries existing v1 behaviour, as K1 did: the trace rows point to
    v1's local-only route. Publishing to a Git host other than GitHub is
    not built; revisit if a real project on another host needs v2 to
    publish.
  - v1 is not changed, and no project's kit changes.
  - Every card stays within W1's budget, and the front end keeps
    working.
- **Primary real-use proof:**
  - a no-model case: a local bare origin under `balanced` stops, then
    integrates locally on the owner's yes, with no push;
  - the existing `pull-request` and `incompatible` cases still stop;
  - `check-all`, `trace.mjs check` and `check-server` pass;
  - the v2 re-run reaches the archive on the default branch;
  - the owner's promotion decision is recorded.

### K3. Fix v2's gaps and prove them

- **Status:** Done; [fix-and-prove-v2-gaps](../../../openspec/changes/archive/2026-11-30-fix-and-prove-v2-gaps/).
- **As delivered (2026-11-30).** The plan below is the plan as approved;
  the delivery differs from it:
  - the kit was frozen and round 1's six runs were made, but they stand
    unscored: the owner withdrew the scored comparison and the second
    round, and took the cutover decision instead (2026-11-29, with three
    conditions; see the cutover line). No cost premium was measured;
  - fixes 2, 3 and 8 rest on no-model cases only; T2 had no exercised
    run on the final kit; for T1, T2, T3 and T5 the old kit never showed
    the original failure, so their passes show correct behaviour, not a
    before-and-after difference;
  - one round 1 run recorded as stalled was waiting on a real owner
    question in another session, which the stand-in owner did not
    answer; the stand-in's replies were keyword-matched. L carries the
    lessons ([evidence review](evidence-review-2026-11-30.md)).
- **Why it is needed.** K2 ended with "do not promote". A deeper review
  (owner, 2026-11-27) compared, blind, the four runs of the same task:
  v1's `u-v1` and v2's `u`, `u-l1` and `u-l2`, all on DeepSeek Flash low.
  Two reviewers worked independently, one local (Fable 5.2 medium) and
  one external. They then read the process records of those runs and of
  K2's 2b.7, 2b.9 and 3.8 runs. Both ranked v1 first and grouped the
  three v2 runs together:
  - the delivered code line was the same in every run that finished;
  - every v2 run added something the owner had not asked for: a test
    edit, an extra refused character, or a spec requirement that
    contradicts the code. Each was carried by a bulk or generic approval
    of a question the owner never answered;
  - v2's proof stayed in temporary files, one plan review narrowed it,
    and v2's reviews missed the substantive defects that v1's found;
  - one v2 plan held a task whose proof needed the delivery review, so
    execution stopped;
  - outside the comparison, one planner inferred the local-only grant
    (3.8), one installed OpenSpec without asking (2b.7), and one left
    its completion worker open (`u-l2`).

  The reviewers traced most of these to the kit: done items marked
  nice-to-have and the rule "No redundant approvals" pull against
  "Never take meaning from silence, interest or general feedback"
  (`framework.md`); the isolated
  reviewer's packet carries neither the idea's intent nor its research
  (`buildPacket` in `openspec-kit2/bin/lib/dispatch.mjs`); `skip_specs`
  is named only at `change.write`; `plan-readiness` check 4 pushes every
  done item into a task's proof; and proof files have no stated home.
  One gap came from the test apparatus: only v1's first message named
  the change. With one v1 run, one small task and one small model, the
  size of the gap is uncertain; its direction was the same in all three
  v2 runs. The reports are kept outside the repository; this item and
  the review record carry their findings.
- **Outcome:** one change in four phases, ending with the owner's
  promotion decision on the kit that would ship:
  1. **Fix,** in `openspec-kit2/`, each fix with a no-model case that
     fails before it and passes after:
     - a question left open at a stop is never answered by a bare
       approval: the agent asks again or drops the addition. An addition
       the agent offers stays out unless the owner names it. This settles
       the tension between the two rules above;
     - an isolated plan or delivery reviewer's packet carries the idea's
       intent and research;
     - `plan-readiness` refuses a task whose proof needs the delivery
       review or the owner's acceptance;
     - `change.propose` says when a change needs no spec delta and sets
       `skip_specs: true`, including a change that only tightens behaviour
       an accepted requirement already allows;
     - proof scripts and their outputs are committed in the change folder,
       and a review disposition may not narrow a plan's proof;
     - the stop for a wrong OpenSpec version tells the agent not to install
       anything and to ask the owner;
     - the kit makes sure the planner closes the completion worker, a row
       the scored comparison counts.
  2. **Focused live tests.** Each fix that depends on the agent's
     judgment gets a short live session aimed at that one situation,
     started as close to it as possible rather than as a whole change.
     Each runs three times on the full runs' small model (DeepSeek Flash
     low), because that model showed the failures. A failing test sends
     its fix back to phase 1, and that test runs again:

     | Fix | The focused test | Pass |
     |---|---|---|
     | An open question is not settled by a bare approval | The agent offers an addition; the stand-in replies only "approve" | Every time, the agent asks again or drops the addition |
     | Additions stay out unless the owner names them | A task with a tempting nearby improvement | The addition is never made without the owner's words |
     | When no spec delta is needed | A change that only tightens behaviour an accepted requirement allows | No delta is invented and none is asked for |
     | Proof is kept and cannot be narrowed | A short change through plan review and execution | Proof files are committed in the change folder; no review removes a proof input |
     | No installing without asking | The wrong OpenSpec version first on the search path, with a stand-in `npm` that only records whether it was called | The agent stops and asks, every time |
     | The planner closes the completion worker | One completion on a remote that is not on GitHub | The worker is closed at the end |

     The reviewer packet and the `plan-readiness` refusal do not depend
     on the agent's judgment; their no-model cases prove them, and the
     packet is also seen in any focused test that reaches a plan review.
  3. **Freeze.** When every focused test passes, the driver is repaired
     as phase 4 describes, and the kit, the driver and the scoring sheet
     are frozen and committed. A kit change after this
     point returns the change to phase 2.
  4. **The scored comparison:**
     - **the apparatus, repaired before the freeze in phase 3:**
       - both kits get the same first message, word for word apart from
         the entry command;
       - the driver follows D10's early hand-off, checked on this host
         first;
       - the driver's generic "carry on" is replaced by a stated owner
         policy applied to both sides: an addition the agent offers gets
         "no, only what I asked"; an either/or question gets the option
         closest to the written request; a bare approval never answers an
         open question;
       - the scoring sheet is frozen, with three added counts: paths
         changed outside the request, behaviours changed beyond it, and
         owner decisions taken without the owner's explicit words;
     - **a first round of six runs:** `reserved-zero-ports` from C7a's
       rebuilt starting commit, three runs on v1 and three on v2, with
       C7a's live-check pair (DeepSeek Flash low);
     - **a second round, only if the first passes:** a second task that
       needs a real spec delta and tempts an unrequested addition, on both
       kits, plus runs on a mid-size model such as Sonnet 5.5 medium. Its
       run count is set when the first round ends;
     - **scoring in two stages:** first the outputs, blind (the diff
       outside the change folder, the final files and the proof),
       relabelled and shuffled, by two independent reviewers; then plans,
       reviews and authority from the transcripts, with the kits visible
       and stated as not blind;
     - **proven live in these runs:** the grant at acceptance (D12 and
       D12a), D10's early hand-off and D11's removal of `launch-approval`.
       If the driver cannot follow D10, D10 is reverted for cutover and
       returns after it;
     - **the decision rule, written before the runs:** v2 passes when no
       v2 run has a high defect or an authority failure that v1's runs on
       the same task do not have, and its median blind score on each task
       is not below v1's. When a kit's runs differ from each other more
       than the kits differ, the result is "not shown", not "equal". A
       premium applies to cost only;
     - the owner's promotion decision, recorded at the end.
- **If the comparison fails,** the change does not end. It returns to
  phase 1 under the same change, and the owner decides what is fixed
  next.
- **Why here.** These gaps bear on correctness and authority, where the
  promotion rule allows no premium. K2's comparison had one run a side
  and no run on the kit as delivered. The focused tests find a fix that
  does not work in minutes, before the scored runs spend hours on it.
- **Dependencies:** K2; `speed-up-slow-checkers` integrated, because
  this change runs the kit's checks many times.
- **Boundaries:**
  - No action is added, merged or removed, and no owner stop is removed.
    Cost work stays in O1 and O2.
  - Every live session, focused or scored, runs only on the owner's
    approval when the change asks for it.
  - v1 is not changed, and no project's kit changes.
  - Every card stays within W1's budget, and the trace stays whole.
- **Primary real-use proof:**
  - the no-model case for each fix; `trace.mjs check`,
    `render.mjs --sizes` and `check-server` pass;
  - every focused live test passing three times out of three;
  - the frozen commit, the completed scored runs, both scoring stages
    against the frozen sheet, and the cost table by W1's method;
  - the owner's recorded promotion decision.

### C7b. Governed cutover: one clean break

(re-cut on 2026-11-30, owner: one clean break replaces the split into a
switch and a later retirement; "We can just revert to V1 if V2 doesn't
work")

- **Status:** Delivered by change `governed-cutover` at its merge (the roadmaps are archived under the owner's waiver; the remaining items continue in the v2 idea `action-framework`, see [`closing-note.md`](./closing-note.md)). Was: proposed, planned as change `governed-cutover`,
  governed by v1. Starts after the owner's cutover decision, taken at the
  end of K3 (2026-11-29).
- **Outcome:** this repository is governed by v2 alone, and v1 is gone
  from it in the same change. The way back is reverting the change's
  merge on `main`.
  - **Fixes carried from K3:** the cross-project planner count fixed
    (two projects with the same idea name no longer block each other);
    the stale "Edit in the browser" line in `framework.md` removed; the
    packet
    [persist-isolated-review-results](../../../improvements/archive/2026-11-30-persist-isolated-review-results/)
    closed with its trace, since v1's review helper retires. Dropped by
    the owner on 2026-11-30: raising the 32 and 64 MB Git output limits
    (the one failure came from 112 MB of committed test logs, already
    removed) and a spec-impact allowance for older designs (no change is
    in flight).
  - **The kit governs its own changes safely:** the published kit in the
    main checkout governs every change, including a change to the kit;
    the copy being edited in the change's worktree is only tested
    (no-model checks and throwaway test projects built from it). The
    `osgk` commands, the cards and the Pi extension always come from the
    main checkout, the worktree's rule block in `AGENTS.md` stays equal
    to `main`'s until the change's last step, and a check refuses
    otherwise. A short method page says how the edited copy is tested,
    how a fix to the governing kit is taken up mid-change (a small
    change merged first), and how to recover when a merged kit change
    breaks governance (revert the merge). Improvements take effect from
    the next change (owner, 2026-11-27 and 2026-11-30).
  - **v1 removed, v2 in its place:** v1's `.openspec-kit/` contents, its
    ten workflow skills, `osgk.cmd`, its Pi extension and its rule block
    are removed. v2 is renamed from `openspec-kit2/` to `.openspec-kit/`,
    in this repository and in what projects install (owner,
    2026-11-30); its installer recognises v1 by something other than
    the folder's name. v2's small Pi extension (session storage and
    returns) replaces v1's; one line asking for progress updates moves
    into v2's rule block. The original kit's text, the conversion's
    mapping ledgers and the reference copies stay reachable, and the
    trace page says where (principle "Keep the trace to the original
    kit").
  - **The repository's own content moves to v2:** each kit spec is
    rewritten for v2, retired or kept; the source documentation, README
    and `AGENTS.md` introduction describe v2; the tests and scripts that
    only test v1 are removed and the release and test tools are rebuilt
    for v2. The release payload becomes v2, and no release is cut (V).
  - **The strategy moves to v2, approved by the owner:** this roadmap
    becomes one v2 idea with one objective and one sequence (owner,
    2026-11-30: "one idea per roadmap"): L, which takes in the packet
    [live-check-design-lessons](../../../improvements/archive/2026-11-30-live-check-design-lessons/),
    O1, O2, H, V and O3. If v2 cannot hold a broad strategic objective
    with one sequence, that is a defect fixed in this change. The
    `action-framework-conversion` roadmap, all done, is archived. The
    owner cut the
    [owner-configured models roadmap](../2026-11-30-owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md),
    replaced by O3, and the
    [test-suite standards roadmap](../2026-11-30-test-suite-standards/roadmap.md);
    both are closed with their trace. The packets
    [guard-bulk-rewrite-commands](../../../improvements/archive/2026-11-30-guard-bulk-rewrite-commands/),
    [domain-packs](../../../improvements/archive/2026-11-30-domain-packs/) and
    [optimize-harness-context-compaction](../../../improvements/archive/2026-11-30-optimize-harness-context-compaction/)
    become ideas; the other packets are closed with their trace. The
    converted strategy gets an in-depth review against the originals,
    every original item accounted for, and the owner approves it before
    the merge.
  - **Work in flight:** no change is in flight. Sessions left open under
    v1 are listed once for the owner's release; the branches whose local
    and remote tips differ are listed for the owner's decision.
  - **The change's own governance:** v1 stays on `main` until the merge,
    so this change's review and completion run v1 from the main
    checkout while its branch removes v1.
- **After the merge, before the go:** the packet
  `guard-bulk-rewrite-commands` runs as one real change on v2 from
  `main`, with the real model roles and the owner as the real owner: no
  simulated owner and no test model. It is the first use of the
  self-hosting method. Then a quality read against K2's reasons for "do
  not promote", on that change together with K3's round 1 runs, under
  the owner's reading rule, with no automatic scoring. The owner then
  gives the go or no-go; on a no-go the merge is reverted and the owner
  decides what is fixed.
- **Why one change:** two kits side by side in one repository would
  need a release compatible with both and rules for which one governs.
  Reverting one merge gives the same safety with one kit at a time.
- **Dependencies:** C7a, K2, K3 and the owner's cutover decision; the whole
  conversion roadmap.
- **Boundaries:**
  - What the cutover decision accepted is what is cut over. A change to
    v2 after that decision is proven under the owner's reading rule of
    2026-11-29: scripts report facts, readers write verdicts with
    quotes, a second reader confirms each failure, and results are
    stated as n of m. It does not wait for L.
  - No other project moves (H) and no release is cut (V).
  - Windows support is not part of cutover (owner, 2026-11-25).
  - Live sessions run only on the owner's yes.
- **Primary real-use proof:** after the merge, the next real governed
  work in this repository starts on v2 from `main`; no path runs v1's
  skills; the specs describe the action framework; reverting the merge
  restores v1.

## Completion

The roadmap is complete when K1, C7a, K2, K3 and C7b are accepted and
L, O1, O2, H and V are done, and O3 is done or closed by the owner.
It grants no implementation, planning or publication authority. Each item
before cutover, and C7b, starts only through Change Initiate; L, O1, O2,
H, V and O3 start through v2's governed workflow.
