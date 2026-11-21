# Evidence: routes that start sessions (item Sb)

Execution base: `change/routes-that-start-sessions@6682b3fa6` (plan stable after Plan Review round 3). Baseline before delivery: every checker and `trace.mjs check` reported `0 problems`.

## Delivery record

### 1.1 The target lock

- `K/bin/lib/target-lock.mjs`: `withTargetLock(repo, target, fn, {env})`, `lockPath`, `TargetBusy`. The wait and stale ages can be shortened for checks through `OSGK_LOCK_WAIT_MS` and `OSGK_LOCK_STALE_MS`; the defaults are D3's 30 and 60 seconds.
- Check: `node K/bin/check-session.mjs 10` → `ok 10. the target lock: take, wait, timeout, stale removal and re-entry` (a second process holds the lock for the wait and timeout cases).

### 1.2 What `find` reads for a claim not yet applied

- Finding: **both**. `findSessions` lists a session from the commits' trailers or from the harness's label copy (`hostByTarget`), and takes its label and profile from `currentState`, which reads the pending request first. With the request and no copy, or the copy and no request, it names no planner session.
- So each claimant holds the lock until both are written: an action's `start` until `store` returns (it leaves the request and then writes the copy); `session start` and `return`'s fresh start until `startEffects` returns (the launch carries the label keys and `storeFor` leaves the request, both before delivery).
- Check: `node K/bin/check-session.mjs 11` → `ok 11. a claim not yet applied: find needs both the pending request and the harness's label copy`.

### 1.3 `claimPlanner` and its callers

- `claimPlanner(repo, target, fn, {env})` in `K/bin/lib/session-ops.mjs` is the one place that takes the lock. Callers: `start` in `K/bin/action.mjs` (planner actions, around the lookup and the label); `startRun` in `K/bin/session.mjs` (`--profile planner` with a target, from `startChecks`' overlap check through `startEffects`); `doReturn` with `--target` (from its lookup through its fresh start). A busy lock refuses `target-busy (retry-safe)`.
- `openPlanner` in `K/bin/session.mjs`: a session marked `closing` is not an open planner session, in `findSessions`' `planner` (and so `plannerLookup`) and in `doReturn`'s lookup; `findSessions` ignores the session the caller's stored `replaces` names. An action's start keeps `replaces` and `freshFor` in the label state it stores, so the fresh session's lookup keeps ignoring the session it replaces.
- Regression: `check-actions`, `check-interface` and `check-session` report `0 problems`. The race proof is task 1.4.

### 1.4 The 50-start group (Automated Evidence 3, first part)

- `check-session` group 12. Each round runs two claimants at once, each in its own process, against a fresh target, with a fake harness that locks its data file and slows its lookups (`ls --label`) and launches (`run`) by 150 ms. Pairs: action × action, action × start, action × return, start × start, start × return, return × return.
- Pass condition for a round: exactly one winner; the loser refused `planner-session-open` or `overlap`, or delivered or queued to the winner; `find` names that one planner session; no lock left.
- Result: `node K/bin/check-session.mjs 12` → `ok 12`, 50 rounds for each of 6 pairs, no failed round (3 min 11 s). The copy of K with `withTargetLock` bypassed showed two winners in 10 of 10 start × start rounds and 10 of 10 action × action rounds.
- `OSGK_RACE_ROUNDS` shortens the group for a quick local run; the recorded result uses the default 50.

### 1.5 Checkers, group 1

- `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` exit 0 with no failure; `trace.mjs check` → `0 problems`.
