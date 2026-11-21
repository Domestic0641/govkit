# Tasks: routes that start sessions (item Sb)

Short names as in [`design.md`](design.md): **K**, **F**, **S**, **HA**, **the base** (`bd9ba52b4`), **Sa**, **M3**, **the marks**, **T**, **R** (`~/.cache/osgk-work/sb-live/`) and **the three claimants**. `<C>` is `openspec/changes/routes-that-start-sessions`. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- The design's decisions D1 to D9 are the specification. Anything they do not settle returns to the planner; it is not decided in place.
- "The checkers" means `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` (each `node K/bin/<name>.mjs`) and `node K/bin/trace.mjs check`. Each group ends with all of them reporting no failure, then one commit.
- Record each result in `<C>/evidence.md` under the number of its Automated Evidence or Live item ([`proposal.md`](proposal.md)).
- The effect envelope is [`design.md`](design.md), "Effect envelope". Write only under K and `<C>`. Commit no transcript, session file or raw run record; they stay in R.
- A changed sentence of F is traced in the same commit (D7). Behaviour the owner does not want is restored from the reference copies or the conversion ledgers, not rewritten.

## 1. The target lock holds one planner session per target

Design D3 is the specification.

- [x] 1.1 Write `K/bin/lib/target-lock.mjs`: `withTargetLock(repo, target, fn, {env})` with the directory, `owner.json` (with the token), the 100 ms poll, the 30-second wait ending in `target-busy` (retry-safe), the stale rule (owner process gone and older than 60 seconds; the removal printed), and re-entry: a caller whose `OSGK_TARGET_LOCK` holds the lock's token goes on without waiting or releasing, and the holder passes the token to the processes it starts. Check: unit cases in `check-session` for take, wait, timeout, stale removal and re-entry.
- [x] 1.2 Find, with a test, which of the label's pending request and its Paseo copy `findSessions` reads for a claim that has not reached the session's next event. Hold the lock in each claimant until that one is written. Record the finding.
- [x] 1.3 Add `claimPlanner(repo, target, fn)` to `K/bin/lib/session-ops.mjs`, the one place that takes the lock (D3). Call it from `start` in `K/bin/action.mjs` around the planner lookup and the label (planner actions only); from `startChecks`' overlap check through `startEffects`' stored state for `--profile planner`; and from `doReturn`'s lookup through its reopen or fresh start. A session marked `closing` counts as closed in `findSessions`' `planner` and in `plannerLookup`, and a session's lookup ignores the session its stored `replaces` names (D1, "Closing the older planner session").
- [x] 1.4 Add the 50-start group to `check-session`: a fake harness whose launch is slowed so that two claims overlap; 50 rounds for each of the six pairs of the three claimants, including each against itself (return × return). The route's paths are added in task 2.4. Expected: one winner each round; the loser refused with `planner-session-open` or `overlap`, or delivering to the winner; no lock left. A copy with the lock bypassed shows two winners in at least one round (Automated Evidence 3).
- [x] 1.5 Run the checkers. Commit this group.

## 2. The route command moves the work

Design D1 and D9 are the specification.

- [x] 2.1 Make `resolveContext` read the ledger the target's Context field names, from its place (`idea-ledger` in the idea's place; `change-ledger` at the tip of `change/<name>`), and the latest `review disposition` whose route addresses the target action. An effectively new entry reads `fresh` only while no planner session of the target records it as `freshFor` (add `--fresh-for` to `session start`, stored in its state and returned by `readSession`). `route()` and `admit` both call it with the same ledgers. Check: a disposition routed to another action reads `same`; one routed to the target reads `fresh`; the same entry reads `same` once a planner session records it; a `change.propose` target reads the change ledger.
- [x] 2.2 In `route()` (`K/bin/action.mjs`), take `claimPlanner` before the lookup and hold it through the commit and the call. Settle the route kind before the commit, in D1's order: `end`; not built; `same` with the planner here or none (continue here); another open or a closed planner session (commit, then `session return --target --action`, and print that the turn ends); `fresh` (owner words, the `Osgk-Context` line, `session start --replaces`). Add the route options `--approval "<owner's words>"` and `--reset fresh --reason "<text>"`, named in the usage text; `message()` in `K/bin/lib/route.mjs` writes the `Osgk-Context` line when one is settled. Each launch passes the owner act of D1's table; a launch refused after the commit is reported, and nothing else starts.
- [x] 2.3 Make `--replaces <the caller>` record `replaces` in the fresh session's stored state, mark the caller `closing` only after `startEffects` reports the fresh session started, and close it when its turn ends, by the detached close of `session close` with no reference. A refused or uncertain start sets no mark (D1).
- [x] 2.4 Add the no-model cases to `check-actions`: continue here; `not-built`; return to another open planner session; D9's cases for `idea.intent` and `change.propose` (fresh start admitted, no second reset, mark after start), without naming words (`owner-words-needed`, nothing committed) and with the fresh start refused (old session open and unmarked); a `--reset fresh` with its reason in the line (Automated Evidence 2). Add to the 50-start group the route against a start and the route against a return, and a nested call holding the token (Automated Evidence 3).
- [x] 2.5 Run the checkers. Commit this group.

## 3. A closed planner session is brought back

Design D4 is the specification.

- [x] 3.1 In `doReturn`, after the open lookup: the effectively new check; else the newest closed planner session in the same repository, sent with `deliver`, checked with `hostSession`, its `closing` mark removed, result `reopened`; a failure falls through with its line stored for the fresh session's first commit; else a fresh start in the named action, or `left-in-records` without one. Apply the same to a target-less return whose destination (`startedBy`) is closed or missing, when the caller's label names a target. `send` keeps refusing a closed session.
- [x] 3.2 Add the cases to `check-interface` (group IF-4) with the fake harness: reopened; reopen fails then fresh; no earlier session then fresh; effectively new then fresh with the old one left closed; no `--action` then `left-in-records` (Automated Evidence 4).
- [x] 3.3 Run the checkers. Commit this group.

## 4. Research is handed on, here or apart

Design D2 is the specification.

- [x] 4.1 Add `research.execute` to `ACTIONS`, with its report entries in the unit's own file (`ideas/<slug>/research/<unit>.md`; follow-ups through `osgk follow-up add`, as now) and a worker's owner question written as the outcome `owner question`, with `osgk research.execute <slug> --unit <name>`: admission, the label check (the same target, profile kept), no planner lookup for a non-planner action, the packet read from the drafted plan entry's unit and printed on the card, and the refusal `packet-missing`.
- [x] 4.2 Write `osgk research.execute --route return`: each question of the unit has a drafted report entry with its outcome; nothing is committed; here, the label's action goes back to `idea.research` and `idea.research`'s card is reissued at its current step; apart, `session return` to `startedBy` with the `--covered-by` of D1's table, falling back to `--target "idea <slug>" --action idea.research`. Worker starts in `delegate-research` pass the `--covered-by` of D1's table.
- [x] 4.3 Make `idea.research`'s route `research complete` fold the unit files into `research.md` in the order of the plan's units, remove the unit files, and commit the report entries of both forms, the workers' follow-ups (added unconfirmed) and the one `Osgk-Context` line naming the choice per unit. `prepare` accepts the unit files' and the workers' follow-up files' `research.execute` entries for the same idea; any other mismatch stays `entry-elsewhere` (D2).
- [x] 4.4 Edit F's `idea.research`: remove `conduct-here`; reword the Purpose, `plan-questions` ("Where each question is answered" is the hand-on choice; cites `work.handed-on`), `delegate-research` (both forms; names the command), `review-research`'s `Of`, the route `research complete`'s `writes`, and the Notes' "Session context". Edit `research.execute`'s Notes ("Session context"). Trace every sentence (D7).
- [x] 4.5 Add the no-model cases to `check-actions`: a start without a packet is refused; the card prints the packet; the return route commits nothing; `research complete` commits the reports, follow-ups and `Osgk-Context` line, once with a unit here and once with two units apart and a fake harness; after the same-session form, the `idea.research` route passes its card check; two units writing at the same time both reach the commit, each entry once (Automated Evidence 5).
- [x] 4.6 Run the checkers. Commit this group.

## 5. The smaller decisions and the launch table

Design D6 and the `sessions.launches` row of D7 are the specification.

- [x] 5.1 `deriveRepo`: the default branch as `qualifiedDefault` takes it; `default-branch-unknown` only for a detached primary HEAD.
- [x] 5.2 `showSession`: the contract text first, the fields last.
- [x] 5.3 `session start`: a refused uncovered launch (`launch-not-approved`) prints the table of owner acts from `sessions.launches`; the rule keeps one sentence that points to the command. The `--from-follow-up` refusal names R2a.
- [x] 5.4 `check-framework`: a fetched rule that a preamble topic names with its situation counts as cited. Check: `sessions.from-a-follow-up` and `sessions.another-repository` are no longer reported as cited by no action; a planted fetched rule named nowhere is still reported.
- [x] 5.5 Add the cases for 5.1 to 5.3 to `check-session`, and the launch cases: each route launch passes D1's owner act, starts under `ask-on-escalation` and stops with `launch-not-approved` under `always-ask` (Automated Evidence 7). Run the checkers. Commit this group.

## 6. The guard for test sessions

Design D5 is the specification.

- [x] 6.1 Write `K/pi/test-guard.js`: the `tool_call` handler that refuses the paths and tool names of D5 and lets every other call through.
- [x] 6.2 `K/bin/test-env.mjs`: `build` writes `.pi/extensions/osgk-test-guard.js`; `check` fails when it is missing or differs. `K/bin/install.mjs` does not write it.
- [x] 6.3 Add the guard's cases to `check-session`: planted calls for each pattern (as `~`, `$HOME` and the absolute path) refused; an ordinary call let through; `check` failing on a copy of T without the guard; `install` output without it (Automated Evidence 6).
- [x] 6.4 Run the checkers. Commit this group.

## 7. The text and the trace

Design D6 and D7 are the specification.

- [x] 7.1 F: `sessions.planner-session` "How a session becomes one" keeps the cases the owner decides and points to the route command for the others; the command entries `session` (`start`, `return`'s `reopened`, `read`'s order) and `session-launch`; and decision 4's sentence on `--from-follow-up`. Move rows 22, 92, 155 and 201 of `K/trace/table/actions.md` to `command` and restore `sessions.context` to those steps' Refs on all four cards, traced as `restored` (D7). Revise the limit of each card the restore takes over its limit in `K/docs/card-weight.md` by that document's method, with the reason recorded there (D7, "The card limits follow"). Trace every sentence.
- [x] 7.2 S: §6a "Built in two items" and the last paragraph of §7. HA: the Paseo table's `send` and `return`, the layout line of decision 3, L3's rename not built, and the guard's limit. `K/docs/test-environment.md`: the guard, and this change's Paseo approval in the list of per-change approvals (the effect envelope's commands, scope and budget). `K/README.md`: the file table.
- [x] 7.3 Close the marks in the tables. Check: `node K/bin/trace.mjs owner` lists nothing under Sb; `trace.mjs check` reports `0 problems`. Check that no built card cites a fact whose source is a session (`check-framework`'s fact list), and record the result; a fact found returns to the planner. Record P10 in `<C>/evidence.md` as returned to R2a, and any restore made, for Change Complete's roadmap reconciliation.
- [x] 7.4 Run the checkers. Run `git diff bd9ba52b4..HEAD --stat` and confirm it names only paths under K and `<C>` (Automated Evidence 8). Commit this group.

## 8. The live proof

Design D8 is the specification.

- [x] 8.1 Readiness. Rebuild T from K at the tip under test (`node K/bin/test-env.mjs build --replace`) with the change's `live-check` pair in T's settings layer, and run `check` (the guard included). T is `~/Dev/paseo-remote-exec-v2`. Confirm that `paseo` lists its project `paseo-remote-exec-v2` and workspace `wks_30ef9bddcfc166ac`, that T has no remote, that the pair resolves, and that `test-env check` reports `launch-approval: ask-on-escalation`. Record the tip, T's commits and tree id.
- [x] 8.2 The live ideas come from the briefs, not from a fixture. Write the driver and the briefs in `<C>/live-check/`. The driver runs only `osgk session` commands, and `paseo ls`, `inspect` and `logs` (the effect envelope). With no model: a rehearsal on a scratch copy with a fake harness passes every row, and a copy with one commit removed fails.
- [x] 8.3 Live 1, apart. Then Live 2, here. Reset T between runs. Record each row.
- [x] 8.4 Live 3, three valid runs (no setup defect). In one, the driver closes the planner session after both workers are out, so both return while it is closed: mid-turn, with `session close <ref> --after-wait`, as D8 says; rehearse it first with a fake planner that waits in its turn. live-3-b counts as a valid run for its other rows (D8). Record the times of the two returns from the request folders; they are not a validity condition.
- [x] 8.5 Live 4: for each of F1, F2, F3, F4, F11 and F18, the observation in Live 1 to 3 that shows it handled, or the named gap.
- [x] 8.6 Act on the results as the proposal's "What follows a result" says. A failed boundary row returns to the planner with the records; write no correction in place. Close every test session once its records are copied to R.

## 9. The record for review and acceptance

- [x] 9.1 Write the run record in `<C>/evidence.md`: the tip; T's commits; the commands; the pair asked for and observed; the sessions used out of 20; where the raw records are in R; and the limits.
- [x] 9.2 Write the summary for the owner at the head of `<C>/evidence.md`, in plain words: each Automated Evidence and Live result in one line, the gaps returned, what was not tested, and how to look at T's project list in Paseo (Human Acceptance 1).
- [x] 9.3 Run the checkers, `node .openspec-kit/bin/openspec-native.mjs validate routes-that-start-sessions --strict` and `git status` (expected clean after the commit). Commit, and hand the delivery to Change Review.

## 10. The 50-start check's rounds (owner, 2026-11-21, after Change Review round 3)

- [ ] 10.1 In `K/bin/check-session.mjs` group 12, make the default 5 rounds for each pair of `CLAIMANT_PAIRS`, with `OSGK_RACE_ROUNDS` still overriding it; keep the copy with the lock removed as it is. Say in the group's title and printed line how many rounds ran.
- [ ] 10.2 Run `OSGK_RACE_ROUNDS=50 node K/bin/check-session.mjs` once at the tip and record in `<C>/evidence.md` under Automated Evidence 3: the tip, the rounds, the result, and the time. Record the time of an ordinary run of group 12 too.
- [ ] 10.3 Run the checkers, `rehearse.mjs` and `validate --strict`; update the owner summary's Automated Evidence 3 line to say where the 50-round proof was run.
