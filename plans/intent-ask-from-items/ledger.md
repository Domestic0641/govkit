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

---

entry: 3
kind: evidence
record: plan-ledger
plan: intent-ask-from-items
action: execute
route: delivered
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: none needed
base: c0fd71c3d
summary: plan.mjs composes the intent text, how the plan will be built, and the joined text
task: 1
outcome: done
worker: tasks-20261205113423 · claude-bridge/claude-sonnet-5-5

## Done
In `govkit/bin/lib/plan.mjs`: `intentParts`/`intentShown` (a block per new capability, then "Item n of m: <title>" blocks with capabilities marked new or existing, depends on by item number, else id, else nothing, then Why, What changes, Not included; then "If you say yes" with the items in order, new capabilities and the recommendation last), `planHow` and `planShown` (level-three "How it will be built" with the bullets, the What changes where table when there is one, "How it is reviewed:" in plain words, then "If you say yes": the tasks are written, reviewed and built next), and `askShown` (item blocks, how it will be built, one "If you say yes" holding both parts' lines). In `govkit/bin/lib/items.mjs`: `purposeField` is exported; nothing the drafts check refuses changed.

## Proof observed
`node --test tests/govkit/plan.test.mjs` passed, in the three-file run: 139 pass, 0 fail. `passed`

## Differs from the task
no

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: intent-ask-from-items
action: execute
route: delivered
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: none needed
base: c0fd71c3d
summary: the route composes the intent approval's shown text and puts one joined text to the owner
task: 2
outcome: done
worker: tasks-20261205113423 · claude-bridge/claude-sonnet-5-5

## Done
In `govkit/bin/lib/action.mjs`: when an intent approval entry is built and items or purposes are drafted, its "Shown to the owner" is replaced by `intentShown` of the drafted items (dependency order, `orderOf`), the new purposes ("What it is" by `purposeField`), `capabilityNames` and the entry's "What comes next", under --check and on the real route. `putToOwner` prints no file labels; with an intent approval and a plan approval together it prints `askShown` plus the re-check line when there is one, otherwise each approval's text. Fingerprints are unchanged.

## Proof observed
`node --test tests/govkit/check-route.test.mjs` passed, in the same three-file run: 139 pass, 0 fail. `passed`

## Differs from the task
no

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: intent-ask-from-items
action: execute
route: delivered
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: none needed
base: c0fd71c3d
summary: template, card and command document say the command writes the summary
task: 3
outcome: done
worker: tasks-20261205113423 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/records/governance-ledger.md`: "Shown to the owner" is written by the command from the items and "What comes next"; "What comes next" is the recommendation printed last. `govkit/records/plan-ledger.md`: "Shown to the owner" says what the command writes now. `govkit/cards/planning.md`: write-intent no longer asks for the summary (approve-intent unchanged). `govkit/docs/action-command.md`: both approvals' summaries are composed by the command, and a combined ask is one text with no file labels. `govkit/docs/placement.md` and `govkit/trace.md` needed no change.

## Proof observed
`node govkit/bin/check-cards.mjs`: "6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems". `node govkit/bin/render.mjs planning` shows write-intent without the instruction to write the summary. The records, render and framework tests also passed (28). `passed`

## Differs from the task
no

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: intent-ask-from-items
action: execute
route: delivered
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: none needed
base: c0fd71c3d
summary: tests expect the composed text
task: 4
outcome: done
worker: tasks-20261205113423 · claude-bridge/claude-sonnet-5-5

## Done
`tests/govkit/check-route.test.mjs`: the intent check prints the composed text (new capability block, item block, "If you say yes" last) and the recorded entry holds the same; a hand-written summary is replaced; plan written with both approvals prints one text with no file labels and one "If you say yes"; the early-check and re-check tests expect the new headings. `tests/govkit/plan.test.mjs`: planShown starts with "How it will be built", has no "Executive summary", keeps the table and the review line; a new `intentShown` test (numbering, dependencies by item number or id, a new capability once). `tests/govkit/open.test.mjs`: the recorded plan approval is checked against the new shape.

## Proof observed
`node --test tests/govkit/check-route.test.mjs tests/govkit/plan.test.mjs tests/govkit/open.test.mjs`: 139 pass, 0 fail. `passed`

## Differs from the task
no

## Findings
none

---

entry: 7
kind: delivery-review
record: plan-ledger
plan: intent-ask-from-items
action: delivery-review
route: passed
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: none needed
base: bca7eae34
summary: Passed with two notes: every proof passed when run here, and the combined ask reads as the owner asked.
reviewer: same context · claude-opus-5-5

## Proofs run
- Task 1: `timeout 120 node --test tests/govkit/plan.test.mjs`: exit 0 in 0 s; "# cancelled 0 / # skipped 0 / # todo 0".
- Task 2: `timeout 120 node --test tests/govkit/check-route.test.mjs`: exit 0 in 20 s; "# cancelled 0 / # skipped 0 / # todo 0".
- Task 3: `timeout 120 node govkit/bin/check-cards.mjs`: exit 0; "6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems". `node govkit/bin/render.mjs planning` shows `write-intent` saying the command writes "Shown to the owner" and the agent writes nothing there.
- Task 4: `timeout 120 node --test tests/govkit/check-route.test.mjs tests/govkit/plan.test.mjs tests/govkit/open.test.mjs`: exit 0 in 27 s; "# cancelled 0 / # skipped 0 / # todo 0".
- Observed: `askShown` run on this change's own item and plan prints the item block, "How it will be built", the table, "How it is reviewed" and one "If you say yes" last, with no file labels and no "Executive summary" heading.

## Findings
- [note] `govkit/cards/planning.md` step `write-intent`: one line runs past the card's wrap width; cosmetic.
- [note] The combined ask keeps the plan's "What changes where" heading above its table; the owner's objection named "Executive summary", and the approved Meaning describes "the table of what changes where", so this is kept.

## Sound
- Tasks delivered: each matches its task; the intent fill is in the route's entry building, so --check and the real route record the same text.
- Nothing unplanned: the ten changed files are each named by a task, with the plan and its ledger.
- Fingerprints unchanged: the plan approval's fingerprint uses planShown's new output, and the intent text is built only from fingerprinted drafts and existing capability names.
- Tests and documents: the planned tests were changed and run; the two templates and the command's document say who writes the summary, and are true of the code.
- Scenarios shown: intent blocks, a new capability once (plan.test.mjs), the meaning's ask, the combined ask, no record names, a hand-written summary replaced (check-route.test.mjs), and the full text recorded beside the summary.

---

entry: 8
kind: completion
record: plan-ledger
plan: intent-ask-from-items
action: completion
route: accepted
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: Yes
base: 284977cbe
summary: Accepted: the approval ask is composed by the command, in plain headings, from the items and the plan.
outcome: accepted

## Scenarios
- An intent to approve: unit test of the composed intent text and the route test of the intent check (`tests/govkit/plan.test.mjs`, `tests/govkit/check-route.test.mjs`), run by the delivery review; agent reported.
- A new capability: unit test of the composed intent text (one block above the items); agent reported.
- A meaning to approve: unit test of planShown and the route test of the plan approval; agent reported.
- One small item with its plan: route test of plan written with both approvals, and the composed ask for this change printed in the delivery review; agent reported, the layout described to the owner.
- No record names in the ask: the same route test and the printed ask (no file labels, no "Executive summary"); agent reported.
- A summary written by hand: route test that a hand-written summary is replaced and the recorded entry holds the composed text; agent reported.
- The full text is not shown: the recorded approval holds the composed summary beside the items and plan; agent reported.

## Waived
none

## Follow-ups raised
- plan-written-check-refuses-on-the-plan-t-20261205 · for owner-approvals · open
- after-govkit-open-the-planning-inputs-sh-20261205 · for owner-approvals · open
- govkit-hand-wait-printed-cost-not-report-20261205 · for new capability · open

## Not accepted
none

## Integrated
- Merged: 284977cbe (change/intent-ask-from-items) into main
- owner-approvals: changed R1 · An approval is a plain summary
- Items delivered: intent-ask-composed
