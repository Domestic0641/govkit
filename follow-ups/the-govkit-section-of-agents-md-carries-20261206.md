# The govkit section of AGENTS.md carries a visible notice: managed by govkit, replaced on every update, project rules go outside it

## Why it matters
Its start and end markers are HTML comments, so the 'do not edit here' warning is invisible when the file is read rendered, and nothing says the section is replaced on update or where a project's own rules belong.

## What was seen
test-offload's move-to-govkit branch: AGENTS.md holds only the block between '<!-- BEGIN GOVKIT STATIC RULES ... do not edit here -->' and '<!-- END GOVKIT STATIC RULES -->'.

## Owner's words
"A, a,"

## Possible approach
Add one visible line at the top of the rendered block, inside the markers.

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
- authority: A, a,
- base: b7e313b30
- summary: The govkit section of AGENTS.md carries a visible notice: managed by govkit, replaced on every update, project rules go outside it
- for: distribution
- seen-in: move-from-old-kit
- status: done
- note: done: Yes
