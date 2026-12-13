# Guard disposable trial starts against an inherited Paseo workspace

## Why it matters
A trial launch requested the fixture cwd but reused the caller workspace; the model made read-only calls in the change worktree before it was stopped.

## What was seen
Rules-trimmed installed-kit trial setup: launch output named the existing workspace and the wrong cwd; the shell carried PASEO_WORKSPACE_ID.

## Owner's words
none yet

## Possible approach
Strip inherited workspace/session context, explicitly create and select a fixture-only workspace, and verify launch cwd before sending the trial request.

## Not checked
An explicit fresh workspace or a fixture-only command-line launcher was not tried; setup fixes were exhausted.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-12
- session: 01a26834-3f67-7690-88f7-9a5236cc1c47
- authority: none needed
- base: dff660460
- summary: Guard disposable trial starts against an inherited Paseo workspace
- for: sessions
- seen-in: rules-trimmed
- project: none
- status: taken
- note: taken: live-convergence-proof (the owner said: Yes)
