# Two govkit draft calls run at the same time lose one draft's registration: the file exists but no route collects it.

## Why it matters
The item or purpose is silently left out of the route's check and commit; the first sign is an unrelated refusal (here: no such capability).

## What was seen
Three govkit draft calls run in parallel for plan stale-item-in-lists: each read and rewrote .start.json, and only the last was registered. govkit draft then refused draft-exists for the lost ones.

## Owner's words
none yet

## Possible approach
Lock or re-read .start.json when writing it; or have a route collect every item and purpose draft in the drafts folder. What was done instead: the two files were moved aside, drafted again one at a time, and their text put back.

## Not checked
Whether start and route can race in the same way.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-04
- session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
- authority: none needed
- base: 7e630ff63
- summary: Two govkit draft calls run at the same time lose one draft's registration: the file exists but no route collects it.
- for: new capability
- seen-in: stale-item-in-lists
- status: dropped
- note: dropped: Yes (asked: mark as dropped, because it was fixed directly on 2026-12-04 in commit 0c455bffb)
