# Plan ledger: stale-item-in-lists

---

entry: 1
kind: approval
record: plan-ledger
plan: stale-item-in-lists
action: planning
route: plan written
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: I approve what you've proposed now with the reduced scope.
base: 7e630ff63
summary: The meaning of plan stale-item-in-lists approved: a stale item reads stale, with the reason, in the place of ready, in every list.
approved: meaning

## Approved
The Meaning part of the plan at this commit, for the item
`stale-shown-in-lists`. The text is not repeated here.

## What changed
first approval. The meaning first proposed was larger; after the owner
asked for a minimum-sufficiency pass, the planner proposed it without the
marking of waiting and in-progress items, the tests through every list, the
timing measure and the documentation sentence, and with a budget of 8
dollars for 15. The owner approved that reduced scope.

## Follow-ups read
None bears on this item. The eight follow-ups that exist were raised in
this planning against the kit itself: six are open and left; two are still
offered (`approve-and-plan-now-has-no-route-of-its-20261204`,
`small-unclear-points-met-in-planning-s-m-20261204`).

---

entry: 2
kind: plan-review
record: plan-ledger
plan: stale-item-in-lists
action: plan-review
route: passed
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: none needed
base: b47c070fa
summary: Plan stale-item-in-lists reviewed in the planning context: passed, no findings.
reviewer: same context · claude-fable-5-2
meaning-unchanged: yes

## Read together
- Purpose of `wanted-items`: its success is the owner's clear view of what
  can be worked on and in what order; a list that calls a stale item ready
  gives a false view.
- Item `stale-shown-in-lists`: one requirement added, five scenarios; its
  Leaves out says a waiting or in-progress item is not marked.
- Research report 2: every list is built by `itemLines` from
  `projectItems`.
- Meaning: Decision 3, the derived state is not changed, only the line.
- Tasks: two, the tests first.

## Research sufficient
Enough. Decisions 1 and 2 rest on report 2 (one list function; `staleOf`
holds the three causes). Decision 3 rests on the order of the refusals in
`open` (`item-not-ready` before `item-stale`), which report 2 names as a
surface and which was read again here in `govkit/bin/lib/action.mjs`.
Decision 4 is the owner's. Report 2's outcome is `answered` and it is not
older than its sources. No question was left unasked: the one thing not
measured, the cost of the check on each list call, was taken out of the
meaning in the minimum-sufficiency pass, and the plan limits the check to
items that read `ready`.

## Research covers
Checked in the repository at b47c070fa: a search of `govkit/bin` for
`itemLine`, `itemLines` and `.states[` finds `itemLine` used only inside
`itemLines`, and `itemLines` called from `items.mjs`, `action.mjs` (two
places), `hand.mjs`, `complete.mjs` and `inputs.mjs`: the six callers the
report lists. No list of wanted items is built another way.

## Meaning sound
It delivers the item: the sample lines show scenarios 1 and 2, Decision 4
is scenario 3, and re-approval (scenario 4) needs no code of its own, since
a re-approved item is no longer stale by `staleOf`. It serves the purpose.
Least sufficient: one field on the view and one branch in one function;
nothing could go. Scenario 1's evidence reads the line from `govkit items`
only, while the item's Outcome names four lists; that is enough because one
function builds them all (checked above), and a test through each list
would prove nothing more. Each scenario is one the change can be accepted
against.

## Tasks faithful
- Shown to the owner, Decisions 1 to 4: task 2.
- Measured by 1 and 2: task 1 (a). 3: task 1 (a), (b), (c). 4: task 1 (b).
  5: the proof of task 2.
No task realizes nothing. The proofs would show the scenarios: they assert
the lines the commands print. A cheap executor can follow both: the test
files, the tests to put them beside and the fixtures are named
(`tests/govkit/fixtures.mjs`: `seed` takes an item's `base`, `change` and
`add`), and task 2 names the two functions and what each gains.

## Requirement changes right
The item only adds a requirement, to a capability with none yet, so no
`change` or `remove` is aimed anywhere. The other wanted item,
`wanted-items-compatible`, adds a requirement of another name and relies on
none that is changed. No other plan is open.

## Tests reviewed
- Three causes and `--ready`, through `items`: protects the requirement's
  first three scenarios against the check being dropped from the list
  function; one small test.
- Re-approval and "What can be planned now": extends an existing test that
  already builds the situation; the cheapest way.
- "Now ready" after a completion: the only test that makes an item stale
  the way normal work does; it uses a temporary repository, which the
  behaviour needs and the file's fixtures already provide.
No test is missing for a promised behaviour. Scenario 5 needs no new test:
the existing exact-line assertions are it.

## Documentation reviewed
"none" is sound: `govkit/docs/action-command.md` already says an item is
ready only when it is not stale, and the list line explains itself to its
reader, the agent. No edit needed.

## Independence right
"no" is right: the change is one function, shown in output only, undone by
a revert, and reaches nothing outside the repository. Its design choices
are few and were put to the owner.

## Findings
none
