# A follow-up can be merged into another: it gets a disposition saying where it went, and the kept one carries what it added

## Why it matters
There is no way to merge follow-ups safely. On 2026-12-07 ten duplicates were closed as 'done' with a note naming the one kept; 'done' is untrue for them, the kept follow-up cannot be edited to take what the merged one added, and that detail now lives only in an audit file.

## What was seen
The clean-up of 2026-12-07: govkit/audit/follow-ups-sorted-20261207.md section D; follow-up set has only open, dropped, done and taken

## Owner's words
"follow-ups should have a disposition entry that indicates where they are when they are merged with another one? some solution to merge them safely and cleanly."

## Possible approach
A status 'merged' with a 'merged into: <id>' line, set by one command (for example govkit follow-up merge <id>… --into <id> --owner "<words>"). The same command adds to the kept follow-up what each merged one brings: its evidence, its owner's words and anything in its approach the kept one lacks. show on a merged one points to the kept one; list leaves merged ones out. Goes with the follow-up on warning about similar follow-ups when one is added.

## Not checked
Whether the ten closed on 2026-12-07 should be re-marked once this exists; how a merge is undone

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a24eef-cebd-7141-8e20-25438f05236d
- authority: follow-ups should have a disposition entry that indicates where they are when they are merged with another one? some solution to merge them safely and cleanly.
- base: e2bd6b809
- summary: A follow-up can be merged into another: it gets a disposition saying where it went, and the kept one carries what it added
- for: planning
- seen-in: direct work
- project: none
- status: taken
- note: taken: phase-one-follow-up-hygiene (the owner said: i approve this. use deepseek provider but sounds good.)
