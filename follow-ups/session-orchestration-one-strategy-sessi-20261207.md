# Session orchestration: one strategy session per project on the default branch, one planner session per change in that change's own workspace with all its sessions, a planner that hands work on without blocking and is woken by the worker's return, and finished worker sessions closed

## Why it matters
The owner needs to know where to go to do work, wants to chat with the planner while workers run, had about 20 sessions left open in one change's workspace, and wants the minimum required model at each phase

## What was seen
The owner's request during planning of the change profiles, 2026-12-07: the planning session sits in the main workspace while its workers sit in the change's; the planner waits for each worker; worker sessions stay open

## Owner's words
"agree with doing session orchestration as a next follow on item."

## Possible approach
Take up together the open follow-ups on the one-way hand-over to a planner, one workspace per change, a worker returning to the planner by itself, the planning session moved to the change's workspace, and the capability for strategy. The change profiles builds the one-way hand-on of planning; this builds on it

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a251a3-e522-769a-8c3d-d91576811339
- authority: agree with doing session orchestration as a next follow on item.
- base: fb10024f2
- summary: Session orchestration: one strategy session per project on the default branch, one planner session per change in that change's own workspace with all its sessions, a planner that hands work on without blocking and is woken by the worker's return, and finished worker sessions closed
- for: new capability
- seen-in: profiles
- project: none
- status: taken
- note: taken: sessions-run-themselves (the owner said: Appprbe)
