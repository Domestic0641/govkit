# Plan ledger: intent-ask-from-items

---

entry: 1
kind: approval
record: plan-ledger
plan: intent-ask-from-items
action: planning
route: plan written
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: Yes.
base: 0fb24c318
summary: When you are asked to approve wanted items, the command writes the text you see, from the items themselves; the agent no longer writes its own summary.
approved: meaning
checked: 2026-12-05T11:33:41.699Z
recorded: 2026-12-05T11:33:46.130Z

## Approved
The Meaning part of plans/intent-ask-from-items/plan.md as checked (fingerprint d3ce1a86be69).
## Shown to the owner
### Executive summary

- When you are asked to approve wanted items, the command writes the text you see, from the items themselves; the agent no longer writes its own summary.
- Each item is a block headed "Item n of m" with its title, its capability marked new or existing, what it depends on, its Why, What changes and Not included; a new capability is explained once, before the items.
- The text ends with "If you say yes": the items recorded, their order, and the recommended next step.
- When one small item is asked together with its plan, the item comes first, then "How it will be built" (the plan's bullets, the table of what changes where, and how it is reviewed), then "If you say yes", once.
- No record file names or section names such as "Executive summary" appear in what you are shown; the plan file keeps its sections.
- Whatever the agent wrote in their place is replaced, so what the check prints and what the approval records are the same text.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The intent ask | what the check prints for wanted items | composed from the items: "Item n of m" blocks, a new capability once, "If you say yes" last |
| The plan ask | what the check prints for a plan | "How it will be built": bullets with no "Executive summary" heading, what changes where, the review line |
| The combined ask | one small item with its plan | item, then how it will be built, then "If you say yes" once; no file labels |
| The intent approval | its "Shown to the owner" section | written by the command; the template says so |
| The planning card | the steps that write and ask the intent | the agent writes the other sections and the recommendation, not the summary |

Independent review: no: two functions that compose text (the intent's new, the plan's reshaped), one template line, one card passage and their tests; nothing else in the route changes
## What changed
first approval
## Follow-ups read
none open

---

entry: 2
kind: plan-review
record: plan-ledger
plan: intent-ask-from-items
action: plan-review
route: passed
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: none needed
base: 4f48d5853
summary: Passed with two notes for the executor: the combined ask is wider than report 8 looked at, and proofs that run whole test files should name the changed tests.
reviewer: same context · claude-opus-5-5
meaning-unchanged: yes

## Read
Commit 4f48d5853: the owner-approvals purpose and requirements, the item `intent-ask-composed`, research #7 and #8, the Meaning and Tasks; the code the tasks name (`govkit/bin/lib/action.mjs` putToOwner, shownBlock, fillApproval, fingerprints; `govkit/bin/lib/plan.mjs` planShown, parseItem) and the tests they change.

## Findings
- [note] Report #8 covers the intent fill and the fingerprints; the combined ask (task 2.2) and the reshaped planShown were read here for this review, not in the report: the executor keeps the fingerprint of a plan approval on planShown's new output, so a changed plan still refuses after its check.
- [note] Task 4's proof runs three whole test files; the executor and the delivery review run them once, and name the changed tests in the entry so the review can run those alone if the files are slow.

## Sound
- Meaning: one item, every scenario of the changed requirement has a row and a task; nothing beyond the owner's widened request.
- Research: enough for a text-composition change; every input of the composed text is already a fingerprinted draft.
- Tasks: each step names one file and an outcome; Read lines name the code and tests they reverse (the hand-written "Shown" expectations in `tests/govkit/check-route.test.mjs`).
- Tests: existing in-process route and unit tests changed in their expected text; no new harness.
- Documentation: three policy texts, each with its file, reader and point.
- Independence: "no" is right: composition of printed text inside one route, guarded by unchanged fingerprints and by the route tests.
