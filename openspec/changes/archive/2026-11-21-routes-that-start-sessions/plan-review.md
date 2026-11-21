# Plan Review: routes-that-start-sessions

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session (Paseo agent `ea9f2ecb`), on 2026-11-21.
- **Placement:** branch `change/routes-that-start-sessions`, base `bd9ba52b4` (local `main`), tip `4baf833ec`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/routes-that-start-sessions`, clean.
- **Complete-plan readiness: ready.**
  - `openspec status`: proposal, design and tasks complete; specs skipped (`skip_specs: true`); `isPlanningComplete: true`. `validate --strict` passes.
  - One Evidence and Acceptance Plan, in the proposal: Automated Evidence 1 to 8, Live 1 to 4, Human Acceptance 1.
  - One Documentation Plan, in the design. No delta artifact; no accepted specification names K.
  - Task ledger: nine groups, each ending with the checkers and a commit.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change routes-that-start-sessions --target-ref main`: `passed`, no paths, no whitespace findings.
- **Coverage:** `new`. **Rigor:** Deep. Concurrency (the per-target lock), a safety guard for test sessions, and paid live sessions are part of the proof. K is not normative and is installed only in T, so a mistake is easy to reverse.
- **Stage 1:** isolated, through `session-handoff.mjs start --kind plan --coverage new --round 1`. Pair from the change's `plan-reviewer` role, which the owner approved: requested and observed `claude-bridge/claude-opus-5-5`, `high`; `paseo-session: contained (pi-reviewer)`, session `2fc38913`. Repository post-check `completed`; it cannot detect pushes or writes outside the worktree. Validation: markers and Limitations found, no problems.

### Stage 1 result

Twelve Review Findings (RF1 to RF12) and a Limitations section. The reviewer confirmed the quoted owner words against the source session, the fit with roadmap item Sb, the one-change shape and the plan's account of the base code. The reviewer had no shell and ran nothing.

### Stage 2 dispositions

Checks made in this session, not taken from the reviewer:

- RF1: `K/bin/lib/action-admission.mjs` line 100 refuses `needs-fresh-session` when the Context is not `same` and the session has worked the target.
- RF2: F line 549 reads `change.propose`'s Context from `change-ledger` only; `action.mjs` line 159 and `admit` (line 99) pass `resolveContext` only `idea-ledger`. The change ledger is `openspec/changes/<name>/ledger.md` (`records.mjs` line 20).
- RF3: `delivery.mjs` `writeCard` unlinks the older cards (line 27); the route's card check reads `newestCard` (line 88).
- RF4: `route.mjs` `prepare` refuses an added entry whose `action` differs from the label's (`entry-elsewhere`, lines 69 and 114).
- RF6: `session-ops.mjs` `launchDecision` starts under `ask-on-escalation` only with `--approval` or `--covered-by` (line 30). T's `.osgk/model-roles.yaml` sets `launch-approval: ask-on-escalation`.
- RF7: `K/docs/test-environment.md` lines 112 to 123 require each live change's own approval of the Paseo commands, scope and budget. The confirmed preview (proposal, "Confirmed meaning") names no commands. `design.md` was written after the owner's yes, so the proposal's "What 'Yes approve all' covered" overclaims.
- RF8: the proposal's Live 3 asks for 3 of 3 valid runs, *one* of which has two workers return together while the planner session is closed. The design's two-second overlap in every run is a planner addition, not the owner's meaning.

| Finding | Disposition | Class | Route |
|---|---|---|---|
| RF1. The fresh planner session is refused at its own start | **Accepted.** | Bounded; design D1, D9, admission | Change Update |
| RF2. D9's ledger cannot make `change.propose` read `fresh` | **Accepted.** Build the change-ledger read; the owner was told both actions | Bounded; D1, D9, task 2.1 | Change Update |
| RF3. The same-session form breaks `idea.research`'s card check | **Accepted.** | Bounded; D2, tasks 4.2, 4.5 | Change Update |
| RF4. Parallel workers write the same files; `prepare` refuses their entries | **Accepted.** | Bounded; D2, tasks 4.3, 4.5 | Change Update |
| RF5. The lock's layer and nesting are not settled | **Accepted.** | Bounded; D3, tasks 1.3, 1.4 | Change Update |
| RF6. The owner act each route launch passes is not named | **Accepted.** | Bounded; D1, D2, D4, D8 | Change Update |
| RF7. Direct Paseo control in T is not approved | **Accepted.** Owner decision needed: it adds to the effect envelope | Protected meaning (effect envelope) | Owner, then Change Update |
| RF8. Live 3's overlap rule is unlikely within 20 sessions | **Accepted,** with the reviewer's second remedy, which restores the owner's wording | Bounded; D8, task 8.4 | Change Update |
| RF9. Failure around the `closing` mark | **Accepted.** | Bounded; D1, task 2.3 | Change Update |
| RF10. Trace rows go stale; citation placement differs from the mark | **Accepted.** | Bounded; D7, task 4.4 | Change Update |
| RF11. Three roadmap lines are not dispositioned | **Accepted.** | Bounded; proposal trace, D7 | Change Update |
| RF12. D4 names the wrong session | **Accepted.** | Bounded; wording | Change Update |

**Minimum sufficiency.** No correction adds an outcome. RF7 adds no work; it records approval for effects the live proof already needs. RF8 removes work (the overlap rule). RF4 and RF5 keep one lock module and reuse it. Nothing is routed to a later item.

**The correction packet,** for Change Update in this session after the owner's answer on RF7. Expected coverage of the return: `bounded`.

1. **RF1.** D1 case 5: an effectively new disposition reads `fresh` only while no planner session for the target has *started* after the disposition entry was committed (the same test as D4 step 2). `admit` takes the reading from the same function, so the fresh session that the route started reads `same` and is admitted; a later route into the action reads `same`. D9 gains two cases: the fresh session's own start is admitted; a second route into `change.propose` is not reset again.
2. **RF2.** `resolveContext` reads the ledger named in the target action's Context field: `idea-ledger` from the idea's place, `change-ledger` from `openspec/changes/<name>/ledger.md` at the tip of `change/<name>` (the route's `--change`, or the label's change). A missing ledger reads `same`. D9 runs twice: `idea.intent` with an idea-ledger disposition, and `change.propose` with a change-ledger disposition. Automated Evidence 2 and task 2.1 say so.
3. **RF3.** `research.execute --route return` in the same session reissues `idea.research`'s card (the card `writeCard` would write for `idea.research` at its current step), so the newest card is `idea.research`'s again. Automated Evidence 5 gains a case: the same-session form, then `idea.research --route "research complete"`, passes the card check.
4. **RF4.** Each unit drafts into its own files: `ideas/<slug>/research/<unit>.md` for its report entries and `ideas/<slug>/follow-ups/<unit>.md` for its follow-ups, so no two sessions write one file. `prepare` accepts, for `idea.research`'s route `research complete`, added entries in those unit files whose `action` is `research.execute` and whose target is the same idea; any other mismatch is still `entry-elsewhere`. The route folds the unit files into `research.md` and the follow-ups file, numbering the entries in the order of the plan's units, removes the unit files, and commits the folded files; a unit file is never committed, so `check-records` sees only the existing record files. A shared file with a write lock was rejected: agents edit entry bodies in place after the append, which a lock on the append does not cover. Automated Evidence 5 gains a case with two units writing at the same time.
5. **RF5.** The lock is taken in one layer only: the claim functions (`claimPlanner` in a new place in `session-ops.mjs`, called by `start`, by `startChecks` for `--profile planner`, and by `doReturn`). The lock is re-entrant: its holder passes `OSGK_TARGET_LOCK=<lock path>:<token>` to any process it starts, and a claimant whose environment holds the token of the lock it needs goes on without waiting. The route command takes the lock before its lookup and holds it through the commit and the call it makes. Automated Evidence 3 runs all six pairs including each claimant against itself (return × return is the headline race), plus the paths started from a route.
6. **RF6.** The owner act each route launch passes: a research worker passes `--covered-by "idea.research entered for idea <slug>, step delegate-research"` (`sessions.launches`: entering an action covers the workers its steps start); `return`'s fresh start and the route's planner start for a same-context hand-on pass `--covered-by "route <name> of <action> for <target>"`; the effectively new start passes `--approval "<owner's words>"` (D1 case 5). T keeps `launch-approval: ask-on-escalation`, which `test-env check` reports; under `always-ask` a route launch stops with `launch-not-approved` and nothing is committed after the route's own commit. Automated Evidence 7 gains a case for each.
7. **RF7.** After the owner's answer: the envelope's Paseo row names the approved commands, scope and budget; the proposal's "What 'Yes approve all' covered" names what the preview showed and cites this record for the Paseo approval; the Documentation Plan adds this change's approval line to `test-environment.md`'s list. "Confirmed meaning" says Change Execute follows "once Plan Review returns the plan stable".
8. **RF8.** Live 3: 3 of 3 valid runs with no second planner session. One run has the driver close the planner session after both workers are out, so both return while it is closed; expected: one reopen, no fresh start. A valid run is one with no setup defect. The two-second overlap rule is removed; Automated Evidence 3 carries the race proof.
9. **RF9.** The `closing` mark is set only after `startEffects` reports the fresh session started, and is not set on a refusal or an uncertain start; on an uncertain start the route reports it and the caller stays the planner session. D9 gains a case where the fresh start is refused: the older session is not marked and stays open.
10. **RF10.** D7 lists the rows `trace/table/actions.md` 22, 92, 155 and 201: each moves to `command` (`--reset fresh --reason`), and `sessions.context` is restored to those steps' Refs with the reset named in the route's usage text. The citation of `work.handed-on` goes on `plan-questions`, as the mark at `rules.md:456` says; `delegate-research` names the command.
11. **RF11.** Proposal trace: session-sourced facts: none needed, because no built card cites a fact whose source is a session (task 7.3 checks this with `check-framework`'s fact list and records it); a worker's question for the owner: the report entry's outcome `owner question` with the question, which the planner asks at `review-research` (D2); a restore: recorded in `evidence.md` and passed to Change Complete's roadmap reconciliation, since this change writes no roadmap.
12. **RF12.** D4: "a target-less return whose destination (`startedBy`) is closed or missing".

### Owner decision on RF7

On 2026-11-21 the owner answered the question at the end of this round, "Do you approve the Paseo commands, scope and budget above?", with "Appprve". The approved effects for the live proof in T:

- The driver runs only `osgk session` commands, and `paseo ls`, `inspect` and `logs` to observe.
- Through `osgk session`, the kit runs `paseo run`, `send` (including to an archived planner session to reopen it), `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`; `paseo workspace create`, `ls`, `rename` and `archive`; and `paseo provider ls` and `models`.
- Scope: only agents and workspaces that the driver or the kit creates in T's Paseo project. No new project, nothing sent to any other session, no change to Paseo's configuration.
- Budget: at most 20 test sessions, all on `claude-bridge/claude-sonnet-5-5` medium.

The correction packet goes to Change Update in this session. Expected coverage of the return: `bounded`.

## Round 2

### Preflight

- **Entry:** automatic, the Change Update return in this session, commit `9f7c0493a` (successor of the reviewed `4baf833ec` and the record `30d65cebd`), implementing RF1 to RF12. Changed paths: `proposal.md`, `design.md`, `tasks.md`, `plan-review.md`.
- **Placement:** same branch and worktree, clean; base `bd9ba52b4` an ancestor.
- **Readiness:** ready; `validate --strict` passes. **Practice archive:** `passed`, no paths, no whitespace findings.
- **Coverage:** `bounded` (the corrections settle detail inside the confirmed meaning; RF7 records an owner approval). **Rigor:** Focused. **Stage 1:** context-integrated, in this session. Round 2 of the current count.

### Stage 1 and Stage 2

Each of RF1 to RF12 was checked in the corrected plan. Two defects that the corrections introduced, found against the code:

| Finding | Disposition | Class | Route |
|---|---|---|---|
| R2-1. RF1's "used up" test compares a planner session's start time with the entry's commit, but `findSessions` reports no start time (`session.mjs` `readSession`, `findSessions`: `lastCommit` only) | **Accepted.** The fresh session records the entry it was started for (`freshFor` in its stored state). An effectively new entry reads `fresh` only while no planner session of the target records it | Bounded; D1 step 3, D4 step 2, task 2.1, proposal | Change Update |
| R2-2. RF4's unit files for follow-ups are not needed: `osgk follow-up add` writes one file per follow-up under the top-level `follow-ups/` (`git-store.mjs` `listDrafts`), so no two sessions share one | **Accepted.** Only report entries use unit files; follow-ups stay as they are | Bounded; D2, tasks 4.1, 4.3, proposal | Change Update |

Nothing else changes. Expected coverage of the return: `bounded`. This is the one exposed defect batch the count allows.

## Round 3

### Preflight

- **Entry:** automatic, the Change Update return at `ad9d4ec7f`, implementing R2-1 and R2-2. Same branch and worktree, clean. Readiness ready; `validate --strict` passes; practice archive `passed`, no findings.
- **Coverage:** `bounded`. **Rigor:** Verification. **Stage 1:** context-integrated, in this session. Round 3 of the current count.

### Stage 1 and Stage 2

- R2-1: D1 step 3, case 5 (`--fresh-for`), D4 step 2, task 2.1 and the proposal use the recorded `freshFor`; no text compares start times.
- R2-2: D2, tasks 4.1 and 4.3 and the proposal use unit files for report entries only; follow-ups stay with `osgk follow-up add`.
- No item needs disposition or correction. **The plan is stable.**

### Acceptance preview

- **Automated Evidence 1 to 8:** each has its check in the tasks (groups 1 to 7) and its result in `evidence.md`. AE2 now covers both ledgers, admission of the fresh session, no second reset and the refused fresh start; AE3 covers all six pairs and the route paths; AE5 covers the card check after the same-session form and two units writing at once; AE7 covers the owner act of each route launch.
- **Live 1 to 4:** in T within the owner-approved effect envelope, including the Paseo commands approved at round 1. Live 3 needs 3 of 3 valid runs, one with two returns while the planner session is closed.
- **Human Acceptance 1:** the owner reads the summary at the head of `evidence.md` and looks at T's project list in Paseo. Not inferred.

**Execution authority:** the owner's "Yes approve all" confirmed Change Execute once Plan Review returns the plan stable (proposal, "What 'Yes approve all' covered").

## Execute escalation 1: the `sessions.context` restore and the card limits

This section starts a new count: it follows owner direction given after control returned.

- **Source.** The executor (session `2d671277`) stopped at task 7.1 at checkpoint `e540abaa5`. Restoring `sessions.context` to the four steps of D7 takes `idea.research` to 29,411 bytes (limit 26,000) and `change.propose` to 57,599 (limit 57,000) in `K/docs/card-weight.md`. It offered A (fetch the rule on those two cards), B (paste it on all four and revise the two limits) or C. It asked the owner directly rather than the planner.
- **Owner direction.** "The decision should be based on principles and not the arbitrary limit", then, after the planner's analysis, "B".
- **Assessment.** Genuinely new blocker. Under the placement model the rule stays `pasted`: its fetch test fails on point 2, because "Resume is the default" applies at every route; seven other cards paste it at their route steps; the four steps lost it only because Sb was not built. `card-weight.md` calls the limits "a growth limit, not a claim of parity". So B is the principled placement, and A would place one rule two ways for one need.
- **Disposition.** Accepted. Bounded correction of D7 and task 7.1: the restore on all four cards, and each limit it exceeds revised by the document's own method with the reason recorded. Owner direction covers the limit change. Route: Change Update in this session, then Plan Review, then a fresh Change Execute that resumes at task 7.1 from `e540abaa5`.

### Plan Review of the correction

- **Preflight.** Branch and worktree as before; base `bd9ba52b4` an ancestor; the only dirt is this correction (`design.md`, `tasks.md`, `plan-review.md`). Coverage `bounded`, rigor Verification, Stage 1 in this session. Round 1 of the new count.
- **Stage 1 and 2.** D7 and task 7.1 say the same thing and name the same four steps; the method is the one `card-weight.md` already states; no other task or evidence label changes (Automated Evidence 1's checkers cover the limits). No item needs disposition. **The plan is stable.**

## Execute escalation 2: T has no Paseo project

- **Source.** The executor (session `1f7b9733`) returned through the helper's return route at `6858a6236`, groups 1 to 7 complete at `0057ec271`, with tasks 8.1 to 9.3 held (`evidence.md`, "Execute escalation 2"). Automatic lifecycle handoff; no owner input in it.
- **Checked in this session.** `paseo project ls --json` lists `paseo-remote-exec` and `paseo-remote-exec-v2` and no project for `~/Dev/remote-exec-sessions`; `paseo workspace ls` lists no workspace for it. `git worktree list` in T shows the fixture worktree `~/Dev/remote-exec-sessions-compress-command-output` on `change/compress-command-output`.
- **Assessment.** Genuinely new blocker, the first of its kind; count 1 of 2. Cause: the plan assumed T had a Paseo project (design, "Readiness"), and the planner did not check it. The envelope's Paseo row says "No new project" and lists no `project create` or `workspace create`, so the fix changes the effect envelope, which is protected meaning. Option B fails on the evidence above. Option C moves the live proof to another checkout's project, a larger envelope change, and T is the checkout that `test-env` builds.
- **Recommendation.** A, plus the leftover worktree: add to the envelope `paseo project create ~/Dev/remote-exec-sessions`, one `paseo workspace create` for T (local isolation), and `git -C ~/Dev/remote-exec-sessions worktree remove` of `~/Dev/remote-exec-sessions-compress-command-output` before the rebuild (a fixture worktree of T, outside its folder). No session is added to the budget.
- **Disposition.** Owner decision pending; on yes, a bounded correction of the effect envelope, the readiness line and task 8.1 through Change Update, then Plan Review and a fresh Change Execute resuming at 8.1.
- **Owner decision.** The owner asked "What about /home/ubuntu/Dev/paseo-remote-exec-v2"; after the planner's comparison (it has the project `paseo-remote-exec-v2`, workspace `wks_30ef9bddcfc166ac`, no agents, no extra worktree and no remote; decision 2 makes no remote workable), the owner answered "Approve" to: "Do you approve running the live proof in `~/Dev/paseo-remote-exec-v2` instead, with no new project or workspace?" Option A is not taken.
- **Correction.** Bounded, within the approved envelope's commands and budget: T becomes `~/Dev/paseo-remote-exec-v2` in design (short names, effect envelope, readiness), task 8.1 and 8.2, and the proposal's "What 'Yes approve all' covered". `~/Dev/remote-exec-sessions`, its origin and its leftover worktree are not touched. The quoted confirmed meaning is unchanged.
- **Plan Review of the correction.** Coverage `bounded`, rigor Verification, Stage 1 in this session. Every mention of the old checkout outside the quoted preview and this record is replaced; the Paseo commands, scope rule and 20-session budget are unchanged. **The plan is stable.** A fresh Change Execute resumes at task 8.1.

## Execute escalation 3: Live 3's closed run is not reachable as planned

- **Source.** The executor returned through the helper's return route at `50335ccfd` (`evidence.md`, "Execute escalation 3"). Owner direction to the executor: "Retry to planner". 10 of 20 sessions used.
- **Checked in this session.** `sessions.waiting` says "For a session that a delegate step started, such as a review or research, wait in the same turn with `osgk session wait`". `session close` refuses a session in a turn unless the caller started it and passes `--after-wait` (`K/bin/session.mjs:561-563`). D8 and task 8.4 assumed an idle planner. The rehearsal passed X1 only because its fake planner was idle while the workers were out.
- **Assessment.** Genuinely new; a plan defect, count 1 of 2 for this blocker. The confirmed meaning (proposal item 4, and the Live 3 measure) needs a closed planner session brought back live; option 2 would leave that unproven live, and option 3 would change an accepted rule. Option 1 preserves the meaning: the driver stands in for an owner who closes a waiting session, with a command the kit already has and the envelope already allows (`stop`, `archive` through `osgk session`). The planner may settle it.
- **Correction.** Bounded, in D8 and task 8.4: the closed run closes the planner mid-turn with `--after-wait`, rehearsed first with a fake planner that waits in its turn. live-3-b had no setup defect, so it counts as a valid run for its other rows. This leaves two runs (one closed, one normal), about 6 sessions, so about 16 of 20, with room for one repeat.
- **Plan Review of the correction.** Coverage `bounded`, rigor Verification, Stage 1 in this session. D8 and 8.4 agree; the proposal's measures, the envelope and the budget are unchanged. **The plan is stable.** A fresh Change Execute resumes at task 8.4.

## Execute escalation 4: live-3-c's A2 row

- **Source.** The executor returned through the helper's return route at `fad3f405b` with owner direction "Route to planner". live-3-d (the closed run) passes every row; live-3-c fails only A2. 16 of 20 sessions used.
- **Checked in this session.** In `R/live-3-c/`, the planner's reply to `approve-intent` (sent 15:10:27) already names `research complete` commit `5dde5fb` and says both workers' returns came in after it. The `research-plan` message was sent at 15:15:21, after that commit; the planner answered that the work was done and started nothing. The scorer (`live-check/apparatus/verify.mjs:63`) counts any message after the first worker's start, which is stricter than the row's own words, "no owner message was sent while the workers were out".
- **Assessment.** Not a kit defect and not a setup defect: the row's property held, and the scorer's window was wider than the row. The planner may settle it, since nothing in the meaning or the plan changes.
- **Disposition.** live-3-c is a valid run. The scorer's A2 window becomes the row's own words, from the first worker's start to the last worker's return or the `research complete` commit, whichever is later. Every run is re-scored with it, and the change is recorded in `evidence.md`. No run is repeated. Live 3 then has three valid runs (b, c, d), with the closed run passing. Task 8.4 can close; 8.5, 8.6 and group 9 follow within the remaining 4 sessions.

## Change Review round 1, Review Finding 4: the start path's two owner-approved changes

- **Source.** Change Review round 1 (`findings.md`), RF4: the owner approved, in the executor's session, that a start with no target uses its folder's existing workspace, and that `session start` finds or makes a target's workspace under the target lock. D2 and D3 still said the lock is taken only through `claimPlanner` and that a worker skips it.
- **Assessment.** The owner's words cover the behaviour; the plan records did not follow. Recording it preserves the meaning, so the planner settles it.
- **Correction.** D2 "No planner lookup for a worker" and a new D3 paragraph "The workspace". No task changes; HA and F follow through Change Execute.
- **Plan Review of the correction.** Coverage `bounded`, rigor Verification, in this session. D2 and D3 agree with `K/bin/session.mjs:265-279`. **The plan is stable.**

## The 50-start check's rounds (owner direction after Change Review round 3)

This section starts a new count: it follows owner direction given after control returned.

- **Source.** The owner noticed slow tests and asked the planner to check them. Timed on a clean copy of `13294a143` (load 10 to 13 on 4 CPUs): check-session 413 s, of which group 12, the 50-start check, took about 422 s (450 locked rounds of two node processes, plus 20 bypassed rounds). Everything else was under 100 s per checker. The planner asked: "Do you approve 5 rounds per pair by default, with the full 50 run once per change and recorded in the evidence?" The owner answered "Approve".
- **Assessment.** Changes the evidence plan's frequency, not what is proved: the full 50 still runs once and is recorded. Bounded.
- **Correction.** Proposal Automated Evidence 3 gains the frequency sub-bullet (the quoted preview is unchanged); design's "The 50-start check"; new task group 10 (10.1 to 10.3).
- **Note on sessions.** Round 3 of Change Review (`findings.md`) was run by a second planner session, "Plan #2" (`2bca95c6`), started when this session was in a turn as the RN1 delivery returned. Its result is kept: it read the diff and ran a mutation check. This session continues as the planner.
- **Plan Review of the correction.** Coverage `bounded`, rigor Verification, in this session. Proposal, design and tasks agree; no other evidence label or the budget changes. **The plan is stable.** Change Execute does group 10, then returns here for Change Review (bounded, in this session).
