# After completion, the done planner cannot hand a new request's research or planning: Paseo starts the worker in the removed change folder, not the main folder

## Why it matters
The owner asked the done planner to start the next item; govkit hand --unit research and --unit planning both failed with launch-failed (session started in .govkit/worktrees/<change>)

## What was seen
arbor-docs-library, ocr-quality-assessment, 2026-12-09, after capture-priority-documents completed

## Owner's words
none yet

## Possible approach
Pass the main workspace explicitly when the caller's workspace is a change folder, or have completion tell the planner that new requests go to a main session

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a25799-613f-740c-a304-1ae0083ae1e9
- authority: none needed
- base: f6d63824d
- summary: After completion, the done planner cannot hand a new request's research or planning: Paseo starts the worker in the removed change folder, not the main folder
- for: new capability
- seen-in: direct work
- project: arbor-docs-library
- status: taken
- note: taken: completed-session-starts-planning (the owner said: i approve this. use deepseek provider but sounds good.)
