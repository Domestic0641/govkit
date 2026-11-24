# Design: faster openspec-kit2 checker runs

Short names follow [`proposal.md`](proposal.md).

## Context

The checkers are plain Node scripts with no shared test library. Each defines
`group(n, name, fn)`, prints one `ok  `/`FAIL` line per group, and accepts a
group subset: positional numbers for `check-actions`, `check-session` and
`check-interface`, `--section=<n>` for `check-records`; `check-framework`,
`check-server` and `trace.mjs check` have no subset. The costs are mostly
process starts, repeated `git init`/worktree fixtures and real timers
(packet evidence). `fakeClock` already exists in `check-session.mjs` (line
1043 at the base) and the `OSGK_DISPATCH_*_MS`, `OSGK_IDLE_WAIT_MS` and
`OSGK_PASEO_TIMEOUT_MS` limits already exist.

## Goals / Non-Goals

**Goals:** a full parallel run passing in about 4–4.5 minutes on this shared 4-core host (D8;
the original 2-minute goal is superseded); every reworked group proving exactly what it proved before; a
runner; one written affected-checkers rule.

**Non-goals:** a test framework, registry or shared harness rewrite; reuse of
a pass on an unchanged tree (`area-based-test-selection`); changes to
`scripts/pre-integration-check.mjs`, `tests/` or the release payload; editing
C5's plan; changing what any production command does.

## Decisions

### D1. Profile first, then choose the groups

Before any rework, after rebasing onto `main` with C5 merged, run every
checker with per-group timing (the runner of D5 is built first for this
reason) and record the table in `evidence.md`. The rework set is the six named
groups plus every other group over 15 s in that profile, including any
`check-execute` group. Groups are identified by name and re-resolved to their
numbers after the rebase, since C5 may renumber them. For every selected group
record the measured cause (process starts and how many, git fixture builds,
real waits and where they come from, or computation) beside its timing before
changing it; the rework of each group targets that recorded cause, not a fixed
technique. Plan Review round 1 found, for example, that `check-session` 21
already runs on `fakeClock` (its cost is likely the ~16 repository, worktree
and stub builds and a stub `node` process per poll step), and that
`check-interface` 7's `sleep 0.25` loops wait on a detached `closeSelf`
process whose 2 s polling is hard-coded in `session.mjs`. Take the best of two
runs for each timing and note the host load. Alternative rejected: rework
only the named groups. The profile may show C5 moved the cost elsewhere.

### D2. The claim inventory proves nothing is lost

Before editing a group, record its inventory in `evidence.md`: the group
number and name, each case label or failure message, and the count of
assertion sites. Assertion sites are every form the checker uses to record a
problem: `expect(...)` and direct `problems.push`/`p.push` in
`check-actions`, `check-session` and `check-interface`, and `eq(...)`,
`refused(...)` and direct pushes in `check-records`; the executor lists any
other helper form found in a reworked group. Every process-to-function move
(D4) is listed in `evidence.md` with the case and the reason its claim
concerns the logic, not the command. When any `check-interface` group is
reworked, the inventory also records `check-interface` group 9's captured
`OUTPUTS` count and the set of captured commands before and after; the set
must not shrink, since group 9 checks every output the other groups capture. After the rework the inventory must match
item for item; a renamed message is listed as a rename with its old and new
text. The executor reviews the group's diff and confirms no assertion is
removed or weakened (no condition loosened, no case dropped, no subprocess
case turned in-process where the case's claim is about the separate command,
see D4). The inventory is a one-off record, not a durable test.

### D3. Fixtures built once per group

Where a group builds the same git repository, worktree, copy of K or stub
Paseo for each case, build one template per group in its temporary folder and
give each case its own fresh copy; never reset a shared fixture with
`git reset`/`git clean`, which does not undo ref, branch, config, index or
worktree-list changes. Linked worktrees need care, because a copied
worktree's `.git` file points at the template by absolute path. Copy only the
main repository (`cpSync` recursive, or `git clone --local`) and add the
worktree per case with `git worktree add`, or run `git worktree repair` in the
copy; then confirm the case's worktree resolves inside its own copy. Per-case
names that key state (for example group 21's change name `c<n>` and branch
`change/<k>`) are either kept per case on the copy or created per case after
the copy. Cases that mutate shared stub state (`agents.json`, call logs) get
their own copy of those files. Fixtures are never shared across groups, so a
subset run still works. Group order matters only where a group reads what
others captured (`check-interface` group 9, see D2); the runner always runs a
checker's groups in its own order.

### D4. Time without waiting

Replace real waits and `sleep 0.25` polling with the existing `fakeClock`
passed through the code's existing clock parameter (`c`), or, where the case
runs a separate process, with short `OSGK_*_MS` limits that keep the same
ordering (for example grace < stall < timeout stays true). Where production
code has no clock or limit injection point for a wait (for example the 2 s
polling in `session.mjs` that `check-interface` 7 waits on), add only the
injection point (an `OSGK_*_MS` variable or clock parameter), defaulting to
today's value; do not change behaviour. Call the exported
function in-process only when the case's claim is about the logic, not about
the command's argv, exit code, stdout or environment handling; keep at least
one subprocess case per command that a group already covers through a
subprocess.

### D5. The runner `K/bin/check-all.mjs`

- `node K/bin/check-all.mjs [<checker>[:<group>,…] …] [--jobs <n>]`. With no
  argument it runs every `K/bin/check-*.mjs` it finds except itself
  (`check-all.mjs` is excluded explicitly), so `check-execute` is included
  automatically, plus `trace.mjs check`. `<checker>` is the short
  name (`actions`, `records`, `trace`, …).
- It translates groups to each script's own syntax (positional numbers;
  `--section=<n>` for `check-records`) and refuses a group list for a checker
  that has no subset, naming it.
- All selected checkers start at once by default (`--jobs` limits it). Output
  is buffered per checker and printed whole when it ends, each `ok`/`FAIL`
  line prefixed with the checker and suffixed with the elapsed seconds since
  the previous result line of that checker. A summary lists each checker's
  time, total wall time, and every failing group.
- For every requested group it confirms that the checker printed that
  group's result line; a missing line (a mistyped or removed group, which the
  checkers silently skip) is reported and counted as a failure. A
  non-numeric group is refused before anything starts.
- Exit 0 only when every checker exits 0 and every requested group reported;
  otherwise 1.
- No change to the checkers' own output format is required.

### D6. The affected-checkers rule

Text, added once to `K/README.md` beside the checker list.
`K/docs/test-environment.md` §4 step 1, which today lists only four of the
checkers, is replaced by `node bin/check-all.mjs` and a link to the README
rule, so the document has one checker instruction:

> After each task group, run `node K/bin/check-all.mjs` with only the
> checkers (or groups) that cover the files the group changed; the bin
> table above says what each checker covers. Run the full
> set, `node K/bin/check-all.mjs` with no arguments, before the delivery
> handoff and again after the merge with `main`. A plan names the affected
> checkers per task group, or points to this rule.

This change's own `tasks.md` follows the rule, which is its first use.

### D7. Direct calls for the spawn-bound groups (Execute escalation 1)

The first execution (evidence §6.1) found that every remaining slow group is
bound by process starts, one `node` or `git` per case, not by fixtures or
timers, and reached 240 s against the 2-minute target. The owner chose to
continue (2026-11-24, "1"). This applies D4's existing permission; it widens
nothing.

- **Groups:** `check-actions` 7, 14, 16, 26 and any other `check-actions`
  group over 15 s in the latest run; `check-interface` 2, 4 and 7;
  `check-execute` 11 and 13. Others only if the target is still missed.
- **What converts:** a case whose claim is the logic (a route's decision, a
  record's content, a refusal's reason, a helper's result) calls the exported
  function in-process with the same inputs. Where the command is only a thin
  wrapper over an export, import it; where logic is not exported, add only an
  export, with no behaviour change.
- **What stays a process:** at least one case per command that the group
  already ran as a process (argv, exit code, stdout, environment); every case
  whose claim is concurrency, process isolation, a detached process or the
  command's own argv/exit handling; `git` calls that are the claim (refs,
  worktrees). `check-interface` group 9 must keep its 106-output, 16-command
  captured set: converted cases still record their output into `OUTPUTS`, or
  a retained process case covers that command's output.
- **Record:** every converted case is listed in `evidence.md` (checker,
  group, case, the command it no longer starts, and why its claim is the
  logic); the D2 inventory must still match.
- **`check-execute`'s 60 s limit:** it is the checker's own claim ("runs
  alone in under 60 seconds"). It is measured alone, as written, not under
  the parallel run's load; record the solo time.

### D8. The measured target and `check-execute` alone (Execute escalation 2)

On 2026-11-24 the owner accepted the measured result ("Accept and complete",
answering the option-1 recommendation). The full run needs at least 2.4 min
of CPU on four cores, so the 2-minute target is replaced by: a full
`check-all` run that passes, takes about 4–4.5 minutes on this shared host
(305 s before), keeps every check, and reports per-group times.
`check-all` runs `check-execute` alone after the parallel set has finished,
so its own "alone in under 60 seconds" limit is tested as written. A run
naming only `execute` is unchanged.

## Effect envelope

Edits under `K/bin/` (checkers, new runner, injection points only in
production code), `K/README.md`, `K/docs/test-environment.md`, and this
change's folder. Local runs of the checkers. No pushes beyond the balanced
publication policy's required checkpoints, no roadmap or other change edits.

## Specification impact

`skip_specs: true`. K is outside the release payload
(`.openspec-kit/distribution.txt`) and governs nothing, and no accepted
specification under `openspec/specs/` describes the checkers. Every checker
keeps proving the same claims (D2), so no accepted behaviour changes.

## Evidence and Acceptance Plan

| Claim | Proof | Where |
| --- | --- | --- |
| Full run passes in about 4–4.5 min on this shared host (D8; originally "under 2 min", superseded) | `time node K/bin/check-all.mjs` at the end, on this host, output saved | `evidence.md` |
| Before timings | the D1 profile, same host, after the C5 rebase, best of two runs, host load noted | `evidence.md` |
| Each reworked group proves the same claims | D2 inventories before and after, matched, the list of process-to-function moves, group 9's captured-output set, plus diff review notes | `evidence.md` |
| Runner reports failure | run it once with a temporarily forced failing case (reverted before commit) and record exit 1 and the FAIL line; run `check-all actions:999` and record exit 1 for the missing group | `evidence.md` |
| D7 conversions keep every claim | the list of converted cases with reasons; inventory match; group 9's set unchanged; `check-execute` alone under 60 s | `evidence.md` |
| Runner does not start itself | a full run's summary lists no `check-all` entry | `evidence.md` |
| Group translation | `check-all records:8 actions:7` runs only those groups | `evidence.md` |
| Production behaviour unchanged | any added injection point defaults to today's value; the existing checkers pass | diff + full run |

Tests retention: no durable test is added; the runner is proved by the runs
above. The D2 inventory is a one-off record. The existing groups are kept and
only made cheaper.

Agent-behaviour surfaces: the D6 rule is planning and execution guidance read
by agents writing or executing future plans. Proof: this change's own
`tasks.md` applies the rule and its executor's runs are recorded in
`evidence.md` (a faithful demonstration of the guidance being followed). No
other instruction surface changes.

## Documentation Plan

- `K/README.md`: add `check-all.mjs` to the bin table and the D6 rule beside
  the checker commands (task 5.1).
- `K/docs/test-environment.md`: replace §4 step 1's checker list with
  `node bin/check-all.mjs` and a link to the README rule (task 5.2).
- No root, `.openspec-kit/` or `docs/` change.

## Risks / Trade-offs

- **A cheaper case proves less.** Mitigated by D2 and D4's subprocess rule.
- **Shared fixture state leaks between cases.** D3 gives each case a fresh
  copy with its worktree resolved inside it, and keeps fixtures per group.
- **Parallel runs contend on CPU or temp space,** making timer-based cases
  flaky. D4 removes real timers; `--jobs` allows limiting.
- **The 2-minute target is not reached.** Report the measured figure and the
  remaining slow groups in `evidence.md` and return to the planner rather
  than weakening any check.
- **C5 changes the files again before merging.** Execution starts only after
  C5 merges (proposal, sequencing).

## Migration Plan

None; existing per-script commands keep working.

## Open Questions

None.
