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
  - the env marker, because a test can start a nested runner (the
    integration check under the practice archive) that would otherwise wait
    on its own parent forever;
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
2. Spawn the holder:
   `flock -o <lockPath> sh -c 'echo acquired; exec cat >/dev/null'` with
   `stdio: ['pipe', 'pipe', 'inherit']`. `-o` keeps the lock fd out of the
   command; `flock` itself holds the lock until the command exits. The
   command exits when its stdin closes, which happens when the parent
   releases or dies.
3. If the spawn fails with `ENOENT`, write one warning
   (`test-rules: warning: flock not found; running without the host test lock`)
   and return `uncoordinated`.
4. If `acquired` does not arrive within about 200 ms, the lock is busy:
   read `<lockPath>.note` (JSON `{checkout, branch, startedAt}`) and write
   one line, `test-rules: waiting for the host test lock held by <checkout> (<branch>) since <startedAt>`;
   if the note is missing or unreadable, say `held by an unknown run`.
   Then keep waiting for `acquired`.
5. On `acquired`, write the note (checkout = `cwd`, branch from
   `git rev-parse --abbrev-ref HEAD` or `unknown`, ISO start time), set
   `env.OSGK_HOST_TEST_LOCK = 'held'`, and, if a wait was printed, write
   `test-rules: waited N s for the host test lock`.
6. `release()` ends the holder's stdin and removes the marker. The note is
   left in place; a stale note only affects the wording of the next waiting
   line.

The holder process is not detached and has its stdin piped, so a parent
killed with SIGKILL closes the pipe and the lock is released.

### Runner integration

`runTests` calls `acquireHostTestLock` after the static check and size
refusal (so a refused run never waits) and before `started` is taken, so
waiting is excluded from the lane time. It releases in the existing `finally`.
Children spawned by `spawnSync` inherit `process.env`, so the marker reaches
nested runners. `runTests` accepts an optional `hostLock` override (for
example `{lockPath}`) used only by tests; the default is the fixed path.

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
  releases it.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| Busy lock prints the holder's line, then runs after release and reports `waited N s` | `tests/host-test-lock.test.mjs`, temp lock path |
| Marker skips the wait | same file: `env` with marker returns `nested` without spawning |
| Missing `flock` warns and runs uncoordinated | same file: `flockCommand` set to a missing command |
| Lock released on parent death | same file: child process acquires, is SIGKILLed, the test then acquires within its medium timeout |
| Wait excluded from lane time; runner wired | code review of `runTests` plus one pre-integration run; the run prints no wait line when the lock is free |
| Spec delta valid | `openspec validate host-test-lock --strict` |
| Quiet-host lane re-measure | one `./osgk-test --integration` on a quiet host; lane time and load average recorded in `evidence/lane-remeasure.md`; above about 100 s is reported as a follow-up, not fixed here |

The new test file is medium (it spawns processes) and joins the integration
tier; it never touches `/tmp/host-test.lock`. Four cases do not need a
testing-guide group change beyond the new `docs/testing.md` section. No
agent-facing instruction changes, so no live behaviour check applies.

## Documentation Plan

- `docs/testing.md`: a new section "One test run at a time per host" under
  "Test rules", after "How the entry points run": what the lock covers, the
  path and note, the waiting and `waited N s` lines, the marker, the
  missing-`flock` behaviour, the unchanged 900 s timeout, and that it is a
  stopgap until roadmap Item 5b.
