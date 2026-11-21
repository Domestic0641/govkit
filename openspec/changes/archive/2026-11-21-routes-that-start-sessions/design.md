# Design: routes that start sessions (item Sb)

Short names:

- **K** is `openspec-kit2/`, **F** is `K/framework.md`, **S** is `K/schema/action-schema.md`, **HA** is `K/docs/harness-adapters.md`.
- **The base** is `main@bd9ba52b4`, where this change's branch starts.
- **Sa** is the archived change `session-interface-paseo-adapter` (`openspec/changes/archive/2026-11-19-session-interface-paseo-adapter`); **P1** to **P11** are its design gaps and **F1** to **F18** its failure modes (`design-gaps.md`, `failure-catalogue.md`).
- **M3** is the archived change `adopt-outcome-cards`; **the marks** are its five Sb rows in `node K/bin/trace.mjs owner`.
- **T** is the test checkout `~/Dev/paseo-remote-exec-v2`, with its Paseo project `paseo-remote-exec-v2` and workspace `wks_30ef9bddcfc166ac`, and no remote. The owner moved the live proof here from `~/Dev/remote-exec-sessions`, which has no Paseo project, at Execute escalation 2 ([`plan-review.md`](plan-review.md)); **R** is the run folder `~/.cache/osgk-work/sb-live/`, outside the repository.
- **The three claimants** are the three calls that can make a session a target's planner session: an action command's start (`osgk <action> <slug>`), `osgk session start --profile planner`, and the fresh start inside `osgk session return`.

## Context

At the base, K's action commands (`K/bin/action.mjs`) start and route the four built planning actions in the calling session only. After a route's commit, a target action whose Context resolves to anything but `same` stops with `needs-session`, and `resolveContext` reads `either` as `same` (`K/bin/lib/action-admission.mjs`). `idea.research` answers its questions in `conduct-here`; `research.execute` has no command. The session interface (`K/bin/session.mjs`) can start, send, return, wait, close and branch, but `return` sends only to an open planner session, starts a fresh one otherwise, and refuses a closed one (P7, P11). The three claimants each look for a planner session and then write a label, with nothing between the look and the write.

The confirmed meaning is in [`proposal.md`](proposal.md). This design makes it exact.

## Goals / Non-Goals

**Goals:**

- Every route of the four built planning actions moves the work by itself, as one of the three route kinds of `sessions.route-kinds`.
- `idea.research` hands research to `research.execute` here or apart, and `conduct-here` is gone.
- A target has at most one planner session, also when the three claimants act at the same moment.
- A closed planner session is brought back for ordinary work; an approved effectively new correction starts a fresh one.
- A test session cannot reach the owner's configuration or the Windows hosts by accident.
- The marks are moved into commands, and the trace says where every changed sentence went.

**Non-Goals:**

- `--from-follow-up`, the routing adapter and P10 (R2a); the reviewer profile and `review.planning` (C4); the execution and delivery-review hand-ons (C5); `review.dispose` (C6); the live run of the effectively new path (R2b).
- Any change to the current kit, an accepted specification, the roadmap or an improvement packet.

## Decisions

### D1. The route command settles the route kind

After the label check, the drafts and admission, and **before** the commit, the route command settles where the target action runs, so that the commit can carry the `Osgk-Context` line (S §7). In order:

1. **An `end` route** commits and ends, as now.
2. **A target that is not built** (not in `ACTIONS`) commits and stops with `not-built`, as now.
3. **The target's Context.** `resolveContext` reads the ledger that the target action's Context field names, from that ledger's place: `idea-ledger` is `ideas/<slug>/ledger.md` in the idea's place; `change-ledger` is `openspec/changes/<name>/ledger.md` at the tip of `change/<name>`, where the name is the route's `--change` or the label's change. In that ledger it reads the coverage of the latest `review disposition` entry **whose route addresses the target action** (the open item routed to it, S §6b), not of any disposition in the ledger. A missing ledger or entry reads `same` (S §6a).
   - **When `fresh` is used up.** The fresh session that case 5 starts records the entry it was started for, as `freshFor: <ledger> #<n>` in its stored state (`session start --fresh-for`). An effectively new entry reads `fresh` only while no planner session of the target, open or closed, records it (`readSession` returns the field, `findSessions` lists it). Once the fresh session has started, the same entry reads `same`.
   - **Admission reads it the same way.** `admit` takes the Context from the same function with the same ledgers. So the fresh session that the route started reads `same` when it enters its action and is admitted (no `needs-fresh-session`), and a later route into that action is not reset again.
4. **`same`, a planner action.** Under the target lock (D3), the command finds the target's planner session:
   - it is this session, or none is open and none is closed for the target: the target action **continues here** (kind 1). The command commits, then starts the target action in this session, as now.
   - another session is open and is the planner session: the command commits, then **returns the work to it** (kind 3), by `session return --target <target> --action <target action>`, and tells the agent that its turn ends.
   - none is open but a closed one exists: as the previous case; `return` brings it back (D4).
5. **`fresh`, from an approved effectively new correction** (kind 3, a reset). The command needs the owner's words that name the older planner session (`sessions.planner-session`, "Taking over or replacing"). It takes them from the route's `--approval "<owner's words>"` or from the `authority` line of the disposition entry. When they name it, the command commits with `Osgk-Context: fresh, effectively new correction, review disposition <n>`, then starts a fresh planner session with `session start --profile planner --target <target> --action <target action> --replaces <older> --fresh-for "<ledger> #<n>" --approval "<words>"`. The owner's words are the launch's approval. When they do not, it commits nothing, starts nothing and stops with `owner-words-needed`, naming the session the owner's yes must name. The older planner session is the one `findSessions` names for the target, open or closed. When there is none, nothing is replaced, no words are needed, and the fresh session starts.
6. **A target whose Context is `either`** is never the target of a built route: `research.execute` is reached only by `idea.research`'s delegate step (D2).

**Closing the older planner session.** `--replaces` on the calling session itself closes it when its turn ends, by the same detached close that `session close` with no reference uses. The older session is marked `closing`, and the planner lookup (`plannerLookup`, `findSessions`'s `planner`) treats a session marked `closing` as closed. Otherwise the fresh session's own start would be refused with `planner-session-open`.

- **When the mark is set.** The fresh session's stored state records `replaces: <older>`, and the planner lookup for that session and for its start ignores the session it replaces. So neither the start nor the fresh session's first action command waits for the mark. The mark is set only after `startEffects` reports that the fresh session started.
- **When the fresh start fails.** A refused start sets no mark: the older session stays open and remains the planner session, and the route reports the refusal after its own commit. An uncertain start sets no mark either; the route reports it with the reference to check, and the caller stays the planner session until the owner or a later `session find` settles it.

**Why before the commit.** S §7 says that the route's commit carries the reset line. At the base the context is resolved after the commit, so the line could never be written.

**Other resets.** The seven reasons of `sessions.context` that the agent judges (a spent context, off track) are named to the route command with `--reset fresh --reason "<text>"`. They follow case 5 with the agent's reason in the line. A route with no `--reset` resumes. The route's usage text names `--reset fresh --reason`, and `sessions.context` is cited in the Refs of the steps whose routes may take it (D7).

**The owner act each route launch passes.** `launchDecision` starts a session only with `--approval` or `--covered-by`, and only `--approval` under `always-ask`. Each launch a route makes passes:

| Launch | What it passes |
|---|---|
| A research worker (D2) | `--covered-by "idea.research entered for idea <slug>, step delegate-research"`: `sessions.launches` says that entering an action covers the workers its steps start |
| `return`'s fresh start (D4 step 4), and a route's return that ends in one | `--covered-by "route <route> of <action> for <target>"` |
| The fresh planner of an effectively new correction (case 5) | `--approval "<owner's words>"` |
| A fresh planner for an agent-judged reset (`--reset fresh`) | `--covered-by "route <route> of <action> for <target>, reset: <reason>"` |

T keeps `launch-approval: ask-on-escalation`, which `test-env check` reports. Under `always-ask`, a launch that only has `--covered-by` stops with `launch-not-approved`. The route's own commit is already made then; the route reports that the launch needs the owner's yes and nothing else is started.

### D2. Handing research on

- **The command.** `osgk research.execute <slug> --unit <name>` is a fifth built action command, with the skeleton of the other four (C3b design D1, D2): admission, the label check, the card. Its packet is the unit's packet in the research plan entry that `plan-questions` drafted in the idea's folder of the primary checkout; the card prints it. Admission refuses a unit whose packet is missing, truncated or inconsistent (`packet-missing`), as the step `investigate` says, and never reconstructs it. Here, the calling planner session runs the command, which switches its label's action to `research.execute` for the same target and keeps its profile. Apart, `idea.research` starts each unit with `session start --profile worker --target "idea <slug>" --action research.execute --unit <name>`, and the packet tells the worker to run the command.
- **No planner lookup for a worker.** An action whose Profile is not `planner` skips the planner-session lookup and the planner claim (it may still take the lock briefly to find or make the target's workspace, D3, "The workspace"): a worker for the target runs while the planner session is open, and `session start`'s overlap check (same target, action, profile and unit) still holds.
- **The return route.** `osgk research.execute --route return` checks that each question of the packet has a drafted report entry with its outcome, commits nothing (S §6), and then:
  - here: switches the label back to `idea.research`, with no session call, and reissues `idea.research`'s card at its current step (the card `writeCard` would write for `idea.research`). The newest card is then `idea.research`'s again, so the later route's card check and `--part` read the right card. The agent goes on at `review-research`;
  - apart: runs `session return` with no target, to the session that started it (`startedBy`). It passes `--covered-by` as the table in D1 says. When that session is closed or missing, it returns with `--target "idea <slug>" --action idea.research` to the target's planner session, and D4 applies.
- **`idea.research`.** `conduct-here` is removed. `plan-questions` keeps its choice per question, "same context or a fresh session", and that choice is now the hand-on choice. `delegate-research` covers both forms: the questions kept here run `research.execute` here; the others go to as many fresh sessions as the plan's units, and the planner waits (`session wait`). `review-research`'s `Of` names `delegate-research` only. The route `research complete` commits the report entries from both forms, the follow-ups the workers drafted (added with `osgk follow-up add`, unconfirmed), and one `Osgk-Context` line naming the choice, for example `Osgk-Context: research.execute here ×1, fresh ×2, independent questions`.
- **Where a unit's drafts are.** Every unit, here or apart, drafts its report entries into its own file in the idea's place (the primary checkout), `ideas/<slug>/research/<unit>.md`, so no two sessions write one file. Follow-ups need nothing new: `osgk follow-up add` already writes one file per follow-up under `follow-ups/`.
  - **The fold.** `idea.research`'s route `research complete` folds the unit files into `research.md`, numbering the entries in the order of the plan's units. It then removes the unit files and commits the folded files. A unit file is never committed, so `check-records` sees only the existing record files.
  - **`prepare`.** For that route, `prepare` (`K/bin/lib/route.mjs`) accepts added entries in the unit files, and the workers' follow-up files, whose `action` is `research.execute` and whose target is the same idea. Any other mismatch is still `entry-elsewhere`.
  - **Rejected: one shared file with a write lock.** Agents edit entry bodies in place after the append, and a lock on the append does not cover that.
- **A worker's question for the owner.** A worker never asks the owner. It writes the question as its report entry's outcome `owner question`, with the question; the planner asks it at `review-research`.
- **The pair.** A worker's pair is the role the settings give the `worker` profile; in T, the test-session pair (D8).
- **Stops.** `research.execute` has no stop in either form (F). The research plan's stop at `plan-questions` is unchanged.

### D3. One planner session per target: the target lock

- **The lock.** One directory per target, `<request root>/locks/<repo-key>/<target-key>`, where the request root is Sa's (`requestRoot`), `<repo-key>` is a short hash of the repository's common Git directory and `<target-key>` the target with every character outside `[a-z0-9-]` replaced. It is made with one `mkdir`, which either makes it or fails. Its owner writes `owner.json` inside it (process id, session reference, time).
- **One layer takes it.** The lock is taken in one function, `claimPlanner(repo, target, fn)` in `K/bin/lib/session-ops.mjs`. The three claimants call it: `start` in `K/bin/action.mjs`, `startChecks` for `--profile planner`, and `doReturn`. The route command calls it too, before its lookup, and holds it through its commit and the call it makes (`start`, `session return` or `session start`).
- **Re-entrant.** The holder passes `OSGK_TARGET_LOCK=<lock path>:<token>` to any process it starts, and records the token in `owner.json`. A claimant whose environment holds the token of the lock it needs goes on without waiting and does not release it. So a route that calls `session return`, which may start a fresh session, never waits on its own lock.
- **What it covers.** Each claimant takes the lock before it looks for the target's planner session, and releases it after its claim is visible to `findSessions`: the label stored for the session (the pending request and the Paseo label copy, Sa design D5) for an action's start; the started session's stored state for `session start` and for `return`'s fresh start. The executor confirms by test which of these `findSessions` reads before the release, and holds the lock until that one is in place.
- **When it is held.** A claimant that finds the lock waits, polling every 100 ms, for up to 30 seconds, then refuses with `target-busy` (retry-safe). A lock older than 60 seconds whose owner process is gone is removed, and the removal is printed.
- **What the loser does.** After the lock, the loser looks again and sees the winner's claim: an action's start is refused with `planner-session-open`, as now; `session start` with `overlap`; and `return` delivers to the winner (D4).
- **The workspace.** `session start` also finds or makes the target's workspace under the same lock, re-entered when a planner claim holds it, so two starts at once, such as two research workers, find or make one workspace. The lock is held only for that lookup. A start with no target uses the existing workspace of the folder it starts in, found and never made, and refuses with `place-not-registered` when there is none, because Paseo would otherwise put it in the caller's workspace. The owner approved both during the live proof (`evidence.md` 8.3, 8.4); this paragraph records them (Change Review round 1, Review Finding 4).
- **No list of sessions.** The lock holds no session list and is removed at once; the record of who is the planner stays the label (F, `sessions.planner-session`, "Which session it is").
- **The 50-start check** (Automated Evidence 3) is a new group of `check-session`. By default it runs 5 rounds for each pair; `OSGK_RACE_ROUNDS=50` runs the full check, once per change, and that run is recorded (owner, 2026-11-21; group 12 took about 420 s at 50 rounds on the reference host under load). It is with a fake harness whose launch is slowed so that two claims overlap. It runs 50 rounds for each of the six pairs of claimants, including each claimant against itself (return × return is the main race: two workers returning at once), and for the paths started from a route (a route against a start, a route against a return). It also checks that a nested call holding the token does not wait.

### D4. A closed planner session is brought back

In `session return --target <target>` (and the fallback of a target-less return whose destination, `startedBy`, is closed or missing):

1. Under the lock, an open planner session is used, as now.
2. With none open: when the target's Context reads `fresh` (D1 step 3: an approved effectively new correction that no planner session records as `freshFor`), `return` starts a fresh planner session, as D1 case 5.
3. Otherwise, the newest closed planner session of the target that `findSessions` names, in the same repository, is brought back: `return` sends the packet with the adapter's `deliver` (Paseo reopens an archived agent when a message arrives, P7), checks with `hostSession` that it is running or idle, removes its `closing` mark and reports `reopened`. A delivery that fails, or a session that does not come back, falls through to step 4, and the line `the closed planner session <ref> could not be reopened: <detail>` is printed and stored for the fresh session's first commit (S §7, reason 4 of `sessions.context`).
4. With no closed one: a fresh planner session, in the action that `--action` names. With no `--action`, `left-in-records`, as now (P8). Every built caller of `return --target` names the action.

`send` keeps refusing a closed session: only `return` reopens, and only a planner session (P7's interim holds for every other case).

### D5. The guard for test sessions

- **Where.** `K/pi/test-guard.js` (beside the session extension), installed as `.pi/extensions/osgk-test-guard.js` by `test-env build` only. `install.mjs`, which installs K into a project, never writes it; `test-env check` fails when it is missing or differs.
- **What it does.** On Pi's `tool_call` event it refuses any call whose input names a path under `~/.config/` or `~/.cache/paseo-windows/` (as `~`, `$HOME` or the absolute path), or whose tool name starts with `mcp__rdp`, `mcp__work-laptop`, `mcp__home-laptop` or is `windows_host_connect`. The refusal says that this is a test checkout and names the matched pattern.
- **Its limit.** It is a path check, not a sandbox (decision 1). A command that builds the path at run time gets past it. HA and `K/docs/test-environment.md` say so.
- **The test** (Automated Evidence 6) calls the handler directly with planted calls; it runs in `check-session` before any live run.

### D6. The smaller decisions

- **Decision 2, the default branch.** `deriveRepo` in `K/bin/lib/session-ops.mjs` takes the default branch as `qualifiedDefault` does (`K/bin/lib/project.mjs`): `origin/HEAD`, else the branch the primary checkout has checked out. `default-branch-unknown` is kept for a primary checkout with a detached HEAD.
- **Decision 3, a worktree with no harness workspace.** HA's layout says: when the harness gives a change no workspace of its own, its worktree is `<primary checkout>/.osgk-worktrees/<name>`, excluded from Git by one line in `.git/info/exclude`, as `osgk worktree create` already does.
- **Decision 4, the two uncited rules.** `sessions.from-a-follow-up` and `sessions.another-repository` stay `fetched` rules, named by the preamble topic `follow-ups` ("Start now", "Another repository"). `check-framework`'s count of rules cited by no action treats a fetched rule that a preamble topic names, with its situation, as cited. Nothing else changes in either rule. `session start --from-follow-up` stays refused, and the refusal names R2a.
- **Decision 5, `session read`.** `showSession` prints the command's contract text first and the fields last, so that `| tail` keeps the fields (P9).
- **Decision 6, P10.** Not built. Sa's `design-gaps.md` is not edited; this change's `evidence.md` lists P10 as returned to R2a, and HA's L3 says that the rename is not built.

### D7. The marks, the trace and what the agent reads

| Mark | Where it goes |
|---|---|
| `idea.research` `conduct-where` 1 | `plan-questions` cites `work.handed-on`, as the mark says (`rules.md:456`); `delegate-research` names the command |
| `idea.research` `conduct-here` 1 | The step is removed; `research.execute` here replaces it (D2) |
| `sessions.planner-session` 4.1, 4.2–4.3 | The route command starts the fresh planner session and writes its label (D1, D4); the paragraph "How a session becomes one" keeps the cases the owner decides and points to the command for the others |
| `sessions.launches` 3.1–5.2 | `session start` prints the table of owner acts when it refuses an uncovered launch; the rule keeps one sentence that points to it |

- **Rows that say no reset can be named.** Rows 22, 92, 155 and 201 of `K/trace/table/actions.md` say that a route "cannot start, branch or choose a session until item Sb builds that, so no reset can be named to it". Each moves to `command` (`--reset fresh --reason`, D1), and `sessions.context` is restored to those steps' Refs.
  - **Pasted on all four cards.** The rule's `Applies` is `pasted`, and its first paragraph ("Resume is the default") applies at every route, so the placement model's fetch test fails on its second point (the situation is off the ordinary path). Seven other cards paste it at their route steps. The four steps lost it only because Sb was not built, and that reason is gone. So the restore is the same on every card and is traced as `restored`.
  - **The card limits follow.** Where the restore takes a card over its limit in `K/docs/card-weight.md` (at execution, `idea.research` and `change.propose`), that limit is revised by the document's own method: the new measured figure plus 10%, rounded up to the next 1,000 bytes. The reason is recorded in `card-weight.md`. A limit is a growth limit and never decides where a rule is placed (owner, 2026-11-21: "The decision should be based on principles and not the arbitrary limit", then "B").
- **The trace.** Every changed or removed sentence of F gets its row in `K/trace/table/actions.md` or `rules.md` with its placement (`command`, `moved`, `removed`), and `trace.mjs check` reports `0 problems`. A mark that is moved is closed in the table, so `trace.mjs owner` no longer lists it under Sb.
- **Restoring, not rewriting.** When a live run or the review shows behaviour the owner does not want, the sentence that addressed it is found in `K/reference/framework-before-m3.md`, `reference/rules-before-m1.md` or the conversion ledgers, and its words are restored. No new instruction text is written to fix a behaviour.
- **S.** §6a "Built in two items" and §7's last paragraph change from "until then" to "Sb built the research hand-on; C5 builds execution's". `resolveContext`'s comment and its reading of `either` as `same` stay for C5's actions.

### D8. The live proof

- **Where.** T, rebuilt from K at the tip under test with `K/bin/test-env.mjs build --replace`, `check` passing (with the guard) and `reset` between runs. R holds the run records; nothing from R is committed.
- **The pair.** `claude-bridge/claude-sonnet-5-5` medium for every test session, from the change's `live-check` role, set in T's settings layer by `test-env build`.
- **The runs.** A driver in this change's `live-check/` folder starts the planner session in T, writes the owner's messages from a brief, and copies the records. At most 20 sessions in all:
  - **Live 1** (apart): an idea with two independent research questions; the planner hands both to fresh workers; both return with no manual step; `research complete` commits two reports and the `Osgk-Context` line.
  - **Live 2** (here): an idea with one small question; the same records and commits, with `here ×1`.
  - **Live 3** (three valid runs): no second planner session is started, through the real action command and `session find`, in any run. In one of the runs the driver closes the planner session after both workers are out, so both return while it is closed. Because `sessions.waiting` has the planner wait in its turn for research, the planner is then in a turn: the driver, which started it, closes it mid-turn with `osgk session close <ref> --after-wait --owner-words …`, standing in for an owner who closes a waiting session. The rehearsal's fake planner waits in its turn the same way, so the rehearsal meets the case first. A run whose only failed rows are the closed-run rows, because the planner could not be closed, has no setup defect and counts as a valid run for the other rows (Execute escalation 3). Expected: the closed session is reopened once, no fresh one starts, and `session find` names one planner session at the end. A valid run is one with no setup defect. The timing of the two returns is recorded but not required; the race itself is proved by Automated Evidence 3.
  - **Live 4**: the survey's route-only failure modes F1, F2, F3, F4, F11 and F18, each shown by an observation in Live 1 to 3 or returned as a named gap in `evidence.md`.
- **Stop rules.** A completed run that failed a row is not run again without the owner's word. A setup defect is named and fixed before its one repeat. Using up the 20 sessions stops the batch and returns it to the owner.

### D9. The effectively new path, with no model

A group of `check-actions` with a fake harness runs the path twice, once for each ledger:

- **`idea.intent`:** a scratch idea whose idea ledger holds a `review disposition` entry routed to `idea.intent`, `coverage: effectively new`.
- **`change.propose`:** a scratch change whose change ledger, at the tip of `change/<name>`, holds such an entry routed to `change.propose`.

In each, the entry's `authority:` quotes owner words that name the older planner session. Expected in each:

1. The route's commit carries `Osgk-Context: fresh, effectively new correction, review disposition <n>`.
2. One fresh planner session starts in the target action, with the owner's words as `--approval`.
3. The fresh session's own start of the action is admitted (it reads `same`), and is not refused with `planner-session-open` or `needs-fresh-session`.
4. The older session is marked `closing` only after the fresh start, and is closed when its turn ends, with the owner's words as the reason.
5. A second route into the same action is not reset again.

Two more cases: without the naming words, the route commits nothing and stops with `owner-words-needed`; with the fresh start refused by the fake harness, the older session is not marked and stays open.

## Effect envelope

The owner's "Yes approve all" approved the live runs in T with at most 20 short test sessions, the pairs and the boundaries the preview showed (proposal, "Confirmed meaning"). The owner approved the Paseo row separately, at Plan Review round 1 ("Appprve", recorded in [`plan-review.md`](plan-review.md), "Owner decision on RF7"), as `K/docs/test-environment.md` requires. Everything runs on this VPS. No Windows host, no push and no publication.

| Effect | Target and purpose | Limits | Recovery and stop |
|---|---|---|---|
| Paid test sessions, on `claude-bridge/claude-sonnet-5-5` medium only | The live proof in T (D8) | At most 20 short sessions; 20 minutes a turn; 60 minutes a run | A failed row is not rerun without the owner's word; a setup defect gets one repeat; the 20 used up stops the batch and returns it to the owner |
| Throwaway checkout | T, rebuilt from K with `K/bin/test-env.mjs` | Only T. `~/Dev/remote-exec-sessions`, its origin and its leftover worktree are not touched. The source `~/Dev/paseo-remote-exec` is read, never written | `build --replace` rebuilds; `check` must pass before each run |
| Paseo control by the driver and the interface | Start, message, read, close and reopen T's test sessions. The driver runs only `osgk session` commands, and `paseo ls`, `inspect` and `logs` to observe. Through `osgk session`, the kit runs `paseo run`, `send` (including to an archived planner session to reopen it), `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`; `paseo workspace create`, `ls`, `rename` and `archive`; and `paseo provider ls` and `models` | Only agents and workspaces that the driver or the kit creates in T's Paseo project `paseo-remote-exec-v2`. No new project and no new workspace for T, nothing sent to any other session, no change to Paseo's configuration. Counted within the 20 test sessions | Each session is closed once its records are copied |
| Run records | R | Outside the repository; no transcript, session file or raw record committed | Kept after the change for review |
| Scratch copies | The no-model checks' scratch repositories and fake harnesses | Under the system's temporary folder; removed when the check ends | None needed |

Workers the executor starts and the lifecycle's own sessions and reviews go through `session-handoff.mjs` under the plan's launch authority. They are not envelope effects.

**Writes in this repository:** K (`bin/`, `pi/`, F, S, `docs/`, `trace/`, `README.md`) and this change's folder. Nothing under `.openspec-kit/`, `.agents/`, `openspec/specs/`, `roadmaps/` or `improvements/`. Nothing outside the repository except T, R and scratch copies; nothing under `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.

**Readiness** is task 8.1: T rebuilt and checked with the guard in place, the guard's test passing, `paseo` listing T's project and workspace, the test pair resolving, and T having no remote, so that decision 2's default branch (the primary checkout's branch) is the one in use.

## Specification impact

No accepted specification under `openspec/specs/` names K, F or its commands. K is the design of the planned replacement; it is not normative and is outside the release payload (`AGENTS.md`). The change therefore changes no accepted behaviour contract, sets `skip_specs: true` and creates no delta file, as Sa and M3 did.

## Agent-behaviour surfaces

Every surface below is read only by a session in a checkout that has K installed. Today that is T alone.

| Surface | Change | How it is checked |
|---|---|---|
| `idea.research`'s card | `conduct-here` removed; `plan-questions` and `delegate-research` reworded for both forms | `trace.mjs check`; Live 1 and 2 |
| `research.execute`'s card | Now started by a command; Notes say how it returns | Automated Evidence 5; Live 1 and 2 |
| A route's output | Says which kind it took and, for kind 3, that the turn ends | Automated Evidence 2; Live 1 to 3 |
| `sessions.planner-session`, `sessions.launches` | Marked sentences moved into commands | `trace.mjs check`; Automated Evidence 2 and 7 |
| `session read` | Fields last | Automated Evidence 7 |
| The guard's refusal | New, in T only | Automated Evidence 6; any refusal in a live run is recorded with what the agent did next |

- **Preserve claims:** approvals hold; nothing is written before an approval; the research plan's stop stays; records validate; one planner session per target.
- **Change claims:** the route moves the work with no manual step; research runs here or apart.
- **Not checked live:** the effectively new path (D9 only), the agent-judged resets (`--reset`), and the uncited rules' fetch.

## Documentation Plan

| Document | Reader | Change |
|---|---|---|
| F | A session in a K checkout | `idea.research`, `research.execute`'s Notes, the marked rule sentences, the `session` and `session-launch` command entries, `sessions.context` restored to the Refs of the four route steps (D7) |
| S | Kit maintainers | §6a and §7 on the built hand-on |
| HA | Kit maintainers | The Paseo table (`send`, `return`), the layout (decision 3, L3's rename not built), the guard's limit |
| `K/docs/test-environment.md` | Kit maintainers running live checks | The guard: what it refuses, where it is installed, its limit. This change's Paseo approval added to the list of per-change approvals (the commands, scope and budget in the effect envelope) |
| `K/README.md` | Kit maintainers | The new command, the lock module and the guard in the file table |
| This change's `evidence.md` | Owner, reviewers | Results, the gaps returned (P10), the summary for acceptance |

## Risks / Trade-offs

- **The lock is held across a slow call.** `session start` launches a session while it holds the lock, which takes about 17 seconds (Sa's median), and a route holds it through its commit and that call. → The wait is 30 seconds; a claimant that times out refuses with `target-busy`, retry-safe, and starts nothing. Nested calls do not wait, because the lock is re-entrant (D3).
- **A stale lock blocks a target.** → An owner process that is gone and an age over 60 seconds free it, and the removal is printed.
- **A reopened session's context was compacted or is stale.** → It reads the records first (preamble `context-rules`); the packet says what to enter.
- **The guard gives false comfort.** → Its limit is written where a maintainer reads it, and nothing else depends on it.
- **The owner words for an effectively new correction are not where the command looks** until C6 builds `review.dispose`. → The command stops with `owner-words-needed`, never starts without them; C6 settles where the yes is recorded.
- **Live 3's two returns may not overlap in time.** → Live 3 does not require it; the 50-start check, with return × return, carries the race proof.
- **Unit files left behind.** A unit file that a failed route did not fold stays in the idea's place. → It is never committed, and the next `research complete` folds it.

## Migration Plan

None for projects: K is installed only in T. T is rebuilt from K at the tip under test before the live runs.

## Open Questions

- **Where the owner's yes to an effectively new correction is recorded.** F says it is given "at the proposing action", which is the action the fresh session enters. Until C6 settles this, D1 takes the words from the route's `--approval` or the disposition entry's `authority`. Plan Review may confirm this reading or return it.
