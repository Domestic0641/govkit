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

(a) In idea.propose-sequence, after the sentence `   - **Keep each item short:** enough to understand what it will do, never its proposal, requirements, design or tasks.`, insert: `Give each item a \`done-items:\` line naming, by number, the intent's done items that this item delivers.`

(b) In the record description "Sequence entry." (the paragraph that starts `Sequence entry. Written only when the work is a sequence`), after the sentence that ends `the primary real-use scenario that will show the result works.`, insert: `Its \`done-items:\` line names the intent's done items the item delivers; plan readiness for the item's change asks only for those, and an item without the line asks for all of them.`

(c) In change.write's readiness checks, replace `(4) every numbered done item of the intent named by a task's` with `(4) every numbered done item of the intent (for a sequence item with a \`done-items:\` line, every one that line names) named by a task's`.

## Edits 8 to 11 · the computed round count (disposition 49, revised decision 1)

These edits replace the text Edits 1 and 2 put in place, and the sentences around it that described the old count. Each is a complete replacement of the text quoted under "Replaces". Rule `recovery.bounded` ("Review rounds have their own limit: two correction rounds run unattended, and on the third `review.dispose` stops for the owner") stays as it is: it is still true and points to the rule that owns the count.

## Edit 8 · review.dispose, step `correction-reach`, bullet "The round"

Replaces the whole bullet that starts `   - **The round.** The round: two correction rounds run unattended within one count;` (the text Edit 1 wrote).

With:

   - **The round.** The kit computes the round; never count it or type it. Only a disposition that routes a correction is a round: one taken by `blocked` or `resume` is not. The next disposition is round 1 when the owner has written any message in any session of the target since the previous counted disposition was committed, whatever the message said; otherwise it is that disposition's round plus 1. `./osgk ledger-query rounds` gives the round the next disposition would get. Rounds 1 and 2 run unattended. When it would be round 3, the route routes nothing and stops for the owner with what is still blocking, the corrections tried with their evidence, the options and a recommendation. The owner's reply starts a new count: then do what the reply says, and when that is another round, take the route again with no extra option. The route writes the round into the entry's `round:` line when it commits.

## Edit 9 · rule review.correction-routing, paragraphs "The round count" and "The limit stops for the owner"

Replaces both paragraphs, from `**The round count.** Owner direction (a review request,` to the end of the paragraph that starts `**The limit stops for the owner.**`.

With:

**The round count.** The kit computes the round count; no agent counts or types it. Only a disposition that routes a correction is a round: one taken by `blocked` or `resume` is not. Any owner message in any session of the target, its idea or a session they started, written after the previous counted disposition was committed, starts a new count at 1, whatever the owner wrote and wherever the target is in its lifecycle. A message the kit sends or relays is not an owner message. Otherwise the count runs on across both ledgers, baselines and sessions. When no session record can be read, no owner message is found and the count runs on.

**The limit stops for the owner.** Two correction rounds run unattended: the first correction and its first return. On the third, `review.dispose` routes nothing and stops for the owner. The owner's reply starts a new count, and what the agent does next follows what the owner said: another round, or the owner's own decisions on the open findings.

## Edit 10 · fact `review.round-count` and command `ledger-query`

(a) In fact `review.round-count`, replaces the Definition `The correction round within the current count, across both ledgers.` with:

The round the next correction disposition of the target would get, computed from its committed dispositions and the owner messages in its sessions (`review.correction-routing`, "The round count").

(b) In command `ledger-query`, "The queries", replaces the bullet that starts `- \`rounds\`: the review round within the current count` with:

- `rounds`: the round the next review disposition would get, the previous counted disposition it follows, and whether an owner message since that disposition started a new count (`review.correction-routing`, "The round count").

## Edit 11 · the review and disposition templates

(a) In `.openspec-kit/templates/change-ledger/review-disposition.md` and `.openspec-kit/templates/idea-ledger/review-disposition.md`, in the header comment, replaces `round (the round number within the current count, and whether this run stopped at the limit)` with `round (written by the route, never by the agent: the round the kit computed, and whether an owner reply at the limit started the count)`; and replaces the instruction paragraph under `## Round` with:

The route writes the round. Write here only what is worth keeping for a reader: when an owner reply at the limit started this count, what the owner decided. Otherwise write "computed by the route".

(b) In `.openspec-kit/templates/change-ledger/review.md`, replaces the sentence that starts `The round number within the current count: round 1 opens a count,` (to the end of that sentence, `which a plan review entered for a delivery finding carries.`) with `The round as \`./osgk ledger-query rounds\` reports it; the kit computes it (rule review.correction-routing, "The round count").`; in `.openspec-kit/templates/idea-ledger/review.md`, replaces the sentence that starts `The round number within the current count: round 1 opens a count,` (to `owner direction starts a new count at 1.`) with the same sentence.
