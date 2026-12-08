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
