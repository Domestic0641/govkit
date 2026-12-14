# The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads

## Why it matters
A four-line change to govkit.yaml and AGENTS.md ran the whole suite for 231 s; no test file reads either, and the task's one-line proof was the real check

## What was seen
plan intake-setting, delivery review, 2026-12-07; a search of tests/govkit for the repository's own govkit.yaml and the AGENTS.md sentence

## Owner's words
"yes [to: file both follow-ups: narrow or skip the project check for changes no test reads, and let the planner review its own small simple delivery without asking]"

## Possible approach
Tests by changed path, which tests/TESTING.md marks as not yet proven; start with the case where no test reads any changed file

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
- authority: yes [to: file both follow-ups: narrow or skip the project check for changes no test reads, and let the planner review its own small simple delivery without asking]
- base: 02dc75492
- summary: The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads
- for: review
- seen-in: intake-setting
- project: none
- status: taken
- note: taken: delivery-check-coordination (the owner said: Yes)
