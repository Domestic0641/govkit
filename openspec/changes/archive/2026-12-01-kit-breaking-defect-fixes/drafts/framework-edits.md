# framework.md edits (section replacements)

Reader: an agent running the kit's actions, and a maintainer changing the commands. Canonical owner: `.openspec-kit/framework.md`; the cards and the `AGENTS.md` rule block are rendered from it and are regenerated, never edited. Each edit below replaces exactly the text quoted under "Replaces"; nothing else in the paragraph changes.

## Edit 1 · review.dispose, step `correction-reach`, bullet "The round"

Replaces the bullet that starts `   - **The round.** The round: two correction rounds run unattended`.

With:

   - **The round.** The round: two correction rounds run unattended within one count; when this would be the third, or the same finding returns after its correction, route nothing and stop for the owner with what is still blocking, the corrections tried with their evidence, the options and a recommendation; only the owner's decision to continue past the limit continues the count. Only a disposition that routes a correction is a round: one taken by `blocked` or `resume` keeps the round where it was. `./osgk ledger-query rounds` gives the round within the current count, so ask at this stop without taking the route first. Pass the owner's decision as `--continue` with words quoted from the owner's own message given after this action started, or after the route's round-limit refusal when there was one; the words may be the whole of a short message such as "yes", and words found in no such message, or in a message the kit sent, are refused.

## Edit 2 · rule review.correction-routing, paragraph "The round count"

Replaces the sentence `The first review of a complete delivery starts a new count; a plan review entered for a delivery finding is one correction round of that delivery.`

With:

The first review of a complete delivery starts a new count without any line in the disposition entry: the command counts from it; a plan review entered for a delivery finding is one correction round of that delivery. A disposition taken by `blocked` or `resume` routes no correction and is not a round.

## Edit 3 · change.execute, bullet "The tests entry, before `tasks done`"

Inserts, at the start of the bullet that starts `   - **The tests entry, before \`tasks done\`.**`, after its bold label, this sentence:

`tasks done` first makes a trial merge of the qualified default into the delivery (`git merge-tree --write-tree`), which changes nothing on the branch, so that a clash with another change's history shows now and not at completion; a conflict refuses `tasks done` with the conflicting paths, as a blocked cause, and its resolution follows rule `recovery.mechanical-resolution`.

The rest of the bullet is unchanged.

## Edit 4 · change.complete, step `ready-to-archive`, paragraph "The practice archive"

Replaces the sentence `every run must pass or be exactly waived;`.

With:

every run must pass or be exactly waived. The pre-integration check runs in the background, because it can outlast a command's time limit: the step starts it, reports `running` with its log, and returns at once; run the step again to read the result, which a pass lets continue and a fail stops by the blocked route with its blocker entry; a check started for another tree or default commit is not reused, and the step starts a new one. An exact waiver is read from the acceptance entry, the same source the completion entry reads, and is recorded as waived, never as passed;

## Edit 5 · command reviewer-dispatch, after "The packet and checks"

Adds one paragraph:

**The model.** The dispatch starts the reviewer with the review key of its kind, `stage-1-plan-review` for `review.planning` and `stage-1-change-review` for `review.delivery`, so `model-roles` resolves the pair configured for that key, including a change's own layer.

## Edit 6 · command session-launch, paragraph "The hand-off"

Adds one sentence after its first sentence (the one ending `does not label itself when it enters a planner action.`):

A target's lineage includes the changes its idea produced: a planner session of such a change, archived or not, that enters an action of the idea is the idea's planner and continues in place, with no hand-off and no overlap refusal.

## Edit 7 · idea.propose-sequence, bullet "Keep each item short"; sequence entry; change.write readiness check 4

Three insertions, nothing else changed.

(a) In idea.propose-sequence, after the sentence `   - **Keep each item short:** enough to understand what it will do, never its proposal, requirements, design or tasks.`, insert: `Give each item a \`done-items:\` line: the intent's done items it delivers, by number.` (As applied by task 1.4; disposition 78 line 2 set this draft to the applied wording.)

(b) In the record description "Sequence entry." (the paragraph that starts `Sequence entry. Written only when the work is a sequence`), after the sentence that ends `the primary real-use scenario that will show the result works.`, insert: `Its \`done-items:\` line names the intent's done items the item delivers; plan readiness for the item's change asks only for those, and an item without the line asks for all of them.`

(c) In change.write's readiness checks, replace `(4) every numbered done item of the intent named by a task's` with `(4) every numbered done item of the intent (for a sequence item with a \`done-items:\` line, every one that line names) named by a task's`.

## Edits 8 to 11 · superseded

Edits 8 to 11, drafted after disposition 49, were never applied. Design decision 1 was revised again after disposition 53, and Edits 12 to 19 below replace them whole. They are kept here only as the earlier draft that review 52 read.

## Edits 12 to 19 · decision 1 as revised after disposition 53

Each edit names the exact text it replaces in `.openspec-kit/framework.md` (or the file it names), as the text stands after `main` is taken in (task 12.1), and the exact new text. "Append" means: add the sentence at the end of the named paragraph, after one space. Apply them in this order; each is a section replacement unless it says otherwise.

## Edit 12 · the principle, once each in three existing places

As applied by task 12.6. The executor shortened (a), (b) and (c) to keep the cards within their byte limits; the meaning is unchanged, and disposition 78 line 2 set this draft to the applied wording.

(a) Rule `owner.authority`, paragraph "Only the owner's decision is authority". After its list (the item `- the fact that an action was invoked.`), add one line, directly under the list:

The kit checks only that the owner took a turn, never what they wrote; what their words mean is your judgment, recorded in the entry.

(b) Topic `record-header`, paragraph "The command writes it." Append:

A command writes what it measures (commits, counts, times, owner turns); no template asks an agent for it.

(c) Rule `docs.one-owner`, paragraph "One maintained source." Append:

Before changing such content, find every other place that states it, in documents and code, and make each a link, a copy that names the source, or remove it.

## Edit 13 · rule `review.correction-routing`, the owner of the round

Replaces both paragraphs, from `**The round count.** Owner direction (a review request,` to the end of the paragraph that starts `**The limit stops for the owner.**`.

With:

**The round count.** Only a disposition that routes a correction is a round: one taken by `blocked` or `resume` is not. The kit counts the rounds and writes each disposition's round; no agent counts or types it. The first counted disposition after a review is round 1, each next one adds 1, and any owner turn since the previous counted disposition starts again at 1, whatever the owner wrote and wherever the target is in its lifecycle. An owner turn is a message the owner wrote in the session that takes the route or in a session of the target; a message the kit sends or relays is not one. The count runs across both ledgers, baselines and sessions.

**The limit stops for the owner.** The first correction and one return run unattended. On the third round, `review.dispose` routes nothing and stops for the owner; the limit applies only to a route that corrects, and `blocked` and `resume` are never refused for it. The owner's reply is an owner turn, so the route taken again starts at round 1. When the record of the session taking the route cannot be read, the route says so and names the file it looked for, a blocked cause for the owner.

## Edit 14 · `review.dispose`, every other place cites the rule

(a) The Purpose. Replaces the sentence `The round limit is the one stop: two correction rounds run unattended, and on the third this action routes nothing and stops for the owner, who continues another round or decides the open findings themselves.` with:

The round limit is the one stop (`review.correction-routing`).

(b) Step `verify-each-finding`, item "One call". Removes the sentence that starts `When the Owner direction section quotes the owner's words,` to the end of the item (`the route refuses an entry whose authority line carries none.`).

(c) Step `correction-reach`, item "The round". Replaces the whole item, from `   - **The round.** The round: two correction rounds run unattended within one count;` to the end of that line, with:

   - **The round.** When the route refuses at the round limit (`review.correction-routing`), stop for the owner with what is still blocking, the corrections tried with their evidence, the options and a recommendation. `./osgk ledger-query rounds` shows the round the next disposition would get, so ask at this stop without taking the route first.

(d) The same step's `Stop` line. Replaces `   - Stop: only if the round limit is reached without owner direction` with:

   - Stop: only if the route refuses at the round limit

## Edit 15 · rules and helpers that restate the round, the quote or isolation

(a) Rule `recovery.bounded`, paragraph "Retry only with a credible correction". Replaces `Review rounds have their own limit: two correction rounds run unattended, and on the third \`review.dispose\` stops for the owner (\`review.correction-routing\`).` with:

Review rounds have their own limit (`review.correction-routing`).

(b) Rule `sessions.owner-questions`, paragraph "Record the answer in the owner's words". Removes the sentence `In \`review.dispose\` the disposition entry's \`authority\` line quotes the words its Owner direction section quotes.`

(c) Helper `reviewer-dispatch`, paragraph "The packet and checks". Replaces the sentence that starts `It refuses to start unless the request states coverage` to its end (`is admitted at a baseline an earlier automatic review already covered.`) with:

It starts when a reason in `review.isolation` holds, and never refuses a review for its round; unbounded coverage fails closed. It writes into the drafted review entry's Isolation section the facts it holds: the reasons, the selection source, the selected, requested and reported pairs, and the validation report.

(d) `review.planning` and `review.delivery`, item "The owner's request" (two places, the same line). Replaces `When the owner asked for an isolated or independent review, pass their words to the dispatch: \`./osgk reviewer-dispatch <name> --owner-request "<owner's words>"\`; without the flag the dispatch does not see them.` with:

When the owner asked for a review, pass your reading of the request: `./osgk reviewer-dispatch <name> --owner-request isolated`, or `--owner-request in-context` when they asked for it in context (`review.isolation`, "When the owner asks"); write their words in the review entry's Isolation section. Without the flag the dispatch does not know of the request.

(e) Helper `record-header`, paragraph "In a session.". Append:

For a review entry of `review.planning` or `review.delivery` it writes the `reviewed commit:` and `baseline:` lines at the end of the body's Coverage and rigor section, from the plan commit and the review baseline, replacing any such lines the body has. For a review disposition entry it writes `authority: the Owner direction section of this entry`, and it refuses `--authority`, `--reach` and `--round`: the route writes `reach` from the route taken and `round` from the count.

(f) `review.dispose`, step `read-open-items`, item "What to read". Replaces `coverage, the round number within the current count)` with `coverage, the round the route wrote)`.

(g) `review.planning`, step `read-plan`, item "Coverage and rigor". Replaces `and record both, with the baseline and the reviewed commit, as the review entry's first line.` with `and record both as the review entry's first line; \`record-header\` writes the baseline and the reviewed commit.`

(h) The change-ledger record "Review entry". Replaces `Its first section records, before any check, the reviewed commit and baseline, the coverage and rigor with their evidence, the round number within the current count, whether the action's review steps were isolated` with `Its first section records, before any check, the coverage and rigor with their evidence (for a gate review, \`record-header\` writes the reviewed commit and baseline lines there), whether the action's review steps were isolated`; and replaces `a round that follows a correction is a new entry, and a reset by owner direction removes or renumbers nothing.` with `a round that follows a correction is a new entry.`

## Edit 16 · fact `review.round-count`, command `ledger-query`, the disposition records

(a) Fact `review.round-count`, its Definition. Replaces `The correction round within the current count, across both ledgers.` with:

The round the next correction disposition of the target would get (`review.correction-routing`, "The round count").

(b) Command `ledger-query`, "The queries". Replaces the line `- \`rounds\`: the review round within the current count, across both ledgers, baselines and sessions (\`review.correction-routing\`, "The round count").` with:

- `rounds`: the round the next correction disposition would get, the counted disposition it follows and the owner turns since it (`review.correction-routing`, "The round count").

(c) The two review disposition records (idea ledger and change ledger). In each, replaces `the entry records the round number within the current count,` with `the route writes the round and the reach; the entry records`.

## Edit 17 · the templates

A template shows each value a command writes, marked as written by the command and described so that a reader can interpret it, never as work for the agent.

(a) `.openspec-kit/templates/change-ledger/review-disposition.md` and `.openspec-kit/templates/idea-ledger/review-disposition.md`:
- in the header comment, replace `round (the round number within the current count, and whether this run stopped at the limit)` with `round (written by the route: the round the kit counted, rule review.correction-routing; read it as this correction's place in the count, 1 after any owner turn)`; replace the reach description that starts `reach (the earliest layer any accepted line reaches:` up to its closing `)` with `reach (written by the route from the route taken: the earliest layer any accepted line reaches)`; and add, after the reach description, `authority (written by record-header: it points to this entry's Owner direction section, where the owner's words are)`;
- in the header block, replace `authority: <the owner's words it rests on, or none needed>` with `authority: the Owner direction section of this entry (written by record-header)`; replace the `reach:` line with `reach: <written by the route from the route taken>`; replace the `round:` line with `round: <n> (written by the route)`;
- remove the `## Round` heading and its paragraph.

(b) `.openspec-kit/templates/change-ledger/review.md` and `.openspec-kit/templates/idea-ledger/review.md`, section "Coverage and rigor": replace `The reviewed commit and the baseline.` with `The reviewed commit and the baseline lines are written by record-header for a gate review (review.planning, review.delivery); for a self-check, write the commit reviewed.`, and remove the sentence that starts `The round number within the current count:` to its end. In the change-ledger template, section "Isolation", replace its first sentence's lead `Whether this action's review steps ran isolated in review.worker` with `reviewer-dispatch writes the dispatch facts below (the reasons, the selection source, the selected, requested and reported pairs, the validation report); you write whether the steps ran isolated in review.worker`, and add at the end of the section: `When the owner asked for the review, their words.`

(c) The worked examples. In each review disposition entry named below: replace the `authority:` line with `authority: the Owner direction section of this entry`; replace the `round:` line with `round: 1`; remove the `## Round` heading, its paragraph and the blank line after it.
- `.openspec-kit/templates/examples/change-ledger/review-disposition.md`: the one entry (authority `none needed (…)`; round `1 of the current count; stopped at the limit: no`). It has no Owner direction section: add `## Owner direction`, a blank line and `none`, before `## Route`.
- `.openspec-kit/templates/examples/correction-run.md`: the first entry (authority `owner, 2026-12-04, "Before I accept: …"`; round `1 of the count opened by the owner's direction; …`). Add, before its `## Route`: `## Owner direction`, a blank line and `"Before I accept: the text export must keep the footnotes too, as endnotes. I export to text for my reviewer now." (owner, 2026-12-04)`.
- `.openspec-kit/templates/examples/execution-run.md`: the one review disposition entry (authority `none needed`). If it has no Owner direction section, add `## Owner direction`, a blank line and `none`, before its `## Route`.
- `.openspec-kit/templates/examples/completion-run.md`: the first entry; its Owner direction section already holds the owner's words, so nothing moves.
No other line of these files changes.

## Edit 18 · the trace tables

In `.openspec-kit/trace/table/actions.md`, section `review.dispose`, table "New text":
- remove the row whose New text starts `` `correction-reach`: "Pass the owner's decision as `--continue` ``;
- remove the row whose New text starts `` `verify-each-finding`: "When the Owner direction section quotes the owner's words ``;
- replace the row whose New text starts `` `correction-reach`: "`./osgk ledger-query rounds` gives the round within the current count `` with: `` | `correction-reach`: "When the route refuses at the round limit (`review.correction-routing`), stop for the owner with what is still blocking, the corrections tried with their evidence, the options and a recommendation. `./osgk ledger-query rounds` shows the round the next disposition would get, so ask at this stop without taking the route first." | The step cites the rule that owns the round and keeps only what the presiding agent does at the stop | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) | ``;
- remove the row whose New text starts `` `correction-reach`: "Only a disposition that routes a correction is a round ``.

In `.openspec-kit/trace/table/rules.md`, section `review.correction-routing`: the row `15.5` keeps its placement and its Why becomes `The paragraph is rewritten: the kit counts the rounds and any owner turn starts again at 1`, its Trace `change \`kit-breaking-defect-fixes\`, design decision 1 (tasks 12.2 to 12.6)`; in its table "New text", replace the two rows with one: `` | "The kit counts the rounds and writes each disposition's round; no agent counts or types it." and the paragraph "The limit stops for the owner" | Mechanical values are written by the command; the owner's turn, not their words, starts a new count | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) | ``.

In `.openspec-kit/trace/table/actions.md`, the two rows whose New text starts `` `read-plan`: "When the owner asked for an isolated or independent review `` (section `review.planning`) and `` `read-delivery`: "When the owner asked for an isolated or independent review `` (section `review.delivery`): the New text becomes the step label, a colon and Edit 15 (d)'s text in quotes; the Why becomes `The dispatch takes the agent's reading of the request as isolated or in-context, never the owner's words`; the Trace becomes `change \`kit-breaking-defect-fixes\`, design decision 1 (task 12.5)`.

Where the trace check (`node .openspec-kit/bin/check-all.mjs framework`) names another row that quotes text Edits 12 to 17 change, update that row the same way: the New text as it now stands, the Why in one line, the Trace naming design decision 1.

## Edit 19 · nothing else

After Edits 12 to 18, no other place in `framework.md` states the round count, its limit, the authority quote, or asks an agent for the round, the reviewed commit or the baseline. Task 12.6 proves it with the greps it names, including `grep -ci "round number" .openspec-kit/framework.md`, which prints 0 (today it finds five lines: 1337, 3597, 3645, 3647 and 5162, removed by Edits 15 (f), 16 (c), 15 (h), 16 (c) and 15 (c)).

## Edits 20 to 22 · after disposition 78

## Edit 20 · the worked examples and a code comment no longer show a typed round

Each sentence below is removed with the one space before it; nothing else on its line changes.
- `.openspec-kit/templates/examples/change-ledger-run.md`, lines with `Reviewed:` near lines 54, 97 and 324: the sentence `Round 1.`
- `.openspec-kit/templates/examples/change-ledger/review.md`, near line 27: the sentence `Round 1.`
- `.openspec-kit/templates/examples/idea-ledger/review.md` near line 25 and `.openspec-kit/templates/examples/idea-ledger-run.md` near line 32: the sentence `Round 1: the round came back complete, so no corrected line and no second round.`
- `.openspec-kit/templates/examples/correction-run.md`, near line 158: the sentence `Round 1 of the count entry 9 opened.`

`.openspec-kit/templates/examples/timeline.md`, near line 38: replace `(coverage: new or bounded, the round count)` with `(coverage: new or bounded)`.

`.openspec-kit/bin/action.mjs`, the comment above the change dispose route (near line 376): replace `disposeCheck (no-disposition, reach-mismatch,` with `disposeCheck (no-disposition,`.

## Edit 21 · command `record-header`, when it writes the commit lines

In the command's paragraph "In a session." (`.openspec-kit/framework.md`), replace `For a review entry of \`review.planning\` or \`review.delivery\` it writes the \`reviewed commit:\` and \`baseline:\` lines at the end of the body's Coverage and rigor section,` with `For a review entry of \`review.planning\` or \`review.delivery\` written with its body (\`--body-file\`), it writes the \`reviewed commit:\` and \`baseline:\` lines at the end of the body's Coverage and rigor section,`. At the end of the same sentence (after `replacing any such lines the body has.`), append: `Without the body, or without that section, it writes neither and says so.`

## Edit 22 · `.openspec-kit/docs/card-weight.md`, the raise is the owner's

In the paragraph above the limits table, replace `; this is a proposal for the owner to confirm at review.` with `, by the owner's choice.`
