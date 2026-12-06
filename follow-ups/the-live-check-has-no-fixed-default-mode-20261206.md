# The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour

## Why it matters
A fixed live-check model (today DeepSeek Flash at low) does not test the behaviour on the model that actually runs it

## What was seen
The kit's config/model-roles.yaml gives live-check a fixed default; the owner set the host's models on 2026-12-06 and asked for this instead

## Owner's words
"Live check default should go away it shoukd be based on what is being tested and what model has been or will be sued for that behaviour; B: record it as an open follow-up and plan it later"

## Possible approach
First find what a live check is meant to test and how the model used for that behaviour can be found (the role's resolved model, a hand record, or the plan)

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-06
- session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
- authority: Live check default should go away it shoukd be based on what is being tested and what model has been or will be sued for that behaviour; B: record it as an open follow-up and plan it later
- base: b34922bd8
- summary: The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour
- for: model-selection
- seen-in: direct work
- project: none
- status: open
- note:
