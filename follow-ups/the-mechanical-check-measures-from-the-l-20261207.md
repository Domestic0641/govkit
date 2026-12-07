# The mechanical check measures from the last passed plan review even when the code was built before it (here a re-review after a finding on step 8.7). It then reports 2 files changed and lists 30 changed files as "named by a step, and not changed"

## Why it matters
a reviewer who trusts the check's size and lists would miss nearly the whole delivery, and the size also decides when the delivery gets a fresh reviewer

## What was seen
the check's "Since the plan review passed (34fd53770)" against `git diff --stat ee6aa1001 6f0347779` (36 files); the code is in 5ef7a883d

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
- date: 2026-12-07
- session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
- authority: none needed
- base: 6f0347779
- summary: The mechanical check measures from the last passed plan review even when the code was built before it (here a re-review after a finding on step 8.7). It then reports 2 files changed and lists 30 changed files as "named by a step, and not changed"
- for: review
- seen-in: profiles
- project: none
- status: open
- note: open: yes [to: accept and merge, keep the eleven follow-ups open, and remove the host's four role lines after the merge]
