# Retry cleanup of verification storage kept for an active check once its stop is known

## Why it matters
it is right not to remove possibly live storage, but clearing a wake-up and reporting retention do not arrange a later cleanup

## What was seen
`govkit/bin/lib/complete.mjs` `removeChange` and `govkit/bin/lib/verification-run.mjs` `forget`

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
- date: 2026-12-13
- session: cec6751a-6686-4472-ae2a-bb8123845ce7
- authority: none needed
- base: 6e238a99a
- summary: Retry cleanup of verification storage kept for an active check once its stop is known
- for: completion
- seen-in: convergence-hardening
- project: none
- status: taken
- note: taken: delivery-check-coordination (the owner said: Yes)
