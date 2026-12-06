# A task's Proof cannot plainly name a test file the task creates

## Why it matters
The plan check refuses 'node --test tests/x.test.mjs' when the file is new; reworded to pass, the mechanical check ran bare 'node --test' over the whole repository, timed out twice (4 minutes), raised two false flags and cost a correction round.

## What was seen
plan install-and-upgrade, tasks 1 and 2, delivery review finding 7.1

## Owner's words
none yet

## Possible approach
Accept in a Proof any path the same task marks 'new:'; and refuse a Proof whose command names no file when the task creates a test file.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-06
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: none needed
- base: ed1cae8f3
- summary: A task's Proof cannot plainly name a test file the task creates
- for: planning
- seen-in: install-and-upgrade
- status: done
- note: done: A direct
