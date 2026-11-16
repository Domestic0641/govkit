# Design: one test run at a time per host

## Context

`runTests` in `scripts/test-rules.mjs` is the single runner behind
`./osgk-test` and `scripts/pre-integration-check.mjs`; the practice archive
reaches it through the integration check. Putting the lock there covers every
entry point once (roadmap Item 3e, after the Fable 5.2 review moved it out of
`osgk-test`).

## Baselines and retained complexity

- **Outcome baseline:** serialise whole runs per host and say who holds the
  lock. Rejected larger outcomes (in the roadmap): an in-runner queue, a Node
  lock with status lines, `task-spooler`/`pueue`.
- **Plan baseline:** wrap the existing runner in plain `flock`. Retained on
  top of it, each for a current reason:
  - a separate holder process, because `flock` on a child would hold the
    lock only for that child, and an fd inherited by `node --test` children
    could outlive the run;
  - the env marker, required by roadmap Item 3e: nothing here starts
    `runTests` inside a run today, but a future child that did would
    otherwise wait on its own parent forever;
  - the note file, because the owner's need is to see why a run is not
    moving;
  - the missing-`flock` warning, because Windows and some hosts lack it.

## Decisions

### Lock module: `scripts/host-test-lock.mjs`

Exports `acquireHostTestLock({lockPath = '/tmp/host-test.lock', flockCommand = 'flock', env = process.env, cwd, write})`
returning `{status, waitedSeconds, release()}` where `status` is `held`
(acquired), `nested` (marker already set; nothing done) or `uncoordinated`
(`flock` missing).

1. If `env.OSGK_HOST_TEST_LOCK === 'held'`, return `nested` at once.
2. Try without waiting: spawn
   `flock -n -o <lockPath> sh -c 'echo acquired; exec cat >/dev/null'` with
   `stdio: ['pipe', 'pipe', 'inherit']`. `-o` keeps the lock fd out of the
   command; `flock` itself holds the lock until the command exits, which
   happens when its stdin closes (the parent releases or dies).
   - `acquired` on stdout: the lock is held; go to step 5.
   - spawn error `ENOENT`: write one warning
     (`test-rules: warning: flock not found; running without the host test lock`)
     and return `uncoordinated`.
   - exit status 1 without `acquired`: the lock is busy; go to step 3.
   - any other exit without `acquired` (for example the lock file cannot be
     opened): write one warning
     (`test-rules: warning: the host test lock could not be taken (<reason>); running without it`)
     and return `uncoordinated`.
   Busy is decided only by `flock`'s result, never by a timer.
3. Busy: read `<lockPath>.note` (JSON `{checkout, branch, startedAt}`) and
   write one line,
   `test-rules: waiting for the host test lock held by <checkout> (<branch>) since <startedAt>`;
   if the note is missing or unreadable, say `held by an unknown run`.
4. Spawn the same holder without `-n` and wait for `acquired`. If it exits
   without `acquired`, warn as in step 2 and return `uncoordinated`.
5. On `acquired`, write the note (checkout = `cwd`, branch from
   `git rev-parse --abbrev-ref HEAD` or `unknown`, ISO start time), ignoring
   any write error; set `env.OSGK_HOST_TEST_LOCK = 'held'`; and, after a
   wait, write `test-rules: waited N s for the host test lock`.
6. `release()` ends the holder's stdin and removes the marker; it is safe to
   call twice. The holder child and its streams are `unref`ed, so a holder
   that was never released cannot keep Node running. The note is left in
   place; a waiter in the moment between a new holder acquiring and writing
   its note may name the previous run, which is accepted.

The holder process is not detached and has its stdin piped, so a parent
killed with SIGKILL closes the pipe and the lock is released. The integration
check kills its command's process group on timeout, which includes the
holder.

### Runner integration

`runTests` calls `acquireHostTestLock` after the static check and size
refusal (so a refused run never waits) and before `started` is taken, so
waiting is excluded from the lane time. The acquisition and everything after
it, including the existing `mkdtempSync` and `mkdirSync`, sit inside one
`try` whose `finally` calls `release()`. Children spawned by `spawnSync`
inherit `process.env`, so the marker reaches every test process and any
nested runner. `runTests` always uses the fixed path; it gets no lock
option.

### Timeout

The wait still counts against the Kit's 900 s integration-check timeout
(`.openspec-kit/lib/integration-check.mjs`). It stays 900 s while the lock
exists; no change there.

## Risks

- **A long wait hits the 900 s timeout.** Accepted for the stopgap; the
  waiting line names the cause.
- **`/tmp` shared by other users.** One user on this host; the path has no
  project name so dagster-etl can share it.
- **Holder stuck.** Only if the parent stays alive; killing the parent
  releases it, and an unreleased holder cannot keep Node running.
- **Marker leaks into tests.** Every test process carries the marker, so
  the lock tests must remove it (see the Evidence plan).

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| Busy lock prints the holder's line, then runs after release and reports `waited N s` | `tests/host-test-lock.test.mjs`, temp lock path; busy decided by `flock -n` |
| Marker skips the wait | same file: `env` with marker returns `nested` without spawning |
| Missing `flock` warns and runs uncoordinated | same file: `flockCommand` set to a missing command |
| Lock released on parent death | same file: a child acquires and reports `held`, is then SIGKILLed; the test then gets `held` within its medium timeout |
| Two real runs do not overlap; wait excluded from lane time | one recorded manual demonstration in `evidence/two-run-demo.md`: two overlapping `./osgk-test` runs from two worktrees, showing the holder line, `waited N s` and a lane total without the wait |
| Spec delta valid | `openspec validate host-test-lock --strict` |
| Quiet-host lane re-measure | one `./osgk-test --integration` on a quiet host; lane time and load average recorded in `evidence/lane-remeasure.md`; above about 100 s is reported as a follow-up, not fixed here |

Every lock test case, and every child it starts, uses an environment with
`OSGK_HOST_TEST_LOCK` removed (the runner sets it for all test processes),
and each case checks the returned `status`, not only that the call returned.
The new test file is medium (it spawns processes) and joins the integration
tier; it never touches `/tmp/host-test.lock`. Four cases do not need a
testing-guide group change beyond the new `docs/testing.md` section. No
agent-facing instruction changes, so no live behaviour check applies.

## Documentation Plan

- `docs/testing.md`: a new section "One test run at a time per host" under
  "Test rules", after "How the entry points run": what the lock covers, the
  path and note, the waiting and `waited N s` lines, the marker, the
  missing-`flock` and lock-failure warnings, that the fast tier also waits
behind an integration run, the unchanged 900 s timeout, and that it is a
  stopgap until roadmap Item 5b.
