# Design: test rules with numbers

## Context

- `osgk-test` runs `FAST_TEST_FILES` (default) or `INTEGRATION_TEST_FILES`
  (`--integration`) from `scripts/test-inventory.mjs`, minus paused files, in
  one `node --test` run with the Git isolation preload.
- `scripts/pre-integration-check.mjs` runs every `tests/*.test.mjs` minus
  paused files, or only `SKIP_MODE_TESTS` when only skip-list paths changed.
  The inventory does not list every test file; the pre-integration check
  does not use it.
- `scripts/paused-tests.mjs` lists 9 paused files. This change leaves that
  list and `OSGK_RUN_HEAVY` as they are; Item 3 removes them. No task sets
  `OSGK_RUN_HEAVY=1`.
- Node is v22 on this VPS (4 CPUs). `--test-timeout` applies to every test in
  one `node --test` run, so different timeouts need separate runs.

## Decisions

### D1. Sizes and limits live in `scripts/test-inventory.mjs`

Add `TEST_SIZES`, a frozen map from every unpaused `tests/*.test.mjs` path to
`'small'` or `'medium'`, and `TEST_LIMITS`, a frozen map from path to
`{ fileSeconds?, exempt?: ['clone' | 'nested-runner' | 'small-spawn'] }`.
Keep `FAST_TEST_FILES` and `INTEGRATION_TEST_FILES` unchanged in meaning;
Item 2 decides whether to remove them. One file keeps the inventory and its
limits together and is easy to compare with the merge base.

Initial sizes come from what each file does (any `child_process`, Git
isolation import or kit module that spawns means medium), confirmed by the
measurement in D5. Initial `TEST_LIMITS` entries are only for files that
measure over a default or break a static rule today.

### D2. Budgets, timeouts and constants

In `scripts/test-rules.mjs`: `BUDGETS = { small: { test: 1 }, medium:
{ test: 10, file: 60 }, lane: 300 }` seconds, and `TIMEOUT_FACTOR = 2`.
A file's limit is `TEST_LIMITS[path].fileSeconds` or its size's file budget
(a small file's file budget is 60 s). Over budget is reported; over
`TIMEOUT_FACTOR ×` budget fails. The lane total is reported only, against
300 s, with the note "reporting only until test-suite-standards Item 2".

If D5's measurement shows any unpaused test over 20 s on its own, stop and
return to planning: per-test exemptions are not designed here.

### D3. Running by size

A shared runner function in `scripts/test-rules.mjs`, used by both entry
points, takes the selected files and:

1. runs the static check (D4) and stops with a non-zero exit on failure;
2. groups files by size and runs one `node --test` per non-empty group, with
   `--test-timeout=2000` for small and `--test-timeout=20000` for medium,
   keeping the existing preload (`osgk-test`) or no preload
   (pre-integration check, as today), `--test-reporter=spec` to stdout and a
   timing reporter (`scripts/test-timing-reporter.mjs`) to a temporary file
   through `--test-reporter-destination`;
3. reads per-file durations from the timing file, compares each with its
   limit (D2), prints one line per over-budget or over-timeout file and a
   final `lane: <s> s of 300 s budget (reporting only)` line;
4. fails when any `node --test` run failed or any file exceeded its timeout.

The timing reporter writes one JSON line per file from Node's file-level
`test:pass`/`test:fail` events (the events whose `nesting` is 0 and whose
`name` is the file path under process isolation), with `duration_ms`. If
Node v22 does not give a reliable file-level duration, the executor records
the observation and uses the wall time of running each file in its own
`node --test` process instead; any other approach returns to planning.

### D4. Static check

`checkTestRules({ files, read, sizes, limits, baseLimits })` in
`scripts/test-rules.mjs` is a pure function returning a list of
`{ file, rule }` problems. The CLI wrapper (`node scripts/test-rules.mjs
--check`) supplies the real `tests/` listing, file contents, inventory and the
merge-base inventory read with `git show <merge-base>:scripts/test-inventory.mjs`
(merge base with `origin/HEAD`'s branch, as `selectSuite` resolves it). Rules:

- `no-size`: an unpaused test file has no `TEST_SIZES` entry;
  `large-size`: an entry is `large` or not `small`/`medium`;
  `stale-size`: an entry names a missing or paused file.
- `small-spawn`: a small file imports `child_process`/`node:child_process` or
  `./support/git-isolation.mjs`.
- `nested-runner`: a file passes `'--test'` as a process argument or imports
  `run` from `node:test`.
- `clone`: a file contains `'clone'` as a Git argument or `git clone`.
- `ratchet`: compared with the base, a `TEST_LIMITS` entry is new, a
  `fileSeconds` value is higher, or an `exempt` list gains a rule. When the
  base cannot be resolved, the ratchet rule fails closed with
  `ratchet-base-unresolved`.

An `exempt` entry suppresses only its named rule for its file. Transitive
spawning through kit modules is not caught statically; the small timeout
catches its cost. This limitation is recorded in `docs/testing.md`.

### D5. Measurement on a quiet host

Before setting sizes and limits, run on this VPS when the 1-minute load
average is under 1.0 and no other test run is active: each unpaused file
alone, three times, keeping the median; then the whole unpaused lane once
through the pre-integration selection of all files. Record the date, commit,
load, Node version and per-file medians in `docs/testing.md` and the raw
output under `evidence/measurement/`. Compare with the 520 s run to explain
the rise as far as the data allow; unknowns stay stated as unknown.

### D6. Entry points

- `osgk-test` keeps its arguments and tiers; it calls the D3 runner with the
  tier's unpaused files and the preload.
- `pre-integration-check.mjs` keeps `selectSuite` and the catalog check; it
  calls the D3 runner with the selected files. Skip mode still runs its two
  tests, under the same rules.

## Alternatives rejected

- **Documentation only.** That is what the earlier proportionality rules did,
  and they failed.
- **A separate limits file (JSON).** One more file to keep consistent with
  the inventory; the ratchet would still need the merge base.
- **One global timeout.** A medium timeout would let small files spawn
  processes unnoticed.
- **Failing on budget.** A busy host would fail honest runs; the roadmap
  makes the timeout the only failure.

## Risks

- **Busy host.** Timeouts are twice the budget; a run on an overloaded host
  can still fail. The message names the file and its limit so the cause is
  visible.
- **Reporter details across Node versions.** D3's fallback covers it.
- **Static rules miss indirect patterns.** Accepted; timeouts back them up.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| Each static rule (`no-size`, `large-size`, `stale-size`, `small-spawn`, `nested-runner`, `clone`, `ratchet`, `ratchet-base-unresolved`) fires on a violating input and not on a clean or exempted one | New small tests in `tests/test-rules.test.mjs` calling `checkTestRules` with inline inputs |
| Per-file limit check reports over-budget, fails over-timeout, honours `fileSeconds`, and reports the lane total without failing | New small tests on the pure limit function with inline timings |
| The real repository passes the static check | `node scripts/test-rules.mjs --check` exits 0 |
| Both entry points run under the rules and report timings | One real `./osgk-test`, `./osgk-test --integration` and `node scripts/pre-integration-check.mjs` run; output kept under `evidence/` |
| Measurements are real | D5 raw output under `evidence/measurement/` |
| No paused file runs | Entry-point output shows the paused-skip line; no task sets `OSGK_RUN_HEAVY` |
| Spec and plan valid | `openspec validate test-rules --strict` |

The new tests are small and cheap; they join the existing
`pre-integration-selection`-style table in `docs/testing.md` as one new group,
`test-rules`. Agent-behaviour surfaces: `docs/testing.md`'s new "Test rules"
section instructs agents writing tests. Its proof is mechanical: the static
check and timeouts refuse violations. No live agent check is planned; the
owner can ask for one in Plan Review.

## Effect envelope

- Local edits, test runs and measurement runs in this worktree, on this VPS.
- `npm ci` in this worktree if `node_modules/` is absent (lockfile-exact,
  untracked).
- No paused-file runs, no publication, no remote effects, no Windows hosts,
  no installs outside this worktree.

## Documentation Plan

`docs/testing.md`:

- New section "Test rules" after the group table: the review's causes
  (from the roadmap's "Why this roadmap exists"), each rule with its reason,
  budgets and timeouts (D2), the entry rule and ratchet (D1, D4), the static
  rules and their limitation (D4), and how to run the check.
- New subsection "Measurements, 2026-11" (D5).
- New group row `test-rules` in the group table.
- "Paused heavy tests": replace the advice to run paused files by hand with
  the owner's 2026-11-15 decision that they stay unrun until Item 3 fixes or
  deletes each one, and that no check covers those areas until then.

No other document changes. Comments at the top of `osgk-test` and
`pre-integration-check.mjs` mention the rules in one line each.
