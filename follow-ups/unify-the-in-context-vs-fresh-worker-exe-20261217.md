# Unify the in-context vs fresh-worker execution rule in one place (gates.yaml Gate 5) and use it consistently

## Why it matters
In-context vs fresh-worker execution is currently described in both always.md prose and gates.yaml Gate 5, and delivery-review remediation does not go through the same single rule. Keep one authoritative rule in gates.yaml Gate 5 and apply it consistently to initial execution and delivery remediation.

## What was seen
Owner pointed out during mechanical-gates-and-advance delivery repair that two separate rules were in play and asked for one single rule used consistently

## Owner's words
"there should be only one rule: the rule for determining whether the task is executed in context or in a fresh context by a worker. That rule should exist in one place only, and it should be used consistently."

## Possible approach
none

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-17
- session: 903bbf9a-b599-4173-a11b-7296a1211999
- authority: there should be only one rule: the rule for determining whether the task is executed in context or in a fresh context by a worker. That rule should exist in one place only, and it should be used consistently.
- base: a03a45bae
- summary: Unify the in-context vs fresh-worker execution rule in one place (gates.yaml Gate 5) and use it consistently
- for: proportion
- seen-in: mechanical-gates-and-advance
- project: none
- raised-by: owner
- status: done
- note: done: approve ALL (delivered in unified-planner-and-fast-execution)
