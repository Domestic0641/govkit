# Design: test rules with numbers

## Context

- `osgk-test` runs `FAST_TEST_FILES` (default) or `INTEGRATION_TEST_FILES`
  (`--integration`) from `scripts/test-inventory.mjs`, minus paused files, in
  one `node --test` run with the Git isolation preload.
- `scripts/pre-integration-check.mjs` runs every `tests/*.test.mjs` minus
  paused files, or only `SKIP_MODE_TESTS` when only skip-list paths changed.
  The inventory does not list every test file; the pre-integration check
  does not use it.
- `scripts/paused-tests.mjs` lists 9 paused files. Item 3 removes that list
  and `OSGK_RUN_HEAVY`. This change does not remove them, but the runner
  (D3) refuses any file without a size, so paused files cannot run even with
  `OSGK_RUN_HEAVY=1`; the stderr line and the file's header comment are
  reworded to say paused files stay unrun until Item 3 fixes or deletes
  them, with no instruction to run them. No task sets `OSGK_RUN_HEAVY=1`.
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
`TIMEOUT_FACTOR ×` budget fails. The lane total is wall-clock, reported against 300 s and never failed; Item 2
decides whether it becomes a failing limit, through its own spec delta. A
small file's 60 s file budget appears in the spec too.

If D5's lane measurement shows any unpaused test over 20 s, stop and
return to planning: per-test exemptions are not designed here.

### D3. Running by size

A shared runner function in `scripts/test-rules.mjs`, used by both entry
points, takes the selected files and:

1. runs the static check (D4) and stops with a non-zero exit on failure, and
   refuses (non-zero, naming them) any selected file without a size;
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

The timing reporter writes one JSON line per top-level test:
`{ file, name, durationMs, passed }` from `test:pass`/`test:fail` events with
`nesting` 0. A file's time is the sum of its top-level test durations
(observed at planning on Node v22.23.3: Node emits no file-level event, and
each top-level event carries `file`). This excludes module load time, which
is accepted and recorded in `docs/testing.md`. The lane total is the
wall-clock time across the group runs, measured by the runner.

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
  `fileSeconds` value is higher, or an `exempt` list gains a rule. A renamed
  file counts as new; its entry must be re-justified through a plan.
  **Starting state:** when the base `scripts/test-inventory.mjs` has no
  `TEST_LIMITS` export, the ratchet is being set up and every entry is
  accepted; this applies only to this change, because after it lands the
  base always has the export.
  **Reading the base:** the CLI writes `git show <base>:scripts/test-inventory.mjs`
  to a temporary `.mjs` file and imports it; the module has no imports, so
  this is safe. An import failure is treated as an unresolved base.
  **Unresolved base** (no `origin/HEAD`, failed Git step, import failure):
  `pre-integration-check.mjs` fails closed with `ratchet-base-unresolved`;
  `./osgk-test` prints a warning and runs the other rules and the tests,
  because the everyday loop must not stop on a missing remote.

An `exempt` entry suppresses only its named rule for its file. Transitive
spawning through kit modules is not caught statically; the small timeout
catches its cost. This limitation is recorded in `docs/testing.md`.

### D5. Measurement on a quiet host

The reference machine is this VPS (`hostname` recorded, 4 CPUs, Node v22).
Before setting sizes and limits, run when the 1-minute load average is under
1.0 and no other test run is active: each unpaused file alone, three times,
keeping the median; then the whole unpaused lane three times **as it will be
enforced** (grouped by size, parallel, D3), keeping per-file and per-test
times from the lane runs. Limits and the 20 s gate (D2) use the **lane** times;
the alone times only explain cost. If quiet conditions are not met within
2 hours of waiting (checking every 10 minutes), measure anyway, record the
load observed, and set each `fileSeconds` to 1.5 times the observed lane time.

Record raw output under `evidence/measurement/` and the per-file table in
`evidence.md`. `docs/testing.md` gets a short summary, the date, the reference
host and a link to the evidence, not the table. Explaining the rise from
175 s to 520 s: about 390 s of it was paused files, which are not run; reuse
their 2026-11-12 times from `docs/testing.md`, and state what stays unknown.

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
| Each static rule, including the starting state, rename-as-new and the `./osgk-test` warning path (`no-size`, `large-size`, `stale-size`, `small-spawn`, `nested-runner`, `clone`, `ratchet`, `ratchet-base-unresolved`) fires on a violating input and not on a clean or exempted one | New small tests in `tests/test-rules.test.mjs` calling `checkTestRules` with inline inputs |
| Per-file limit check reports over-budget, fails over-timeout, honours `fileSeconds`, and reports the lane total without failing | New small tests on the pure limit function with inline timings |
| The real repository passes the static check | `node scripts/test-rules.mjs --check` exits 0 |
| Both entry points run under the rules and report timings | One real `./osgk-test`, `./osgk-test --integration` and `node scripts/pre-integration-check.mjs` run; output kept under `evidence/` |
| Measurements are real | D5 raw output under `evidence/measurement/` |
| A file without a size is refused even with `OSGK_RUN_HEAVY=1` | Small test on the runner's selection function; one real `OSGK_RUN_HEAVY=1 ./osgk-test --integration` showing the refusal before any test starts |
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

- Title and intro: say the document also holds this repository's binding
  test rules, and point to the "Test rules" section first.
- New section "Test rules" after the group table: the review's causes
  (from the roadmap's "Why this roadmap exists"), each rule with its reason,
  budgets and timeouts (D2), the entry rule and ratchet (D1, D4), the static
  rules and their limitation (D4), and how to run the check.
- New subsection "Measurements, 2026-11": summary, date, reference host and
  link to `evidence.md` (D5); no per-file table.
- New group row `test-rules` in the group table.
- "Paused heavy tests": replace the advice to run paused files by hand
  with the owner's 2026-11-15 decision that they stay unrun until Item 3 fixes or
  deletes each one, and that no check covers those areas until then. Remove
  the "To undo the pause…" paragraph.

`scripts/paused-tests.mjs`: header comment and stderr line (D3 context).

No other document changes. Comments at the top of `osgk-test` and
`pre-integration-check.mjs` mention the rules in one line each.
