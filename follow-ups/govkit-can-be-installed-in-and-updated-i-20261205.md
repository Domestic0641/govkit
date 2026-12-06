# govkit can be installed in, and updated in, another project.

## Why it matters
Cutover needs it: bin/govkit runs only in the repository that develops the kit, and nothing puts the kit, the always-on rules block or a README into another project.

## What was seen
Follow-ups inventory, govkit/audit/follow-ups-inventory-20261205.md section 5; legacy/bin/install.mjs and agents-block.mjs exist to reuse.

## Owner's words
none yet

## Possible approach
Port install and agents-block from the old kit; say what the host must provide.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: none needed
- base: 0fb24c318
- summary: govkit can be installed in, and updated in, another project.
- for: new capability
- seen-in: direct work
- status: taken
- note: taken: release-install-update (the owner said: Yes)
