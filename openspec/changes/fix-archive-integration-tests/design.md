# Design: fix-archive-integration-tests

## Context

See `proposal.md` for why. The files differ (verified at `a96b8f172`):

- `branch-cleanup` (4 tests, 83 s) and `default-branch-integration` (79 s)
  build a bare remote, clones and linked worktrees per test, then call the
  command under test many times in long sequential tests.
- `openspec-archive-rehearsal` (about 45 tests, 83 s) builds one
  single-repository `git init` fixture per test; each test calls `rehearse()`
  on the real OpenSpec runtime.
- `openspec-archive-transaction` (16 s) runs no Git; its cost is
  `openspec archive` spawns.

Speed levers per file: the two Git files use the template and splitting;
the rehearsal shares one fixture and merges or deletes duplicate `rehearse()`
claims; the transaction file only splits a test over 10 s. The template
saves set-up spawns but not the calls under test, so Decision 6 is an
expected path, not a rare one.
Limits: size `medium` is 10 s per test and 60 s per file
(`scripts/test-rules.mjs`); `TEST_LIMITS` must gain no entry. Module load
time counts only in the lane total.

## Goals / Non-Goals

**Goals:** every claim in the four files kept or openly deleted; each file
meets the default medium limits; together about 90 s.

**Non-Goals:** a cross-process or once-per-run cache; changing kit behaviour
other than fixing a real defect a rebuild finds.

## Decisions

1. **Template built once per file, copied per test.** New
   `tests/support/git-template.mjs` builds the template lazily on first use, in
   a temporary folder, and each test receives its own copy (`fs` copy). It
   works when a file runs alone. Build with `git init` and `push`, not clone:
   a bare remote, a base commit and a working repository. After copying,
   rewrite absolute paths in the copied Git config: the remote URLs, and
   the `url.<remote>.insteadOf` section, whose key holds the path (rename
   it). The template holds no linked worktrees; a test adds the worktrees it
   needs after copying. Extra checkouts (such as a second publisher) are built
   by the module with `git init` plus `fetch`, never `git clone`: the
   `RE_CLONE` static rule applies, and no clone is hidden in `tests/support/`
   either. The module follows the `git-isolation` rules (see
   `docs/testing.md`, "Git fixtures").
   *Rejected:* once per run, which needs a cross-process cache and lock.
   *Baseline compared:* per-test `git init` without a shared template;
   rejected because the roadmap item requires the template and repeated
   bare-remote, clone and push is the dominant set-up cost.
2. **Split long tests.** Split `branch-cleanup`'s two long tests, and any
   `default-branch-integration` test over 10 s, into smaller tests, each on
   its own copy. Each former check stays as a named assertion.
3. **Rehearsal fixture** (one `git init` repository, no remote) is built
   once per file and copied per test, the same way. Duplicate `rehearse()`
   claims across tests are merged or openly deleted.
4. **AE-7.** Delete the rehearsal's AE-7 test as a duplicate of
   integration-check AE-3. The executor first confirms that `rehearse()`
   passes the same tree to the declared check that AE-3 covers. If it does
   not, move the missing assertion into `tests/integration-check.test.mjs`
   (already exempt for clones). The claims table compares AE-7 with AE-3
   (`integration-check.test.mjs:292`) and with the rehearsal test at lines
   920-947 (snapshot and worktree clean-up).
5. **Archive transaction.** Split the first (five-archive) test if it exceeds
   10 s; otherwise leave the file unchanged. It runs no Git, so the
   template does not apply.
6. **Fallback.** A file that cannot meet 60 s may be split into two files
   under default limits, or duplicate claims deleted openly. Expect to use
   this for the Git files. Never add a `TEST_LIMITS` entry. A new file gets a
   `TEST_SIZES` entry, an `INTEGRATION_TEST_FILES` entry, the `git-isolation`
   first import and a `docs/testing.md` group row.

## Evidence and Acceptance Plan

- Claims inventory: before rebuilding, list each file's claims by reading it
  (the files are not run beforehand). Keep an evidence table in
  `evidence/claims.md`: claim, file/test, kept, merged or deleted, reason.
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
- Time target: about 90 s for the four files (or their splits) in the lane
  run. It is a target, not a limit: a miss is reported with the measurements
  at Human Acceptance and does not stop delivery.
- Human Acceptance: the owner accepts the deleted-claim table and sees the
  time result.

## Documentation Plan

`docs/testing.md`: remove the four rows from the paused table; narrow the
coverage-gap paragraph to the remaining areas; add the template to "Git
fixtures"; update "Direct integration and cleanup" and the group rows.

## Risks / Trade-offs

- [Copied config keeps absolute paths] → rewrite remote URLs and rename the
  `insteadOf` section after copy; a test asserts the copy pushes to its own
  remote and cannot reach the template's remote.
- [Shared template hides a test-order dependency] → each test gets a fresh
  copy; the template is never mutated after build.
- [A real defect is found] → fix in scope if inside these operations,
  otherwise capture as an improvement.
