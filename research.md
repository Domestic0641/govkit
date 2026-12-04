entry: 1
kind: question
record: research
action: planning
route: intent approved
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: none needed
base: 7e630ff63
summary: Which repository surfaces list wanted items or decide that one is stale, and when does an item become stale?
concerns: the request "the item list shows a stale item as ready" (plan stale-item-in-lists); the capability and items it needs
status: answered by report 2

## Question
Two questions, asked together because one reading of the code answers both.

1. Which repository surfaces relate to this work: every place that lists
   wanted items with a state, every place that decides an item is stale, and
   the tests and documents that describe either?
2. When does a wanted item become stale: what event makes it so, and at what
   point in the actions could that be seen?

The decisions they serve: which lists the item must cover (one requirement
or several); whether "stale" in a list can mean exactly what `govkit open`
refuses as stale; and, for the owner's addition ("to exit planning we should
have no stale items; checked in review as well"), where a check can stand,
given when requirements actually change.

## Where to look
The repository only: `govkit/bin/lib/`, `tests/govkit/`, `govkit/docs/`,
`govkit/cards/`, `govkit/records/`, `govkit/constitution.md`. Nothing
outside it can change the decision.

## Budget and stop
About half an hour of reading. Stop when every caller of the list function
and of the staleness check has been read.

## Handed to
Answered here: the surfaces are few and the planner needs them in view to
shape the requirements.

---

entry: 2
kind: report
record: research
action: planning
route: intent approved
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: none needed
base: 7e630ff63
summary: One function builds every item list and never asks whether an item is stale; an item goes stale only when the default branch moves (a completion or direct work), never during planning.
concerns: the request "the item list shows a stale item as ready" (plan stale-item-in-lists); the capability and items it needs
answers: 1
outcome: answered

## Answer
Observed, at commit 7e630ff63.

1. Every list of wanted items is built by `itemLines` from the view of
   `projectItems` (both in `govkit/bin/lib/inputs.mjs`). An item's state
   comes from `itemStates` (`govkit/bin/lib/plan.mjs`): delivered, in
   progress, waiting on its dependencies, else `ready`. None of the three
   calls the staleness check, so a stale item with its dependencies
   delivered is shown as `ready`, and passes the `--ready` filter.
2. Staleness is decided by one function, `staleOf` (`inputs.mjs`), and has
   three causes: a requirement the item changes or removes does not read at
   the default branch as it did at the item's base; the item adds a
   requirement whose name is live at the default branch; the item changes
   or removes a requirement and its base is not a commit of the repository.
   `govkit open`, the route `plan written` and completion (`--check`, the
   route `accepted`, and again inside the merge) refuse on it with
   `item-stale`.
3. Requirements live on the default branch and change only when a change is
   merged at completion, or by direct work. So an item becomes stale at
   another change's completion (or a direct edit), not when another item is
   approved. Two wanted items that change the same requirement are both
   fresh until one is delivered; the other is stale from that merge on.
4. No check compares wanted items with each other for touching the same
   requirement. `checkItems` checks only dependencies (unknown ids, cycles);
   `checkItem` checks one item against the requirements at the default
   branch. The planning card's `shape-items` step asks the planner to settle
   overlaps by judgment.
5. A stale item is made fresh by drafting it again and taking an owner's
   route: the command then writes the present default commit as its base
   (`checkIntentDrafts` collects an untouched draft of a stale item for this
   reason).

Inferred: a list can use `staleOf` as it is, so "stale" in a list would mean
exactly what `open` refuses. Each list call would read the requirements of
each wanted item's capabilities at two commits; the cost was not measured.

Confidence: high for 1 to 5; they were read, not run.

## Repository surfaces
- `govkit/bin/lib/inputs.mjs` · `itemLines`, `itemLine`, `projectItems`,
  `staleOf` · the list and the staleness check · `exists`
- `govkit/bin/lib/plan.mjs` · `itemStates`, `checkItems`, `checkItem` ·
  where `ready` is derived; no staleness, no item-against-item check ·
  `exists`
- `govkit/bin/lib/items.mjs` · `items` (`govkit items`, with `--ready`,
  `--all`, `--capability`), `checkIntentDrafts` · a list caller; what a
  planning route checks of item drafts · `exists`
- `govkit/bin/lib/action.mjs` · `next` without a name (a list), `readyLines`
  ("What can be planned now" after `intent approved`), `open` and the route
  `plan written` (the `item-stale` refusals, and `item-not-ready`) ·
  `exists`
- `govkit/bin/lib/inputs.mjs` · `inputsBlock` · "Wanted items" in the
  planning inputs · `exists`
- `govkit/bin/lib/hand.mjs` · `status` ("Wanted items") · a list caller ·
  `exists`
- `govkit/bin/lib/complete.mjs` · "Now ready" after completion; the
  `item-stale` refusals of completion · `exists`
- `tests/govkit/action.test.mjs`, `complete.test.mjs`, `hand.test.mjs`,
  `open.test.mjs` · assert list lines by exact text, and the `item-stale`
  refusals; fixtures that make an item stale exist in `open.test.mjs` and
  `complete.test.mjs` · `exists`
- `govkit/docs/action-command.md` ("Opening a change") · says an item is
  ready only when it is not stale, which the lists do not honour;
  `govkit/docs/completion.md` · `exists`
- `govkit/cards/planning.md`, `govkit/cards/plan-review.md` · neither names
  stale items; the review has no step that reads the other wanted items for
  staleness · `exists`
- `govkit/constitution.md` clause 18 · "If a requirement an item changes has
  changed underneath, the change is not completed until the item is approved
  again" · `exists`
- Capabilities, wanted items, follow-ups, other research, open plans: none
  recorded (the records branch does not exist yet).

## External sources
none needed

## What this changes
- The list item can be one requirement over one function: every list shows
  staleness the same way, and "stale" can mean exactly what `open` refuses.
- The owner's addition cannot be read as "catch it when planning changes a
  requirement": planning changes none. It can stand in two places: a check
  at planning's exits and at the plan review that no wanted item is stale;
  and a check that no two wanted items touch the same requirement, which is
  where a later staleness is foreseeable. Which of these is wanted is the
  owner's to say.

## Not checked
- The cost of running `staleOf` for every wanted item on every list call.
- `legacy/`: the old kit had no wanted items in this form.
- The tests were read, not run.

## Supersedes
none
