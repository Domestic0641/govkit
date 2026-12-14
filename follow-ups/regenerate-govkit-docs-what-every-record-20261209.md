# Regenerate `govkit/docs/what-every-record-asks.md` from the templates

## Why it matters
it is generated from `govkit/records/` and now differs from the plan-ledger template: it still says the question on tests and documents is due only beyond the simple path, and lacks the two new sentences

## What was seen
`govkit/docs/what-every-record-asks.md`, lines 453 to 455 and 570 to 574

## Owner's words
none yet

## Possible approach
none

## Not checked
none

## Merged from the-hand-copied-guide-to-the-records-has-20261208
The hand-copied guide to the records has drifted from its templates beyond the section this task changed
### Why it matters
under "Entry: delivery-review" it has no section "Was every action taken covered by an approval?", which the template holds; the file has no command that makes it, so each change to a template has to remember it

### What was seen
`govkit/docs/what-every-record-asks.md` against `govkit/records/plan-ledger.md`

### Owner's words
none yet

### Possible approach
none

### Not checked
none

## Merged from govkit-docs-what-every-record-asks-md-sa-20261208
`govkit/docs/what-every-record-asks.md` says it is generated from the templates, but no command generates it; each plan that changes a template has a worker copy the text by hand
### Why it matters
a copy made by hand drifts, and a task cannot name a proof for it

### What was seen
the file's second line; no reader of it under `govkit/bin/`

### Owner's words
none yet

### Possible approach
none

### Not checked
none

## Merged from govkit-docs-what-every-record-asks-md-is-20261208
`govkit/docs/what-every-record-asks.md` is out of date beyond this change (the tasks entry lacks the "Actions:" and "Profile:" lines, among others) and no command makes it
### Why it matters
a hand copy drifts with every template change

### What was seen
copying the template text for 6.6

### Owner's words
none yet

### Possible approach
none

### Not checked
none

## Merged from the-guide-what-every-record-asks-has-no-20261207
The guide "what every record asks" has no generator in the repository, so "regenerated from the templates" means a script written again each time
### Why it matters
each regeneration costs a worker the time to rebuild and check the script, and two workers may render the same template differently

### What was seen
step 12.4 of the plan `levels`; `govkit/docs/what-every-record-asks.md`

### Owner's words
none yet

### Possible approach
none

### Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a25ad9-0321-762d-806d-ce009a234432
- authority: none needed
- base: 8d40ff2f6
- summary: Regenerate `govkit/docs/what-every-record-asks.md` from the templates
- for: records
- seen-in: small-tests-by-default
- project: none
- status: open
- note: open: A — accept, merge, allow the records/plan-ledger.md limit raise, and keep the offered follow-ups
