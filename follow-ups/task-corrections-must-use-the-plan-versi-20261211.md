# Task corrections must use the plan version the owner approved

## Why it matters
A review-first plan corrected before approval rejects later task-only corrections as a change to Meaning, blocking execution.

## What was seen
On completed-session-starts-planning, corrected --check refused meaning-changed after only the Tests section and a fixture task changed. approvedMeaning in govkit/bin/lib/action.mjs compares against the latest plan written commit rather than the approved corrected version.

## Owner's words
"Ok fix it"

## Possible approach
Use the approved Meaning as the comparison baseline without weakening review or actual Meaning change checks; regress review-first correction, approval, then task-only correction.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-11
- session: 01a26348-b17a-77d0-af2d-808ae800db0c
- authority: Ok fix it
- base: 4c0601d07
- summary: Task corrections must use the plan version the owner approved
- for: owner-approvals
- seen-in: completed-session-starts-planning
- project: none
- status: taken
- note: taken: approval-comparison-defect (the owner said: Yes)
