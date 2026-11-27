# Design: speed up the slowest checkers

Short names follow [`proposal.md`](proposal.md). Line numbers are at the base
`08f59f082`. Plan Review round 1 decisions A, B and C (owner, 2026-11-27)
set this design; see [`plan-review.md`](plan-review.md).

## Context

check-all (`openspec-kit2/bin/check-all.mjs`) runs one process per group, at
most `--jobs` at once (default: the core count), longest first. In the
predecessor's full run the units added up to 1,122.6 s on 4 workers:

| Checker | Total unit time |
| --- | --- |
| complete | 385.7 s |
| actions | 250.3 s |
| session | 176.5 s |
| interface (whole) | 132.0 s |
| records | 115.0 s |
| execute (alone) | 59.2 s |
| framework, server, trace | 3.9 s |

The parallel phase took about 266 s, close to its total divided by 4, so it
is limited by total work. check-execute then ran alone for 59 s, because its
last line (`check-execute.mjs:692`) fails a run over 60 s.

## Goals and non-goals

Goals: a full run of 240 s or less on a quiet host (1-minute load below 1 at
the start); every group still runs; no group proves less, except the
disclosed check-execute limit (D2).

Non-goals: changing check-session 12; splitting check-interface; per-checker
budgets; v2 testing rules; area-based selection; any production command
change; any group K2 changed, without asking the owner first.

## Decisions

### D1. Cut total work, chosen by profile

- Profile every group of every checker alone (best of two, D5). check-interface
  and the checkers without groups are timed whole; check-interface's groups are
  also timed with its plain group argument (`node bin/check-interface.mjs <n>`)
  to find where its time goes.
- Target: projected total unit time about 900 s or less. With 4 workers that
  gives about 225 s plus scheduling slack.
- Rework set: start with check-complete 12, 17, 10 and 15. Add the next
  largest groups from any checker until the projected total meets the target.
  Projection: the measured total minus each reworked group's expected saving,
  recalculated from the measured after-time as each group is done. Exclude
  check-session 12.
- For each group in the set, record the measured cause beside its time:
  process starts (how many and of what), git fixture builds, real waits and
  where they come from, or computation.
- Apply the technique that removes that cause, following the 2026-11-24
  change `speed-up-framework-test-scripts`
  (`openspec/changes/archive/2026-11-24-speed-up-framework-test-scripts/design.md`,
  D2–D4):
  - **Fixture templates:** build one repository template per group and give
    each case a fresh copy. Never reset a shared fixture with `git reset` or
    `git clean`. A linked worktree is added per case, or repaired in the
    copy, and must resolve inside its own copy.
  - **No real waits:** a fake clock, or short `OSGK_*_MS` limits that already
    exist, instead of sleeps and real timeouts.
  - **In-process calls:** only where a case's claim concerns the logic, not
    the separate command. Each move is listed in `evidence.md` with the case
    and the reason.
- check-interface stays whole (`NO_SPLIT` unchanged): group 9 reads `OUTPUTS`,
  which every other group fills. Its groups may be reworked in place; when one
  is, the D4 inventory also records the set of calls captured in `OUTPUTS`,
  which must not shrink.
- A group whose cause has no claim-preserving technique is recorded and left
  unchanged; the next largest group is taken instead.

### D2. check-execute in the parallel set of a full run

- check-execute accepts `--no-time-limit`. With it, the 60 s check at `:692`
  is skipped and the summary line still prints the seconds. Group parsing
  already ignores non-numeric arguments (`:21`), and the respawn at `:10`
  passes the flag on.
- check-all, when the run has units other than check-execute, passes
  `--no-time-limit` to check-execute's unit and runs it in the parallel set.
  It prints a note after the summary:
  `note: execute took <s> s in the parallel set (its 60 s limit is checked by
  "check-all execute" or a direct run)`. The note never fails the run.
  The 600 s unit limit still applies.
- `check-all execute` (only that checker) and a direct
  `node bin/check-execute.mjs` keep the limit.
- Owner decision B accepts that a full run no longer enforces the 60 s limit.
- Update the comments at `check-all.mjs:3`, `:46–49`, `:229–230`, the
  `execute` refusal text (`:109`), and `check-execute.mjs:4` and `:7`.

### D3. Overlap with K2

K2 (non-github-local-integration) adds check-complete groups 22–26 and edits
check-interface. Before reworking a group, compare it with K2's branch
(`git diff main...change/non-github-local-integration -- <file>`). If K2
changed that group, ask the owner first. Merge `main` before Change Complete.

### D4. The assertion inventory proves nothing is lost

- Before editing a group, record in `evidence.md`: group number and name, each
  case label or failure message, and the count of assertion sites (`expect(...)`,
  `eq(...)`, `refused(...)` and direct `p.push`/`problems.push`; list any other
  helper form found).
- After the rework the inventory must match item for item. A renamed message
  is listed as a rename with old and new text.
- The executor reviews each reworked group's diff and confirms that no
  condition is loosened, no case is dropped, and no case whose claim is about
  the separate command becomes in-process.
- The inventory is a one-off record, not a durable test.

### D5. Run discipline

Every timing runs one at a time, and only when the 1-minute load is below 1
(`uptime` first; wait otherwise). Record the load. Each group's before and
after time is the best of two runs alone. Full runs use `check-all --detach`
and `--status`.

## Risks

- **Rework weakens a group.** Covered by D4's inventory and diff review.
- **Fixture copies change what a case sees.** Covered by D1's copy rules.
- **The profile target is not reachable without weakening a claim.** Then the
  reconsideration note applies.
- **K2 overlap.** D3.
- **A load below 1 is rare on this host.** Waiting may be long; the executor
  polls `uptime` and does not lower the condition.

## Reconsideration

If both full runs take over 240 s after this change, record the slowest units
and the total. Do not widen scope. Per-group budgets, or a change to the
check-session 12 claim, go to the action-framework roadmap.
