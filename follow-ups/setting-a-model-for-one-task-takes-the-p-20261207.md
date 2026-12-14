# Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words

## Why it matters
Four models set calls in levels carried the planner's sentences as owner words; the kit gives no other way to pick a model for one task

## What was seen
govkit/audit/levels-change-review-20261207.md, finding 1; planner session 01a242a3 at 14:20, 14:40, 15:47, 15:58

## Owner's words
"approve follow ups. [to: filing seven follow-ups from the levels review, with the owner's words]"

## Possible approach
none

## Not checked
none

## Merged from a-model-named-for-one-hand-over-is-recor-20261206
A model named for one hand-over is recorded without the owner's words
### Why it matters
only the owner chooses a model, and `--model` on a hand-over can be passed by an agent on its own with nothing but the level "hand-over" to show for it; the change's choice already requires the words

### What was seen
plan model-selection, "One hand-over" and task 2.1; `govkit/needs.md` A11

### Owner's words
none yet

### Possible approach
none

### Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a251d8-c7cb-76d1-a4d1-a67b15e537ea
- authority: approve follow ups. [to: filing seven follow-ups from the levels review, with the owner's words]
- base: fb10024f2
- summary: Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words
- for: model-selection
- seen-in: levels
- project: none
- status: open
- note:
