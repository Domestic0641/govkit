# An update skips a project whose main checkout has a running agent, not only a change with one

## Why it matters
A session working from a project's main checkout would have the kit switched under it mid-action by a sweep

## What was seen
Planning projects-stay-current: the update skips a change only when Paseo shows an agent running in that change's worktree

## Owner's words
none yet

## Possible approach
Treat a running Paseo agent whose folder is the project's main checkout as 'not ready', skip the project and report it

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-06
- session: 01a24b90-4433-75f5-a543-2b5968bbb48c
- authority: none needed
- base: d052768de
- summary: An update skips a project whose main checkout has a running agent, not only a change with one
- for: distribution
- seen-in: projects-stay-current
- status: open
- note: open: Yes to all
