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
- status: open
- note:
