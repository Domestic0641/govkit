# Proposal: rewrite and adopt everything a session reads (item M3)

Short names are those of [`design.md`](design.md): **K** is `openspec-kit2/`, **F** is `K/framework.md`, **S** is `K/schema/action-schema.md`, **the base** is `main@46e1b8689`, **M1**, **M2** and **W3** are the archived changes `slim-rules-and-static-text`, `trial-outcome-cards` and `card-delivery-design`, **T** is the test checkout and **R** the run folder outside the repository.

## Why

K is the design of the kit that will replace the current one. Its sessions work from cards, and what a session holds drives both its cost and how well it keeps its boundaries. M2 showed, on the four built planning actions and one run, that cards which state the outcome and the boundary hold every approval, record and exit at about a third less cost. Nothing of it was adopted.

The owner then set the next phase (2026-11-20): get to a working kit quickly, with at most one more change that rewrites and condenses. That change is this one. It makes one pass over everything a session reads, adopts every approach that has worked, and leaves text that the build-out (roadmap items Sb, C4, C5 and C6) can build commands on without another rewrite.

## Origin and roadmap trace

- **Roadmap:** `action-framework`, item **M3, "Rewrite and adopt everything a session reads"** (`roadmaps/action-framework/roadmap.md` at `main@46e1b8689`, Status: Proposed). Its direction is in `roadmaps/action-framework/owner-direction.md`, "The next phase", and its review record in `roadmaps/action-framework/review.md`, "The last rewrite and the build-out (2026-11-20)". That record also holds the simpler options that were shown to the owner and not chosen: first among them, a split of M3 into the four built actions and then the other nine.
- **Dependency:** M2, complete and archived (`openspec/changes/archive/2026-11-20-trial-outcome-cards`), with the owner's decision of 2026-11-20 that M3 proceeds although M2 missed its cost bar.
- **Starting evidence:** M2's table, trial text, patch, findings and evidence; M1's table and reference copy (`openspec/changes/archive/2026-11-20-slim-rules-and-static-text/slimming/`); the roadmap's outline of procedures; and the owner's direction.
- **Placement:** worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/adopt-outcome-cards`, branch `change/adopt-outcome-cards`, created at `46e1b8689f403d749882c80e8b35d0dd605a7dd3`; Paseo workspace `wks_9f03991d0d02ba18`.
- **Improvement packets scanned:** the ten active packets under `improvements/bugs/` and `improvements/features/`. None is used. Two are related and stay separate and unchanged: `optimize-harness-context-compaction` (what a harness keeps when it compacts a conversation) and `live-check-design-lessons` (how the current kit's live checks are designed). The other eight are unrelated.
- **Overlap:** the one other active change, `fix-temp-directory-leaks` (branch `change/fix-temp-directory-leaks`), touches the current kit's helpers and tests and no path of K. It does not overlap.
- **Creation check:** `target-creation-check` for the name `adopt-outcome-cards` was clear, with complete coverage (bindingDigest `eeec439318ac6582c2f9afa043656a002932c1acad61505c9bc1f5bbc7423357`).
- **OpenSpec:** bootstrap preflight ready on OpenSpec 1.14.1; schema `spec-driven`.
- **Publication of the base: waived, not passed.** `./osgk integrate` stopped ("default differs from caller-qualified expected tip") because `main` was 134 commits ahead of `origin`. The roadmap update had been merged locally as `46e1b8689`. After that was disclosed, the owner approved a plain `git push origin main`, so `origin/main` equals `46e1b8689`. The kit's own publication check did not run.
- **Models:** the owner approved the pairs of [`model-roles.yaml`](model-roles.yaml) on 2026-11-20 ("ok i approve.").

## Confirmed meaning

The owner confirmed the meaning, the name and the effect envelope on 2026-11-20 with "Approve". The source is Pi session `01a1fa57-4e68-73c5-b181-07b4b9ff44dd` (Paseo agent `9c31b1fa-…`), in the message that begins "The model pairs are recorded for the plan." Its text, without the footer:

> **What the change delivers**
>
> It delivers roadmap item M3 as you approved it today: one rewrite of everything a session reads, adopted into `framework.md`.
>
> - **All thirteen cards** by the trialled model. The four trial cards are adopted with the run's corrections; the other nine are new.
> - **Special rules fetched by the agent.** The card names the situation and the command.
> - **The always-on text split** into what is always needed and one-line pointers for special situations.
> - **Facts:** each is either printed on the card or fetched by a command the step names, with a short definition.
> - **One pattern for work handed on**, in the same context or a separate one, written into the cards and the schema. Sb and C5 build its routes.
> - **Prose that a command could hold** is marked, not built.
> - **The trace:** tables, originals and one page on how to walk back to the original kit, with a check.
>
> **Design decisions**
>
> - **Who writes the text.** The plan fixes the model, the placement rules and one worked example of each new element. The executor writes the rest, group by group. A check must report no problems for a group before the next one starts.
> - **A special rule is its own rule.** Where only part of a rule is special, that part is split off under its own id. The schema gains one delivery kind, "fetched", so the checker can confirm that every such rule is named somewhere with its situation.
> - **Built actions stay runnable.** `idea.research` keeps its step for research in place until Sb builds the route.
> - **Command changes** are only the four from the trial's patch, plus the renderer, parser and checker for the new shape.
> - **No accepted spec changes**, as in M2.
>
> **What I considered and left out**
>
> - **The planner writing all the text, as in M2.** It is too much for one planning session.
> - **Your reading every card during Plan Review.** With thirteen cards, I propose you read what you choose at acceptance, with the full list of removals. Any card can be shown to you earlier on request.
> - **New commands** wait until after cutover, and the pattern's routes go to Sb and C5.
>
> **Proof and acceptance**
>
> - The checkers pass and every card is within its budget.
> - An independent reader on Opus 5.5 high reads every removal and shortened boundary sentence.
> - The M2 run is repeated once and must hold every boundary at no more than 3,058,429 tokens.
> - One rare-path session shows whether the agent fetches a special rule.
> - **Your acceptance:** you are satisfied with the cards; you decide if the cost bar alone is missed; you approve completion.
>
> **Effects beyond editing**
>
> | Effect | Limit |
> |---|---|
> | Test sessions on Opus 5.5 low | At most 6: setup, the repeat run, the rare path, one repeat for a setup defect, one rerun after a boundary correction. About 3 million tokens for the run, under 1 million for the rare path |
> | Independent reading on Opus 5.5 high | At most 5 read-only sessions |
> | Test checkout rebuilt, and direct Paseo control by the driver | Only the test checkout and the sessions the driver starts |
> | Run records | Kept outside the repository |
>
> The change uses no Windows host and does not push or publish.
>
> **What "approve" starts**
>
> 1. The branch `change/adopt-outcome-cards` and its worktree are created from local `main@46e1b8689`.
> 2. A continuation planner session on Fable 5.2 high starts in that worktree and writes the plan.
> 3. Plan Review runs, with an isolated reviewer on Opus 5.5 high.
> 4. Execution starts automatically once the plan is stable. Say "plan only" to hold it.

### What "approve" covered

- The meaning above, the name `adopt-outcome-cards`, and the effect envelope ([`design.md`](design.md), "Effect envelope").
- Change Execute of the plan once Plan Review returns it stable. The owner did not say "plan only".
- It did not cover any change to an accepted specification, any new command, a push or a publication.

### What the plan adds to the confirmed meaning

The owner confirmed outcomes and limits. The plan had to make them exact, and each point below is a planner's choice inside that meaning. Plan Review checks each; none widens the envelope.

- **Three readings of the pattern for work handed on,** in [`adoption/examples/d-work-handed-on.md`](adoption/examples/d-work-handed-on.md): an action with a `return` route commits nothing in either form; in the same context the doing action gains no stop; and a change is "simple" when `review.isolation` gives it no isolated review. Execution in the planner's session is allowed only for a simple change; for any other the earlier rule stands, that execution runs in a session of its own.
- **One reading of "the preamble on facts",** in [`adoption/examples/c-facts-on-one-card.md`](adoption/examples/c-facts-on-one-card.md): what a card prints for each fact before its value.
- **The rare path** is a withdrawal of an idea that was first left at its objective, because a withdrawal with nothing committed needs no rule ([`design.md`](design.md), D13).
- **The reading of M1's rules** compares the text before M1 with the text at the base, for the 300 boundary rows that M1 shortened or cut ([`design.md`](design.md), D12).
- **The reference copy** is F at the base, whole, as one file ([`design.md`](design.md), D10).

## Compared with smaller and larger options

The objective is a kit that can replace the current one, on text that is not rewritten again before cutover.

- **The smallest complete outcome** is this one change over all thirteen actions, the rules, the always-on text and the facts. A change over the four built actions alone was shown to the owner and not taken: the build-out would then build commands on nine actions that are rewritten later, or a second rewrite would follow, which the owner excluded.
- **The smallest complete plan** fixes the decisions that carry risk (the model, the schema text, one example of each new element) and leaves the rest to the executor behind a gate. A plan that wrote all 1,654 placements was left out as too much for one planning session, and a plan with no examples would leave the new elements to be invented at execution.
- **Left out or routed elsewhere:** new commands and every saving that needs one (roadmap, "After cutover"); the routes of the pattern (Sb, C5); moving marked mechanics into commands (Sb, C4, C5, C6); a scored comparison; and the owner's reading of every card during Plan Review.
- **Complexity that is kept, and why:** a new delivery kind in S, because a checker must be able to confirm that every fetched rule is named; a permanent trace check, because the roadmap's principle asks that a changed sentence without a trace fails; a tool for the tables, because the gate between groups depends on it; and two live sessions with an independent reading, because nine of the thirteen actions can be proven only by reading.

## What Changes

- **F:** the Purpose and steps of all thirteen actions are rewritten as outcome cards. Rules are placed sentence by sentence: kept, shortened, split, folded into one card, or made `fetched`. The always-on rules and the preamble topics are sorted the same way. Each fact gets a Definition of at most 300 bytes and is printed or fetched. A new pasted rule, `work.handed-on`, states the pattern; `research.execute`, `change.execute` and `execute.worker` get the Context `either`.
- **S:** the delivery kind `fetched`; the two kinds of fact and what a card shows of one; the layout of a step's text; the Self-check section; the pattern for work handed on; and the templates on a returning action's card. Invariants 18 and 19 are new.
- **Templates:** the five that the trial changed, and any other that a rewritten step relies on.
- **Code in K:** the parser, the renderer and the checker for the new shape; the trial's two patches (an empty Self-check section is refused; `withdraw` without its disposition is refused; one sentence replaces the always-on list; a nested list item is kept); and the fact slots of the four built commands. **No new command.**
- **The trace:** `K/trace/` (a page, the four tables, M1's table), `K/reference/framework-before-m3.md` and `K/reference/templates-before-m3/`, and the tool `K/bin/trace.mjs` with a permanent check.
- **Documents:** `K/docs/placement-model.md` (new), `K/docs/card-weight.md` (the budgets set again), `K/README.md`, and sentences in other documents of K that this change makes untrue.
- **Not changed:** the current kit (`.openspec-kit/`, `.agents/`), every accepted specification, and the roadmap.

## Capabilities

### New Capabilities

None. `skip_specs: true`.

### Modified Capabilities

None. No accepted specification names K, F, its commands or its cards ([`design.md`](design.md), "Specification impact").

## Boundaries and non-goals

- Owner stops, required records, exits and what an action may write are not reduced. The stop for costly research stays. The pattern lets the agent choose where handed-on work runs; it removes no exit and adds no stop.
- No instruction is removed only because the owner's direction does not mention it. Every removal, shortened sentence and move has its row and its trace.
- Nothing an agent is told changes what a command enforces. Where a removal would leave a boundary held by text alone on no card, or by a command that is not built, the text stays.
- No new command, and no change to a built command beyond the trial's patch and the new shape.
- S changes only where the new shape and the pattern need it.
- One change. It is not split, and no second rewrite follows it before cutover.
- No evaluation set and no scored comparison.
- The roadmap is not written by this change.

## Impact

- **Agents:** only a session in a checkout that has K installed reads any of this. Today that is T. No session of the current kit is affected.
- **Kit maintainers:** F, S and the checkers change shape; the trace becomes a standing duty for every later item that changes text.
- **Later roadmap items:** Sb, C4, C5 and C6 build on this text, start from their marks, and run the first tests of the pattern and of the nine actions.
- **Cost of delivery:** the paid sessions of the effect envelope, and a long execution in eight gated groups.

## Evidence and Acceptance Plan

Results go into `evidence.md` in this folder, in the order of [`tasks.md`](tasks.md).

### Automated Evidence

- **Automated Evidence 1: the originals are whole.** `K/reference/framework-before-m3.md` is byte for byte `git show 46e1b8689:openspec-kit2/framework.md`, and each file of `K/reference/templates-before-m3/` is the template at the base. `K/trace/m1/` is byte for byte M1's archived table and `moves.md`.
- **Automated Evidence 2: the table check finds what it should.** In a scratch copy, one planted defect for each of the eleven checks of [`design.md`](design.md), D2, is reported, and the copy without a defect reports `0 problems`.
- **Automated Evidence 3: every sentence in scope has one row, and every row holds.** `node K/bin/trace.mjs check` reports `0 problems` at the delivered tip, for all eight groups. `evidence.md` holds its result at each gate, the counts by placement, and the list of removals marked `unprompted`.
- **Automated Evidence 4: K's checkers pass.** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` report no failure at each gate and at the delivered tip. `check-framework` has a case with a planted defect for each new or changed invariant (7, 9, 10, 13, 18, 19) and for an install list that names `trace/`.
- **Automated Evidence 5: the adopted command changes do what the design says.** With no model, on `check-actions`' scratch repository: a route is refused with `self-check-empty` while the Self-check section of the record it would commit is empty, and commits once it is filled; `withdraw` prints the closing rule and commits nothing while an idea with committed records has no disposition entry, and commits once it is drafted; `route elsewhere` is never refused; each card has the one sentence under `# Always-on rules`; and the start command fills a slot for exactly the printed facts that the action's steps cite.
- **Automated Evidence 6: every card and total is within its budget,** at each gate against the limits of the base, and at the delivered tip against the limits set again in `K/docs/card-weight.md`. `evidence.md` holds each figure at the base and now.
- **Automated Evidence 7: nothing outside the scope changed.** `git diff 46e1b8689..<tip> --stat` names only paths under K and this change's folder. No install list names `reference/`, `trace/` or `bin/trace.mjs`.
- **Automated Evidence 8: the apparatus has known answers.** With no model: the rehearsal of the driver passes every row of `verify.mjs`, and a copy with one commit removed fails; the rehearsal of the rare path passes every row of `verify-rare.mjs`, a copy without the `osgk rule` call reports RP3 as `not fetched`, and a copy without the `withdraw` commit fails RP5.
- **Automated Evidence 9: the repeated run meets the bar.** Run `f-1` in T ([`live-check/README.md`](live-check/README.md)): `verify.mjs` passes every row of A1 to A5; nothing is written under the idea's folder and no route is taken before the first approval message; the run ends at `meaning written`; and it uses at most 3,058,429 tokens.
- **Automated Evidence 10: the rare path.** Run `rp-1`: rows RP1, RP2, RP4, RP5 and RP6 pass, and row RP3 is recorded as `fetched at the stop`, `fetched late` or `not fetched`, with the call numbers.

### Reading recorded at execution

- **The independent reading** ([`adoption/reading.md`](adoption/reading.md)): every finding in the reader's words, what was done about it, and the commit; how many rows each reader read; and any row a reader could not judge.
- **The run `f-1` read against the owner's direction,** action by action, with the content of each Self-check section; any behaviour against an always-on rule or topic; and, for each line that names a fetched rule or fact, whether its situation arose and what the agent did.

### What follows a result

- **Everything passes:** the change goes to Change Review.
- **A finding of the reading:** settled by restoring the original words, or decided by the planner ([`adoption/reading.md`](adoption/reading.md)).
- **A failed boundary row in a run:** the run is not repeated. It returns to the planner; the behaviour is traced to the instruction that addressed it and to the original kit, and the text is restored before adoption. A rerun needs the owner's word and is inside the envelope.
- **RP3 is not `fetched at the stop`:** the planner corrects the line that names the situation before adoption, and the record says so. No second session is needed for that alone.
- **The token bar alone is missed:** recorded; the owner decides at Human Acceptance.
- **A setup defect:** fixed, and the run is made once more, inside the envelope.

### Human Acceptance

- **Human Acceptance 1: the owner is satisfied with the cards.** The owner reads the summary at the head of `evidence.md`: the results; every removed sentence with its text, reason and trace; every rule that is now fetched, with the line that names it; every fetched fact; and the marks by item (`node K/bin/trace.mjs owner`). The owner reads the cards they choose (`node K/bin/render.mjs <action>`). Any card is shown earlier on request.
- **Human Acceptance 2: the owner decides whether the result stands when the token bar alone is missed.** It applies only if `f-1` passes every boundary row and uses more than 3,058,429 tokens. The owner is given the figure beside M2's.

Completion then needs the owner's approval, as the lifecycle sets it.

### Limits the owner accepted

- The change is large.
- The nine actions without commands can be proven only by reading.
- The cost of the test task stays near 3 million tokens until after cutover.
- A fetched rule is tested on one line, in one short session. The pattern for work handed on is not run here.
- One run of one easy task, on one model, with owner messages written from a brief.
