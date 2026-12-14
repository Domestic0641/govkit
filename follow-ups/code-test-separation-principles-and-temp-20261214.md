# Code/test separation principles and templates-trimmed coupling example (for record-refactoring-and-code-design-princ-20261214)

## Why it matters
In templates-trimmed, inserting one shared > line in newEntry/draftPlanRun broke unrelated integration tests (record.test.mjs, open.test.mjs, action-intent.test.mjs) that pinned full rendered draft prose/layout, and draftPlanRun bypassed newEntry. Codify: (1) one owner per concern, (2) functional core / imperative shell, (3) narrow explicit contracts, (4) tests assert only their own contract, never another module's prose/layout, (5) full failure visibility without tail truncation.

## What was seen
templates-trimmed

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
- date: 2026-12-14
- session: 602638db-49ec-445c-8421-a85a182d2bd7
- authority: none needed
- base: dff4b7684
- summary: Code/test separation principles and templates-trimmed coupling example (for record-refactoring-and-code-design-princ-20261214)
- for: review
- seen-in: templates-trimmed
- project: none
- raised-by: agent
- status: open
- note: open: accept.
