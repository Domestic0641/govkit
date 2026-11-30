# What the owner needs from the framework (2026-11-20)

This file records the owner's direction of 2026-11-20 on what each action is
for, where the owner is involved, and how the framework is to be simplified.
The owner asked for it to be kept so that it need not be said again.

It is the owner's direction, restated in plain words by the roadmap session
that received it. The roadmap ([`roadmap.md`](roadmap.md)) remains the plan
of record.

## How to read this file

This file says what matters to the owner in how they want to work with the
agent. It is context. It is not a specification of what a card contains,
and it is not the only guide to that (owner, 2026-11-20).

- **A card is for the agent.** The agent may need instructions the owner
  never mentions.
- **The kit's instructions exist for a reason.** No content is removed
  only because this file does not mention it. A removal needs its own
  reason: what the instruction was for, and what holds that purpose now.
- **Use it as a check on outcomes.** A rewritten card, and a run of it,
  should still deliver what this file says the owner wants from the
  action. Where a card, a rule or a command works against that, raise the
  difference with the owner.

## Where the owner is involved

The owner approves three things in the life of an idea:

1. the objective;
2. the protected meaning of each change;
3. completion, after a successful independent review.

A sequence of several changes is strategy, so the owner also approves the
sequence when there is one. A single change needs no such approval and goes
straight on to its proposal.

Apart from those, the owner is brought back in only when:

- a finding or a blocker cannot be resolved without possibly changing
  something the owner approved (the objective or a protected meaning); or
- the same problem keeps coming back. Recovery has been tried about three
  times and has not worked. The agent must not loop without end; it
  escalates to the owner.

A detail that changes while the work stays inside the approved meaning does
not concern the owner. The owner need not be told.

**A review in the same context (owner, 2026-11-20).** For a simple change
the review may run in the same session as the work it reviews (see "The
next phase" below). Such a review is not independent, and its record says
so. Anything larger still gets a separate reviewer, as the isolation rule
decides.

## What matters in each action

The names are the actions' titles; the identifier each has in
`openspec-kit2/framework.md` follows in brackets.

| Action | What the owner wants from it |
|---|---|
| Define the objective (`idea.intent`) | The agent works with the owner in conversation to draw out the objective, and distils and defines it as clearly as it can. Central to this is separating must-haves from nice-to-haves. Any overlap with other ideas in the project is found and managed up front. Then the agent stops, and the owner approves the objective. |
| Plan and assess research (`idea.research`) | Research is proportional and is enough to support the design of the solution. The planning agent writes the research plan and manages the proportion itself. Where it makes sense, above all for a complex or extensive plan, it delegates to a cheaper research worker to save tokens. A record of the research is kept. The research as delivered is sufficient to support high-quality decisions. |
| Conduct research (`research.execute`) | The cheaper worker that carries out a delegated research plan. |
| Propose the sequence (`idea.propose-sequence`) | Strategic advice on delivery: one change or a sequence, and how to break the objective down so that the work is manageable, safe, clear and most likely to succeed. This needs judgment about change boundaries and sequencing. It is the strategy layer. The owner approves a sequence. A single change goes straight to its proposal, ideally with no approval. |
| Propose the protected meaning (`change.propose`) | A key moment. The planning agent uses the research to work out the best solution for the change, whether it stands alone or is one item of a sequence. It proposes the protected meaning, discusses it with the owner as needed, and gets the owner's approval. Only then are the proposal and the design written. They reflect the protected meaning and are its record. |
| Write the plan (`change.write`) | The planner writes the tasks that will realize the plan. The planner also writes high-quality drafts of the documentation, so that the executor does not have to. |
| Review the planning (`review.planning`) | Goes back through all the work and records so far, from the objective through the protected meaning to the plan and its tasks, and finds any issue. Its purpose is that they all agree with one another. |
| Execute the plan (`change.execute`) | Usually runs in a fresh context on a cheaper class of model (Sonnet class), to save tokens. The executor is free to decide whether and when to delegate work to a cheaper model, above all for a larger change. |
| Carry out tasks (`execute.worker`) | The cheaper worker the executor delegates to. |
| Review the delivery (`review.delivery`) | Like the planning review, but it compares what was built with the plan. |
| Review in isolation (`review.worker`) | The independent reviewer that a review may use. |
| Dispose of findings (`review.dispose`) | Decides where each finding goes: back to the action where the decision it touches was settled. It decides whether and when the owner is brought in, by the rule under "Where the owner is involved". |
| Complete the change (`change.complete`) | The owner approves completion, and only after a successful review. |

## Findings and corrections

Throughout the process, a finding that might block the work, or that
contradicts an approved decision or a protected meaning, does not go
straight to the owner. The agent assesses it and sends it to the action
where that decision was settled. Much of the text in today's cards tries to
steer toward this behaviour. This is the principle underneath it.

## Follow-ups

When work on one target shows an effect on another idea, that effect is
parked as a follow-up, brought back at the right time, and managed
strategically. The owner holds this to be important.

## How the framework is to be simplified

The first kit was built wholly on written rules, so it has a great deal of
text. The new framework has action cards with formal ledgers, records and
exits that commands drive. The point of that structure is to rely less on
written rules. So the next phase is a more radical distillation, by these
principles:

- **The simplest possible version.** Go for the simplest version that
  works.
- **Out of prose, into commands, routes and records.** Move as much as
  possible there.
- **A smaller rule surface and a smaller procedure surface.** Reduce both
  as far as possible.
- **Simpler actions, more freedom.** A card gives the high-level outcomes
  and goals and the core rules and principles. The agent finds the best way
  inside the card's boundary. It still records the evidence, updates the
  ledgers, leaves the records and chooses a structured exit.
- **Steps may be removed.** Where the framework already holds the agent in
  a contained and structured space, a step that only prescribes how to work
  may go.
- **One consistent model for what goes where.** A single way to decide what
  belongs in a step and what belongs in a rule, with the aim of condensing.
  It must answer these questions:
  - what can move from prose into code;
  - which procedures repeat one another, or repeat what a rule says;
  - which steps carry repetitive procedural text that can be condensed;
  - where text in a procedure would sit better in a rule;
  - where a step already states a rule's content clearly enough that the
    reference to the rule is unnecessary.
- **Internal review steps may be redundant.** Some actions review their own
  work in steps of their own. If there are specific questions the agent
  must answer about its planning, a short section of the planning artifact
  itself, such as the proposal, may be enough.

The owner's assessment of the rule slimming that came first: it was
limited. It had moderate success and has not yet shown a token saving or
greater efficiency.

## When a test shows behaviour the owner does not want

The simplified framework is tested in use. When an agent behaves in a way
that is concerning or not as expected, trace back before writing anything
new:

1. **The converted kit.** Find what instruction the converted and distilled
   kit held for that behaviour. The originals are kept: the rules before
   slimming are in `openspec-kit2/reference/rules-before-m1.md`, and the
   action definitions are in `openspec-kit2/framework.md` and its Git
   history until an item keeps their originals in the reference folder too.
2. **The original kit.** Find which surfaces of the original kit that
   instruction came from. The mapping ledgers account for the original
   kit's text, statement by statement:
   `roadmaps/action-framework-conversion/workspace/conversion/<workflow>/ledger.md`.
   The original kit itself is `.openspec-kit/` and `.agents/skills/osgk-*/`.
3. **Restore what is needed** from those sources.

The reason: the original kit works. It was developed over time in response
to observed behaviour. It is not perfect, but it is generally effective at
encouraging the behaviour the owner wants and preventing the behaviour the
owner does not want, and it reflects the requirements and priorities in
this file.

## Decisions the owner made on 2026-11-20

The owner answered "Appprve all three" to these:

1. The redesign of the action cards replaces the planned item that would
   have slimmed the procedures by trimming them.
2. The bar for the test task is about 2.5 million tokens.
3. One test run on four rewritten planning cards is acceptable before
   anything is adopted.

The owner approved the roadmap update that carries them later the same
day. Items M2 and M3 of [the roadmap](roadmap.md) hold them.

## The next phase (owner, 2026-11-20, at the planning of item M3)

The trial of outcome cards held its boundaries and cut the cost by about a
third. The owner then set the next phase, in three messages. The roadmap's
item M3 and its "After cutover" list hold it.

- **Get to a working kit quickly.** The objective now is a kit that can
  replace the current one. Further optimization is found afterwards and
  built with the new kit itself.
- **At most one more change to rewrite, condense and optimize.** It makes
  one more pass over all the cards and adopts every approach that has
  worked so far. After it comes the build-out.
- **Prose that could be a command is identified.** It is marked, and built
  later.
- **Special rules are fetched by the agent.** A rule that is not used often,
  or that is for a very special situation, comes off the card. The agent
  recognises the situation and is given the command that retrieves the
  rule. The owner did not mean a command that detects the situation.
  - The owner asked why this is a command and not a link to a file. The
    answer given: all the rules are sections of one large file, and the
    command prints exactly one of them, whole, for one call.
- **The always-on rules are reviewed again.** Does each really need to be
  always on? A rule may be split between what is always on and special
  conditions that are discovered when they arise.
- **Facts are reviewed.** The preamble on facts; which facts are always
  shown; and which are reached with a command. A step names the fact it
  uses and says what is observed and why, with no long explanation.
- **One pattern for work that is handed on.** The action that plans the
  work invokes the action that does it, in the same context or a separate
  one, and assesses what comes back.
  - **Research.** The planning action writes the plan and invokes the
    research worker. In separate contexts it may delegate parts of the
    research to different workers "however it wishes", whichever is most
    efficient. The worker returns to the planning action, which assesses
    its work.
  - **Execution.** The execution worker may do all the tasks in the same
    context, or be handed single tasks or groups of tasks in fresh
    contexts.
  - **A simple change in one session.** The agent can decide to do the
    whole thing in one session through routes in the same context. For
    example, after a review the planner moves to an executor in the same
    context, which moves to a worker in the same context to make the edit,
    which moves to the change reviewer in the same context. The owner:
    "this is new but i know this is important".
- **The SDK trial is postponed** until after the new kit is working.
- **Every change is tied back to the framework's first draft, and through
  it to the original kit.** The original kit is "a tested and trusted
  tool". When behaviour lapses, the trace leads to the kit source that
  addressed that behaviour and shows how it was translated into the final
  kit, which identifies where a decision has to be revisited. The owner
  asked that this be preserved and documented. The roadmap holds it as the
  principle "Keep the trace to the original kit".

The owner also accepted, with this phase: that the cost of the test task
stays near 3 million tokens until after cutover; that the one change is
large; and one short extra test session on a rare path, to see whether an
agent fetches a special rule.

## Questions the owner raised on 2026-11-20, and where they stand

- **One session for simple work.** Settled by "The next phase" above: yes,
  through routes in the same context. Untested; the item that builds
  execution tests it.
- **Small revisions in the planner's context.** The owner's example above
  describes this case: the edit is made through routes in the same
  context, by the executor and the worker, and reviewed there. The roadmap
  session reads the question as settled that way. Untested; the item that
  builds the disposal of findings tests it.
- **Who decides delegation in execution.** The owner's words for research
  are that the agent delegates "however it wishes", by what is most
  efficient, and for execution that the worker may do all the tasks or be
  handed some. Whether the planner still marks each task for a level of
  executor is not settled. The roadmap keeps its starting position (the
  agent that hands work on decides) under the item that builds execution,
  which tests it or returns it to the owner.

## How this record was made

The owner spoke this direction in two messages on 2026-11-20, in the
roadmap session that followed the completion of the rule slimming. The
session restated it. Three points were checked against the adopted text and
agree with it today: a single change needs no approval; the owner's stops
that always apply are the objective, the sequence, the protected meaning
and completion; and unattended correction rounds are limited (two run, and
the third stops for the owner). The owner said "more than three times" and
"after three retries"; the exact number is not changed by this file.

The section "The next phase" was added later the same day, in the session
that planned item M3 and then updated the roadmap. The owner dictated the
first of its three messages; the quotations are corrected for spelling
only.

## Streamlining planning and execution after cutover (owner, 2026-11-25)

R2b's ceremony measurements showed that review and rework had become
compact, but the planning actions and the bookkeeping for each task
still took a large share of a run's calls. The owner then set how planning,
execution and mechanical commands are streamlined after cutover. The
roadmap carries this as items O1, O2 and O3.

- **Cutover first.** R2b and C7 finish without the built actions being
  rewritten first. At C7, O1, O2 and O3 become v2's first sequence, in
  that order. O1 and O2 pay down any cost premium accepted at C7.
- **Steps that always run together become one command (O1).** The model
  is not used to route between mechanical steps that always run together
  when they pass.
- **Planning in two actions (O2).** `idea.intent`, `idea.research`,
  `idea.propose-sequence` and `change.propose` become one action,
  `plan.shape`, on `ideas`. It tells the agent which decisions, approvals
  and records planning needs, and gives it tools (`research.execute`
  workers, sequence records, follow-ups) to use whenever they help.
  Ledger entries are written only when something is committed, not to
  record "no research" or "single change". `change.write` follows in the
  change worktree once the change's protected meaning is approved.
- **One owner stop for a clear single change.** This refines "Where the
  owner is involved" above; no authority is skipped. The owner still
  approves the objective, any sequence of several changes, each change's
  protected meaning, and completion. The 2026-11-20 rule that a single
  change needs no sequence approval stands. What changes is timing: when
  the request is already a clear single change, the objective and the
  change's protected meaning are agreed and approved together in one
  stop, before the change worktree is created and `change.write`
  begins. When the objective is exploratory or spans several changes,
  the objective and the sequence are approved first, and each change's
  protected meaning when that change is proposed.
- **One execution action, workers optional (O2).** The split between
  planner and executor stays proportional: a fresh session for normal and
  larger changes, the same session for simple ones. There is no
  enforced split between executor and worker. The executor does tasks
  itself by default, one `--done` call per task, with no
  self-verification before `review.delivery`. Fresh workers are an
  optional tool for many tasks, parallel independent units, `Isolated:`
  tasks or a cheaper model, and only their returned work is checked by
  the executor.
- **Item letters.** The owner approved O1 to O3 in place of P1 to P3,
  because item P and R2b's recurring patterns already use P.

The owner gave this direction in the R2b change review session on
2026-11-25, from an External Advisory packet, and approved the roadmap
preview in the roadmap session that wrote this section.

## C7 split into C7a and C7b (owner, 2026-11-25)

C7's Change Initiate found that C7 needs two changes in sequence. The
owner's promotion decision is a real stop between proving v2 and
replacing v1. Without the split, the spec rewrite would be planned
before that decision.

- **The split.** The owner agreed ("I agree."). C7a proves v2 on the kit
  that would ship and ends with the promotion decision. C7b is the
  cutover.
- **Fixes bundled into C7a.** The owner asked for "any reasonably scoped
  post cutover fixes that can be safely bundled and addressed in c7a".
  The owner then confirmed two groups:
  - the correctness and authority fixes R2b left open (group 1);
  - four savings pulled forward from O1 (group 2): `record-header`
    knowing the session, a card in one part, whitespace caught when the
    plan or tasks are written, and `change.execute --done`.
- **What this revises.** The section above says "R2b and C7 finish
  without the built actions being rewritten first", and the roadmap said
  no item before cutover builds O1's savings except R2b's three. Group 2
  is a second exception. The fixes change only commands, messages or
  card wording; no action boundary, route, owner stop, review isolation
  rule, or record or archive format changes.
- **Windows.** v2 has no Windows entry point. The owner decided that
  Windows support can come after cutover ("can come after cutover"), so
  neither C7a nor C7b runs Windows.

The owner confirmed this in C7's Change Initiate session (`a5f5f621`),
which carried out the Roadmap Develop run after the launched roadmap
session failed on the kit's 128 KiB roadmap-size limit (raised to 1 MiB
by an owner-approved DIRECT change, `3c57469f6`).

## Carrying v1's changes since the conversion (owner, 2026-11-25)

The owner noticed that the roadmap had not considered auditing v1
changes made after the conversion ended, or how to handle them. The
session found that the conversion's last drift sweep stopped at
`main@03d40b79` and that nothing in this roadmap covered v1's later
changes. It proposed three points:

1. a new item before C7a that carries v1's changes since that commit
   into v2;
2. C7a depending on it, because its fixes cannot change routes or
   actions and its comparison must measure the kit that would ship;
3. a standing rule until cutover: each v1 change records whether v2
   needs it, C7a sweeps once more before its comparison, and after the
   promotion decision v1 takes only fixes, each carried or recorded as
   not carried.

The owner answered "Add it." C7a was already in execution, so the
dependency applies to C7a's comparison rather than to the whole of C7a.

## Integrating on a non-GitHub origin (owner, 2026-11-26)

C7a's v2 run reached the archive, then stopped at integration because
v2 cannot read a GitHub policy for a local bare `origin`. v1 stopped at
the same point but finished through an owner-approved local merge. The
owner kept the v2 run as C7a's v2 result ("Approve"). Asked whether the
fix should come before or after C7a, the owner chose Roadmap Develop now
("Let's do roadmap develop now"), and approved ("Approve") the proposal:

1. a new item K2, after C7a, that restores v1's owner-approved local-only
   integration for a remote that is not a GitHub repository, and re-runs
   the v2 side of C7a's comparison;
2. the promotion decision taken at the end of K2 when C7a's comparison
   does not show the promotion rule;
3. C7b depending on K2.

## The local checkout after publication (owner, 2026-11-26)

The owner asked how to keep the local checkout up to date with the remote
after each integration, having seen agents in v1 miss the latest changes.
Both kits fast-forward the main checkout after publishing, but skip it
when the integration ran from that checkout, and in a few other cases.
Asked whether the fix belongs in K2 or after cutover, the owner approved
("Ok approve") adding it to O1: K2 carries only v1 behaviour that
promotion needs, and v1 and v2 behave the same here.

## After "do not promote": fix, then compare again (owner, 2026-11-27)

K2 ended with the promotion decision "do not promote". The owner asked
for a deeper analysis of v1 and v2 quality across every comparable run,
with an independent opinion, and for the next steps toward cutover,
which of K2's leftover items can come later, and whether the gaps are
deal-breakers. The owner chose two independent reviewers ("One fable
meidum . The other will be an external reviewer (neon medium)"). Both
found v2 worse than v1 on quality and on authority handling, with gaps
that are each fixable but bear on the promotion rule.

The owner said the proposed sequence "loooks good" and asked for an
external review's advice on post-cutover optimization to be considered.
The owner then confirmed ("Confirm.") the combined sequence:

1. the change `speed-up-slow-checkers` is integrated first;
2. a new item K3 fixes v2's quality and authority gaps, including the
   kit making sure the planner closes the completion worker;
3. a new item K4 runs a scored comparison on the delivered kit: six runs
   first, a second task and a stronger model if they pass, blind
   scoring by two reviewers, and the promotion decision at its end. It
   proves D10, D11 and D12/D12a live; D10 is reverted for cutover if the
   driver cannot follow it;
4. C7b after the promotion decision, adding a guard that the main
   checkout's kit governs any change to the kit, and a one-time listing
   of workspace titles;
5. after cutover: O1 gains a helper for a review's mechanics; O2 sends
   rules only when needed, with the rules on the owner's authority always printed, and
   keeps old records readable; O1 and O2 each end by repeating K4's
   comparison; O3 is unchanged; a new O4 makes the kit write the grant
   question itself and strengthens the archive guard.

The external review's projected savings are recorded as unsupported, not
as a target.

## K3 and K4 merged, with focused live tests first (owner, 2026-11-27)

Before publication, the owner asked: "Can we merge k3 and K4 into one
chnage . And for each behavioural fix in k3 can we do a focused live
test to ensure it is working before doing the full runs ?" The proposal
was one change in four phases: fix, focused live tests (three times each,
on the scored runs' small model, with a stand-in `npm` for the install
test), freeze, then the scored comparison as confirmed above, returning
to the fixes under the same change if the comparison fails. The owner
answered "Approve this …". The merged item keeps the letter K3; the
promotion decision is taken at its end, and O1 and O2 repeat its
comparison.

## Cutover decision and live-test rules (owner, 2026-11-29 and 2026-11-30)

At K3's Human Acceptance (2026-11-29) the owner withdrew K3's scored
comparison and decided: "We will proceed with cutover". Three conditions
apply: a quality read against K2's reasons for "do not promote" before
cutover, the cross-project planner count fixed in C7b, and one real
change on v2 with the real model roles before v1's skills retire. For
future live tests, "score reasonably" means that scripts report facts
only, readers write verdicts with quotes, a second reader confirms each
failure, and results are given as "n of m" with the misses listed.

The owner then asked for an evidence review of the post-cutover
enhancements, with no automatic scoring or disqualification of evidence.
The first thing to consider was new rules and tooling for live tests:
"Prevent all of the mistakes that were made in this change and do so
with as little money and time as possible." The review, gathered by
cheaper models and audited by Fable, is in
[evidence-review-2026-11-30.md](evidence-review-2026-11-30.md).

On 2026-11-30 the owner reviewed the proposal and answered:

- on the stand-in owner: "I don't think we should even have a simailted
  owner . The executor should be given a behavioral script and adapt to
  it . If a scenario is not captured shoukd be escalated to planner .
  Mechnical responses based on keywords seemed destined to fail". The
  roadmap records this as item L's rule that the session running a test
  applies a written behaviour script with judgment and escalates a
  question the script does not cover to the test's planner;
- "Yes to the other items and cleans up": item L first after cutover; the
  roadmap corrections; O4 folded into O1 and O3 parked until O1 and O2
  report; the quality read against K2's reasons taken in C7b on its real
  change together with round 1; publication of the revision; release of
  the leftover branches; and the review's spending above the $15
  ceiling.

## Cutover split at the switch (owner, 2026-11-30)

At Change Initiate for change `governed-cutover`, the planner reported
that the real change on v2 cannot run from `main` inside one change
governed by v1, and offered three options. The owner answered "A":
split at the switch. C7b prepares v2 and switches this repository to it
under v1, with v1 kept on disk. One real change then runs on v2 from
`main`. C7c, on v2, takes the quality read, the owner's go or no-go, and
then retires v1. A no-go retires nothing, and the owner decides what is
fixed and whether the switch is reverted. The owner then asked for this
roadmap revision at once: "Can you just do the roadmap provision right
now and then get back to this chain?"

## One clean break, and the strategy as one idea per roadmap (owner, 2026-11-30)

Later the same day the owner rejected keeping v1 and v2 side by side:
"Isn't it better to just have a clean break?" and "We can just revert to
V1 if V2 doesn't work." The goal is "to get this working so that I can
start using v2 to self-improve itself". The owner asked how a change to
the kit can avoid affecting the governance of that same change; kept the
planner-count fix; dropped the Git-limit raise and the spec-impact
allowance; asked that v2 be renamed back to the original kit path; and
put moving other projects and the release after cutover.

On the strategy: "the ideas are very general and ... the objective for
each idea really captures the unifying theme"; "one objective and then
one sequence"; "a one idea per roadmap", with an in-depth review and the
owner's approval of the conversion. The owner cut the owner-configured
models roadmap ("It's replaced with choosing the model and reasoning
level") and the test-suite standards roadmap (new coding and testing
standards ideas will come after cutover), kept the packets domain packs,
guard bulk rewrite commands and optimize harness context compaction,
folded live-check design lessons into the other roadmap, and let the
other packets go. The owner approved this revision: "Appprve".
