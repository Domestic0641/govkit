# `check-lock.mjs`'s `treeState` and `stopOwnedTree` report a killed group as live while the caller blocks in `Atomics.wait` and cannot reap its own child

## Why it matters
any future caller that trusts their verdict will never confirm a stop it caused itself

## What was seen
the confirmed-stop failure of the new process-reference case before `groupState`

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
- date: 2026-12-14
- session: 6fbd2b90-8523-4586-9329-f04b3040259d
- authority: none needed
- base: 99cb38cc3
- summary: `check-lock.mjs`'s `treeState` and `stopOwnedTree` report a killed group as live while the caller blocks in `Atomics.wait` and cannot reap its own child
- for: sessions
- seen-in: delivery-check-coordination
- project: none
- raised-by: agent
- status: done
- note: done: Yes any of the follow ups that were addressed directly
