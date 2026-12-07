# Small faults in what cards, templates and commands print are fixed

## Why
Trial runs and log reviews found small faults in what the kit prints: a broken sentence on the planning card, lines that are noise or name a plan that does not exist, messages that leave out the next step, and two stale texts. Each cost an agent a wrong reading or extra commands.

## Contributes to
- planning: the planning card, the plan template and the rating command say what is true and what to do next, so an agent on the simple path is not refused or misled.
- records: what the kit fills into an evidence entry and into the report of simple work is accepted as written and reads once.
- Objective: Cost: an agent spends fewer commands and retries on each change. Owner's time: fewer wrong readings for the owner to catch.

## What changes
- The planning card prints whole and in its place the instruction to put offered follow-ups to the owner at the first ask. A step that is due prints without its condition line, and the line naming the steps left out names the first look when no plan exists yet.
- For simple work the plan draft's task says it is done by a worker, and the template's guidance says simple work is never done in the planning session.
- The rating command says to start planning again when the first look makes the work simple.
- Naming an item that is drafted and not yet submitted is refused with the words that it must be submitted first.
- The summary the kit writes for a task's evidence holds no angle brackets, so it is not refused as unfilled; the report of simple work names each task once; this repository's rules no longer give a count of the capabilities.

## Why this is the least
Each fix changes one printed text or one prefilled line, at the place that prints it. Anything less leaves a fault that was seen in a real run.

## You will see
- The planning card for a new request shows the follow-ups instruction as part of the ask of its first stop, and no step shows a condition line once the ratings are known.
- The report at the end of this change names each task once.

## Not included
- Anchors for middle and high in the ratings rule, the meaning steps printing only after the change is open, and the purpose approval on a fresh install: each needs a decision of the owner's first, and stays an open follow-up.
- A check of a card step's options against its ask: the mismatch it named is already corrected, and such a check could only compare wording.
- The notice printed twelve times: the command prints it once for each run, on its normal output; the twelve were twelve runs.
- A word from the rating command that the ask must be checked again after a rating changes: it already says so.
- The reviewer line of the ratings rule, already rewritten by the profiles change; and the words "at any level" in the review requirement, which still hold for plans from before the ratings.

## Depends on
none

## Capability: planning
No requirement changes: the item corrects texts the card, the template and two commands print; what planning must guarantee stays as it is.

## Capability: records
No requirement changes: the item corrects a line the kit fills in and a line of the report; what a record must hold stays as it is.

## Follow-ups taken up
- the-planning-card-s-also-at-this-stop-li-20261207
- the-when-line-prints-under-a-step-on-the-20261207
- the-card-line-not-due-for-this-work-left-20261207
- the-agent-writes-a-placeholder-looking-s-20261207
- on-the-simple-path-the-plan-draft-s-task-20261207
- stale-texts-after-levels-the-where-here-20261207
- two-small-faults-from-the-fourth-scratch-20261207
- govkit-level-could-say-when-a-first-look-20261207

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-07
- session: 01a252d7-566e-703e-9dd1-8a58d1ad8e66
- authority: Yes to all
- base: e86f4b1b0000090f012eb14eec4c035b0504a24f
- summary: Small faults in what cards, templates and commands print are fixed
- status: wanted
- note:
