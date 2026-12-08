# `finish` skips a moved path when `existsSync` is false, which follows symlinks, so a tracked dangling symlink in the old folders would not be force-added and the move would stop with history-changed instead of carrying it

## Why it matters
the comparison then names an ignore or line-ending rule that is not the cause

## What was seen
move.mjs finish, the `forced` filter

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
- date: 2026-12-08
- session: 01a253d9-deb3-7229-aeb3-acea6359ccb8
- authority: none needed
- base: b1dcc13b5
- summary: `finish` skips a moved path when `existsSync` is false, which follows symlinks, so a tracked dangling symlink in the old folders would not be force-added and the move would stop with history-changed instead of carrying it
- for: distribution
- seen-in: move-keeps-ignored-files
- project: none
- status: dropped
- note: dropped: no
