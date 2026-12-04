# Plan: stale-item-in-lists

Items: stale-shown-in-lists

## Meaning

Approved by the owner before the tasks are written. Shown to the owner in
these words and recorded unchanged. What the change makes true is in its
items: the requirements they add, change or remove. The meaning says how.

- **Shown to the owner:** the list lines:

  ```
  - alpha: outcome of alpha — ready · touches notes · depends on nothing
  - old: outcome of old — stale: notes R1 changed since its base 7e630ff · touches notes · depends on nothing
  - twin: outcome of twin — stale: notes already has a requirement "Notes are tidy" (R2) · touches notes · depends on nothing
  ```

  The reason after `stale:` is the text `govkit open` gives in its refusal;
  several reasons are joined with `; `. Only an item that would otherwise
  read `ready` is marked: the line of a waiting or in-progress item is
  unchanged.
- **Decisions:**
  1. The lists ask the existing staleness check (`staleOf`) and nothing
     else, so a list and `govkit open` cannot disagree. Rejected: a second,
     cheaper test of staleness in the list, because two tests can drift
     apart.
  2. Staleness is added where the list lines are built (`projectItems` and
     `itemLines` in `govkit/bin/lib/inputs.mjs`), so every list gets it at
     once. Rejected: changing each caller, because one missed caller is the
     present defect again.
  3. The state the commands derive for an item stays as it is (`ready`,
     `waiting on …`, `in progress: …`); only the list line shows `stale: …`
     in the place of `ready`. So `govkit open` and completion refuse exactly
     as before, with the same codes. Rejected: a new state `stale`, because
     `open` would then answer `item-not-ready` where it now answers
     `item-stale` with the way out.
  4. Lists of ready items leave a stale item out. Rejected: keeping it
     there with a mark, by the owner's decision.
- **Measured by:**
  - `stale-shown-in-lists · A stale item is shown as stale · 1: a test changes, on the default branch, a requirement an item changes; govkit items then shows that item's line with "stale: notes R1 changed since its base <commit>" and without "ready"`
  - `stale-shown-in-lists · A stale item is shown as stale · 2: a test for each other cause (an added requirement whose name is taken; a base that is not a commit) shows the line with "stale:" and that reason`
  - `stale-shown-in-lists · A stale item is shown as stale · 3: tests show the stale item absent from govkit items --ready, from "What can be planned now" after intent approved, and from "Now ready" after a completion that made it stale`
  - `stale-shown-in-lists · A stale item is shown as stale · 4: a test drafts the stale item again and takes intent approved; its line then reads "ready"`
  - `stale-shown-in-lists · A stale item is shown as stale · 5: the existing tests that assert list lines by their exact text pass unchanged, but for one assertion in tests/govkit/complete.test.mjs, which expected a stale item (gamma, after the merge of its test) to read "ready" and is corrected to its stale line`
- **Independent review:** no
- **Budget:** 8 US dollars of model cost.
- **Leaves out:** Making planning or the plan review refuse on a stale or
  conflicting item: that is the item `wanted-items-compatible`. Marking an
  item that is waiting, in progress, delivered or dropped. Any change to
  what stale means, or to when `govkit open` and completion refuse. No
  timing measure and no document: the minimum-sufficiency pass removed
  them.
- **Research relied on:** `#2`: one function builds every item list and
  never asks whether an item is stale, and `staleOf` already holds the
  three causes `govkit open` refuses on.

## Tasks

Written after the approval: the tests, the documentation, then the tasks.
Each task traces to a line of the meaning.

### Tests

Always filled, so that the plan shows tests were considered. The project
has no testing guide or time target yet; the testing standard alone
applies. All three tests are small, in-process, and reuse the fixtures
their files already have.

- A stale item's line says stale with the reason, for each of the three
  causes, and the item is left out of `govkit items --ready` · a later edit
  of `itemLines` or `projectItems` that drops the staleness check · the
  list line is what the agent reads, so asserting the output of `items` is
  the only faithful check, and one test covers the three causes · task 1
- A stale item approved again reads `ready`, and "What can be planned now"
  after `intent approved` leaves out an item that is still stale · the
  ready-only lists calling the list function without the check · extends
  the existing test of approving a stale item again
  (`tests/govkit/action.test.mjs`), which already builds the situation ·
  task 1
- "Now ready" after a completion leaves out an item the merge made stale,
  and `govkit items` shows it stale · completion building its list from
  another view than the one the lists use · completion is the one place
  where an item goes stale in normal work, and only a completion in a
  temporary repository shows it; the fixtures of
  `tests/govkit/complete.test.mjs` already make one · task 1

### Documentation

Always filled, so that the plan shows documentation was considered. Only
two things are documented: the policy or context that shaped or constrained
the code, and documentation for users. Nothing that can be read from the
code.

- none: `govkit/docs/action-command.md` ("Opening a change") already says
  an item is ready only when it is not stale; this change makes the lists
  agree with it.

### 1. Write the three tests, and see them fail

- **Realizes:** Measured by, lines 1 to 4.
- **Do:** In `tests/govkit/action.test.mjs`: (a) a new test beside "items:
  in order, by capability, ready only, and all", with three wanted items
  besides a fresh one: one that changes R1 of `notes`, with R1 then changed
  on main; one that adds a requirement whose name main has since gained;
  one whose record has a base that is not a commit and that changes a
  requirement. Assert the exact line of each from `items(ctx(repo))`
  (`— stale: <the reason staleOf gives> · touches notes · depends on
  nothing`), that the fresh item's line reads `— ready`, and that
  `items(ctx(repo), {ready: true})` holds the fresh item only. (b) In the
  test "a stale item drafted again and left as it is…", seed one more item
  that stays stale; assert that the output of `intent approved` lists `old`
  and `fresh` under "What can be planned now" and not that item, and that
  `items` then shows `old` as `ready`. In `tests/govkit/complete.test.mjs`:
  (c) a new test in which two items change the same requirement, the plan
  for the first is accepted, and the output's "Now ready" does not hold the
  second, while `items` shows it as `stale: notes R1 changed since its base
  <commit>`.
- **Proof:** `node --test tests/govkit/action.test.mjs
  tests/govkit/complete.test.mjs`: the three new or extended tests fail on
  the list lines, and every other test passes.
- **Where:** a worker (the owner, 2026-12-04: "you need to delegate this to the worker"). Done: evidence entry 3.

### 2. Show a stale item as stale in the list lines

- **Realizes:** Shown to the owner; Decisions 1 to 4; Measured by, lines 1
  to 5.
- **Do:** In `govkit/bin/lib/inputs.mjs`: `projectItems` adds to its view
  `stale`, the reasons `staleOf(repo, item, ref)` gives for each open item
  whose state is `ready` and that has any; `view.states` is not changed.
  `itemLines` writes `stale: <reasons joined with "; ">` in the place of
  `ready` for such an item, and leaves it out when `ready` is asked. No
  caller is changed, and nothing in `plan.mjs`, `action.mjs`, `items.mjs`,
  `hand.mjs` or `complete.mjs`.
- **Proof:** `node --test tests/govkit/action.test.mjs
  tests/govkit/complete.test.mjs tests/govkit/open.test.mjs
  tests/govkit/hand.test.mjs`: the tests of task 1 pass and no existing
  assertion is edited; the one existing assertion that fails is corrected
  by task 3.
- **Where:** a worker (the owner, as for task 1). Done: evidence entry 4.

### 3. Correct the one assertion that expected a stale item to read ready

- **Realizes:** Measured by, line 5.
- **Do:** In `tests/govkit/complete.test.mjs`, in the test "two items
  touching two capabilities…", the last assertion expects the first line
  of `items --all` to be `- gamma: outcome of gamma — ready · touches notes
  · depends on nothing`. After that test's merge `gamma` is stale: change
  the expected state from `ready` to `stale: notes R2 changed since its
  base <commit>; notes already has a requirement "Notes have tags" (R3)`,
  matching the commit as `[0-9a-f]+`. Change nothing else.
- **Proof:** `node --test tests/govkit/action.test.mjs
  tests/govkit/complete.test.mjs tests/govkit/open.test.mjs
  tests/govkit/hand.test.mjs`: all pass.
- **Where:** a worker (the owner, as for task 1).
