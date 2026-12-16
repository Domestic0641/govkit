# Ensure planners use govkit hand --unit research instead of host-native invoke_subagent for governed research passes

## Why it matters
During fast-test-suite-under-2m, the planner invoked Antigravity's native research subagent instead of routing to planning and using govkit hand --unit research, bypassing govkit's research ledger and worker hand-over.

## What was seen
fast-test-suite-under-2m execution session 65ad9f1c-3cea-4688-9065-b791f6d95033

## Owner's words
"Follow up - antigravity invoked its own subagent instead of using govkit research workflow"

## Possible approach
none

## Not checked
none

## Merged from main-session-did-not-use-govkit-planning-20261214
Main session did not use govkit planning and research hand-over for audit leading to proposed items
### Why it matters
The owner had to prompt the session to use govkit planning after it ran a standalone audit with native subagents instead of starting through govkit planning/research

### What was seen
During execution-loop-fixes intake, the session classified the diagnostic audit as read-only and used native research subagents instead of govkit start planning and govkit hand --unit research

### Owner's words
"It’s a follow up in itself that you are apparently not following govkit planning as part of this session"

### Possible approach
none

### Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-15
- session: 65ad9f1c-3cea-4688-9065-b791f6d95033
- authority: Follow up - antigravity invoked its own subagent instead of using govkit research workflow
- base: 22762cf79
- summary: Ensure planners use govkit hand --unit research instead of host-native invoke_subagent for governed research passes
- for: research
- seen-in: fast-test-suite-under-2m
- project: none
- raised-by: owner
- status: taken
- note: taken: unified-planner-and-fast-execution (the owner said: Yes)
