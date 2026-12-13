# parseParts in govkit/bin/lib/plan.mjs treats backticked CLI commands in Parts affected as repository folder paths

## Why it matters
splitting backticked phrases like "govkit rule ratings" after "used by:" on whitespace adds "govkit" as an affected part so inParts silently matches every file under govkit/ and defeats unlisted-file checks in checkPlanRefs

## What was seen
plans/planning-redesign/plan.md line 31 ("govkit rule ratings") allowed Task 3.3 to modify govkit/bin/lib/records.mjs without listing it in Parts affected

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
- date: 2026-12-10
- session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
- authority: none needed
- base: 1d0462190
- summary: parseParts in govkit/bin/lib/plan.mjs treats backticked CLI commands in Parts affected as repository folder paths
- for: planning
- seen-in: planning-redesign
- project: none
- status: taken
- note: taken: simple-revision-no-extra-stop (the owner said: Yes)
