# Worker launch fails with Paseo 0.20: it passes the deprecated --background flag and treats Paseo's stderr notes as a failure

## Why it matters
No worker can be started through Paseo, so the move skill's reviewers and any handed-out work fail to launch.

## What was seen
Moving adr-delivery and adr-production on 2026-12-08: launch.mjs startWorker threw 'Warning: --background (-d) is deprecated. Use --no-wait instead.' and then 'Using workspace wks_…'; no agent was started. Worked around by running paseo run --no-wait by hand; that also ignored --cwd and ran in the caller's folder.

## Owner's words
"Yes to all (record the kit bug follow-up)"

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
- session: 01a2580b-4029-7412-9a2b-a599e84b560e
- authority: Yes to all (record the kit bug follow-up)
- base: aab88376a
- summary: Worker launch fails with Paseo 0.20: it passes the deprecated --background flag and treats Paseo's stderr notes as a failure
- for: sessions
- seen-in: direct work
- project: none
- status: taken
- note: taken: general-hand-over (the owner said: A [to: approve this item now and plan it; then this session scopes the SDK sequence as its own planning])
