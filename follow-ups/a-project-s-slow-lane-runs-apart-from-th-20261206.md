# A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up

## Why it matters
The testing standard keeps large and long tests in a slow lane that agents never run, apart from the everyday run, but nothing in govkit starts a slow-lane run, sends it to the laptop or records its result; this kit's own merge check takes about 5 minutes, over what the standard calls short.

## What was seen
govkit/standards/testing.md (Large tests, Growing, the slow-lane record in testing-guide.md); this repository's check took 4 min 39 s and then over 300 s; test-offload's suite takes about 7 minutes and has no merge check.

## Owner's words
"Ok to all 3"

## Possible approach
Measure this kit's check and let the owner decide which tests move to the slow lane; then a way to start the slow lane asynchronously on the laptop and record commit, result, duration and machine.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-06
- session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
- authority: Ok to all 3
- base: 192a87814
- summary: A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up
- for: execution
- seen-in: move-from-old-kit
- status: open
- note:
