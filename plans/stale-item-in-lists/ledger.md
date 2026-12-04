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

---

entry: 3
kind: evidence
record: plan-ledger
plan: stale-item-in-lists
action: execute
route: findings
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: none needed
base: 6b21ec18c
summary: Three tests written for stale items in the lists; they failed on the list lines before the code
task: 1
outcome: done

## Done
- `tests/govkit/action.test.mjs`: new test "items: a stale item reads stale with the reason of govkit open, for each cause, and is left out of --ready" (before "item drop"). It seeds `chg`, `twin`, `bad` and `fresh`, moves R1 and adds R2 "Notes are tidy" on main, and asserts the exact line of each plus `--ready` holding only `fresh`.
- Same file: the test "a stale item drafted again…" now seeds `still` (stays stale). It asserts "What can be planned now" lists `old` and `fresh` and not `still`, and that `items` then shows `old` as ready and `still` as stale.
- `tests/govkit/complete.test.mjs`: new test "Now ready leaves out an item the merge made stale; items shows it stale" (before "an item no longer wanted"). Two items change R1; the plan for `alpha` is accepted; "Now ready" is `none`; `beta` shows as `stale: notes R1 changed since its base <commit>`.
- Not committed (the packet says commit nothing).

## Proof observed
`node --test tests/govkit/action.test.mjs tests/govkit/complete.test.mjs` before any code change: 44 passed, 3 failed. The three failures were the three new or extended tests, each on the list lines (a line reading `ready` where `stale: …` was expected, and stale items present in the ready lists). passed

## Differs from the task
no

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: stale-item-in-lists
action: execute
route: findings
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: none needed
base: 6b21ec18c
summary: List lines show stale items as stale; one existing assertion contradicts the new behaviour
task: 2
outcome: partly done

## Done
- `govkit/bin/lib/inputs.mjs`: `projectItems` now returns `stale`, `{id: staleOf(repo, item, ref)}` for each open item whose state is `ready` and that has reasons. `view.states` is unchanged. `itemLines` writes `stale: <reasons joined with "; ">` in place of the state, and leaves such an item out when `ready` is asked. No other file in `govkit/` changed.
- Not committed (the packet says commit nothing).

## Proof observed
`node --test tests/govkit/action.test.mjs tests/govkit/complete.test.mjs tests/govkit/open.test.mjs tests/govkit/hand.test.mjs`: 84 passed, 1 failed. All three tests of task 1 pass. The failure is the existing test "two items touching two capabilities…" (`tests/govkit/complete.test.mjs`, line 113), which asserts that after the merge `gamma` reads `- gamma: outcome of gamma — ready · …`. After the merge `gamma` removes R2 (already removed) and adds "Notes have tags" (now present), so `staleOf` gives "notes R2 changed since its base 999f6bd; notes already has a requirement "Notes have tags" (R3)". The line now reads `stale: …`. The task forbids editing existing assertions, so I left it. not verified

## Differs from the task
Only in the proof: one existing assertion fails, as above. The code is as the task says.

## Findings
- [accepted] The existing assertion at `tests/govkit/complete.test.mjs:113` expects `gamma` to read `ready` although it is stale after the merge (R2 gone, name "Notes have tags" taken); under Decisions 1 and 3 it must read `stale: notes R2 changed since its base <commit>; notes already has a requirement "Notes have tags" (R3)`. "No existing assertion edited" (Measured by, line 5) cannot hold for it · evidence: `node --test tests/govkit/complete.test.mjs`, test "two items touching two capabilities…", line 113 · touches: meaning · accepted: the assertion recorded the defect itself (a stale item shown as ready); it touches the meaning, not only the tasks, because Measured by line 5 says the existing list assertions pass unchanged. The line is revised to except this one assertion, the owner is asked, and task 3 corrects it.

---

entry: 5
kind: approval
record: plan-ledger
plan: stale-item-in-lists
action: planning
route: plan written
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: approve the change though.
base: ece915e2b
summary: Revised meaning of plan stale-item-in-lists: one existing assertion that expected a stale item to read ready is corrected, not kept.
approved: revised meaning

## Approved
The Meaning part of the plan at this commit, for the item
`stale-shown-in-lists`. The text is not repeated here.

## What changed
Measured by, line 5, only. It said the existing tests that assert list
lines pass unchanged. The finding in evidence entry 4 showed one existing
assertion (`tests/govkit/complete.test.mjs`, "two items touching two
capabilities…") expected a stale item to read `ready`: it recorded the
defect this change removes. The line now excepts that assertion, which
task 3 corrects. In the tasks: the Where lines say a worker, on the owner's
direction; "Commit the tests before task 2" is removed from task 1, because
a worker commits nothing and the route makes one commit; task 3 is added.

## Follow-ups read
None bears on this item. Six open follow-ups against the kit itself are
left; two are still offered.

---

entry: 6
kind: plan-review
record: plan-ledger
plan: stale-item-in-lists
action: plan-review
route: passed
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: none needed
base: cd455b98a
summary: Revised plan stale-item-in-lists reviewed in the planning context (the changed parts): passed, no findings.
reviewer: same context · claude-fable-5-2
meaning-unchanged: yes

## Read together
A re-entry after a correction: the changed parts and what depends on them
were reviewed; the rest stands as in review entry 2.
- Purpose and item: unchanged since entry 2.
- Research: report 2, unchanged.
- Meaning: Measured by line 5, the only line changed.
- Tasks: task 3 (new), the Where lines, and the sentence removed from
  task 1.
- Evidence entry 4: the finding that caused the revision.

## Research sufficient
Yes. The changed line rests on an observation, not on a report: the test
run in evidence entry 4, and the assertion itself, read here at
`tests/govkit/complete.test.mjs` ("two items touching two capabilities…",
its last assertion). `gamma` there removes R2, which the merge has already
removed, and adds "Notes have tags", which the merge has added: it is stale
by `staleOf`. Report 2 did not list this assertion among the list
assertions; it named the test files and not each assertion, which was
enough for the meaning but not for the promise "pass unchanged". No new
question is needed: the run showed this is the only one.

## Research covers
Checked against the run in evidence entry 4 over the four test files that
assert list lines: 84 passed and one failed, this assertion. No other
surface is touched by the revision.

## Meaning sound
Yes. Scenario 5 of the requirement ("when an item is not stale, its line
reads as it did before") is still measured: every other exact-line
assertion passes unchanged, and the one excepted is of a stale item, so its
correction is scenario 1 and 2 at work, not a breach of 5. Nothing is added
beyond the correction.

## Tasks faithful
- Measured by line 5: task 3, with the proof of task 2.
- Tasks 1 and 2 are done (evidence entries 3 and 4); their text changes
  only in Where and in the sentence about committing, which the kit's one
  commit for each route made impossible.
- Task 3 names the file, the test, the assertion and the exact new text; a
  cheap executor can follow it. Its proof shows what it claims.

## Requirement changes right
Unchanged since entry 2: one requirement added, none changed or removed.

## Tests reviewed
No test is added by the revision; one assertion is corrected, and it then
protects the new behaviour at a merge with several causes at once, at no
cost. Task 3's proof runs four test files where one
(`tests/govkit/complete.test.mjs`) would do, since the code has not changed
since the run in evidence entry 4. It is left as written: sending the plan
back to narrow a proof would cost more than the run.

## Documentation reviewed
"none" still sound; no edit needed.

## Independence right
"no" is still right: the revision corrects one test assertion.

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: stale-item-in-lists
action: execute
route: delivered
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: none needed
base: d28b427f1
summary: Task 3: the one assertion that expected gamma to read ready now expects its stale line.
task: 3
outcome: done

## Done
In `tests/govkit/complete.test.mjs` (test "two items touching two capabilities…", line 113), the last assertion's first line changed from `gamma … — ready` to `gamma … — stale: notes R2 changed since its base [0-9a-f]+; notes already has a requirement "Notes have tags" \(R3\)`, the rest unchanged.

## Proof observed
`node --test tests/govkit/action.test.mjs tests/govkit/complete.test.mjs tests/govkit/open.test.mjs tests/govkit/hand.test.mjs`: 85 tests, 85 pass, 0 fail. passed

## Differs from the task
Not in the work. In the record: the worker wrote this entry inside a markdown fence, so `govkit hand wait` refused its result ("the result holds text before its first entry"). The planner copied the entry here from the result file, unchanged but for this section, after reading the diff (one assertion changed, as the entry says).

## Findings
none

---

entry: 8
kind: delivery-review
record: plan-ledger
plan: stale-item-in-lists
action: delivery-review
route: passed
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: none needed
base: 22eacac66
summary: Delivery of plan stale-item-in-lists reviewed in the planning context: passed, no findings.
reviewer: same context · claude-fable-5-2

## Tasks delivered
The whole diff from `main` was read: 35 lines added and 6 removed in three
files. The test runs were made by the worker and are reported in its
evidence entries; the reviewer did not run them again.
- Task 1: matches. `tests/govkit/action.test.mjs` has the new test of the
  three causes and of `--ready`, and the extended test of approving again;
  `tests/govkit/complete.test.mjs` has the new "Now ready" test. Proof
  observed by the worker (evidence entry 3): 44 passed and the 3 new or
  extended tests failed, on the list lines, before the code.
- Task 2: matches. `govkit/bin/lib/inputs.mjs` only: `projectItems`
  returns `stale` for items whose state is `ready`, `view.states` is as it
  was, and `itemLines` writes `stale: …` and skips such an item when
  `ready` is asked. No caller changed. Proof observed (entry 4): 84 passed,
  one failed, the assertion task 3 corrects.
- Task 3: matches: one assertion changed, nothing else. Proof observed
  (entry 7): 85 of 85 pass in the four files. The entry was copied by the
  planner from the worker's result file, as it says.

## Nothing unplanned
none: the three changed files are the ones the tasks name; the others are
the plan and its ledger.

## Tests and documents delivered
The three planned tests exist and were run, with the results above. They
were not committed before the code: the worker commits nothing and the
route made one commit of tests and code (ece915e2b); the revised plan
dropped that sentence, and the worker's run before the code stands for it.
No document was planned.

## Scenarios shown
- 1: the test of the three causes, item `chg`: its exact line reads
  `stale: notes R1 changed since its base <commit>`.
- 2: the same test, items `twin` (name taken) and `bad` (base not a
  commit), each by its exact line.
- 3: `--ready` holds only the fresh item (same test); "What can be planned
  now" after `intent approved` leaves out `still` (the extended test); "Now
  ready" after a completion reads `none` where `beta` was made stale by the
  merge (the new completion test).
- 4: the extended test: `old`, approved again, reads `ready`.
- 5: every other exact-line assertion in the four files passes unchanged;
  the one for `gamma` reads its stale line, as the revised meaning says.
The requirement, once added as the item says, is true of what was built,
within the boundary the item's Leaves out gives: an item that is waiting or
in progress is not marked.

## Findings
none

---

entry: 9
kind: completion
record: plan-ledger
plan: stale-item-in-lists
action: completion
route: accepted
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: I approved this change and I approved the follow-ups.
base: 17bbf03d8
summary: Plan stale-item-in-lists accepted: a stale item reads stale, with the reason, in every list, and is left out of the ready lists.
outcome: accepted

## Scenarios
All five scenarios of "A stale item is shown as stale" were reported to the
owner by the agent, from the worker's test runs (evidence entries 3, 4 and
7) and the delivery review (entry 8); the owner observed none directly.
- 1: the test of the three causes; the line of `chg` reads `stale: notes R1
  changed since its base <commit>`.
- 2: the same test; `twin` (name taken) and `bad` (base not a commit) read
  stale with their reasons.
- 3: `--ready` holds only the fresh item; "What can be planned now" leaves
  out `still`; "Now ready" after a completion reads `none`.
- 4: `old`, approved again, reads `ready`.
- 5: every other exact-line assertion passes unchanged; the one for `gamma`
  was corrected to its stale line. Last run: 85 of 85 pass in the four test
  files.

## Waived
none

## Follow-ups raised
Fifteen, all for a capability that does not exist yet (the kit itself),
all `open` by the owner's word:
`two-govkit-draft-calls-run-at-the-same-t-20261204`,
`the-planning-card-s-scope-step-asks-for-20261204`,
`small-unclear-points-met-in-planning-s-i-20261204`,
`planning-stops-to-say-the-request-back-o-20261204`,
`the-proposed-capabilities-and-wanted-ite-20261204`,
`minimum-sufficiency-is-always-considered-20261204`,
`approve-and-plan-now-has-no-route-of-its-20261204`,
`small-unclear-points-met-in-planning-s-m-20261204`,
`the-execute-card-and-the-plan-s-where-li-20261204`,
`a-handed-worker-commits-nothing-and-a-ro-20261204`,
`execution-is-slow-because-the-tests-a-ta-20261204`,
`the-kit-should-tell-an-implementation-co-20261204`,
`a-worker-s-result-wrapped-in-a-markdown-20261204`,
and the two the owner raised at the acceptance, on duplicate workspaces
and on human-friendly approvals (their ids carry the date 20261204).

## Not accepted
none

## Integrated
- Merged: 17bbf03d8 (change/stale-item-in-lists) into main
- wanted-items: added R1 · A stale item is shown as stale
- Items delivered: stale-shown-in-lists
