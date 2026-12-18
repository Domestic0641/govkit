# Close non-filed/partly-done/blocked loop worker sessions and prior blocked loop terminals automatically

## Why it matters
hand.mjs only calls closeWorker inside fileLoopEvidence when a loop task passes and is filed; partly-done or blocked loop attempts and prior blocked loop terminals stay open as orphaned sessions in Paseo.

## What was seen
mechanical-gates-and-advance loop runs (Tasks 3-6 partly-done/blocked attempts left unclosed sessions; govkit/bin/lib/hand.mjs:836-863, govkit/bin/lib/loop.mjs)

## Owner's words
"why is the execution sessions not getting cleaned. thats a kit defect. Yes"

## Possible approach
Close/archive finished loop worker sessions on partly-done, blocked, or failed returns (not only on filed passes) and clean up prior blocked loop terminals when starting a new loop run.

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
- authority: why is the execution sessions not getting cleaned. thats a kit defect. Yes
- base: 96aafd14e
- summary: Close non-filed/partly-done/blocked loop worker sessions and prior blocked loop terminals automatically
- for: sessions
- seen-in: mechanical-gates-and-advance
- project: none
- raised-by: owner
- status: taken
- note: taken: loop-hygiene-and-lean-packets (the owner said: yes)
