# A plan step cannot name a top-level dotfile such as .gitattributes: the plan check says the step names no file

## Why it matters
A task that edits .gitattributes, .gitignore or .editorconfig cannot name its file in a step, so the step must be written as (no file) and the check that a step stays inside the listed parts does not cover it.

## What was seen
dagster-etl plan repair-checks-after-move, 2026-12-08, govkit v0.1.8: step '- 1.1 `.gitattributes`: …' gave 'task 1: step 1.1 names no file'. PATH in govkit/bin/lib/plan.mjs line 508 needs a non-empty name before the extension dot or a slash, so a bare dotfile matches neither branch. Worked round by writing the step as '(no file)' with the file named in its text.

## Owner's words
none yet

## Possible approach
Let PATH accept a leading-dot file name with no further dot.

## Not checked
Whether the Parts affected and Read lines have the same limit.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-08
- session: 01a257f9-1957-72ab-9e29-321deac7deb2
- authority: none needed
- base: aab88376a
- summary: A plan step cannot name a top-level dotfile such as .gitattributes: the plan check says the step names no file
- for: new capability
- seen-in: direct work
- project: dagster-etl
- status: open
- note: open: Keep the follow ups
