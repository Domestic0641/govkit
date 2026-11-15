# Proposal: test rules with numbers

## Why

OSGK's tests have no size and no time limit. The only limit is the 900 s
integration-check timeout. The current tiers, `FAST` and `INTEGRATION` in
`scripts/test-inventory.mjs`, say nothing about cost, so a slow test can be
added without anything noticing. A full pre-integration check went from about
175 s (2026-11-02) to about 520 s (2026-11-12), and the owner paused every file
over 10 s. The 2026-11-15 review found the cause was many reasonable local
decisions with no number that could stop them. Qualitative proportionality
rules already existed and did not prevent it.

## Origin

- **Owner direction:** on 2026-11-15 the owner said "Start item 1" and then
  approved the Item 1 plan preview ("Appprve") in planner session
  `01a1e130-5c62-70a5-8510-865b75b0b383`. The owner asked how small projects
  avoid this ceremony; the answer recorded there is that Item 1 changes only
  this repository's own tests and tooling, and that small-project minimums
  belong to Item 4's plan.
- **Roadmap trace:** `roadmaps/test-suite-standards/roadmap.md` Item 1
  (`test-rules`), published at `b438a26b5`. The roadmap is not edited.
- **Owner decision carried:** no paused test is re-enabled or run, by hand or
  on a schedule, until Item 3 fixes or deletes it.
- **Improvement packets:** 10 active packets scanned.
  `area-based-test-selection` is related but the roadmap defers it to after
  Item 2; it is unused and unchanged. The other 9 are unrelated. None are
  used or changed.
- **Overlap:** no other active change in this repository touches
  `osgk-test`, `scripts/test-inventory.mjs`, `scripts/pre-integration-check.mjs`
  or `docs/testing.md`.
- **Divergence from the preview:** the preview named "a delta to
  `project-integration-check`". That capability is the Kit's
  `./osgk integration-check` helper contract, which hosted projects use; the
  limits here belong to this repository's own test tooling, which no accepted
  spec owns. The plan therefore adds a new capability,
  `repository-test-limits`, and leaves `project-integration-check` unchanged.
  The outcome, rules and scope are as confirmed. Plan Review can return this
  to the owner.

## What Changes

1. **Measure once on a quiet host,** paused files excluded: each unpaused
   file alone and the whole change lane. Record per-file times, the review's
   causes and the reason for each rule in `docs/testing.md`.
2. **Rules** in a new "Test rules" section of `docs/testing.md`:
   - **Small:** in-process only; no subprocess, no `git`, no network.
     Budget 1 s per test.
   - **Medium:** temporary folders and `git`/`openspec` subprocesses allowed.
     Budget 10 s per test and 60 s per file.
   - **Large:** not allowed in the change lane. With no slow lane yet, a new
     large test is refused. Paused files stay paused.
   - **Change lane:** budget 5 minutes for all unpaused files.
   - **Budget and timeout:** budgets are judged on a quiet VPS; the timeout,
     twice the budget, is the only thing that fails a run.
   - **Entry rule:** new and changed tests get the limits at once. An
     existing file over a default keeps its measured time as its limit,
     recorded in a checked-in limits list, and that limit may only go down.
     The 5-minute lane limit is reported and never fails; Item 2 decides
     whether it becomes a failing limit.
3. **Enforcement** in `./osgk-test` and `scripts/pre-integration-check.mjs`:
   a size for every test file, per-test timeouts by size through
   `node --test --test-timeout`, per-file time checked against its limit,
   and the lane total reported.
4. **A static check** that fails when a test file has no size, a small file
   spawns processes or `git`, a test runs the Node test runner inside a test,
   or a file runs `git clone` without a recorded exemption (until Item 2),
   and when a recorded limit or exemption is raised or added.

Paused files stay unrun: the runner refuses any file without a size, and the
"set OSGK_RUN_HEAVY=1" hint and the "undo the pause" advice are removed.
Removing the pause mechanism stays with Item 3.

Removed from scope: fixing any slow test (Item 2), the paused files
(Item 3), the Kit standard and anything hosted projects see (Item 4), CI,
a slow lane, a budget command and a host lock.

## Capabilities

### New Capabilities

- `repository-test-limits`: sizes, limits, enforcement and the static check
  for this repository's own test suite.

### Modified Capabilities

None.

## Impact

- `osgk-test`, `scripts/test-inventory.mjs`, `scripts/pre-integration-check.mjs`,
  a new `scripts/test-rules.mjs` and its reporter, a new
  `tests/test-rules.test.mjs`, and `docs/testing.md`.
- No `.openspec-kit/` payload change, so no hosted project is affected.
- No roadmap writes, no Windows hosts, no publication.
