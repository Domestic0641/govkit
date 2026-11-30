# Roadmap - Test suite standards

Status: Proposed — owner direction (2026-11-12); revised 2026-11-15 from the
testing and CI review (revision 2, owner decisions in its section 8), and
corrected on 2026-11-15 after Item 2 to match its delivery, and on 2026-11-16
to split Item 3 and drop large tests from OSGK, then after a strategy review
to bound each change's total test cost, and later that day to add a host
test lock (Item 3e) and CI as the long-term direction (Item 5), then after
a Fable 5.2 review to move the lock into the shared runner and split Items
4 and 5, and later that day to add a shared host lock contract (Item 3f), and on 2026-11-17 from a
Fable 5.2 advisory: lane budget accepted, Item 3g added, Item 5b narrowed;
later that day Item 5a's hosted measurement was recorded and Item 3g became
one full run per change, at Change Complete.
Companion: the dagster-etl `test-suite-standards` roadmap (at `167720e6e`).

## Outcome and audience

The owner and agents can develop without the tests getting in the way. Every
test has a size, and each size has a time limit that a tool enforces. The
everyday change check fits within 5 minutes, and a change's full test runs
together take at most about 5 minutes when no review fix round is needed.
OSGK has no large tests: every claim is proved by a small or medium test or
deleted openly. The paused tests come back only once each is fixed to fit the
rules or deleted. The Kit then ships one small, platform-neutral test-suite standard that
hosted projects can adopt.

The audience is the project owner and the agents that write and run tests,
here and in hosted projects. This file owns the objective, items, sequence,
dependencies, boundaries and next usable states. The [review record](review.md)
owns provenance, the improvement scan and review state.

## Why this roadmap exists

On 2026-11-12 a full pre-integration check took about 520 s across 52 files;
four files took about 390 s (173–181 s on 2026-11-02; how much of the rise is
growth and how much a busy host is unknown). Many tests build whole temporary
Git repositories per test and run real `git` and `openspec` commands. Any kit,
script or test change selects the full suite, and the Kit's own lifecycle runs
the check at Execute end, in the archive rehearsal and at pre-integration.

The owner paused every file over 10 s the same day (DIRECT, `main`): see
[Paused heavy tests](../../../docs/testing.md#paused-heavy-tests). The 9 paused
files cover the archive transaction, archive rehearsal, default-branch
integration, the updater, session handoff and preflight: the Kit's riskiest
operations. OSGK has no CI.

The 2026-11-15 review of dagster-etl and OSGK found the cause was not one bad
file but many reasonable local decisions with no number that could stop them:

- the Kit standard asks for "proportionate" tests and sets no limit;
- defects from running tests in the wrong place were answered with heavier
  whole-world tests;
- reviews and incidents only added tests, and development scaffolding was
  kept as regression tests;
- "run once" became three to six runs across the lifecycle;
- concurrent heavy checks on a shared host, and agents treating long checks
  as normal.

Qualitative proportionality rules already existed and did not prevent this,
so the rules here have numbers and automatic checks.

## Terms

- **Size:** small, medium or large, defined by what a test may do
  (in-process work; temporary folders, Git and subprocesses; new environments
  and whole-world runs), not by lines.
- **Change lane:** small and medium tests; the everyday check a change runs.
- **Slow lane:** a Kit-standard term (Item 4) for large tests that run on a
  schedule and before release or risky integration, never in a change's own
  completion check. OSGK has no large tests and so no slow lane.
- **Slow-lane result record:** commit, pass or fail, duration, machine and
  known-failure list. Platform-neutral: whatever runs the lane writes it, and
  consumers read only the record.
- **Budget and timeout:** the budget is judged on a named reference machine
  and drives the ratchet; the timeout is about twice the budget and is the
  only thing that fails a run on a busy host.

## Sequence

```mermaid
flowchart LR
    I1[1. Rules with numbers] --> I2[2. Audit every test]
    I2 --> I3a[3a. Git template; archive and integration tests]
    I3a --> I3a2[3a2. Run each tree once]
    I3a2 --> I3b[3b. Updater, preflight, session handoff]
    I3b --> I3c[3c. Pi extension, action runtime; remove pause]
    I3c --> I3e[3e. One test run at a time per host]
    I3c --> I4a[4a. Kit contract as guidance]
    I3c --> I5a[5a. Report-only CI on main]
    I4a --> I4b[4b. Kit timeout ceiling and disposal]
    I3e --> I3f[3f. Shared host lock contract]
    I3g[3g. One full run per change]
    I4a --> I3f
    I3e --> I5b[5b. Lifecycle uses CI results]
    I5a --> I5b
    D[dagster-etl audit] -.-> I4b
```

Rules come first so neither the audit nor the rebuilt tests recreate the
problem. The audit comes before the paused-test decisions because the change
lane must fit its limit first.

Item 3 is split in three because its 9 files hold about 370 tests in
about 7,700 lines and cover the Kit's riskiest operations; one change would
mean one very large review. 3a comes first because Change Complete itself relies on
archiving and integration, so later parts complete on tested operations, and
because its two slowest files are the template's main users. 3b's files build
the same Git set-up, and session handoff runs on every lifecycle move, so it
does not come back last. 3c holds the two files whose claims overlap and the
hardest rebuild (`agent-action-runtime`), and removes the pause mechanism.
If 3b's claim list proves too long, `session-handoff` may become its own part.

Item 3a2 sits between 3a and 3b. It edits the archive-rehearsal and
integration-check helpers, whose tests 3a brings back, and it cuts a full
run from every later change, including 3b and 3c themselves.

Item 4 waits for Item 3, because it edits the
integration-check helper whose tests were paused. Item 4b also waits for
dagster-etl's audit, which tests the ceiling on a real suite.

The owner decided on 2026-11-15 not to re-enable any paused test until it is
fixed. The earlier Item 0 (run the paused files as a slow lane) and the
manual pre-release run were removed. Until the Item 3 part that owns them lands, no check covers
archiving, integration, the updater or session handoff; the owner accepted
that risk.

On 2026-11-16 the owner chose no large tests for OSGK (option (a)) over
adding a slow lane to this roadmap. The problem is tests that run too long,
and splitting them fixes it. Accepted cost: OSGK never exercises its own
slow-lane result record or large-test disposal, which Item 4 defines for
other projects.

Rejected alternatives:

- **Reusing a pass only when the tree id is identical.** Change Complete
  writes its gate record into `evidence.md` before the final gate, so the
  final tree always differs from the practice tree (for example
  `2026-11-15-audit-tests`); exact-id reuse would almost never apply.
- **One change for all of Item 3.** Too large to review safely for the Kit's
  riskiest operations.
- **A slow lane in this roadmap (option (b)).** More to build and run, with no
  claim that needs it.
- **Shipping the whole Kit standard now.** Its 10-minute ceiling would
  immediately make dagster-etl's `timeout: 3600` invalid and stop every
  completion there. Only the ceiling and disposal (4b) wait; the contract
  text (4a) ships now so dagster-etl adopts it instead of writing its own.

Item 3e and Item 5 were added on 2026-11-16. Test runs from different
checkouts on this 4-CPU host overlapped: two integration checks for
`fix-cancellation-test-race-and-failure-logging` failed with file timeouts
at load averages of 6.5 to 8, with lanes of about 190 s, while clean runs of
the same tree took 114–122 s. Item 3e is the smallest stopgap; Item 5 is the
long-term direction. Item 3e does not wait for Item 4 or Item 5.

The 2026-11-16 Fable 5.2 review (see the [review record](review.md)) found
the lock was planned in `osgk-test`, while both failures came from the
integration check, which calls the shared runner directly; the lock moved
into the runner. It also found Item 4 blocked for weeks while dagster-etl
would draft its own rules, and that CI on unpublished trees needs a
publication decision that a report-only run does not. Items 4 and 5 were
split accordingly. Lessons carried into Item 4a: only lane wall-clock time
and per-test timeouts proved meaningful as budgets (summed file-time shares
were missed or waived each time); naming failures in the last output lines
plus a kept full log turned failed checks into named causes.

Rejected for Item 3e:

- **A queue in the test runner** (arrival order, queue position, wait
  estimate, status command): about 150–250 lines of custom code that CI
  later replaces.
- **A single Node lock with periodic status lines:** smaller, but still more
  than the owner needs, which is to see why a run is not moving.
- **`task-spooler` or `pueue`:** a host install on every host, with a
  fallback still needed where it is missing.

## Items

### Item 1 - test-rules

- **Status:** Done; [test-rules](../../../openspec/changes/archive/2026-11-15-test-rules/).
- **Outcome:**
  - The causes above are recorded in `docs/testing.md` with the reasoning
    for each rule.
  - OSGK's size rules with Node limits (`node --test --test-timeout`),
    starting from the review's defaults (small 1 s, medium 10 s per test and
    60 s per file, large 120 s; change lane at most 5 minutes). The plan may
    adjust them from measurements.
  - Entry rule: hard limits for new and changed tests at once; each existing
    file's limit is its measured time and may only go down; the lane limit
    reports only until Item 2 ends.
  - An automatic check for each mechanical rule.
- **Dependencies:** None. The plan starts by measuring the unpaused suite
  once on a quiet host, to explain the rise from 175 s to 520 s and set the
  starting limits. It does not run the paused files.
- **Next usable state:** New tests are written to the rules and the checks
  stop violations.

### Item 2 - audit-tests

- **Status:** Done; [audit-tests](../../../openspec/changes/archive/2026-11-15-audit-tests/).
- **Outcome:** Each of the 23 unpaused test files is judged against the
  rules and recorded as compliant or fixed, with a short reason. A clone that
  only sets up a test gives way to a cheaper set-up. A clone that is the
  behaviour under test (`integration-check`) keeps a permanent exemption with
  its reason. A helper call is converted in-process only as a local fix for a
  file the audit finds out of rule. When the audit ends, the change-lane limit
  becomes hard, with a 600 s timeout. The 9 paused files belong to Item 3 and
  get no audit row.
- **Dependencies:** Item 1.
- **Next usable state:** The change lane fits 5 minutes.

### Item 3 - fix-paused-tests

Item 3 is delivered in three sequenced parts, each its own change.

Every part:

- lists its files' claims by reading them first, and may time its own files
  once inside its change to find where the time goes;
- rebuilds each file within the rules or deletes it, so no protected claim is
  lost silently, and records deleted claims in a table in its change evidence;
- returns each fixed file to the tests in the same change: out of
  `PAUSED_TEST_FILES`, with a size;
- adds no `TEST_LIMITS` entry (the ratchet refuses one), so returning files
  meet the default limits;
- meets its time share, stated both as the sum of its files' times and as
  lane wall-clock time (files run in parallel): about 100 s of file time for
  3a, 40 s for 3b and 60 s for 3c; module load time counts only in the lane
  total;
- chooses each file's fix from where its time goes: calling code in-process
  for refusal and parsing cases, cheaper Git stand-ins, fewer `openspec` or
  CLI calls, and real Git set-up only where it is the behaviour under test;
- fixes a real defect found during a rebuild within its scope, or captures it
  as an improvement;
- updates the paused table, the coverage-gap paragraph and the group rows in
  `docs/testing.md`.

#### Item 3a - shared Git template; archive and integration tests

- **Status:** Done; [fix-archive-integration-tests](../../../openspec/changes/archive/2026-11-16-fix-archive-integration-tests/).
- **Outcome:** The four files are timed first, and each gets the fix its
  time calls for. One shared Git template in a `tests/support` module, built
  once per file and working when a file runs on its own, replaces per-test
  bare remotes and clones where they are the cost (`default-branch-integration`
  and `branch-cleanup`). `branch-cleanup`, `default-branch-integration`,
  `openspec-archive-transaction` and `openspec-archive-rehearsal` are rebuilt
  or deleted. The rehearsal's AE-7 clone claim moves to
  `integration-check.test.mjs` or is deleted as a duplicate of AE-3.
- **Dependencies:** Item 2.
- **Next usable state:** Archiving and integration are tested again in the
  change lane.

#### Item 3a2 - run each tree once

- **Status:** Done; [run-each-tree-once](../../../openspec/changes/archive/2026-11-16-run-each-tree-once/).
- **Outcome:** Change Complete's final gate reuses the practice archive's
  pass instead of running the full check again, only when all of these hold:
  the practice run passed; the integration target is unchanged; the check
  declarations are byte-identical; and the integrated tree differs from the
  practice tree only in this change's archived `evidence.md` and `evidence/`
  paths. Anything else runs the check again. The record says "reused from" the
  practice tree, never "pass" on the integrated one. Reuse is on by default; a
  project can turn it off in its check declaration, for example when its tests
  read change evidence. The practice archive keeps the file listing of the
  tree it checked so the difference can be computed. The testing standard,
  the Change Complete skill and the affected spec change with it.
- **Dependencies:** Item 3a (the rehearsal tests must run again first).
- **Boundaries:** Execute's run and each review fix round still run in full;
  the practice archive is never replaced by Execute's result, because the
  archive move and spec sync change what is tested.
- **Next usable state:** A change without fix rounds runs the full check
  twice (Execute and practice archive), not four times.

#### Item 3b - updater, preflight and session handoff

- **Status:** Done; [fix-updater-preflight-handoff-tests](../../../openspec/changes/archive/2026-11-16-fix-updater-preflight-handoff-tests/).
- **Outcome:** `osgk-updater`, `openspec-preflight` and `session-handoff` are
  rebuilt or deleted, using the 3a template where they need Git.
- **Dependencies:** Item 3a2.
- **Next usable state:** Updates, preflight and session handoff are tested
  again in the change lane.

#### Item 3c - Pi extension, action runtime; remove the pause

- **Status:** Done; [fix-runtime-extension-tests-remove-pause](../../../openspec/changes/archive/2026-11-16-fix-runtime-extension-tests-remove-pause/).
- **Outcome:** `pi-extension` and `agent-action-runtime` are rebuilt or
  deleted, with their overlapping claims listed together. The pause mechanism
  (`scripts/paused-tests.mjs` and `OSGK_RUN_HEAVY`) is removed, with a
  `repository-test-limits` spec change. The lane budget drops from 300 s to
  120 s (timeout 240 s), and the fast tier gets its own limit of about 15 s;
  files over it, such as `session-handoff`, move to the integration tier.
- **Dependencies:** Item 3b.
- **Next usable state:** No paused tests and no large tests; the whole suite
  runs in the change lane.

#### Item 3e - one test run at a time per host

- **Status:** Done; [host-test-lock](../../../openspec/changes/archive/2026-11-16-host-test-lock/).
- **Outcome:** The shared runner (`runTests` in `scripts/test-rules.mjs`)
  runs the tests under `flock`, so `osgk-test`, the integration check and
  the practice archive are all covered. The lock is one fixed host-wide
  file, such as `/tmp/host-test.lock` (not the per-session temp directory,
  and with no project name, so dagster-etl can share it). Child processes
  do not inherit the lock (`flock -o` or equivalent), and a run that
  already holds it passes a marker so nested runs do not wait again. If the lock is free, the run starts as today. If it is busy, the
  run prints one line naming the run that holds it (checkout, branch, start
  time, from a note the holder writes beside the lock) and then waits. When
  it starts, it reports how long it waited, separately from run time, so
  waiting is never counted against a time limit or mistaken for a hung
  test. Waiting inside the integration check still counts against the
  Kit's command timeout, so OSGK keeps its 900 s timeout while the lock
  exists. Where `flock` is missing, such as on Windows, the run prints one
  warning and runs without coordination. The lane is measured again once
  runs no longer overlap; if a serialised lane on a quiet host is not below
  about 100 s, a follow-up cuts or re-budgets it. Whether limits move to
  CPU time is decided from those numbers.
- **Dependencies:** None (Item 3c is done).
- **Boundaries:** A stopgap. No queue order, queue position, wait estimate
  or status command, and no coordination across hosts. It does not stop
  other load on the host (other projects, installs, agents). It is removed
  or kept only as a local fallback when Item 5b lands.
- **Replaced in part:** Item 3f replaces the "whole run, fast tier too"
  rule with heavy runs only and per-group holds.
- **Next usable state:** Test runs from different checkouts on this host
  no longer overlap, and a waiting run says what it is waiting for.

#### Item 3f - shared host lock contract

- **Status:** Done; [host-test-lock-contract](../../../openspec/changes/archive/2026-11-17-host-test-lock-contract/).
- **Why:** Item 3e's lock is shared by OSGK and dagster-etl, but each wrote
  its own rules. On 2026-11-16 a dagster `release --completion-check` held
  the lock for 12–34 min per run, so other runs waited 670 s and 748 s, and a
  single-file pytest from another change, hand-wrapped in `flock`, queued
  behind it.
- **Outcome:** One host lock contract in
  `.openspec-kit/standards/testing-and-evidence.md`, beside Item 4a's
  contract, that every project on the host follows:
  1. **Heavy runs only.** The change lane, the integration check and
     completion or slow-lane checks take the lock. Fast tiers, single files
     and ad-hoc runs do not, and agents do not wrap commands in `flock` by
     hand.
  2. **Short holds.** A check made of several test groups takes the lock per
     group, not for the whole check, so waiting runs start between groups.
     No automatic expiry.
  3. **One wait rule.** Every project waits by blocking; no polling loops.
  4. **Unchanged:** the lock file, holder note, `OSGK_HOST_TEST_LOCK` marker,
     the warning when `flock` is missing, and waiting never counting toward
     lane or group time, including waits between a check's groups.
  OSGK's runner and `docs/testing.md` follow it: the fast tier stops taking
  the lock.
- **Dependencies:** Items 3e and 4a (both done).
- **Boundaries:** The contract only. The lock helper is not Kit payload;
  each project changes its own runner (dagster-etl in its paused
  `kit-upgrade-and-host-lock` change). Still no queue, status command or
  cross-host coordination; Item 5b may still remove the lock.
- **Next usable state:** A fast or single-file run never waits on the host
  lock, and no run holds it for longer than one test group.
- **Delivered by:** change `host-test-lock-contract`.
- **Remaining wait source (2026-11-17):** the longest recorded waits
  (670 s and 748 s) end only when dagster-etl lands its paused
  `kit-upgrade-and-host-lock` change, which adopts per-group holds. That
  work is tracked in dagster-etl; this roadmap records the dependency and
  authorizes nothing there.

#### Item 3g - one full run per change

- **Status:** Done; [execute-skips-full-check](../../../openspec/changes/archive/2026-11-17-execute-skips-full-check/).
- **Why:** on 2026-11-17 a Fable 5.2 advisory found that the lane's
  length is no longer the main cost; the number of full runs per change
  is. Change Execute runs the full pre-integration check at every
  delivery, including each review fix round, and Change Complete runs it
  again. Execute's run was added (change
  `project-declared-pre-integration-check`, 2026-10-30) only as an early
  warning, not as a gate.
- **Outcome:** a Kit lifecycle rule. Change Execute no longer runs the
  full declared check, in its first delivery or in a fix round; it runs
  the tests that cover what it changed. Change Review no longer checks an
  Execute run record. Change Complete's practice archive keeps the one
  full run and decides the result; the check before integration keeps
  reusing that pass (Item 3a2). A change therefore runs the full check
  once, whatever its number of fix rounds.
- **Form (owner, 2026-11-17):** chosen over the earlier same-day form (a
  project-defined fix-round hook with a full-run fallback): no hook, no
  new declaration key and no new helper mode. Projects get the rule
  through a normal Kit upgrade and need no project work.
- **Dependencies:** None.
- **Boundaries:** Change Complete's gates (practice archive and the check
  before integration) are unchanged and stay full in every project. Change
  Review stays read-only and gains no test run. What the full run
  contains stays with each project; general selection stays with the
  [`area-based-test-selection`](../../../improvements/archive/2026-11-30-area-based-test-selection/improvement.md)
  improvement, which this item does not use.
- **Risk accepted:** a break outside what Execute tested is found at
  Change Complete instead of at Execute. Complete already routes a failing
  check back to Execute, so this costs one more Execute and Review round
  when it happens. If such returns become frequent, a later change may add
  an optional early check.
- **Hosted projects:** dagster-etl receives the rule at its next Kit
  upgrade, as its Item 6 received Items 3a2 and 3e; its completion check
  then runs once per change. Recording that in its roadmap is that
  repository's own correction.
- **Next usable state:** every change runs the full check once, at Change
  Complete, plus Execute's targeted runs.

### Item 4 - kit-test-standard

Item 4 is delivered in two parts. On 2026-11-16 the owner replaced
"released once" with this split so dagster-etl can adopt the contract now.

#### Item 4a - contract as guidance

- **Status:** Done; [kit-test-contract](../../../openspec/changes/archive/2026-11-16-kit-test-contract/).
- **Outcome:** A short test-suite contract in
  `.openspec-kit/standards/testing-and-evidence.md`, replacing the existing
  proportionality prose; the standard ends shorter than it started. It
  defines sizes, the change and slow lanes, the budget and timeout pair
  stated in lane wall-clock time and per-test timeouts, ratchet semantics
  (each limit may only go down, no override), the limits-list shape, the
  lowest-supported-runtime rule, and a failure-reporting rule: the declared
  command names its failures in its last output lines and prints a full-log
  path. OSGK's `docs/testing.md` is the worked example. It notes that a
  runner's timeout may bound more than one test (Node's bounds a whole
  file), so projects check this before choosing numbers.
- **Dependencies:** Item 3c.
- **Boundaries:** Guidance only: no timeout ceiling and no Change Complete
  enforcement. Projects enforce the contract with their own runner; OSGK's
  Node tools are a design reference, not Kit payload.
- **Next usable state:** dagster-etl's rules adopt the Kit contract with a
  pytest overlay instead of drafting their own.

#### Item 4b - timeout ceiling and large-test disposal

- **Status:** Done; [timeout-excludes-lock-waits](../../../openspec/changes/archive/2026-11-19-timeout-excludes-lock-waits/).
- **Outcome:**
  - The integration-check `timeout` gets a 5-minute default, a 10-minute
    ceiling and a distinct timed-out result. Lock waiting is either taken
    before the Kit starts its timer or stated as excluded from the ceiling.
  - Change Complete: a large test added by the change is deleted unless the
    plan named it as that route's one allowed large test; the evidence
    records the commit that held it. The slow-lane result record is defined.
  - Conditional parts: a project with no large tests needs no slow lane or
    result record. A project with no release process has no release rule.
    Size limits, the lane timeout and large-test disposal apply to every
    project.
  - Upgrade notes name the migration step for projects declaring a larger
    `timeout`.
- **Dependencies:** Item 4a; dagster-etl's audit (its Phase 2).
- **Boundaries:** The Kit defines the lane and the record, not where the
  lane runs.
- **Next usable state:** Hosted projects adopt one numeric, tool-enforced
  test standard through the normal upgrade.

### Item 5 - ci

Item 5 is the long-term direction, in two parts. GitHub Actions is the
first candidate because the repository is on GitHub.

#### Item 5a - report-only CI on main

- **Status:** Done; [report-only-ci](../../../openspec/changes/archive/2026-11-17-report-only-ci/).
- **Outcome:** A GitHub Actions run of the change lane on pushes to `main`
  that reports only. It measures the suite on a hosted runner (private
  repositories typically get 2 vCPU; confirm the size) and catches
  host-dependent results. No lifecycle change.
- **Dependencies:** None; runs alongside Item 3e. The next CI item to
  start (2026-11-17).
- **Next usable state:** Every published `main` has a CI result, and the
  limits have numbers from a machine other than this host.
- **Hosted measurement (2026-11-17):** on a 2-CPU GitHub-hosted runner
  the change lane took 204.4 s: over the 120 s budget, under the 240 s
  timeout. This is report-only CI data. It does not reopen lane-time
  reduction (closed on 2026-11-17 at the 120 s budget); it informs Item 5b
  and the open CPU-time decision.

#### Item 5b - lifecycle uses CI results

- **Status:** Proposed; no design yet. Direction narrowed on 2026-11-17.
- **Outcome:** GitHub-hosted CI gives an independent second result for
  OSGK's checks, on `main` and optionally on a change branch pushed just
  before integration. Local checks stay the deciding result, and Item 3e's
  lock stays.
- **Decisions its plan must make, from 5a's numbers:**
  - whether to run CI on a branch pushed before integration, which
    touches the publication policy, or on `main` only;
  - what the lifecycle does when the local and CI results disagree.
- **Rejected (2026-11-17):**
  - a self-hosted runner on this VPS: the same CPUs, so the same
    contention, plus a service with repository access to secure;
  - `act`: runs on the same host and adds a third environment that only
    approximates GitHub's;
  - a local Forgejo, Gitea or Woodpecker server: a service to maintain,
    with no off-host benefit;
  - a bigger or separate test machine: a 2-minute lane does not justify it.
- **Dependencies:** Item 5a; Item 3e only for the lock decision.
  Independent of Item 4.
- **Boundaries:** This repository's own CI. Item 4's boundary stays: the
  Kit defines the lane and the record, not where the lane runs.
- **Next usable state:** Every check has an off-host second result, so a
  host-dependent pass or failure is visible.

## Deferred

Added only when measurements show a need: a budget command,
plan-template fields and review checks. The host lock moved to Item 3e on
2026-11-16 once the overlap failures above showed the need. The
[`area-based-test-selection`](../../../improvements/archive/2026-11-30-area-based-test-selection/improvement.md)
improvement is decided after Item 3e's re-measurement and Item 5a's
numbers, leaning towards running the whole change lane if it fits 120 s. Ideas beyond the host lock are listed under
[Host lock: future ideas](#host-lock-future-ideas-not-scheduled).

## Host lock: future ideas (not scheduled)

On 2026-11-16 the owner accepted the host lock as delivered by Item 3e
and asked to keep these ideas for later. They go beyond Item 3e's
boundary (no queue, no status command), and Item 5b may remove the lock,
so none is an item, has a place in the sequence or authorizes a change.

1. **Start-and-check background runs.** A helper, for example
   `scripts/test-job.mjs start -- <cmd>` and `check <id>`, lets an agent
   start a run, do other work, and check whether it is waiting for the
   lock, running (with the age of its last output), passed or failed.
   Concerns: the run must be fully detached so agent-tool process cleanup
   does not kill it; lifecycle skills that run the integration check would
   need new instructions and live checks of agent behaviour.
2. **Inspectable holder.** Add the holder's pid and log directory
   (`/tmp/osgk-test-logs/...`) to `/tmp/host-test.lock.note` and to the
   waiting line, so a waiting agent can read the holder's live log.
3. **Agent-decided recovery of a stuck holder.** Never kill a holder
   automatically: the owner rejected a fixed expiry because long legitimate
   runs would be killed and their results lost. An agent judges progress
   from the holder's log and kills only a truly stalled holder. Document
   `fuser` and `kill`, and that the lock file is never deleted. Optional: a
   bounded wait that reports instead of hanging.
4. **Long one-off runs.** Run evaluations and live checks under the same
   lock, with no time cap.
5. **No-overlap proof test.** Two real processes take the lock, and the
   test shows their start and end windows do not intersect.
6. **Origin in the `--ref` holder line.** It shows the temporary worktree
   and HEAD; it could name the change the run came from.
7. **CPU priority for test runs.** Run heavy runs under `systemd-run`
   with a higher CPU weight than agents and installs (not a quota that
   slows tests). The only option that addresses non-test load. Needs cgroup
   v2 delegation, which is unchecked. An experiment: keep it only if
   run-to-run variance drops.

Closed on 2026-11-17: the serialised integration lane took 110–120 s on a
quiet host. The owner accepted it at the 120 s budget and 240 s timeout
rather than cutting it below about 100 s: only the timeout fails a run, and
the earlier timeout failures came from overlapping runs, which the lock
prevents. The decision on CPU-time limits stays open until Item 5a's
numbers. One run per host
stays the rule; `node --test` already runs files in parallel on 3 of the 4
CPUs.

## Boundaries

- The roadmap authorizes no implementation; each item needs its own governed
  change.
- Each paused file stays paused, and is not run by hand, until the Item 3
  part that owns it fixes or deletes it; that part may time it inside its
  change.
- A change that reduces test cost must not depend on running the costly
  tests.
- Live agent runs are out of scope. Review rounds count towards the
  per-change cost, but this roadmap does not change how many there are.
- Every review of this roadmap or its changes asks: what does one change
  cost end to end?
