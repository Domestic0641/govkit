# Design: fix-archive-integration-tests

## Context

See `proposal.md` for why. The files differ (read at `a96b8f172`):

- `branch-cleanup` (4 tests, 83 s) and `default-branch-integration` (79 s)
  build a bare remote, clones and linked worktrees per test, then call the
  command under test many times in long sequential tests.
- `openspec-archive-rehearsal` (about 45 tests, 83 s) builds one
  single-repository `git init` fixture per test; each test calls `rehearse()`
  on the real OpenSpec runtime.
- `openspec-archive-transaction` (16 s) runs no Git; its cost is
  `openspec archive` spawns.

These whole-file times are from the pause record. Where the time goes inside
each file is not yet measured, so task 0.1 times each file once, per test,
inside this change (the roadmap Boundaries allow the owning part to do so).
Decisions 2-3 choose each file's levers from that profile.

Limits: size `medium` is 10 s per test and 60 s per file
(`scripts/test-rules.mjs`); `TEST_LIMITS` must gain no entry. Module load
time counts only in the lane total.

## Goals / Non-Goals

**Goals:** every claim in the four files kept or openly deleted; each file
meets the default medium limits; about 100 s of summed file time.

**Non-Goals:** a cross-process or once-per-run cache; changing kit behaviour
other than fixing a real defect a rebuild finds; run-once reuse (Item 3a2).

## Decisions

0. **Profile first.** Before any rebuild, run each file once with
   `node --import ./tests/support/git-isolation.mjs --test <file>` and record
   each test's time, and for the slow ones what it spends time on (set-up
   spawns, calls under test, `openspec` spawns), in `evidence/profile.md`.
   This is the only run of the paused files before their rebuild. A plain
   run gives only per-test times, so the set-up share is either measured
   with temporary timing wrappers around the set-up helpers (never
   committed) or estimated from per-test times and the counted set-up
   spawns; the profile says which. The same task records one
   `./osgk-test --integration` lane line before any file is unpaused, as the
   lane baseline.
1. **Template, for the two Git files only.** New
   `tests/support/git-template.mjs` is used by `default-branch-integration`
   and `branch-cleanup`, where per-test bare remotes and clones are the cost.
   It builds the template lazily on first use, in
   a temporary folder, and each test receives its own copy (`fs` copy). It
   works when a file runs alone. Build with `git init` and `push`, not clone:
   a bare remote, a base commit and a working repository. After copying,
   rewrite absolute paths in the copied Git config: the remote URLs, and
   the `url.<remote>.insteadOf` section, whose key holds the path (rename
   it). The template holds no linked worktrees, because copied worktrees
   would need `git worktree repair`; a test adds the worktrees it needs
   after copying. Extra checkouts (such as a second publisher) are built
   by the module with `git init` plus `fetch`, never `git clone`: the
   `RE_CLONE` static rule applies, and no clone is hidden in `tests/support/`
   either. The module follows the `git-isolation` rules (see
   `docs/testing.md`, "Git fixtures").
   The rehearsal gets no template: its fixture is already one `git init` and
   one commit.
   *Rejected:* once per run, which needs a cross-process cache and lock.
   The module removes the template folder when the process exits (an
   `exit` handler with `rmSync`); each test removes its own copy with
   `t.after`.
   *Baseline compared:* per-test set-up without a shared template. The
   template is built for both Git files whatever the profile shows, because
   the roadmap names it for them and Item 3b reuses it. Task 0.1's measured
   set-up share replaces this paragraph's rationale in
   `evidence/profile.md`, and decides how much of each file's time the other
   levers must cut.
2. **Per-file levers for the Git files**, chosen from the profile:
   - refusal and parsing cases call the code in-process (for example the
     exported `cleanupBranches` in `.openspec-kit/lib/branch-cleanup.mjs`)
     instead of spawning the CLI on a real repository;
   - a cheaper Git stand-in than the Node shim where the test checks how
     Git is called, not Git's behaviour;
   - real Git set-up (on the template) only where Git is the behaviour under
     test;
   - long sequential tests are split into smaller tests, each on its own
     copy, and each former check stays as a named assertion.
3. **Rehearsal levers**, chosen from the profile: fewer `openspec` and CLI
   invocations. Merge parametrised cases into one test that shares a
   `rehearse()` result where the cases differ only in input; test
   classification, end-of-file and whitespace-hint logic on the inner
   functions directly instead of through a full `rehearse()`. Duplicate
   `rehearse()` claims are merged or openly deleted.
4. **AE-7.** Delete the rehearsal's AE-7 test as a duplicate of
   integration-check AE-3. The executor first confirms that `rehearse()`
   passes the same tree to the declared check that AE-3 covers. If it does
   not, move the missing assertion into `tests/integration-check.test.mjs`
   (already exempt for clones). The claims table compares AE-7 with AE-3
   (`integration-check.test.mjs:292`) and with the rehearsal test at lines
   920-947 (snapshot and worktree clean-up).
5. **Archive transaction.** It runs no Git, so the template does not apply.
   From the profile, cut `openspec archive` spawns where a test checks
   only parsing or refusal (in-process call), and split the first
   (five-archive) test if it exceeds 10 s. Otherwise leave the file
   unchanged.
6. **Fallback.** A file that cannot meet 60 s may be split into two files
   under default limits, or duplicate claims deleted openly. Expect to use
   this for the Git files. Never add a `TEST_LIMITS` entry. A new file gets a
   `TEST_SIZES` entry, an `INTEGRATION_TEST_FILES` entry, the `git-isolation`
   first import and a `docs/testing.md` group row.

## Evidence and Acceptance Plan

- Profile: `evidence/profile.md` holds the task 0.1 per-test times and the
  set-up share per Git file, and the levers chosen per file.
- Claims inventory: before rebuilding, list each file's claims by reading it. Keep an evidence table in
  `evidence/claims.md`: claim, file/test, kept, merged or deleted, reason.
- Order: every `evidence/` file (`profile.md`, `claims.md`, `timings.md`)
  is final before the declared integration check runs, because Change
  Review matches the recorded tree to the checkpoint and allows only
  `evidence.md` to differ. The declared integration-check record, and any
  result produced after it, go in `evidence.md`.
- Mechanical: `./osgk-test --integration`, `node
  scripts/pre-integration-check.mjs`, and each file alone with `node --import
  ./tests/support/git-isolation.mjs --test <file>` all pass. Per-file times
  and the lane line go in `evidence/timings.md`. The limit proof is that
  `./osgk-test --integration` prints no over-budget line for these files (a
  run fails only above 2× the budget, so passing alone does not prove it);
  times come from that lane run; `node scripts/test-rules.mjs --check` passes with
  `TEST_LIMITS` unchanged; `openspec validate fix-archive-integration-tests
  --strict` passes.
- Retention: these are retained repository-shaped Git fixtures protecting
  archive, integration and cleanup behaviour; the group's purpose stays as in
  `docs/testing.md`, "Direct integration and cleanup".
- Agent-behaviour surfaces: none changed; `docs/testing.md` edits are
  descriptive (no behaviour change expected).
- Time target, in both units: about 100 s of summed file time for the four
  files (or their splits) in the lane run (guidance: rehearsal about 40 s,
  cleanup 20 s, integration 25 s, transaction 15 s), and about 40 s of lane
  wall-clock for them, since files run in parallel and the slowest sets
  it. Both are recorded from the lane run, with the resulting lane line
  beside task 0.1's baseline line. It is a target, not a limit: a miss is reported with the measurements
  at Human Acceptance and does not stop delivery.
- Human Acceptance: the owner accepts the deleted-claim table and sees the
  time result.

## Documentation Plan

`docs/testing.md`: remove the four rows from the paused table; narrow the
coverage-gap paragraph to the remaining areas; reword the "stay unrun, by
hand or on a schedule" sentence so it allows the owning part to time its
files once (roadmap Boundaries); point the "Measurements, 2026-11"
paragraph's reference to paused-file times at the remaining five and at this
change's `evidence/profile.md`; add the template to "Git fixtures" (used by
`default-branch-integration` and `branch-cleanup`); update "Direct
integration and cleanup" and the group rows, including the rehearsal row's
"historical replay uses disposable external clones" once AE-7 is deleted.

## Risks / Trade-offs

- [Copied config keeps absolute paths] → rewrite remote URLs and rename the
  `insteadOf` section after copy; a test asserts the copy pushes to its own
  remote and cannot reach the template's remote.
- [Shared template hides a test-order dependency] → each test gets a fresh
  copy; the template is never mutated after build.
- [A real defect is found] → fix in scope if inside these operations,
  otherwise capture as an improvement.
