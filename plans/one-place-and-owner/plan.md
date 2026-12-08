# Plan: one-place-and-owner

Items: work-has-one-place-and-owner
Risk: middle: every change will start through the new hand-on at the yes and the new end of a change; a fault shows at the first request and a revert undoes it, and a no still removes a bare branch
Openness: middle: the item fixes what is wanted; the start, the stop on the old session and the end of a change each had a few workable ways, now chosen
Reach: high: eleven parts change: hand, action, target, launch, complete, settings, the command, two cards, three rules and the docs, used by every session

## Executive summary
- The session you talk to in the main workspace is a main session, named `main · <topic>`. It takes your request, has a research worker gather the facts and shows you the item; it does not write the plan.
- At your yes to what is wanted, the kit makes the change's branch, folder and workspace and starts one planner there, named `planning · <change>`, on the profile the ratings call for. That planner owns the change to its end, and you hear from it in that workspace. The main session says where the planner is and writes nothing more for that change; the kit refuses it if it tries.
- Telling a main session to work on an item that is already wanted starts the planner the same way. "Approve and stop" starts nothing.
- The planner is its own session, not a child of the main session, so its asks do not ping the main session and closing the main session does not touch it. Its workers stay its children in the change's workspace.
- When a change ends, its workers are closed and its folder removed; the planner is renamed `done · <change>` (on acceptance) and stays, with its workspace, for you to read and close. Closing the workspace from inside would cut the planner off mid-reply (tried live).
- An item and its plan are no longer approved in one stop: the item is approved in the main session, the plan by the planner.
- Only one small edit whose lines or files you name is done by the main session itself.
- A session that plans reads at most three files itself before research (a project may set another number), gives the first look without reading code, and hands the rest to a research worker. Nothing counts this; the card states the limit.
- Left out: a strategy role, an inbox, escalation, moving a running session, counting what a session read, a notice to the main session when a change ends.

## Parts affected
- `govkit/bin/lib/hand.mjs`: the planning hand-on makes the change's branch, folder and workspace when they are missing, starts the planner there as its own session with a first message written from the records, and records which session handed it on · used by: the intent route, the main session's start of a wanted item, a mid-change hand-on.
- `govkit/bin/lib/action.mjs`: `intent approved and planning` starts the planner instead of carrying on in the same session; the one-stop path for one small item goes; `open` at the plan's yes uses the folder that already exists; `start planning` in the main checkout names the caller `main · <change>`; a route, record or open for a change is refused from the session that handed it on · used by: every planning action.
- `govkit/bin/lib/target.mjs`: a change whose branch exists with no approved plan is still at the plan's Meaning, and its drafts are read from its folder · used by: every command that asks where a change stands.
- `govkit/bin/lib/launch.mjs`: the names `main · …` and `done · …`, and starting the planner as an independent session in the change's workspace · used by: hand, start, completion.
- `govkit/bin/lib/complete.mjs`: acceptance renames the planner `done · <change>`; acceptance and withdraw close the workers, move the planner's shell out of the folder, remove the folder, and leave the planner's workspace unarchived · used by: completion and the `withdrawn` route.
- `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`: a project setting for the number of files a planning session reads itself (default three), printed on the planning card · used by: start planning.
- `govkit/bin/govkit.mjs`: a small command with which an agent names its main session by topic (`govkit name <keyword>`), host-neutral · used by: main sessions.
- `govkit/cards/planning.md`, `govkit/cards/completion.md`: who does what (main session: request, research, item, hand-on; planner: plan to the end), the yes that starts the planner, the reading limit and a first look without code, the one-stop text removed · used by: every planning and completion session.
- `govkit/rules/always.md`, `govkit/rules/ratings.md`, `govkit/rules/research.md`, `AGENTS.md` (its rendered static block): rule 6 says main session and one planner; "Who runs on what" says one planner writes the plan; the research rule says the reading limit · used by: every session.
- `govkit/docs/hand-over.md`, `govkit/design.md`, `govkit/needs.md`, `govkit/trace.md`: the hand-on at the yes, workspaces from the yes, the names; the trace rows for the changed requirements · used by: readers of the kit.
- `tests/govkit/`: tests of the hand-on at the yes, the refusal of the old session, the stage of a branch with no approved plan, the names, the withdraw removal and the reading setting · used by: the check before a merge.
- Evidence read: the research report on this change (the code paths, the live Paseo trials and the planners' reading in the last ten changes: a median of 18 repository files before the first reply or research hand-over, 7 of 9 over three); research entries 30, 40 and 42 on Paseo.

## Actions that need a yes
- none: no Windows host, no install, no push outside the publishing setting, nothing in another project. Live trials run only on throwaway sessions in one hidden workspace and are removed after.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Intake | main session | takes the request, has research done, shows the item, asks; at the yes the kit starts the planner and the main session steps back |
| Folder and workspace | the yes to what is wanted | made then (today: at the plan's yes); withdraw removes them while nothing is saved there |
| Planner | change's workspace | its own session, named `planning · <change>`, on the ratings' profile, first message from the records |
| Old session | after the hand-on | its routes, records and `open` for that change are refused, naming the planner |
| Names | main checkout; change; acceptance | `main · <topic>` (kit while scoping, else the agent with `govkit name`); `<role> · <change>`; `done · <change>` |
| Reading | planning card, research rule | at most three files (project setting) before research; first look without code |

## Simpler alternatives considered
- Keep the hand-on as today, started by hand with a brief: the planner would still sit in the main workspace until the plan's yes, so a change would keep two places.
- Say "the old session writes nothing more" only in the rules, as today: nothing stops a session that forgets, and the research found nothing that does.
- Make the change's folder only at the plan's yes and start the planner in the main workspace: the planner cannot be moved later (tried live), so it would never sit with its workers.

## Decisions

### When the folder and workspace are made, and how a no removes them
- **Choice:** the same command that starts the planner makes the branch, folder and workspace, at the yes to what is wanted or when a main session is told to work on a wanted item. Nothing is committed on the branch until the plan's yes; a withdraw before it removes branch, folder, drafts and workspace, as the `withdrawn` route does today when nothing is committed.
- **Why:** the item asks for a folder from that moment, and a session can only be started where it belongs.
- **Rejected:** a separate command run by the main session before the hand-on: one more step to forget.

### The planner is its own session
- **Choice:** started independent of the main session, as the hand-on does today; its own workers are its children in the change's workspace.
- **Why:** the item says nothing goes back to the main session, and a child started with the finish notice sends its notice there; a child in another workspace is listed like any session anyway (tried live), so being a child adds nothing you would see.
- **Rejected:** a child of the main session: notices to a session that no longer owns the change, and archiving the main session unparents it anyway (tried live).

### The old session is stopped by the kit
- **Choice:** the hand-on records the session that made it; a route, a record submit or `open` for that change from that session is refused and names the planner. A new session taking over a lost planner is not affected.
- **Why:** today only the rule text holds it back.
- **Rejected:** text only, as today; archiving the main session (it carries other topics).

### The planner's first message
- **Choice:** written by the kit from the records: the change, the approved item, and "run `govkit next <change>`". The `--brief` stays for a hand-on in the middle of a change.
- **Why:** the planner works from the approved records (always-on rule 2), and a written brief can drift from them.
- **Rejected:** a brief written by the main session at every yes.

### The reading limit
- **Choice:** stated on the planning card and in the research rule, with the number printed from a project setting (default three); the first look is given without reading code. Nothing counts it.
- **Why:** the item leaves counting out; the planners read a median of 18 files today, so the text has to say the number.
- **Rejected:** counting reads afterwards in `govkit measure`: left out by the item, can be a follow-up.

### The end of a change
- **Choice:** on acceptance or withdraw the kit closes the workers, removes the folder and the branch as today, renames the planner `done · <change>` on acceptance, and leaves the planner and its workspace for you to close. The existing requirement on closing finished sessions is reworded to say so.
- **Why:** closing the workspace closes the planner with it, mid-reply (tried live); leaving both open keeps the planner readable, as the requirement already wants for the planner.
- **Rejected:** closing the workspace last (the planner is cut off and its last reply lost); keeping the folder until you close the planner (a folder with no branch left behind); putting the planner's workspace on the main folder (the item wants the change's own folder).

### The names
- **Choice:** `start planning` in the main checkout names the caller `main · <change>`; otherwise the agent names its main session with `govkit name <keyword>`; workers and the planner are named at their start; completion renames the planner `done · <change>`. Hosts without names skip it.
- **Why:** a kit command works on any host, where Paseo's own rename would tie the card to Paseo.
- **Rejected:** the agent calling the host's rename itself.

## Risks and assumptions
- Assumes: Paseo cannot move a running session to another workspace (checked: tried live and read from its source, research on this change).
- Assumes: a session can be started in a workspace made on a fresh worktree, and named from inside and outside (checked: tried live, research on this change).
- Assumes: the change `one-readable-timer` makes workers show in the app's list of what is running; this plan relies on it and does not do it; that change is in progress (not checked)
- Assumes: closing a workspace closes every session in it at once, mid-turn too, while removing a folder leaves its session open and readable (checked: tried live, research on this change).
- Risk: after its folder is removed, the `done` planner cannot run another turn (tried live) → it is there to read; the final report is given in the turn that removes the folder, which is not cut.
- Risk: a closed change's workspace stays listed until you close it → it is named `done · <change>`, one click closes both.
- Risk: a fault in the new stage reading leaves a change's branch or folder behind, or a command treats the change as open too early → the withdraw path that removes a bare branch is reused and tested; a leftover branch with no commits is harmless and named by the route.
- Risk: the main session ignores the refusal and edits files by hand → the refusal names the planner, and the delivery review sees edits outside the plan.
- Risk: simple work is asked twice (the item, then the plan) until `simple-work-approved-by-its-item` lands → that item is next in line.
- Risk: this change and `one-readable-timer` both change the hand-over code → whichever merges second takes the other's code first.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| work-has-one-place-and-owner | A session is named by its role and what it works on | A main session | The session you talk to in the main workspace is called `main · <topic>`; while it scopes a change the topic is that change | owner |
| work-has-one-place-and-owner | A session is named by its role and what it works on | A session of a change | Every session of a change is called by its role, then the change, such as `planning · <change>` or `research · <change>` | owner |
| work-has-one-place-and-owner | A session is named by its role and what it works on | A finished change | After you accept a change, its planner is called `done · <change>` | owner |
| work-has-one-place-and-owner | A session is named by its role and what it works on | A host without session names | Where the host cannot name sessions, the work goes on and nothing is named | proof |
| work-has-one-place-and-owner | A change's sessions sit in the change's own workspace | The planner of a change | The planner of a change sits in a workspace named for the change, on the change's own folder | owner |
| work-has-one-place-and-owner | A change's sessions sit in the change's own workspace | A worker of a change | The workers of a change sit in the same workspace as its planner | owner |
| work-has-one-place-and-owner | A change's sessions sit in the change's own workspace | Research before the change exists | Research the main session asks for before your yes sits beside the main session, and no workspace is made for it | proof |
| work-has-one-place-and-owner | A change's sessions sit in the change's own workspace | A host without workspaces | Where the host has no workspaces, sessions start as today and the command says no workspace was made | proof |
| work-has-one-place-and-owner | One session owns a piece of work at a time | The owner approves what is wanted and says to plan now | At your yes the main session names the new planner and where it is, and writes nothing more for that change | owner |
| work-has-one-place-and-owner | One session owns a piece of work at a time | The owner approves and stops | After "approve and stop" no planner, folder or workspace appears, and the item stays wanted | proof |
| work-has-one-place-and-owner | One session owns a piece of work at a time | An item that is already wanted | When you tell a main session to work on a wanted item, its planner is started at once, as at a yes | owner |
| work-has-one-place-and-owner | One session owns a piece of work at a time | Simple work | Simple work gets its own planner on the cheaper profile, started the same way, which carries it to its end | proof |
| work-has-one-place-and-owner | One session owns a piece of work at a time | The smallest work | A one-line fix you name exactly is done by the session you asked, with no planner started | proof |
| work-has-one-place-and-owner | One session owns a piece of work at a time | A host that cannot start a session | Where the host cannot start a session, the session you talk to plans the change, as today | proof |
| work-has-one-place-and-owner | A finished session is closed | A result is filed | Unchanged | proof |
| work-has-one-place-and-owner | A finished session is closed | A failed worker | Unchanged | proof |
| work-has-one-place-and-owner | A finished session is closed | A change ends | After a change ends, its workers are gone, its folder is removed, and its planner and workspace stay until you close them | owner |
| work-has-one-place-and-owner | The ratings pick each role's profile | The profiles | Unchanged: six profiles you can set | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | Intake | Unchanged: the session that takes a request is told the intake profile and gives the first look | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | The planner | Unchanged: the planner's profile follows the ratings | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | One planner | The main session writes the item; the plan is written by the one planner started for the change, which owns it to the end | owner |
| work-has-one-place-and-owner | The ratings pick each role's profile | A session on a weaker profile | Unchanged: a session weaker than the work needs stops and asks you | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | Where a session stands | Unchanged | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | Changing the session's model | Unchanged | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | A session on a stronger profile | Unchanged | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | The plan's reviewer | Unchanged | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | The check of the delivery | Unchanged | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | A task | Unchanged | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | The owner's own choice | Unchanged: a model you name for the planner is used when it is started | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | Which profile applies | Unchanged | proof |
| work-has-one-place-and-owner | Planning stops only where a decision is needed | A clear request | Unchanged | proof |
| work-has-one-place-and-owner | Planning stops only where a decision is needed | An unclear request | Unchanged | proof |
| work-has-one-place-and-owner | Planning stops only where a decision is needed | Approve and plan now | "Approve and plan now" starts the change's planner at once, with no second ask to begin | owner |
| work-has-one-place-and-owner | A change's work is kept on its own branch | The owner approves the plan | Unchanged: the plan and its work are committed on the change's branch from your yes to the plan | proof |
| work-has-one-place-and-owner | A change's work is kept on its own branch | A planner is started before the plan is approved | The change's folder and workspace exist from your yes to what is wanted; nothing is saved there before you approve the plan, and a withdraw removes them | proof |
| work-has-one-place-and-owner | A session that plans reads little of the repository itself | Facts are needed | Planning sessions send fact-finding to a research worker and work from its report | owner |
| work-has-one-place-and-owner | A session that plans reads little of the repository itself | The limit | A planning session reads at most three files itself before research (or the number the project sets); the card says the number | proof |
| work-has-one-place-and-owner | A session that plans reads little of the repository itself | The first look | The first-look ratings come before any code is read | owner |
| work-has-one-place-and-owner | A session that plans reads little of the repository itself | Research that needs judgment | Where only the planner can judge, it answers itself and its note says why | proof |
| work-has-one-place-and-owner | A session that plans reads little of the repository itself | Too small to hand on | Reading within the limit that is cheaper than a hand-over is done without a worker | proof |

## Not included
- A strategy role, an inbox of what waits for you, and escalation from a planner to a main session (kept as the open follow-up for the strategy work).
- Showing workers in the app's list of what is running, and one readable timer per worker: the change `one-readable-timer` does that.
- Moving a running session between workspaces; a limit on how many main sessions are open.
- A notice to the main session when a change is merged.
- Counting what a session read before it handed research on.
- Approving simple work by its item alone: the item `simple-work-approved-by-its-item`, which depends on this one. Until it lands, simple work is asked twice.
- A scratch run that leaves nothing behind (the item `scratch-runs-leave-nothing`); new host adapters.

## Research relied on
- `#43` (question) and its report `#45`: today's code (only `open` makes the folder and workspace, at the plan's yes; a handed-on planner lands in the caller's workspace before that; nothing stops the old session; no `main`/`done` names; nothing counts reading), Paseo cannot move a session (tried), a child in another workspace is listed like any session (tried), and planners read a median of 18 files before research.
- `#44` (question) and its report `#46`: closing a workspace closes the sessions in it mid-turn; a removed folder leaves its session readable but unable to run a turn.
- `#42`: the finish notice and how children are shown and archived.

## Tasks

### Tests
- The change's place at the yes: after `intent approved and planning` the branch, folder and workspace exist and nothing is committed on the branch; a withdraw before the plan's yes removes them; `open` at the plan's yes reuses them · a fault in the new stage reading would treat the change as open too early or leave a branch behind · an in-process test on a temporary repository with a stubbed launcher, as `open.test.mjs` already does · task 1.
- The planner is started at the yes: one independent session titled `planning · <change>` in the change's workspace, on the ratings' profile, first message composed from the records, the handing session recorded; on a host that cannot start a session the route carries on in the same session as today · the route could stop starting it, or start it as a child or in the main workspace · a stubbed-launcher test beside the existing hand-on tests in `hand-packets.test.mjs` · task 2.
- An already-wanted item: the main session's hand-on for a wanted item makes the place and starts the planner the same way · same risk, second entry point · same test family · task 2.
- The old session is refused: a route, a record submit, `open` and a hand-over for the change from the session that handed it on are refused naming the planner; another session is not · a regression would let two sessions write one change · a test with the session variable set, beside the hand-on tests · task 3.
- One stop removed: an intent with one small item gets its own ask and no combined intent-and-plan ask · the combined path could survive in the check · change the existing pins in `check-route.test.mjs` and `action-corrections.test.mjs` rather than add new ones · task 4.
- The end of a change: on acceptance and withdraw the workers are closed, the folder removed, the planner's workspace left unarchived, and on acceptance the planner renamed `done · <change>` · the planner could be closed mid-reply (tried live) · the stubbed-launcher tests in `hand-end.test.mjs` and `launch.test.mjs` · task 5.
- Names: `start planning` in the main checkout names the caller `main · <change>`; `govkit name <keyword>` names it `main · <keyword>` and says so on a host without names · a regression would name the main session `planning ·` again · `launch.test.mjs` and `convenience.test.mjs` · task 6.
- The reading limit: the setting is read with a default of three, a bad value is refused, and the planning card prints the number · a typo in the key would be silently ignored · `models.test.mjs`, beside the intake setting's tests · task 7.
- No test for the texts of cards, rules and documents: their wording is checked by the reviews, and the rendered static block of `AGENTS.md` is already pinned by `render.test.mjs`, which task 8 keeps current.
- The project's check (`node --test tests/govkit/*.test.mjs`, about 230 s, over its 180 s target): the new cases go into existing files and replace the cases they change; no new file.

### Documentation
- `govkit/docs/hand-over.md` · readers of the kit · context that shaped the code · the planner is started at the yes in the change's workspace, the old session is refused, the end leaves the planner and its workspace · task 9.
- `govkit/design.md` · readers of the kit · context · main session and one planner per change; the reading limit and why it is not counted · task 9.
- `govkit/needs.md`, `govkit/trace.md` · readers of the kit · context · what the cards ask of the new commands, and the rows for the changed requirements · task 9.
- `AGENTS.md` (the "What is where" list of commands) · agents in this repository · users · the new command `name` · task 9.

### 1. The change's place is made at the yes to what is wanted
Realizes: A change's work is kept on its own branch; A change's sessions sit in the change's own workspace
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/target.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/batch3b.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/action.mjs`: the making of the branch, folder, drafts move and workspace is one function apart from `openRun`, callable before a plan exists; `openRun` at the plan's yes uses the place when it already exists and makes it otherwise.
- 1.2 `govkit/bin/lib/target.mjs`: a change whose branch exists with no own commits and no recorded plan approval stands at the plan's Meaning, its start record and drafts read from its folder; every caller that tells intent from open by the branch reads this.
- 1.3 `govkit/bin/lib/action.mjs`: the `withdrawn` route before the plan's yes removes the branch, folder, drafts and workspace, and records the owner's words on the records branch.
- 1.4 `tests/govkit/open.test.mjs`: the place exists after the function runs, with nothing committed on the branch; `open` reuses it; withdraw removes it.
Proof: `node --test tests/govkit/open.test.mjs` passes.
Where: a worker

### 2. The planner is started at the yes
Realizes: One session owns a piece of work at a time; The ratings pick each role's profile; Planning stops only where a decision is needed; A change's sessions sit in the change's own workspace
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/models.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-shared.mjs`
Actions: none
- 2.1 `govkit/bin/lib/hand.mjs`: the planning hand-on makes the change's place when it is missing (task 1), starts the planner as an independent session titled `planning · <change>` in the change's workspace on the profile the ratings call for, with a first message composed from the records when no brief is given, and records the session that handed it on.
- 2.2 `govkit/bin/lib/hand.mjs`: a hand-on for an item that is already wanted (`--items <id>`) from a session with no change open does the same.
- 2.3 `govkit/bin/lib/action.mjs`: the route `intent approved and planning` starts the planner through 2.1 and prints its name and workspace; where the host cannot start a session it carries on in the same session as today and says so; `intent approved` starts nothing.
- 2.4 `tests/govkit/hand-packets.test.mjs`: the scenarios of the Tests section for this task, replacing the pins that the caller carries on.
Proof: `node --test tests/govkit/hand-packets.test.mjs` passes.
Where: a worker
Profile: normal-planner: the start joins three commands and the host fallback, which needs judgment.

### 3. The session that handed a change on is refused
Realizes: One session owns a piece of work at a time
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/session.mjs`, `tests/govkit/hand-packets.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/hand.mjs`: one check says whether the calling session is the one that handed the change's planning on, read from the hand-over's record in the primary checkout or the folder.
- 3.2 `govkit/bin/lib/action.mjs`: a route and `open` for the change from that session are refused, naming the planner and its workspace; a session whose identity cannot be read is not refused.
- 3.3 `govkit/bin/lib/record-cmd.mjs`: `record submit` for the change from that session is refused the same way.
- 3.4 `tests/govkit/hand-packets.test.mjs`: refused from the handing session, allowed from the planner and from a third session.
Proof: `node --test tests/govkit/hand-packets.test.mjs` passes.
Where: a worker

### 4. An item and its plan are no longer approved in one stop
Realizes: Planning stops only where a decision is needed; The ratings pick each role's profile
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/action-corrections.test.mjs`
Actions: none
- 4.1 `govkit/bin/lib/action.mjs`: the combined intent-and-plan ask and the `plan written` that records both approvals are gone; a new or changed item is always asked on its own at the intent stop.
- 4.2 `govkit/bin/lib/plan.mjs`: the composed text for the combined ask is gone; the simple ask is the plan's own.
- 4.3 `tests/govkit/check-route.test.mjs`: the pins of the one-stop path are changed to the separate asks.
- 4.4 `tests/govkit/action-corrections.test.mjs`: the same.
Proof: `node --test tests/govkit/check-route.test.mjs tests/govkit/action-corrections.test.mjs` passes.
Where: a worker

### 5. The end of a change keeps the planner
Realizes: A session is named by its role and what it works on; One session owns a piece of work at a time; A finished session is closed
Read: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/launch.test.mjs`
Actions: none
- 5.1 `govkit/bin/lib/launch.mjs`: archiving a change's workspaces leaves out the workspace that holds the change's planner.
- 5.2 `govkit/bin/lib/complete.mjs`: acceptance closes the workers, moves out of the folder before removing it, leaves the planner's workspace, renames the planner `done · <change>` and says, after the report, that the planner and its workspace stay for the owner to close.
- 5.3 `govkit/bin/lib/action.mjs`: withdraw does the same without the rename.
- 5.4 `tests/govkit/hand-end.test.mjs`: the scenarios of the Tests section for this task.
Proof: `node --test tests/govkit/hand-end.test.mjs tests/govkit/launch.test.mjs` passes.
Where: a worker

### 6. Main sessions are named by topic
Realizes: A session is named by its role and what it works on
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/convenience.test.mjs`
Actions: none
- 6.1 `govkit/bin/lib/action.mjs`: `start planning` run in the main checkout names the caller `main · <change>`; in a change's folder the planner keeps `planning · <change>`.
- 6.2 `govkit/bin/govkit.mjs`: a command `name <keyword>` names the calling session `main · <keyword>`, is in the help and usage, and says so when the host cannot name sessions.
- 6.3 `govkit/bin/lib/launch.mjs`: the rename leaves worker, planning and done titles alone when it names a main session.
- 6.4 `tests/govkit/launch.test.mjs`: the names of 6.1 and 6.3.
- 6.5 `tests/govkit/convenience.test.mjs`: the command of 6.2.
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit/convenience.test.mjs` passes.
Where: a worker
Profile: cheap-executor: small mechanical work whose proof a command runs.

### 7. The reading limit is a project setting printed on the card
Realizes: A session that plans reads little of the repository itself
Read: `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/inputs.mjs`, `tests/govkit/models.test.mjs`
Actions: none
- 7.1 `govkit/bin/lib/config.mjs`: a key for the number of files a planning session reads itself, a whole number of at least zero, default three; any other value is refused.
- 7.2 `govkit/bin/lib/models.mjs`: the planning card's Profile block prints the limit with its number and where it came from.
- 7.3 `tests/govkit/models.test.mjs`: default, set value, refused value, printed line.
Proof: `node --test tests/govkit/models.test.mjs` passes.
Where: a worker
Profile: cheap-executor: small mechanical work whose proof a command runs.

### 8. The cards and rules say main session, one planner, and the limit
Realizes: One session owns a piece of work at a time; The ratings pick each role's profile; A session that plans reads little of the repository itself; Planning stops only where a decision is needed; A session is named by its role and what it works on
Read: `govkit/cards/planning.md`, `govkit/cards/completion.md`, `govkit/rules/always.md`, `govkit/rules/ratings.md`, `govkit/rules/research.md`, `AGENTS.md`, `govkit/docs/placement.md`, `tests/govkit/render.test.mjs`
Actions: none
- 8.1 `govkit/cards/planning.md`: a main session takes the request, has research done, writes and asks the intent, and at the yes the kit starts the planner, after which it writes nothing more for the change; the planner works from the records; the one-stop text is gone; the first look is given without reading code; the research step states the reading limit by the printed number, with its two exceptions.
- 8.2 `govkit/cards/completion.md`: at the end the planner is named `done` and stays with its workspace for the owner to close.
- 8.3 `govkit/rules/always.md`: rule 6 says a main session owns a request until the yes and one planner owns the change from then on, and the smallest bounded edit stays with the main session.
- 8.4 `govkit/rules/ratings.md`: "Who runs on what" says one planner, started at the yes, writes the plan.
- 8.5 `govkit/rules/research.md`: the limit on a planning session's own reading before research.
- 8.6 `AGENTS.md`: the static block is rendered again from the rules.
Proof: `node govkit/bin/check-cards.mjs && node --test tests/govkit/render.test.mjs` passes.
Where: a worker
Profile: strong-architect: it writes cards and rules, which the project gives to the strong architect.

### 9. The documents follow
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time; A session is named by its role and what it works on
Read: `govkit/docs/hand-over.md`, `govkit/design.md`, `govkit/needs.md`, `govkit/trace.md`, `AGENTS.md`
Actions: none
- 9.1 `govkit/docs/hand-over.md`: the planner started at the yes in the change's workspace, the refusal of the old session, the end that keeps the planner, the names.
- 9.2 `govkit/design.md`: main session and one planner per change; the reading limit and why it is not counted.
- 9.3 `govkit/needs.md`: what the cards ask of the hand-on at the yes, the refusal and `name`.
- 9.4 `govkit/trace.md`: rows for the requirements added and changed.
- 9.5 `AGENTS.md`: `name` in the list of commands under "What is where".
Proof: `grep -c "done · " govkit/docs/hand-over.md` prints a number above 0.
Where: a worker
Profile: strong-architect: it writes the kit's documents.
