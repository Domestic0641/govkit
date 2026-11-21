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

### 2.1 The Context read from the right ledger

- `contextOf(field, ledgers, {action, leadsTo, used})` in `K/bin/lib/action-admission.mjs` reads only a `review disposition` whose `route` leads (through `review.dispose`'s routes) to the target action, and returns the entry (`<ledger> #<n>`, coverage, authority). An effectively new entry reads `same` once `used(key)` says a planner session records it. `resolveContext` keeps its signature and returns the context. `contextLedgers(repo, {slug, change})` reads the idea ledger at the ideas tip and the change ledger at the tip of `change/<name>`.
- `admit` takes the Context from `contextOf` with the same ledgers; `start` passes `freshUsed(target, find)`. `session start --fresh-for "<ledger> #<n>"` stores `freshFor`; `readSession` returns `freshFor` and `replaces`. The route calls the same function in task 2.2.
- Check: `node K/bin/check-actions.mjs 15` → `ok 15` (routed elsewhere reads `same`; routed to the target reads `fresh`; `same` once a planner session records it; `change.propose` reads the change ledger at the branch tip; `readSession` returns the fields). Group 1 still passes.

### 2.2 The route kind settled before the commit

- `route()` in `K/bin/action.mjs` now runs steps 7–8 inside `claimPlanner(repo, target, …)` for a route to a built action (an `end` or not-built route takes no lock); `TargetBusy` becomes a refusal with nothing committed.
- `settleRoute()` settles the kind before the commit in D1's order: `end`; `not-built`; `fresh` (the Context from `contextOf` on the target's ledgers, or `--reset fresh --reason`); continue here (the planner is this session, or there is none); otherwise `return` to the open or closed planner session. A fresh start for an effectively new correction that replaces an older planner session refuses `owner-words-needed` unless `--approval` (or the disposition's `authority`) names it; nothing is committed.
- After the commit: `return` calls `doReturn(--target --action --covered-by)` and prints that the turn ends (a `self` result from the return's own lookup continues here); `fresh` calls `startRun` with `--replaces`, `--fresh-for` and the owner act, and a refused or uncertain start is reported with the commit kept and nothing else started.
- `message()` in `K/bin/lib/route.mjs` writes `Osgk-Context: <line>` when a reset is settled. Usage names `--approval` and `--reset fresh --reason`. `--change` is accepted for a route whose target reads the change ledger.
- Check: `node K/bin/check-actions.mjs` → `0 problems` (the existing route groups, including the refused next start, unchanged). The new cases are task 2.4's.

### 2.3 Replacing the caller

- `startEffects` stores `replaces` in the fresh session's state (`session start --replaces`). When `--replaces` names the caller, it calls `doClose([])` only after the fresh session is verified and its packet delivered: that marks the caller `closing` and spawns the detached close that runs when its turn ends. A refused or uncertain start returns before this, so no mark is set. Replacing another session keeps the earlier close with the owner's words.
- Checked by task 2.4's cases (mark after start; refused start leaves the old session open and unmarked).

### 2.4 The no-model route cases (Automated Evidence 2, 3)

- `check-actions` group 16 runs `route()` with the launches recorded (the `launch` option), not run:
  - continue here (no planner session): the target action starts in the same call, no launch, no `Osgk-Context` line;
  - return to another open planner session: committed, one `session return --target idea one --action change.propose`, "your turn ends";
  - `not-built`: `settleRoute` settles `change.propose`'s `route elsewhere` as not built;
  - D9, change ledger: an entry routed to `change.propose` at the tip of `change/alpha`. Owner words that do not name the older session refuse `owner-words-needed` with the ideas tip unchanged and no launch. With the entry's `authority` naming it, the commit carries `Osgk-Context: fresh, effectively new correction, review disposition 3` and one start `--profile planner --target idea one --action change.propose --replaces old-p --fresh-for change-ledger #3 --approval <the words>`. A second route, with the fresh session recording `freshFor`, settles `return` to it (no second reset). The fresh session's own Context reads `same`;
  - a refused fresh start: exit 1, the commit kept, "old-p stays the planner session", one launch;
  - D9, idea ledger: `review.dispose`'s `revise objective` (not built, so `settleRoute` directly) settles `fresh` with the line and `--fresh-for idea-ledger #3`;
  - `--reset fresh --reason "the context is full"`: the commit carries `Osgk-Context: fresh, the context is full`, the start passes `--reason`.
- The mark after the start (task 2.3) is in the code path but is not driven by group 16, whose launches are stubbed. Live 1–4 exercise it.
- `check-session` group 12 adds three pairs: route × start, route × return, and nested × start. The route claimant runs route()'s hand-on under `claimPlanner`: `settleRoute` (with `--reset fresh`), then `startRun`, or `doReturn` to the planner it found. The nested claimant runs the start in a child process that inherits the token. 50 rounds each, one winner a round. **Limitation:** the route claimant does not commit a route (no built route leads to `idea.intent`), so the commit step itself is not inside the race.
- Found while doing this: under `always-ask`, a reset's `--covered-by` is refused, so `--reset` now passes `--approval` when owner words are given.

### 2.5 Checkers and commit

- `bash /tmp/sb-checkers.sh`: framework, actions, records, session, interface and server all exit 0, and `trace check` reports 0 problems.

### 3.1 A closed planner session brought back

- `returnTo` in `K/bin/session.mjs`: when no planner session is open (and the caller is not the planner), `bringBack` runs under the target lock. It works in this order:
  1. An effectively new correction routed to `--action` (`contextOf` on the target's ledger, not yet used by a `freshFor`) starts a fresh session with `--fresh-for`, and the closed session stays closed.
  2. Otherwise the newest closed (or `closing`-marked) planner session of the target in this repository gets the packet through `deliver`. If `hostSession` then shows it is not closed, its `closing` mark is removed and the result is `reopened`.
  3. If that fails, a fresh start in `--action` follows, with the failure as its `--reason` (stored in its state). Without `--action` the result is `left-in-records`.
- A target-less return whose `startedBy` is closed or missing, from a caller whose label names a target, goes through the same path for that target. `send` is unchanged and still refuses a closed session.
- **Limitation:** the packet of such a target-less return was composed before the fallback, so it names no target. The fresh session's "first commit" carries the failure only as the stored `reason`, not as a commit line.

### 3.2 The IF-4 cases (Automated Evidence 4)

- `check-interface` group 4 now covers these cases, with a `sticky` option in the fake harness for a session that stays closed after `send`:
  - reopened, with the packet sent and `closing` removed;
  - the reopen fails, then fresh;
  - no earlier session, then fresh (the existing `started-fresh` case after the sessions are removed);
  - effectively new (a `revise meaning` entry on `change/add-x`), then fresh, with `plan-n` left closed and sent nothing;
  - no `--action`, then `left-in-records`;
  - a target-less return with a closed starter and a labelled target goes to that target's planner path.
- `node K/bin/check-interface.mjs 4` → `ok 4`.

### 3.3 Checkers and commit

- `bash /tmp/sb-checkers.sh`: every checker exits 0, and `trace check` reports 0 problems.
