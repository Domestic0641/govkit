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
