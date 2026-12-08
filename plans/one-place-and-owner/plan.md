# Plan: one-place-and-owner

Items: work-has-one-place-and-owner
Risk: middle: every change beyond simple work will start through the new hand-on at the yes and end through the new end of a change; faults in the refusal, the withdraw, the host fallback and the end show only when those paths run, so each path has its own test; a revert undoes it, and a no still removes a bare branch
Openness: middle: the item fixes what is wanted; the start, the stop on the old session and the end of a change each had a few workable ways, now chosen
Reach: high: over a dozen parts change: the reading of where a change stands in ten command files, the hand-on, launch, completion, settings, the command, two cards, three rules and six documents, used by every session

## Executive summary
- The session you talk to in the main workspace is a main session, named `main · <topic>`. It takes your request, has a research worker gather the facts and shows you the item.
- For work beyond simple, at your yes to what is wanted the kit makes the change's branch, folder and workspace and starts one planner there, named `planning · <change>`, on the profile the ratings call for. That planner owns the change to its end, and you hear from it in that workspace. While the planner's session is there, the kit refuses the main session's writes for that change and names the planner; once it is closed or never came up, the main session may act again.
- Telling a main session to work on an item that is already wanted starts the planner the same way. "Approve and stop" starts nothing.
- Simple work, one-line fixes included, stays as today: the main session plans it with one ask for the item and its plan together. Moving it to its own planner is the next item.
- The item ask names the model the planner will start on and the ratings that picked it, beside the choice whether to begin planning. The first look is part of working out the item and never a stop of its own.
- The main session is no longer stopped at the first look or at your yes over the planner's model; the planner is started on the right one, and only the session that writes the plan is compared with the plan's profile.
- The planner is its own session, not a child of the main session, so its asks do not ping the main session. Its workers stay its children in the change's workspace.
- When a change ends, its workers are closed, its folder is removed and made again empty, so the planner can still answer you; it is renamed `done · <change>` on acceptance and stays, with its workspace, for you to read, talk to and close.
- At your yes to the plan, the change's branch is first brought up to date with `main`, so the planner and its workers work on current code.
- A session that plans reads at most three files itself before research (a project may set another number) and gives the first look without reading code. Nothing counts this; the card states the limit.
- Left out: a strategy role, an inbox, escalation, moving a running session, counting what a session read, a notice to the main session when a change ends, and your idea of a review before the plan's yes (offered as a follow-up).

## Parts affected
- `govkit/bin/lib/target.mjs`: a third reading of where a change stands, "meaning": the branch exists, nothing is committed on it and the start record carries no plan approval; its drafts are read from the change's folder · used by: every command that asks where a change stands.
- `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/items.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/render.mjs`, `govkit/bin/govkit.mjs` (`planCheckout`): each place that tells intent from open by the branch treats "meaning" as the research lists it (the drafts, refusals, card steps, routes and status of a change whose plan is not approved); `open` at the plan's yes reuses the place and brings the branch up to `main`; the intent routes start the planner for work beyond simple and no longer compare the main session with the planner's profile · used by: every planning action.
- `govkit/bin/lib/hand.mjs`: the planning hand-on makes the change's place when it is missing, starts the planner there as its own session with a first message written from the records, and records which session handed it on; one check refuses that session's writes while the planner's session is there · used by: the intent route, a main session's start of a wanted item, a mid-change hand-on, every command that writes for a change.
- `govkit/bin/lib/launch.mjs`: the names `main · …` and `done · …`; starting the planner as an independent session in the change's workspace; reading whether a session is there · used by: hand, start, completion.
- `govkit/bin/lib/complete.mjs`: acceptance and withdraw close the workers, remove the folder and make it again empty, leave every workspace on the change's folder unarchived, and on acceptance rename the calling planner `done · <change>` · used by: completion and the `withdrawn` route.
- `govkit/bin/lib/plan.mjs`: the composed item ask names the planner's profile, model and effort and the ratings that picked it · used by: the intent check and its ask.
- `govkit/bin/lib/config.mjs`: a project setting for the number of files a planning session reads itself (default three), printed on the planning card · used by: start planning.
- `govkit/bin/govkit.mjs`: `govkit name <keyword>`, with which an agent names its main session by topic, host-neutral; `--items` on `hand` in the option list and usage · used by: main sessions.
- `govkit/cards/planning.md`, `govkit/cards/completion.md`: who does what (main session: request, research, item, simple work; planner: the plan to the end), the yes that starts the planner, the reading limit and a first look without code, commands run from the main folder after the change's folder is removed · used by: every planning and completion session.
- `govkit/rules/always.md`, `govkit/rules/ratings.md`, `govkit/rules/research.md`, `AGENTS.md` (its rendered static block): rule 6 says main session and one planner, and a main session names itself with `govkit name`; "Who runs on what" says one planner writes the plan and the main session is not compared with its profile; the research rule says the reading limit · used by: every session.
- `govkit/docs/hand-over.md`, `govkit/docs/action-command.md`, `govkit/docs/completion.md`, `govkit/docs/install-and-update.md`, `govkit/docs/ratings-policy.md`, `govkit/design.md`, `govkit/needs.md`, `govkit/trace.md`: what each says today that this change makes untrue, and the trace rows · used by: readers of the kit.
- `tests/govkit/`: a test for each kind of place that reads where a change stands, the hand-on at the yes, the refusal and when it lifts, the end, the names and the reading setting · used by: the check before a merge.
- Evidence read: the research reports on this change (entries 48, 49 and 50, and the report on where the stage of a change is read, filed with this revision); entries 30, 40 and 42 on Paseo.

## Actions that need a yes
- none: no Windows host, no install, no push outside the publishing setting, nothing in another project. Live trials run only on throwaway sessions in one hidden workspace and are removed after.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Intake | main session | takes the request, has research done, shows the item, asks; for work beyond simple the kit starts the planner at the yes and the main session steps back; simple work stays with it, as today |
| Folder and workspace | the yes to what is wanted | made then for work beyond simple (today: at the plan's yes); a withdraw removes them while nothing is saved there; the branch is brought up to `main` at the plan's yes |
| Planner | change's workspace | its own session, named `planning · <change>`, on the ratings' profile, first message from the records |
| Old session | after the hand-on | every command that writes for that change is refused, naming the planner, while the planner's session is there |
| Model check | at the first look and the yes to what is wanted | the main session is not compared with the planner's profile when a planner is started; the item ask names the planner's model and why |
| Names | main checkout; change; acceptance | `main · <topic>` (kit while scoping, else the agent with `govkit name`); `<role> · <change>`; `done · <change>` |
| End | acceptance, withdraw | workers closed, folder removed and made again empty, planner and workspace kept |
| Reading | planning card, research rule | at most three files (project setting) before research; first look without code |

## Simpler alternatives considered
- Keep the hand-on as today, started by hand with a brief: the planner would still sit in the main workspace until the plan's yes, so a change would keep two places.
- Say "the old session writes nothing more" only in the rules, as today: nothing stops a session that forgets.
- Make the change's folder only at the plan's yes and start the planner in the main workspace: the planner cannot be moved later (tried live), so it would never sit with its workers.

## Decisions

### When the folder and workspace are made, and how a no removes them
- **Choice:** for work beyond simple, the same command that starts the planner makes the branch, folder and workspace, at the yes to what is wanted or when a main session is told to work on a wanted item. Nothing is committed on the branch until the plan's yes; routes taken before it are committed on the records branch only, and a hold is refused. A withdraw before it removes branch, folder, drafts and workspace, as the `withdrawn` route does today when nothing is committed. At the plan's yes, `open` brings the branch, which has no commits of its own, up to `main` before it writes the plan there.
- **Why:** the item asks for a folder from that moment, and a session can only be started where it belongs; bringing the branch up costs one command and keeps the planner off old code.
- **Rejected:** a separate command run by the main session before the hand-on: one more step to forget.

### Where a change stands
- **Choice:** a third reading, "meaning": the branch exists, it has no commits of its own and the start record carries no plan approval. At "meaning" the kit acts as at the intent stage today (drafts, the plan's Meaning only, refusals of what needs an open change), except that the drafts and the checkout are the change's folder. A change the old kit opened has an approval in its start record and reads as open, as today.
- **Why:** the research found about 130 places in 12 files that take "a branch exists" to mean "the plan is approved"; the plan's approval is the one fact they need, and the start record and the plan ledger already hold it.
- **Rejected:** reading the approval only from the committed plan ledger: a change opened by the old kit before this merges would be asked for its yes again.

### Simple work
- **Choice:** unchanged until `simple-work-approved-by-its-item`: when the ratings put work on the simple path, one-line fixes included, the main session plans it with one ask for the item and its plan together, and no planner is started.
- **Why:** a separate planner would ask simple work twice, which the approval requirements forbid; this is your answer (1 A).
- **Rejected:** building simple work approved by its item in this change (out of scope); two asks for simple work for now.

### The planner is its own session
- **Choice:** started independent of the main session, as the hand-on does today; its own workers are its children in the change's workspace.
- **Why:** the item says nothing goes back to the main session, and a child started with the finish notice sends its notice there; a child in another workspace is listed like any session anyway (tried live).
- **Rejected:** a child of the main session: notices to a session that no longer owns the change.

### The old session is stopped by the kit
- **Choice:** the hand-on records the session that made it; every command that writes for that change (a route, `record new` and `record submit`, `open`, `draft`, `level`, `hold`, `models set`, `finding settle`, `hand`, `start`) is refused from that session and names the planner, while the planner's session is there. Once that session is closed, gone, or never came up, or its state cannot be read, the refusal lifts. A new session taking over a lost planner is not affected.
- **Why:** today only the rule text holds it back; a fixed refusal would lock the owner's own session out when the planner fails (your answer 3 A).
- **Rejected:** text only, as today; a fixed refusal.

### The planner's first message
- **Choice:** written by the kit from the records: the change, the approved item, and "run `govkit next <change>`". The `--brief` stays for a hand-on in the middle of a change. A hand-on for an already-wanted item needs the first look given in the main session first (`govkit start planning <change>`); the profile comes from it.
- **Why:** the planner works from the approved records (always-on rule 2), and a written brief can drift from them.
- **Rejected:** a brief written by the main session at every yes.

### The order at the yes, and a planner that does not start
- **Choice:** the intent route commits the intent on the records branch first, then makes the place and starts the planner. If the start fails or is uncertain, the place stays, the hand-over is recorded as such, the main session is not refused, and the route says how to go on: hand again, or carry on as the planner in the change's folder.
- **Why:** the yes is the owner's and must be kept whatever the host does.
- **Rejected:** starting the planner before the intent is committed: a failed start would lose the yes.

### The model check at the yes
- **Choice:** when a planner is started at the yes, the main session is not compared with the planner's profile and is not stopped for it; the session that writes the plan is compared, as today. For simple work, or where the host cannot start a session, the main session plans and is compared as today.
- **Why:** the planner is started on the right profile anyway, so the stop asked a question whose answer was already given (your answer 4 A).
- **Rejected:** keeping today's check at the yes.

### The planner's model at the item ask
- **Choice:** for work beyond simple on a host that can start a planner, the item ask the kit composes has a line naming the profile the planner will start on, its model and effort, and the ratings that picked it; the first look gives no stop of its own.
- **Why:** your answer (2 A, after task 8): item definition is the main session's step, and it comes with a recommended model and the ask whether to begin planning.
- **Rejected:** leaving it to the next item, which reworks the same ask.

### The reading limit
- **Choice:** stated on the planning card and in the research rule, with the number printed from a project setting (default three); the first look is given without reading code. Nothing counts it.
- **Why:** the item leaves counting out; the planners read a median of 18 files today, so the text has to say the number.
- **Rejected:** counting reads afterwards in `govkit measure`: left out by the item.

### The end of a change
- **Choice:** on acceptance or withdraw the kit closes the workers, removes the folder and the branch as today, then makes the folder again, empty; it leaves every workspace on the change's folder unarchived, and on acceptance renames the planner `done · <change>`. The planner runs these routes and every later command from the main folder (a command that names a change runs in its checkout wherever it is typed, and after the end the main folder is the only checkout); the cards and the route's last lines say so.
- **Why:** you will talk to a finished planner (it offers follow-ups), and research tried this: with the folder made again, the next turn worked (your answer 2 A). Closing the workspace closes the planner with it, mid-reply (tried live).
- **Rejected:** a planner that can be read but not answered; putting the planner's workspace on the main folder (the item wants the change's own folder, and workers sitting there was not tried); closing the workspace last (the planner is cut off).

### The names
- **Choice:** `start planning` in the main checkout names the caller `main · <change>`; otherwise the agent names its main session with `govkit name <keyword>`, as the always-on rules say; workers and the planner are named at their start; acceptance renames the calling planner `done · <change>`. Hosts without names skip it.
- **Why:** a kit command works on any host, where Paseo's own rename would tie the card to Paseo.
- **Rejected:** the agent calling the host's rename itself.

## Risks and assumptions
- Assumes: Paseo cannot move a running session to another workspace (checked: tried live and read from its source, research on this change).
- Assumes: a session can be started in a workspace made on a fresh worktree, and named from inside and outside (checked: tried live, research on this change).
- Assumes: closing a workspace closes every session in it at once, mid-turn too; a session whose folder was removed and made again takes its next turn (checked: tried live, entry 49).
- Assumes: the change `one-readable-timer` makes workers show in the app's list of what is running; this plan relies on it and does not do it; this change is put to you for acceptance only after `one-readable-timer` is merged (not checked)
- Risk: an empty folder stays for each finished change → it is harmless and ignored by git; tidying old ones can be a follow-up.
- Risk: a closed change's workspace stays listed until you close it → it is named `done · <change>`, one click closes both.
- Risk: a place that reads where a change stands is missed, so a change is treated as open too early or a branch is left behind → the places are listed from the research and each kind has a test; the withdraw path that removes a bare branch is reused and tested.
- Risk: the main session ignores the refusal and edits files by hand → the refusal names the planner, and the delivery review sees edits outside the plan.
- Risk: the check of whether the planner's session is there reads it wrongly → when it cannot be read the refusal lifts, so the worst case is today's behaviour.
- Risk: this change and `one-readable-timer` both change the hand-over code → whichever merges second takes the other's code first.
- Risk: tasks 1 to 6 change the same files → they are handed one after another in that order, not side by side.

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
| work-has-one-place-and-owner | One session owns a piece of work at a time | Simple work | Simple work, a one-line fix included, is planned by the session you asked, with one ask for the item and its plan and no planner started, as today | proof |
| work-has-one-place-and-owner | One session owns a piece of work at a time | The session that handed the change on | The main session is refused if it tries to write for a change its planner holds, and the refusal names the planner; once the planner's session is closed or never came up, it may act again | proof |
| work-has-one-place-and-owner | One session owns a piece of work at a time | A host that cannot start a session | Where the host cannot start a session, the session you talk to plans the change, as today | proof |
| work-has-one-place-and-owner | A finished session is closed | A result is filed | Unchanged | proof |
| work-has-one-place-and-owner | A finished session is closed | A failed worker | Unchanged | proof |
| work-has-one-place-and-owner | A finished session is closed | A change ends | After a change ends, its workers are gone and its folder is emptied; its planner still answers you there, and it and its workspace stay until you close them | owner |
| work-has-one-place-and-owner | The ratings pick each role's profile | The profiles | Unchanged: six profiles you can set | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | Intake | Unchanged: the session that takes a request is told the intake profile and gives the first look | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | The planner | Unchanged: the planner's profile follows the ratings | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | One planner | The main session writes the item; the plan is written by the one planner started for the change, which owns it to the end; simple work stays with the main session | owner |
| work-has-one-place-and-owner | The ratings pick each role's profile | The planner at the item ask | When you are asked to approve what is wanted, the ask says which model the planner will start on and why | owner |
| work-has-one-place-and-owner | The ratings pick each role's profile | A session on a weaker profile | Unchanged for the session that writes the plan; the main session is no longer stopped at your yes over the planner's profile, since the planner is started on it | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | Where a session stands | Unchanged | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | Changing the session's model | Unchanged | proof |
| work-has-one-place-and-owner | The ratings pick each role's profile | A session on a stronger profile | Unchanged for the session that writes the plan; the main session's ask no longer offers to switch for the planner | proof |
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
- Simple work with its own planner, approved by its item alone: the item `simple-work-approved-by-its-item`, which depends on this one. Until it lands, simple work stays with the main session, as today.
- Two paths in planning, a stop for design decisions and otherwise a reviewed plan shown for the yes: offered as a follow-up.
- A scratch run that leaves nothing behind (the item `scratch-runs-leave-nothing`); new host adapters; tidying the empty folders of ended changes.

## Research relied on
- `#48` (report on question `#45`): today's code (only `open` makes the folder and workspace, at the plan's yes; a handed-on planner lands in the caller's workspace before that; nothing stops the old session; no `main`/`done` names; nothing counts reading), Paseo cannot move a session (tried), a child in another workspace is listed like any session (tried), and planners read a median of 18 files before research.
- `#49` (report on question `#46`): closing a workspace closes the sessions in it mid-turn; a removed folder leaves its session readable but unable to run a turn; with the folder made again the next turn works (trial A4).
- `#50` (report on question `#47`): the code map for the tasks.
- The report on where the stage of a change is read (filed with this revision): about 130 places in 12 files in nine kinds, seven of which would do the wrong thing for a branch with no approved plan; the plan's approval is in the start record until `plan written`, then in the plan ledger; the empty route commit and `hold` would commit on the branch too early.
- `#42`: the finish notice and how children are shown and archived.

## Tasks

### Tests
- Where a change stands: for a change at "meaning", one case per kind of place: the drafts are read from the change's folder; `start plan-review`, a plan-ledger record, `finding`, `deliver-check`, `level` with a Review line and `hold` are refused as at intent; `draft plan`, `record new plan` and `open` run; `start planning` prints the intent and meaning steps with the first look kept; routes before the plan's yes commit nothing on the branch; `status` and `next` say "meaning, not approved"; a change the old kit opened reads as open · a missed place would treat the change as open too early or leave a branch behind · in-process tests on a temporary repository, beside the nearest existing pins in `open.test.mjs`, `action-intent.test.mjs`, `hold.test.mjs` and `models.test.mjs` · task 1.
- The change's place at the yes: after `intent approved and planning` for work beyond simple, the branch, folder and workspace exist and nothing is committed on the branch; a withdraw before the plan's yes removes them; `open` at the plan's yes reuses them and brings the branch up to `main` · same risk · `open.test.mjs`, `batch3b.test.mjs` · task 1.
- The planner is started at the yes: one independent session titled `planning · <change>` in the change's workspace, on the ratings' profile, first message composed from the records, the handing session recorded; for simple work, or where the host cannot start a session, the route carries on in the same session as today; a failed or uncertain start leaves the place and says how to go on · the route could stop starting it, start it as a child or in the main workspace, or lose the yes · stubbed-launcher tests in `hand-packets.test.mjs`, and the changed pins of `check-route.test.mjs` (the carry-on in the same session) and `hand-rereview.test.mjs` (the caller's name and place) · task 2.
- An already-wanted item: `hand <change> --unit planning --items <id>` makes the place and starts the planner the same way, and is refused without a first look · second entry point · `hand-packets.test.mjs` · task 2.
- The old session is refused: each command that writes for the change, from the session that handed it on, is refused naming the planner while the planner's session is there; allowed once it is closed, gone, never came up or cannot be read; allowed from the planner and from a third session · a regression would let two sessions write one change, or lock the owner's session out · `hand-packets.test.mjs` with the session variable set and a stubbed launcher · task 3.
- The model check at the yes: a main session weaker than the planner's profile is not stopped when a planner is started, and is stopped as today for simple work and where no session can be started · the stop could stay or vanish for the wrong case · `action-intent.test.mjs` beside the existing `planner-weaker` pins · task 4.
- The end of a change: on acceptance and withdraw the workers are closed, the folder removed and made again empty, every workspace on the change's folder left unarchived, and on acceptance the calling planner renamed `done · <change>`; the route's last lines say to run later commands from the main folder · the planner could be closed or left unable to answer · `hand-end.test.mjs`, `launch.test.mjs` · task 5.
- Names: `start planning` in the main checkout names the caller `main · <change>`; `govkit name <keyword>` names it `main · <keyword>` and says so on a host without names · a regression would name the main session `planning ·` again · `launch.test.mjs`, `convenience.test.mjs` · task 6.
- The first look and the item ask: for work beyond simple where a planner can start, the first look gives no stop or switch and the item ask names the planner's profile, model and why; for simple work and where none can start, as today · a stop could survive at the first look, or the line show where no planner starts · `action-intent.test.mjs` beside the first-look tests, and `check-route.test.mjs` · tasks 4 and 10.
- The `done` name only for the planner: a main session completing simple work keeps its name; a later change of the same name opens in an emptied folder · a main session could be named after a finished change, or a name be blocked by an empty folder · `hand-end.test.mjs`, `open.test.mjs` · task 5.
- The reading limit: the setting is read with a default of three, a bad value is refused, and the planning card prints the number · a typo in the key would be silently ignored · `models.test.mjs` · task 7.
- No test for the texts of cards, rules and documents: their wording is checked by the reviews; the rendered static block of `AGENTS.md` is pinned by `render.test.mjs`, which task 8 keeps current. Simple work's one procedure (`render.test.mjs`) is unchanged.
- The project's check (`node --test tests/govkit/*.test.mjs`, about 230 s, over its 180 s target): the new cases go into existing files and replace the cases they change; no new file.

### Documentation
- `govkit/docs/hand-over.md` · readers of the kit · context that shaped the code · the planner started at the yes in the change's workspace, the refusal and when it lifts, the end that keeps the planner able to answer · task 9.
- `govkit/docs/action-command.md` · readers of the kit · context · the "meaning" reading, the place made at the yes, the carry-on kept only for simple work and hosts that cannot start a session · task 9.
- `govkit/docs/completion.md` · readers of the kit · context · the end: workers closed, folder made again empty, planner renamed and kept, commands run from the main folder · task 9.
- `govkit/docs/install-and-update.md` · users · users · the new setting for the reading limit · task 9.
- `govkit/docs/ratings-policy.md` · readers of the kit · context · the main session is not compared with the planner's profile when a planner is started · task 9.
- `govkit/design.md` · readers of the kit · context · main session and one planner per change; the reading limit and why it is not counted · task 9.
- `govkit/needs.md`, `govkit/trace.md` · readers of the kit · context · what the cards ask of the new commands, and the rows for the requirements added and changed · task 9.
- `AGENTS.md` (the "What is where" list of commands) · agents in this repository · users · the new command `name` · task 9.

### 1. Where a change stands, and its place made at the yes
Realizes: A change's work is kept on its own branch; A change's sessions sit in the change's own workspace
Read: `govkit/bin/lib/target.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/items.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/render.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/govkit.mjs`, the research report on where the stage of a change is read, `tests/govkit/open.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/hold.test.mjs`, `tests/govkit/batch3b.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/target.mjs`: `stageOf` returns `meaning` for a change whose branch exists, has no commits of its own and whose start record in the change's folder carries no `approved`; `draftDir` for `meaning` is the change's folder; `planCheckout` and `checkout` treat it as a branch.
- 1.2 `govkit/bin/lib/level.mjs`: `setRatings`, `setFirstLook` and `level` read the drafts of the stage `stageOf` gives, not the intent drafts.
- 1.3 `govkit/bin/lib/models.mjs`: `ratingsOf`, `planningStarted` and `modelsSet` read the drafts of the stage `stageOf` gives.
- 1.4 `govkit/bin/lib/finding.mjs`: `finding list` and `finding settle` refuse at `meaning` as at intent.
- 1.5 `govkit/bin/lib/deliver.mjs`: `deliver-check` refuses at `meaning` as at intent.
- 1.6 `govkit/bin/lib/action.mjs`: `checkAction` and `start plan-review` refuse at `meaning` as at intent; `planDraftOf` reads the drafts of the stage `stageOf` gives.
- 1.7 `govkit/bin/lib/action.mjs`: `readyToPlan`, `draftPlanRun` and `openRun` run at `meaning` in the change's folder; the making of the branch, folder, drafts move and workspace is one function apart from `openRun`, callable before a plan exists; `openRun` at the plan's yes uses the place when it exists, brings the branch up to `main` (it has no commits of its own), and makes the place otherwise.
- 1.8 `govkit/bin/lib/action.mjs`: `startRun` at `meaning` prints, for planning, the intent and meaning steps without the ask for the item, keeps the first look from the start record, and drafts as at intent.
- 1.9 `govkit/bin/lib/render.mjs`: the card's stage option takes `meaning` and prints those steps.
- 1.10 `govkit/bin/lib/action.mjs`: `routeRun`: at `meaning` routes commit on the records branch only, never on the change's branch; `withdrawn` removes the branch, folder, drafts and workspace through the existing bare path and records the owner's words on the records branch.
- 1.11 `govkit/bin/lib/record-cmd.mjs`: the plan-ledger record is refused at `meaning` as at intent; (`record new plan`, `analysePlan`, `draftedItems`, `draftFiles`, `later`): at `meaning` as at intent.
- 1.12 `govkit/bin/lib/inputs.mjs`: `openPlans` and the `Stage:` line list and print a change at `meaning` as "meaning, not approved" with its branch, with its items from the start record.
- 1.13 `govkit/bin/lib/level.mjs`: `level` with a Review line and `hold` refuse at `meaning` as at intent, so nothing is committed on the branch.
- 1.14 `govkit/bin/lib/action.mjs`: `nextOf`: a change at `meaning` with no route on its branch reads its last route from the records branch.
- 1.15 `tests/govkit/open.test.mjs`: the cases of the Tests section on the place, `open`, `draft plan` and the old kit's change.
- 1.16 `tests/govkit/action-intent.test.mjs`: the cases on `start`, the routes, `next`, `status` and the refusals.
- 1.17 `tests/govkit/hold.test.mjs`: `hold` refused at `meaning`.
- 1.18 `tests/govkit/batch3b.test.mjs`: withdraw at `meaning` removes the place.
- 1.19 `tests/govkit/models.test.mjs`: `ratingsOf` and `models set` read the drafts in the change's folder.
Proof: `node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/hold.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/models.test.mjs` passes.
Where: a worker
Profile: normal-planner: each place needs judgment about what "meaning" should do there.

### 2. The planner is started at the yes
Realizes: One session owns a piece of work at a time; The ratings pick each role's profile; Planning stops only where a decision is needed; A change's sessions sit in the change's own workspace
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Actions: none
- 2.1 `govkit/bin/lib/hand.mjs`: the planning hand-on makes the change's place when it is missing (task 1), starts the planner as an independent session titled `planning · <change>` in the change's workspace on the profile the ratings call for, with a first message composed from the records when no brief is given, and records the session that handed it on.
- 2.2 `govkit/bin/lib/hand.mjs`: `hand <change> --unit planning --items <id>` for an item that is already wanted does the same, reading the ratings from the first look in the start record; without one it refuses and says to run `govkit start planning <change>` and give the first look.
- 2.3 `govkit/bin/govkit.mjs`: `--items` is in `hand`'s option list and the usage.
- 2.4 `govkit/bin/lib/action.mjs`: the route `intent approved and planning` commits the intent first, then, for work beyond simple, starts the planner through 2.1 and prints its name and workspace; for simple work, or where the host cannot start a session, it carries on in the same session as today and says so; a failed or uncertain start leaves the place, records the hand-over as such and prints how to go on (hand again, or carry on as the planner in the change's folder); `intent approved` starts nothing.
- 2.5 `tests/govkit/hand-packets.test.mjs`: the cases of the Tests section for this task.
- 2.6 `tests/govkit/check-route.test.mjs`: the pins that the caller carries on in the same session are changed to the planner started, for work beyond simple.
- 2.7 `tests/govkit/hand-rereview.test.mjs`: the pins that the caller is renamed `planning ·` and stays where it is are changed to match.
Proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
Where: a worker
Profile: normal-planner: the start joins three commands and the host fallback, which needs judgment.

### 3. The session that handed a change on is refused while the planner is there
Realizes: One session owns a piece of work at a time
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/session.mjs`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/hand-packets.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/hand.mjs`: one check says whether the calling session is the one that handed the change's planning on and the planner's session is there (running or idle); a planner closed, gone or never started, or a state that cannot be read, counts as not there.
- 3.2 `govkit/bin/lib/launch.mjs`: a read of whether a session is there, through the host, for the check of 3.1.
- 3.3 `govkit/bin/govkit.mjs`: every command that writes for a named change (each route, `record new`, `record submit`, `open`, `draft`, `level`, `hold`, `models set`, `finding settle`, `hand`, `start`) runs the check first and is refused naming the planner and its workspace; commands that only read are not.
- 3.4 `tests/govkit/hand-packets.test.mjs`: the cases of the Tests section for this task.
Proof: `node --test tests/govkit/hand-packets.test.mjs` passes.
Where: a worker

### 4. The main session is not compared with the planner's profile at the yes
Realizes: The ratings pick each role's profile
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/render.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/check-route.test.mjs`
Actions: none
- 4.1 `govkit/bin/lib/action.mjs`: the intent routes compare the session with the planner's profile (`plannerStanding`, `planner-weaker`) only when the work is simple or the host cannot start a session; when a planner is started, they do not, and the ask does not offer to switch for the planner.
- 4.2 `tests/govkit/action-intent.test.mjs`: the cases of the Tests section for this task.
- 4.3 `govkit/bin/lib/action.mjs`: when the place cannot be made or the planner cannot be started, so that this session carries on as the planner, the session is compared with the planner's profile as today, before it carries on; a case for it in `action-intent.test.mjs`.
- 4.4 `tests/govkit/render.test.mjs`: the pin of the planning card's stages ("planning has two stages") includes the `meaning` stage task 1 added.
- 4.5 `govkit/bin/lib/action.mjs`: `intent approved` (approve and stop) does not compare the session with the planner's profile either, for work beyond simple where the host can start a session: the plan will be written by a planner started later.
- 4.6 `tests/govkit/check-route.test.mjs`: the pin of that comparison at `intent approved` is changed to match 4.5, kept for simple work.
- 4.7 `govkit/bin/lib/level.mjs`: at the first look, for work beyond simple on a host that can start a planner, `setFirstLook` prints the profile the planner will start on and does not tell the session to stop or to offer a switch; for simple work, or where no planner can be started, as today.
- 4.8 `tests/govkit/action-intent.test.mjs`: a case for each branch of 4.7 beside the first-look tests.
Proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/render.test.mjs tests/govkit/check-route.test.mjs` passes.
Where: a worker
Profile: cheap-executor: a bounded change whose proof a command runs.

### 5. The end of a change keeps the planner able to answer
Realizes: A session is named by its role and what it works on; One session owns a piece of work at a time; A finished session is closed
Read: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/launch.test.mjs`
Actions: none
- 5.1 `govkit/bin/lib/launch.mjs`: archiving a change's workspaces leaves out every workspace on the change's folder.
- 5.2 `govkit/bin/lib/complete.mjs`: acceptance closes the workers, removes the folder and the branch, makes the folder again empty, leaves the change's workspace, renames the calling session `done · <change>`, and says, after the report, that the planner and its workspace stay for the owner to close and that later commands run from the main folder.
- 5.3 `govkit/bin/lib/action.mjs`: withdraw does the same without the rename.
- 5.4 `tests/govkit/hand-end.test.mjs`: the cases of the Tests section for this task.
- 5.5 `tests/govkit/launch.test.mjs`: workspaces on the change's folder are left out of the archive.
- 5.6 `govkit/bin/lib/complete.mjs`: acceptance renames the calling session `done · <change>` only when it is the change's planner (it runs in the change's folder, or the planner's hand-over names it); a main session that completed simple work keeps its name.
- 5.7 `tests/govkit/hand-end.test.mjs`: a main session completing simple work is not renamed.
- 5.8 `tests/govkit/open.test.mjs`: a later change of the same name is made in the emptied folder of an ended change.
Proof: `node --test tests/govkit/hand-end.test.mjs tests/govkit/launch.test.mjs tests/govkit/open.test.mjs` passes.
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
- 8.1 `govkit/cards/planning.md`: a main session takes the request, has research done, writes and asks the intent; for work beyond simple the kit starts the planner at the yes, and the main session writes nothing more for the change; simple work stays with the main session and its one ask; the planner works from the records; the first look is given without reading code; the research step states the reading limit by the printed number, with its two exceptions.
- 8.2 `govkit/cards/completion.md`: at the end the planner is named `done`, stays with its workspace for the owner to read, talk to and close, and runs every later command from the main folder.
- 8.3 `govkit/rules/always.md`: rule 6 says a main session owns a request until the yes and one planner owns a change beyond simple from then on; a main session names itself with `govkit name <keyword>` and renames itself when its topic changes.
- 8.4 `govkit/rules/ratings.md`: "Who runs on what" says one planner, started at the yes, writes the plan, and the line on comparing the session at the intent stop says the main session is not compared when a planner is started.
- 8.5 `govkit/rules/research.md`: the limit on a planning session's own reading before research.
- 8.6 `AGENTS.md`: the static block is rendered again from the rules.
Proof: `node govkit/bin/check-cards.mjs && node --test tests/govkit/render.test.mjs` passes.
Where: a worker
Profile: strong-architect: it writes cards and rules, which the project gives to the strong architect.

### 9. The documents follow
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time; A session is named by its role and what it works on
Read: the documents of the Documentation section, `govkit/docs/placement.md`
Actions: none
- 9.1 `govkit/docs/hand-over.md`: what the Documentation section names for it.
- 9.2 `govkit/docs/action-command.md`: what the Documentation section names for it.
- 9.3 `govkit/docs/completion.md`: what the Documentation section names for it.
- 9.4 `govkit/docs/install-and-update.md`: the reading-limit setting.
- 9.5 `govkit/docs/ratings-policy.md`: what the Documentation section names for it.
- 9.6 `govkit/design.md`: main session and one planner per change; the reading limit and why it is not counted.
- 9.7 `govkit/needs.md`: what the cards ask of the hand-on at the yes, the refusal and `name`.
- 9.8 `govkit/trace.md`: rows for the requirements added and changed.
- 9.9 `AGENTS.md`: `name` in the list of commands under "What is where".
Proof: `grep -l "done · " govkit/docs/hand-over.md govkit/docs/completion.md` names both files; the delivery review reads the rest of what was written.
Where: a worker
Profile: strong-architect: it writes the kit's documents.

### 10. The item ask names the planner's model
Realizes: The ratings pick each role's profile
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/models.mjs`, `tests/govkit/check-route.test.mjs`
Actions: none
- 10.1 `govkit/bin/lib/plan.mjs`: `intentParts` takes an optional planner line and prints it in the item ask, before "If you say yes": the profile, its model and effort, and the ratings that picked it.
- 10.2 `govkit/bin/lib/action.mjs`: the intent check passes that line for work beyond simple when the host can start a planner, read from the first look; none otherwise.
- 10.3 `tests/govkit/check-route.test.mjs`: the line is in the ask for work beyond simple and absent for simple work and where no planner can start.
Proof: `node --test tests/govkit/check-route.test.mjs` passes.
Where: a worker

### 11. Bring the branch up to main and the old pins in line
Realizes: A finished session is closed; A change's work is kept on its own branch
Read: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/launch.test.mjs`
Actions: none
- 11.1 `govkit/bin/lib/hand.mjs`: the delivery review's result at .govkit/hand/delivery-review-20261208175705/result.md lists the failing pins and conflicts; merge `main` into `change/one-place-and-owner` and resolve the conflict here, keeping both `one-readable-timer`'s code and this change's.
- 11.2 `tests/govkit/launch.test.mjs`: resolve the merge's conflict here the same way, keeping both changes' cases.
- 11.3 `tests/govkit/batch3b.test.mjs`: the pins at lines 14 and 64 expect the change's folder present and empty after a withdraw, keeping the test's other assertions.
- 11.4 `tests/govkit/complete-merge.test.mjs`: the pins at lines 25, 241, 310 and 356 expect the folder present and empty after acceptance.
- 11.5 `tests/govkit/complete-clones-and-checks.test.mjs`: the pin at line 60 likewise.
- 11.6 `tests/govkit/hand-packets.test.mjs`: the pin at line 307 expects the workspace on the change's folder left, not archived.
- 11.7 `tests/govkit/hand-rereview.test.mjs`: the pin at line 307 expects `main · p1` at `start planning` in the main checkout.
- 11.8 `govkit/docs/action-command.md`: lines 415-418 say a withdrawal at meaning removes the branch and drafts, makes the folder again empty and leaves its workspace.
Proof: `node --test tests/govkit/*.test.mjs` passes.
Where: a worker
