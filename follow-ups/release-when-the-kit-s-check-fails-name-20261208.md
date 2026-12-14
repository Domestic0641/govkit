# release: when the kit's check fails, name the failing tests instead of printing only the end of the log

## Why it matters
A release on 2026-12-08 refused with 1 of 740 tests failing, but the failing test could not be identified: only the tail of the test output was shown and no log was kept. A full run straight after passed, so it was probably a timing flake under host load. It could not be confirmed.

## What was seen
bin/govkit release patch output: 'check-failed (stop) ... # fail 1' with no 'not ok' line visible; the delivery check already keeps every 'not ok' line

## Owner's words
"yes"

## Possible approach
Reuse the delivery check's handling of failed output (keep every 'not ok' line with its first lines) in the release's check-failed message, or save the full log to a file and name its path

## Not checked
Which test failed; whether other commands that run the project's check have the same gap

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-08
- session: 01a25756-b737-75b0-a671-0b74c98d6c11
- authority: yes
- base: cfa6b6118
- summary: release: when the kit's check fails, name the failing tests instead of printing only the end of the log
- for: distribution
- seen-in: direct work
- project: none
- status: merged
- note: merged: show-all-failing-test-names-in-the-mecha-20261214 (the owner said: Yes)
