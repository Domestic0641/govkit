# Design: fix-archive-integration-tests

## Context

See `proposal.md` for why. The four files each build a bare remote, a clone
and sometimes worktrees per test. Repeating that set-up is the main cost.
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
   rewrite absolute paths in the copied Git config (remote URL, any
   `insteadOf`) to the copy's location. The module imports
   `./git-isolation.mjs` rules (see `docs/testing.md`, "Git fixtures").
   *Rejected:* once per run, which needs a cross-process cache and lock.
   *Baseline compared:* per-test `git init` without a shared template;
   rejected because the roadmap item requires the template and repeated
   bare-remote, clone and push is the dominant set-up cost.
2. **Split long tests.** Split `branch-cleanup`'s two long tests, and any
   `default-branch-integration` test over 10 s, into smaller tests, each on
   its own copy. Each former check stays as a named assertion.
3. **Rehearsal fixture** is built once per file and copied per test, the
   same way.
4. **AE-7.** Delete the rehearsal's AE-7 test as a duplicate of
   integration-check AE-3. The executor first confirms that `rehearse()`
   passes the same tree to the declared check that AE-3 covers. If it does
   not, move the missing assertion into `tests/integration-check.test.mjs`
   (already exempt for clones).
5. **Archive transaction.** Split the first (five-archive) test if it exceeds
   10 s; otherwise leave the file unchanged apart from the template.
6. **Fallback.** A file that cannot meet 60 s may be split into two files
   under default limits, or duplicate claims deleted openly. Never add a
   `TEST_LIMITS` entry.

## Evidence and Acceptance Plan

- Claims inventory: before rebuilding, list each file's claims by reading it
  (the files are not run beforehand). Keep an evidence table in
  `evidence/claims.md`: claim, file/test, kept, merged or deleted, reason.
- Mechanical: `./osgk-test`, the pre-integration check and the single-file
  runner all pass, with per-file times and the lane line recorded in
  `evidence/timings.md`; `node scripts/test-rules.mjs --check` passes with
  `TEST_LIMITS` unchanged; `openspec validate fix-archive-integration-tests
  --strict` passes.
- Retention: these are retained repository-shaped Git fixtures protecting
  archive, integration and cleanup behaviour; the group's purpose stays as in
  `docs/testing.md`, "Direct integration and cleanup".
- Agent-behaviour surfaces: none changed; `docs/testing.md` edits are
  descriptive (no behaviour change expected).
- Human Acceptance: the owner accepts the deleted-claim table.

## Documentation Plan

`docs/testing.md`: remove the four rows from the paused table; narrow the
coverage-gap paragraph to the remaining areas; add the template to "Git
fixtures"; update "Direct integration and cleanup" and the group rows.

## Risks / Trade-offs

- [Copied config keeps absolute paths] → rewrite remote URL and `insteadOf`
  after copy; a test asserts the copy pushes to its own remote.
- [Shared template hides a test-order dependency] → each test gets a fresh
  copy; the template is never mutated after build.
- [A real defect is found] → fix in scope if inside these operations,
  otherwise capture as an improvement.
