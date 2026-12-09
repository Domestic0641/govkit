# tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none

## Why it matters
before() sets GOVKIT_PASEO_CLI to a fake Paseo script without clearing GOVKIT_LAUNCHER, so worker() refuses no-paseo whenever the suite runs under GOVKIT_LAUNCHER=none

## What was seen
tests/govkit/move-from-old-kit.test.mjs:162,452-454 during antigravity-paseo-support delivery check

## Owner's words
"1"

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
- date: 2026-12-09
- session: unknown
- authority: 1
- base: f4754704e
- summary: tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none
- for: sessions
- seen-in: antigravity-paseo-support
- project: none
- status: open
- note:
