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

New module `.openspec-kit/lib/session-handoff/deferred-return.mjs`.

- **State directory.** All waiter state lives under
  `${XDG_STATE_HOME:-~/.local/state}/osgk/returns/` (created mode 0700), not
  `/tmp`, so it survives a reboot (review finding 4). Each return gets its own
  `mkdtemp` directory there; per-planner locks live in `locks/`.
- **`startDeferredReturn({ plannerId, packet, recheck, fallback,
  timeoutSeconds = 86400, spawn })`.**
  - First, it removes final result directories (status other than `waiting`)
    older than 7 days. It never removes a `waiting` directory.
  - It writes `packet.txt` and `job.json` (mode 0600). `job.json` holds the
    planner id, the recheck spec, the fallback spec, the deadline (start time
    plus the timeout) and the Paseo launcher path.
  - It writes `result.json` as `{ "status": "waiting", ... }`, spawns
    `node <module> <dir>` with `detached: true, stdio: 'ignore'` and `unref()`,
    and returns `{ resultFile, pid }`.
  - The 24 h default can be overridden only through
    `OSGK_RETURN_WAIT_SECONDS`, for the live check and tests. It is not a CLI
    option.
- **The recheck spec is data, not a closure:** `{ kind: 'change', change, cwd }`
  or `{ kind: 'work', workId, repositoryCwd }`. The waiter rebuilds the
  matching lookup (`findLabelledAgents(roleLabels(...))` or
  `findWorkPlanners`).
- **One delivery at a time per planner** (owner decision Q1, 2026-11-21).
  Several waiters can target one planner, as in a batch. Around each
  recheck-and-send, a waiter holds an exclusive lock file
  `locks/<plannerId>.lock`. It creates the file with `open(..., 'wx')` and
  writes its pid into it. A lock whose pid is no longer running is stale and
  is removed. A waiter that cannot take the lock waits 5 s and tries again,
  until the deadline.
- **Waiter main (`runDeferredReturn(dir, { run })`).** It loops until the
  deadline:
  1. Run `paseo wait <plannerId> --timeout <remaining s> --json` with an exec
     timeout of the remaining seconds plus 60 s (review finding 6). On an
     error or non-zero exit that is not a timeout, finish with
     `planner-wait-failed`. On a timeout, finish with `planner-wait-timeout`.
  2. Take the planner lock.
  3. Re-run the lookup. If the planner is gone, there is no longer exactly
     one, the id differs, the provider is not `pi` or the worktree differs
     (change route), finish with `planner-recheck-failed` and the observed
     detail. If it is the same planner but not idle (another waiter's send
     just landed, or the planner restarted work), release the lock and go
     back to step 1.
  4. Send once through the existing `sendPacket`, release the lock, and
     finish with `returned`, or `ambiguous` (`return-send-failed-no-retry`)
     on a send error. It never resends a packet.

  Each packet is sent at most once. The waiter may wait more than once, and
  only before its single send (owner decision Q1).
- **Final fallback** (owner decision Q2). Every finish other than `returned`
  writes `result.json` with the reason and `manualHandoff` (the packet text).
  It then applies the fallback spec:
  - `{ kind: 'change', argv, cwd }`: the waiter runs the sender's original
    `session-handoff.mjs start` argv once, from the change worktree, with the
    internal environment variable `OSGK_RETURN_FALLBACK=<reason>`. With that
    variable set, `startLifecycle` skips the return attempt, sets
    `plannerFallback` to the reason, and otherwise launches a fresh labelled
    planner exactly as a busy planner does today. That includes every
    identity, checkpoint, admission and `launch-approval` check, so a
    changed checkpoint or a refused admission stops the launch. The launch
    result is added to `result.json` as `fallbackLaunch`.
  - `{ kind: 'work' }`: nothing more. The sender has already reported the
    result-file path (Decision 3).
- **Cleanup on finish.** The waiter deletes `packet.txt` and `job.json` and
  keeps `result.json`.
- **Why a separate process:** the sender's `start` or `return` must return
  quickly. A provider's bash limit (for example 120 s) would otherwise kill a
  blocking wait. The planner may also stay busy for hours.

### 3. Route results

- **Change route:** `returnToPlanner` treats `queued` like `returned`. It
  finishes with `result('queued', reason, { sessionId, resultFile })`, starts
  no session, runs no memory admission and does not report `plannerFallback`.
  It passes the fallback spec `{ kind: 'change', argv: <the CLI argv>, cwd }`.
  The immediate `planner-busy` fallback (and its fresh-planner launch) happens
  only when the waiter cannot start.
- **Work route:** `returnToWorkPlanner` returns the `queued` result the same
  way, with `resultFile` and `manualHandoff`, and passes `{ kind: 'work' }`.
  `--approval` still starts a fresh planner only for `planner-not-found`.
  The consumer contract (Documentation Plan) tells the sender to include the
  result-file path in its final report to the owner.
- `handoffResult` accepts the status `queued`. The CLI exit code for `queued`
  is the same as for `returned` (success).
- The CLI passes its own argv to `startLifecycle` so that the change route can
  build the fallback spec. `OSGK_RETURN_FALLBACK` is read only by
  `startLifecycle`, is not a documented option, and is accepted only with a
  reason from the existing fallback list or one of the waiter's reasons.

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

- **A waiter can die** (host reboot or process kill). In that case
  `result.json` stays `waiting` past its deadline, and a stale lock is
  removed by the next waiter for that planner. The documented recovery is
  to read the file and, if it is stale, relay `packet.txt` by hand. The
  state directory survives a reboot.
- **State files hold the packet** until a final result. Mode 0600 (directory
  0700) limits access to the OS user running the helper.
- **Running cost.** Each queued return holds one Node process and one
  `paseo wait` child for up to 24 h. Memory admission does not count them.
  E6 measures their resident memory. The confirmed 24 h default is kept,
  and the measured cost is recorded in `evidence.md` (review finding 5).
- **A change-route fallback launches from a detached process.** It runs the
  same checks as the original start, so a stale checkpoint or a refused
  admission stops it, recorded in `result.json`.
- **The D1 divergence** from the action-framework design was accepted by the
  owner. It is not recorded in the roadmap by this change.

## Documentation Plan

Edit `.openspec-kit/standards/harness-workspaces.md` only:

- **"Return to the planner"** (line 600 onward):
  - lines 610–617: the success path describes an idle planner (`returned`)
    and a busy one (`queued`);
  - lines 617–619: the two return routes, including a queued return's single
    send by its waiter, remain the only `paseo send` to an existing session
    that an agent may cause;
  - the fallback-reason paragraph: `planner-busy` launches a fresh planner
    only when the waiter could not start; add `planner-is-sender`;
  - add a paragraph on queued delivery: `queued`, the state directory and
    result states, the 24 h limit, one delivery at a time per planner,
    waiting again before the single send, the change-route fallback launch
    after a failed wait, and recovery from a stale `waiting` file.
- **"Work sessions"** (line 647 onward):
  - replace "It does not remove any other planner ... makes returns
    `planner-ambiguous`" with the refusal `mark-planner-other-planner` and
    `--replace`;
  - add the `work-planner-ambiguous` launch refusal;
  - lines 680–682: the work route delivers through the change route's checks
    (exactly one, `pi`) and queued delivery when busy;
  - replace the consumer-contract sentence "because a busy planner is a
    reported fallback, never a wait" with: a busy planner gets the return
    once it is next idle (`queued`); the planner must still end its turn and
    must not poll; a sender that gets `queued` includes the result-file path
    in its final report to the owner.
- **Operation list** (the "The helper exposes ..." paragraph): qualify
  "`mark-planner` labels only the calling agent" with "except that
  `--work-id <id> --replace` overwrites other planners' registrations for
  that id" (Change Review round 1, finding 2).
- **Code comments:** the `returnToWorkPlanner` docstring ("Never waits, polls
  or retries", `paseo.mjs` around line 530) becomes "The sender never waits,
  polls or retries; a busy planner's return is queued to one detached waiter."
- **Usage text** in `.openspec-kit/bin/session-handoff.mjs`: change
  `mark-planner [--work-id <id>]` to
  `mark-planner [--work-id <id> [--replace]]`.

Behaviour influence: these sections instruct agents that orchestrate work
sessions and executors. Two behaviours change. Agents stop treating busy as
needing a manual relay, and a sender that gets `queued` reports the
result-file path. The first is proved mechanically (E1–E5) and live through
the helper (E6). The second is a reporting instruction, meaning-neutral for
the helper. The confirmed plan includes no live agent-reading check, and none
is added.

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
  non-`pi` provider or a planner gone writes `planner-recheck-failed`. The
  same planner found running again releases the lock and waits again, then
  sends once. A send failure writes `ambiguous`. Every fallback result
  carries `manualHandoff`, and `packet.txt` and `job.json` are removed. A
  stub-`spawn` test proves the child is started detached and unref'd, and
  that `result.json` begins as `waiting` under the state directory.
  - **Lock:** two waiters for one planner never send concurrently. Run them
    with a fake runner whose planner turns `running` after the first send and
    `idle` again; both packets are sent, once each, in turn. A lock holding a
    dead pid is removed.
  - **Exec timeout:** the `wait` call gets an exec timeout of the remaining
    seconds plus 60.
  - **Change-route fallback:** a change-route waiter that times out runs the
    stored argv once with `OSGK_RETURN_FALLBACK=planner-wait-timeout` and
    records `fallbackLaunch`. `startLifecycle` with that variable skips the
    return, reports `plannerFallback`, and still refuses on a changed
    checkpoint. An unknown reason in the variable is refused.
  - **Work-route fallback:** a work-route waiter launches nothing.
  - **Prune:** final result directories older than 7 days are removed, and
    `waiting` ones are kept.
- **E3 Self-return:** the only planner is `PASEO_AGENT_ID`. The work route
  returns `fallback` `planner-is-sender` with `manualHandoff`, and does not
  call `defer`, even when the planner is busy. On the change route the helper
  launches a fresh planner with `plannerFallback: planner-is-sender`.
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
     "worker". Give the planner a task that keeps it busy for about 90 s, for
     example a `sleep 90` bash command with a 150 s timeout.
  2. Label the scratch planner with `osgk-work-planner-prd-live=yes`.
  3. Give the worker a task to run two returns, one after the other, through
     its own bash tool: `return --work-id prd-live` with
     `OSGK_RETURN_WAIT_SECONDS=600`, packets `A` and `B`. Record the elapsed
     time of each `return` call. Each must come back within 10 s, reporting
     `queued`.
  4. While the planner is still busy, stop and archive the worker session.
     Record each waiter's resident memory (`ps -o rss`).
  5. Confirm that both result files reach `returned`, and that packets A and
     B each appear exactly once, as separate turns, in the planner.
  6. Archive the scratch planner. Record the session ids, timings, memory and
     the result-file contents in `evidence.md`.

  Effects: two scratch Paseo sessions started, one task sent to the scratch
  worker, the worker stopped and archived, and two return sends to the
  scratch planner, which is then archived. No other session is addressed.
  If a step fails because of a setup slip (a wrong label or a mistyped
  command), fix it and rerun that step up to two more times with fresh
  scratch sessions; archive every scratch session. If the waiter does not
  survive the worker being archived, or a packet is delivered twice, stop and
  return to planning.

Acceptance: E1–E6 pass and are recorded in
`openspec/changes/planner-return-delivery/evidence.md`. No new testing guidance
is needed. These are cheap unit tests in an existing file plus one live check.
