# The execution policy's planner wake (`executionPolicy().notify` in `lib/loop.mjs`) tells the session the loop process itself runs in, not the session that started the loop, so a loop hosted in a Paseo terminal or a detached process records a failed notice and wakes nobody

## Why it matters
the record's notify is what the plan promises as the one planner wake

## What was seen
`govkit loop run` in this worktree recorded `notified` with no planner session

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
- session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
- authority: none needed
- base: 6d249dab2
- summary: The execution policy's planner wake (`executionPolicy().notify` in `lib/loop.mjs`) tells the session the loop process itself runs in, not the session that started the loop, so a loop hosted in a Paseo terminal or a detached process records a failed notice and wakes nobody
- for: new capability
- seen-in: mechanical-execution-loop
- project: none
- status: dropped
- note: dropped: Yes (already fixed in Task 7)
