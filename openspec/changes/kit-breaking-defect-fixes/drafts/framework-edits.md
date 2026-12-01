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

Replaces the bullet that starts `   - **The tests entry, before \`tasks done\`.**`.

With:

   - **The tests entry, before `tasks done`.** Before you run the delivery's tests, merge the qualified default branch into the change branch (`git merge <default>` in the worktree), so that a clash with another change's history shows now and not at completion; a conflict inside the design's files is resolved as delivery work, and one outside them is a blocked cause. Then, with the delivery staged, run the tests that cover what changed and write their `change-ledger` › evidence entry, naming the default commit merged, the tests run before the commit; the route refuses without it.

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
