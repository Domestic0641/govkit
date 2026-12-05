# Plan: intent-ask-from-items

Items: intent-ask-composed
Independent review: no: two functions that compose text (the intent's new, the plan's reshaped), one template line, one card passage and their tests; nothing else in the route changes

## Executive summary
- When you are asked to approve wanted items, the command writes the text you see, from the items themselves; the agent no longer writes its own summary.
- Each item is a block headed "Item n of m" with its title, its capability marked new or existing, what it depends on, its Why, What changes and Not included; a new capability is explained once, before the items.
- The text ends with "If you say yes": the items recorded, their order, and the recommended next step.
- When one small item is asked together with its plan, the item comes first, then "How it will be built" (the plan's bullets, the table of what changes where, and how it is reviewed), then "If you say yes", once.
- No record file names or section names such as "Executive summary" appear in what you are shown; the plan file keeps its sections.
- Whatever the agent wrote in their place is replaced, so what the check prints and what the approval records are the same text.

## What changes where

| Part | Where | What changes |
|---|---|---|
| The intent ask | what the check prints for wanted items | composed from the items: "Item n of m" blocks, a new capability once, "If you say yes" last |
| The plan ask | what the check prints for a plan | "How it will be built": bullets with no "Executive summary" heading, what changes where, the review line |
| The combined ask | one small item with its plan | item, then how it will be built, then "If you say yes" once; no file labels |
| The intent approval | its "Shown to the owner" section | written by the command; the template says so |
| The planning card | the steps that write and ask the intent | the agent writes the other sections and the recommendation, not the summary |

## Decisions

### Where the text is composed
- **Choice:** when the route builds each approval entry, as it already does for the plan's, so the check prints and the route records the same text.
- **Why:** one place feeds both the ask and the record, and the check's fingerprints already cover every draft the text is built from.
- **Rejected:** composing it only for printing; the record could then differ from what was shown.

### How each capability is shown
- **Choice:** the capability's name, marked existing or new; each new one explained once before the items with its purpose's "What it is".
- **Why:** the owner-approvals requirement asks for the capability highlighted and a new one explained, without repeating it per item.
- **Rejected:** leaving capabilities out, as the request's list alone would.

### Where "If you say yes" comes from
- **Choice:** the items recorded and their order from the items' Depends on lines; the recommendation from the intent approval's "What comes next", which the agent still writes; for a plan alone, a fixed line saying the tasks are written and reviewed next.
- **Why:** the order is in the records; the recommendation is a judgment the command cannot compute.
- **Rejected:** a computed recommendation.

### The combined ask
- **Choice:** when both approvals are put together, the printed text is one composition (item, how it will be built, if you say yes) instead of two entries with file labels; each entry records its own part.
- **Why:** the owner reads one ask; each ledger keeps what its approval covers.
- **Rejected:** keeping the two texts one after the other with their file names.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see |
|---|---|---|---|
| intent-ask-composed | An approval is a plain summary | An intent to approve | Each wanted item as an "Item n of m" block with capability, depends on, Why, What changes and Not included, and "If you say yes" last |
| intent-ask-composed | An approval is a plain summary | A new capability | A new capability is explained once, above the items |
| intent-ask-composed | An approval is a plain summary | A meaning to approve | A plan's ask shows its bullets, what changes where and how it is reviewed, and ends with "If you say yes" |
| intent-ask-composed | An approval is a plain summary | One small item with its plan | One text: the item, then "How it will be built", then "If you say yes" once at the end |
| intent-ask-composed | An approval is a plain summary | No record names in the ask | No file names and no "Executive summary" heading in what is shown |
| intent-ask-composed | An approval is a plain summary | A summary written by hand | Text the agent wrote in the summary's place is gone; the check prints, and the approval holds, the composed text |
| intent-ask-composed | An approval is a plain summary | The full text is not shown | The recorded approval holds the composed summary; the items and plan are there to read in full |

## Not included
- Asking the intent and the meaning in one route for one small item (the follow-up `for-one-small-item-the-intent-and-the-me-20261205`).
- Showing requirements and scenarios in the ask.
- Any change to the plan file's sections or to the check's fingerprints.

## Research relied on
- `#8`: the plan's approval is already filled by the command, and the fingerprints already cover the drafts the composed text is built from.

## Tasks

Written after the approval: the tests, the documentation, then the tasks.

### Tests

The project has no testing guide or time target yet; this standard alone applies.

- The intent check prints the text composed from the items ("Item n of m" blocks, a new capability once, "If you say yes" last), replacing anything written by hand, and the route records that same text · a regression back to the agent's own text, or a record that differs from what was printed · one existing in-process route test per path, already built for this, changed in its expected text · task 4
- One small item with its plan prints one text with no file labels and one "If you say yes" · the two approvals printed one after the other with file names again · the existing plan written check test, its expected text changed · task 4
- The plan's part has no "Executive summary" heading and keeps its table and review line · the heading coming back, or the table or review line lost · the existing unit test of planShown, changed · task 4

### Documentation

- `govkit/records/governance-ledger.md` · an agent writing an intent approval · policy · "Shown to the owner" is written by the command from the items and "What comes next"; the agent writes "What comes next" as the recommendation · task 3
- `govkit/records/plan-ledger.md` · an agent writing a plan approval · policy · what the command writes in "Shown to the owner" now (how it will be built, the review line, if you say yes) · task 3
- `govkit/docs/action-command.md` · a maintainer of the command · policy · both approvals' summaries are composed by the command, and a combined ask prints one text · task 3

### 1. Compose the intent's and the plan's text for the owner
Realizes: An approval is a plain summary
Read: `govkit/bin/lib/plan.mjs` (planShown, parseItem, checkItem), `govkit/bin/lib/items.mjs` (purposeField, PURPOSE_FIELDS, checkIntentDrafts), `govkit/bin/lib/action.mjs` (shownBlock, putToOwner), `tests/govkit/plan.test.mjs` (the planShown test)
- 1.1 `govkit/bin/lib/plan.mjs`: a function composes the intent's text from the drafted items and purposes, the existing capability names and the "What comes next" text: a block for each new capability before the items, giving what it is; an "Item n of m: <title>" block for each item with its capabilities marked new or existing, what it depends on (by item number within the ask, else by id, else "nothing"), its Why, What changes and Not included; then "If you say yes" with the items recorded, their order and the recommendation. Headings are level three, and no record or section name such as "Executive summary" appears.
- 1.2 `govkit/bin/lib/plan.mjs`: planShown gives "How it will be built" with the summary bullets under no other heading, the What changes where table when there is one, the review line in plain words, and "If you say yes" saying the tasks are written, reviewed and built next.
- 1.3 `govkit/bin/lib/plan.mjs`: a function joins the two texts for one small item asked with its plan: the item blocks, then how it will be built, then one "If you say yes" holding both parts' lines.
- 1.4 `govkit/bin/lib/items.mjs`: a purpose's "What it is" can be read by the composing code (exported, or passed in), with no change to what the drafts check refuses.
Proof: `node --test tests/govkit/plan.test.mjs` passes, with the planShown test changed as task 4 says
Where: a worker

### 2. The route writes and prints the composed text
Realizes: An approval is a plain summary
Read: `govkit/bin/lib/action.mjs` (the entries loop, fillApproval, putToOwner, shownBlock, shownOf, fingerprints), `govkit/bin/lib/items.mjs` (checkIntentDrafts: the items and purposes it returns), `tests/govkit/check-route.test.mjs`
- 2.1 `govkit/bin/lib/action.mjs`: when the route builds a governance-ledger approval entry, its "Shown to the owner" section is replaced by the text task 1 composes from the drafted items and purposes and the entry's "What comes next", whatever the draft held there, under --check and on the real route alike.
- 2.2 `govkit/bin/lib/action.mjs`: the text put to the owner carries no file labels; when both an intent approval and a plan approval are put together it is the one joined text of task 1, and a revised meaning's re-check line is still shown; the fingerprints stay as they are, since every input of the composed text is already fingerprinted.
Proof: `node --test tests/govkit/check-route.test.mjs` passes, with its tests changed as task 4 says
Where: a worker

### 3. The template, the card and the command's document say who writes the summary
Realizes: An approval is a plain summary
Read: `govkit/records/governance-ledger.md`, `govkit/records/plan-ledger.md`, `govkit/cards/planning.md` (steps write-intent and approve-intent), `govkit/docs/action-command.md` ("What route checks"), `govkit/docs/placement.md`, `govkit/trace.md` (clause 9 row)
- 3.1 `govkit/records/governance-ledger.md`: "Shown to the owner" says it is written by the command from the items and "What comes next"; "What comes next" says it is the recommendation printed last.
- 3.2 `govkit/records/plan-ledger.md`: "Shown to the owner" says what the command writes now.
- 3.3 `govkit/cards/planning.md`: write-intent no longer asks the agent to write the summary, only the other sections and the recommendation; approve-intent's ask stays "show the printed text unchanged".
- 3.4 `govkit/docs/action-command.md`: the paragraph on the check says both approvals' summaries are composed by the command, and a combined ask is one text.
Proof: `node govkit/bin/check-cards.mjs` passes, and `node govkit/bin/render.mjs planning` shows write-intent without the instruction to write the summary
Where: a worker

### 4. The tests expect the composed text
Realizes: An approval is a plain summary
Read: `tests/govkit/check-route.test.mjs` (intent approved --check; plan written and a review route; an approval changed after the check; the plan's approval written by the command), `tests/govkit/open.test.mjs` (the plan written entry around its line 383), `tests/govkit/plan.test.mjs` (planShown and meaningOf), `tests/govkit/fixtures.mjs` (fill, itemBody, writePurpose)
- 4.1 `tests/govkit/check-route.test.mjs`: the intent check prints the composed text, including a new capability's block and "If you say yes" last, and the route records it; a summary written by hand in the draft is replaced; plan written with both approvals prints one text with no file labels.
- 4.2 `tests/govkit/plan.test.mjs`: planShown starts with "How it will be built", has no "Executive summary", keeps the table and the review line; the intent composition numbers the items and names dependencies.
- 4.3 `tests/govkit/open.test.mjs`: the recorded plan approval is checked against the new shape.
Proof: `node --test tests/govkit/check-route.test.mjs tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes
Where: a worker
