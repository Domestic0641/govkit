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

**Goals:** a full parallel run under 2 minutes on this 4-core host with no
failures; every reworked group proving exactly what it proved before; a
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
`check-execute` group. For `check-records` 8 and the `check-actions` groups,
whose causes are not yet known, record the cause found (process starts, git
fixtures, timers or computation) beside the timing before changing them.
Alternative rejected: rework only the named groups. The profile may show C5
moved the cost elsewhere.

### D2. The claim inventory proves nothing is lost

Before editing a group, record its inventory in `evidence.md`: the group
number and name, each case label or message passed to `expect`/problem pushes,
and the count of assertion sites. After the rework the inventory must match
item for item; a renamed message is listed as a rename with its old and new
text. The executor reviews the group's diff and confirms no assertion is
removed or weakened (no condition loosened, no case dropped, no subprocess
case turned in-process where the case's claim is about the separate command,
see D4). The inventory is a one-off record, not a durable test.

### D3. Fixtures built once per group

Where a group builds the same git repository, worktree, copy of K or stub
Paseo for each case, build one template per group in its temporary folder and
give each case a fresh copy (`cpSync` with `recursive`) or a reset
(`git reset --hard` plus `git clean -fdx` on the template's commit). Cases
that mutate shared state (stub `agents.json`, call logs) get their own copy of
those files. Fixtures are never shared across groups, so a subset run still
works and group order stays irrelevant.

### D4. Time without waiting

Replace real waits and `sleep 0.25` polling with the existing `fakeClock`
passed through the code's existing clock parameter (`c`), or, where the case
runs a separate process, with short `OSGK_*_MS` limits that keep the same
ordering (for example grace < stall < timeout stays true). Where production
code has no clock or limit injection point for a wait, add only the injection
point, defaulting to today's value; do not change behaviour. Call the exported
function in-process only when the case's claim is about the logic, not about
the command's argv, exit code, stdout or environment handling; keep at least
one subprocess case per command that a group already covers through a
subprocess.

### D5. The runner `K/bin/check-all.mjs`

- `node K/bin/check-all.mjs [<checker>[:<group>,…] …] [--jobs <n>]`. With no
  argument it runs every `K/bin/check-*.mjs` it finds (so `check-execute` is
  included automatically) plus `trace.mjs check`. `<checker>` is the short
  name (`actions`, `records`, `trace`, …).
- It translates groups to each script's own syntax (positional numbers;
  `--section=<n>` for `check-records`) and refuses a group list for a checker
  that has no subset, naming it.
- All selected checkers start at once by default (`--jobs` limits it). Output
  is buffered per checker and printed whole when it ends, each `ok`/`FAIL`
  line prefixed with the checker and suffixed with the elapsed seconds since
  the previous result line of that checker. A summary lists each checker's
  time, total wall time, and every failing group.
- Exit 0 only when every checker exits 0; otherwise 1.
- No change to the checkers' own output format is required.

### D6. The affected-checkers rule

Text, added once to `K/README.md` beside the checker list and once to
`K/docs/test-environment.md` (a short section on the no-model checkers, which
links to the README rule rather than repeating it):

> After each task group, run `node K/bin/check-all.mjs` with only the
> checkers (or groups) that cover the files the group changed. Run the full
> set, `node K/bin/check-all.mjs` with no arguments, before the delivery
> handoff and again after the merge with `main`. A plan names the affected
> checkers per task group, or points to this rule.

This change's own `tasks.md` follows the rule, which is its first use.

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
| Full parallel run under 2 min, no failures | `time node K/bin/check-all.mjs` at the end, on this host, output saved | `evidence.md` |
| Before timings | the D1 profile, same host, after the C5 rebase | `evidence.md` |
| Each reworked group proves the same claims | D2 inventories before and after, matched, plus diff review notes | `evidence.md` |
| Runner reports failure | run it once with a checker forced to fail (a temporary env or a deliberately bad group argument) and record exit 1 and the FAIL line | `evidence.md` |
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
- `K/docs/test-environment.md`: a short section on the no-model checkers that
  points to the rule (task 5.2).
- No root, `.openspec-kit/` or `docs/` change.

## Risks / Trade-offs

- **A cheaper case proves less.** Mitigated by D2 and D4's subprocess rule.
- **Shared fixture state leaks between cases.** D3 copies per case and keeps
  fixtures per group.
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
