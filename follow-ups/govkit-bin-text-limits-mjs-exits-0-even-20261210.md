# govkit/bin/text-limits.mjs exits 0 even when kit-text entries are over, under, missing, or stale

## Why it matters
commands used as task proofs or manual checks appear to pass when a card or file exceeds its byte limit in govkit/text-limits.txt

## What was seen
govkit/bin/text-limits.mjs lines 11 and 21-25 print sizes without checking isClean(r) or setting a non-zero exit code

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
- date: 2026-12-10
- session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
- authority: none needed
- base: 1d0462190
- summary: govkit/bin/text-limits.mjs exits 0 even when kit-text entries are over, under, missing, or stale
- for: kit-text
- seen-in: planning-redesign
- project: none
- status: merged
- note: merged: add-a-check-mode-to-govkit-bin-text-limi-20261215 (the owner said: yes)
