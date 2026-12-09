# Count a removal's words the same way as a file's (or drop `>` quote markers from both), so a removed quoted block does not leave the planned-after count slightly too high

## Why it matters
the two counts disagree by one word per quoted line removed

## What was seen
text-size.mjs `proofSizes` counts removals on `squash(cut).text` but files with `wordsOf(raw)`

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
- date: 2026-12-09
- session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
- authority: none needed
- base: ea830de02
- summary: Count a removal's words the same way as a file's (or drop `>` quote markers from both), so a removed quoted block does not leave the planned-after count slightly too high
- for: kit-text
- seen-in: kit-text-changes-show-proof
- project: none
- status: open
- note: open: Yes
