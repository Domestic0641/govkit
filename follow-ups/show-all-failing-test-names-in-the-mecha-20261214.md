# Show all failing test names in the mechanical check output instead of truncating to the tail

## Why it matters
Truncating project-check output to the tail hides earlier failures and forces multiple 7-minute full-suite rounds to discover them one at a time

## What was seen
delivery-check-coordination runs 0001-bcd9f6c8 and 0002-b1f5ac9b each showed only one failing test

## Owner's words
none yet

## Possible approach
none

## Not checked
none

## Merged from release-when-the-kit-s-check-fails-name-20261208
release: when the kit's check fails, name the failing tests instead of printing only the end of the log
### Why it matters
A release on 2026-12-08 refused with 1 of 740 tests failing, but the failing test could not be identified: only the tail of the test output was shown and no log was kept. A full run straight after passed, so it was probably a timing flake under host load. It could not be confirmed.

### What was seen
bin/govkit release patch output: 'check-failed (stop) ... # fail 1' with no 'not ok' line visible; the delivery check already keeps every 'not ok' line

### Owner's words
"yes"

### Possible approach
Reuse the delivery check's handling of failed output (keep every 'not ok' line with its first lines) in the release's check-failed message, or save the full log to a file and name its path

### Not checked
Which test failed; whether other commands that run the project's check have the same gap

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-14
- session: 6fbd2b90-8523-4586-9329-f04b3040259d
- authority: none needed
- base: 0a54853ec
- summary: Show all failing test names in the mechanical check output instead of truncating to the tail
- for: review
- seen-in: delivery-check-coordination
- project: none
- raised-by: agent
- status: taken
- note: taken: all-failing-tests-visible (the owner said: for the second item, as part of the planning will want comprehesnvie resarch not only into coding/architectural/design best practices and test driven development best practices but also agentic frameworks and how they ensure that agents align, review plans and implmentation with these standards. need to find a lightweight, minimum viable solution to ensure that all future projects hosted osgk are developed in a manner that doesnt result in this type of failures. also need research into the dagster etl project which has a much worse probelm in this regard and invetigate what contributed to that, what the probelms are and how govkit could prvent something like that happening in the future. YES)
