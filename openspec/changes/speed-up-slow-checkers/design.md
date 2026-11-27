# Design: speed up the slowest checkers

Short names follow [`proposal.md`](proposal.md). Line numbers are at the base
`08f59f082`.

## Context

check-all (`openspec-kit2/bin/check-all.mjs`) runs one process per group, at
most `--jobs` at once, longest first. Two exceptions shape the run's floor:

- `NO_SPLIT` (`check-all.mjs:50`) keeps `interface` whole, because group 9
  (`check-interface.mjs:865`) reads `OUTPUTS`, which `node()`
  (`check-interface.mjs:105`) fills for every call of `bin/session.mjs`,
  `bin/model-roles.mjs` and `bin/osgk.mjs`. Its guard at `:882` relaxes under
  any subset. Run whole, the unit took 132 s.
- check-execute runs alone after the parallel set (`check-all.mjs:229–233`),
  because its last line (`check-execute.mjs:692`) fails the run when it takes
  over 60 s. Alone, it took 59 s, added to the end of the run.

The rest of the time is in single check-complete groups (12: 93 s, 17: 90 s,
10: 55 s, 15: 53 s) and check-session 12 (64 s, kept).

## Goals and non-goals

Goals: a full run of 240 s or less on a quiet host (1-minute load below 4 at
the start); every group still runs; no group proves less.

Non-goals: changing check-session 12; per-checker budgets; v2 testing rules;
area-based selection; any production command change; any group K2 changed
without asking the owner first.

## Decisions

### D1. check-interface: scan each output when it is captured

- Move the output scan from group 9 into `node()`. After `node()` captures an
  output of `session`, `model-roles` or `osgk`, it scans each line with the
  same rules group 9 uses now: replace `TMP` paths with `<tmp>`, skip
  `adapter-not-built (stop)` lines, and test `HARNESS`.
- Each finding goes to a module-level list of pending findings. `group()`
  clears that list before running a group and adds its entries to the group's
  problems afterwards, with the same text as now:
  `the output of <script> <first arg>: <line>`, deduplicated within the group.
  The group that ran the command then fails with that finding.
- Factor the line test into one exported function, `harnessInOutput(text)`,
  used by `node()` and by group 9's planted-name test.
- Group 9 keeps its `framework.md` check (`harnessInF`), its checked-script
  check and its planted `context-rules` test. It gains a planted-name test of
  the output scan: `harnessInOutput` finds a planted `paseo run` line and
  ignores a `<tmp>` path and an `adapter-not-built (stop)` line. It no longer
  reads `OUTPUTS`, and the `OUTPUTS.length > 50` guard goes. Its purpose, a
  check that the scan saw something, is covered because the scan now runs
  inside `node()` and cannot be skipped. The task 1.1 inventory records the
  set of scanned calls for the whole checker before and after.
- `OUTPUTS` is removed if nothing else reads it.
- check-all removes `interface` from `NO_SPLIT` and updates the comment at
  `check-all.mjs:46–49`.

Alternative rejected: write `OUTPUTS` to a shared file that a final group 9
unit reads. It couples the units through the file system and keeps a
whole-run dependency.

Risk: another check-interface group may share state with an earlier group.
Before splitting, task 1.1 repeats the predecessor's audit (module-level
collectors and guards that relax under a subset). Task 1.4 runs each group
alone. A group that fails only when run alone is fixed only if the fix keeps
its claim. Otherwise it goes to the owner.

### D2. check-execute in the parallel set

- check-execute accepts `--no-time-limit`. It removes that flag before
  reading group numbers. With the flag set, it skips the 60 s check at
  `:692` and still prints its summary line with the seconds. The respawn at
  `:10` passes the flag on unchanged.
- check-all passes `--no-time-limit` to check-execute's unit and runs it in
  the parallel set. `ALONE` and the separate alone phase are removed.
  check-all's 600 s unit limit still applies.
- A direct run of `node bin/check-execute.mjs` keeps the 60 s check.
- Update the comment that cites the earlier design note
  (`check-all.mjs:3`, `:46–49`, `:229–230`, "D8") to say that check-execute
  runs in the parallel set without its wall limit, and that the limit is a
  claim about a direct run.

Alternative rejected: split check-execute into groups as well. Its time
alone is 59 s and it is not on the critical path once it runs in parallel.

### D3. check-complete: profile, then remove the measured cause

- Profile first. On a quiet host, run each check-complete group alone
  (`check-all complete:<n>`) and record the time of every group. The rework
  set is groups 12, 17, 10 and 15, plus every other group over 40 s in that
  profile, except check-session 12. Groups 22–26 exist only on K2's branch
  and are not in this set.
- For each group in the set, record the measured cause beside its time:
  process starts (how many and of what), git fixture builds, real waits and
  where they come from, or computation.
- Apply the technique that removes that cause, following the 2026-11-24
  change `speed-up-framework-test-scripts`
  (`openspec/changes/archive/2026-11-24-speed-up-framework-test-scripts/design.md`,
  D2–D4):
  - **Fixture templates:** build one repository template per group and give
    each case a fresh copy. Never reset a shared fixture with
    `git reset` or `git clean`. A linked worktree is added per case, or
    repaired in the copy, and must resolve inside its own copy.
  - **No real waits:** a fake clock, or short `OSGK_*_MS` limits that
    already exist, instead of sleeps and real timeouts.
  - **In-process calls:** only where a case's claim concerns the logic, not
    the separate command. Each such move is listed in `evidence.md` with the
    case and the reason.
- If the measured cause has no technique that keeps the claim, record that
  and leave the group unchanged. If the target is then missed, apply the
  reconsideration note below.

### D4. The assertion inventory proves nothing is lost

- Before editing a group, record its inventory in `evidence.md`: group number
  and name, each case label or failure message, and the count of assertion
  sites (`expect(...)` calls and direct `p.push`/`problems.push`). For
  check-interface, also record the set of calls scanned for harness names
  across the whole checker.
- After the rework the inventory must match item for item. A renamed message
  is listed as a rename with old and new text. Group 9's moved output check
  is listed as a move with its new home in `node()`.
- The executor reviews each reworked group's diff and confirms that no
  condition is loosened, no case is dropped, and no case whose claim is about
  the separate command becomes in-process.
- The inventory is a one-off record, not a durable test.

### D5. Run discipline

Every timing runs one at a time, and only when the 1-minute load is below 4.
Full runs use `check-all --detach` and `--status`. Each group's before and
after time is the best of two runs alone, with the load noted.

## Risks

- **check-interface groups depend on each other.** Covered by the task 1.1
  audit and the task 1.4 runs of each group alone.
- **Fixture copies change what a case sees.** Covered by the D3 copy rules
  and the D4 inventory and diff review.
- **K2 overlap.** K2 adds check-complete groups 22–26 and edits
  check-interface outside `node()` and group 9. Merge `main` before Change
  Complete. Ask the owner before reworking any group that K2 changed.
- **Host noise.** Timings vary with load. D5's quiet-host rule and two full
  runs limit this, but do not remove it.

## Reconsideration

If both full runs on a quiet host take over 240 s after this change, record
the slowest units. Do not widen scope. Per-group budgets, or a change to the
check-session 12 claim, go to the action-framework roadmap decision named in
the proposal.
