# A project updated to a release that knows `intake` and `profiles` cannot be read by an older kit; the same holds for any new key in `govkit.yaml`, because the reader refuses unknown keys

## Why it matters
the change that adds a setting to the kit's own repository cannot also use it (this change met it)

## What was seen
`parseConfig` in `govkit/bin/lib/config.mjs`; the open finding of this entry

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
- date: 2026-12-07
- session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
- authority: none needed
- base: 5a83fc8fc
- summary: A project updated to a release that knows `intake` and `profiles` cannot be read by an older kit; the same holds for any new key in `govkit.yaml`, because the reader refuses unknown keys
- for: distribution
- seen-in: profiles
- project: none
- status: open
- note: open: yes [to: accept and merge, keep the eleven follow-ups open, and remove the host's four role lines after the merge]
