# Windows change approval does not recognise govkit changes

## Why it matters
The host rules say Windows access is granted once per change branch, but the Pi approval extension needs openspec/changes/<name>/; govkit plans live in plans/<name>/, so every govkit session is asked again

## What was seen
Moving paseo-remote-exec to govkit, 2026-12-07

## Owner's words
"Yes (to the five kit follow-ups)"

## Possible approach
Fixed in paseo-remote-exec (its follow-up make-change-approval-recognise-a-govkit-20261207); until then, say so in the kit's text where Windows approval is described

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a250bb-c16e-7446-8102-8c8fc67028f1
- authority: Yes (to the five kit follow-ups)
- base: 22e2ec6d6
- summary: Windows change approval does not recognise govkit changes
- for: distribution
- seen-in: direct work
- project: none
- status: open
- note:
