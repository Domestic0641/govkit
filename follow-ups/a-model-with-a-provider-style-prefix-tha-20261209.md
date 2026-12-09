# A model with a provider-style prefix that the host does not offer is accepted by `paseo run` and fails only afterwards (status error), so the kit's start reports success

## Why it matters
`hasModel` is the only guard and a caller who skips it sees no refusal

## What was seen
live check, paseo run --model claude-bridge/no-such-model-xyz gave exit 0 and a session in status error

## Owner's words
none yet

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
- date: 2026-12-09
- session: 01a25892-7c2a-769f-982f-7a4750b69cc9
- authority: none needed
- base: c5e6331cc
- summary: A model with a provider-style prefix that the host does not offer is accepted by `paseo run` and fails only afterwards (status error), so the kit's start reports success
- for: new capability
- seen-in: general-hand-over
- project: none
- status: open
- note: open: Yes and keep the follow ups
