# Design: planner-return-delivery

## Context

`deliverToPlanner` in `.openspec-kit/lib/session-handoff/paseo.mjs` is shared
by two routes:

- **Change route:** `startLifecycle`'s `returnToPlanner`, used when this change's
  labelled executor starts Plan Review or Change Review. On any fallback it
  launches a fresh labelled planner.
- **Work route:** `returnToWorkPlanner` (`return --work-id`). It starts a fresh
  planner only for `planner-not-found` with `--approval`. Every other reason
  returns `fallback` with `manualHandoff`.

Today the checks run in this order: lookup, count, provider, worktree (change
route only), `status !== 'idle'`, launch approval, then one `paseo send
--no-wait`. Paseo 0.x provides `paseo wait <id> [--timeout <s>] --json`, which
blocks until the agent is idle. `paseo agent update --label k=v` adds or
replaces a label but cannot remove one.

## Goals / Non-Goals

Goals: deliver a return to a busy single planner once it is next idle, name a
self-return, and keep exactly one registered planner for each work id at
launch. Non-goals are listed in the proposal. They include concurrent-worker
prevention, an inbox, a sender-blocking wait and sending to a busy agent.

## Decisions

### 1. Check order in `deliverToPlanner`

New order: lookup, count (`planner-not-found`, `planner-ambiguous`), provider,
worktree (change route), **self** (`planner.id === env.PASEO_AGENT_ID` →
`{ fallback: 'planner-is-sender' }`), launch approval (`always-ask` without
owner words → refused), then **status**. Launch approval now runs before the
status check, so a queued return never needs an approval it would lack later.
`deliverToPlanner` gains `env` and `defer` parameters. `defer` is the function
that starts the waiter (Decision 2), injectable for tests.

- Idle: send once, as today (`returned`).
- Not idle: call `defer({ plannerId, packet, recheck })` and return
  `{ status: 'queued', reason: 'planner-busy-delivery-queued', sessionId,
  resultFile, waiterPid }`. If the waiter cannot be started, return
  `{ fallback: 'planner-busy' }`, so the route falls back exactly as it does
  today.

The `planner-is-sender` fallback follows each route's existing fallback rule.
The work route returns `fallback` and `manualHandoff`. The change route
launches a fresh planner, though in practice its sender is an executor.

### 2. Detached waiter: `deferred-return.mjs`

New module `.openspec-kit/lib/session-handoff/deferred-return.mjs`:

- **`startDeferredReturn({ plannerId, packet, recheck, timeoutSeconds = 86400,
  spawn })`.** It creates a private directory `mkdtemp(tmpdir()/osgk-return-)`
  (mode 0700) and writes `packet.txt` and `job.json` (mode 0600). `job.json`
  holds the planner id, the recheck spec, the timeout and the Paseo launcher
  path. The function writes `result.json` as `{ "status": "waiting", ... }`,
  spawns `node <module> <dir>` with `detached: true, stdio: 'ignore'` and
  `unref()`, then returns `{ resultFile, pid }`. The 24 h default can be
  overridden only through `OSGK_RETURN_WAIT_SECONDS`, for the live check and
  tests. It is not a CLI option.
- **The recheck spec is data, not a closure:** `{ kind: 'change', change, cwd }`
  or `{ kind: 'work', workId, repositoryCwd }`. The waiter rebuilds the
  matching lookup (`findLabelledAgents(roleLabels(...))` or
  `findWorkPlanners`).
- **Waiter main (`runDeferredReturn(dir, { run })`).** It runs
  `paseo wait <plannerId> --timeout <s> --json`. On a non-zero exit, a timeout
  or an error, it writes the fallback `planner-wait-timeout` or
  `planner-wait-failed`. Otherwise it re-runs the lookup and requires exactly
  one planner, with the same id, provider `pi`, the same worktree (change
  route) and status `idle`. On any mismatch it writes the fallback
  `planner-recheck-failed` with the observed detail. It then sends once
  through the existing `sendPacket` and writes `returned` or `ambiguous`
  (`return-send-failed-no-retry`). It never retries.
- **`result.json` on a fallback** includes `manualHandoff` (the packet text) and
  the reason. When the result is final, the waiter deletes `packet.txt` and
  `job.json` and keeps `result.json`, so the sender or owner can read it. The
  directory lives in the OS temp area and the Kit never cleans it.
- **Why a separate process:** the sender's `start` or `return` must return
  quickly. A provider's bash limit (for example 120 s) would otherwise kill a
  blocking wait. The planner may also stay busy for hours.
- **Race:** if the planner goes busy again between `wait` and `send`, the
  recheck sees `running` and writes `planner-recheck-failed`. Waiting again is
  out of scope (no queue).

### 3. Route results

- **Change route:** `returnToPlanner` treats `queued` like `returned`. It
  finishes with `result('queued', reason, { sessionId, resultFile })`, starts
  no session, runs no memory admission and does not report `plannerFallback`.
  The `planner-busy` fallback (and its fresh-planner launch) now happens only
  when the waiter cannot start.
- **Work route:** `returnToWorkPlanner` returns the `queued` result the same
  way. `--approval` still starts a fresh planner only for `planner-not-found`.
- `handoffResult` accepts the status `queued`. The CLI exit code for `queued`
  is the same as for `returned` (success).

### 4. One planner at work launch

In `ensureWorkPlanner`, if `findWorkPlanners` returns more than one agent,
refuse with `work-planner-ambiguous` and `plannerIds: [...]`, and launch
nothing. With exactly one, keep it, as today. With none, register the caller as
today.

### 5. `mark-planner --work-id` and `--replace`

For `--work-id` only, after the existing identity and worktree checks, look up
`findWorkPlanners(id, repository)` and drop the caller from the result:

- Others exist and there is no `--replace`: refuse with
  `mark-planner-other-planner` and `plannerIds`. Label nothing.
- `--replace`: label the caller `osgk-work-planner-<id>=yes` and confirm the
  label. Then unregister each other agent. Paseo cannot remove a label, so
  this overwrites the same key with `osgk-work-planner-<id>=replaced`. For an
  agent registered by `osgk-work=<id>` plus `osgk-role=planner`, it also
  overwrites `osgk-role=replaced-planner`. Then confirm with
  `findWorkPlanners` that only the caller remains. Results: `marked` with
  `replaced: [...]`; `ambiguous` with `mark-planner-replace-incomplete` and the
  remaining ids if any other is still registered. A failure before the caller
  is labelled leaves the existing registrations unchanged.
- `--replace` without `--work-id`, or on any other operation, is refused at
  CLI parsing with `option-outside-mark-planner-work`.

The change route's `mark-planner` (no `--work-id`) is unchanged.

### 6. Tests use the existing fake runner

`tests/session-handoff.test.mjs` `world()` gains:

- a `wait` handler with a configurable outcome: `idle`, `timeout` or `fail`;
- an optional status change after `wait`, used by the recheck tests.

`defer` is injected in the route tests, so no real process is spawned. The
waiter's main function is tested directly with a temporary directory and the
fake runner. One test proves that `startDeferredReturn` spawns a detached
child, using a stub `spawn`.

## Risks / Trade-offs

- **A waiter can die** (host reboot). In that case `result.json` stays
  `waiting`. The documented recovery is to read the file and, if it is
  stale, relay the packet by hand. That packet is still in `packet.txt`.
- **Temp files hold the packet** until a final result. Mode 0600 limits
  access to the owner.
- **The D1 divergence** from the action-framework design was accepted by the
  owner. It is not recorded in the roadmap by this change.
- **One wait only.** A planner that stays busy past the recheck gets a
  fallback, not a second wait. This is deliberate: there is no queue.

## Documentation Plan

Edit `.openspec-kit/standards/harness-workspaces.md` only:

- **"Return to the planner"** (line 600 onward):
  - in the fallback-reason paragraph, remove `planner-busy` from the
    reasons that launch a fresh planner, except "the waiter could not start";
  - add a paragraph on queued delivery: `queued`, the result file and its
    states, the 24 h limit, the single recheck and send, and the recovery
    for a stale `waiting` file;
  - add `planner-is-sender`.
- **"Work sessions"** (line 647 onward):
  - replace "It does not remove any other planner ... makes returns
    `planner-ambiguous`" with the refusal `mark-planner-other-planner` and
    `--replace`;
  - add the `work-planner-ambiguous` launch refusal;
  - replace the consumer contract sentence "because a busy planner is a
    reported fallback, never a wait" with: a busy planner gets the return
    once it is next idle (`queued`); the planner must still end its turn and
    must not poll; the sender reads the result file only when it needs the
    final outcome.
- **Operation list** (the "The helper exposes ..." paragraph): no change.
- **Usage text** in `.openspec-kit/bin/session-handoff.mjs`: change
  `mark-planner [--work-id <id>]` to
  `mark-planner [--work-id <id> [--replace]]`.

Behaviour influence: these sections instruct agents that orchestrate work
sessions and executors. The change in behaviour is that agents stop treating
busy as needing a manual relay. The mechanical proof is E1–E5. The live proof
is E6, run by the helper, not by an agent reading the text. No separate live
agent-reading check is planned. The text change is mechanical and matches the
helper's reported results.

## Evidence and Acceptance Plan

All unit cases use the fake runner in `tests/session-handoff.test.mjs`.

- **E1 Queued** (both routes): a single busy `pi` planner makes `defer` get
  called with the planner id, packet and recheck spec. The result is `queued`
  with `resultFile`. No session is launched, no `send` is issued and the
  change route runs no admission. When `defer` throws, the existing
  `planner-busy` fallback still holds. The existing cases at lines 1456, 1475
  and 2580 change to these expectations.
- **E2 Waiter:** `runDeferredReturn` with `wait` → idle and a recheck that
  passes performs exactly one `send` and writes `returned`. A `wait` timeout
  writes `planner-wait-timeout`. A `wait` error writes `planner-wait-failed`.
  A recheck that finds the planner running, another id, two planners, a
  non-`pi` provider or a planner gone writes `planner-recheck-failed`. A send
  failure writes `ambiguous`. Every fallback result carries `manualHandoff`,
  and `packet.txt` and `job.json` are removed. A stub-`spawn` test proves the
  child is started detached and unref'd, and that `result.json` begins as
  `waiting`.
- **E3 Self-return:** the only planner is `PASEO_AGENT_ID`. The work route
  returns `fallback` `planner-is-sender` with `manualHandoff`, and does not
  call `defer`, even when the planner is busy.
- **E4 Launch and mark:**
  - `start --work --work-id` with two registered planners refuses
    `work-planner-ambiguous`, lists both ids and issues no launch.
  - A start with none still labels the caller. This is the regression test for
    the earlier fix.
  - `mark-planner --work-id` with another planner refuses
    `mark-planner-other-planner` and labels nothing.
  - With `--replace` it labels the caller, overwrites the other agents'
    registrations (both label styles) and reports `marked` with `replaced`.
  - An unconfirmed overwrite reports `mark-planner-replace-incomplete`.
  - `--replace` without `--work-id` is refused at parsing.
- **E5 Suites:** `node --test tests/session-handoff.test.mjs`, the full suite
  (`node scripts/test-rules.mjs`, per `docs/testing.md`),
  `openspec validate planner-return-delivery --strict`, link checks, and the
  staged whitespace check against `git merge-base HEAD main`.
- **E6 Live check** (one run, on this VPS, during Change Execute):
  1. Start two scratch Paseo sessions in this worktree: a "planner" and a
     "worker". Give the planner a task that keeps it busy for about 60 s, for
     example a `sleep 60` bash command with a 120 s timeout.
  2. Label the scratch planner with `osgk-work-planner-prd-live=yes`.
  3. From the worker, run `return --work-id prd-live` with
     `OSGK_RETURN_WAIT_SECONDS=600`.
  4. Observe `queued`, and see the result file move from `waiting` to
     `returned` once the planner is idle. Confirm the packet appears as one
     new turn in the planner.
  5. Archive both scratch sessions. Record the session ids and the result
     file content in `evidence.md`.

  Effects: two scratch Paseo sessions started and archived, and one send to
  the scratch planner. No other session is addressed.

Acceptance: E1–E6 pass and are recorded in
`openspec/changes/planner-return-delivery/evidence.md`. No new testing guidance
is needed. These are cheap unit tests in an existing file plus one live check.
