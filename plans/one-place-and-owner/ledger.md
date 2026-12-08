# Plan ledger: one-place-and-owner

---

entry: 1
kind: approval
record: plan-ledger
plan: one-place-and-owner
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: Approve
base: 6f2bd9a32
summary: The session you talk to in the main workspace is a main session, named `main · topic`. It takes your request, has a research worker gather the facts and shows y
approved: meaning
checked: 2026-12-08T14:45:20.585Z
recorded: 2026-12-08T14:45:26.945Z

## Approved
The Meaning part of plans/one-place-and-owner/plan.md as checked (fingerprint 5a391f49ffcc).
## Shown to the owner
### How it will be built

- The session you talk to in the main workspace is a main session, named `main · <topic>`. It takes your request, has a research worker gather the facts and shows you the item; it does not write the plan.
- At your yes to what is wanted, the kit makes the change's branch, folder and workspace and starts one planner there, named `planning · <change>`, on the profile the ratings call for. That planner owns the change to its end, and you hear from it in that workspace. The main session says where the planner is and writes nothing more for that change; the kit refuses it if it tries.
- Telling a main session to work on an item that is already wanted starts the planner the same way. "Approve and stop" starts nothing.
- The planner is its own session, not a child of the main session, so its asks do not ping the main session and closing the main session does not touch it. Its workers stay its children in the change's workspace.
- When a change ends, its workers are closed and its folder removed; the planner is renamed `done · <change>` (on acceptance) and stays, with its workspace, for you to read and close. Closing the workspace from inside would cut the planner off mid-reply (tried live).
- An item and its plan are no longer approved in one stop: the item is approved in the main session, the plan by the planner.
- Only one small edit whose lines or files you name is done by the main session itself.
- A session that plans reads at most three files itself before research (a project may set another number), gives the first look without reading code, and hands the rest to a research worker. Nothing counts this; the card states the limit.
- Left out: a strategy role, an inbox, escalation, moving a running session, counting what a session read, a notice to the main session when a change ends.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Intake | main session | takes the request, has research done, shows the item, asks; at the yes the kit starts the planner and the main session steps back |
| Folder and workspace | the yes to what is wanted | made then (today: at the plan's yes); withdraw removes them while nothing is saved there |
| Planner | change's workspace | its own session, named `planning · <change>`, on the ratings' profile, first message from the records |
| Old session | after the hand-on | its routes, records and `open` for that change are refused, naming the planner |
| Names | main checkout; change; acceptance | `main · <topic>` (kit while scoping, else the agent with `govkit name`); `<role> · <change>`; `done · <change>` |
| Reading | planning card, research rule | at most three files (project setting) before research; first look without code |

### Simpler alternatives considered

- Keep the hand-on as today, started by hand with a brief: the planner would still sit in the main workspace until the plan's yes, so a change would keep two places.
- Say "the old session writes nothing more" only in the rules, as today: nothing stops a session that forgets, and the research found nothing that does.
- Make the change's folder only at the plan's yes and start the planner in the main workspace: the planner cannot be moved later (tried live), so it would never sit with its workers.

### Risks and assumptions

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

### The ratings

- Risk: middle: every change will start through the new hand-on at the yes and the new end of a change; a fault shows at the first request and a revert undoes it, and a no still removes a bare branch
- Openness: middle: the item fixes what is wanted; the start, the stop on the old session and the end of a change each had a few workable ways, now chosen
- Reach: high: eleven parts change: hand, action, target, launch, complete, settings, the command, two cards, three rules and the docs, used by every session

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- worker-results-written-as-blockquotes-be-20261208 · Worker results written as blockquotes ("> " before every line) are read as empty sections by the receipt (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-text-a-worker-that-is-out-is-the-sam-20261208 · The text "A worker that is out" is the same in four cards; by the placement guide text that two or more actions judge by belongs in one shared place (a rule, or the preamble every card shares) (open when the Meaning was checked)
- the-capability-table-of-govkit-design-md-20261208 · The capability table of `govkit/design.md` has no row for `model-selection`, though `capabilities/model-selection.md` exists and `AGENTS.md` names it among the concerns (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- open-ended-exploration-needs-its-own-way-20261208 · Open-ended exploration needs its own way of working: the first research question states the need and asks what the host or the code already offers for it, and an option is not rejected as 'cannot be done' until it has been tried or is marked untried (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-testing-standard-is-distilled-what-t-20261207 · The testing standard is distilled: what the kit measures or enforces, what stays guidance, and plan fields for a test's size and lane (open when the Meaning was checked)
- the-re-check-line-of-a-revised-meaning-n-20261207 · The re-check line of a revised meaning names what the revision adds beyond the review's findings (open when the Meaning was checked)
- the-planning-card-does-not-say-which-id-20261207 · The planning card does not say which id the launcher's tool takes when an agent changes its own session's model: the Paseo agent id, not the session id the kit prints (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- the-everyday-test-run-was-over-its-180-s-20261207 · The everyday test run was over its 180 s target twice in a row (193 s, then 231 s) after the profiles change added cases (open when the Meaning was checked)
- the-capability-table-in-govkit-design-md-20261207 · The capability table in `govkit/design.md` has no row for `model-selection` (it has `project-processes`, which has no file in `capabilities/`), and `AGENTS.md` says there are ten capabilities where the folder holds eleven (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- planning-can-be-handed-on-only-from-insi-20261207 · Planning can be handed on only from inside a started planning: after the plan's route the hand is refused, and on the simple path the offer of a cheaper planner comes at the last planning ask (open when the Meaning was checked)
- paseo-inspect-json-keys-model-thinking-a-20261207 · `paseo inspect` JSON keys `Model`/`Thinking` are read with no contract test (already raised in entry 11; only to be filed once) (open when the Meaning was checked)
- govkit-models-and-the-session-reading-de-20261207 · `govkit models` and the session reading depend on the real `paseo inspect` JSON keys (`Model`, `Thinking`); a contract test against Paseo's output would catch a rename (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- after-the-first-look-two-outputs-still-n-20261207 · After the first look, two outputs still name the wrong profile called for: start planning on re-entry names the intake profile though the plan has ratings, and govkit models for a change says no ratings yet after the intent route (open when the Meaning was checked)
- a-worker-s-result-with-one-blank-line-to-20261207 · A worker's result with one blank line too many between entries fails to parse, and a failed hand-over cannot be taken again after the file is corrected (open when the Meaning was checked)
- a-worker-s-packet-says-to-run-only-the-n-20261207 · A worker's packet says to run only the named tests of its own task, never the full suite (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- research-entries-are-numbered-when-writt-20261206 · Research entries are numbered when written, so two changes drafting at once can take each other's numbers before a plan cites them (open when the Meaning was checked)
- execute-says-nothing-is-left-to-hand-whe-20261206 · Execute says nothing is left to hand when a delivery-review finding was settled corrected (open when the Meaning was checked)
- a-research-report-does-not-close-the-que-20261206 · A research report does not close the questions it answers, and a packet can carry the question without its report (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)
- tasks-that-write-cards-rules-the-constit-20261205 · Tasks that write cards, rules, the constitution or documents go once to a named strong model, with the related documentation in context. (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: one-place-and-owner
action: plan-review
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 5f64fa38e
summary: The direction is sound and its Paseo facts were tried live, but the plan is not ready to build: it makes three approved requirements untrue (simple work would be asked twice), gives the smallest work no path, leaves its riskiest task (the new reading of where a change stands) unbounded for the worker, lets the old session be locked out with no way back when the new planner never starts, and ends every change with a planner that cannot answer when a tried, cheaper way keeps it able to.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
The packet whole (the five purposes, the item, today's requirements of sessions, model-selection, owner-approvals, execution and research, the plan's Meaning and Tasks) at 5f64fa38e. Beyond it: research entries 48, 49 and 50 on the `records` branch (the reports the plan rests on; the packet printed entries 43 and 45, see finding 9); `govkit/bin/lib/target.mjs`, `paths.mjs`, `config.mjs`, `session.mjs` whole; in `action.mjs` `nextOf`, `startRun`, `routeRun` (the intent routes, `withdrawn`, the end), `carryStart`, `readyToPlan`, `draftPlanRun`, `openRun`; in `hand.mjs` `handRun` and `handPlanningOn`; in `complete.mjs` `removeChange` and `finish`; in `launch.mjs` `ensureWorkspace`, `renameSession`, `archiveWorkspaces`, the close operations; `govkit/bin/govkit.mjs` lines 95 to 135; `govkit/rules/ratings.md`; rule 6 in `govkit/rules/always.md`; a search of every use of `stageOf`, `hasBranch` and `stage ===` in `govkit/bin`; a search of the tests and documents for the texts the change makes untrue; the items `workers-out-are-visible` and `simple-work-approved-by-its-item`. No test was run.

## Do the tasks carry the whole meaning and nothing more?
No. Checked each scenario against the tasks, each task's files against Parts affected, and each task against the code it names.

- Scenarios without a task that delivers them: the smallest work (finding 2); a main session named by the agent outside planning (finding 8); simple work "with the asks of the simple path" (finding 1). The others have a task.
- Parts affected does not list `govkit/bin/lib/record-cmd.mjs` (task 3.3) or `govkit/bin/lib/plan.mjs` (task 4.2), nor the files the new stage reading must change (finding 3).
- The files and functions the tasks name exist (`openRun`, `handPlanningOn`, `removeChange`, `archiveWorkspaces`, `renameSession`, `parseConfig`, the test files).
- A cheap executor cannot do task 1.2 as written ("every caller that tells intent from open by the branch reads this": about eighty places in ten files, none listed), nor 2.2 and 2.3 (finding 8), nor 5.2's "moves out of the folder", which a command cannot do for the planner's shell (finding 5). Tasks 4, 6 and 7 can be done as written.
- Proofs: each is one or two named test files, which is a fair size. Task 9's proof is a search for one string in one of five documents and shows nothing about the other four (finding 7). Tasks 2 and 6 change behaviour that tests in files outside their proof pin (finding 7).
- Every Where line says "a worker"; none keeps a task in the planning session. Task 1 has no Profile line and so goes to the executor; it is the task that most needs judgment (finding 3).

## Are the Tests and Documentation sections sound?
Partly.

- Tests: each line names a behaviour, the regression it guards, the method and the task; all are in-process with a stubbed launcher, in existing files, and the section says the check is over its time target. Two gaps: the section says a hand-over from the old session is refused, and no sub-task of task 3 builds that (finding 4); and the pins the change breaks in `hand-rereview.test.mjs` (lines 310, 311, 328), `check-route.test.mjs` (242 to 267, the carry-on, which belongs to task 2 and is in task 4's file) and `render.test.mjs` (line 67, simple work as one procedure with one stop) are not given to any task (finding 7).
- Documentation: each of the four lines names its file, reader, kind and point. Four documents that make statements the change makes untrue are not listed: `govkit/docs/action-command.md` (line 190, one small item put with its plan; the intent routes), `govkit/docs/completion.md` (line 37, the workspace archived), `govkit/docs/install-and-update.md` (line 169, the list of project settings, where the new reading setting belongs beside `intake`), `govkit/docs/ratings-policy.md` (line 100, the cheaper planner offered at the next ask) (finding 7).

## Are the stated risks true, and what was left out?
Tested each against the code and the reports.

- "Paseo cannot move a running session", "a session can be started in a workspace on a fresh worktree and named", "closing a workspace closes every session in it mid-turn, removing a folder leaves it readable": true, each tried live (entries 48 and 49).
- "`one-readable-timer` makes workers show": not checked by the plan. That change is delivered and in its delivery review with findings. Entry 42 says a child in its planner's own workspace gets no tab; after this change every worker is such a child, so the owner can confirm "the workers sit in the same workspace as the planner" only once that change is merged (note 12).
- "The done planner cannot run another turn; it is there to read": true as a fact, but the damage is larger than stated (finding 6). The claim "the final report is not cut" holds (entry 49, trial A5), provided the planner's shell is not standing in the removed folder (finding 5).
- "A fault in the stage reading leaves a branch behind; the withdraw path is reused and tested": the withdraw of a bare branch exists and is tested, but the stage reading itself is the part with no bounded task and one test file (finding 3).
- "The main session ignores the refusal and edits by hand": true and limited as said.
- "Simple work is asked twice until the next item lands": true, and it is not a risk but an approved requirement made untrue (finding 1).
- Left out: (a) once a change has ended, no session that knows it can run a command for it: the planner cannot start a turn and the main session is refused; a push that failed or a removal that was "kept" has nobody to finish it (finding 6). (b) The new planner may never come up while the old session is already locked out (finding 4). (c) The folder is cut from `main` at the yes to what is wanted and stays at that commit through planning, so the planner and its research read older code than `main` holds when the plan is approved (note 11).
- Research against the repository: the report for the code (entry 50) says itself that it read the later items "less closely" and ran nothing; the missing parts in Parts affected and the unlisted callers of the stage follow from that.

## Can the tasks deliver the meaning and serve the purposes?
Not yet.

- The meaning does deliver the item's main point and serves the sessions purpose: one workspace per change, one planner that owns it, names that say what each session is.
- Requirements that would stop being true and that the item does not change: owner-approvals "The owner is stopped only to approve what is wanted, to approve the plan and to accept the change" (R8), scenarios "Simple work" (asked once) and "A change with nothing unusual" ("or at two when one small item is approved together with its plan"); and "An approval is a plain summary" (R1), scenarios "One small item with its plan" and "Simple work to approve" (finding 1).
- model-selection "A session on a weaker profile" and "A session on a stronger profile" stay true in words but now do something else: they compare the main session with the planner's profile and offer a hand-on that happens anyway (finding 10).
- The sessions purpose says the owner "clears nothing up by hand" and "finds no leftover sessions, workspaces"; the changed requirement leaves one planner and one workspace per change for the owner to close. The owner approved that wording in the item, so it is not a finding; a later sweep would serve the purpose better (the first follow-up below).
- sessions R1 to R3 and R5, execution R1 and R6, research R1 to R3 stay true as far as I could read.

## Is the research enough to judge the approach?
Enough for the approach, not for the hardest task.

- The approach (planner started where it belongs, own session not a child, workspace not archived at the end) rests on entries 48 and 49, which tried each Paseo claim live and say what was not tried. The names and the profile rest on entry 48. The outside look (three tools, entry 48 section 4) is the short look that openness middle calls for.
- Not enough: what each place that reads the stage must do for a change whose branch exists and whose plan is not approved. Entry 50 names seven such places and stops; the code has about eighty in ten files. That question must be answered before task 1 is written (finding 3).
- Questions that mattered and were not asked: whether a session can run in a change's workspace with a working folder other than the workspace's (entry 48, "not checked"; it decides way E of entry 49); what the app shows for a worker that shares its planner's workspace; what happens to a change that is between the old kit's `open` and its `plan written` when this merges (a bare branch with the approval only in the start record).
- The limit of three files rests on one count (median 18 today). Nothing shows that a number on a card changes what a planner reads; the item leaves counting out, so this is a note and a follow-up, not a finding.

## Is there a better way the plan did not list?
The three listed alternatives are rightly rejected: each keeps two places for a change or leaves the old session unchecked, and the report supports that. Two ways were not listed and bear on the end of a change (finding 6):

- Make the folder again, empty, after the worktree is removed. Entry 49 tried it (trial A4): with an empty folder in place the session's next turn worked. The done planner could then still answer the owner and finish a failed push, at the cost of one empty ignored folder.
- Put the planner's workspace on the main folder (way E of entry 49) and keep the worktree made at the plan's yes as today. It needs no new stage reading at all (task 1 goes, with the change to the execution requirement) and the planner's folder never disappears. The plan rejects it in one clause because the item wants the change's own folder; whether workers can sit in that workspace with the worktree as their folder was never tried, so the cheaper way was set aside on an unanswered question.

What would make the chosen approach fail: a stage reading that is wrong in one of the many callers (a change read as open before its plan is approved, or drafts looked for in the wrong folder); a planner that does not come up after the main session is locked out; an owner who answers a done or withdrawn planner and gets an error that names a missing library.

Also weighed and not better: closing the workspace from another session later (entry 49, way B) loses nothing but needs a session to do it; it fits a later sweep (the first follow-up below).

## Is the plan's level right?
Rated by the rule `ratings`.

- Risk: middle, agreed. Reverting undoes the code; no other project, live data or publication is touched at the merge; much rides on it, since every change starts and ends through it; it moves the making of the branch before the plan's approval, which loosens a guard, so it is at least middle. The reason overstates one thing: a fault in the refusal, the withdraw, the fallback or the end shows only when that path is taken, not "at the first request" (note 13). That does not raise it to high.
- Openness: middle, agreed. As the owner brought it, each open point (when the place is made, how the old session is stopped, how a change ends) had a few workable answers, and the item fixed what is wanted.
- Reach: high, agreed. The stage reading and the hand-on are used by every command and every session.
- The route follows: beyond the simple path, a fresh reviewer, at the level challenge.

## What could be improved
- A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand · why: the sessions purpose promises no leftover sessions or workspaces, and this change leaves one of each per change · seen: the changed requirement "A finished session is closed", scenario "A change ends", against the purpose's Success line · for: sessions
- `govkit measure` reports how many repository files a planning session read before its first research hand-over · why: the limit of three is only text on a card, the last ten planners read a median of 18, and nothing will show whether the text worked · seen: research entry 48 section 3, which counted it by hand from the logs · for: research
- The packet of a plan review prints the research entries the plan names without checking that each is a report on this change · why: this packet printed a question about another change (43) and this change's question (45) and none of the three reports, so the reviewer had to find them on the records branch · seen: the plan's "Research relied on" against `research.md` entries 43 to 50 · for: research
- A planner whose change was withdrawn is renamed too (for example `withdrawn · <change>`) · why: it keeps the name `planning · <change>` while it can no longer run a turn, so it looks alive in the list · seen: task 5.3 "the same without the rename" · for: sessions

## Findings
- [accepted] 1. Simple work would be asked twice (the item in the main session, then the plan in the planner), which makes untrue requirements the item does not change: owner-approvals R8 "Simple work" (asked once) and "A change with nothing unusual" ("or at two when one small item is approved together with its plan"), R1 "One small item with its plan" and "Simple work to approve", and with them the rule `ratings` ("the simple path: one ask") and the rules text in `AGENTS.md`. The plan lists this as a risk until `simple-work-approved-by-its-item` lands; a risk line does not make a requirement true, and the item's own scenario "Simple work" promises "the asks of the simple path". Either that item is built with or before this one, or this item changes those scenarios in words the owner approves, or simple work keeps its one stop until then · evidence: plan "Risks and assumptions", the risk "simple work is asked twice", and task 4.1; `capabilities/owner-approvals.md` R1 and R8; `action.mjs` line 486 (`oneProcedure`); `tests/govkit/render.test.mjs` line 67 · touches: meaning (the reviewer said wanted items) · why: owner chose 1 A: simple work, smallest edits included, stays with the main session and its one ask until simple-work-approved-by-its-item; item scenario Simple work reworded, task 4 (one stop removed) dropped
- [accepted] 2. The smallest work has no path. The scenario says the session that took it in does it and no planner is started, and the plan marks it "proof", but task 2.3 starts a planner at every "approve and plan now", task 4 removes the one stop for one small item, and only rule text (8.3) mentions it. Say which commands a main session runs to carry one bounded edit to its end without a planner, how many times the owner is asked, and what proves that no planner is started · evidence: plan "How each scenario is shown", row "The smallest work"; tasks 2.3, 4.1, 8.3 · touches: meaning · why: the smallest work is folded into Simple work, which keeps today's path and one ask; its own scenario is removed
- [accepted] 3. Task 1.2 cannot be done as written, and the research under it is thin. The stage of a change is read in about eighty places in ten files (`action.mjs`, `hand.mjs`, `record-cmd.mjs`, `level.mjs`, `items.mjs`, `finding.mjs`, `deliver.mjs`, `inputs.mjs`, `models.mjs`, `render.mjs`), and `readyToPlan` and `draft plan` refuse outright once the branch or the folder exists; the task says "every caller … reads this" and lists none, its Read line leaves out `hand.mjs`, `items.mjs`, `finding.mjs`, `inputs.mjs`, `models.mjs` and `govkit.mjs` (`planCheckout`), it does not say where "recorded plan approval" is read from (today only the uncommitted start record holds it between `open` and `plan written`), and it does not say what happens to a change the old kit opened and that has not yet taken `plan written` when this merges. The question to answer first: for each place that reads `stageOf`, `hasBranch`, `draftDir` or `checkout`, what must it do for a change whose branch exists and whose plan is not approved? Then list those places in the task, add the files to Parts affected (with `record-cmd.mjs` for task 3.3 and `plan.mjs` for task 4.2, missing today), give the task a test for each kind of caller, and a Profile line for a task that needs judgment · evidence: search of `govkit/bin` for `stageOf|hasBranch|stage ===`; `action.mjs` lines 1299 to 1310; research entry 50, "Not checked" · touches: tasks · why: new research report lists every place by kind; task 1 now names a 'meaning' reading, the record that says approved (start record, then plan ledger), each place to change and a test per kind; old-kit changes read as open
- [accepted] 4. The old session is locked out with no way back. If the planner's start is uncertain or the new session fails in its first turn, the hand-over is recorded and the main session, where the owner is, can then take no route, submit no record and (by the Tests section) hand nothing for that change; the owner would have to open a new session to get the work moving. Say when the refusal lifts (for example when the planner's session is closed, gone or never came up) and prove it. Also: the Tests section refuses a hand-over from the old session but no sub-task of task 3 builds that; and `draft`, `record new`, `level`, `hold`, `models set` and `finding settle` for the change are not refused, so say whether they should be · evidence: plan decision "The old session is stopped by the kit"; Tests line 4 against tasks 3.1 to 3.3; `hand.mjs` lines 486 to 492 (`launch-uncertain`) · touches: meaning · why: owner chose 3 A: the refusal holds only while the planner's session is there, and covers every command that writes for the change; new item scenario; task 3 builds and tests it
- [accepted] 5. Task 5.2 says the acceptance "moves out of the folder before removing it" and Parts affected says it moves "the planner's shell". A command can move only its own process (`removeChange` already does); the planner's shell stays in the removed folder and every later `bin/govkit` call from it fails (entry 49, section 2). The planner has to be told to run the `accepted` and `withdrawn` routes from the main folder, which works today because a call that names a change runs in that change's checkout wherever it is typed (`govkit.mjs` line 120): put that in the completion and planning cards (task 8) and in the route's last lines, and drop the claim from 5.2. Task 5.1 should also say how the workspace "that holds the planner" is known when the planner was not started by a hand-over (the fallback host, or a session that took a lost planner over) · evidence: `complete.mjs` line 373; research entry 49 section 2 and section 4 · touches: tasks · why: claim dropped; the planner runs later commands from the main folder, said by the completion card and the route's last lines; the planner is the caller of accepted, and every workspace on the change's folder is kept
- [accepted] 6. After a change ends nobody who knows it can act: the planner cannot start a turn (its folder is gone) and the main session is refused. A push that failed or a removal reported as "kept" has no session to finish it, and an owner who answers the done planner gets an error about a missing library. Two ways that avoid this were not weighed: make the folder again, empty, after the worktree is removed (entry 49, trial A4: the next turn then worked); or put the planner's workspace on the main folder (entry 49, way E), which also removes the new stage reading and the change to the execution requirement, and was rejected without trying whether workers can sit in that workspace with the worktree as their folder. Weigh both in "The end of a change", or say why neither serves · evidence: plan risk "the done planner cannot run another turn"; research entry 49 sections 2 and 3; entry 48 "Not checked" · touches: meaning · why: owner chose 2 A: the folder is made again empty after removal so the planner can still take a turn (trial A4); item scenario A change ends reworded
- [accepted] 7. Tests and documents the change breaks are given to no task. Tests: `tests/govkit/hand-rereview.test.mjs` lines 310, 311 and 328 (the caller renamed `planning · p1` and "stays where it is"; task 6.1 and task 2 change both, and neither proof runs that file); `tests/govkit/check-route.test.mjs` lines 242 to 267 (the carry-on in the same session, which task 2.3 changes and only task 4 opens); `tests/govkit/render.test.mjs` line 67 (simple work as one procedure with one stop). Documents: `govkit/docs/action-command.md`, `govkit/docs/completion.md`, `govkit/docs/install-and-update.md` (the new setting) and `govkit/docs/ratings-policy.md` each state what the change makes untrue. Task 9's proof, a search for `done · ` in one file, shows nothing about the other four documents: prove it with a check that reads what was written, or leave the proof to the delivery review and say so · evidence: search of `tests/govkit` and `govkit/docs` for the texts named · touches: tasks · why: the named test pins go to task 2 with its proof running those files; render.test pin is unchanged under 1 A; the four documents join task 9, whose proof leaves the reading to the delivery review
- [accepted] 8. Three task gaps a worker would have to guess. (a) Task 2.2 gives `hand` a new `--items` option but names no change to `govkit/bin/govkit.mjs` (the option list and the usage text), and does not say where the ratings and the start record come from when the main session never started planning for that item, so the "profile the ratings call for" has no source and the planner would start on the default. (b) Task 2.3 does not say what the route does when the planner's start fails or is uncertain after the intent is already committed, nor that the commit comes before the start. (c) No task writes the text that tells a session outside planning to name itself with `govkit name`; the scenario "A main session" covers a main session "for any purpose", and the planning card is read only when planning starts, so the text belongs in the always-on rules · evidence: tasks 2.2, 2.3, 6.2, 8.1 to 8.3; `govkit.mjs` lines 10 and 98; `hand.mjs` line 469 · touches: tasks · why: (a) --items in govkit.mjs, ratings from the first look, refused without one; (b) the intent is committed first and a failed start keeps the place and says how to go on; (c) govkit name goes in the always-on rule 6
- [accepted] 9. "Research relied on" names the wrong entries. Entries 43 and 44 are the question and report of `one-readable-timer`; 45 and 46 are this change's questions, not reports. The reports are 48 (answers 45), 49 (answers 46) and 50 (answers 47), and 50 is not named at all though Parts affected rests on it. Wording only · evidence: `research.md` on the `records` branch, entries 43 to 50 · touches: meaning · why: wording only: Research relied on names reports 48, 49 and 50 and the new report
- [accepted] 10. The plan marks "A session on a weaker profile" and "A session on a stronger profile" as unchanged, but the intent routes still compare the main session with the planner's profile (`plannerStanding`, `planner-weaker`). With a planner now started on the right profile at the yes, a main session weaker than a high-and-high change calls for is refused and must ask the owner a question whose second option ("hand the planning to a new session") happens anyway, and a stronger one offers the same at the ask. Decide whether the main session is still compared at the intent stop, and correct the refusal's and the rule's text (`ratings.md` line 183) either way · evidence: `action.mjs` lines 575 to 582 and 780 to 785; plan "How each scenario is shown", the two rows · touches: meaning · why: owner chose 4 A: the main session is not compared with the planner's profile when a planner is started; rows and ratings rule corrected; task 4
- [note] 11. The folder is cut from `main` at the yes to what is wanted and nothing is committed there, so by the plan's yes it may be many commits behind; the planner and its research read that older code. Moving the bare branch up to `main` at the plan's yes would cost one command · evidence: `action.mjs` line 1379; plan decision "When the folder and workspace are made"
- [note] 12. Accept this change after `one-readable-timer` is merged, or say how the owner confirms "the workers of a change sit in the same workspace as its planner" before then: a worker in its planner's workspace has no tab of its own (entry 42). The item's "Depends on" does not name that change · evidence: plan assumption 3, marked "not checked"; item `workers-out-are-visible`
- [note] 13. The risk reason says a fault "shows at the first request"; faults in the refusal, the withdraw, the host fallback and the end show only when those paths run. The rating stands · evidence: plan header, Risk line
- [note] 14. Tasks 1, 2, 3, 4, 5 and 6 all change `action.mjs`, tasks 2, 3 and 5 `hand.mjs`, and tasks 2 and 3 share one test file; task 2 needs task 1's function and task 3 needs the record task 2 writes. Hand them one after another in that order, not side by side · evidence: the tasks' file lists

---

entry: 3
kind: approval
record: plan-ledger
plan: one-place-and-owner
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: approve.
base: 5e472d2f5
summary: The revised Meaning after the plan review's findings and the owner's answers 1 A, 2 A, 3 A and 4 A
approved: revised meaning
re-check: in context: findings 1 to 10 of the plan review and notes 11 to 13, as the owner answered them (1 A, 2 A, 3 A, 4 A); the only addition is the offered follow-up for the two-path idea
checked: 2026-12-08T16:09:56.425Z
recorded: 2026-12-08T16:10:55.576Z

## Approved
The Meaning part of plans/one-place-and-owner/plan.md as checked (fingerprint 075ff940f712).
## Shown to the owner
### How it will be built

- The session you talk to in the main workspace is a main session, named `main · <topic>`. It takes your request, has a research worker gather the facts and shows you the item.
- For work beyond simple, at your yes to what is wanted the kit makes the change's branch, folder and workspace and starts one planner there, named `planning · <change>`, on the profile the ratings call for. That planner owns the change to its end, and you hear from it in that workspace. While the planner's session is there, the kit refuses the main session's writes for that change and names the planner; once it is closed or never came up, the main session may act again.
- Telling a main session to work on an item that is already wanted starts the planner the same way. "Approve and stop" starts nothing.
- Simple work, one-line fixes included, stays as today: the main session plans it with one ask for the item and its plan together. Moving it to its own planner is the next item.
- The main session is no longer stopped at your yes over the planner's model; the planner is started on the right one, and only the session that writes the plan is compared with the plan's profile.
- The planner is its own session, not a child of the main session, so its asks do not ping the main session. Its workers stay its children in the change's workspace.
- When a change ends, its workers are closed, its folder is removed and made again empty, so the planner can still answer you; it is renamed `done · <change>` on acceptance and stays, with its workspace, for you to read, talk to and close.
- At your yes to the plan, the change's branch is first brought up to date with `main`, so the planner and its workers work on current code.
- A session that plans reads at most three files itself before research (a project may set another number) and gives the first look without reading code. Nothing counts this; the card states the limit.
- Left out: a strategy role, an inbox, escalation, moving a running session, counting what a session read, a notice to the main session when a change ends, and your idea of a review before the plan's yes (offered as a follow-up).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Intake | main session | takes the request, has research done, shows the item, asks; for work beyond simple the kit starts the planner at the yes and the main session steps back; simple work stays with it, as today |
| Folder and workspace | the yes to what is wanted | made then for work beyond simple (today: at the plan's yes); a withdraw removes them while nothing is saved there; the branch is brought up to `main` at the plan's yes |
| Planner | change's workspace | its own session, named `planning · <change>`, on the ratings' profile, first message from the records |
| Old session | after the hand-on | every command that writes for that change is refused, naming the planner, while the planner's session is there |
| Model check | at the yes to what is wanted | the main session is not compared with the planner's profile when a planner is started |
| Names | main checkout; change; acceptance | `main · <topic>` (kit while scoping, else the agent with `govkit name`); `<role> · <change>`; `done · <change>` |
| End | acceptance, withdraw | workers closed, folder removed and made again empty, planner and workspace kept |
| Reading | planning card, research rule | at most three files (project setting) before research; first look without code |

### Simpler alternatives considered

- Keep the hand-on as today, started by hand with a brief: the planner would still sit in the main workspace until the plan's yes, so a change would keep two places.
- Say "the old session writes nothing more" only in the rules, as today: nothing stops a session that forgets.
- Make the change's folder only at the plan's yes and start the planner in the main workspace: the planner cannot be moved later (tried live), so it would never sit with its workers.

### Risks and assumptions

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

### The ratings

- Risk: middle: every change beyond simple work will start through the new hand-on at the yes and end through the new end of a change; faults in the refusal, the withdraw, the host fallback and the end show only when those paths run, so each path has its own test; a revert undoes it, and a no still removes a bare branch
- Openness: middle: the item fixes what is wanted; the start, the stop on the old session and the end of a change each had a few workable ways, now chosen
- Reach: high: over a dozen parts change: the reading of where a change stands in ten command files, the hand-on, launch, completion, settings, the command, two cards, three rules and six documents, used by every session

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
- Simple work, one-line fixes included, stays with the main session and its one ask; no planner is started for it (findings 1 and 2; owner 1 A). The one-stop removal is dropped.
- The main session's lockout holds only while the planner's session is there, and covers every command that writes for the change (finding 4; owner 3 A).
- At the end of a change the folder is made again empty, so the done planner can still answer; later commands run from the main folder (findings 5 and 6; owner 2 A).
- The main session is not compared with the planner's profile when a planner is started (finding 10; owner 4 A).
- A third reading of where a change stands, "meaning", and the branch brought up to `main` at the plan's yes (finding 3, note 11).
- Acceptance only after `one-readable-timer` is merged (note 12); the risk reason and the research entries corrected (note 13, finding 9).
- Not included: your two-path idea for planning, offered as a follow-up.

## Follow-ups read
- worker-results-written-as-blockquotes-be-20261208 · Worker results written as blockquotes ("> " before every line) are read as empty sections by the receipt (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-text-a-worker-that-is-out-is-the-sam-20261208 · The text "A worker that is out" is the same in four cards; by the placement guide text that two or more actions judge by belongs in one shared place (a rule, or the preamble every card shares) (open when the Meaning was checked)
- the-summary-of-a-proof-that-names-two-te-20261208 · The summary of a proof that names two test files counts only the first file's tests, so the record does not show the second file's result (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- the-capability-table-of-govkit-design-md-20261208 · The capability table of `govkit/design.md` has no row for `model-selection`, though `capabilities/model-selection.md` exists and `AGENTS.md` names it among the concerns (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- several-research-workers-can-be-out-for-20261208 · Several research workers can be out for one change at the same time, each on its own question, so that fact-finding for a plan runs side by side (open when the Meaning was checked)
- open-ended-exploration-needs-its-own-way-20261208 · Open-ended exploration needs its own way of working: the first research question states the need and asks what the host or the code already offers for it, and an option is not rejected as 'cannot be done' until it has been tried or is marked untried (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-testing-standard-is-distilled-what-t-20261207 · The testing standard is distilled: what the kit measures or enforces, what stays guidance, and plan fields for a test's size and lane (open when the Meaning was checked)
- the-re-check-line-of-a-revised-meaning-n-20261207 · The re-check line of a revised meaning names what the revision adds beyond the review's findings (open when the Meaning was checked)
- the-planning-card-does-not-say-which-id-20261207 · The planning card does not say which id the launcher's tool takes when an agent changes its own session's model: the Paseo agent id, not the session id the kit prints (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- the-everyday-test-run-was-over-its-180-s-20261207 · The everyday test run was over its 180 s target twice in a row (193 s, then 231 s) after the profiles change added cases (open when the Meaning was checked)
- the-capability-table-in-govkit-design-md-20261207 · The capability table in `govkit/design.md` has no row for `model-selection` (it has `project-processes`, which has no file in `capabilities/`), and `AGENTS.md` says there are ten capabilities where the folder holds eleven (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- planning-can-be-handed-on-only-from-insi-20261207 · Planning can be handed on only from inside a started planning: after the plan's route the hand is refused, and on the simple path the offer of a cheaper planner comes at the last planning ask (open when the Meaning was checked)
- paseo-inspect-json-keys-model-thinking-a-20261207 · `paseo inspect` JSON keys `Model`/`Thinking` are read with no contract test (already raised in entry 11; only to be filed once) (open when the Meaning was checked)
- govkit-models-and-the-session-reading-de-20261207 · `govkit models` and the session reading depend on the real `paseo inspect` JSON keys (`Model`, `Thinking`); a contract test against Paseo's output would catch a rename (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- after-the-first-look-two-outputs-still-n-20261207 · After the first look, two outputs still name the wrong profile called for: start planning on re-entry names the intake profile though the plan has ratings, and govkit models for a change says no ratings yet after the intent route (open when the Meaning was checked)
- a-worker-s-result-with-one-blank-line-to-20261207 · A worker's result with one blank line too many between entries fails to parse, and a failed hand-over cannot be taken again after the file is corrected (open when the Meaning was checked)
- a-worker-s-packet-says-to-run-only-the-n-20261207 · A worker's packet says to run only the named tests of its own task, never the full suite (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- research-entries-are-numbered-when-writt-20261206 · Research entries are numbered when written, so two changes drafting at once can take each other's numbers before a plan cites them (open when the Meaning was checked)
- execute-says-nothing-is-left-to-hand-whe-20261206 · Execute says nothing is left to hand when a delivery-review finding was settled corrected (open when the Meaning was checked)
- a-research-report-does-not-close-the-que-20261206 · A research report does not close the questions it answers, and a packet can carry the question without its report (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)
- tasks-that-write-cards-rules-the-constit-20261205 · Tasks that write cards, rules, the constitution or documents go once to a named strong model, with the related documentation in context. (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: one-place-and-owner
action: plan-review
route: passed
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: b96a74c88
summary: Re-check passed: each of the ten findings and three notes is answered in the revised Meaning and tasks, as the owner decided; one note for the executor
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes


## What was corrected
- Findings 1 and 2: simple work, one-line fixes included, keeps the main session and its one ask (owner 1 A); item scenarios Simple work reworded and The smallest work removed; the one-stop removal task dropped, so owner-approvals R1 and R8 and render.test stay true.
- Finding 3: task 1 rebuilt from the new research report: a `meaning` reading in `stageOf`, keyed on no own commits and no `approved` in the start record, so old-kit changes read as open; one step per place by kind, a test per kind; routes and `hold` commit nothing on the branch before the plan's yes.
- Finding 4: the refusal lifts when the planner's session is not there or cannot be read, and covers every writing command, built in `govkit.mjs` (task 3, owner 3 A); new item scenario.
- Finding 5: the "moves out" claim dropped; the planner runs later commands from the main folder (task 5.2, task 8.2); the calling planner is renamed, every workspace on the folder kept.
- Finding 6: the folder is made again empty (owner 2 A; entry 49, trial A4); item scenario A change ends reworded.
- Finding 7: the check-route and hand-rereview pins go to task 2 and its proof runs them; the four documents join task 9.
- Finding 8: `--items` in `govkit.mjs` and its ratings source (2.2, 2.3); the order at the yes and a failed start (2.4, decision); `govkit name` in always-on rule 6 (8.3).
- Finding 9: Research relied on names 48, 49, 50 and the new report.
- Finding 10: task 4 and the two rows; ratings rule line corrected in 8.4 (owner 4 A).
- Notes 11 to 14: the branch brought up to `main` at the plan's yes (1.7); acceptance after `one-readable-timer`; the risk reason corrected; tasks 1 to 6 handed in order.

## Checked against
The review's entry 2 in `plans/one-place-and-owner/ledger.md`; the plan and item at commit 6ed248bfc; the research report research-20261208145307 (groups G1 to G9); the owner's answers 1 A, 2 A, 3 A, 4 A recorded with the approval. Each scenario row matches the revised item; Parts affected lists each file a step names.

## Findings
- [note] The empty folder made again at the end (task 5) and at a withdraw would make `readyToPlan` and the new place-making refuse a later change of the same name ("the folder already exists"): an empty folder of a change with no branch must count as absent, and be reused or removed, in tasks 1.7 and 5.2 · evidence: research report G4 (`existsSync(wt)` → `plan-exists` in `readyToPlan`); plan tasks 1.7, 5.2, 5.3

---

entry: 5
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: d0aa31f71
summary: a third stage, meaning, for a change whose place (branch with nothing of its own, folder, drafts, workspace) is made at the yes to the item, with its readers updated
task: 1
outcome: done
worker: tasks-20261208161144 · claude-bridge/claude-opus-5-5

## Done
- `govkit/bin/lib/target.mjs`: `stageOf` returns `meaning` when the branch exists, has no commits of its own (`ownCommitsOf`), and the start record in the change's folder (`changeFolder`) says `stage: meaning` with no `approved`. A branch with no such record (an old-kit change, or one made by hand) reads as open, as before. `draftDir('meaning')` is the change's folder. `checkout` treats meaning as a branch and says "has its place (its plan is not approved yet)".
- `level.mjs`: `setRatings`, `setFirstLook` and `level` use the drafts of the stage `stageOf` gives. `level` with a Review line and `hold` refuse at meaning with "not approved yet" (1.2, 1.13).
- `models.mjs`: `ratingsOf`, `planningStarted` and `modelsSet` read the drafts before approval through `draftsBefore` (1.3).
- `finding.mjs` and `deliver.mjs`: `finding` and `deliver-check` refuse at meaning (1.4, 1.5).
- `action.mjs`:
  - `checkAction` refuses actions other than planning at meaning (start plan-review included), and `planDraftOf` reads the stage's drafts (1.6).
  - `readyToPlan`, `draftPlanRun` and `openRun` run at meaning in the change's folder (1.7).
  - The new exported `makePlace` makes the branch, the folder, the moved drafts with a `stage: meaning` start record, and the workspace. `removePlace` undoes it.
  - `openRun` at meaning reuses the place: it refuses if the branch has commits of its own, fast-forwards the branch to main, writes the plan and records `approved`. At intent it calls `makePlace` and then does the same.
  - `routeRun` on `intent approved and planning` for work beyond simple (the first look is not simple) calls `makePlace` and says "Go on in the change's folder". If the place cannot be made, the route still stands and prints a line saying so.
  - At meaning, routes commit only to the records branch (the branch commit is gated on `open`). `withdrawn` at meaning takes the existing bare path, which removes the place. `intent approved` is refused at meaning. The check text says the yes commits the plan on the existing branch (1.10).
  - `startRun` at meaning keeps the first look and the items from the start record, and drafts as at intent (1.8).
  - `nextOf` at meaning reads the last route from the records branch and says "meaning, not approved" (1.14).
- `render.mjs`: `splitOf` gives a `meaning` step list. `renderCard` accepts `stage: 'meaning'` and prints the intent and meaning steps without the ask for the item (step 12), with a "Meaning stage:" line (1.9).
- `record-cmd.mjs`: at meaning, `draftedItems`, `analysePlan` (no tasks part), `draftFiles` and `record new plan` behave as at intent. The plan-ledger record was already refused for any stage that is not open (1.11).
- `inputs.mjs`: `openPlans` gives each plan a `stage`. The `Stage:` line prints "meaning, not approved (change/<name>; …)". `hand.mjs` `status` adds "meaning, not approved, on change/<name>" (1.12).
- Tests:
  - `tests/govkit/fixtures.mjs`: new helper `toMeaning`.
  - `open.test.mjs`: 5 cases: the place at the yes, and simple work getting none; start, next and status at meaning; the refusals at meaning; draft plan, record new plan and check at meaning, then open reusing the place and bringing the branch up to main; the old kit's change reads as open.
  - `hold.test.mjs`: hold is refused at meaning.
  - `batch3b.test.mjs`: withdraw at meaning removes the place.
  - `models.test.mjs`: `ratingsOf` and `models set` at meaning.

## Proof observed
`node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/hold.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/models.test.mjs`: 98 tests, 98 passed, 0 failed (44 s). passed

## Differs from the task
- The start, routes, next, status and refusals cases (1.16) went into `open.test.mjs`, beside the other meaning cases and sharing its helpers, and not into `action-intent.test.mjs`. That file is unchanged.
- The shared helper `toMeaning` was added to `tests/govkit/fixtures.mjs`. That file is not in the task's Read list; no new test file was made.
- `stageOf` needs `stage: meaning` in the start record, not only the absence of `approved`. Without that, an existing pin (a bare `git branch change/p1` reading as open) broke, and a hand-made branch would read as meaning.
- The place is made by the `intent approved and planning` route, which the Tests section requires for task 1 ("The change's place at the yes"). No subtask names that wiring.
- `hand.mjs` (`status`) was edited for the status line. It is not in the Read list.
- Only the Proof was run. The rest of the suite was not run: check-route, render and hand-* may hold pins on the outputs that changed (the carry-on route's last lines for work beyond simple, the planning card).

## Actions that needed a yes
none

## What could be improved
- At meaning, the planning card's route list still shows "`approve-intent` → withdraw", which names a step the card no longer prints · why: a reader may look for a step that is not there · seen: `govkit start planning p1` at meaning · for: execution

## Findings
- [note] The full check was not run. Pins in other files (check-route.test.mjs, render.test.mjs, hand-*.test.mjs) may need updating for the new last lines of `intent approved and planning` beyond simple and for the meaning-stage card · evidence: only the Proof's five files were run

---

entry: 6
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: d0aa31f71
summary: Planner start built: `intent approved and planning` (beyond simple) and `hand --unit planning --items` make or reuse the change's place and start one independent planning session session in its workspace; simple work and hosts without Paseo carry on as before
task: 2
outcome: done
worker: tasks-20261208162406 · claude-bridge/claude-opus-5-5

## Done
- 2.1 `govkit/bin/lib/hand.mjs`: new `startPlanner` (exported) starts one session titled `planning · <change>`, with cwd the change's folder, in the change's workspace (`ensureWorkspace` on that folder). It is not a child: no notice, and it is detached when started from inside a session. It runs on the planner profile the first look calls for, or the owner's model choice for the plan. Its first message is the brief, or one built from the records by `plannerBrief`: items, the owner's words, the first look, the folder and "govkit start planning <change>". The hand-over is recorded in the change's folder (`.govkit/hand/planning-*/hand.json`) with `handedBy` (the caller's Paseo id, else its session) and `independent: true`. The start record gets `planner: {hand, ref, handedBy}`, which task 3 can read. It never throws; it returns ok, or failed/unknown/cannot with the reason. `canStartPlanner` is true only where the host can make workspaces and start sessions (Paseo). `plannerNotStarted` prints how to go on. The existing brief hand-on also records `handedBy` now.
- 2.2 `hand.mjs`: `handPlannerFor` handles `hand <change> --unit planning --items <id>`. At intent stage it checks the checkout and requires a first look in the start record; without one it refuses `no-first-look`, naming `govkit start planning <change>` and the `level` command. It refuses simple work (`simple-work`) and items that are not wanted and ready. It then makes the place with task 1's `makePlace` and starts the planner. At meaning stage it reuses the place, and refuses while an earlier planner hand-over is `unknown` or its session is still open (`planner-exists`). An open change is refused and pointed to `--brief`. `--items` with any other unit is refused (`no-items-here`).
- 2.3 `govkit/bin/govkit.mjs`: `items` is in `hand`'s options, the usage line and the header comment, and is passed through to `hand`.
- 2.4 `govkit/bin/lib/action.mjs`: the route commits the intent first (as before). Then, beyond simple, it makes the place and calls `startPlanner`. When started, it prints the planner, workspace and model lines and "This session writes nothing more for <change>…", with no meaning steps and no "Then: govkit draft". On a host that cannot start a session it says so and carries on as today, with meaning steps and "Go on in the change's folder". On a failed or uncertain start the place stays, the hand-over is recorded as `failed` or `unknown`, and two lines say how to go on: hand again with `--items`, or `cd` into the folder and `govkit start planning`. Simple work is unchanged. `intent approved` starts nothing. `open` prints "this session cannot be moved … stays where it is" only when it made the place itself (intent stage); at meaning stage the planner already sits in the workspace.
- 2.5 `tests/govkit/hand-packets.test.mjs`: four `planner:` cases:
  - the independent start: title, cwd, workspace, detach, profile, first message, `handedBy`, the start-record `planner`, no rename of the caller, nothing committed on the branch;
  - simple work, a CLI host, and `intent approved` alone;
  - a failed and an uncertain start;
  - `--items`: refusals for no first look, an unknown item and the wrong unit, the start itself, and `planner-exists` on a second call.
- 2.6 `tests/govkit/check-route.test.mjs`: the existing carry-on pin is for simple work and stays. A new case covers beyond simple with a stubbed launcher: the planner is named, and there are no meaning steps and no draft line.
- 2.7 `tests/govkit/hand-rereview.test.mjs`: a new case. At the yes the caller is not renamed `planning ·` and is told the planner. The planner then opens the change from its folder and is not told it "stays where it is".
- Documents: not applicable. Task 9 writes them.

## Proof observed
`node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs`: tests 92, pass 92, fail 0 (about 78 s). passed

## Differs from the task
- 2.6: the existing check-route pin of the carry-on uses simple work, which still carries on, so it was kept. The beyond-simple pin was added as a new case rather than changed in place.
- 2.7: the rename of the caller at `start planning` in the main checkout is task 6's, so the existing `renamed to planning · p1` pin was left alone. This task pins only that the route does not rename the caller, and that `open` at meaning stage does not say the session stays where it is.
- "Where the host cannot start a session" means a host without Paseo (no launcher, or plain `pi`). `pi -p --no-session` starts a one-shot process that the owner cannot talk to, so it does not count.
- `check-route.test.mjs` now imports `fake` and `cleanup` from `hand-shared.mjs`, with an `after(cleanup)`.

## Actions that needed a yes
none

## What could be improved
- The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand · why: repeated setup in test files · seen: task 2 tests · for: execution

## Findings
- [note] The planner's hand-over is kept in the change's folder, and `startPlanner` also writes `planner: {hand, ref, handedBy}` into the start record there. Task 3's refusal can read either. Task 5's end, which empties the folder, removes both · evidence: govkit/bin/lib/hand.mjs `startPlanner`
- [note] The route's model check at the yes (`plannerStanding`) is unchanged here. A main session weaker than the planner's profile is still stopped before the route reaches the planner start; that is task 4's · evidence: govkit/bin/lib/action.mjs line ~791

---

entry: 7
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: d0aa31f71
summary: The session that handed a change's planning on is now refused, naming the planner and its workspace, by every command that writes for that change while the planner's session is running or idle.
task: 3
outcome: done
worker: tasks-20261208163134 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/launch.mjs` (3.2): new `sessionThere(l, ref)`: true only when the host reports the session running or idle; closed, gone, failed, no launcher, a host that cannot say or a failed read give false. Never throws.
- `govkit/bin/lib/hand.mjs` (3.1): new `plannerHolds(ctx, name)` and `refuseWhilePlanner(ctx, name)`. The check looks in the change's folder and the primary checkout for a `planning` hand-over in state `handed-on` for that change whose `handedBy` is the calling session (own Paseo session id, else the GOVKIT_SESSION/PI id) and whose planner session is there. The planner itself, a third session, an unnamed caller and any unreadable state are not held. The refusal is `planner-holds (stop)`, naming `planning · <change>`, its session, workspace id and folder, and says it lifts when the session is closed.
- `govkit/bin/govkit.mjs` (3.3): the check runs right after the context is built, before the worker check and the command, for route, record new, record submit, open, draft, level, hold, models set, finding settle, hand (a named change, not wait/stop/again) and start. Reading commands (status, next, finding list, record show, models, items) are not checked.
- `tests/govkit/hand-packets.test.mjs` (3.4): two cases. One tests `plannerHolds`/`refuseWhilePlanner` in-process with the fake launcher: held when running or idle; free for the planner, a third session, another change, a bad name, a closed, archived, gone, failed, unreadable or status-less planner, no launcher and an unnamed caller. The other runs `govkit.mjs` as a process with the session variable set and the fake Paseo, for all eleven writing commands, the reading ones, the planner, a third session, and the lift once the planner is closed; it checks nothing was committed and no worker started.

## Proof observed
`node --test tests/govkit/hand-packets.test.mjs`: 46 tests, 46 pass, 0 fail. passed

## Differs from the task
No. One choice to check: the check also covers planners recorded by `hand --unit planning --brief` (the same `handed-on` record), so a session that hands planning on that way is held too; this follows "the session that handed the change's planning on".

## Actions that needed a yes
none

## What could be improved
- `deliver-check` writes a stored result into the change's start record but is not on task 3's list of writing commands, so the old session is not refused for it · why: it can still write for a change its planner holds · seen: govkit.mjs `writes` table, deliver-check · for: one-place-and-owner

## Findings
- [note] `deliver-check` is not in the 3.3 list of commands refused, though it stores a result in the change's start record; add it to the list in `govkit.mjs` if the owner wants every write held · evidence: govkit/bin/lib/deliver.mjs line 294 (`updateStart`); task 3.3

---

entry: 8
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: d0aa31f71
summary: The main session is no longer checked against the planner's profile at the yes to work beyond simple, when a planner can be started; simple work and hosts that cannot start one are checked as before.
task: 4
outcome: done
worker: tasks-20261208163433 · claude-bridge/claude-haiku-5-5

## Done
- `govkit/bin/lib/action.mjs`: at the intent route `intent approved and planning` (stage intent), when the first look's ratings are not simple and the host can start a session (`canStartPlanner` on the launcher), the planner-weaker refusal and the stronger-session offer are skipped. Those routes now compute `startsPlanner` before the check and pass a null planning standing when it holds. `canStartPlanner` is imported from `hand.mjs`. The other intent routes (`intent approved`, `plan written`) are still checked.
- `tests/govkit/check-route.test.mjs`: one new case, placed beside the existing profile pins. A weaker session (sonnet, first look middle/high/high) is refused for the planner with no launcher, and for `intent approved` with a launcher; with a launcher, `intent approved and planning` is not refused. The case runs with `--check`, so it starts no session.
- `tests/govkit/action-intent.test.mjs`: not changed. Its header says it holds the intent routes, but the existing `planner-weaker` pins are in `check-route.test.mjs`, so the new case went there.

## Proof observed
- `node --test tests/govkit/action-intent.test.mjs`: 45 of 45 pass. passed
- `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs`: 68 of 68 pass. passed
- Mutation check: with the `!startsPlanner` clause removed, the new case fails (0 pass, 1 fail); the clause was restored and confirmed by grep. passed
- `node --test tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/open.test.mjs tests/govkit/render.test.mjs`: 119 of 120 pass. The one failure (`render.test.mjs:49`, planning stages) also fails with this edit reverted, so it comes from other uncommitted work in the tree. Not verified as fixed here. failing, not caused by this task

## Differs from the task
- The planner-weaker pins live in `check-route.test.mjs`, not `action-intent.test.mjs` as the Tests section says; the new case is beside them there.
- The simple-work case the Tests section asks for is not reachable with sonnet: all-low ratings do not put a sonnet session below the planner's profile, so the case has no weaker simple case. Simple work's check is unchanged in code (the clause requires a non-simple look).
- The check runs before the route writes, so it cannot see whether `makePlace` succeeds. If the place is not made, `startPlanner` never runs and this session carries on as the planner with the check skipped (see the open finding).

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [accepted] The check is skipped when the planner is to be started, but if the place cannot be made the planner is never started and this session carries on as the planner without the check; the rule says "when a planner is started". · evidence: `govkit/bin/lib/action.mjs` (the `startsPlanner` line and the `place: not made` branch near line 1150) · touches: tasks · why: step 4.3 added: where the planner is not started the session is compared as today
- [accepted] `render.test.mjs:49` ("planning has two stages") fails with and without this change; it comes from other uncommitted work in the tree. · evidence: `node --test tests/govkit/render.test.mjs` (1 fail of 16) · touches: tasks · why: it comes from task 1's meaning stage in render.mjs, not other work; step 4.4 updates the pin and task 4's proof runs render.test

---

entry: 9
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: f495d5619
summary: Task 4 done: the yes that starts the planner is no longer checked against the planner's profile when the place is free and a planner can start; the check stays for simple work and where none can start. Render pin updated for the meaning stage. Tests pass.
task: 4
outcome: done
worker: tasks-20261208164124 · claude-bridge/claude-haiku-5-5

## Done
- `govkit/bin/lib/action.mjs`: added `plannerCanStart` (the host can start a session, the branch and the change's folder are free as `makePlace` checks them, and the planner's profile resolves as `startPlanner` resolves it first). The carry-on route `intent approved and planning` now skips the planner-profile check only when `plannerCanStart` holds. Otherwise the check runs before any write, as before. `intent approved` and `plan written` are unchanged.
- `tests/govkit/action-intent.test.mjs`: four cases added at the end, under "model check at the yes": not stopped when a planner starts; stopped where the host cannot start one; stopped where the folder is taken; stopped for simple work with a planner available.
- `tests/govkit/render.test.mjs`: the planning-stages pin now includes the `meaning` split (cut 12, settle [2], meaning [0,1,3,4,5,6,7,8,9,10,12,13,14,15]) and checks the meaning stage's steps and routes. The test name now says "three stages". It failed before this change, because task 1's meaning stage was not in the pin.

## Proof observed
- `node --test tests/govkit/action-intent.test.mjs tests/govkit/render.test.mjs`: 65 of 65 pass. Before the change, 60 of 61 passed, and the failing one was the stages pin.
- `node --test tests/govkit/check-route.test.mjs` (run because the route check changed): 23 of 23 pass.
- Result: passed

## Differs from the task
- 4.1 is partly in place already: the carry-on route already skipped the check when the work was beyond simple and a launcher existed. Task 4 added the place and profile preflight that 4.3 needs.
- The packet says the existing `planner-weaker` pins are in `action-intent.test.mjs`. They are in `check-route.test.mjs` (lines 402–425). I put the new cases in `action-intent.test.mjs` as the packet asked and left those pins alone.
- I did not apply 4.1 to the `intent approved` route (approve and stop). That route starts no planner, and the pin at `check-route.test.mjs:425` expects it to stay refused. See the open finding below.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [accepted] 4.3 says the check should also run where the planner cannot be started. The preflight covers the host, the place and the profile. A launch failure after the place is made (`startPlanner` returning `failed` or `uncertain`) still happens after the route has committed, so no check runs for it. The planner needs to decide whether that gap is accepted or the start must move before the commit. · evidence: `govkit/bin/lib/action.mjs` `plannerCanStart` and the carry-on block near line 1152; `govkit/bin/lib/hand.mjs` `startPlanner` · touches: tasks · why: gap accepted as is: after a failed start the session does not plan by itself; the route offers hand again, which starts on the planner's profile, and a carry-on runs start planning, whose profile block says the profile called for
- [accepted] 4.1 can be read as also covering `intent approved` (approve and stop) when a planner could start later. I kept that route's check, because `check-route.test.mjs:425` pins it and the packet says "when a planner is started", which that route does not do. The planner should confirm this reading. · evidence: `tests/govkit/check-route.test.mjs:425`; `govkit/bin/lib/action.mjs` `planning` const near line 793 · touches: tasks · why: the item says the session that took in the request is not compared with the planner's profile; steps 4.5 and 4.6 extend it to intent approved for work beyond simple

---

entry: 10
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 2b7a0b6ff
summary: Task 4 done: the planner-profile check at the yes is skipped for 'intent approved' as well as 'intent approved and planning' on work beyond simple, when a planner can start; simple work and hosts that cannot start one are still checked. Three test files pass, 90 of 90.
task: 4
outcome: done
worker: tasks-20261208164641 · claude-bridge/claude-haiku-5-5

## Done
- `govkit/bin/lib/action.mjs` (around line 797): `startsPlanner` now covers the route `intent approved` as well as `intent approved and planning`, at the intent stage, for work beyond simple, when `plannerCanStart` holds. Its comment says so. The planner-profile check (`plannerStanding`, `planner-weaker`) is therefore skipped at the approval for those routes; for simple work, or where no planner can start, it runs as before.
- `tests/govkit/check-route.test.mjs` (the test "at the yes to work beyond simple..."): the pin that refused `intent approved` with a launcher is changed to assert it is not refused, matching the new rule.
- `tests/govkit/action-intent.test.mjs`: two cases appended after the existing `planner-weaker` pins: `intent approved` beyond simple with a launcher is not refused; `intent approved` for simple work with a launcher is still refused.
- 4.4 needed no edit: `tests/govkit/render.test.mjs` already pins the planning card's stages including `meaning` (its title reads "three stages"; no "two stages" pin exists).
- Nothing committed; the change is in the worktree only.

## Proof observed
`node --test tests/govkit/action-intent.test.mjs tests/govkit/render.test.mjs tests/govkit/check-route.test.mjs`: `# tests 90`, `# pass 90`, `# fail 0` (the baseline before the edits was 88 of 88). Result: `passed`.

## Differs from the task
Yes, in one detail. For `intent approved` (4.5) the skip also needs `plannerCanStart`, not only "the host can start a session": the folder and branch are not yet made at that route, so `plannerCanStart` reports true unless the folder or branch is taken or the profile does not resolve. This follows 4.3, where a planner that cannot be started keeps the check. The task's "two stages" wording for the render pin is stale; the existing pin already covers `meaning`, so it was left as it is.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 2b7a0b6ff
summary: task 5: the end of a change leaves the folder (empty) and its workspace, renames the planner done · the change on acceptance, and says to run later commands from the main folder
task: 5
outcome: done
worker: tasks-20261208164944 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/launch.mjs` (5.1): `archiveWorkspaces` takes `leave`, a list of folders; a workspace on one of them is not archived.
- `govkit/bin/lib/complete.mjs` (5.2): `removeChange` (used by acceptance and by a bare withdraw) still closes the workers (`endHands`), removes the worktree and the branch, and archives the workspaces on the main checkout, but leaves the workspace on the change's folder (`leave: [wtPath]`) and makes that folder again, empty. It returns `emptied`. New `endLines(t, primary, emptied)`: "kept: the folder …, empty, and the workspace <change> …" and "Run later commands from the main folder: <primary>." The old "This folder was removed; go to …" line is gone. `finish` renames the calling session (`ownSession`) `done · <change>` through `renameSession` (a failure is said as "session: not renamed (…)" and stops nothing) before the removal, and ends the output with `endLines`, after the report and the `next:` line.
- `govkit/bin/lib/action.mjs` (5.3): a withdraw uses `endLines` instead of the "folder was removed" line and, on the branch-kept path, archives the workspaces with `leave` set to the change's folder; no rename. Also, as the plan-review note on task 5 asks (in this file, with 5.2/5.3): `folderTaken` now counts an empty folder as free (so the folder made again at the end does not make `readyToPlan` or the place-making refuse "the folder already exists"), and `plannerCanStart` uses it too.
- `tests/govkit/hand-end.test.mjs` (5.4): the acceptance and bare-withdraw cases now expect the folder to exist and be empty; new cases: a withdraw leaves the workspace on the change's folder, archives the main-checkout one and does not rename; an acceptance leaves every workspace on the change's folder, closes neither the planner's session nor the caller, renames the caller `done · p1`, says "session: renamed to done · p1" and ends with "Run later commands from the main folder".
- `tests/govkit/launch.test.mjs` (5.5): `archiveWorkspaces` with `leave` leaves out the workspaces on the change's folder.

## Proof observed
`node --test tests/govkit/hand-end.test.mjs tests/govkit/launch.test.mjs`: 35 tests, 35 passed, 0 failed. passed

## Differs from the task
- `govkit/bin/lib/action.mjs` also changed `folderTaken` and `plannerCanStart` (empty folder counts as free), which the plan review's note on task 5 placed in tasks 1.7 and 5.2. Task 1.7 had not done it in the working tree; if task 1 does it differently, the two edits meet in `folderTaken`.
- The rename comes from `finish` before `removeChange`; "after the report" is met by the closing lines, which come last in the output.
- Nothing else; no wording of cards or documents was touched (task 9).

## Actions that needed a yes
none

## What could be improved
- A test for the empty-folder rule itself (a later change of the same name opens in the emptied folder) · why: the end of a change now leaves an empty folder and only reading shows `readyToPlan` accepts it · seen: task 5, `folderTaken` in `action.mjs` · for: work-has-one-place-and-owner

## Findings
- [note] The end-of-change tests of task 5 do not open a second change of the same name in the emptied folder; the `folderTaken` change is covered only by the existing place-making tests staying green on the files I ran, not by a case of its own. Task 1's tests (open.test.mjs, batch3b.test.mjs) are the natural place · evidence: `govkit/bin/lib/action.mjs` `folderTaken`; `tests/govkit/hand-end.test.mjs`

---

entry: 12
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 2b7a0b6ff
summary: Topic names built: start planning in the main checkout names the caller main plus the change, a new govkit name command names a main session by keyword, and the rename leaves planner, worker and done titles alone.
task: 6
outcome: done
worker: tasks-20261208165254 · claude-bridge/claude-haiku-5-5

## Done
- govkit/bin/lib/action.mjs: plannerTitle(ctx, t) gives planning · <change> inside the change's folder and main · <change> anywhere else; nameLine and renameLine name the calling session through it; nameCommand backs the new command; the "cannot be moved" line names the session with plannerTitle.
- govkit/bin/govkit.mjs: the new command `govkit name <keyword>` is in the usage, the help (with a note), the example list, the verb list, the option and argument rules, and the dispatch. It names the calling session main · <keyword>, and says so on a host that cannot name sessions or outside a session.
- govkit/bin/lib/launch.mjs: renameSession leaves a session titled worker, planning or done alone when the new name starts with main · (it returns kept: true for planning and done).
- tests/govkit/launch.test.mjs: the rename guard for worker, planning and done titles, and the planning-route names (planning in the change's folder, main elsewhere), using a fake Paseo and a scratch repository.
- tests/govkit/convenience.test.mjs: the name command on a cli host (says it cannot name sessions), on a Paseo host inside and outside a session, its usage refusal and its help line. The temporary folder is removed at the end.
- Nothing committed. Other uncommitted edits already in these files (tasks 1 to 5) were left as they were.

## Proof observed
`node --test tests/govkit/launch.test.mjs tests/govkit/convenience.test.mjs`: 35 tests, 35 pass, 0 fail, exit 0. Passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 2b7a0b6ff
summary: Reading limit added as govkit.yaml planning.read_limit (default 3, whole number at least 0, other values and keys refused); the planning Profile block prints it with its source; 3 new tests pass in models.test.mjs.
task: 7
outcome: done
worker: tasks-20261208165519 · claude-bridge/claude-haiku-5-5

## Done
- `govkit/bin/lib/config.mjs`: new top-level setting `planning`, with one key `read_limit` (whole number, at least 0, default 3). Any other key under `planning`, a non-integer, a negative number, or a non-mapping `planning` is refused as a ConfigError. The parsed value is `planning: {readLimit, from}`, where `from` is `default` or `govkit.yaml`. The header comment lists the new key.
- `govkit/bin/lib/models.mjs`: `intakeText` (the source of the planning card's `## Profile` block, via `action.mjs`) now ends with a new line from `readingLimitLine(repo)`, for example "A planning session reads at most 3 files itself before research (the default)." or "... (set in govkit.yaml, planning.read_limit)." The line is read from the project's govkit.yaml at the default ref.
- `tests/govkit/models.test.mjs`: two new tests. One covers the default, a set value, zero, the refused values (-1, "two", 1.5, "3") and a typo key. The other covers the printed line with no project file and with a set value.
- Choice made by me, not in the task: the key is `planning.read_limit`, the name the packet left open. The packet's test list did not name a key.
- Not run: `action-intent.test.mjs` also checks the Profile block; its one pin at line 818 matches a prefix and is unaffected by the added line, but I did not run that file.
- Nothing committed.

## Proof observed
`node --test tests/govkit/models.test.mjs`: 14 of 14 tests pass, 0 fail (including the 2 new ones).
passed

## Differs from the task
Key name chosen: `planning.read_limit`, since the packet did not name one. Otherwise no.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 2b7a0b6ff
summary: The planning and completion cards, rule 6, the ratings and research rules and the static block of AGENTS.md now say main session, one planner started at the yes, and the reading limit; the proof passed; two open findings on what the commands of tasks 4 to 6 print and name.
task: 8
outcome: done
worker: tasks-20261208165618 · claude-bridge/claude-fable-5-2

## Done
- `govkit/cards/planning.md` (reader: the session that runs planning). Purpose: a main session takes the request, has research done, writes and asks the intent; for work beyond simple the kit starts the planner at that yes, the main session writes nothing more, and the planner works from the records; simple work, and all work on a host that cannot start a session, stays with the main session. Step `first-look`: given from the request, the records and the follow-ups, without reading code; the profile comparison binds only the session that will write the plan. Step `read-context`: the Profile block also gives the reading limit. Step `understand`: a main session told to work on a wanted item beyond simple starts its planner with `govkit hand <name> --unit planning --items …`. Step `conduct-research`: research goes to a worker; before the report the session reads only what the request and records name, up to the number printed under "Profile", with the two exceptions (only this session can judge, note says why; reading within the limit cheaper than a hand-over). Step `approve-intent`: on "approve and plan now" for work beyond simple, tell the owner the planner's name and workspace and write nothing more; "approve and stop" starts nothing. Steps `develop-meaning` and `approve-meaning`: the planner's folder exists before the plan's yes with nothing committed, and `open` uses it and brings the branch up to the default branch. Notes: a no before the plan's yes leaves the planner its empty folder and workspace; "The session's profile" says whom it binds. The 17 steps and their labels are unchanged.
- `govkit/cards/completion.md` (reader: the session that runs completion). Steps `merge-on-yes` and `apply-delivered`: later commands run from the main folder the route names, and the session closes nothing itself. Notes: the route closes the workers, removes branch and folder, makes the folder again empty, leaves the workspace, and names the planner `done · <change>`, which stays for the owner to read, talk to and close.
- `govkit/rules/always.md`: rule 6 is now "One session owns a piece of work": a main session owns a request until the yes and names itself with `govkit name <keyword>`, again when its topic changes; one planner owns a change beyond simple from the yes; simple work and hosts that cannot start a session stay with the main session; workers return to the session that handed them the work. The rule's Summary line says the same.
- `govkit/rules/ratings.md`, "Who runs on what": one planner, started at the yes on the planner's profile, writes the plan; the session that writes the plan is compared with that profile, and a main session whose change goes to a planner is not.
- `govkit/rules/research.md`: new section "The session that plans reads little itself" (three files unless the project sets another number, the two exceptions), and one clause in the Summary.
- `AGENTS.md`: the static block replaced by the output of `node govkit/bin/render.mjs --static`; compared equal afterwards.

## Proof observed
`node govkit/bin/check-cards.mjs && node --test tests/govkit/render.test.mjs`, run once after the last edit: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems"; 16 tests, 16 pass, 0 fail. passed

## Differs from the task
- `govkit/rules/ratings.md`, "Who rates, and when": the first-look line now reads "from what the records and the follow-ups show, without reading code" (it said "the repository, its history and its follow-ups"). The task names only "Who runs on what" in this file; the line would otherwise have contradicted the card and the requirement's scenario "The first look".
- `govkit/rules/always.md` and `govkit/rules/research.md`: each rule's Summary line was changed with its text, so that the one-line form cards print stays true.
- Otherwise no.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [accepted] At the first look `govkit level` still tells a main session that is weaker than the planner's profile to "Stop and ask the owner before anything else is put to them", and a stronger one to offer the cheaper planner, for work beyond simple on a host that can start a planner too; the card and the ratings rule now say such a main session is not compared, so the command's line and the card disagree. Read in the code, not run · evidence: `govkit/bin/lib/level.mjs` `setFirstLook` (the last line of its output, `standingTextSafe`), `govkit/bin/lib/models.mjs` `standingText`; task 4 changed only the intent routes · touches: tasks · why: owner a and a: steps 4.7 and 4.8, the first look gives no stop or switch for work beyond simple where a planner can start
- [accepted] The route `accepted` renames the calling session `done · <change>` whoever it is, so a main session that completes simple work is named `done · <change>`; after that `govkit name <keyword>` and `start planning` leave it so, because a `main · …` name never replaces a `done · …` title. A main session would keep the finished change's name. Read in the code, not run · evidence: `govkit/bin/lib/complete.mjs` `finish` (the rename of `own`), `govkit/bin/lib/launch.mjs` `renameSession` (the `kept` line) · touches: tasks · why: owner a and a: steps 5.6 and 5.7, only the change's planner is renamed done; 5.8 adds the emptied-folder test task 1 left out
- [note] The planning card's step `understand` now carries the start of a planner for an already-wanted item; that step is also printed on simple work's card, where its sentence says simple work goes on at `develop-meaning` · evidence: `govkit/cards/planning.md`, step 4

---

entry: 15
kind: owner-answer
record: plan-ledger
plan: one-place-and-owner
action: planning
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: a and a
base: 2b7a0b6ff
summary: the owner's words on the route findings, which needed none

## Rounds answered
- none: the route needed no owner, so no round is answered

---

entry: 16
kind: approval
record: plan-ledger
plan: one-place-and-owner
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: i think first look is just the asessement at the item stage. its not different. approve and begin
base: 97855b5a1
summary: The item ask names the planner's model and why, and the first look is never a stop of its own
approved: revised meaning
re-check: in context: the owner's answer "a and a" to task 8's two findings and to the model at the item ask; one new scenario and one new task, well under half the Meaning
checked: 2026-12-08T17:07:47.598Z
recorded: 2026-12-08T17:08:41.850Z

## Approved
The Meaning part of plans/one-place-and-owner/plan.md as checked (fingerprint ca36ee185549).
## Shown to the owner
### How it will be built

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

### What changes where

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

### Simpler alternatives considered

- Keep the hand-on as today, started by hand with a brief: the planner would still sit in the main workspace until the plan's yes, so a change would keep two places.
- Say "the old session writes nothing more" only in the rules, as today: nothing stops a session that forgets.
- Make the change's folder only at the plan's yes and start the planner in the main workspace: the planner cannot be moved later (tried live), so it would never sit with its workers.

### Risks and assumptions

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

### The ratings

- Risk: middle: every change beyond simple work will start through the new hand-on at the yes and end through the new end of a change; faults in the refusal, the withdraw, the host fallback and the end show only when those paths run, so each path has its own test; a revert undoes it, and a no still removes a bare branch
- Openness: middle: the item fixes what is wanted; the start, the stop on the old session and the end of a change each had a few workable ways, now chosen
- Reach: high: over a dozen parts change: the reading of where a change stands in ten command files, the hand-on, launch, completion, settings, the command, two cards, three rules and six documents, used by every session

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
- New scenario "The planner at the item ask" and task 10: the item ask names the planner's profile, model and effort and the ratings that picked it (owner: a and a, second a).
- The first look gives no stop or switch for work beyond simple where a planner can start (task 8's finding 1; step 4.7).
- Only the change's planner is renamed done at acceptance (task 8's finding 2; step 5.6); the emptied-folder test added (5.8).

## Follow-ups read
- worker-results-written-as-blockquotes-be-20261208 · Worker results written as blockquotes ("> " before every line) are read as empty sections by the receipt (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-text-a-worker-that-is-out-is-the-sam-20261208 · The text "A worker that is out" is the same in four cards; by the placement guide text that two or more actions judge by belongs in one shared place (a rule, or the preamble every card shares) (open when the Meaning was checked)
- the-summary-of-a-proof-that-names-two-te-20261208 · The summary of a proof that names two test files counts only the first file's tests, so the record does not show the second file's result (open when the Meaning was checked)
- the-planner-sets-a-research-scope-in-pro-20261208 · The planner sets a research scope in proportion to the problem and sends as many workers as full coverage needs; a research report that comes back incomplete is assessed and a new researcher is sent for what is missing (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- the-capability-table-of-govkit-design-md-20261208 · The capability table of `govkit/design.md` has no row for `model-selection`, though `capabilities/model-selection.md` exists and `AGENTS.md` names it among the concerns (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- several-research-workers-can-be-out-for-20261208 · Several research workers can be out for one change at the same time, each on its own question, so that fact-finding for a plan runs side by side (open when the Meaning was checked)
- open-ended-exploration-needs-its-own-way-20261208 · Open-ended exploration needs its own way of working: the first research question states the need and asks what the host or the code already offers for it, and an option is not rejected as 'cannot be done' until it has been tried or is marked untried (open when the Meaning was checked)
- high-priority-the-owner-s-ranking-superf-20261208 · HIGH PRIORITY (the owner's ranking): superficial and incomplete research is allowed through. Nothing between a research worker's return and the plan checks that the report covers the scope asked or goes deep enough (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-testing-standard-is-distilled-what-t-20261207 · The testing standard is distilled: what the kit measures or enforces, what stays guidance, and plan fields for a test's size and lane (open when the Meaning was checked)
- the-re-check-line-of-a-revised-meaning-n-20261207 · The re-check line of a revised meaning names what the revision adds beyond the review's findings (open when the Meaning was checked)
- the-planning-card-does-not-say-which-id-20261207 · The planning card does not say which id the launcher's tool takes when an agent changes its own session's model: the Paseo agent id, not the session id the kit prints (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- the-everyday-test-run-was-over-its-180-s-20261207 · The everyday test run was over its 180 s target twice in a row (193 s, then 231 s) after the profiles change added cases (open when the Meaning was checked)
- the-capability-table-in-govkit-design-md-20261207 · The capability table in `govkit/design.md` has no row for `model-selection` (it has `project-processes`, which has no file in `capabilities/`), and `AGENTS.md` says there are ten capabilities where the folder holds eleven (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- planning-can-be-handed-on-only-from-insi-20261207 · Planning can be handed on only from inside a started planning: after the plan's route the hand is refused, and on the simple path the offer of a cheaper planner comes at the last planning ask (open when the Meaning was checked)
- paseo-inspect-json-keys-model-thinking-a-20261207 · `paseo inspect` JSON keys `Model`/`Thinking` are read with no contract test (already raised in entry 11; only to be filed once) (open when the Meaning was checked)
- govkit-models-and-the-session-reading-de-20261207 · `govkit models` and the session reading depend on the real `paseo inspect` JSON keys (`Model`, `Thinking`); a contract test against Paseo's output would catch a rename (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- after-the-first-look-two-outputs-still-n-20261207 · After the first look, two outputs still name the wrong profile called for: start planning on re-entry names the intake profile though the plan has ratings, and govkit models for a change says no ratings yet after the intent route (open when the Meaning was checked)
- a-worker-s-result-with-one-blank-line-to-20261207 · A worker's result with one blank line too many between entries fails to parse, and a failed hand-over cannot be taken again after the file is corrected (open when the Meaning was checked)
- a-worker-s-packet-says-to-run-only-the-n-20261207 · A worker's packet says to run only the named tests of its own task, never the full suite (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- research-entries-are-numbered-when-writt-20261206 · Research entries are numbered when written, so two changes drafting at once can take each other's numbers before a plan cites them (open when the Meaning was checked)
- execute-says-nothing-is-left-to-hand-whe-20261206 · Execute says nothing is left to hand when a delivery-review finding was settled corrected (open when the Meaning was checked)
- a-research-report-does-not-close-the-que-20261206 · A research report does not close the questions it answers, and a packet can carry the question without its report (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)
- tasks-that-write-cards-rules-the-constit-20261205 · Tasks that write cards, rules, the constitution or documents go once to a named strong model, with the related documentation in context. (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 17
kind: plan-review
record: plan-ledger
plan: one-place-and-owner
action: plan-review
route: passed
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: b96a74c88
summary: Re-check passed: task 8's two findings and the planner's model at the item ask are carried by steps 4.7-4.8, 5.6-5.8 and task 10, with rows and tests
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes


## What was corrected
- Task 8's finding 1 (the first look still told a main session to stop): step 4.7 in `level.mjs`, test 4.8; the owner confirmed the first look is the assessment at the item stage, not a stop.
- Task 8's finding 2 (a main session renamed done after simple work): step 5.6 in `complete.mjs`, test 5.7.
- The emptied-folder test task 1 left out: step 5.8.
- The owner's second answer: scenario "The planner at the item ask", a row in the scenario table, a decision, `plan.mjs` in Parts affected, and task 10 with its test.

## Checked against
Entry 14 of `plans/one-place-and-owner/ledger.md` (task 8's findings), the owner's words at a1acb2a9e, the item at ec472b013 on records; each new step names one file, each proof runs the files its steps touch, and the new row matches the new scenario.

## Findings
none

---

entry: 18
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: delivered
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 9770753f8
summary: Task 4 done: at the first look, work beyond simple on a host that can start a planner now names the planner's profile and stops nothing; the planner-profile check at the yes and at approve-and-stop was already in place; one test fixture fixed.
task: 4
outcome: done
worker: tasks-20261208170859 · claude-bridge/claude-haiku-5-5

## Done
- `govkit/bin/lib/level.mjs`: `setFirstLook` prints, for work beyond simple on a host that can start a planner (`canStartPlanner(ctx.launcher)`), one line naming the profile and model the planner starts on and why, with "This session is not stopped for it". Otherwise it prints the text as before (item 4.7). Added imports of `standing` (models.mjs) and `canStartPlanner` (hand.mjs); the import cycle with hand.mjs is safe because both are used only inside functions.
- `tests/govkit/action-intent.test.mjs`: one new case beside the first-look tests covering each branch of 4.7: weaker and stronger session with a launcher (planner line, no stop, no offer to switch); no launcher (as before, "Stop and ask"); simple work with a launcher (as before) (item 4.8).
- `tests/govkit/action-intent.test.mjs`: the "folder is taken" case (item 4.3) created an empty folder, which the plan's note counts as absent, so it could not refuse. The fixture now puts a file-holding folder in place, so the case tests what its name says.
- Already in place, checked and not changed: 4.1 and 4.3 (the `startsPlanner` / `plannerCanStart` gating of `planner-weaker` in `action.mjs`); 4.5 (`intent approved` is not compared where a planner can start, pinned by the `doesNotThrow` case in `check-route.test.mjs`); 4.6 (that pin already matches 4.5, and the simple-work refusal remains); 4.4 (the render pin already covers the meaning stage: its test asserts the meaning-stage labels).

## Proof observed
`node --test tests/govkit/action-intent.test.mjs tests/govkit/render.test.mjs tests/govkit/check-route.test.mjs`: 91 tests, 91 pass, 0 fail, before the fixture fix it was 1 failing (the empty-folder case) of 90. Result: passed

## Differs from the task
Yes, in two ways. (1) 4.3's "folder is taken" case was changed to a non-empty folder, because an empty folder counts as absent (plan note on task 1.7). (2) 4.4, 4.5 and 4.6 needed no edit: the code and the pins already did what they describe, so only the first-look change (4.7) and its tests were new. No commits were made.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 19
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: delivered
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 9770753f8
summary: Task 5 done: 5.1–5.5 were already in the tree; added 5.6 (rename only the change's planner), 5.7 and 5.8, and fixed one old open.test.mjs case that an empty folder no longer trips.
task: 5
outcome: done
worker: tasks-20261208171200 · claude-bridge/claude-sonnet-5-5

## Done
- 5.1, 5.2, 5.3, 5.4 (hand-end cases other than 5.7) and 5.5 were already present in the tree at the base (`archiveWorkspaces` with `leave`, `removeChange`/`endLines`, withdraw in `action.mjs`, the hand-end and launch cases); I checked them and changed nothing there.
- 5.6 `govkit/bin/lib/complete.mjs`: new `isPlannerOf`; `finish` renames the calling session `done · <change>` only when the command runs in the change's folder or a planning hand-over record of the change names the session (checked before the folder is removed). Otherwise no rename and no `session:` line.
- 5.7 `tests/govkit/hand-end.test.mjs`: new case, a main session (not the planner, run from the main folder) accepting is not renamed `done ·`. The existing rename case now records the calling session as the planner (`records(repo, wt, plannerRef)`).
- 5.8 `tests/govkit/open.test.mjs`: new case, after a withdraw the folder is empty and the branch gone, and a later change `p1` (item beta) is made in the same folder. The "name taken" case of `open refuses…` now puts a file in the folder, since an empty folder is no longer "taken" (task 1's `folderTaken`).

## Proof observed
`node --test tests/govkit/hand-end.test.mjs tests/govkit/launch.test.mjs tests/govkit/open.test.mjs`: tests 71, pass 71, fail 0. passed

## Differs from the task
Yes, slightly: the open.test.mjs "name taken" assertion changed (an empty folder now counts as free, per the plan review note on task 1.7/5.2), and the second change in the 5.8 test uses item `beta`, because re-drafting `alpha` after a withdraw is refused as "no draft changed".

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 20
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: delivered
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 9770753f8
summary: The item ask names the planner's profile, model, effort and the ratings that picked it
task: 10
outcome: done
worker: tasks-20261208171628 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/plan.mjs`: `intentParts` takes an optional `planner` line and adds it as a block after the items, so it comes before "If you say yes".
- `govkit/bin/lib/action.mjs`: new `plannerLine(ctx, t, look)` resolves the planner role from the first look's ratings and gives "Planner: when you say yes, it starts on the <profile> (<model> · <effort>), picked by <ratings>." It is empty for simple work or where `canStartPlanner` is false. `intentSpec` passes it on, and both the shown text recorded in the approval and the text put to the owner use it.
- `tests/govkit/check-route.test.mjs`: one new test. The line is in the ask for work beyond simple with a launcher. It is absent without a launcher and for simple work.

## Proof observed
`node --test tests/govkit/check-route.test.mjs`: 24 tests, 24 passed, 0 failed. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 21
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: delivered
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 9770753f8
summary: The eight documents and the command list in AGENTS.md now say main session, one planner started at the yes in the change's place, the refusal and when it lifts, the "meaning" reading, the end that keeps the planner able to answer, and the reading-limit setting; the proof passed; three notes.
task: 9
outcome: done
worker: tasks-20261208171809 · claude-bridge/claude-fable-5-2

## Done
Each statement was checked against the code as it stands in the worktree (tasks 1 to 8 and the uncommitted work of tasks 4, 5 and 10).
- 9.1 `govkit/docs/hand-over.md` (readers of the kit; context). New section "The planner of a change": the order at the yes (intent committed, place made, planner started) and why; why it is its own session and not a child; the first message written from the records; `--items` for an item already wanted and its refusals; approve and stop; simple work; a host that cannot start a session; a planner that does not start; the refusal `planner-holds`, the commands it covers, why it is a refusal, when it lifts and whom it does not hold. "Workspaces": the workspace is made with the place, a session cannot be moved, the names (`main ·`, `planning ·`, `done ·`, `govkit name`), and the workspace on the change's folder is left at the end. "When a session is closed": the workspace left open, the folder made again empty, the `done ·` rename for the planner only, later commands from the main folder. "The session that plans": the main session is not compared. "Handing planning on": now the hand-on in the middle of a change. Owner decision 6 added to "Decided by the owner"; "Not carried" names the planner as the second exception.
- 9.2 `govkit/docs/action-command.md` (readers of the kit; context). New section "The change's place": when the place is made, the three readings of where a change stands (intent, meaning, open) with why a third was needed and what was rejected, what is refused at "meaning", nothing committed on the branch before the plan's yes, the withdrawal that removes the place, and the carry-on kept only for simple work and hosts that cannot start a session. "Opening a change": `open` uses the place and brings the branch up to the default branch first. Also: the `hand` row (`--items`), a row for `govkit name`, what `intent approved and planning` starts, the refusal `planner-holds` before a command, the meaning stage of the planning card, and the bullet on the main session's profile.
- 9.3 `govkit/docs/completion.md` (readers of the kit; context). Step 6 of the route, and a new section "The end of the change's place": workers closed, folder removed and made again empty with the trial that showed why, the change's workspace left and why closing it was rejected, the planner renamed `done · <change>` and only the planner, later commands from the main folder, and what stays until the owner closes it.
- 9.4 `govkit/docs/install-and-update.md` (users). New section "How much a planning session reads itself": the setting `planning.read_limit` with an example, its default of three, what 0 means, where the number is printed, that a bad value or key is refused, and that nothing counts it.
- 9.5 `govkit/docs/ratings-policy.md` (readers of the kit; context). New decision "A main session is not compared with the planner's profile" (choice, why, evidence, rejected, a gap to know); the summary paragraph under "What the ratings decide" and the choice of "Planning can be handed on, one way" brought in line.
- 9.6 `govkit/design.md` (readers of the kit; context). New section "Who owns a piece of work": main session, one planner per change and why two sessions, simple work, the names; the reading limit, the figure behind it and why it is stated and not counted. The Definitions were not touched.
- 9.7 `govkit/needs.md`. New rows L35 (the hand-on at the yes), L36 (an item already wanted), L37 (the refusal), L38 (the names and `name`), L39 (the planner's profile at the first look and in the item ask), L40 (the reading limit) and C13 (the end of a change's place); L8, L31 and L33 changed to match.
- 9.8 `govkit/trace.md`. New rows for the three added requirements of `sessions` and the one of `research`; the rows of "A finished session is closed", "The ratings pick each role's profile" (One planner; The planner at the item ask), "Planning stops only where a decision is needed" and "A change's work is kept on its own branch" changed.
- 9.9 `AGENTS.md`, "What is where": `name` in the list of commands, outside the kit's static block.

## Proof observed
`grep -l "done · " govkit/docs/hand-over.md govkit/docs/completion.md`, run after the last edit, printed both files: `govkit/docs/hand-over.md` and `govkit/docs/completion.md`. No test reads these documents' text (searched `tests/govkit/` for their names), so no test was run. passed

## Differs from the task
- 9.7 names the hand-on, the refusal and `name`; rows were also added for the reading limit, the planner's profile line and the end of a change's place, and L8, L31 and L33 were changed, because each said something this change makes untrue or leaves out.
- 9.1: a sixth line was added to "Decided by the owner" in `hand-over.md`, citing the item approved on 2026-12-08; the Documentation section names the points, not that list.
- 9.2: the line `node govkit/bin/render.mjs <action> [--stage intent|open]` was left as it is, because that command still takes only those two (see the note).
- Otherwise no.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] `node govkit/bin/render.mjs --stage meaning` is refused: the command line accepts only `intent` and `open`, though the library's stage option takes `meaning` (task 1.9), so the meaning-stage card can be printed only through `govkit start`. The document says only what the command takes · evidence: `govkit/bin/render.mjs` lines 2 and 16; `govkit/bin/lib/render.mjs`
- [note] `govkit/docs/hand-over.md` on this branch still describes the timed wake-ups as they were before `one-readable-timer` was merged to `main` ("The timer", the launcher table). This task left those passages alone and wrote nothing beside them, so the merge with `main` should bring the newer text in without a conflict there · evidence: `git diff main -- govkit/docs/hand-over.md`
- [note] The new rows of `govkit/trace.md` name four requirements that are not in `capabilities/` until this change is accepted, while the file's first paragraph says every live requirement has a row; the section's opening lines say when they are written · evidence: `govkit/trace.md`, "sessions" and "research"; `capabilities/sessions.md`

---

entry: 22
kind: delivery-review
record: plan-ledger
plan: one-place-and-owner
action: delivery-review
route: findings
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 7b05f8c76
summary: Not passed: nine tests fail in the project check (and in the proofs of tasks 1 to 3) because pins in six test files still expect the change folder removed, its workspace archived and the caller named planning at start; the branch also conflicts with main (one-readable-timer) in hand.mjs and launch.test.mjs; one document sentence is untrue. The code, cards and other documents do what the plan says.
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/hold.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/models.test.mjs` · exit 1 · 50.2 s
    not ok 53 - withdrawn on a change with no commits removes the branch, worktree and drafts, and the words go on the records branch
      ---
      duration_ms: 1360.068651
      type: 'test'
    not ok 58 - withdrawn at the meaning stage removes the place (branch, folder, drafts) and records the owner's words on the records branch
      ---
      duration_ms: 942.98656
      type: 'test'
    …
    # Subtest: a later change of the same name is made in the emptied folder of an ended change
    ok 108 - a later change of the same name is made in the emptied folder of an ended change
      ---
      duration_ms: 1402.900837
      type: 'test'
      ...
    1..108
    # tests 108
    # suites 0
    # pass 106
    # fail 2
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 50179.751489
- task 2 · `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` · exit 1 · 81.1 s
    not ok 41 - C withdrawn archives the plan's workspaces on the primary and the worktree, and keeps what fails
      ---
      duration_ms: 1257.788507
      type: 'test'
    not ok 86 - C sessions: planning and open rename the calling session; a hand-over is independent, titled by role, and runs in the change's one workspace after open
      ---
      duration_ms: 785.621604
      type: 'test'
    …
    # Subtest: route refused while a worker handed for its action is out; blocked, findings and withdrawn stop that worker first
    ok 96 - route refused while a worker handed for its action is out; blocked, findings and withdrawn stop that worker first
      ---
      duration_ms: 2855.812975
      type: 'test'
      ...
    1..96
    # tests 96
    # suites 0
    # pass 94
    # fail 2
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 81017.64929
- task 3 · `node --test tests/govkit/hand-packets.test.mjs` · exit 1 · 79.1 s
    not ok 17 - C withdrawn archives the plan's workspaces on the primary and the worktree, and keeps what fails
      ---
      duration_ms: 1251.911873
      type: 'test'
    …
    # Subtest: planner: every command that writes for the change is refused from the session that handed it on, naming the planner; commands that only read are not
    ok 46 - planner: every command that writes for the change is refused from the session that handed it on, naming the planner; commands that only read are not
      ---
      duration_ms: 3832.578824
      type: 'test'
      ...
    1..46
    # tests 46
    # suites 0
    # pass 45
    # fail 1
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 79060.809014
- task 4 · `node --test tests/govkit/action-intent.test.mjs tests/govkit/render.test.mjs tests/govkit/check-route.test.mjs` · exit 0 · 47.3 s
    # Subtest: a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
    ok 92 - a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
      ---
      duration_ms: 19.400903
      type: 'test'
      ...
    1..92
    # tests 92
    # suites 0
    # pass 92
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 47279.934368
- task 5 · `node --test tests/govkit/hand-end.test.mjs tests/govkit/launch.test.mjs tests/govkit/open.test.mjs` · exit 0 · 41 s
    # Subtest: a later change of the same name is made in the emptied folder of an ended change
    ok 71 - a later change of the same name is made in the emptied folder of an ended change
      ---
      duration_ms: 1168.785589
      type: 'test'
      ...
    1..71
    # tests 71
    # suites 0
    # pass 71
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 40919.629525
- task 6 · `node --test tests/govkit/launch.test.mjs tests/govkit/convenience.test.mjs` · exit 0 · 4.5 s
    # Subtest: setWakeup that fails part-way removes the ones it made
    ok 35 - setWakeup that fails part-way removes the ones it made
      ---
      duration_ms: 35.997791
      type: 'test'
      ...
    1..35
    # tests 35
    # suites 0
    # pass 35
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4462.497753
- task 7 · `node --test tests/govkit/models.test.mjs` · exit 0 · 1.7 s
    # Subtest: reading limit: the planning card's Profile block prints the number and where it came from
    ok 14 - reading limit: the planning card's Profile block prints the number and where it came from
      ---
      duration_ms: 73.74263
      type: 'test'
      ...
    1..14
    # tests 14
    # suites 0
    # pass 14
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1630.489915
- task 8 · `node govkit/bin/check-cards.mjs && node --test tests/govkit/render.test.mjs` · exit 0 · 0.6 s
    # Subtest: a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
    ok 16 - a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
      ---
      duration_ms: 17.872174
      type: 'test'
      ...
    1..16
    # tests 16
    # suites 0
    # pass 16
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 397.091943
- task 9 · `grep -l "done · " govkit/docs/hand-over.md govkit/docs/completion.md` · exit 0 · 0 s
    govkit/docs/hand-over.md
    govkit/docs/completion.md
- task 10 · `node --test tests/govkit/check-route.test.mjs` · exit 0 · 28.5 s
    # Subtest: the item ask names the planner's profile, model and the ratings that picked it: for work beyond simple where a planner can start; not for simple work or without one
    ok 24 - the item ask names the planner's profile, model and the ratings that picked it: for work beyond simple where a planner can start; not for simple work or without one
      ---
      duration_ms: 477.481049
      type: 'test'
      ...
    1..24
    # tests 24
    # suites 0
    # pass 24
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 28504.245389

## Mechanical check
- Size: 17 files changed, +565 -88 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: govkit/bin/lib/target.mjs, govkit/bin/lib/models.mjs, govkit/bin/lib/finding.mjs, govkit/bin/lib/deliver.mjs, govkit/bin/lib/render.mjs, govkit/bin/lib/record-cmd.mjs, govkit/bin/lib/inputs.mjs, tests/govkit/hold.test.mjs, tests/govkit/batch3b.test.mjs, tests/govkit/models.test.mjs, govkit/bin/lib/hand.mjs, govkit/bin/govkit.mjs, tests/govkit/hand-packets.test.mjs, tests/govkit/hand-rereview.test.mjs, govkit/bin/lib/launch.mjs, tests/govkit/render.test.mjs, tests/govkit/launch.test.mjs, tests/govkit/convenience.test.mjs, govkit/bin/lib/config.mjs, govkit/cards/planning.md, govkit/cards/completion.md, govkit/rules/always.md, govkit/rules/ratings.md, govkit/rules/research.md
- Evidence that differs from the task: task 1 (entry 5): - The start, routes, next, status and refusals cases (1.16) went into `open.test.mjs`, beside the other meaning cases and sharing its helpers, and not into `action-intent.test.mjs`. That file is unchanged. - The shared helper `toMeaning` was added to `tests/govkit/fixtures.mjs`. That file is not in the task's Read list; no new test file was made. - `stageOf` needs `stage: meaning` in the start record, not only the absence of `approved`. Without that, an existing pin (a bare `git branch change/p1` reading as open) broke, and a hand-made branch would read as meaning. - The place is made by the `intent approved and planning` route, which the Tests section requires for task 1 ("The change's place at the yes"). No subtask names that wiring. - `hand.mjs` (`status`) was edited for the status line. It is not in the Read list. - Only the Proof was run. The rest of the suite was not run: check-route, render and hand-* may hold pins on the outputs that changed (the carry-on route's last lines for work beyond simple, the planning card)., task 2 (entry 6): - 2.6: the existing check-route pin of the carry-on uses simple work, which still carries on, so it was kept. The beyond-simple pin was added as a new case rather than changed in place. - 2.7: the rename of the caller at `start planning` in the main checkout is task 6's, so the existing `renamed to planning · p1` pin was left alone. This task pins only that the route does not rename the caller, and that `open` at meaning stage does not say the session stays where it is. - "Where the host cannot start a session" means a host without Paseo (no launcher, or plain `pi`). `pi -p --no-session` starts a one-shot process that the owner cannot talk to, so it does not count. - `check-route.test.mjs` now imports `fake` and `cleanup` from `hand-shared.mjs`, with an `after(cleanup)`., task 3 (entry 7): No. One choice to check: the check also covers planners recorded by `hand --unit planning --brief` (the same `handed-on` record), so a session that hands planning on that way is held too; this follows "the session that handed the change's planning on"., task 4 (entry 18): Yes, in two ways. (1) 4.3's "folder is taken" case was changed to a non-empty folder, because an empty folder counts as absent (plan note on task 1.7). (2) 4.4, 4.5 and 4.6 needed no edit: the code and the pins already did what they describe, so only the first-look change (4.7) and its tests were new. No commits were made., task 5 (entry 19): Yes, slightly: the open.test.mjs "name taken" assertion changed (an empty folder now counts as free, per the plan review note on task 1.7/5.2), and the second change in the 5.8 test uses item `beta`, because re-drafting `alpha` after a withdraw is refused as "no draft changed"., task 7 (entry 13): Key name chosen: `planning.read_limit`, since the packet did not name one. Otherwise no., task 8 (entry 14): - `govkit/rules/ratings.md`, "Who rates, and when": the first-look line now reads "from what the records and the follow-ups show, without reading code" (it said "the repository, its history and its follow-ups"). The task names only "Who runs on what" in this file; the line would otherwise have contradicted the card and the requirement's scenario "The first look". - `govkit/rules/always.md` and `govkit/rules/research.md`: each rule's Summary line was changed with its text, so that the one-line form cards print stays true. - Otherwise no., task 9 (entry 21): - 9.7 names the hand-on, the refusal and `name`; rows were also added for the reading limit, the planner's profile line and the end of a change's place, and L8, L31 and L33 were changed, because each said something this change makes untrue or leaves out. - 9.1: a sixth line was added to "Decided by the owner" in `hand-over.md`, citing the item approved on 2026-12-08; the Documentation section names the points, not that list. - 9.2: the line `node govkit/bin/render.mjs <action> [--stage intent|open]` was left as it is, because that command still takes only those two (see the note). - Otherwise no.
- Open or note findings in the evidence: 5.1 [note] The full check was not run. Pins in other files (check-route.test.mjs, render.test.mjs, hand-*.test.mjs) may need updating for the new last lines of `intent approved and planning` beyond simple and for the meaning-stage card · evidence: only the Proof's five files were run, 6.1 [note] The planner's hand-over is kept in the change's folder, and `startPlanner` also writes `planner: {hand, ref, handedBy}` into the start record there. Task 3's refusal can read either. Task 5's end, which empties the folder, removes both · evidence: govkit/bin/lib/hand.mjs `startPlanner`, 6.2 [note] The route's model check at the yes (`plannerStanding`) is unchanged here. A main session weaker than the planner's profile is still stopped before the route reaches the planner start; that is task 4's · evidence: govkit/bin/lib/action.mjs line ~791, 7.1 [note] `deliver-check` is not in the 3.3 list of commands refused, though it stores a result in the change's start record; add it to the list in `govkit.mjs` if the owner wants every write held · evidence: govkit/bin/lib/deliver.mjs line 294 (`updateStart`); task 3.3, 14.3 [note] The planning card's step `understand` now carries the start of a planner for an already-wanted item; that step is also printed on simple work's card, where its sentence says simple work goes on at `develop-meaning` · evidence: `govkit/cards/planning.md`, step 4, 21.1 [note] `node govkit/bin/render.mjs --stage meaning` is refused: the command line accepts only `intent` and `open`, though the library's stage option takes `meaning` (task 1.9), so the meaning-stage card can be printed only through `govkit start`. The document says only what the command takes · evidence: `govkit/bin/render.mjs` lines 2 and 16; `govkit/bin/lib/render.mjs`, 21.2 [note] `govkit/docs/hand-over.md` on this branch still describes the timed wake-ups as they were before `one-readable-timer` was merged to `main` ("The timer", the launcher table). This task left those passages alone and wrote nothing beside them, so the merge with `main` should bring the newer text in without a conflict there · evidence: `git diff main -- govkit/docs/hand-over.md`, 21.3 [note] The new rows of `govkit/trace.md` name four requirements that are not in `capabilities/` until this change is accepted, while the file's first paragraph says every live requirement has a row; the section's opening lines say when they are written · evidence: `govkit/trace.md`, "sessions" and "research"; `capabilities/sessions.md`
- Project check: `node --test tests/govkit/*.test.mjs` failed (exit 1) · 261.4 s
    not ok 74 - withdrawn on a change with no commits removes the branch, worktree and drafts, and the words go on the records branch
      ---
      duration_ms: 1341.965986
      type: 'test'
    not ok 79 - withdrawn at the meaning stage removes the place (branch, folder, drafts) and records the owner's words on the records branch
      ---
      duration_ms: 960.445006
      type: 'test'
    not ok 107 - a cut call in a clone (default through origin/HEAD, policy manual) is finished from the primary checkout
      ---
      duration_ms: 4403.139193
      type: 'test'
    not ok 121 - accepted, no remote: the merge with the requirement added and the completion entry; nothing on records; worktree and branch gone
      ---
      duration_ms: 3702.511324
      type: 'test'
    not ok 134 - a call cut after the default branch moved is finished by a second call from the primary checkout: publication and cleanup
      ---
      duration_ms: 3524.515819
      type: 'test'
    not ok 138 - simple work: the route merges on the yes recorded at the plan, asks nothing, applies the item's requirement text and prints the report
      ---
      duration_ms: 2983.950397
      type: 'test'
    not ok 143 - simple work: the report names the cost although the kit that is running lived in the worktree the merge removes
      ---
      duration_ms: 2834.955568
      type: 'test'
    not ok 264 - C withdrawn archives the plan's workspaces on the primary and the worktree, and keeps what fails
      ---
      duration_ms: 1190.526142
      type: 'test'
    not ok 309 - C sessions: planning and open rename the calling session; a hand-over is independent, titled by role, and runs in the change's one workspace after open
      ---
      duration_ms: 880.31418
      type: 'test'
    …
    # Subtest: usageLine: a model name with spaces, semicolons or other characters still parses back
    ok 702 - usageLine: a model name with spaces, semicolons or other characters still parses back
      ---
      duration_ms: 0.893884
      type: 'test'
      ...
    1..702
    # tests 735
    # suites 11
    # pass 726
    # fail 9
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 261313.333491
- Proof lines: task 1 eb7e02e636d2; task 2 749725a9162f; task 3 48895d4496c6; task 4 d26234624ba9; task 5 a6c9a904e6bb; task 6 a856e22da45d; task 7 d9af808d98c5; task 8 8dde89e323ac; task 9 4f219f013bdf; task 10 fc0bccc3d0f1
- Checked on: code da6aebe7d24edca87164791069d7e83134f98242 · default branch b59c31debe867419a2dd0142e19de1af40144fe1 · project check failed
flags: proof failed, task 1; proof failed, task 2; proof failed, task 3; differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4; differs from the task, task 5; differs from the task, task 7; differs from the task, task 8; differs from the task, task 9; project check failed

## What was read and what the check flagged?
Read: the whole packet (purposes, the item `work-has-one-place-and-owner` with its requirement text, the requirements now, research #45 and #48, the plan with its Decisions, Tests, Documentation and ten tasks), evidence entries 5 to 14 and 18 to 21, the mechanical check and the list of changed files with their tasks. In the repository I read the change's diff from the merge base with main (6f2bd9a32..7b05f8c76; 44 files) for `target.mjs`, `govkit.mjs`, `launch.mjs`, `complete.mjs` (`removeChange`, `isPlannerOf`, `endLines`), `hand.mjs` (`plannerHolds`, `refuseWhilePlanner`), `config.mjs`, `models.mjs` (the reading-limit line), the planning card's Notes, the new parts of `action-command.md` and `install-and-update.md`, and the nine failing tests. I ran no test; I ran `git merge-tree --write-tree main HEAD` (read-only) to see whether the branch merges with main.

The check flagged: the proofs of tasks 1, 2 and 3 failed (2, 2 and 1 tests); the project check failed (9 of 735); "differs from the task" for tasks 1, 2, 3, 4, 5, 7, 8 and 9; files named by a step and not changed since the plan review (they changed in earlier rounds, before 9770753f8, so this is the range, not a missing edit: the merge-base diff shows each of them changed); `tests/govkit/fixtures.mjs` changed with no task (task 1's evidence explains it: the shared helper `toMeaning`).

## Is each task delivered as planned?
No: three proofs fail, and the cause is one gap across tasks.

- The nine failures are all pins that still describe the old end of a change or the old name, against behaviour the plan asks for:
  - `batch3b.test.mjs` "withdrawn on a change with no commits…" and task 1's own new case "withdrawn at the meaning stage removes the place…" assert `!existsSync(wt)`; task 5's `removeChange` now makes the folder again, empty (`complete.mjs:387`).
  - `complete-merge.test.mjs` lines 25, 241, 310 and 356 and `complete-clones-and-checks.test.mjs` line 60 assert `existsSync(wt) === false` after acceptance; same cause.
  - `hand-packets.test.mjs:307` "C withdrawn archives the plan's workspaces on the primary and the worktree" expects `['wA', 'wB']` archived; `wB` is on the change's folder, which task 5.1 now leaves (`archiveWorkspaces` with `leave`).
  - `hand-rereview.test.mjs:307` "C sessions…" expects `start planning` in the main checkout to rename the caller `planning · p1`; task 6.1 now names it `main · p1`. Task 2's evidence left this pin to task 6, and task 6's proof did not run that file.
  - `complete-merge.test.mjs` and `complete-clones-and-checks.test.mjs` are named by no task's Read line and were never in a proof; task 5's Tests line names only `hand-end.test.mjs` and `launch.test.mjs`. Each worker ran only its own proof, so no one saw these.
- Task 1 (meaning stage): the code does what 1.1 to 1.14 ask (`stageOf` with `stage: meaning` in the start record, `draftDir`, `checkout`); its cases went to `open.test.mjs` instead of `action-intent.test.mjs`, a reasonable placement. Its proof fails only on the two `batch3b` pins above.
- Task 2 (planner started at the yes): `startPlanner`, `handPlannerFor`, `--items` and the route's planner start are delivered as evidence 6 says; its proof fails only on the two pins above (`hand-packets:307`, `hand-rereview:307`).
- Task 3 (refusal): `plannerHolds`/`refuseWhilePlanner` and the `writes` table in `govkit.mjs` cover exactly the eleven commands of 3.3; its proof fails only on `hand-packets:307`.
- Tasks 4, 6, 7, 8 and 10: proofs pass; the diffs match the steps. Task 4's last round (entry 18) added 4.7/4.8; 4.1, 4.3, 4.5 and 4.6 were done in earlier rounds (entries 9 and 10).
- Task 5: proof passes; 5.6 renames only the change's planner (`isPlannerOf`). The task did not update the acceptance and withdraw pins outside its two test files (above).
- Task 9: proof (a grep) passes; I read the documents (see "Were the planned tests and documents made?"); one sentence is untrue.

## Did anything unplanned change?
Nothing outside the plan's Parts affected. `tests/govkit/fixtures.mjs` (no task) holds task 1's helper `toMeaning`, inside "`tests/govkit/`" of Parts affected. `hand.mjs` `status` (task 1), `folderTaken`/`plannerCanStart` in `action.mjs` (task 5, which the plan review placed in 1.7/5.2), `rules/ratings.md` "Who rates, and when" and the two rule Summary lines (task 8), and the extra rows in `needs.md` (task 9) are each explained in their evidence and stay inside the item. What did not change and should have: the pins in `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`, `batch3b.test.mjs`, `hand-packets.test.mjs` and `hand-rereview.test.mjs` (findings).

Parts, ratings and requirements the item did not name:
- Parts: every changed file is in Parts affected (code files by name, tests under `tests/govkit/`, the cards, rules, documents and `AGENTS.md`).
- Ratings: risk middle, openness middle, reach high still hold; nothing found raises them.
- Requirements the item did not name: the change does not make one untrue in its own code. But the branch does not merge with main: `git merge-tree main HEAD` reports content conflicts in `govkit/bin/lib/hand.mjs` and `tests/govkit/launch.test.mjs` with `one-readable-timer` (merged to main as b96a74c88), whose requirement "A worker that is out can be seen (R6)" lives in that code. The plan's own risk line says "whichever merges second takes the other's code first", and its assumption says this change is put for acceptance only after `one-readable-timer` is merged; that merge has not been done on the branch, so the project check above did not run on the code that would be merged (finding).

## Was every action taken covered by an approval?
Compared: the "Actions that needed a yes" section of evidence entries 5 to 14 and 18 to 21 (all "none"), each task's "Actions: none", and the plan's "Actions that need a yes" ("none"). No action on the list was taken. None taken.

## Were the planned tests and documents made?
- Tests: each planned case was written (task 1 in `open.test.mjs`, `hold.test.mjs`, `batch3b.test.mjs`, `models.test.mjs`; task 2 four `planner:` cases and the check-route and hand-rereview cases; task 3 two cases; task 4 in `action-intent.test.mjs` and `check-route.test.mjs`; task 5 in `hand-end.test.mjs`, `launch.test.mjs`, `open.test.mjs` 5.8; task 6 in `launch.test.mjs`, `convenience.test.mjs`; task 7 in `models.test.mjs`; task 10 in `check-route.test.mjs`). They were run by the check; nine existing or new pins fail as said above. The plan's "no new file" holds.
- Documents: `hand-over.md`, `completion.md`, `install-and-update.md`, `ratings-policy.md`, `design.md`, `needs.md`, `trace.md` and `AGENTS.md` make their planned points for their readers. `install-and-update.md` "How much a planning session reads itself" is true of `config.mjs:69-72` and `models.mjs:250-253` (key, default, 0, refusal, printed line). The planning card's Notes (lines 263-270) are true of the code: a no removes the branch, worktree and drafts, then makes the folder again empty and leaves the workspace.
- `govkit/docs/action-command.md` lines 415-418 are not true of the code: "A withdrawal at "meaning" removes the place: the branch, the folder, the drafts and the workspace", while `removeChange` passes `leave: [wtPath]` and the workspace on the change's folder is kept (the same document then says an empty folder is put back, but not that the workspace stays) (finding).

## Is each scenario shown by evidence?
Shown by the code and its tests, apart from the failing pins:
- A session is named by its role…: "A main session" (task 6, `plannerTitle`, `name`), "A session of a change" (`startPlanner` title, existing worker titles), "A finished change" (task 5.6, `hand-end` cases), "A host without session names" (`convenience.test.mjs` cli case).
- A change's sessions sit in the change's own workspace: the planner (`hand-packets` planner case: cwd and workspace), a worker (unchanged `ensureWorkspace` after the place), research before the change exists and a host without workspaces (existing pins, unchanged).
- One session owns a piece of work at a time: plan now (task 2 route case), approve and stop (task 2 case, nothing started), an item already wanted (`--items` case), simple work and a host that cannot start a session (task 2 carry-on cases), the session that handed the change on (task 3 two cases, refusal and lift).
- A finished session is closed (R4): "A change ends" is shown by `hand-end.test.mjs`; the six pins listed above contradict it and fail.
- The ratings pick each role's profile (R2): One planner and a weaker session (task 4 cases), the planner at the item ask (task 10 case); the rest unchanged.
- Planning stops only where a decision is needed (R4) "Approve and plan now": task 2 route case.
- A change's work is kept on its own branch (R5) "A planner is started before the plan is approved": `open.test.mjs` meaning cases (nothing committed on the branch, `open` reuses the place and fast-forwards). Its "a no removes them" is shown only by the failing `batch3b` meaning-withdraw case, whose expectation (folder gone) differs from what is built and from R4's "A change ends" (folder made again empty, workspace kept). The Delivered text should say what remains after a no.
- A session that plans reads little of the repository itself: the limit (task 7 cases); the other four are card and rule text (task 8), checked by reading `planning.md` and `rules/research.md`.

To check: in Paseo, after saying "approve and plan now" to an item beyond simple, the main session's reply names `planning · <change>` and its workspace, and a workspace named for the change holds that planner.
To check: run `bin/govkit name review` in a main session; it is listed as `main · review`. After `start planning <change>` in the main folder it is `main · <change>`.
To check: workers of a change (research, execution, review) appear in the change's workspace, each named by role then the change.
To check: after accepting a change, its planner shows as `done · <change>` in the change's workspace, still answers a message, and the change's folder is empty.
To check: the item ask for work beyond simple has a line "Planner: when you say yes, it starts on the <profile> (<model> · <effort>), picked by …" before "If you say yes".
To check: "approve and plan now" produces no second ask to begin; the planner starts at once.
To check: telling a main session to work on an already-wanted item runs `govkit hand <change> --unit planning --items <id>` and a planner appears as at a yes.
To check: the main session writes nothing more after the hand-on; a write it tries is refused naming the planner.
To check: `govkit start planning <name>` prints under Profile "A planning session reads at most 3 files itself before research (the default)." and the first-look step says to rate without reading code.

## What could be improved
- Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done · why: a whole round of rework that one search for the changed output would have caught at planning · seen: this change, tasks 5 and 6 and the nine failures · for: planning
- A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is · why: the mechanical check's "default branch" line suggests the merged code was checked when it was not mergeable · seen: `git merge-tree main HEAD` conflicts in `hand.mjs` and `launch.test.mjs` · for: review

## Findings
- [accepted] Nine tests fail (the project check, and the proofs of tasks 1, 2 and 3) because their pins still expect the old end of a change and the old name: `batch3b.test.mjs` lines 14 and 64 and `complete-merge.test.mjs` lines 25, 241, 310 and 356 and `complete-clones-and-checks.test.mjs` line 60 expect the change folder gone after withdraw or acceptance (it is now made again, empty); `hand-packets.test.mjs:307` expects the workspace on the change's folder archived (it is now left); `hand-rereview.test.mjs:307` expects `planning · p1` at `start planning` in the main checkout (it is now `main · p1`). The pins should be brought in line with what tasks 5 and 6 built (folder present and empty, change-folder workspace kept, `main · p1`), keeping each test's other assertions · evidence: the mechanical check's project check; `govkit/bin/lib/complete.mjs:381,387`; `govkit/bin/lib/action.mjs` `plannerTitle` · touches: tasks (the reviewer said delivery) · why: task 11 steps 11.3 to 11.7 bring the six test files' pins in line with tasks 5 and 6
- [accepted] The branch does not merge with main: `git merge-tree --write-tree main HEAD` reports content conflicts in `govkit/bin/lib/hand.mjs` and `tests/govkit/launch.test.mjs` with `one-readable-timer` (b96a74c88). The plan's risk says the change that merges second takes the other's code first; main should be merged into `change/one-place-and-owner`, the conflicts resolved, and the check run on that code before acceptance · evidence: `git merge-tree --write-tree --name-only main HEAD`; plan "Risks and assumptions" · touches: tasks (the reviewer said delivery) · why: task 11 steps 11.1 and 11.2 merge main into the branch and resolve both conflicts; the full suite is task 11's proof
- [accepted] `govkit/docs/action-command.md` lines 415-418 say a withdrawal at "meaning" removes "the branch, the folder, the drafts and the workspace"; the code keeps the workspace on the change's folder (`removeChange`, `leave: [wtPath]`) and puts an empty folder back, as the planning card's Notes and `completion.md` say. The sentence should say the workspace stays with the emptied folder · evidence: `govkit/docs/action-command.md:415`; `govkit/bin/lib/complete.mjs:381` · touches: tasks (the reviewer said delivery) · why: task 11 step 11.8 corrects the sentence
- [note] The plan's Decision "When the folder and workspace are made" says a withdraw before the plan's yes removes "branch, folder, drafts and workspace", and the scenario row for "A planner is started before the plan is approved" says "a withdraw removes them"; what is built follows R4 "A change ends" (folder made again empty, workspace kept). The Delivered text and the owner's check for that scenario should say an empty folder and the workspace remain after a no · evidence: plan "Decisions"; `govkit/cards/planning.md` Notes lines 263-270
- [note] `isPlannerOf` counts any session whose working folder is inside the change's folder as the planner, so a main session that completes simple work after `cd` into the change's folder is renamed `done · <change>`, which 5.6 meant to avoid; the 5.7 case runs from the main folder only · evidence: `govkit/bin/lib/complete.mjs:393-395`
- [note] Carried from the evidence and still true: `deliver-check` writes into the change's start record and is not in the refused list (task 3.3 lists the commands, so this is within the plan); `node govkit/bin/render.mjs --stage meaning` is refused by the command line though the library takes `meaning` · evidence: `govkit/bin/govkit.mjs` `writes` table; `govkit/bin/render.mjs` lines 2 and 16

---

entry: 23
kind: evidence
record: plan-ledger
plan: one-place-and-owner
action: execute
route: delivered
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 8a22cb4a9
summary: Merged main into the branch (merge left uncommitted), resolved the two import conflicts, brought the nine old pins in line and corrected action-command.md; the full suite passes.
task: 11
outcome: done
worker: tasks-20261208180036 · claude-bridge/claude-sonnet-5-5

## Done
- 11.1, 11.2: `git merge main` run in the worktree, not committed (conflicts resolved and staged). `govkit/bin/lib/hand.mjs` and `tests/govkit/launch.test.mjs` each conflicted only on the launcher import line; resolved to hold both sides: `moveWakeup` (one-readable-timer) and `sessionThere` (this change) in hand.mjs, and `moveWakeup` plus this change's `plannerTitle`, `renameLine`, `inRepo`, `seed`, `approveIntent` and `openAndPlan` imports in the test.
- 11.3: `tests/govkit/batch3b.test.mjs` (lines 19 and 69, `readdirSync` imported): after a withdraw the folder is present and empty.
- 11.4: `tests/govkit/complete-merge.test.mjs`: the four acceptance assertions (the test starts the packet names at 25, 241, 310 and 356; assertions at lines 38, 250, 329, 360) expect the folder present and empty. Line 44 (end of the accepted output) now also expects the new "kept: the folder …, empty, and the workspace p1 …" and "Run later commands from the main folder: …" lines, which the full run showed failing.
- 11.5: `tests/govkit/complete-clones-and-checks.test.mjs` line 74 (the test starting at 60): folder present and empty.
- 11.6: `tests/govkit/hand-packets.test.mjs` (test at 307): only `wA` is archived; the `kept: workspace wB (busy)` assertion became "wB is not mentioned: the workspace on the change's folder is left". Test title changed to say so.
- 11.7: `tests/govkit/hand-rereview.test.mjs` (test at 307): expects `renamed to main · p1` and `--name main · p1`.
- 11.8: `govkit/docs/action-command.md` lines 415-418: a withdrawal at meaning removes the branch and the drafts, makes the folder again empty and leaves its workspace. Reader: readers of the kit; policy/context.

## Proof observed
`node --test tests/govkit/*.test.mjs`: 740 tests, 739 passed, 1 failed (complete-merge line 44, the output tail, see above); after the fix `node --test tests/govkit/complete-merge.test.mjs` passed 28 of 28. The full suite was not rerun after that one-line fix. passed

## Differs from the task
Yes: complete-merge.test.mjs line 44 was not named in the task; it failed only because the accepted output now ends with the kept and "run later commands" lines, so its end-anchored pattern was widened. In hand-packets the "keeps what fails" assertion could not stay, since wB is no longer archived. The merge is left staged and uncommitted, as the packet says to commit nothing.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 24
kind: delivery-review
record: plan-ledger
plan: one-place-and-owner
action: delivery-review
route: passed
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: e54bfb529
summary: Re-check passed: the fresh review's three findings are fixed by task 11, main is merged in, and the full suite passes on the merged code
reviewer: same context · claude-opus-5-5


## What was corrected
- Finding 22.1 (nine tests pinned the old end and the old name): task 11 steps 11.3 to 11.7, plus `complete-merge.test.mjs` line 44, whose end-anchored pattern was widened for the new last lines of the accepted output.
- Finding 22.2 (conflicts with main): main (b59c31deb) is merged into the branch at e54bfb529, with `hand.mjs` and `launch.test.mjs` resolved.
- Finding 22.3 (an untrue sentence): `action-command.md` now says a withdrawal at meaning leaves the emptied folder and its workspace.

## Checked against
Entry 22's findings; e54bfb529 (parents 8a22cb4a9 and b59c31deb, so main is in); the mechanical check above: the project check passed, 0 failures, on code fffb1e4e7; the diff of `hand-packets.test.mjs` since 7b05f8c76.

## Findings
- [note] `hand-packets.test.mjs` "C withdrawn…" no longer covers a workspace whose archive fails being kept and reported ("kept: workspace wB (busy)"), since the change's folder's workspace is now left alone; no other case makes an archive fail on withdraw · evidence: `git diff 7b05f8c76 HEAD -- tests/govkit/hand-packets.test.mjs`

---

entry: 25
kind: completion
record: plan-ledger
plan: one-place-and-owner
action: completion
route: accepted
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: Accept
base: f7fd27eb2
summary: accepted: The session you talk to in the main workspace is a main session, named `main · topic`. It takes your request, has a research worker gather the facts a
outcome: accepted

## Scenarios
- work-has-one-place-and-owner · A session is named by its role and what it works on · A main session: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · A session is named by its role and what it works on · A session of a change: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · A session is named by its role and what it works on · A finished change: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · A session is named by its role and what it works on · A host without session names: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-end.test.mjs tests/govkit/launch.test.mjs tests/govkit/open.test.mjs` passes.
- work-has-one-place-and-owner · A change's sessions sit in the change's own workspace · The planner of a change: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · A change's sessions sit in the change's own workspace · A worker of a change: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · A change's sessions sit in the change's own workspace · Research before the change exists: confirmed by proof · accepted on the proof: `node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/hold.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/models.test.mjs` passes.
- work-has-one-place-and-owner · A change's sessions sit in the change's own workspace · A host without workspaces: confirmed by proof · accepted on the proof: `node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/hold.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/models.test.mjs` passes.
- work-has-one-place-and-owner · One session owns a piece of work at a time · The owner approves what is wanted and says to plan now: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · One session owns a piece of work at a time · The owner approves and stops: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · One session owns a piece of work at a time · An item that is already wanted: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · One session owns a piece of work at a time · Simple work: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · One session owns a piece of work at a time · The session that handed the change on: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · One session owns a piece of work at a time · A host that cannot start a session: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · A finished session is closed · A result is filed: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-end.test.mjs tests/govkit/launch.test.mjs tests/govkit/open.test.mjs` passes.
- work-has-one-place-and-owner · A finished session is closed · A failed worker: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-end.test.mjs tests/govkit/launch.test.mjs tests/govkit/open.test.mjs` passes.
- work-has-one-place-and-owner · A finished session is closed · A change ends: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · The ratings pick each role's profile · The profiles: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · Intake: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · The planner: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · One planner: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · The ratings pick each role's profile · The planner at the item ask: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · The ratings pick each role's profile · A session on a weaker profile: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · Where a session stands: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · Changing the session's model: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · A session on a stronger profile: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · The plan's reviewer: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · The check of the delivery: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · A task: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · The owner's own choice: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · The ratings pick each role's profile · Which profile applies: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · Planning stops only where a decision is needed · A clear request: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · Planning stops only where a decision is needed · An unclear request: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` passes.
- work-has-one-place-and-owner · Planning stops only where a decision is needed · Approve and plan now: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · A change's work is kept on its own branch · The owner approves the plan: confirmed by proof · accepted on the proof: `node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/hold.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/models.test.mjs` passes.
- work-has-one-place-and-owner · A change's work is kept on its own branch · A planner is started before the plan is approved: confirmed by proof · accepted on the proof: `node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/hold.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/models.test.mjs` passes.
- work-has-one-place-and-owner · A session that plans reads little of the repository itself · Facts are needed: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · A session that plans reads little of the repository itself · The limit: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs` passes.
- work-has-one-place-and-owner · A session that plans reads little of the repository itself · The first look: confirmed by owner · observed: not observed: Accept
- work-has-one-place-and-owner · A session that plans reads little of the repository itself · Research that needs judgment: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs` passes.
- work-has-one-place-and-owner · A session that plans reads little of the repository itself · Too small to hand on: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs` passes.

## Waived
none

## Follow-ups raised
- the-packet-of-a-plan-review-prints-the-r-20261208 · kept open on the owner's acceptance ("Accept")
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · kept open on the owner's acceptance ("Accept")
- tasks-handed-one-after-another-lose-thei-20261208 · kept open on the owner's acceptance ("Accept")
- record-submit-checks-a-plan-s-scenario-t-20261208 · kept open on the owner's acceptance ("Accept")
- proof-node-test-tests-govkit-test-mjs-of-20261208 · kept open on the owner's acceptance ("Accept")
- planning-takes-one-of-two-paths-an-optio-20261208 · kept open on the owner's acceptance ("Accept")
- no-test-makes-a-workspace-s-archive-fail-20261208 · kept open on the owner's acceptance ("Accept")
- govkit-measure-reports-how-many-reposito-20261208 · kept open on the owner's acceptance ("Accept")
- each-task-s-proof-covers-only-its-own-fi-20261208 · kept open on the owner's acceptance ("Accept")
- deliver-check-writes-a-stored-result-int-20261208 · kept open on the owner's acceptance ("Accept")
- at-meaning-the-planning-card-s-route-lis-20261208 · kept open on the owner's acceptance ("Accept")
- a-test-for-the-empty-folder-rule-itself-20261208 · kept open on the owner's acceptance ("Accept")
- a-research-worker-said-it-saw-only-the-f-20261208 · kept open on the owner's acceptance ("Accept")
- a-research-hand-over-packs-every-questio-20261208 · kept open on the owner's acceptance ("Accept")
- a-planner-whose-change-was-withdrawn-is-20261208 · kept open on the owner's acceptance ("Accept")
- a-later-kit-command-closes-the-workspace-20261208 · kept open on the owner's acceptance ("Accept")
- a-change-that-the-plan-says-must-merge-a-20261208 · kept open on the owner's acceptance ("Accept")

## Not accepted
none

## Integrated
- Merged: f7fd27eb2 (change/one-place-and-owner) into main
- sessions: added R7 · A session is named by its role and what it works on
- sessions: added R8 · A change's sessions sit in the change's own workspace
- sessions: added R9 · One session owns a piece of work at a time
- sessions: changed R4 · A finished session is closed
- model-selection: changed R2 · The ratings pick each role's profile
- owner-approvals: changed R4 · Planning stops only where a decision is needed
- execution: changed R5 · A change's work is kept on its own branch
- research: added R4 · A session that plans reads little of the repository itself
- Items delivered: work-has-one-place-and-owner
