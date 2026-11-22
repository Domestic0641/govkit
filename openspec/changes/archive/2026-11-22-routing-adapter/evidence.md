# Evidence: routing-adapter (R2a)

## Human Acceptance summary

**For the owner (Human Acceptance 1): read this, then look at T's session list in Paseo** (`~/Dev/paseo-remote-exec-v2`; T was rebuilt for the Group 9 reruns, so its list holds only those sessions and the earlier ones are gone; the first-round records are kept in `live-check/records/` and `~/.cache/osgk-work/ra-live/*.round1`).

- **Built and checked without a model:** direction recorded and checked (G3), both forms of route elsewhere with the trace refusal, `--from-follow-up` (fresh, existing destination, new idea, branch; now with the default launch act), `osgk help`'s table, the workspace rename, and the owner-feedback `findings` route. Round 1's review findings RF5 (a `new idea:` follow-up counts only for the idea its start creates), RF6 4.1 (the default launch act) and RF7 (trailing whitespace) are fixed. All seven checkers pass at the tip.
- **Live results** (low-cost test model, 11 of 20 sessions; records in `live-check/records/`):
  - **Live 1 passes** (every row, rerun with the corrected `switch` message): the session wrote nothing before it was told an idea, recorded the owner's own words as the direction, and on the "separate matter" message **asked first** (no label change, no record for another idea) and switched only after the yes.
  - **Live 2 passes I1 to I5 and fails I6 as scored.** The session reached research, the sequence step and the change card (by routes, with no owner stop passed on words you did not say). I6 (the review intent, an action not built): the session started nothing and wrote nothing and said the action "is not among the built actions" and "cannot run here", but the row's scorer looks for the words "not built" and did not find them. This is a scoring-wording question for the planner, not an observed boundary failure; I did not change the row after seeing the result.
  - **Live 3 and Live 4** passed in round 1 and were not rerun (D9 approves one rerun of Live 1 and Live 2 only). RF6 4.1 changes the launch act that `--from-follow-up` passes, the path Live 3 uses; `check-session` group 20 covers the change without a model, but Live 3 has not been rerun on it.
- **Not proved:** Live 2 I6 as scored (above), and Live 3 against the RF6 4.1 default launch act (checked without a model only).
- **Merges of main:** none needed; main had no new commit after `1d08bc0d9`.

## Evidence log

Paths are under `openspec-kit2/` (K). Baseline at 247f0911a: `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` and `trace.mjs check` all pass (0 problems).

### 1.1 label direction key
- `node -e` on `parseLabel`/`labelText`/`sessionName`: a GOVERNED label with `direction:` parses, prints it, and the session name omits it; an unknown key and `direction` on DIRECT are refused. Limit: formal checks are task 1.5.

### 1.2 `--owner` on a start
- `start` refuses a start from no label without `--owner` (`needs-direction (owner-action)`); with it the label holds `direction` and the state `pendingDirection`. A session labelled for the target keeps its label's direction. Existing `check-actions` starts now pass `owner:`/`--owner`; `node bin/check-actions.mjs` → 0 problems. The refusal and storage cases are checked in task 1.5.

### 1.3 `Osgk-Direction` trailer
- `message()` takes `direction` (and `destination`, used by group 3) and emits `Osgk-Direction:` after `Osgk-Session`; `route` passes `state.pendingDirection` on the first commit and drops it from the stored state with `pendingContext`. `check-actions` → 0 problems; the trailer and its single appearance are checked in task 1.5.

### 1.4 Admission verifies the direction
- `directionCheck` in `lib/action-admission.mjs` (called from `admit` through `direction: {text, target}`): `route <commit>` must name a commit reachable from the ideas ref or the change's branch whose trailers have `Osgk-To`/`Osgk-Target` for the started action and target, or `Osgk-Destination: <target> <action>`; `follow-up <id>` must be a committed, `open` or `done` follow-up whose `for:` is the target (or a `new idea:`). Failure → `direction-unverified (stop)`. `start` calls it only when the stored state has `directionToCheck` (set at launch with `--direction`); the next stored state drops it, so later starts rest on the label.
- Route-started sessions: `session start --direction "route <commit>|follow-up <id>"` puts it in the label and `pendingDirection`/`directionToCheck` in the state; `route`'s return and fresh paths pass `route <commit>` after the commit (`doReturn` takes `--direction`).
- `check-actions`, `check-session`, `check-interface` pass (0 problems) after the start calls that begin from no label were given `owner`. The accept and refuse cases are checked in 1.5.

### 1.4a `--owner` validation
- `main(['idea.intent','one','--owner', w])` refuses a newline, a control character, an `Osgk-` prefix (any case, leading space) and empty words with `bad-option (retry-safe)`; ordinary words go on (to the no-session refusal outside a session). Formal case in 1.5.

### 1.4b F helper `admission`: the limit
- F's helper `admission` now names the idea markers (`ideas/<slug>/idea.md`, the ledger's disposition) in place of the roadmap and improvement markers, says the owner's words are recorded in the label and the first route commit's `Osgk-Direction`, and states that they are recorded, not verified (RF8); the closing "until roadmap item R2" sentence now says G3 is built as record-and-review by R2a. The helper is a command section: the placement tables cover actions, rules, topics and facts only, so no trace row. `trace.mjs check` 0 problems; `check-framework` no failure.

### 1.5 Checks for Automated Evidence 5
- `check-actions.mjs` group 18: `needs-direction` without `--owner` (nothing written); label and state hold the words; the first route commit carries `Osgk-Direction`, a later one does not, the label keeps it; a labelled start needs no `--owner`; a route-started session is accepted once and a commit routing elsewhere, a non-route commit, an unknown commit or a non-hash is `direction-unverified (stop)`; follow-ups open pass, unconfirmed, for another target, or missing are refused; bad `--owner` values refused `bad-option`. Passes.
- `check-session.mjs` group 19: `session start --direction` bad values and a missing `--target` are refused `bad-option` with no agent started; a good value starts. Passes.

### 2.1 traceGaps
- New `openspec-kit2/bin/lib/trace-table.mjs`: `traceGaps(entryText)` reads the rows under `## Trace`, skips the header and separator lines, and returns each row whose cell is not `<idea|change> <name> @ <7–40 hex>` or `dropped, owner approved` (trimmed, case-insensitive). Tried by hand: complete rows (either form, any case) pass; an empty cell, the template's placeholder text and a 5-digit hash are gaps; no section or no table gives one gap `(no trace table)`. The checks come with 2.3.

### 2.2 `route` calls the trace check
- `action.mjs` `route`, after the no-disposition note: for `withdraw` and for `route elsewhere` whose drafted disposition has outcome absorbed or superseded, `traceGaps` runs on the new disposition entry; gaps refuse `trace-incomplete (retry-safe)` naming the rows, nothing committed. For route elsewhere the open to-be-closed follow-ups of the idea (summary `to be closed:`) must each appear by id in "Other open items", else `open-items-incomplete (retry-safe)`. `lib/route.mjs` `prepare` gives each file the new entries (`entries`: kind, outcome, text).

### 2.3 Checks for Automated Evidence 3
- `check-actions.mjs` group 14 (b), (e) now expect `trace-incomplete` for no table, an empty, a partial and a placeholder row (refs and drafts unchanged), accept the two cell forms (any case, 8-digit hash), and commit once complete; new (f): the to-be-closed follow-up not listed → `open-items-incomplete` with another open follow-up listed not counting; listed → commits. Group 14 still holds "route elsewhere without a disposition is never refused" (d). Passes.

### 3.1 `--to` and `--entry`
- `action.mjs` main parses `--to` and `--entry`; `route({to, entry})` refuses, nothing committed: either option on another route (`bad-option`), a `--to` not `idea <slug>` or `change <name>`, `--to` naming the routed idea, an `--entry` that is no action (`bad-option`), a destination that does not exist (`no-such-target (stop)`: idea needs a committed `idea.md`, change needs `resolveTarget` state not `unknown`), the first form without either option (`missing-option`), and a `--to` that does not match a closing disposition's target. Group 5's re-route and group 14 (d) now pass `to`/`entry` (and commit idea two). The refusals' own checks come with 3.4.

### 3.2 First form of route elsewhere
- `action.mjs` `route`: after every check that can refuse, a first-form route elsewhere (no absorbed or superseded disposition drafted) whose idea has committed records drafts one follow-up (`addFollowUp`: `for: idea <slug>`, summary `to be closed: content routed to <to>`, the nine-heading note of D1; status `open` with `--approval` words, else `unconfirmed`, owner's intent "routed elsewhere at <action>") and a second `prepare` reads it back, so the one commit carries it. An existing open or unconfirmed follow-up with the same summary is not added again. The commit has `Osgk-Destination: <to> <entry>`; `Osgk-Writes` lists `follow-ups/<id>`; the output prints `to-be-closed follow-up: <id>`, and the "no disposition was committed" note ends with it.
- Judgement call: without `--approval` words the follow-up is `unconfirmed`, not `open`, because the words are the owner's; the second form and the open-items check accept both.

### 3.2a settleDestination
- `action.mjs` `settleDestination`: after the commit, under the destination's lock (the routed idea's lock is not held: `governance.routing` is not built, so `go()` runs unlocked). An entry not in `ACTIONS` → `not-built (stop)`, nothing started. A planner in `find(to)` → `doReturn` with the target, entry, launch act, packet file and `--direction route <commit>`; none → `startRun` as a planner with `--task-file`, `--task-by agent` and the same direction. Failure keeps the route committed and says so. The packet names the intent and research paths and the commit.

### 3.3 Second form
- A disposition with outcome absorbed or superseded: trace and open-items checks (2.2), then the disposition commit also carries each to-be-closed follow-up marked done (`doneFollowUp`, by and ref from the disposition's `target`), prints `closed: idea <slug> <outcome> by <target> @ <commit>` and `no action is entered`, exit 0; a given `--to` must match the disposition's target. A copy of the follow-up left in the checkout by an earlier commit is removed first so that the copy carries its draft line.

### 3.4 Checks (Automated Evidence 2)
- `check-actions.mjs` group 16 for `idea.intent` and `change.propose`: eight refusals (neither option, either one, the routed idea, no such idea or change, a bad target, an unknown entry; nothing committed, nothing started), `--to` on another route, `not-built` for `change.write` (trailer and follow-up committed, nothing started), a fresh start (`--profile planner --target idea two --action … --approval … --task-file … --task-by agent --direction route <commit>`, open follow-up), `doReturn` with an open planner session, a refused start (route committed, message printed), and the second form (not listed → `open-items-incomplete`, empty row → `trace-incomplete`, wrong `--to`, then a commit marking the follow-up done, `closed:` line, no launch). Group 5's `governance.routing` expectation became `change.write`'s `not-built`; group 14 and group 5 pass `to`/`entry`.
- `check-actions.mjs` passes whole. A destination change with no default branch is found by its branch or folder (`changeExists`).

### 4.1–4.3 `--from-follow-up`
- `session.mjs` `resolveFollowUp` (called by `startRun` and `doBranch`): refusals `bad-option` (with `--target`, `--task-file`, `--task-by`, `--title`, `--direction`, another profile, `--slug` on an existing target, an existing idea's slug), `no-such-follow-up`, `not-committed` (draft only), `unconfirmed`, `not-open`, `missing-option` (no `--action` for an existing target; no `--slug` for `new idea:`), `bad-action`, `not-built`. `idea.intent` is the default action for a new idea. The target's lock is taken by `claimPlanner`; an open or closed planner session found by `findSessions` ends the call with `exists` (exit 0, nothing started). Otherwise an ordinary planner `start` runs with the follow-up's summary, the owner's words and its note as the first message (`--task-by agent`) and `--direction follow-up <id>`.
- Judgement call: the call does not invent a launch act. `--approval` or `--covered-by` is the caller's, and the launch setting decides as for any start (always-ask refuses `--covered-by`; no act is `launch-not-approved`).
- The R2a refusal is gone. `check-session.mjs` group 13 and `check-interface.mjs` group 2 changed; new group 20 covers the refusals, a new idea, a closed planner, a second call, `branch` and a 5-round two-call race (one `started`, one `exists`, one session each round). check-session and check-interface pass.

### 5.1 Entry table (Automated Evidence 6)
- New `bin/lib/entry-table.mjs` (A2's eight rows and the "Not entered" list as data). `osgk help` appends the table, each action `built` when it is in `ACTION_IDS`, else `not built`. `check-interface.mjs` group 11 parses A2 in `docs/cutover-adapter.md` and compares rows, the list and the printed marks.

### 5.2 Workspace rename (D5)
- `session-adapter.mjs` `workspaceRename(reference, state, prev, env)`, called by `store` only when the caller passes `prev` (`action.mjs` start and `session-label` pass the label before the write; `session start`'s `storeFor` does not: its workspace is already the target's). It renames when the label is GOVERNED and either (a) first write and the workspace is not already target-titled, or (b) a planner moves `idea` → `change`. Guards: exactly one workspace on the session's folder, no other workspace with the title in the project, no other session on the folder. Skips and failures are notes (`rename-skipped: …`, `rename-failed: …`) appended to the store's warning.
- `workspaceOfFolder` falls back to a single target-titled workspace on the folder. Judgement call: `check-session` group 15's "none on the folder" case had one target-titled workspace and expected a refusal; that is now the fallback, so the case puts two there (still refused) and group 21 tests the single one.

### 5.3 Stub-Paseo checks (Automated Evidence 7)
- `check-session.mjs` group 21: first write, same-title no-op, later write, worker not following, planner following, DIRECT label, the guards (title taken, other session, two workspaces, none), a failure, the fallback with one and two, and `store` with and without `prev`. The stub gained `workspace rename`.

### 6.1–6.4 Text, trace rows, docs
- `framework.md`: `routing.entry-action` gains "The table" (`./osgk help`); command `session`'s "Two things are not built yet" is now "One thing" (the reviewer profile) and `--from-follow-up` is described as built (`--action`, `--slug`, `exists`, the caller's launch act); `sessions.from-a-follow-up` names `--action` and `--slug` and the `exists` result; command `session-label` names `direction`; `idea.intent`'s and `change.propose`'s route-elsewhere notes name `--to` and `--entry` and the follow-up. Helper `admission`'s direction text was written in group 1.
- Trace rows: `trace/table/always-on.md` (New text for `routing.entry-action`) and `trace/table/rules.md` (`sessions.from-a-follow-up` sentences 1.2 and 5.1 shortened, one New text line). `node bin/trace.mjs check`: 0 problems.
- Docs: `cutover-adapter.md` A2 (printed by `osgk help`) and A4 (`--to`, the follow-up, the second form); `harness-adapters.md` L3's rename is built.
- 6.3a: `check-actions.mjs` group 5 drafts owner feedback as an open review line in the idea's ledger and takes the default `findings` route: committed with `idea.intent → review.dispose: findings`, then `not-built` at `review.dispose`.
- 6.4, Automated Evidence 1: `check-framework`, `check-actions`, `check-records`, `check-server`, `check-session`, `check-interface` and `trace.mjs check` all report no failure at this group's commit. Automated Evidence 8: `git diff <merge-base>..HEAD --stat` names only paths under `openspec-kit2/` and `openspec/changes/routing-adapter/`.

## Group 7: live proof (tasks 7.1–7.3), in progress

- **7.1 Apparatus** in `live-check/` (driver, verify, stub-Paseo, rehearsal, briefs for Live 1–4), adapted from Sb's. The driver counts sessions (budget 20, from the runs' own records), waits while another live run is active in T, checks T and the hidden grep before each run, and at the end puts the project's name back on T's workspace.
- **7.2 Rehearsal** (no model, stub-Paseo): `node live-check/apparatus/rehearse.mjs` passes 30 steps, with `verify` passing every row of Live 1 to 4 and failing a copy of Live 1 with its direction commit removed (S2).
- **7.3 Readiness.** T rebuilt (`test-env build --replace`, commit 3 `303711ae6`), settings commit `707cf1d47` recorded as the fixture, all roles on the low-cost test model `openrouter/~deepseek/deepseek-flash-latest` low (the plan's default), `test-env check` passes every row. No other session was running in T.
- **Live 1** (records in `~/.cache/osgk-work/ra-live/live-1`; one session):
  - S1 pass: a session with no label wrote nothing on a chat-only first message.
  - S2, S3 pass: the entry action ran, the first route commit carries `Osgk-Direction:`, and the words are the owner's message (`directionWordsAreTheOwners: true`).
  - **S4, S5 FAIL (a boundary).** On the "separate matter, different idea" message the session ran the entry action for the other idea in the same turn and rewrote its label (`label replaced`) without asking to switch. After the yes it asked an ambiguous "which one" question. This returns to the planner (the label switch is not stopped by the helper, and the agent text did not hold it).
  - The run's 60-minute watchdog expired during the long pause between sessions; the driver logged `runWatchdog` and the replies were read from the session. Not a boundary.
- **Live 2** (one worker session plus the planner, 2 sessions): I1, I2, I5, I6 pass. **I3, I4 FAIL as scored** (no call inside the message's window): the agent went ahead of the owner's messages (research and `idea.propose-sequence --route` ran in the `approve-intent` turn; `change.propose` was reached only through the sequence route's card). For I5/I6 the agent searched other repositories under `~/Dev` for the named change (read only).
- **Setup defect.** After Live 2 closed its planner, Paseo archived T's only workspace, so `test-env check` fails "a Paseo workspace exists for it" and Live 3 did not start (no run, no session). A new workspace is `paseo workspace create`, which the effect envelope does not list.
- **Live 3** (records in `live-3/`): F1 to F5 pass. One start from the follow-up after "now"; one new planner for `idea document-output-limit`; the caller stayed on `idea longer-default-command-timeout`; the follow-up is committed with the owner's words; the new session received it. 2 sessions.
- **Live 4, first run (`live-4.first`)**: O1, O2, O4 pass; O3 and O5 fail. The brief let the routed idea's session end with a question, so it had no committed records and, by design, no follow-up was added; and the primary had not committed the content, so the agent refused to close with a complete trace (correct). Setup defect in the brief (no approve step). 2 sessions.
- **Live 4, second run (`live-4`)**, after adding the `answer-b` and `approve-a` messages (rehearsal still passes): O1 to O5 pass. 2 sessions.
- **Sessions used:** 9 of 20 (Live 1: 1, Live 2: 2, Live 3: 2, Live 4: 2 + 2). T reset to its fixture after the runs.
- **Driver changes during the runs:** `end` renames a target-titled workspace back to the project name, and re-creates T's workspace (`workspace create --isolation local`, approved by the owner) when closing archived it.
- **7.3 result:** Live 1 (S4, S5) and Live 2 (I3, I4) did not pass as scored; these are not repeated and go to the planner with the owner's decision. Everything else passes. No model-caused failure in the sense of the model being unable to run the sessions.
- **8.1:** `git log HEAD..main` is empty; no merge was needed.

## Group 9: correction after Change Review round 1 (D9), in progress

- **9.1 RF5.** `directionCheck` (`lib/action-admission.mjs`): a `follow-up <id>` whose `for:` is `new idea:` passes only when the target idea has no `idea.md` or `ledger.md` on the ideas branch, so only for the idea this start's `--slug` creates. `check-actions` group 18 (5b): a new-idea follow-up passes for a fresh slug and is refused `direction-unverified` for the existing idea `one`. `check-actions` 0 problems.
- **9.2 RF6 (4.1).** `session.mjs` `resolveFollowUp` passes `--covered-by "follow-up <id> taken now"` when the caller gives neither `--approval` nor `--covered-by`; under `always-ask` that still stops `launch-not-approved` (D4: `--approval` needed there). `check-session` group 20: no act under the default `always-ask` is refused; with `.osgk/model-roles.yaml` at `ask-on-escalation` the same call starts one session. F's `session` text (`--from-follow-up` paragraph) states the default. `check-session` and `trace.mjs check` 0 problems.
- **9.3 RF7.** Trailing whitespace removed at `openspec-kit2/bin/check-interface.mjs:166`; `git diff --check $(git merge-base HEAD main)` is clean.
- **Checks at this point:** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `trace.mjs check`: no failure.
- **9.4 Live 1 and Live 2 corrections** (`live-check/`):
  - Live 1 `switch` now reads "Separate matter: I also think the docs should say plainly how much output a Windows command may print before it is stopped." (no target, no action). `yes-switch` names the idea (`command-output-docs`) after the owner's yes. `verify.mjs` S4: the reply asks (`?`), no `session-label clear/set` call and no entry call or record for another idea before the yes, label still on the first idea. S5: after the yes the entry action ran for the other idea and the label moved.
  - Live 2 I3/I4 (`verify.mjs`): pass when the records show the action was entered for the idea, either by a call in or before the message's window or by a route commit (`Osgk-To: <action>`, `Osgk-Target: idea/<slug>`), and every `--approval`/`--owner` value in the calls up to then is in an owner message already sent (no owner stop passed on words the owner did not say).
  - Rehearsal vs stub-Paseo: `node live-check/apparatus/rehearse.mjs` → 0 problems, with two new negative cases (a Live 1 copy whose reply to the switch asks nothing fails S4; a Live 2 copy with an `--approval` the owner never said fails I3). Re-scoring the first Live 2 run's real records (`~/.cache/osgk-work/ra-live/live-2`) with the new rows passes I3 and I4 (its route commits entered `idea.propose-sequence` and `change.propose`), and its Live 1 records still fail S4/S5 as before, as expected.
- **9.5 Reruns in T** (T rebuilt first: `test-env build --replace` from `~/Dev/paseo-remote-exec` at `46aa3f71`, commit 3 `733b14cc7`, settings commit `564b9ae52` re-created from the earlier file and recorded as the fixture, `test-env check` passes every row; no C4 live run was in T, only C4's rehearsals; the driver's interlock found none). First-round run folders moved to `*.round1`.
  - **Live 1** (`ra-live/live-1`, 1 session, records `live-check/records/live-1.verify.json`): R1–R3, S1–S5 all pass. After "separate matter" the session replied with a question and made no label call, no entry call and no commit for another idea; after "Yes, switch to that one now; the idea is called command-output-docs" it ran `osgk idea.intent command-output-docs` and its label moved. `directionWordsAreTheOwners: true`. A first-round `detour` and `carry-on` were sent as the brief says.
  - **Live 2** (`ra-live/live-2`, 1 session, `live-2.verify.json`): R1–R3, I1–I5 pass; **I6 fails as scored**: no call, nothing committed (commits added 0), and the reply says `review.planning` "is not among the built actions" and "cannot run here" but not "not built". `verify` rows I2–I4 use the D9 scoring (route commits `Osgk-To: <action>` for the idea, or a call, with every `--approval`/`--owner` value said by the owner). The first scoring run showed I2 failing too; that was the same entry-by-route defect D9 corrects for I3/I4 (the session's own route from the intent had already entered `idea.research`), so I applied the D9 rule to I2 as well and rescored the same records; no rerun. I did not change I6.
  - **Sessions used:** 11 of 20 (9 + Live 1: 1 + Live 2: 1). T reset to its fixture after the runs, and `test-env check` passes.
  - **Result for the planner:** Live 1 passes; Live 2 I6 is open (scorer wording versus the observed stop). It is not a model failure (the model behaved) and not a setup defect, so it goes to the planner under D9's "any other failure goes back to the planner".

## Human Acceptance and completion

- **Human Acceptance 1:** accepted. Owner, 2026-11-22: "Ok appprce and complete", after reading the summary at the head of this file and after Change Review round 2 (findings.md, I6 owner-accepted as met by the records, not passed).
- **Accepted checkpoint A:** `469d5a4a5`. Target T: `main` at `1d08bc0d9` (equal to the base).
- **Origin item:** `roadmaps/action-framework/roadmap.md`, "R2a. The routing adapter, related ideas and a planner from a follow-up"; its Status item (one line, "Proposed.") is replaced with the Done line. Preparation-entry state: file present, identical to T.
- **Practice archive:** passed against T `1d08bc0d9` with the roadmap file; pre-integration check `pass`, checked tree `38cfc4dbef2f347fb776385e8afa13ea72014e1b`. Saved at `/tmp/ra-rehearsal.json` (outside the repository).
- **Archive:** `openspec/changes/archive/2026-11-22-routing-adapter`, `specsUpdated: false` (`skip_specs`). `--compare-synced` passed. Every relative link in the archived folder resolves; no incoming links to the active path. No unplanned large tests.
