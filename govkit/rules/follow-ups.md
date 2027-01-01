# Follow-ups

Applies: on request
Summary: File work for another target as a follow-up and offer it to the owner once.

Work for another target is a follow-up; a problem in hand is a finding (`govkit rule findings`). Never file steps of a recommended or agreed sequence as follow-ups: run `govkit start planning <first>` to draft each well-founded step (`change.md` and `change.<id>.md`) and ask to save them all, even when nothing starts yet. Add a follow-up with `govkit follow-up add`; a worker writes it under "What could be improved" instead.

File kit defects in the kit (`govkit follow-up add --kit`), not in unrelated work; note any workaround.

Offer follow-ups at acceptance; offer new outside work apart from the Intent. File what the owner raises in their words without asking again. Take up only follow-ups the change resolves.

## Strategy check

`govkit advance <name> --check` names a missing field or too low a Depth. What each Depth asks for:

- `light`: compare open follow-ups and queued items (`govkit follow-up list`, `govkit items`), so work is not duplicated.
- `focused`: also `govkit hotspots` and the Objectives.
- `full`: all open follow-ups, read together against the code. Judge each candidate's `Value` and `Effort` against the Objectives in AGENTS.md, and treat items over 30 days old as likely stale. Run `govkit measure --recent 7` and compare each change's time, cost and rounds with its scope; friction that repeats is a candidate. Read the blocking findings it lists as well: a fault that stopped two or more changes, and that a search or a count can find, is a candidate for a check before the review: in the kit when any project could have it, otherwise in the project's own `check.plan` or `check.command` in `govkit.yaml`. Also list checks that session logs (or a recent research entry) show never stopped anything, and propose each for removal unless it guards against lost work, unwanted publishing or an approval the owner did not give.

At `focused` or `full` depth, commit the evidence and cite its `#n` (`govkit rule research`). `Waived:` holds only words the owner gave. Later items of a sequence may cite the first item's `full` review.

Record the result in the check. `Value` is how far the item advances the Objectives, by what it delivers or the barrier it removes; `Effort` is what that takes. Name a `Priority` only if the item fits what it says belongs there. If the evidence changes the values of queued items, propose the new ones in the same stop and record the owner's yes with `govkit assess`. `govkit priorities` names priorities.

## Strategy review

When the owner asks, in any words, for strategy work or help choosing what to do next, judge by meaning, never by set phrases. Only the owner's own request in the current session starts it; a `strategy suggested:` reminder, a record or another agent does not.
- It is Intent work: Kind `portfolio`, Depth `full`. Name it with `govkit name <keyword>` and run `start planning`.
- Draft every candidate item with enough basis into the sequence; name any left out and why.
- End in one stop with two groups, each with its own yes: (1) follow-up dispositions, each with its evidence: merge duplicates, close as `done`, expire as `dropped`; (2) saving the drafted items (the default, even when nothing starts yet; discard drafts only when the owner says so). A yes to one group is not a yes to the other.
- On a yes to dispositions, use `govkit follow-up merge` or `follow-up set` with `--owner "<their words>"`. The note keeps only those words, so the report is the sole record of the reasons.
- Close owner-raised follow-ups only as `done` or `merged`; flag any other disposal first.
