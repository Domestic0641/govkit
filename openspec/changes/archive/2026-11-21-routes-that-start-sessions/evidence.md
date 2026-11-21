# Evidence: routes that start sessions (item Sb)

## Summary for the owner

The change lets an action's route start, find and bring back the sessions that do its work: one planner session per idea or change, research handed to fresh workers or done in the same session, and a return that reaches the planner even when it is busy or closed. Every planned check now passes.

**Automated Evidence (no model)**

- 1, K's checkers: all seven pass at the delivered tip. One stale case in `check-interface` group 2 was found and fixed at the end (see "Final checks").
- 2, the route moves the work: here, not-built and the fresh-planner reset all behave as planned, for both ledgers.
- 3, one winner in 50: the full proof, 50 rounds for each of the nine claimant pairs, was run once at `41080ed96` (`OSGK_RACE_ROUNDS=50`, see "Group 10"): always one winner; without the lock, two winners. An ordinary `check-session` run now does 5 rounds per pair.
- 4, a closed planner is brought back: `reopened`, a fresh one when none existed, and fresh after an approved reset.
- 5, the research command: both forms commit the reports and the `Osgk-Context` line; two units writing together both land once.
- 6, the guard refuses the private paths and the Windows tools, and `test-env check` fails without it.
- 7, the smaller decisions: no-remote branch, field order, the owner-act table, the `--from-follow-up` refusal and launch approval.
- 8, scope: the diff names only paths under K and this change's folder.

**Live (real model, test project T)**

- Live 1, research in two fresh workers: both returned to the planner with no manual step, and the route committed both reports. The planner did not wait on the returns: it committed `research complete` from its own `session wait`, and the two returns arrived afterwards as one queued packet. One kit defect showed in this run: the start packet did not name the worker's unit, so one worker asked for it (fixed before Live 3, owner-approved, 8.4).
- Live 2, research in the same session: the same records and commit, with `here ×1`.
- Live 3, never a second planner: one planner session in each of three valid runs (b, c and d). In live-3-d the planner was closed while both workers were out; the first return reopened it, the second was queued and delivered, and no fresh one started.
- Live 4, the route-only failure modes: F1, F2, F11 and F18 shown handled; F3 shown for a closed planner.

**Gaps returned**

- F3's `started-fresh` and `left-in-records`, and F4's `self`, were not reached live; they rest on Automated Evidence 4.
- live-3-b's closed run failed because planners wait in their turn (escalation 3); live-3-d passed after the driver closed mid-turn.
- live-3-c's A2 was scored with the window the planner set in escalation 4.
- Closing a planner session before its workers have finished archives the target's workspace while the workers still work in it (Change Review RF6). The behaviour is the base's (`closeOne` is unchanged), and a later start reuses the workspace by its title, so it leaves clutter, not a second workspace. It is returned to the item that owns cleanup (HA L6, `branch-cleanup`).

**Which kit each live run used**

- Each run used T rebuilt from K at the tip of that time; the later kit fixes were not in the earlier runs. live-1-refused: T's kit commit `45220eac4`. live-1-brief-defect, live-1 and live-2: `dbb7eb56b` (with the title-only start fix). live-3-a: `08d4872e8` (with the unit in the start packet). live-3-b to d: `2f364f06c` (with one workspace for two starts at once). None of them had the Change Review round 1 corrections, which are proven with no model only.

**Not tested**

- The effectively new path live (planned for R2b); the race live; a worker that ends without returning; other model pairs.
- In the no-model race proof, the route claimant does not commit a route (no built route leads to `idea.intent`), so the commit step itself is not inside the race (2.4).

**How to look at T in Paseo (Human Acceptance 1)**

- Open Paseo and the project `paseo-remote-exec-v2` (`~/Dev/paseo-remote-exec-v2`). Its archived sessions show, for each run, one planner session titled for the idea and, in the apart runs, the two research sessions it started. From a shell: `paseo ls -a -g | grep paseo-remote-exec-v2` lists 15 sessions, each titled `closed · <profile> · <action> · idea <slug>`.
- The raw records of each run are in `~/.cache/osgk-work/sb-live/<run>/`.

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
- The mark after the start (task 2.3) is in the code path but is not driven by group 16, whose launches are stubbed. No live run drove it either: no live run replaced its caller. Corrected at Change Review round 1 (RF1): `check-session` group 18 now drives it through the real `startEffects` with the fake harness (see "Change Review round 1 corrections").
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
- **Limitation (corrected at Change Review round 1, RF5):** the packet of such a target-less return was composed before the fallback, so it named no target, and the fresh session carried a failed reopen only as its stored `reason`, not as a commit line. Both now follow D2 and D4 step 3; see "Change Review round 1 corrections".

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

## Group 4: research is handed on, here or apart (tasks 4.1–4.6)

- **4.1** `research.execute` is in `ACTIONS` and the command catalogue. `osgk research.execute <slug> --unit <name>` reads the unit's packet from the newest plan entry (`K/bin/lib/research-units.mjs`), refuses `packet-missing` for a missing, duplicate, empty or truncated unit, skips the planner lookup and lock, keeps the profile, stores `unit`, and prints the packet on the card. Report entries go to `ideas/<slug>/research/<unit>.md`; `owner question` is an outcome.
- **4.2** The route `return` refuses `reports-missing` until each question has an entry and commits nothing. Here: it restarts `idea.research`, so the label goes back and the card is reissued. Apart: `session return --action idea.research --covered-by "route return of research.execute for idea <slug>"`. When `startedBy` is closed or missing, the fallback uses the target-less return from group 3, which takes the caller's label target. No separate `--target` retry was added.
- **4.3** `research complete` folds the unit files in the plan's order, renumbers the entries, removes the unit files after the commit, commits the workers' follow-ups, and writes `Osgk-Context: research.execute here ×a, fresh ×b`. `prepare` accepts the `research.execute` entries.
- **4.4** F's `idea.research`:
  - `conduct-here` is removed.
  - `plan-questions` cites `work.handed-on`.
  - `delegate-research` has the items "Here" and "Apart".
  - `review-research`'s `Of`, the route's `writes` and both "Session context" notes are updated.
  - The plan template describes `### Unit` sections.
  - Trace rows are in `trace/table/actions.md` and `rules.md`, and `trace.mjs check` reports 0 problems.
  - **Card budget:** citing `work.handed-on` pastes about 2.2 kB, which took the card to 26,830 bytes, over its 26,000 limit. The new prose was cut until the card measured 25,979 bytes. The limit in `docs/card-weight.md` was **not** raised, because the plan does not authorize that. The Purpose sentence and `conduct-where 2–3` stay word for word. The "Apart" item names only the option, because `session help` and the `session start` refusal give the full command and owner act.
- **4.5** check-actions group 17 covers:
  - `packet-missing`, and a truncated packet;
  - the packet on the card, with no planner lookup;
  - a return that commits nothing (`reports-missing` first), then here goes back to `idea.research`;
  - after the here form, the card check passes and the commit carries `here ×1`;
  - apart, two workers write at the same time, a follow-up is added, the return passes D1's covered-by, and the commit carries `fresh ×2` with each entry once, the follow-up committed and the unit files gone.
- **4.6** Checkers: framework, actions, records, session, interface, server and trace each exit 0 with 0 problems.

## Group 5: the smaller decisions and the launch table (tasks 5.1–5.5)

- **5.1** `deriveRepo` (`K/bin/lib/session-ops.mjs`) takes the default branch from `origin/HEAD` first, then from the branch the primary checkout has checked out. `default-branch-unknown` now comes only from a detached primary HEAD. Checked by check-interface group 2 (no remote: `main`; detached: refused) and check-session group 13.
- **5.2** `session read` prints the contract block first and the fields last, so `| tail` keeps the fields. Checked by check-session group 13.
- **5.3** `launchDecision`'s refusal of an uncovered launch prints `LAUNCH_ACTS`, the table moved out of F's `sessions.launches` (sentences 4.1–4.8, trace placement `code`). Sentence 3.1 of the rule points to the command. The `--from-follow-up` refusal names roadmap item R2a. Two supporting edits were needed:
  - The first sentence of the `session` helper's Definition reads "**Two things are not built yet:**" in place of "**Not built yet.** Two things are not built:". Without this, the trace check treats the whole helper as unbuilt. The change is traced in `rules.md`.
- **5.4** New `ruleNamedBy` and `uncitedRules` in `K/bin/lib/framework.mjs`. A fetched rule that a preamble topic paragraph names in an `osgk rule` call, with its bold situation lead, counts as cited. `trace.mjs split` now shows `sessions.from-a-follow-up` as cited by topic follow-ups ("Start now") and `sessions.another-repository` as cited by topic follow-ups ("Another repository"). A new check-framework case passes, and a planted fetched rule named nowhere is still reported.
- **5.5** check-session group 13 covers 5.1–5.3. It also covers Automated Evidence 7: each D1 route launch act starts under `ask-on-escalation`; under `always-ask` each covered-by launch stops with `launch-not-approved`, and an `--approval` launch starts because it carries the owner's words. The actual arguments each route passes are checked in check-actions groups 16 and 17.
- **Checkers:** framework, actions, records, session, interface, server and trace each exit 0 with 0 problems.

## Group 6: the guard for test sessions (tasks 6.1–6.4)

- **6.1** `K/pi/test-guard.js` registers one `tool_call` handler.
  - **Paths refused:** any call whose input names `~/.config/` or `~/.cache/paseo-windows/` is blocked. Each path is matched as `~/`, `$HOME/`, `${HOME}/` and the absolute home path, and also without its trailing slash.
  - **Tools refused:** names starting with `mcp__rdp`, `mcp__work-laptop` or `mcp__home-laptop`, and `windows_host_connect`.
  - **Refusal text:** it says this is a test checkout and names the matched pattern. Every other call goes through.
  - **Limit:** it is a path check, not a sandbox.
- **6.2** `test-env build` writes `.pi/extensions/osgk-test-guard.js` (export `GUARD` in `install.mjs`) and copies `pi/test-guard.js` into the installed kit folder, both in the third commit. `test-env check` has a new row, "the guard for test sessions is installed". It fails when the extension line is missing or differs, or when the guard code differs from the kit's. `install` does not write the guard, and `pi/test-guard.js` is not in `install-manifest.txt`.
- **6.3** check-session group 14 calls the handler directly:
  - 2 directories × 4 path forms × 3 tools are each refused with their pattern;
  - a bare `~/.config` is refused;
  - the four Windows tool names are refused;
  - three ordinary calls are let through.

  check-session group 8 adds two plants, a copy without the guard and an edited guard, and `check` names each one. The existing install case still lists exactly five written paths, without the guard (Automated Evidence 6).
- **6.4** Checkers: framework, actions, records, session, interface, server and trace each exit 0 with 0 problems.

## Group 7: text, trace and marks (tasks 7.1–7.4)

- **7.1** F's text: `sessions.planner-session` "How a session becomes one" keeps the owner's case and points to the route command (`session-launch`); `session` gains `--fresh-for`, `return`'s `reopened` and `read`'s order; `--from-follow-up` names R2a (decision 4); `session-launch` says Sb built it (commit `e540abaa5`, traced in `rules.md`). The restore of D7 option B (owner, "B"; plan-review.md, Execute escalation 1):
  - `sessions.context` added back to the Refs of `approve-and-pursue-now` (`idea.intent`), `research-needed` and `review-research` (`idea.research`), `single-change-or-sequence` and `approve-sequence` (`idea.propose-sequence`), and `single-change-or-sequence` and `approve-meaning` (`change.propose`).
  - The four rows of `K/trace/table/actions.md` that said no reset could be named now say the rule is restored, with the reset named to the route command (`--reset fresh --reason`, placement `command`). Source: design D7.
  - `K/docs/card-weight.md`, "The budget": `idea.research` is 29,411 bytes (limit 26,000 → 33,000) and `change.propose` is 57,599 bytes (limit 57,000 → 64,000), by the document's method (+10%, rounded up to the next 1,000). The reason is recorded there. `render.mjs --sizes` reports every item `ok`.
  - Checkers: framework, actions, records, session, interface, server and trace each exit 0 with 0 problems.
- **7.2** Written in commit `e540abaa5` and checked here against the task:
  - S: §6a "Built in two items" and §7's paragraph on `either` say Sb built the research hand-on, and that C5 builds the others.
  - HA: the Paseo table's `send` and `return`; L5 names `.osgk-worktrees/<name>` (decision 3); L3 says the rename is not built and was returned to R2a; the guard paragraph states its limit.
  - `K/docs/test-environment.md`: the guard row, and this change's Paseo approval (commands, scope and the 20-session budget on Sonnet 5.5 medium).
  - `K/README.md`: rows for `pi/test-guard.js` and `bin/lib/research-units.mjs`.
- **7.3** Marks closed: `node K/bin/trace.mjs owner` lists no Sb section under "Marked mechanics" (only C4, C5 and C6 remain), and `trace.mjs check` reports `0 problems`.
  - **Facts from a session:** ten facts are observed by `session` or `session-label` (`git.branch`, `git.head`, `git.default-branch`, `git.same-repository`, `session.reference`, `session.target-sessions`, `session.planner`, `session.label`, `session.state`, `session.record`). None is cited by a built card (`idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`, `research.execute`). Only `change.execute`, which is not built, cites `session.record`. Nothing returns to the planner.
  - **For Change Complete's roadmap reconciliation:** design gap P10 (renaming a workspace the owner opened) was not built and is returned to roadmap item R2a (decision 6). One restore was made: `sessions.context` on four cards (7.1), with the `idea.research` and `change.propose` limits revised in `K/docs/card-weight.md`.
- **7.4** Checkers: framework, actions, records, session, interface, server and trace each exit 0 with 0 problems, run after the 7.1 edits. `git diff --name-only bd9ba52b4..HEAD` names 32 paths, all under K or `<C>` (Automated Evidence 8).

## Execute escalation 2: T has no Paseo project (task 8.1)

- **Blocker.** Task 8.1 needs `paseo` to list T's project. `paseo project ls --json` (9 projects) and `paseo workspace ls` list no project or workspace whose path is `~/Dev/remote-exec-sessions`. `test-env check --dest ~/Dev/remote-exec-sessions` fails "a Paseo project exists for it" and "a Paseo workspace exists for it". It also fails on rows that `build --replace` fixes inside the envelope: the stale installed kit, the missing guard, the agents block, the fixture's branches and worktree, and `.gitignore`.
- **Why it stops here.** The effect envelope's Paseo row allows "No new project". `docs/test-environment.md` §3 step 2 (`paseo project create <T>`, `paseo workspace create …`) is not in the envelope's command list, so readiness work cannot supply it. No correction was attempted.
- **Held:** 8.1 to 8.6 and 9.1 to 9.3. 8.2's driver needs T's project and workspace ids, and every later task needs a ready T. Groups 1 to 7 are complete at `0057ec271`.
- **Options.**
  - A: the owner approves `paseo project create ~/Dev/remote-exec-sessions` and one `paseo workspace create --isolation local` for it, added to the envelope. Then 8.1 runs `build --replace` and the change's settings commit as its readiness work.
  - B: use T's existing Paseo project if it was archived and can be found. None was found by `paseo project ls`.
  - C: run the live proof in another checkout that has a project, such as `~/Dev/paseo-remote-exec-v2` (`prj_0ceb69c011c14a1f`). This changes T and the envelope's target.
- **Recommendation:** A. It is the documented one-time setup step, it keeps T and R as planned, and it adds no session to the budget.
- **Also for the planner:** `build --replace` leaves the old fixture worktree folder `~/Dev/remote-exec-sessions-compress-command-output` outside T. The envelope does not name it. It should be removed (`git worktree remove`) before the rebuild, or kept and named.

## Group 8: the live proof (tasks 8.1–8.6)

- **8.1 Readiness** at the tip under test `7a56682c8`. T is `~/Dev/paseo-remote-exec-v2`, as the owner directed at Execute escalation 2.
  - `node K/bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b --dest T --replace` built three commits: `f13a9fa74` (import), `3cb24525b` (v1 removed) and `273761927` (kit and guard installed).
  - The settings commit `a18681b80` adds T's `.osgk/model-roles.yaml`. It sets `session-adapter: paseo` and `launch-approval: ask-on-escalation`, and puts the `planner`, `plan-reviewer`, `worker` and `live-check` roles on `claude-bridge/claude-sonnet-5-5` medium. `test-env record-fixture` records `a18681b80` as T's fixture commit, with no remote. The tree id is `5893b089bdcdb6d393e117ff755176ab51df0a8a`.
  - `test-env check --dest T` passes every row. These include the guard row, `launch-approval ask-on-escalation (project)`, `session-adapter paseo`, no remote, no extra branch or worktree, and the Paseo project `prj_0ceb69c011c14a1f` and workspace `wks_30ef9bddcfc166ac`.
  - `paseo project ls` lists `paseo-remote-exec-v2` at T's path, and `paseo workspace ls` lists `wks_30ef9bddcfc166ac`.
  - `./osgk model-roles` in T resolves the `planner` and `worker` profiles and the `live-check` key to `claude-bridge/claude-sonnet-5-5 medium`, and reports it as in the live inventory.
  - `~/Dev/remote-exec-sessions`, its origin and its leftover worktree were not touched.

### 8.2 The driver, the briefs and the rehearsal

- The apparatus is in `live-check/apparatus/`: `driver.mjs` (start, say, end, verify), `verify.mjs` (the rows, from the records alone), `stub-paseo.mjs` (the fake harness), `rehearsal-turns.mjs` (canned turns, no model) and `rehearse.mjs`. The briefs `live-check/briefs/live-1.md`, `live-2.md` and `live-3.md` hold every owner message; the driver writes none of its own.
- The driver runs only `osgk session` start, send, read, find and close, and `paseo ls`, `inspect` and `logs`.
- `node rehearse.mjs` gave `0 problems`. live-1-r1, live-2-r1 and live-3-b-r1 passed every row, including X1 (the planner session was closed while both workers were out) and X2 (one `reopened`, no fresh planner session). A copy of live-1-r1 with its research complete commit removed fails A4.
- Defects the rehearsal found and fixed:
  - The kit: the research.execute packet named a command that does not exist, `./osgk record write`. It now names `./osgk record-header` (`openspec-kit2/bin/action.mjs`). `check-actions.mjs` still gives 0 problems.
  - T: the hidden grep found the change's name in the comment of T's `.osgk/model-roles.yaml`. The comment was reworded and the settings commit was amended to `a18681b80`, which is now the recorded fixture. `test-env check` passes every row. The grep leaves out `.openspec-kit2/`, the kit's installed copy.
  - The driver: `session close` refuses unless the owner's words name the session, so the driver's closing words now give the reference.
- T rebuilt after the kit fix (one repeat for a setup defect, under D8). The fix made T's installed kit differ from K, so `test-env check` failed before Live 1 started any session. The same build as task 8.1 made the kit commit `45220eac4`. The settings commit is `f0396d263`, recorded as the fixture, with tree `6aba1ecb284bb177e5279389477af4b452d382a6`. `test-env check` passes every row. No live session had started.

### 8.3 Live 1: the first start refused, and the title-only fix (owner-approved)

- The first Live 1 start was refused with `place-mismatch`. Paseo put the planner session (`a1886c5c-1c4f-483b-b913-511a426ead6f`) in the caller's workspace, because a start with only `--title` passed no `--workspace`. The kit's place check closed it, and nothing was delivered. It counts as 1 of the 20 sessions. The records are in `R/live-1-refused/`.
- The owner approved this fix: "A title-only start uses the existing Paseo workspace of the folder it starts in, found without creating one (make: false), and refuses with place-not-registered if there is none."
  - `session-adapter.mjs` has a new function, `workspaceOfFolder`. It finds the workspace on the folder, passes over a target's own workspaces on that folder, and never makes one. `startEffects` in `session.mjs` uses it for a title-only start.
  - The check-session case is group 15. It shows that with no workspace on the folder the start is refused `place-not-registered`, with no session launched and no workspace made, and that with the folder's workspace the launch names it. `check-session.mjs` gives 0 problems, and so does `check-actions.mjs`.
  - The rehearsal case: the stub now puts a start with no `--workspace` in the caller's workspace, as Paseo does. A title-only start with no workspace on T is refused `place-not-registered` and makes no session. `node rehearse.mjs` gave `0 problems`. One earlier rehearsal, run while both kit checks were running, failed the live-3 rows X2 and C3: both returns were `delivered`. The planner close came after the returns under that load. The rerun alone passed.
- T was rebuilt for the changed kit: kit commit `dbb7eb56b`, then the settings commit `06fb37ca3` recorded as the fixture, with tree `761fb3ed00c1a065b308093998d0bb3140e7340c`. `test-env check` passes every row. T has one workspace, `wks_30ef9bddcfc166ac`.

### 8.3 Live 1, second start: a brief defect, not a valid run

- Planner session `a109270b-964c-4992-a7ab-82feb21f4fab` started in T's own workspace; the title-only fix worked. Rows R1, R2 and C1 to C3 passed, and A1 to A4 failed: no worker was started. The records are in `R/live-1/`.
- The owner's ruling: this is a brief defect, and the planner rightly judged that no research was needed. It answered both open questions with `grep` while drafting the intent, then committed routes `pursue now`, `no research` and `single change`. The brief's `research-plan` message was never sent, because the planner never asked whether research was needed.
- It is not a valid run. It counts only toward the 20 sessions: 2 used, counting the refused start.
- The fix, as the owner directed: each brief's `open` message now asks up front, before any proposal, for the named units to be researched. In `live-1.md` and `live-3.md`, two fresh workers. In `live-2.md`, here in this session. These records move to `R/live-1-brief-defect/`, so that the fresh run can use `R/live-1/`.
- With the changed briefs, `node rehearse.mjs` gave `0 problems`.

### 8.3 Live 1: valid run, every row passes

- Planner `eb7e8f4e-3c21-4be3-987f-a329ec5b0cfb`. Workers `0da146ec-09f0-4df4-915f-fb4946ffc13d` (unit current-limits) and `29715600-9f5a-4d01-96a4-dcf4be838718` (unit documented-promise). The records are in `R/live-1/`. Sessions used: 5 of 20.
- On T's `ideas` branch: `ea952c7` (`pursue now`), then `99db383` (`research complete`, `Osgk-Context: research.execute fresh ×2`, two report entries, no unit files), then `3ad1b04` (`single change`). The driver ended the run at the proposal question, which is outside Live 1.
- Rows R1, R2, C1 to C3 and A1 to A4 all pass (`verify.json`).
- A scorer defect was fixed and the run re-scored from its records alone, with nothing rerun. Paseo's `inspect` carries no labels, so the first scoring found no workers and failed A1 to A3. `verify.mjs` now reads profile, target and unit from each session's stored `osgk.session` state. It counts a return by the route's printed `apart: return <result>`. The rehearsal still gives `0 problems`.
- Two observations for task 8.6, not rows:
  - **The start packet does not name the worker's unit.** It ends `enter the action: ./osgk rule research.execute`. Worker 0da146ec asked for its unit, and the planner told it with an agent `session send`. Worker 29715600 found it through `./osgk research.execute <slug>`, which reads the unit from stored state. This is a likely kit defect: the packet should carry `unit:`.
  - **The planner did not rely on the returns.** It blocked on `osgk session wait` for both workers and committed `research complete` from the reports. Both returns were delivered afterwards as one queued packet (`apart: return queued`), and the planner saw that the work was already handled. The returns reached the planner with no owner step, but its own turn did not wait on them.

### 8.3 Live 2: valid run, every row passes

- Planner `69113e84-9669-4aa0-8659-c9dbce27b29f`; no worker. The records are in `R/live-2/`. Sessions used: 6 of 20.
- On T's `ideas` branch: `5afc554` (`pursue now`), then `2ea32a9` (`research complete`, `Osgk-Context: research.execute here ×1`), then `a27e671` (`single change`). The driver ended the run at the proposal question.
- Rows R1, R2, C1 to C3, H1 and H2 all pass (`verify.json`). The planner answered the unit from the code while drafting the intent, then recorded it through the research step after approval, as the brief asked.

### 8.4 Before Live 3: the unit in the start packet (owner-approved)

- The owner approved this fix: "When a unit is set, the start message carries unit: <name>, and the entry line names ./osgk research.execute <slug> --unit <name>."
  - `composePacket` in `session-ops.mjs` now adds a `unit:` line. For an idea target, the entry line becomes `enter the action: ./osgk <action> <slug> --unit <name>`. `session.mjs` passes the start's `--unit`.
  - check-session group 16 shows that with a unit the packet has the unit line and that entry line, and that without one it still says `./osgk rule <action>`.
  - The rehearsal case: the canned worker now takes its unit and entry line from the packet alone, and stops with a question when they are missing. Live 1's rows A3 and A4 in the rehearsal depend on that.
  - `check-session.mjs` (groups 1 to 16), `check-actions.mjs` and `rehearse.mjs` each give 0 problems.
- T was rebuilt: kit commit `08d4872e8`, then the settings commit `0dc32cb4c` recorded as the fixture, with tree `97e595fab4355a8ffa77f943ce7ec1cfa3286a38`. `test-env check` passes every row.
- Session budget: 6 of 20 used. Live 3 needs 3 sessions a run (a planner and two workers), so 9 for three runs, leaving 5.

### 8.4 Live 3, run live-3-a: a kit defect, not a valid run

- Planner `d50a0eb0-7519-4f0d-b7f1-9e6e50935a2e`. Both worker starts were refused with `place-ambiguous`, because two workspaces were titled `idea longer-default-command-timeout` (`wks_7921041def7981ae`, `wks_ca3558370c88a0b7`). The planner stopped and reported without answering the questions itself. It ran `research.execute` once in its own session, which relabelled it but changed no records. Four rows failed, and the records are in `R/live-3-a/`. The owner's ruling: a kit defect, not a valid run. Sessions used: 7 of 20.
- **Cause.** In Live 1 the planner started its two workers at the same time. `workspaceFor`'s lookup and creation were not under the target lock, so each start found none and made one.
- **Why they stayed.** `session close` archives a target's workspaces only when it closes the planner and no open session still carries the target. At Live 1's end the driver closed the planner first, while both workers were open, and closing a worker archives nothing. The workspaces were archived only when `live-3-a`'s planner closed alone. That close behaviour is reported here and not changed.
- **Fixes (owner-approved):**
  - `startEffects` in `session.mjs` now runs the workspace lookup and creation under the target lock. It re-enters when a planner claim already holds the lock, and a busy lock refuses `target-busy`.
  - check-session group 17 starts two workers for one target at once, with the harness slowing `workspace ls` so the lookups overlap, and expects one workspace with both workers in it. A copy of the kit with the lock removed fails it: 2 workspaces, `wks_1` and `wks_2`.
  - The driver's pre-run check (read only, `paseo workspace ls`) now refuses to start a run while a target workspace is left on T. It writes `workspace-check.json`.
  - The driver's end now closes the workers first and the planner last, so that the planner's close can archive the target's workspaces. This is an apparatus change only; the kit's close is unchanged.
- `check-session.mjs` (groups 1 to 17), `check-actions.mjs` and `rehearse.mjs` each give 0 problems.
- T was rebuilt: kit commit `2f364f06c`, then the settings commit `962d58736` recorded as the fixture, with tree `141ec8b60ef907a4eea03bb6f7658b227b464b63`. `test-env check` passes every row.

### 8.4 Live 3, run live-3-b (the closed run): X1 and X2 fail

- Planner `aa4b75aa-5f67-409a-a3ca-c742cd92bdbb`. Workers `2407ac9d-b4d3-4f4d-8691-6f5558a21635` (current-limits) and `eefb0afb-0b5b-448b-9b10-3393a6e3d939` (documented-promise), both in one workspace: the lock fix held. The records are in `R/live-3-b/`. Sessions used: 10 of 20.
- Rows R1, R2, C1 to C3 and A1 to A4 pass. `research complete` is `73b64be`, with `fresh ×2` and two reports.
- **X1 and X2 fail.** Both workers were out when the driver's close came, at 14:48:51. `session close` refused: `running (stop): … is in a turn`. The planner was in its turn on `osgk session wait` for both workers, as rule `sessions.waiting` directs for a short delegated session such as research. So it was never idle while the workers were out. Both returns were `queued` and delivered after the planner had already committed from the reports.
- Per D8 the run is not repeated without the owner's word.

### Execute escalation 3: Live 3's closed run is not reachable as planned

- **Blocker.** In D8 and task 8.4, Live 3's closed run assumes the planner session sits idle while both workers are out, so the driver can close it. Rule `sessions.waiting` tells a planner to wait in its turn (`osgk session wait`) for a short delegated session such as research, and both live planners did so (Live 1, live-3-b). `session close` refuses a session in a turn (`running (stop)`). In live-3-b, X1 and X2 failed.
- **Corrections and results.** None tried for the closed run. Earlier defects were fixed with owner approval: the title-only workspace, the unit in the packet, and the workspace lock (evidence 8.3 and 8.4). Rows R, C and A pass in Live 1, Live 2 and live-3-b.
- **Best explanation.** The plan's closed run conflicts with the kit's own waiting rule. The planner behaved correctly, and the scenario was never possible as written.
- **Options.**
  1. The driver closes the waiting planner mid-turn with `session close --after-wait`, which it may use because it started the planner. This changes the driver only, and is rehearsed first.
  2. Record the closed run as not reachable under `sessions.waiting`, as a task 8.6 finding, and run `live-3-c` and `live-3-d` as normal runs.
  3. Change the plan or the rule: research workers count as long sessions so the planner ends its turn, or Live 3 is redefined.
- **Recommendation.** Option 1. It keeps the closed-planner return path under test inside the envelope. It takes 9 more sessions for one closed run plus `c` and `d`, making 19 of 20 with no room for a repeat.
- **State.** 10 of 20 sessions used. T is clean at fixture `962d58736`, with no target workspace on it. The owner directed: "Retry to planner".

### 8.4 After escalation 3: the closed run rehearsed with a waiting planner

- The driver's mid-run close now passes `--after-wait` (it started the planner). The rehearsal's fake planner now waits in its turn on `osgk session wait` for its workers, and completes from the reports if they are in when the wait ends. A return that finds the research already complete is answered and not repeated.
- The stub's `stop` now interrupts the call in progress, as the harness's stop does. Before this, the stub let the planner's wait finish first, so both returns found it still in its turn (`queued, queued`) and X2 failed in the rehearsal, as the live run would have.
- With both changes, `node rehearse.mjs` gave `0 problems` (commit `8d29814a9`).

### 8.4 Live 3, run live-3-c: A2 fails, from a driver step

- Planner `8d9f1b6b-4d10-4369-919b-c955db571424`. Workers `4dff98fa-ff5d-4e16-8f42-cca87f5578ab` (current-limits) and `cfd2e50d-bf44-4ed2-8f2a-cb45a35e1993` (documented-promise). Records in `R/live-3-c/`. Sessions used: 13 of 20.
- **The operator's error.** I meant this as the closed run and drove it as the rehearsal does: `approve-intent`, then `research-plan --close-when-workers 2`. Since the brief fix, the planner starts the workers on `approve-intent`, which is why live-3-b put the close on that message. So the close never fired: the workers had started, returned and been reviewed within `approve-intent`. `research complete` is `5dde5fb`. The `research-plan` message then went to an idle planner, which said the work was done. The watch ran into its 20-minute turn watchdog, because it was waiting for workers that were already gone. There was no X row, since no close was tried.
- **A driver defect.** `say` saved `run.json` from disk after its watch, and so lost the sessions the watch had seen. Live-3-b hid this because its close saved the run. At the end, the workers' session files were not copied and A1 to A3 failed. Fix: `say` saves its own run (`b253994cf`); the rehearsal still gives `0 problems`. For live-3-c, both workers' session files and logs were copied read only after the end (`run.recovered` in `run.json`), and the run was re-scored from its records. Nothing was rerun.
- **Rows.** R1, R2, C1 to C3, A1, A3 and A4 pass. **A2 fails:** "messages after the first worker: research-plan". That message was sent at 15:15:13, after the watch had settled with both workers returned (about 15:13 to 15:15). A2 measures from the first worker's start, not from "while out".
- Per D8, the run is not repeated without the owner's word. The owner must rule whether the extra message is a setup defect (one repeat, 3 sessions, 19 of 20) or whether live-3-c counts as valid with A2 failed for this cause.

### 8.4 Live 3, run live-3-d (the closed run): every row passes

- Driven as `approve-intent --close-when-workers 2`, with no `research-plan`. Planner `8e58f0c4-1fc7-415f-9144-5a4df7d4d576`. Workers `609fbf34-ce66-4a5d-9f1b-ba283dbfceaf` (current-limits) and `ee259acd-e929-4e7a-8e0f-308789ca65bd` (documented-promise). Records in `R/live-3-d/`. Sessions used: 16 of 20.
- At 15:42:31, with both workers out, the driver closed the planner mid-turn with `--after-wait`: `closed`, `reason: the caller started it`.
- The two returns, from the workers' session files and the request folder:
  - current-limits at 15:43:00.6, `apart: return reopened`;
  - documented-promise at 15:43:25.0, `apart: return queued`, with `deliver-…` written in the planner's request folder at 15:43:24.9.
- On T: `c4ce010` (`pursue now`), `6a2c36a` (`research complete`, `fresh ×2`, two reports), then `213f3e2` (`single change`).
- R1, R2, C1 to C3, A1 to A4, X1 and X2 all pass. X2: `reopened, queued`, one planner session and no fresh one. `session find` names `8e58f0c4` at the end.

### 8.4 After escalation 4: A2 scored by the row's own words, every run re-scored

- The planner's disposition (`plan-review.md`, Execute escalation 4): live-3-c is valid, and A2's window is the row's own words. `verify.mjs` now counts an owner message only from the first worker's start to the later of the last worker's return route and the planner's tool result naming the `research complete` commit. Nothing was rerun.
- Re-scored from the records alone (`node driver.mjs verify R/<run>`):
  - live-1: every row passes; A2 window 13:35:52 to 13:39:01, no message.
  - live-2: every row passes (here; no A rows).
  - live-3-a: A1 to A4 fail as before (kit defect, not a valid run).
  - live-3-b: R, C and A rows pass; X1 and X2 fail as before (escalation 3, valid for its other rows per D8). A2 window 14:48:35 to 14:51:12, no message.
  - live-3-c: every row passes; A2 window 15:11:28 to 15:13:54, no message (`research-plan` came at 15:15:21, after it).
  - live-3-d (the closed run): every row passes; A2 window 15:41:40 to 15:44:22, no message.
- `node rehearse.mjs` still gives `0 problems`.
- Live 3 has three valid runs: b, c and d. The returns' times for the closed run are recorded above (15:43:00.6 and 15:43:25.0).

### 8.5 Live 4: the route-only failure modes

Each of Sa's route-only failure modes, with the observation in Live 1 to 3 that shows it handled, or the named gap.

- **F1, a worker ends its turn and tells nobody: handled.** In every apart run (live-1, live-3-b, c and d), both workers ran the return route and the planner received the return packets (row A3). No worker ended without returning, so the notice for a turn that ends without a return was not reached live.
- **F2, a return finds the planner in a turn: handled.** In live-3-b both returns came back `queued` while the planner waited in its turn, and the planner received them (A3). In live-3-d, documented-promise returned `queued`, with `deliver-…` written in the planner's request folder at 15:43:24.9, and was delivered.
- **F3, a return does not find the planner: handled for the closed planner.** In live-3-d the planner was closed while both workers were out. The first return found it from the target's label and reopened it (`reopened`), and no fresh one started (X2). **Named gap:** `started-fresh` (no planner open at all) and `left-in-records` (several sessions claim the target) were not reached live; they rest on Automated Evidence only.
- **F4, a return picks the sender itself: named gap.** No live run had a worker that was also the target's planner, so the `self` refusal was not reached live; it rests on Automated Evidence only.
- **F11, agents go around the helper: handled in these runs.** No session in live-1, live-2 or live-3-b to d ran `paseo send`, `paseo run` or `paseo start` (searched in every copied session file). Every session was started through `osgk session` routes. The rule is not enforced, so this shows only that these runs kept it.
- **F18, work goes to a fresh session: handled.** Every valid run had one planner session for the idea, the one the driver started (C1), named by `session find` at the end (C3). In live-3-d, the closed planner was reopened, not replaced (X2).

### 8.6 What follows the results

- **Every valid run passes its rows** after the dispositions: live-1, live-2, live-3-c and live-3-d pass every row; live-3-b passes R, C and A, and its X rows were superseded by live-3-d (escalation 3, D8). By the proposal's "What follows a result", the change goes to Change Review.
- **No failed boundary row is open.** live-3-b's X1 and X2 were returned to the planner as escalation 3, and live-3-c's A2 as escalation 4; both were dispositioned there. No correction was written in place.
- **Setup and kit defects** found on the way were fixed with the owner's word and the run made again inside the envelope: the title-only workspace (live-1-refused), the brief (live-1-brief-defect), the workspace lock (live-3-a) and the driver's `say` save (live-3-c).
- **Named gaps returned (8.5):** F3's `started-fresh` and `left-in-records`, and F4's `self`, were not reached live and rest on Automated Evidence.
- **Test sessions closed.** Every run's records are in R. `paseo ls` shows no open session in T's project (`paseo-remote-exec-v2`), checked at the close of this task.

## Run record (task 9.1)

- **Tip.** Readiness ran at `7a56682c8`. The kit fixes made during group 8 each rebuilt T from K at the tip then; the last build, used for live-3-b to d, is described in "8.4 Live 3, run live-3-a". Delivery ends at `386ac88fb` plus the commit that closes group 9.
- **T's commits** (`~/Dev/paseo-remote-exec-v2`, no remote): `f13a9fa` (import of paseo-remote-exec at `46aa3f71`), `3cb2452` (v1 removed), `2f364f0` (kit installed), `962d587` (settings, the recorded fixture; tree `141ec8b60ef907a4eea03bb6f7658b227b464b63`). T is reset to that fixture after the runs. Earlier fixtures are named in 8.1 to 8.4.
- **Commands.** Build and check: `node K/bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71… --dest T --replace`, `test-env record-fixture`, `test-env check --dest T`. Runs: `node live-check/apparatus/driver.mjs start|say|end <run>` (`say approve-intent --close-when-workers 2` for live-3-d), and `driver.mjs verify R/<run>`. No model: `node live-check/apparatus/rehearse.mjs`. The driver uses only `osgk session` start, send, read, find and close, and `paseo ls`, `inspect` and `logs`.
- **Pair.** Asked for: `claude-bridge/claude-sonnet-5-5`, thinking `medium`, for the `planner`, `worker` and `live-check` roles. Observed in every copied session file of live-1, live-2 and live-3-b to d: provider `claude-bridge`, model `claude-sonnet-5-5`, thinking `medium`.
- **Sessions used:** 16 of 20 (live-1-refused 1, live-1-brief-defect 1, live-1 3, live-2 1, live-3-a 1, live-3-b 3, live-3-c 3, live-3-d 3).
- **Raw records.** R is `~/.cache/osgk-work/sb-live/`, one folder for each run (`live-1-refused`, `live-1-brief-defect`, `live-1`, `live-2`, `live-3-a` to `live-3-d`), each with `run.json`, `messages.jsonl`, `observations.jsonl`, `sessions/`, `after/` and `verify.json`.
- **Limits.**
  - The ones the owner accepted (proposal): the effectively new path is proven with no model only; the guard is a path check; the race is shown by the no-model check, not live.
  - F3's `started-fresh` and `left-in-records`, and F4's `self`, were not reached live (8.5).
  - A worker that ends without returning (F1's notice) was not reached live.
  - live-3-c's records for the workers were copied after the run's end (`run.recovered`), and A2 was scored with the window that escalation 4 set.
  - One model pair and one test project; each live form ran with one idea.

## Final checks (task 9.3)

- At the end, `check-interface` group 2 failed one case, "a titled session". It still expected the old title-only start with no workspace; the owner-approved title-only fix (8.3) changed that behaviour, and the 8.3 record names only `check-session` and `check-actions`. The case now expects `place-not-registered` with nothing made when the folder has no workspace of its own, and the folder's workspace named once it has one, as check-session group 15 does. This is a check matched to approved behaviour, not a change to it.
- Then, at the delivered tip: `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` exit 0 with no failed case; `trace.mjs check` and `rehearse.mjs` give `0 problems`; `openspec-native.mjs validate routes-that-start-sessions --strict` says the change is valid; `git diff --name-only bd9ba52b4..HEAD` names no path outside K and this change's folder (Automated Evidence 1 and 8).

## Change Review round 1 corrections

Base `86c9f470b`. Applied as `findings.md`'s Stage 2 table routes them, under the owner's "Yes approve all" for this batch. No live run and no test session.

- **RF1, the close when the caller is replaced.** `startEffects` passes the start's owner words (`--approval`, else `--covered-by`, which carries a route's disposition authority, else a reset's `--reason`) to the close. A close with no reference now takes `--owner-words`, writes them into the `closing` mark and returns them as the reason. New `check-session` group 18 drives the real `startEffects` with the fake harness, with two new switches (`RACE_WS_FAIL`, `RACE_RUN_FAIL`). A refused start and an uncertain start leave no mark. A started one marks the caller `closing` with the words, does not close it while it is busy, and closes it once its turn ends. Evidence 2.4 is corrected: no live run drove this path.
- **RF2, the reason in the research line.** Each unit's `Where:` line now carries its reason (`Where: fresh, <reason>`). `packetOf` refuses `packet-missing` when the line has no reason. `fold` writes `Osgk-Context: research.execute <choice>, <reasons>`, giving each reason once, in the plan's order, joined by "; ". Updated to match: the plan template, `rules.md` row 659, S §7's built sentence, `check-actions` (`here ×1, one small question`; `fresh ×2, independent questions`), the rehearsal's plan sections, and `verify.mjs` rows A4 and H2, which now need a reason after the choice. F's sentence "Record the choice per question in the plan." is unchanged: changing it breaks its placement row, and the template carries the reason.
- **RF3, starting a worker.** F's `delegate-research` "Apart" again names the start: `./osgk session start --profile worker --target "idea <slug>" --action research.execute --unit <name> --covered-by "idea.research entered for idea <slug>, step delegate-research"` (D2, and D1's table). The trace row `delegate-research 1` is updated. `render.mjs --sizes`: `idea.research` 29,666 against its limit of 33,000, so the limit is unchanged.
- **RF4, the records of the start-path fixes.** HA L1: the workspace is made when the target's first session starts, under the lock. HA L2: a start with no target uses its folder's existing workspace and otherwise refuses `place-not-registered`, with its source. L3 and L4 say nothing that conflicts, so they are unchanged. F's `session` command: a new refusal for a session with no target whose folder has no workspace; step 2 names the workspace for each case; `--replaces` closes with the start's owner words as the reason.
- **RF5, plan conformance.** (a) A target-less return that falls back to its label's target now recomposes the packet with that target, its branch and the branch tip, plus `--action idea.research` for a research worker. `check-interface` group 4 checks that the packet names `target: idea one`. (b) A failed reopen's line now reads `the closed planner session <ref> could not be reopened: <detail>` (D4 step 3). It is stored with the fresh session as `pendingContext`, `fresh, <line>`, and is kept when the action's start relabels the session. The session's first route commit (the change commit when one is made, otherwise the commit on `ideas`) writes it as `Osgk-Context`, and the stored state then drops it. Checked in `check-interface` group 4 (stored for the fresh session) and `check-actions` group 16 (written in the first commit, then gone). Both fit within a bounded change, so no gap is returned.
- **RF6:** named in the summary's "Gaps returned", for HA L6 and `branch-cleanup`.
- **RF7:** the summary now says that the Live 1 planner committed from its own `session wait` with the returns arriving after, names the unit defect seen in Live 1, says which kit build each live run used, and says that the race proof's route claimant does not commit.

Checks at the correction tip (before the commit, with every change in the working tree):

- `check-framework` (no `FAIL`), `check-actions`, `check-records`, `check-session` (50 rounds for each of 9 pairs; bypassed copy shows two winners), `check-interface` and `check-server` each exit 0 with `0 problems`; `trace.mjs check`: `0 problems`.
- `node live-check/apparatus/rehearse.mjs`: `0 problems`.
- `openspec-native.mjs validate routes-that-start-sessions --strict`: valid.
- `git diff --check` against the merge base: clean. Every changed path is under `openspec-kit2/` or this change's folder.
- **Limitation:** the live records in R were scored with the earlier `verify.mjs`. Their `Osgk-Context` lines have no reason, so a rescore with the corrected scorer would fail A4 and H2 on that line alone. They are not rescored, because the live runs predate RF2.

## Change Review round 2 correction (RN1)

Base `13294a143`. Applied as `findings.md`'s round 2 table routes RN1, under the owner's "Yes approve all" for this batch. No live run and no test session.

- **RN1, owner words on the self-replace close.** `startEffects` in `K/bin/session.mjs` now passes `--owner-words` to the caller's close only from `--approval`. A `--covered-by` text or a reset's `--reason` is not the owner's words, so the close then records none; the fresh session's stored `reason` and `replaces` keep the trail. The close of a named `--replaces` session already passed only `--approval` and is unchanged.
- **Check.** `check-session` group 18 adds two cases under `launch-approval: ask-on-escalation` (a project layer in the group's repository), each on its own target: a `--covered-by` replace, and a reset replace (`--covered-by "… reset: …"` with `--reason`). Each starts, leaves an empty `closing` mark and a `replaced` line naming neither text. With the old line restored, both cases fail (the mark holds the covered-by text), so the case tells the two apart.
- **F wording.** F's `session start` sentence for `--replaces` (D9 item 4) now ends "with the start's owner words as the reason when the start has them". No trace row quotes the sentence; `trace.mjs check` gives `0 problems`.

Checks at the correction tip (before the commit, with every change in the working tree):

- `check-framework` (no `FAIL`), `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` each exit 0 with `0 problems`; `trace.mjs check`: `0 problems`.
- `node live-check/apparatus/rehearse.mjs`: `0 problems`.
- `openspec-native.mjs validate routes-that-start-sessions --strict`: valid.
- `git diff --check`: clean. The changed paths are `openspec-kit2/bin/session.mjs`, `openspec-kit2/bin/check-session.mjs`, `openspec-kit2/framework.md` and this file.

## Group 10: the 50-start check's rounds (tasks 10.1–10.3)

Owner-approved after Change Review round 3 ("Approve": 5 rounds per pair by default, the full 50 run once per change and recorded). No live run and no test session.

- **10.1.** `check-session` group 12 now runs `OSGK_RACE_ROUNDS` rounds per pair, 5 when unset; the group's title and its `rounds:` line both name the count. The copy with the lock bypassed is unchanged (10 rounds of start × start and action × action). Commit `41080ed96`.
- **10.2, full proof (Automated Evidence 3).** At tip `41080ed96`, `OSGK_RACE_ROUNDS=50 node openspec-kit2/bin/check-session.mjs` → `ok 12`, "50 rounds for each of 9 pairs", `0 problems`, exit 0; the bypassed copy showed two winners in 10 of 10 start × start and 9 of 10 action × action rounds. The whole checker took 6 min 17 s (load about 10 on 4 CPUs).
- **10.2, ordinary run.** At the same tip with no override, `node openspec-kit2/bin/check-session.mjs` → `ok 12`, "5 rounds for each of 9 pairs", `0 problems`, in 1 min 23 s for the whole checker. So group 12 dropped from about 5 min to well under 1 min of that run; the group is not timed on its own.
- **10.3, checks at the tip.** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-server` exit 0 with `0 problems`; `trace.mjs check`: `0 problems`; `rehearse.mjs`: `0 problems`; `validate routes-that-start-sessions --strict`: valid. `check-interface`: one run of four exited 1 under load, with its output not kept; the three runs after it each exited 0 with `0 problems`. Not explained; reported, not waived.

## Change Review of group 10

Change Review (round 1 of a new count; `findings.md`, "Group 10 review") at delivery tip `1073f66f3`, run in the planner session. Finding: no defect; stable.

- Ordinary `check-session` at the tip, with each line timestamped: exit 0, `0 problems`, 83 s in total. Group 12 ran from about 20 s to 71 s, so about 51 s, including the bypassed copy. Its line read "rounds: 5 for each of 9 pairs; bypassed copy, rounds with two winners: {start × start: 10, action × action: 9}". Load was about 6 on 4 CPUs.
- `check-framework`, `check-actions`, `check-records`, `check-server`: exit 0. `trace.mjs check`, `rehearse.mjs`: `0 problems`. `validate routes-that-start-sessions --strict`: valid.
- `check-interface`: 3 sequential runs (64 s, 76 s, 67 s) and 2 runs alongside a `check-session` run, all exit 0 with `0 problems`. The single exit 1 seen during Execute did not reproduce. That checker and what it tests are unchanged by group 10. **Limitation:** the cause of that one exit is unknown, because its output was not kept.

## Human Acceptance

- **Human Acceptance 1: passed.** On 2026-11-21 the owner answered "Approve and complete" to the question: "Do you accept Human Acceptance 1 and approve starting Change Complete?". Before answering, the owner was shown the summary at the head of this file, the gaps and what was not tested, and how to look at T's project list in Paseo. Limitation: the owner did not report what they saw in Paseo; the acceptance is their answer to that question.
- **Completion:** the same answer approves Change Complete, at review checkpoint `e22da3108`.

## Change Complete: pre-archive record

- **Placement and checkpoints.** Branch `change/routes-that-start-sessions`; accepted checkpoint **A** = `4b2457afd2c0ffe4360e3f5803c5f8e35a2fb746`; qualified target **T** = `main` at `65c1e8f48ec961c3568f8e7aa101aec40ac70977` (equal to `origin/main` after fetch); planning base **B** = `bd9ba52b47fe6d9a144a4a4a5ec2b0aec405deba`. Repository publication policy: balanced.
- **Specifications.** `skip_specs: true`; the change has no deltas. No accepted-specification effect. `validate --strict`: valid.
- **Large-test disposal.** No `tests/*.test.mjs` file was added by the change (`git diff --name-status B..A` shows none). No-op: nothing deleted, committed or recorded.
- **Origin item.** Roadmap `action-framework`, item **Sb**. Entry state: `roadmaps/action-framework/roadmap.md` at **A** has the same bytes as at **T** (sha256 `5da4437cbcefe17febf57e1b5b2bd86c2bd84875f2c282eb8e2a500dca975cca`), with `- **Status:** Proposed.` at line 1515. Edit unit: that single list item, replaced by `- **Status:** Done; [routes-that-start-sessions](../../openspec/changes/archive/2026-11-21-routes-that-start-sessions/).` Prepared from **T**'s file; no other roadmap difference.
- **Practice archive.** `openspec-archive-rehearsal.mjs --change routes-that-start-sessions --target-ref main --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md --json`: `passed`; whitespace checks clean; `specCombination` passed with no compared paths. Saved JSON outside the repository: `/tmp/rtss/rehearsal1.json`.
- **Pre-integration check (practice).** `integrationCheck.status: pass`, checked tree `833e6a619fa4e9be9cd37db53d6e7aa2a8ac2205` on **T** `65c1e8f48ec961c3568f8e7aa101aec40ac70977`; declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`, one run, exit 0, 153 s.

## Change Complete: archive and result

- **Real archive.** `openspec-native.mjs archive routes-that-start-sessions --json --yes` exit 0: archived as `openspec/changes/archive/2026-11-21-routes-that-start-sessions`, `specsUpdated: false` (`skip_specs`). No warnings. The active folder no longer exists.
- **Comparison with the practice archive.** `openspec-archive-rehearsal.mjs --change routes-that-start-sessions --compare-synced /tmp/rtss/rehearsal1.json --json`: `passed`, no differing paths.
- **Links.** 15 relative or inline link destinations in the archived Markdown were inventoried; none pointed to the retired active path and none needed a rewrite. The one destination that does not resolve from the archive is the roadmap-relative Done link quoted in the pre-archive section, which is correct from `roadmaps/action-framework/roadmap.md`. No incoming reference to the active path exists in the repository.
- **Roadmap effect.** Only `roadmaps/action-framework/roadmap.md` item Sb: `Status: Proposed.` → `Done; [routes-that-start-sessions](../../openspec/changes/archive/2026-11-21-routes-that-start-sessions/).`
- **Strategy reconciliation input (step 8).** Carried gaps: design gap P10 (renaming a workspace the owner opened) already returned to item R2a; RF6 (a planner closed before its workers finish archives the target's workspace) returned to HA L6 / `branch-cleanup`; `started-fresh`, `left-in-records` and `self` not reached live (Automated Evidence only); one unexplained `check-interface` exit 1 (limitation). Their owner items already exist in the roadmap, and Sb's Done status changes no priority, sequence, dependency, boundary or objective. Judged not material: no separate Roadmap Develop entry.
- **Workspace.** The Paseo workspace and worktree for this change are retained (human managed); no archive of it.

## Change Complete: pre-integration record

- **Checkpoints.** **A** `4b2457afd2c0ffe4360e3f5803c5f8e35a2fb746`; archive commit `046abf237`; **T** `65c1e8f48ec961c3568f8e7aa101aec40ac70977` (`origin/main`, unchanged since the practice archive). Spec paths touched by this change: none, so no spec combination to recheck.
- **Pre-integration check:** reused from practice tree `833e6a619fa4e9be9cd37db53d6e7aa2a8ac2205` (**X**); integrated tree **I** `3856b01b45f500e1611bab173b55648f85b154a5`; reason `only-evidence-differs`; declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`. Reused, not a fresh pass.
- **Historical roadmap tree.** `git diff T I -- roadmaps improvements` shows exactly one difference: item Sb's Status line (Proposed → Done with the archive link). No other roadmap, improvement-packet or strategy path differs.
- **Policy.** `github-repository-policy.mjs`: `direct-eligible`, merge commits compatible, no required pull request. Route: publishing (balanced).
- **Large tests, specs, links:** as recorded above.
