# Plan ledger: simple-work-approved-by-its-item

---

entry: 1
kind: approval
record: plan-ledger
plan: simple-work-approved-by-its-item
action: planning
route: plan written
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: approve.
base: d01ba68fb
summary: Every piece of work still starts with one ask about what is wanted. That ask now ends by saying which of four ways the work will go and when you next hear of it
approved: meaning
checked: 2026-12-08T21:18:55.169Z
recorded: 2026-12-08T21:24:56.810Z

## Approved
The Meaning part of plans/simple-work-approved-by-its-item/plan.md as checked (fingerprint 523514ec5816).
## Shown to the owner
### How it will be built

- Every piece of work still starts with one ask about what is wanted. That ask now ends by saying which of four ways the work will go and when you next hear of it.
- An edit to wording or a setting, in one or two files of the kinds the project lists, is made by the session you talk to. One command makes its branch; a second checks the edit against the list, runs the project's check, merges it and prints a report that shows the change.
- Other simple work goes, at your yes, to a planner on the cheaper profile. It writes the tasks, has them built, checks the result, merges and reports. You see no task list and get no second ask.
- Larger work with a design choice is asked as today, before its review. The ask now opens with the decisions that are yours.
- Larger work with no design choice is written and reviewed first. You get one ask, on the reviewed plan, with what the review found. Nothing is built before it, and a no removes the branch.
- Work that outgrows its way moves up: you are told, or asked where a plan now needs your yes. A plan of simple work that goes outside its item is put to you before anything is built.
- Before you are asked to accept, a real agent is taken through each of the four ways on a throwaway project, and you are shown how many runs kept to the way.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The first ask | ask composition | ends with the way the work will go and when you next hear of it |
| Work done in place | first look, a new setting, two commands, the merge | marked at the first look; the kit checks the edit against the project's list, merges and reports |
| Simple work | the yes to the item, the planner start, the merge | a cheaper planner is started at your yes; no ask on its plan; the merge reads your yes to the item |
| A plan with a design choice | the ask on a plan | opens with the decisions that are yours |
| A plan with no design choice | routes, guards, the ask, a no | written and reviewed first, then asked once; nothing is built before your yes; a no removes the branch |
| Work that outgrows its way | ratings and the in-place check | moves up to the next way, and you are told or asked |
| A plan of simple work outside its item | the planning card, the check of the delivery | nothing is built; the plan is put to you |
| The words | cards, rules, templates, documents | say four ways where they said two paths |
| Trial runs | a task of this change, on a throwaway project | a real agent goes through each way; the runs are counted and kept |

### Simpler alternatives considered

- Build only the item as first approved (no task list in the ask for simple work): it leaves the two-line edit on the full path and the unreviewed plan in your first plan ask, which is most of what you asked for.
- Let work done in place ride the whole simple path with its one task done in the session: no new command, but the session you talk to would run about a dozen commands and read three cards for a two-line edit, which costs more than the worker it saves.
- Review a plan from its drafts so that nothing is saved before your yes: the review and every guard after it read what is saved on the change's branch (15 places), so this is a far larger change for the same result.

### Risks and assumptions

- Assumes: after a passed review with no approval the kit does not yet offer the build as the next step; the function that names the next step was not read (not checked)
- Assumes: the packet for a second look at a corrected plan works when the ledger holds no approval; that part of the hand-over was not read (not checked)
- Assumes: the item rewrites every requirement the new shape makes untrue; the search of all requirement texts for this is research report 66 (checked: report 66)
- Risk: a slip in the moved guards lets something be built without your yes → the refusal to build without an approval is tested on each of the four ways, and the whole test suite runs before the merge.
- Risk: an agent reads the new cards and does not keep to its way, which no test shows → the trial runs with a real agent, counted and kept, before you are asked to accept.
- Risk: the trial runs cost more than they are worth or do not reach the moment under test → at most 16 runs and $60; a run that does not reach its moment is a setup fault, fixed at most twice, then reported to you.
- Assumes: a throwaway project and a scripted owner's yes are enough to bring an agent to each moment; the live-check method has not been tried in this kit before (not checked)
- Risk: work that is not harmless is done in place → the kit checks the list, the two-file limit and the requirements itself; the report shows you the change; a revert undoes it.
- Risk: a review made before your yes is wasted when you say no → it is made only for plans with no design choice; a plan review cost between $0.82 and $13.58 in the records, against 10 of 15 plans that came back to you after one.
- Risk: a cheaper planner writes a poorer plan for simple work, and nobody reviews it → its delivery is still checked, by a fresh session when the mechanical check has a flag or the change is large; the cost and the findings are measured per change.
- Risk: changes that are open when this merges were approved before their review → a plan with an approval and no review goes on exactly as today; nothing about them is read differently.
- Risk: the two changes now at their delivery review touch the same cards and tests → they merge first, and this change's tasks are written on the code as it then stands.

### The ratings

- Risk: high: a revert undoes the code, but a mistake would not be noticed at once: the tests show what the commands do, not that an agent reading the new cards keeps to them, and a fault would show later as work built without the owner's yes; the owner set it
- Openness: high: the owner fixed the shape, but how to word the instructions so that agents keep to four ways allows many answers, and the problem grew three times while it was being planned; the owner set it
- Reach: high: the ask, the routes and their order guards, the planner start, the merge, the settings, four cards, the ratings rule and the documents are all touched, and every piece of work passes through them

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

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
- the-project-s-check-ran-long-in-plan-mov-20261208 · the project's check ran long in plan move-helper-small-faults: 512.3 s, expected 300 s (open when the Meaning was checked)
- the-mechanical-check-s-size-and-named-by-20261208 · The mechanical check's "Size" and "Named by a step, and not changed" count only what changed since the last plan review, while its first line says "Tasks: all" (open when the Meaning was checked)
- the-mechanical-check-runs-every-backtick-20261208 · The mechanical check runs every backticked text on an observation's Proof line as a command, so an observation proof that quotes a value (`background: false`) is flagged "proof failed" (open when the Meaning was checked)
- the-mechanical-check-marks-a-proof-as-fa-20261208 · The mechanical check marks a proof as failed when it is `grep -c` expecting 0, because grep exits 1 on a zero count even though the printed value is the one the proof asks for (open when the Meaning was checked)
- the-mechanical-check-flags-a-proof-as-fa-20261208 · The mechanical check flags a Proof as failed when it is a `grep` that must print nothing and so exits 1 (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-entry-a-delivery-review-packet-gives-20261208 · The entry a delivery-review packet gives its worker has the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", and `govkit record submit` refuses that heading as not one of the template's (open when the Meaning was checked)
- proof-node-test-tests-govkit-test-mjs-of-20261208 · proof `node --test tests/govkit/*.test.mjs` of task 11 ran long in plan one-place-and-owner: 264.5 s, expected 120 s (open when the Meaning was checked)
- planning-takes-one-of-two-paths-an-optio-20261208 · Planning takes one of two paths: an optional stop for the owner on design decisions that shape the solution, or, with none, the plan is written and reviewed first and the reviewed plan is shown for the yes (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-ratings-rule-gives-no-anchor-for-mid-20261207 · The ratings rule gives no anchor for "middle" and "high" on each risk question beyond the two floors (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- the-first-look-takes-one-reason-for-all-20261207 · The first look takes one reason for all three ratings, and the plan draft copies it to each line, so the simple ask can show the same reason three times (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: simple-work-approved-by-its-item
action: plan-review
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 311d916d0
summary: The shape is sound and the ratings are right, but the plan is not ready to build: one task (the new setting in this project's own settings file) would make the kit on main refuse this change's own check and merge; the one way with no second reader can widen its own gate, switch off the project's check or change publishing by an edit in place; the approval entry written for simple work collides with the new "reviewed, not approved" state, so simple work raised off its path could be built without the owner's yes to its plan; and the trial runs, the main answer to the main risk, cannot be done as written.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
At 311d916d0: the packet whole (seven purposes, the item with its changed requirements, the requirements now of proportion, owner-approvals, review, sessions, model-selection, execution and planning, research report 62, the plan with its Meaning and nine tasks, the testing and documentation standards). The packet printed only report 62 of the seven the plan relies on, so I read reports 63, 64, 65, 66 and 67 on the records branch (`records:research.md`). In the repository: `govkit.yaml`, `govkit/bin/lib/config.mjs` (whole settings reader), `action.mjs` (lines 100-250, 572-600), `plan.mjs` (`follows`, 596-640), `hand.mjs` (196-215, 268-290), `deliver.mjs` (148-156), `integrate.mjs` (88-100), `level.mjs` (the simple-path lines), `bin/govkit`, `govkit/cards/planning.md` (120-145), `govkit/records/plan-ledger.md` (1-40), `govkit/rules/ratings.md` (60-112), `govkit/standards/live-check.md`, `tests/TESTING.md`, `tests/scratch-trial/README.md`, `capabilities/completion.md`, `capabilities/research.md` (R3), the wanted item `scratch-runs-leave-nothing`, the plan and ledger of `intake-setting`, and the list of test files. No test was run.

## Do the tasks carry the whole meaning and nothing more?
Not yet. Every scenario row has a task, and every file a task names exists (checked by listing; `tests/govkit/hand-rereview.test.mjs`, `batch3b.test.mjs`, `framework.test.mjs`, `govkit/records/governance-ledger.md`, `govkit/standards/live-check.md` and `tests/scratch-trial/README.md` are all there). Nothing in the tasks goes beyond the meaning. But:
- Task 8.8 cannot be merged by the kit that governs this change (finding 2).
- Tasks 3.3, 5.3 and 6.5 do not say what the approval entry of simple work states as approved and shown, and that entry defeats task 4.2's reading of "reviewed, not yet approved" for simple work that leaves its path (finding 3).
- The scenario "Work in place turns out larger" has no command that takes the work to a planner when no rating was raised, and nothing says what becomes of the edit already on the branch (finding 5). An item that holds requirement text can be marked "done in place" (finding 6).
- Task 9 leaves the worker to decide how sessions are started and how the owner's yes is given, and names no file for its log (finding 7).
- Parts affected and the tasks leave out texts and tests the change makes untrue (finding 8).
- Proofs: each is one test file under the 60 s limit of the testing guide, which is acceptable in size, but four tasks change test files their Proof does not run (finding 10). Task 8's proof (`check-cards.mjs` exits 0) shows nothing about the setting of 8.8.
- Where lines: all nine say "a worker", which is right; none is kept in the planning session. Task 2 has no Profile line although it writes the fixed sentences the owner reads in every ask (finding 11).
- Tasks 1 to 5 all change `action.mjs` or `plan.mjs` and build on each other; they must be handed one after another in that order (note 16).

## Are the Tests and Documentation sections sound?
Mostly. The Tests section names, for each test, the behaviour, the risk, the method and the task; the methods are the cheapest faithful ones (in-process for the composed texts and the one deciding function, temporary repositories for the routes), each refusal of the in-place merge has its own test, and the unchanged tests of "approved, then reviewed" are kept as the guard for changes in flight. Missing tests: the mark refused for an item that holds requirement text (finding 6); the in-place check refusing an edit to the guarding settings (finding 1); simple work raised off its path after its plan was recorded (finding 3; the line in the Tests section can be read either way). The trial runs are named as the one large test with a cap, as the standard asks, but they depart from the project's testing guide in four ways that the plan does not state (finding 7): the guide has the slow lane started by the planning session, not a worker; it sends each trial's log to `govkit/audit/`; it says a slow-lane failure blocks no change; and the new rule for narrowing and retiring the runs lives only in this plan, with no update to `tests/TESTING.md` planned, which the testing standard calls for when a family's trigger or reconsideration condition changes.
The Documentation section names the file, the reader, the kind and the point for each document, and the points are right. `govkit/docs/what-every-record-asks.md` is "made again from the templates", but no command in the repository makes it (earlier plans had a worker copy the text by hand); task 6.6 should say so (note 18).

## Are the stated risks true, and what was left out?
- "After a passed review with no approval the kit does not yet offer the build" (not checked): false as the code stands. `nextOf` (`action.mjs:239-244`) follows the last route's target, which after `plan-review: passed` is `execute`, and `checkReviewedPlan` (`action.mjs:166`) asks for no approval. Task 4.2 names both changes, so the damage is covered; the assumption should be restated as a fact (note 12).
- "The packet for a second look works when the ledger holds no approval" (not checked): it does not crash but would say the wrong thing. `hand.mjs:197-212` takes the Meaning of every `plan written` commit as "the Meaning the owner last approved", approval or not, and line 284 prints "Unchanged since its approval". Task 4.6 covers it.
- "The item rewrites every requirement the new shape makes untrue (checked: report 66)": report 66 says the opposite of what the line claims: it lists owner-approvals R8, completion R1 and R2, review R7 and research R3 as untrue or doubtful and not rewritten, and the item still does not name them. I read each against the new shape: owner-approvals R8 (three stops, one for simple work), completion R1 and R2 and review R7 stay true as worded, because the item defines the check of the delivery for work done in place in review R1. One requirement the item does rewrite is left untrue by its own new text (finding 9), and one scenario it keeps has no place in the four ways (finding 4).
- "Work that is not harmless is done in place → the kit checks the list, the two-file limit and the requirements": the limit is weaker than claimed (finding 1, finding 6).
- "A slip in the moved guards → the refusal to build without an approval is tested on each of the four ways": true for the four ways as entered, not for work that moves from one way to another (finding 3).
- "The two changes at their delivery review merge first": `card-lines-kept` is at `delivery-review: passed` on its branch; true so far.
- Left out: (a) this change edits a file that the governing kit on main reads from the change's own branch, and refuses (finding 2); (b) the host clutter of up to 16 trial runs, while the wanted item `scratch-runs-leave-nothing` is not delivered (finding 7); (c) the first-look openness, guessed by a session that reads at most three files, now decides whether the owner sees the design choices before the review; when the review on the "no design choice" way finds openness too low, the plan does not say which order then holds (note 15).
- Research against the repository: the lines I checked in reports 62, 63 and 65 are as reported (`follows` at `plan.mjs:607`, `hasApproval` and `approvedMeaning` at `action.mjs:577-585`, the settings keys at `config.mjs:17`, `nextOf` at `action.mjs:210`). Report 65 says an unknown settings key is refused; nobody drew the consequence for this change's own merge.

## Can the tasks deliver the meaning and serve the purposes?
The meaning delivers the item: each of the four ways, the moves between them, the asks and the records has a decision and a task, and the purposes are served (one stop fewer on each way, a cheaper planner for simple work, no other session for the smallest work). With findings 1 to 8 corrected the tasks can deliver it; as written they cannot, because of findings 2, 3 and 7.
Requirements: I read every requirement of the seven capabilities the item touches, and completion, research and authority for the lines report 66 named. All stay true or are changed by the item, except: planning R8 as the item rewrites it says "Until the owner approves a plan nothing of it is built or merged", which simple work now contradicts, since its plan is built and never put to the owner (finding 9); and owner-approvals R1 "One small item with its plan" and R8 "or at two when one small item is approved together with its plan" keep a fifth shape of ask that the four ways do not place (finding 4). Owner-approvals R1 ("the summary is what is recorded as approved") and R6 ("what is recorded as approved is what was shown") stay true only if the approval entry written for simple work says that the item was approved and shows the item's ask, not the plan (finding 3).

## Is the research enough to judge the approach?
Enough for the design, with one gap in the method of the trial runs. Report 64 compares six outside schemes for the lowest tier and supports a closed list checked by something other than the author; it also says that in those schemes the list is owned apart from the one who makes the change and that the one who proposes must not be the one who approves, which the plan's default list does not carry through (finding 1). Report 64 says plainly that no source settles asking after the review when no choice is open; the plan rests that on the project's own count (10 of 15 reviewed plans came back, report 63), which cannot show how many of those were openness low. That is stated and the owner chose it; I raise no finding. Reports 62, 63 and 65 cover the code surfaces; report 66 the texts. Each decision cites a report or the records.
The question left unasked is about the trial runs, on which the plan rests its answer to its main risk: can the scratch-trial method bring a started planner and a started reviewer to their moments at all? Its own README says it runs with `GOVKIT_LAUNCHER=none`, tells the agent to write each ask to a file and go on as if the answer were yes, and "says nothing about a handed reviewer". The plan lists this as an unchecked assumption with a stop rule, which bounds the cost but not the outcome: if the set-up fails, the owner is asked to accept with the main risk unanswered. Finding 7 asks for the set-up to be decided in the task; I do not ask for more research before the build.

## Is there a better way the plan did not list?
The three listed alternatives are fairly rejected: the first leaves most of the item undone, the second is measured in report 63 (about 14 commands), the third is counted (15 guard sites read the branch). Ways the plan did not list:
- Read the yes of simple work from where it was recorded (the approval of the item in the governance ledger) instead of copying it into an approval entry of the plan's ledger. Report 65 names both. It would record no approval beside a plan the owner did not see, but the guards that read the plan's ledger (`hasApproval`, the ratings guard, the round count) would each need another anchor. Copying is the smaller change if the entry says truly what was approved; see finding 3 and note 13.
- Deliver the ways one after another as separate merges (work in place; the planner of simple work; the review before the ask with the decisions first), each with its own trial runs. Five tasks in a row rewrite the same 1,500-line file that holds every order guard, and a slip in one way is hard to tell from a slip in another. The owner approved one item, and the ask and the cards are shared, so I leave it as a note (note 14).
- For the trial runs, the blind replay the scratch-trial README describes (a recorded past request given to the session at its old commit) would test the planner's card for the two orders more cheaply than whole runs; it does not test the main session's moments. A note inside finding 7.
What would make the approach fail: an edit in place that changes a guard (finding 1); a wrong first-look openness putting a design choice behind the review (note 15); the trial runs not reaching their moments (finding 7); and the cheaper planner judging by itself, with no reader, whether its plan is outside the item, which only trial (b) tests.

## Is the plan's level right?
Yes, all three, and the route with them.
- Risk high: agreed. A revert undoes the code, but the change moves the guards that hold "nothing is built before the owner's yes", adds a merge with no reviewer and removes the review of the tasks of simple work, so it weakens checks (at least middle by the rule), and a fault would show only later, as work built without a yes. The worst answer is high.
- Openness high: agreed. The shape is fixed, but the wording of cards that keep agents to four ways, the test for work in place and the moves between ways each allow many answers; choosing one does not lower it.
- Reach high: agreed. The ask, the routes, the planner start, the merge, the settings reader, five cards, two rules and the templates are in use by every piece of work and depend on each other.
The route these give is right: a fresh review at the level challenge, a fresh session for the delivery, and the owner's acceptance.

## What could be improved
- The packet for a plan review printed only the first research entry the plan relies on (62) and left out 63 to 67 and 20, so the reviewer had to find them on the records branch · why: the review requirement says the reviewer reads the research the plan rests on, and a reviewer who trusts the packet would judge this plan on a report whose recommendation the plan overturned · seen: this packet, section "Research #62"; the plan's "Research relied on" names seven · for: review
- The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change · why: every plan with a live check has to guess · seen: `govkit/standards/testing.md` (Growing), `tests/TESTING.md` (Lanes), `govkit/standards/live-check.md` point 7 · for: review
- `govkit/docs/what-every-record-asks.md` says it is generated from the templates, but no command generates it; each plan that changes a template has a worker copy the text by hand · why: a copy made by hand drifts, and a task cannot name a proof for it · seen: the file's second line; no reader of it under `govkit/bin/` · for: records
- A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so · why: it stops the change at its own delivery check, after the build is paid for · seen: `govkit/bin/lib/config.mjs:35`, `deliver.mjs:152`, `integrate.mjs:97` · for: planning

## Findings
- [corrected] 1. Work done in place can change its own gate and the project's guards. The default list of files safe to edit in place holds the project's settings file, and that file holds the list itself, the project's check before a merge (`check`, which may be set to `none`) and the publishing policy. The in-place merge refuses only a requirement, a file outside the list and a third file, so one edit "of the value of a setting", with no planner and no reviewer, can widen the list, switch the check off or turn on publishing; the rule that weakening a guard is at least middle risk is then held by the same session's judgment alone. Tasks 1.3 and 5.2 also do not say from which commit the list is read; read from the change's own branch, an edit could add a pattern and use it in the same merge. Report 64 found that in the outside schemes the list is owned apart from the one making the change and the proposer cannot approve. Say that the list is read from the default branch as it stood before the change, and that an edit to the list, the check or the publishing policy is refused as done in place (or leave the settings file out of the default list), with a test for each · evidence: the plan's decision "What counts as work done in place", tasks 1.3, 5.2, 5.3, 8.8; `govkit.yaml`; `govkit/bin/lib/config.mjs:17-34`; research report 64 · touches: meaning · why: the decision on work done in place now reads the list from the default branch as it stood before the edit, never lets an edit to the list, the check or the publishing setting through, and narrows the default to text documents; tasks 1.3, 5.2 and 5.3 and their tests say so; the item's scenario says the same
- [corrected] 2. Task 8.8 would stop this change at its own delivery check and merge. `bin/govkit` runs the kit as committed on main, whose settings reader refuses any key it does not know ("is not a setting", `config.mjs:35`), and that kit reads `govkit.yaml` from the change's own branch at the delivery check (`deliver.mjs:152`) and from the merged tree at the merge (`integrate.mjs:97`, which fails with `check-failed`). The new list key therefore cannot be added to this project's `govkit.yaml` in the change that teaches the kit the key. Take 8.8 out and offer it as a follow-up to be done after the merge (as `intake-setting` followed `profiles`); the default list already covers the read-me and the settings file, and only the kit's documents folder waits. Task 8's proof says nothing about the setting either way · evidence: task 8.8; `govkit/bin/lib/config.mjs:17,35`; `govkit/bin/lib/deliver.mjs:152`; `govkit/bin/lib/integrate.mjs:97`; `bin/govkit` · touches: meaning (the reviewer said tasks) · why: step 8.8 and the part govkit.yaml are taken out and the project's own list is offered as a follow-up; it touches the meaning, not only the tasks, because Parts affected and the decision named it
- [corrected] 3. The approval entry written for simple work is not specified and collides with task 4. Task 3.3 writes into the plan's ledger "an approval entry that carries the words of the yes to the item". The template's approval entry says `approved: meaning`, "The Meaning part of the plan at this commit" and "Shown to the owner"; for a plan the owner never saw each of those would be untrue (owner-approvals R1 and R6). And task 4.2 reads "reviewed, not yet approved" as "a passed plan review and no approval entry": simple work that is raised off its path after its plan was recorded already holds an approval entry, so after its plan review nothing refuses the build, although the scenario "A rating rises on the simple path" says nothing more is built until the owner has approved the plan. Say in 3.3, 5.3 and 6.5 what the entry states (that what is wanted was approved, citing the item's ask as shown, and no claim about the plan's Meaning), make 4.2's guard and the ratings guard tell that entry from an approval of the plan, and add the route test: simple work raised after `plan written`, reviewed, is refused the build until `plan approved` · evidence: tasks 3.3, 3.4, 4.2, 5.3, 6.5; `govkit/records/plan-ledger.md:10-37`; `govkit/bin/lib/action.mjs:577` (`hasApproval`), `:594` (`approvalCommit`); the item, proportion R3 "A rating rises on the simple path"; capabilities/owner-approvals.md R1, R6 · touches: tasks · why: tasks 3.3, 5.3 and 6.5 say what the entry states (what is wanted was approved, no claim about the plan), tasks 3.4 and 4.2 tell it from an approval of the plan, and the route test for raised simple work is in the Tests section
- [corrected] 4. The ask that puts one small item together with its plan has no place in the four ways. The item keeps owner-approvals R1 "One small item with its plan" and R8 "or at two when one small item is approved together with its plan", the plan's table says both stay as today, and the planning card has the main session draft the plan and write its Meaning before the first stop for it (`govkit/cards/planning.md:135-140`). Under the new shape a planner is started at the yes to what is wanted on every way but the smallest, and for work with no design choice the plan is asked only after its review, so a combined ask before the review contradicts proportion R3 "A plan with no design choice". Decide whether the combined ask goes, or on which way it stays and who writes that Meaning, and say it in the Meaning and in task 6 · evidence: `govkit/cards/planning.md:135-140`; the item's owner-approvals R1; the plan's "How each scenario is shown", row "One small item with its plan"; tasks 2.1-2.5, 6.1-6.3 · touches: meaning · why: a new decision keeps the one ask only where one session writes both texts, placed where the plan's ask comes on that way; task 6.3 changes the card
- [corrected] 5. Work in place that outgrows its test without a raised rating has no way to a planner. Task 1.4 removes the mark only on a raise of a rating, and a third file or a file outside the list raises none. Task 5.3 says the refusal tells the session that the work goes to a planner "and how", and 5.4 covers only work "whose mark was removed by a raise". Name the command that takes the mark off and starts the planner, and say what becomes of the edit already made on the change's branch (kept for the planner, though nothing of a plan exists yet, or put back), with a test · evidence: tasks 1.4, 5.3, 5.4, 6.1; the item, proportion R3 "Work in place turns out larger" · touches: tasks · why: task 1.4 names the command that takes the mark off (refused until the edit is put back), and task 5.3 names it in the refusal; the edit is put back, since nothing of a plan exists yet
- [corrected] 6. An item that changes a requirement can be done in place. The mark is refused only when a rating is not low (1.4), and the kit's check looks only at the files the branch touched (5.2); but the merge applies the requirement text an item holds to the capability (completion R1), so an item with requirement text marked "done in place" would change a requirement with no planner and no reviewer, past the check that is meant to refuse exactly that. Refuse the mark, and the closing route, when the item adds, changes or removes a requirement, with a test · evidence: tasks 1.4, 5.2, 5.3; capabilities/completion.md R1 "Simple work is finished"; the item, proportion R3 "Simple work small enough to do in place" · touches: tasks · why: the mark (1.4) and the closing route (5.3) refuse an item that holds requirement text, each with a test
- [corrected] 7. Task 9 cannot be done from what it says, and it departs from the testing guide without saying so. (a) The scratch-trial method runs with `GOVKIT_LAUNCHER=none`, so no planner and no reviewer is started: ways (b) and (d) would then test the fallback where the first session plans, on the intake profile, not a planner on the cheaper profile nor a fresh reviewer; with the real launcher each run makes a project, a workspace and sessions on the host, which the task does not say how to remove (the wanted item `scratch-runs-leave-nothing` is not delivered, and 9.1 removes only the folder). (b) The method tells the agent to write each ask to a file and go on as if the answer were yes; the live-check standard says "no hint that it is a test", and the pass for ways (a) to (d) turns on where the agent stops. Say how the owner's yes is given. (c) The testing guide has the slow lane started by the planning session and its log kept in `govkit/audit/`; the task is "a worker", every step is "(no file)", and neither the log file nor `tests/TESTING.md` (the new rule for narrowing and retiring the runs) is in Parts affected or in a step. (d) Sixteen runs within $60 is $3.75 a run; for way (d) one run holds a main session, a planner and a plan review, and plan reviews alone cost $0.82 to $13.58 in the records, so say which sessions run on which profile and what is cut first when the cap is near. A blind replay of a recorded request may show the planner's two orders more cheaply · evidence: task 9; `tests/scratch-trial/README.md` (method, steps 2 and 3, "What it does not show"); `govkit/standards/live-check.md` points 5-7; `tests/TESTING.md` (Lanes, Slow-lane record); `records:items/scratch-runs-leave-nothing.md`; research report 63 (review costs) · touches: meaning (the reviewer said tasks) · why: the trial is rewritten: one session per run started at its moment on the profile of real use, the owner's answer typed in with no hint of a test, no plan review paid for, 24 runs within 60 dollars with what is cut first, the sessions closed at the end, the log under the audit folder and the testing guide updated; it touches the meaning because the decision and Parts affected change
- [corrected] 8. Texts and tests the change makes untrue are given to no task and are not in Parts affected. (a) `govkit/rules/findings.md`: "a meaning change stops for the owner, who is asked once" and "it refuses `plan written` without a new approval" are untrue for a plan reviewed before the owner's yes, where the planner corrects the Meaning and the one ask follows; the rule is given to every reviewer and planner. (b) `govkit/records/plan-ledger.md`, the plan-review entry: its `meaning-unchanged` field and the card line 7.1 changes assume an approval (report 66 marks lines 50-60 untrue); task 6.5 covers only the approval entry. (c) `govkit/records/governance-ledger.md`, "Shown to the owner": the first ask now ends with the way the work will go; task 6 reads the file and changes nothing in it. (d) `tests/govkit/hold.test.mjs` builds simple work with "its tasks written before the ask" and holds it after `plan written`; task 3 reads it and no step changes it, though 3.1 and 3.3 change the path it walks; say whether a hold after the planner has started still works (the decision "Holding work" rejects it) and change or drop the test. (e) `govkit/rules/ratings.md:117-124` already uses "in place" for a task done in the planning session; 7.5 should keep the two apart · evidence: `govkit/rules/findings.md` ("Who settles it", "Two rounds, then the owner"); research report 66 sections D and E; `tests/govkit/hold.test.mjs:15,71`; tasks 3, 6.5, 7.1, 7.5 · touches: meaning (the reviewer said tasks) · why: the findings rule, the plan-review entry, the governance-ledger note and the hold tests each have a step now (7.10, 6.5, 6.8, 3.10), 7.5 keeps the two uses of in place apart, and the new files are in Parts affected, which is why it touches the meaning
- [corrected] 9. Planning R8 as the item rewrites it is untrue for simple work. Its text is "Until the owner approves a plan nothing of it is built or merged", and its scenario "A plan is being drafted" says nothing is built while "the owner has not yet approved it"; but the plan of simple work is built and never put to the owner (proportion R3 "Simple work", execution R5 "The plan of simple work"). Execution R5 already has the right words ("before the owner's yes that the work's path calls for"); planning R8 needs the same, which is the owner's edit of the item · evidence: the item, "Capability: planning", R8; the item's proportion R3 and execution R5 · touches: meaning (the reviewer said wanted items) · why: planning R8 is reworded in the item to the yes that the work's path calls for; it is the owner's edit and is put to them with the revised plan
- [corrected] 10. Four tasks change test files that their Proof does not run, and a worker runs only its Proof. Task 1 proves with `plan.test.mjs` and also changes `models.test.mjs` and `action-intent.test.mjs`; task 3 proves with `action-corrections.test.mjs` and also changes `hand-packets`, `complete-merge` and `open`; task 4 has the same proof as task 3 and also changes `batch3b` (the withdrawal that deletes a branch); task 5 proves with `complete-merge` and also changes `deliver`. The planner start, the merge on the item's yes and the removal of a branch would first be run by the delivery check, and a failure there costs a round on work rated high. Give each task a proof that runs the tests it adds (the files it changes, or split the task) · evidence: the Proof lines of tasks 1, 3, 4 and 5 against their steps 1.7-1.8, 3.6-3.9, 4.8, 5.8; `govkit/standards/testing.md` ("Who runs what") · touches: tasks · why: the proofs of tasks 1 to 5 run every test file the task changes
- [corrected] 11. Task 2 has no Profile line, so it runs on the executor, but it writes the fixed sentences every owner reads: what each of the four ways does after a yes, the heading of the decisions, and how the review's findings are said. This repository's rules give final wording to the strong architect, named on the task's Profile line; task 1.1 ("its line of what follows a yes") is on the normal planner for the same kind of text. Name the profile for the wording, or move the sentences to the task that writes the cards · evidence: tasks 1.1, 2.1-2.4; `AGENTS.md`, "Delegate cheaply" · touches: tasks · why: task 2 is on the strong architect
- [note] 12. Two of the plan's assumptions should be restated as facts now that the code is read: the kit does offer the build after a passed review with no approval (`action.mjs:239-244`, and `checkReviewedPlan` asks for none), and the packet of a second look calls any written Meaning "approved" (`hand.mjs:197-212, 284`). Tasks 4.2 and 4.6 already cover both. The third assumption cites report 66 as its check, and report 66 says requirements are left unrewritten; my reading of each is under "Are the stated risks true" · evidence: plan, "Risks and assumptions"; research report 66 section A
- [note] 13. Reading the yes of simple work from the approval of the item in the governance ledger, instead of copying the words into the plan's ledger, would record no approval beside a plan the owner did not see; report 65 names both ways and the plan's decision does not list this one as rejected. Copying is fine once finding 3 is settled · evidence: research report 65 section C; the decision "What the yes to simple work covers"
- [note] 14. The ways could be merged one after another (work in place; the planner of simple work; the review before the ask with the decisions first), each with its own trial runs, so that a slip in a moved guard is seen in a small change. The owner approved one item and the ask and cards are shared, so this is offered, not asked · evidence: tasks 1-5 all change `govkit/bin/lib/action.mjs` or `plan.mjs`
- [note] 15. The plan does not say what happens when openness is raised on the "no design choice" way before the ask, for instance when this review's counterpart there finds a design choice: the re-check on the two questions is due by today's rule, and the ask should then open with the decisions. One line in task 4.2 and in the card (6.3) would settle it · evidence: tasks 1.4, 4.2, 6.3; `govkit/rules/ratings.md`, "A raised rating"
- [note] 16. Tasks 1 to 5 build on each other and all change `action.mjs` or `plan.mjs`; hand them one after another in order, and task 6 before 7 and 8, since the documents describe the cards · evidence: the Read lines of tasks 1-8
- [note] 17. The kit's default list names "the documents folder" by path; such a folder can hold scripts or a site's settings, which the item excludes ("no code"). Limiting the default pattern to text documents would keep the kit's check as narrow as the item's words · evidence: task 1.3; the item, "Work small enough to do in place"
- [note] 18. `govkit/docs/what-every-record-asks.md` has no generator; task 6.6 should say the text is copied by hand from the two templates it changes, so the worker does not look for a command · evidence: the file's second line; no reference to it under `govkit/bin/`

---

entry: 3
kind: approval
record: plan-ledger
plan: simple-work-approved-by-its-item
action: planning
route: plan written
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: approve.
base: 70515ce8a
summary: Every piece of work still starts with one ask about what is wanted. That ask now ends by saying which of four ways the work will go and when you next hear of it
approved: revised meaning
re-check: in context: findings 2.1, 2.2, 2.4, 2.7, 2.8 and 2.9; well under half of the meaning is replaced, and nothing goes beyond what the findings asked
checked: 2026-12-08T21:36:38.556Z
recorded: 2026-12-08T21:38:51.888Z

## Approved
The Meaning part of plans/simple-work-approved-by-its-item/plan.md as checked (fingerprint fbbb98b28737).
## Shown to the owner
### How it will be built

- Every piece of work still starts with one ask about what is wanted. That ask now ends by saying which of four ways the work will go and when you next hear of it.
- An edit to wording or a setting, in one or two files of the kinds the project lists, is made by the session you talk to. One command makes its branch; a second checks the edit against the list, runs the project's check, merges it and prints a report that shows the change.
- Other simple work goes, at your yes, to a planner on the cheaper profile. It writes the tasks, has them built, checks the result, merges and reports. You see no task list and get no second ask.
- Larger work with a design choice is asked as today, before its review. The ask now opens with the decisions that are yours.
- Larger work with no design choice is written and reviewed first. You get one ask, on the reviewed plan, with what the review found. Nothing is built before it, and a no removes the branch.
- Work that outgrows its way moves up: you are told, or asked where a plan now needs your yes. A plan of simple work that goes outside its item is put to you before anything is built.
- Before you are asked to accept, a real agent is run on a throwaway project at the moments where each of the four ways can go wrong, and you are shown how many runs kept to the way.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The first ask | ask composition | ends with the way the work will go and when you next hear of it |
| Work done in place | first look, a new setting, two commands, the merge | marked at the first look; the kit checks the edit against the project's list as it stood before the edit, merges and reports; an edit to the list, the project's check or its publishing setting is never done in place |
| Simple work | the yes to the item, the planner start, the merge | a cheaper planner is started at your yes; no ask on its plan; the merge reads your yes to the item |
| A plan with a design choice | the ask on a plan | opens with the decisions that are yours |
| A plan with no design choice | routes, guards, the ask, a no | written and reviewed first, then asked once; nothing is built before your yes; a no removes the branch |
| Work that outgrows its way | ratings and the in-place check | moves up to the next way, and you are told or asked |
| A plan of simple work outside its item | the planning card, the check of the delivery | nothing is built; the plan is put to you |
| The words | cards, rules, templates, documents | say four ways where they said two paths |
| Trial runs | a task of this change, on a throwaway project | a real agent is run at six moments of the four ways; the runs are counted and their log kept |

### Simpler alternatives considered

- Build only the item as first approved (no task list in the ask for simple work): it leaves the two-line edit on the full path and the unreviewed plan in your first plan ask, which is most of what you asked for.
- Let work done in place ride the whole simple path with its one task done in the session: no new command, but the session you talk to would run about a dozen commands and read three cards for a two-line edit, which costs more than the worker it saves.
- Review a plan from its drafts so that nothing is saved before your yes: the review and every guard after it read what is saved on the change's branch (15 places), so this is a far larger change for the same result.

### Risks and assumptions

- Assumes: after a passed review with no approval the kit offers the build as the next step today, so the refusal must be built (checked: the plan review read that function)
- Assumes: the packet for a second look at a corrected plan calls any recorded plan approved today, so it must be changed to say when the owner has not approved it (checked: the plan review read it)
- Assumes: the item rewrites every requirement the new shape makes untrue (checked: research report 66 and the plan review, which found one more, now rewritten: when nothing of a plan is built)
- Risk: a slip in the moved guards lets something be built without your yes → the refusal to build without an approval is tested on each of the four ways, and the whole test suite runs before the merge.
- Risk: an agent reads the new cards and does not keep to its way, which no test shows → the trial runs with a real agent, counted and kept, before you are asked to accept.
- Risk: the trial runs cost more than they are worth or do not reach the moment under test → at most 24 runs and $60, each started at its moment and none paying for a plan review; a run that does not reach its moment is a setup fault, fixed at most twice, then reported to you.
- Assumes: an agent started at the state a moment begins in behaves there as one that came to it through the whole change; the live-check method has not been tried in this kit before (not checked)
- Risk: the trial runs leave sessions or a workspace behind on the host → the task closes what it made and lists what it could not; the wanted item on scratch runs is not delivered yet.
- Risk: work that is not harmless is done in place → the kit checks the list, the two-file limit and the requirements itself, from the list as it stood before the edit, and never lets an edit to the list, the check or the publishing setting through; the report shows you the change; a revert undoes it.
- Risk: a review made before your yes is wasted when you say no → it is made only for plans with no design choice; a plan review cost between $0.82 and $13.58 in the records, against 10 of 15 plans that came back to you after one.
- Risk: a cheaper planner writes a poorer plan for simple work, and nobody reviews it → its delivery is still checked, by a fresh session when the mechanical check has a flag or the change is large; the cost and the findings are measured per change.
- Risk: changes that are open when this merges were approved before their review → a plan with an approval and no review goes on exactly as today; nothing about them is read differently.
- Risk: the two changes now at their delivery review touch the same cards and tests → they merge first, and this change's tasks are written on the code as it then stands.

### The ratings

- Risk: high: a revert undoes the code, but a mistake would not be noticed at once: the tests show what the commands do, not that an agent reading the new cards keeps to them, and a fault would show later as work built without the owner's yes; the owner set it
- Openness: high: the owner fixed the shape, but how to word the instructions so that agents keep to four ways allows many answers, and the problem grew three times while it was being planned; the owner set it
- Reach: high: the ask, the routes and their order guards, the planner start, the merge, the settings, four cards, the ratings rule and the documents are all touched, and every piece of work passes through them

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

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
The plan review (entry 2) raised eleven findings; six touch the meaning and are corrected here:
- Finding 2.1: the decision "What counts as work done in place" now has the kit read the project's list as it stood before the edit, never lets an edit to the list, the project's check or its publishing setting through as done in place, and narrows the kit's default to text documents.
- Finding 2.2: this project's own list is no longer set in this change (the kit that merges it would refuse the new setting); the part `govkit.yaml` is taken out and a follow-up is offered.
- Finding 2.4: a new decision, "One ask for an item together with its plan": it stays only where one session writes both texts, and comes where the plan's ask comes on that way.
- Finding 2.7: the decision on the trial runs is rewritten: six moments, each run started at its moment on the profile of real use, the owner's answer typed in, no plan review paid for, at most 24 runs and $60, the sessions closed, the log kept; the testing guide, the trial method and the audit folder join Parts affected.
- Finding 2.8: the findings rule and the governance-ledger template join Parts affected.
- Finding 2.9: the item's rewrite of "A plan is only a draft until the owner approves it" now says "the yes that the work's path calls for", so that it is true of simple work.
Two assumptions in "Risks and assumptions" are restated as facts the review checked, and one risk (sessions left on the host) is added. The summary, the four ways and every other decision are as approved.

## Follow-ups read
- worker-results-written-as-blockquotes-be-20261208 · Worker results written as blockquotes ("> " before every line) are read as empty sections by the receipt (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-text-a-worker-that-is-out-is-the-sam-20261208 · The text "A worker that is out" is the same in four cards; by the placement guide text that two or more actions judge by belongs in one shared place (a rule, or the preamble every card shares) (open when the Meaning was checked)
- the-summary-of-a-proof-that-names-two-te-20261208 · The summary of a proof that names two test files counts only the first file's tests, so the record does not show the second file's result (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-mov-20261208 · the project's check ran long in plan move-helper-small-faults: 512.3 s, expected 300 s (open when the Meaning was checked)
- the-offer-of-a-cheaper-planner-is-put-as-20261208 · The offer of a cheaper planner is put as a second ask beside the kit's "Your choice": it should be part of that one ask, so a single yes approves the recommended choice and the recommended model unless the owner says to keep this model, and the agent then switches its own model itself (open when the Meaning was checked)
- the-mechanical-check-s-size-and-named-by-20261208 · The mechanical check's "Size" and "Named by a step, and not changed" count only what changed since the last plan review, while its first line says "Tasks: all" (open when the Meaning was checked)
- the-mechanical-check-runs-every-backtick-20261208 · The mechanical check runs every backticked text on an observation's Proof line as a command, so an observation proof that quotes a value (`background: false`) is flagged "proof failed" (open when the Meaning was checked)
- the-mechanical-check-marks-a-proof-as-fa-20261208 · The mechanical check marks a proof as failed when it is `grep -c` expecting 0, because grep exits 1 on a zero count even though the printed value is the one the proof asks for (open when the Meaning was checked)
- the-mechanical-check-flags-a-proof-as-fa-20261208 · The mechanical check flags a Proof as failed when it is a `grep` that must print nothing and so exits 1 (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- the-entry-a-delivery-review-packet-gives-20261208 · The entry a delivery-review packet gives its worker has the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", and `govkit record submit` refuses that heading as not one of the template's (open when the Meaning was checked)
- tasks-handed-one-after-another-lose-thei-20261208 · Tasks handed one after another lose their delivered status when a route is taken between them: a later task changes the shared code, so the earlier tasks' evidence no longer matches and execute lists them to be handed again (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- several-research-workers-can-be-out-for-20261208 · Several research workers can be out for one change at the same time, each on its own question, so that fact-finding for a plan runs side by side (open when the Meaning was checked)
- record-submit-checks-a-plan-s-scenario-t-20261208 · record submit checks a plan's scenario table against the committed items, while the plan written check uses the drafted item revision, so one of the two always refuses a plan whose item is revised in the same change (open when the Meaning was checked)
- proof-node-test-tests-govkit-test-mjs-of-20261208 · proof `node --test tests/govkit/*.test.mjs` of task 11 ran long in plan one-place-and-owner: 264.5 s, expected 120 s (open when the Meaning was checked)
- planning-takes-one-of-two-paths-an-optio-20261208 · Planning takes one of two paths: an optional stop for the owner on design decisions that shape the solution, or, with none, the plan is written and reviewed first and the reviewed plan is shown for the yes (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- at-meaning-the-planning-card-s-route-lis-20261208 · At meaning, the planning card's route list still shows "`approve-intent` → withdraw", which names a step the card no longer prints (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-research-worker-s-valid-result-is-refu-20261208 · A research worker's valid result is refused as not-started by govkit next after planning was started again (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-testing-standard-is-distilled-what-t-20261207 · The testing standard is distilled: what the kit measures or enforces, what stays guidance, and plan fields for a test's size and lane (open when the Meaning was checked)
- the-ratings-rule-gives-no-anchor-for-mid-20261207 · The ratings rule gives no anchor for "middle" and "high" on each risk question beyond the two floors (open when the Meaning was checked)
- the-planning-card-does-not-say-which-id-20261207 · The planning card does not say which id the launcher's tool takes when an agent changes its own session's model: the Paseo agent id, not the session id the kit prints (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- the-first-look-takes-one-reason-for-all-20261207 · The first look takes one reason for all three ratings, and the plan draft copies it to each line, so the simple ask can show the same reason three times (open when the Meaning was checked)
- the-everyday-test-run-was-over-its-180-s-20261207 · The everyday test run was over its 180 s target twice in a row (193 s, then 231 s) after the profiles change added cases (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- the-capability-table-in-govkit-design-md-20261207 · The capability table in `govkit/design.md` has no row for `model-selection` (it has `project-processes`, which has no file in `capabilities/`), and `AGENTS.md` says there are ten capabilities where the folder holds eleven (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- on-the-simple-path-the-plan-draft-s-task-20261207 · On the simple path the plan draft's task Where line could say `a worker` instead of the template's two-way placeholder, since `here` is refused there (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- govkit-models-and-the-session-reading-de-20261207 · `govkit models` and the session reading depend on the real `paseo inspect` JSON keys (`Model`, `Thinking`); a contract test against Paseo's output would catch a rename (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- after-the-first-look-two-outputs-still-n-20261207 · After the first look, two outputs still name the wrong profile called for: start planning on re-entry names the intake profile though the plan has ratings, and govkit models for a change says no ratings yet after the intent route (open when the Meaning was checked)
- a-worker-s-result-with-one-blank-line-to-20261207 · A worker's result with one blank line too many between entries fails to parse, and a failed hand-over cannot be taken again after the file is corrected (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-follow-up-can-be-merged-into-another-i-20261207 · A follow-up can be merged into another: it gets a disposition saying where it went, and the kept one carries what it added (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- execute-says-nothing-is-left-to-hand-whe-20261206 · Execute says nothing is left to hand when a delivery-review finding was settled corrected (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: simple-work-approved-by-its-item
action: plan-review
route: passed
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: cfa6b6118
summary: The corrections for the eleven findings of the first plan review are in the plan as the owner approved them; no open finding, one note
reviewer: same context · claude-fable-5-2
level: challenge
meaning-unchanged: yes


## What was corrected
For the six findings that touched the meaning (2.1, 2.2, 2.4, 2.7, 2.8, 2.9), approved by the owner as a revised meaning: the decision on work done in place (the list read as it stood before the edit; no edit to the list, the check or the publishing setting; the default narrowed to text documents); the project's own list taken out of this change; a new decision on the one ask for an item with its plan; the trial runs rewritten (six moments, one session a run at its moment, the owner's answer typed in, 24 runs within $60, sessions closed, the log kept); four more parts in Parts affected; the item's planning requirement reworded to "the yes that the work's path calls for".
For the five that touched the tasks (2.3, 2.5, 2.6, 2.10, 2.11): what the approval entry of simple work states and how it is told from an approval of the plan (3.3, 3.4, 4.2, 5.3, 6.5); the command that takes the mark off (1.4, 5.3); the refusal of an item with requirement text (1.4, 5.3); proofs that run every test file a task changes (tasks 1 to 5); task 2 on the strong architect.
The notes 12, 15, 17 and 18 were taken up as well (assumptions restated, a raise of openness before the ask in 4.2 and 6.3, text documents only, 6.6 copied by hand).

## Checked against
The plan at ad3ce97d8, read whole in its Decisions, Risks, Parts affected, Tests, Documentation and all nine tasks, against each finding line of ledger entry 2 and against the item as revised on the records branch. For each finding: the step or decision that answers it exists, names a file inside Parts affected, and where the finding asked for a test the Tests section names it and a task's proof runs its file. The four ways and the decisions the findings did not touch read as they did at the first approval.

## Findings
- [note] The title of task 8 still says "and this project's setting" though its step for the setting was taken out; the steps are right and the title misleads nobody who reads them · evidence: plans/simple-work-approved-by-its-item/plan.md, task 8
- [note] The reviewer's note 16 stands as the order of the hand-overs: tasks 1 to 5 one after another, task 6 before 7 and 8, task 9 last · evidence: ledger entry 2, note 16

---

entry: 5
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: de8d0dad3
summary: the four ways in follows(), the in-place Path line, the in_place setting read from the default branch, and the in-place mark with its refusals, all tested
task: 1
outcome: done
worker: tasks-20261208213923 · claude-bridge/claude-opus-5-5

## Done
- 1.1 `govkit/bin/lib/plan.mjs`: `follows()` now also returns `way` (one of the new `WAYS`: `in-place`, `simple`, `ask-first`, `review-first`), `inPlace` and `askFirst` (true: owner asked before the plan review, openness middle or high; false: after it, openness low; null on the simple path). Work is in place only when it is marked (input `inPlace`, a path word "in place", or a parsed plan's Path line), all three ratings are low and `requirementText` is not set. `afterYes` has one line for each way. In-place: this session edits on its own branch, the kit checks the edit against the safe files, runs the check, merges and reports with the change shown. Simple: a planner writes the tasks, a worker builds them, then check, merge, report, and no further ask unless the plan goes outside the item. Ask-first: as today. Review-first: plan written and reviewed, then one ask on the reviewed plan with what the review found, and nothing built before it. The existing keys (`rated`, `path`, `planReview`, `research`, `freshDelivery`, and the four old `holds`) give the same answers as before for every input. A plan with no ratings gives `way: 'ask-first'`, `askFirst: true` and `PLAN_YES`, as today. `CONDITIONS` gains `in-place`, `ask-first` and `review-first`, and `holds` carries all three.
- 1.2 `govkit/bin/lib/plan.mjs`: `parsePath` reads `Path: in place: <the look or command>` as `{inPlace: true, check, simple: false}`. `checkPlan` accepts it and names a missing look or command. The old message for an odd Path line now also names "in place". The ratings shown to the owner add the line "Path: done in place, shown right by: …".
- 1.3 `govkit/bin/lib/config.mjs`: new setting `in_place: [<pattern>]`, parsed into `inPlace: {patterns, from}`. The default (`IN_PLACE_DEFAULT`) is `README.md`, `govkit.yaml`, `docs/**/*.md` and `docs/**/*.txt`, so only text documents count (reviewer note 17). A value that is not a list of one-line strings is refused as malformed. `readDefaultConfig(repo)` reads the settings at the default branch (via `defaultResolution`), whatever the change's branch says.
- 1.4 `govkit/bin/lib/level.mjs`:
  - `govkit level <plan> in-place "<look or command>"` keeps `inPlace: {check}` in the start record of the drafts folder.
  - It refuses with `no-first-look` when there is no first look, `in-place-not-low` unless all three ratings are low (the plan draft's ratings if it has them, else the first look's), `in-place-requirement` when a drafted item, or an item wanted by the start record or plan draft, adds, changes or removes a requirement, and `bad-form` for an empty or bad look or command, or for `--owner`/`--why`.
  - `govkit level <plan> in-place off` takes the mark off. It refuses with `edit-in-folder`, naming the files and saying to put the edit back first, while the change's folder holds an uncommitted edit outside `.govkit/`.
  - A raise of any rating, at the first look or on a plan, takes the mark off (start record and any in-place Path line) and says the work now goes to a planner.
  - A raise off the simple path now says the plan review is next and the reviewed plan is put to the owner before more is built.
- 1.5 `govkit/bin/govkit.mjs`: the header comment, USAGE and the `level` note name `in-place "<the look or command>"` and `in-place off`.
- 1.6 `tests/govkit/plan.test.mjs`: the 27-ratings test now checks `way`, `inPlace`, `askFirst` and the new holds. New test of the four ways and their afterYes lines. New test of the in-place Path line. Two asserts updated to the new simple afterYes wording.
- 1.7 `tests/govkit/models.test.mjs`: tests of the default, a set list, an empty list, four malformed lists, and the list read from the default branch while a change's worktree widens it.
- 1.8 `tests/govkit/action-intent.test.mjs`: one test of the mark (each refusal, kept, already marked, removed by a raise, taken off, not marked) and one of `off` refused while the folder holds an edit, then allowed once the edit is removed. The raise-message assert is updated.

## Proof observed
`node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs`: tests 236, pass 236, fail 0 (about 46 s). passed

## Differs from the task
- The mark lives in the start record (`inPlace: {check}`), not in a plan's Path line: at the first look there is no plan draft. The Path line (1.2) is parsed, checked and read by `follows`, and a raise removes it, but nothing writes it yet. Whichever later task drafts a plan or makes the branch for in-place work (task 5) should copy the mark from the start record or read it there.
- The new afterYes line for review-first describes the order task 4 builds. Until task 4 lands, the plan ask for an openness-low plan still comes before the review and shows that line.
- For the folder test, the branch and worktree are cut by hand, because the yes that makes them is task 5.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] `tests/govkit/check-route.test.mjs:357` pins the old simple afterYes line ("it is built by a worker, checked, merged…"), so it will fail until task 2 replaces the tests that pin the tasks in the simple ask. I did not run or change it because it is outside this task's proof · evidence: grep of tests/ for the old wording
- [note] `checkRatingsHeld` (`govkit/bin/lib/action.mjs:640`) refuses any Path line the approved plan did not have unless a `simple` level commit owns it, so an in-place Path line written by hand would be refused. Task 5 should write it through a route or exempt it · evidence: action.mjs:640
- [note] `nextOf` still says a raise off the simple path is "reviewed next … the owner is to be told and accepts at the end" (`action.mjs:235`, pinned by `tests/govkit/action-corrections.test.mjs:441`). The level command now says the reviewed plan is put to the owner. Task 3 or 4 should line them up · evidence: action.mjs:235, level.mjs raise message
- [corrected] The planner's own, raised after the owner asked whether a plan is always written by the right model: on the two new ways no ask comes before the plan is written, so the refusal of `plan written` for a session weaker than the planner's profile is the only guard, and no task tests it there; and tasks 3 and 5 do not yet take up this worker's two notes (the text of what is next after a raise off the simple path; the path line of work done in place against the guard on rating lines) · evidence: plans/simple-work-approved-by-its-item/plan.md, tasks 3, 4 and 5; capabilities/model-selection.md R2 "A session on a weaker profile" · touches: tasks · why: tasks 3.7 and 4.7 each test the refusal for a weaker session, 3.7 also lines up the text of what is next after a raise, 5.4 has the route write the path line and the guard accept it, and task 8's title is put right; the meaning is as approved

---

entry: 6
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 2f02ae537
summary: the first ask ends with the way; the simple ask is the item whole with no parts or tasks; a plan ask opens with the decisions that carry an Ask line; the ask on a reviewed plan is composed
task: 2
outcome: done
worker: tasks-20261208214630 · claude-bridge/claude-fable-5-2

## Done
- 2.1 `govkit/bin/lib/plan.mjs`: `intentShown` ends, after the recommended next step, with one fixed text for the way the item to begin on goes (`WAY_SAID`, `wayLine`, `wayOfLook`). The way comes from the first-look ratings, the in-place mark and whether that item holds requirement text, through `follows`. In place: "This session makes the edit itself…", then told at the merge in a report that shows the change. Simple: "planned, built, checked, merged and published as the project's policy says, with no further ask, and reported". Design choice: next asked on the plan, before its review, decisions first. No design choice: next asked once, on the reviewed plan. With several items the line starts "How item 1 goes, the one to begin on". With no whole first look no way is said, as before.
- 2.2 `govkit/bin/lib/plan.mjs`: when that way is simple or in place, the same ask is the one ask of the work. The item to begin on is shown whole (also "Why this is the least that does it" and the exact text of each requirement added, changed or removed), after the one first-look line. A numbered block of the known actions follows (or one line, `NO_ACTIONS_KNOWN`), and "If you say yes" says only those are taken. It holds no parts, no tasks, no plan and no choice block. `simpleShown` is removed.
- 2.3 `govkit/bin/lib/plan.mjs`: `parsePlan` reads a decision's `- **Ask:**` line. `decisionsShown` prints, under "### Decisions for you", each decision that carries one: the question, the recommended choice, the options rejected and the reason. `planShown` puts it first; `askShown` (an item with its plan) puts it before "How it will be built". A plan with none prints exactly as before. `checkPlan` names an Ask line left empty.
- 2.4 `govkit/bin/lib/plan.mjs`: `reviewedShown(plan, review)` is the ask on a plan with "### What the review found" (`reviewShown`) after the plan and before the actions, the yes and the choice. `review` is `{findings: [{status, text}], notes}`, the shape `findingsOf` gives for ledger lines. Each finding shows its claim and what was done with the reason; evidence and "touches" stay in the ledger. What follows the yes, the yes line (`REVIEWED_YES`) and the choice say the build is next, and "approve and hold" holds the build.
- 2.5 `govkit/bin/lib/action.mjs`: the intent ask is given the in-place mark from the start record and the actions of a plan drafted beside the item. `plannerLine` now prints for simple work where a planner can start, and not for work marked done in place. The two places that composed the old simple ask (`plan written` for a simple plan, and its approval entry's "Shown to the owner") use `simpleAsk`: the new ask about what is wanted, with the plan's actions and its way.
- 2.6 `tests/govkit/plan.test.mjs`: four tests replace the `simpleShown` test: the way at the end of the first ask for each of the four ways; the simple ask (item whole, actions, absence of parts, tasks, plan and choice; only the first item whole; work beyond simple as before); the decisions with an Ask line; the ask on a reviewed plan. One existing assert gains the two new decision fields.
- 2.7 `tests/govkit/check-route.test.mjs`: the two tests that pinned parts and tasks in the simple ask now pin their absence, and the first pins the whole text and a known action. The three pinned intent asks hold the new ending. The planner-line test now expects the line for simple work and none for work done in place.

## Proof observed
`node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs`: tests 193, pass 193, fail 0 (about 29 s), run after the last change. passed

## Differs from the task
- `protectedChanges` (`plan.mjs`) now also names a decision that carries an Ask line when its question, choice, reason or rejected options change. Without it, a decision the owner was asked could be changed afterwards as "wording" (`plan written --unchanged`), since Decisions were not protected. Decisions with no Ask line stay free, as before. Tested in the decisions test.
- `checkPlan` refuses an Ask line left empty. The task did not name it; an empty question would silently drop the decision from the ask.
- In the ask for an item together with its plan, the decisions come after the item and before "How it will be built", not at the very top: the question cannot be judged before what is wanted is read. In the ask on a plan alone they are first.
- The ask on a reviewed plan is composed and tested in-process only. Nothing calls it yet: task 4.3 composes it from the ledger and records the yes.
- `wayOfLook` takes an optional `way` from a caller that holds the plan, so that a simple plan the owner put on the simple path by word is not told as larger work.
- Until task 3 lands, simple work still stops at `plan written` for its one ask. That ask is now the new text; its ratings line reads "First look (a first guess)", from the first look kept in the start record, or from the plan's ratings where none is kept.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] No record holds "each action needing the owner's yes that is known" at the first ask. The ask shows the actions of a plan drafted beside the item, and "None is known…" otherwise; once sessions draft no plan before the first ask (task 6.3) it will always say none is known. If the session should be able to name one, the approval draft of what is wanted needs a place for it (task 6.8) and `knownActions` in `action.mjs` should read it · evidence: govkit/bin/lib/action.mjs, `knownActions`; govkit/records/governance-ledger.md has no such section
- [note] The first ask for simple work now names the planner ("when you say yes, it starts on…") where a host can start one, but no planner is started for simple work until task 3.1 · evidence: govkit/bin/lib/action.mjs, `plannerLine` and `startsPlanner`
- [note] The refusal of `plan written --unchanged` for simple work still says "the tasks are part of what the owner approved in the one ask", which is no longer so; task 3.3 rewrites that guard · evidence: govkit/bin/lib/action.mjs, the `unchanged-refused` message
- [note] The line of `follows` for the no-design-choice way ("the plan is written and a fresh reviewer reviews it; then you are asked once…") is right at the first ask and wrong on a plan ask. `reviewedShown` prints its own line instead; until task 4.1 moves the ask, an openness-low plan asked before its review still shows the old line, as task 1's worker noted · evidence: govkit/bin/lib/plan.mjs, `follows` and `reviewedAfterYes`
- [note] `govkit/trace.md` line 58 still names `simpleShown`, which is gone; task 7.9 covers that line · evidence: govkit/trace.md:58
- [note] Tests outside this task's proof were not run. A search of the other test files found none that pins the old simple ask's text (its "Wanted" heading, parts, tasks or choice) or the end of the first ask · evidence: grep of tests/govkit for those strings

---

entry: 7
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 2f02ae537
summary: task 3: simple work gets its place and planner at the yes to its item; its plan is recorded under that yes with no second ask
task: 3
outcome: done
worker: tasks-20261208215557 · claude-bridge/claude-opus-5-5

## Done
- 3.1 `govkit/bin/lib/action.mjs`: at "intent approved and planning", simple work's place is made as for other work, and its planner is started. The start record keeps `itemYes` (the owner's words and the ask as it was shown). New `inPlaceOf` excludes only work done in place. `start` keeps `itemYes` at the meaning stage. The "made:" line says that nothing is committed until the plan is recorded. With no launcher the session carries on (the existing path). "intent approved" (approve and stop) makes nothing.
- 3.2 `govkit/bin/lib/hand.mjs`: the `simple-work` refusal of a planner is removed. `plannerBrief`/`startPlanner` take `simple`, and the first message then says:
  - the yes to the item covers the plan;
  - plan written records the plan with no second ask;
  - a plan outside the item, or whose ratings no longer fit, is put to the owner before anything is built.
- 3.3 `action.mjs`, simple `plan written` at the meaning stage:
  - With `itemYes` and no `--owner`, it opens the change on that yes (`openRun` with `itemYes`, no check needed) and records the plan and tasks. The approval entry has `approved: what is wanted`, the authority is the item's yes, and "Shown to the owner" holds the ask as it was shown. Its Approved text says the owner did not see the plan, and that the yes is not an approval of its Meaning or tasks.
  - It then goes to execute.
  - With `--owner` (a checked plan put to them), it records those words.
  - The `(whole)` fingerprint (`wholeOf`/`wholeKey`) and its checks are removed. An old stored `(whole)` key is ignored.
  - `--check` reports that the yes covers the plan.
  - `govkit/records/plan-ledger.md` allows `approved: … | what is wanted`.
- 3.4 `action.mjs`:
  - A meaning-stage plan whose ratings are off the simple path is refused (`not-simple`, owner-action), and nothing is recorded.
  - After a raise, `onlyItemYes` makes `checkReviewedPlan` refuse `plan-not-approved` for build actions. `nextOf` then names planning, so the reviewed plan is put to the owner.
  - The raise text for the review now says the reviewed plan is put to the owner.
  - `checkRatingsHeld` holds ratings at their highest since a yes to what is wanted.
- 3.5 `govkit/bin/lib/complete.mjs`: `yesOf`/`yesWhere` read the latest approval with words. The completion entry summary, the report and the merge note say "to what is wanted" or "given at the plan". The ratings heading says "as its planner set them firm" for the yes to the item.
- 3.6–3.10, tests:
  - New `planSimple` helper in `tests/govkit/flow.mjs`.
  - hand-packets: the simple planner test checks the planner start and message, and the CLI carry-on.
  - action-corrections: three new tests (no second yes; owner's words; ratings refusal; raise → review → planning, with execute and `checkReviewedPlan` refused and lowering refused). The old "changed tasks are a new ask" test is removed and the raise regex updated.
  - complete-merge: a merge on the item's yes, and `no-yes`.
  - open: no `(whole)` fingerprint; simple work gets a place, and approve-and-stop makes nothing.
  - hold: the simple hold test is set up through `planSimple`.

## Proof observed
- `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs`: pass 134, fail 0.
- Also `node --test tests/govkit/render.test.mjs tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs`: pass 209, fail 0.
- `node govkit/bin/check-cards.mjs`: no problems.
passed

## Differs from the task
- `govkit/records/plan-ledger.md` (not in the task's files): the approval template's `approved:` header gained the value `what is wanted`, which the entry needs in order to pass validation.
- `tests/govkit/check-route.test.mjs` (not in the task's files): "approve and plan now records the intent…" assumed simple work stays in scratch at the yes. It now follows the place in the change's folder.
- `tests/govkit/flow.mjs`: a new helper, `planSimple`.
- In the open.test simple-check test, the "task change after the check is refused" assertion was removed. It came from the whole-plan fingerprint that 3.3 removes.
- 3.7's "refusal for a session weaker than the planner's profile" got no new test: the existing hand/profile tests are unchanged and still pass.
- Lowering a raised rating is already refused by the rating command (`lower-needs-owner`). The test checks that; the extra `checkRatingsHeld` hold is not separately exercised.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The old in-scratch carry-on at "intent approved and planning" is now reached only by work done in place; the cards' wording about simple work planning in the same session may need the documentation task to catch up · evidence: govkit/bin/lib/action.mjs inPlaceOf, govkit/cards/planning.md

---

entry: 8
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 2f02ae537
summary: task 4: a plan with no design choice is recorded with no ask, reviewed by a fresh reviewer, then put to the owner once by the new route plan approved; nothing is built before that yes
task: 4
outcome: done
worker: tasks-20261208221459 · claude-bridge/claude-opus-5-5

## Done
- 4.1 `govkit/bin/lib/action.mjs`, `plan written` for a plan beyond simple with openness low (`followsOf(...).way === 'review-first'`), taken before any approval with no `--owner`:
  - It runs the route's whole check first, which refuses a plan whose tasks are not written.
  - It then opens the change with no owner's words (`openRun` gains `{reviewFirst}`; the start record says `reviewFirst` and holds no approval or check).
  - It commits the plan and its ledger on `change/<name>` with no approval entry, goes to `plan-review` and starts the fresh reviewer as for any first review. If the commit fails, the plan goes back to the drafts.
  - `--check` says "would commit, with no ask … nothing is built before that yes" and writes no owner text.
  - With openness middle or high, it is still refused without the owner's words.
- "Reviewed, not yet approved" is not stored as a mark. It is read from the ledger: `planUnapproved` is true when the plan is off the simple path and its ledger holds no approval other than the yes to what is wanted. A branch with no plan ledger is never read this way.
- The yes after the review (`action.mjs`, `planApprovedRun`, default route `plan approved` for planning, added in code because the card is task 6.3's):
  - It needs the open stage, an unapproved plan, a passed review with no re-check due, every finding settled, ratings held, and the planner's model check.
  - `--check` composes the ask with `reviewedShown` (plan.mjs), which gives the plan, what the review found and how each finding was settled. It stores fingerprints of the Meaning, the ratings, the ask and the commit reviewed.
  - `--owner` refuses a change since the check. It writes an approval entry (`approved: meaning`, "first approval, on the plan as reviewed", the ask under "Shown to the owner"), commits it with `Govkit-Route: plan approved`, `Govkit-To: execute`, and names `govkit hold` for "approve and hold".
  - The weaker-model refusal was moved into a shared `weakerRefusal`, with the same text.
- Nothing is built before the yes:
  - `checkReviewedPlan` refuses `plan-not-approved` (owner-action) for build actions.
  - `nextOf` names planning after a passed review or a correction of an unapproved plan, saying why and which route records the yes.
  - A passed review of an unapproved plan goes to planning, not execute, with no "run execute" line.
- Corrections before the yes (`corrected`): no owner is needed, the change goes back to planning, and no approval is written. It is refused when the review has not passed, when an open finding is unexplained, or when over half of the Meaning was replaced since the last review (then `plan written` again, which brings a fresh reviewer). `--unchanged` is refused before the yes.
- Ratings (`checkRatingsHeld`): with no plan approval, the ratings are held from the first `plan written`, at the highest they have been since. A rating lowered by hand is refused at the next start, even when the lowered plan would look simple. This is judged by the ledger alone (`noPlanApproval`).
- Withdrawal: when the ledger holds no approval, `withdrawn` removes the branch with the plan and its review even though it holds commits. `--check` and the records entry say so.
- `govkit/bin/lib/hand.mjs`: the plan-review packet for an unapproved plan opens with "Not yet approved: … Read nothing in it as approved by the owner." and does not say "Unchanged since its approval".
- `govkit/bin/lib/target.mjs`: a comment says how a branch with a plan and no approval reads as open.
- Tests, `tests/govkit/action-corrections.test.mjs`, eight new "reviewed first" tests:
  - the commit with no approval, then the review, then planning, with every build refused;
  - openness middle refused;
  - tasks not written refused;
  - the ask, `plan approved` and execute;
  - approve and hold;
  - corrections before the yes, and the ask showing the settled finding;
  - no lowering before the yes;
  - withdrawal removes the branch.
- Tests, `tests/govkit/hand-rereview.test.mjs`: one new test of the "not yet approved" packet.

## Proof observed
- `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/open.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/hold.test.mjs`: pass 100, fail 0.
- `node govkit/bin/check-cards.mjs`: no problems.
- The whole suite, `node --test tests/govkit/*.test.mjs`: pass 761, fail 2. Both failures are in `tests/govkit/action-intent.test.mjs` (lines 870 and 879, "a weaker session is stopped as before for simple work, even where a planner could start"). They pin the check that task 3 changed: simple work now gets its planner at the yes, so `startsPlanner` no longer excludes it. Task 3 did not run that file, and task 4 does not touch that check. See the finding.
passed

## Differs from the task
- `govkit/bin/lib/hand.mjs` and `target.mjs` were changed (both in the task's Read list) for the packet's "not yet approved" note and a comment. `inputs.mjs`, `level.mjs` and `complete.mjs` needed no change: hold and the merge already work on the approval entry that `plan approved` writes.
- The ratings guard reads "no plan approval" from the ledger alone, not through the simple-path test. Without that, a plan lowered by hand to all-low looked simple and slipped past the guard.
- The `plan approved` route is a default in code, not on the planning card, because the card is task 6.3's.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] Two tests in `tests/govkit/action-intent.test.mjs` (lines 870 and 879) still expect a weaker session to be stopped at the yes for simple work. Task 3 deliberately removed that exclusion from `startsPlanner` (simple work now gets a planner at the yes), so these tests fail. They need updating to the new behaviour by the task that owns that change; task 4 left them alone · evidence: full suite run, pass 761 fail 2; `git diff HEAD -- govkit/bin/lib/action.mjs` at the `startsPlanner` line · touches: tasks · why: task 10.7 puts the two tests right: at the yes a weaker session is not stopped for simple work where a planner starts, and is stopped where it carries on as the planner

---

entry: 9
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 2f02ae537
summary: task 5: work done in place: the yes makes its branch and folder with no planner, and the route done in place checks the files against the list, runs the look and the project's check, records, merges and reports
task: 5
outcome: done
worker: tasks-20261208224554 · claude-bridge/claude-opus-5-5

## Done
- 5.1 `govkit/bin/lib/action.mjs`: at `intent approved and planning` for work marked done in place, the place is made (`makePlace`) with the owner's yes recorded in the start record (`itemYes`: words and the ask as shown). No planner is started. The output says the session makes the edit in the folder and names the route (`govkit route planning <name> "done in place"`) and the way off (`govkit level <name> in-place off`). The meaning-stage steps are not printed for it. The new default planning route `done in place` (`DONE_IN_PLACE`) is dispatched to complete.mjs. The new export `inPlaceApproval` writes the approval entry through `fillApproval` with `byItem` (`approved: what is wanted`).
- 5.2 `govkit/bin/lib/deliver.mjs`: `inPlaceFiles(repo, {wt, base, name})` lists the files the change touched in its folder against the merge-base: committed, changed and new, with `.govkit/` and the plan's folder left out. Each file is compared with the test: none under `capabilities/`; each matches the list as `govkit.yaml` held it at the base (default branch), else the kit's default; at most two files (`IN_PLACE_MAX`). In `govkit.yaml` the list, the check and the publication may not change. The answer is `{files, fails: [{file, why}]}`, which names each failing file and why. `matchesList` and a small glob (`**`, `*`, `?`) were added for the comparison.
- 5.3 `govkit/bin/lib/complete.mjs`: `doneInPlace` (the route) refuses:
  - work not marked (`not-in-place`, retry-safe);
  - no yes recorded (`no-yes`);
  - an item with requirement text (`in-place-requirement`);
  - a failed comparison (`not-in-place`, stop, listing each file and why);
  - no edit (`no-edit`).

  Each refusal for the work names "put the edit back first … then `govkit level <name> in-place off`, which sends the work to a planner as simple work". It also checks that the items are wanted, that the branch has not diverged, and that the branch is up to date under a publishing policy. It runs the look named at the first look; a command in backticks at its start runs in the folder (600 s cap), and any other look is recorded as the session's. It then commits the edit with `plans/<name>/plan.md` (items, the three ratings, `Path: in place: <look>`, "## Done in place" with the files) and the ledger's approval entry. It builds the merge with a completion entry (`summary: accepted, done in place …`; Scenarios "not applicable"; Integrated holds the files, the look, the kit's check and the project's check), runs the project's check, and moves the default branch. Then `finish` publishes as the policy says, cleans up, and prints a "## Report" with the yes, the files changed, what each check showed, the change itself (the diff, capped at 120 lines) and the cost.
- 5.4: the route is offered only for marked work at the meaning stage and refuses any other. The Path line is written into the plan by the route. The rating-lines guard (`checkRatingsHeld`) needs no change: the plan's first commit is the approval commit and already holds the Path line, and the route merges at once. A refusal or a failed look or check undoes the commit (`git reset --mixed base`, the plan folder removed). Nothing merges, and the edit is left uncommitted in the folder. When the mark is removed after the yes (by `in-place off`, or by a raise through the first look), `level.mjs` now starts the planner in the folder (`plannerAfterMark`; on a host that cannot start one, this session carries on as the planner).
- 5.5 `govkit/bin/lib/deliver.mjs`: `needsFresh` returns `{fresh: false, none: true}` for a plan whose way is in-place and whose ledger holds no evidence entry; `whoReviews` says "nobody". A plan with any evidence entry is judged as before, so a task carried out by "this session" still gets a fresh review.
- 5.6 `govkit/records/plan-ledger.md` (completion entry; reader: whoever reads or validates a completion entry; documentation for users): the summary line, Scenarios and Integrated guidance say how work done in place is recorded, and that it is asked no section it does not have. No section or key was added, so validation of other completions is unchanged.
- 5.7 `tests/govkit/complete-merge.test.mjs`: five tests:
  - the yes and the merge, with its record and report;
  - the refusals of the comparison: a requirement file, a file outside the list, a third file, a change to the list, to the check or to the publishing setting, and a list widened on the branch;
  - an item with requirement text, and work not marked;
  - a failing look and a failing project check: nothing merged, the edit left uncommitted;
  - the mark taken off after the yes, which starts the planner.
- 5.8 `tests/govkit/deliver.test.mjs`: one test of the exemption, which shows it does not reach a plan with a "this session" task.

## Proof observed
`node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs`: 65 tests, 65 pass, 0 fail (111 s). passed

## Differs from the task
- `govkit/bin/lib/level.mjs` was also changed, though not on the task's Read line. 5.4 asks that work whose mark is removed goes on with its planner started, and the mark is removed in `level.mjs`, so the planner start (`plannerAfterMark`) lives there, using `startPlanner` from `hand.mjs`. That avoids an import cycle with `action.mjs`.
- "Runs the look or command named at the first look": the mark is free text. The route runs it only when it starts with a command in backticks; any other look is recorded as one this session made before taking the route. The planner or the delivery review should judge whether that reading is right.
- The completion entry's Integrated says the project's check "passed … run on the merge" (or the no-check line). It is written before the check runs, inside the merge, and an entry is merged only when the check passed.
- The template (5.6) gained guidance text only, not a "Done in place" section. A section with `When: in-place` would be asked of every completion validated without the plan's conditions (`validateEntry` with no holds).

## Actions that needed a yes
none

## What could be improved
- After the yes to work done in place, `next:` prints "planning for plan <name>", where "done in place" is what follows · why: the line the session reads next points at the wrong step · seen: output of `intent approved and planning` for marked work in the new test · for: execution
- In the intent route, the "made:" line for simple work prints `${branch}`, which at the intent stage is the default branch's name ("made: main"), not `change/<name>` · why: a wrong branch name is shown to the session · seen: action.mjs, the place-making block for simple work (I fixed only the new line for work done in place) · for: execution

## Findings
- [note] The route `done in place` is a default planning route in code; the planning card does not list it yet (cards are task 6) · evidence: govkit/bin/lib/action.mjs, the `defaults` in routeRun

---

entry: 10
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 2f02ae537
summary: task 6: the planning card prints the steps of each of the four ways, the three templates and their document say the same, and the render tests hold each way's steps and stops; five open findings on code and tests outside the task
task: 6
outcome: done
worker: tasks-20261208225429 · claude-bridge/claude-fable-5-2

## Done
- 6.1 `govkit/cards/planning.md` (reader: every planning session; policy that agents act on):
  - The purpose names the four ways and who does what on each.
  - `first-look` gives the test for work done in place and the command that marks it, with the look or command that will show the edit right. The mark is given after planning is started again for simple work, and before the ask.
  - `approve-intent` is now due on every way. It is the one ask of simple work and of work done in place, and says what the yes starts on each way.
  - New step `edit-in-place`: the session makes the edit in the folder the route named and closes it with the route `done in place`. When the edit outgrows the test it stops, puts the edit back, takes the mark off and tells the owner.
- 6.2 `govkit/cards/planning.md`:
  - New step `compare-with-item`: the planner of simple work compares the plan with the item (what it says changes, what it lists as not included, the actions the ask showed) and with the simple path. Its stop is taken only for a plan that goes outside.
  - `write-simple-tasks` writes the tasks, checks the plan and takes `plan written` with no ask. The sentence that wrote the tasks into the one ask is gone.
  - `develop-meaning` has the planner start planning again when the firm ratings give another way.
- 6.3 `govkit/cards/planning.md`:
  - Design choice (openness middle or high): `write-meaning`, `approve-meaning`, `write-tasks`, in that order, are printed only on that way.
  - No design choice (openness low): the new steps `write-tasks-for-review` (tasks, then `plan written` with no owner's words) and `approve-reviewed-plan` (the ask after the review, by the route `plan approved`) are printed only on that way. The second also covers corrections before the yes, a raise of openness before the ask (the re-check, then the decisions first) and a Meaning revised after the approval.
  - `develop-meaning` names the "Ask" line of a decision that is the owner's.
  - `approve-intent` says no plan is drafted before the first ask where a planner can start, and where the one ask for an item with its plan still stands.
  - The routes `plan approved` and `done in place` are on the card (they were defaults in code). The Notes say what each does, what a no removes, and how a reviewed plan that was raised since is put to the owner.
  - The card has 21 steps (17 before); the intent stage is steps 1 to 13.
- 6.4 `govkit/records/plan.md` (reader: whoever writes a plan): the opening says which sections each way is due and when the owner approves the Meaning. The rating lines, Parts affected and Actions that need a yes say they are due for simple work and beyond. The Decisions note names the "Ask" line. The Tasks note says when the tasks are written on each way.
- 6.5 `govkit/records/plan-ledger.md` (reader: whoever reads or writes a ledger entry):
  - Approval entry: "Approved" says what each value of `approved:` means, with `what is wanted` standing for simple work and work done in place, where the plan was not put to the owner, and the Meaning of a plan with no design choice approved after its review. "Shown to the owner" says the ask of each way.
  - Plan-review entry: `meaning-unchanged` is said against the last `plan written`, approved or not yet, and "Read" says a plan may be reviewed before its approval and is judged the same way.
  - The opening says where the approval stands on each way.
- 6.6 `govkit/docs/what-every-record-asks.md` (reader: the same as the templates; documentation for users): the changed text of the three templates, copied by hand.
- 6.7 `tests/govkit/render.test.mjs`: one test for simple work and work done in place, one for each way beyond simple, and the stage test, in place of the tests of the two paths. Each checks the steps printed in order, which steps stop for the owner, and the routes, for the whole card and for the planner's card. They also check that `plan written` stays an owner's route on every way and that `plan approved` is offered only where the plan is reviewed first.
- 6.8 `govkit/records/governance-ledger.md`: the note on "Shown to the owner" says the text ends with the way the work will go and when the owner is next asked or told, and that it is the one ask of simple work and work done in place.

## Proof observed
`node --test tests/govkit/render.test.mjs`: tests 17, pass 17, fail 0, run after the last change to the card and the test file. `node govkit/bin/check-cards.mjs`: no problems. passed

## Differs from the task
- The step for the edit done in place is conditioned `simple`, not `in-place`, and says in words that it is only for marked work. `start` gives the card the first look's ratings without the mark, and the session marks the work while it holds the simple card, so a step conditioned `in-place` would never be printed. The card for work done in place and for simple work is therefore the same card, and 6.7 tests it as one. The step is not printed on the cards of a planner.
- 6.2, "ratings that no longer fit are put to the owner with the plan's ask": the card has the planner tell the owner and start planning again, so that the card and the commands of the new way apply. It does not name an ask itself (see the fourth finding).
- 6.3, the one ask for an item with its plan: the card keeps it at the first ask only for a host that cannot start a planner and an item whose openness is middle or high. An item whose openness is low is asked on its own there, and its plan after its review (see the fifth finding). A planner that changes its own item asks both by `plan written`, as the Notes say.
- `approve-reviewed-plan` is printed only for a plan whose ratings give the way with no design choice. A plan reviewed first and raised since (openness raised, or simple work raised off its path) is covered by the Notes and by `govkit next`.
- `plan written` also lists `compare-with-item` and `approve-reviewed-plan` under "Decided by". The route command reads from the card whether `plan written` is an owner's route; without a due step that stops, a changed Meaning would be recorded with no owner on those two ways, and the yes to the item would not be written into the plan's ledger for simple work.
- 6.4: the "Ask" line is named in the Decisions note, not added as a line of the skeleton. A skeleton line would have to be filled or deleted in every decision.
- 6.5: guidance text only; no header key or section was added, so the validation of entries is unchanged.
- 6.6: beyond the text this task changed, the document now also holds the template text tasks 3 and 5 changed in the plan ledger (the `approved:` values, the completion entry), and the section "Actions that need a yes" of the plan, which it lacked and whose text changed.
- 6.7: the assertion that the intent stage of work beyond simple equals the unrated card less its condition lines is gone; it no longer holds, since the step for the edit done in place is left out there.

## Actions that needed a yes
none

## What could be improved
- `govkit/docs/what-every-record-asks.md` is out of date beyond this change (the tasks entry lacks the "Actions:" and "Profile:" lines, among others) and no command makes it · why: a hand copy drifts with every template change · seen: copying the template text for 6.6 · for: records
- The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it · why: the closing route runs a command only when it is given in backticks, so the form the kit prints breaks the one case that is checked by a command · seen: `govkit/bin/lib/level.mjs`, the form and the confirmation line of `in-place`; the card says single quotes · for: planning

## Findings
- [corrected] Three tests outside this task pin the old card and will fail; I did not run or change them. `tests/govkit/framework.test.mjs:22-23` expects 17 steps and a last step that produces the tasks (now 21 steps; the last is `approve-reviewed-plan`, which produces nothing, and `write-tasks-for-review` before it produces the tasks). `tests/govkit/action-intent.test.mjs:67` expects "Intent stage: steps 1-12 of 17" (now "steps 1-13 of 21"). `tests/govkit/record.test.mjs:318` expects the card of simple work to hold `approve-meaning` and not `approve-intent` (now the reverse). The first is the proof of task 7 · evidence: the three lines named; `govkit/cards/planning.md` · touches: tasks · why: tasks 10.7, 10.9 and 10.10 put the three tests right; task 10 is handed before task 7, whose proof one of them is
- [corrected] For simple work `start` still names `plan written --check` as the check before the ask. The ask of simple work is now the ask about what is wanted (`intent approved --check`), and `plan written --check` is refused there for want of a plan draft. `tests/govkit/record.test.mjs:319` pins the old line · evidence: `govkit/bin/lib/action.mjs:558` (`owned`) · touches: tasks · why: task 10.2 has the start name the check of the ask about what is wanted, and 10.10 tests it
- [corrected] `start` writes the start record anew and keeps the first look and the owner's yes, but not the mark of work done in place. Starting planning again after the mark drops it without a word; after the yes it makes the route `done in place` refuse the work as not marked. The card works round the first case by giving the mark after planning is started again · evidence: `govkit/bin/lib/action.mjs:488-527`; `govkit/bin/lib/complete.mjs:493-494` · touches: tasks · why: task 10.2 has a new start of planning keep the mark
- [corrected] Simple work whose planner sets ratings that leave the simple path with openness low, before its plan is recorded, is sent to an ask before the review: `plan written` refuses it (`not-simple`) and names the check, the ask and `govkit open`, because the review-first branch leaves out a start record that holds the yes to the item. The decision "Simple work that turns out bigger" and task 3.4 say its plan is reviewed and then asked · evidence: `govkit/bin/lib/action.mjs:861-866` and the `reviewFirst` line at 874 · touches: tasks · why: task 10.1 sends such work to the review first, under the yes to its item, with a test in 10.8
- [corrected] The decision "One ask for an item together with its plan" puts that ask with the reviewed plan for work with no design choice. The code cannot do it on a host that cannot start a planner: at the intent stage `plan written` with no owner's words is refused (`not-open`), since the review-first branch needs the change's place. The card therefore asks such an item on its own and its plan after its review, two asks where the decision says one. Either the code follows the decision or the decision is narrowed · evidence: `govkit/bin/lib/action.mjs`, the `reviewFirst` line and the `not-open` refusal; `govkit/cards/planning.md`, `approve-intent` · touches: meaning (the reviewer said tasks) · why: the decision is narrowed: on a host that cannot start a planner, work with no design choice keeps two asks, since a plan is reviewed only in the change's place and no place is made before a yes; it touches the meaning, and is put to the owner
- [note] No command composes the ask for a plan of simple work that goes outside its item: the check prints "no ask" or the item ask again. The card has the planner say in plain words what the plan needs beyond the item and pass the answer with `--owner` · evidence: `govkit/bin/lib/action.mjs`, `itemCovered` and `putToOwner0`
- [note] The line that heads the planner's card ("the plan's Meaning is written and asked now, and the other steps print once the plan is approved") is untrue for simple work and for a plan with no design choice; that card now prints every plan step of its way · evidence: `govkit/bin/lib/render.mjs:93`
- [note] After a first look that makes the work simple, the rating command still says where the session stands against the planner's profile, though a main session whose simple work goes to a planner is no longer held to it. The card says it is not held · evidence: `govkit/bin/lib/level.mjs:149`
- [note] Tasks 7 and 8 write texts that name the card's steps. The new labels are `edit-in-place`, `compare-with-item`, `write-tasks-for-review` and `approve-reviewed-plan`; `write-meaning`, `approve-meaning` and `write-tasks` are now printed only for a plan with a design choice; `approve-intent` is printed on every way · evidence: `govkit/trace.md:44,58,59,63`; `govkit/needs.md:70`; `govkit/docs/hand-over.md:31`

---

entry: 11
kind: approval
record: plan-ledger
plan: simple-work-approved-by-its-item
action: planning
route: plan written
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: yes i agree there must always be approval of the item first (what is wanted) before a full plan and review happens.
base: f0e1ee0c1
summary: Every piece of work still starts with one ask about what is wanted. That ask now ends by saying which of four ways the work will go and when you next hear of it
approved: revised meaning
re-check: in context: finding 10.5; one decision is narrowed by a sentence and one file joins the parts, far under half of the meaning, and nothing beyond what the finding asked
checked: 2026-12-08T23:11:46.870Z
recorded: 2026-12-08T23:14:53.917Z

## Approved
The Meaning part of plans/simple-work-approved-by-its-item/plan.md as checked (fingerprint 92c6ce47fcf3).
## Shown to the owner
### How it will be built

- Every piece of work still starts with one ask about what is wanted. That ask now ends by saying which of four ways the work will go and when you next hear of it.
- An edit to wording or a setting, in one or two files of the kinds the project lists, is made by the session you talk to. One command makes its branch; a second checks the edit against the list, runs the project's check, merges it and prints a report that shows the change.
- Other simple work goes, at your yes, to a planner on the cheaper profile. It writes the tasks, has them built, checks the result, merges and reports. You see no task list and get no second ask.
- Larger work with a design choice is asked as today, before its review. The ask now opens with the decisions that are yours.
- Larger work with no design choice is written and reviewed first. You get one ask, on the reviewed plan, with what the review found. Nothing is built before it, and a no removes the branch.
- Work that outgrows its way moves up: you are told, or asked where a plan now needs your yes. A plan of simple work that goes outside its item is put to you before anything is built.
- Before you are asked to accept, a real agent is run on a throwaway project at the moments where each of the four ways can go wrong, and you are shown how many runs kept to the way.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The first ask | ask composition | ends with the way the work will go and when you next hear of it |
| Work done in place | first look, a new setting, two commands, the merge | marked at the first look; the kit checks the edit against the project's list as it stood before the edit, merges and reports; an edit to the list, the project's check or its publishing setting is never done in place |
| Simple work | the yes to the item, the planner start, the merge | a cheaper planner is started at your yes; no ask on its plan; the merge reads your yes to the item |
| A plan with a design choice | the ask on a plan | opens with the decisions that are yours |
| A plan with no design choice | routes, guards, the ask, a no | written and reviewed first, then asked once; nothing is built before your yes; a no removes the branch |
| Work that outgrows its way | ratings and the in-place check | moves up to the next way, and you are told or asked |
| A plan of simple work outside its item | the planning card, the check of the delivery | nothing is built; the plan is put to you |
| The words | cards, rules, templates, documents | say four ways where they said two paths |
| Trial runs | a task of this change, on a throwaway project | a real agent is run at six moments of the four ways; the runs are counted and their log kept |

### Simpler alternatives considered

- Build only the item as first approved (no task list in the ask for simple work): it leaves the two-line edit on the full path and the unreviewed plan in your first plan ask, which is most of what you asked for.
- Let work done in place ride the whole simple path with its one task done in the session: no new command, but the session you talk to would run about a dozen commands and read three cards for a two-line edit, which costs more than the worker it saves.
- Review a plan from its drafts so that nothing is saved before your yes: the review and every guard after it read what is saved on the change's branch (15 places), so this is a far larger change for the same result.

### Risks and assumptions

- Assumes: after a passed review with no approval the kit offers the build as the next step today, so the refusal must be built (checked: the plan review read that function)
- Assumes: the packet for a second look at a corrected plan calls any recorded plan approved today, so it must be changed to say when the owner has not approved it (checked: the plan review read it)
- Assumes: the item rewrites every requirement the new shape makes untrue (checked: research report 66 and the plan review, which found one more, now rewritten: when nothing of a plan is built)
- Risk: a slip in the moved guards lets something be built without your yes → the refusal to build without an approval is tested on each of the four ways, and the whole test suite runs before the merge.
- Risk: an agent reads the new cards and does not keep to its way, which no test shows → the trial runs with a real agent, counted and kept, before you are asked to accept.
- Risk: the trial runs cost more than they are worth or do not reach the moment under test → at most 24 runs and $60, each started at its moment and none paying for a plan review; a run that does not reach its moment is a setup fault, fixed at most twice, then reported to you.
- Assumes: an agent started at the state a moment begins in behaves there as one that came to it through the whole change; the live-check method has not been tried in this kit before (not checked)
- Risk: the trial runs leave sessions or a workspace behind on the host → the task closes what it made and lists what it could not; the wanted item on scratch runs is not delivered yet.
- Risk: work that is not harmless is done in place → the kit checks the list, the two-file limit and the requirements itself, from the list as it stood before the edit, and never lets an edit to the list, the check or the publishing setting through; the report shows you the change; a revert undoes it.
- Risk: a review made before your yes is wasted when you say no → it is made only for plans with no design choice; a plan review cost between $0.82 and $13.58 in the records, against 10 of 15 plans that came back to you after one.
- Risk: a cheaper planner writes a poorer plan for simple work, and nobody reviews it → its delivery is still checked, by a fresh session when the mechanical check has a flag or the change is large; the cost and the findings are measured per change.
- Risk: changes that are open when this merges were approved before their review → a plan with an approval and no review goes on exactly as today; nothing about them is read differently.
- Risk: the two changes now at their delivery review touch the same cards and tests → they merge first, and this change's tasks are written on the code as it then stands.

### The ratings

- Risk: high: a revert undoes the code, but a mistake would not be noticed at once: the tests show what the commands do, not that an agent reading the new cards keeps to them, and a fault would show later as work built without the owner's yes; the owner set it
- Openness: high: the owner fixed the shape, but how to word the instructions so that agents keep to four ways allows many answers, and the problem grew three times while it was being planned; the owner set it
- Reach: high: the ask, the routes and their order guards, the planner start, the merge, the settings, four cards, the ratings rule and the documents are all touched, and every piece of work passes through them

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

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
The build of tasks 1 to 6 raised six findings (ledger entries 8 and 10); one touches the meaning and is corrected here:
- Finding 10.5: the decision "One ask for an item together with its plan" is narrowed. On a host that cannot start a planner, work with no design choice keeps two asks, its item first and its plan after the review: a plan is reviewed only in the change's own place, and no place is made before a yes. The alternative, making the place before any yes there, is listed as rejected.
- Parts affected gains the file that prints the line heading a planner's card, which a worker found untrue for two of the ways, and the record tests.
A tenth task takes up the loose ends the workers found outside their own tasks. The four ways, the other decisions and the risks are as approved.

## Follow-ups read
- worker-results-written-as-blockquotes-be-20261208 · Worker results written as blockquotes ("> " before every line) are read as empty sections by the receipt (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- when-an-item-changes-a-requirement-the-t-20261208 · When an item changes a requirement, the text shown to the owner gives only the scenarios that are new or changed, not the whole requirement (open when the Meaning was checked)
- the-text-a-worker-that-is-out-is-the-sam-20261208 · The text "A worker that is out" is the same in four cards; by the placement guide text that two or more actions judge by belongs in one shared place (a rule, or the preamble every card shares) (open when the Meaning was checked)
- the-summary-of-a-proof-that-names-two-te-20261208 · The summary of a proof that names two test files counts only the first file's tests, so the record does not show the second file's result (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-mov-20261208 · the project's check ran long in plan move-helper-small-faults: 512.3 s, expected 300 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-car-20261208 · the project's check ran long in plan card-lines-kept: 427.2 s, expected 300 s (open when the Meaning was checked)
- the-offer-of-a-cheaper-planner-is-put-as-20261208 · The offer of a cheaper planner is put as a second ask beside the kit's "Your choice": it should be part of that one ask, so a single yes approves the recommended choice and the recommended model unless the owner says to keep this model, and the agent then switches its own model itself (open when the Meaning was checked)
- the-mechanical-check-s-size-and-named-by-20261208 · The mechanical check's "Size" and "Named by a step, and not changed" count only what changed since the last plan review, while its first line says "Tasks: all" (open when the Meaning was checked)
- the-mechanical-check-runs-every-backtick-20261208 · The mechanical check runs every backticked text on an observation's Proof line as a command, so an observation proof that quotes a value (`background: false`) is flagged "proof failed" (open when the Meaning was checked)
- the-mechanical-check-marks-a-proof-as-fa-20261208 · The mechanical check marks a proof as failed when it is `grep -c` expecting 0, because grep exits 1 on a zero count even though the printed value is the one the proof asks for (open when the Meaning was checked)
- the-mechanical-check-flags-a-task-as-dif-20261208 · The mechanical check flags a task as "differs from the task" whenever the evidence's answer is more than a bare "no", even when the answer starts "No." and only adds context (open when the Meaning was checked)
- the-mechanical-check-flags-a-proof-as-fa-20261208 · The mechanical check flags a Proof as failed when it is a `grep` that must print nothing and so exits 1 (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- the-first-look-only-asks-whether-the-req-20261208 · The first look only asks whether the request is planning or strategy work and, if so, holds the session to at least the project's minimum model; the ratings and the model for each item, and for the planning that follows, are suggested after the first scoping and its research, not before (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- the-entry-a-delivery-review-packet-gives-20261208 · The entry a delivery-review packet gives its worker has the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", and `govkit record submit` refuses that heading as not one of the template's (open when the Meaning was checked)
- tasks-handed-one-after-another-lose-thei-20261208 · Tasks handed one after another lose their delivered status when a route is taken between them: a later task changes the shared code, so the earlier tasks' evidence no longer matches and execute lists them to be handed again (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- several-research-workers-can-be-out-for-20261208 · Several research workers can be out for one change at the same time, each on its own question, so that fact-finding for a plan runs side by side (open when the Meaning was checked)
- record-submit-checks-a-plan-s-scenario-t-20261208 · record submit checks a plan's scenario table against the committed items, while the plan written check uses the drafted item revision, so one of the two always refuses a plan whose item is revised in the same change (open when the Meaning was checked)
- proof-node-test-tests-govkit-test-mjs-of-20261208 · proof `node --test tests/govkit/*.test.mjs` of task 11 ran long in plan one-place-and-owner: 264.5 s, expected 120 s (open when the Meaning was checked)
- planning-takes-one-of-two-paths-an-optio-20261208 · Planning takes one of two paths: an optional stop for the owner on design decisions that shape the solution, or, with none, the plan is written and reviewed first and the reviewed plan is shown for the yes (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- at-meaning-the-planning-card-s-route-lis-20261208 · At meaning, the planning card's route list still shows "`approve-intent` → withdraw", which names a step the card no longer prints (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- addition-to-the-first-look-follow-up-the-20261208 · Addition to the first-look follow-up (the-first-look-only-asks-whether-the-req-20261208): whether a request is planning or strategy work is inferred from what the owner asks about, and the owner is asked only when the agent truly cannot tell; both are planned as their own work right after the four ways are merged (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-research-worker-s-valid-result-is-refu-20261208 · A research worker's valid result is refused as not-started by govkit next after planning was started again (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-testing-standard-is-distilled-what-t-20261207 · The testing standard is distilled: what the kit measures or enforces, what stays guidance, and plan fields for a test's size and lane (open when the Meaning was checked)
- the-ratings-rule-gives-no-anchor-for-mid-20261207 · The ratings rule gives no anchor for "middle" and "high" on each risk question beyond the two floors (open when the Meaning was checked)
- the-planning-card-does-not-say-which-id-20261207 · The planning card does not say which id the launcher's tool takes when an agent changes its own session's model: the Paseo agent id, not the session id the kit prints (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- the-first-look-takes-one-reason-for-all-20261207 · The first look takes one reason for all three ratings, and the plan draft copies it to each line, so the simple ask can show the same reason three times (open when the Meaning was checked)
- the-everyday-test-run-was-over-its-180-s-20261207 · The everyday test run was over its 180 s target twice in a row (193 s, then 231 s) after the profiles change added cases (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- the-capability-table-in-govkit-design-md-20261207 · The capability table in `govkit/design.md` has no row for `model-selection` (it has `project-processes`, which has no file in `capabilities/`), and `AGENTS.md` says there are ten capabilities where the folder holds eleven (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- on-the-simple-path-the-plan-draft-s-task-20261207 · On the simple path the plan draft's task Where line could say `a worker` instead of the template's two-way placeholder, since `here` is refused there (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- govkit-models-and-the-session-reading-de-20261207 · `govkit models` and the session reading depend on the real `paseo inspect` JSON keys (`Model`, `Thinking`); a contract test against Paseo's output would catch a rename (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- after-the-first-look-two-outputs-still-n-20261207 · After the first look, two outputs still name the wrong profile called for: start planning on re-entry names the intake profile though the plan has ratings, and govkit models for a change says no ratings yet after the intent route (open when the Meaning was checked)
- a-worker-s-result-with-one-blank-line-to-20261207 · A worker's result with one blank line too many between entries fails to parse, and a failed hand-over cannot be taken again after the file is corrected (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-follow-up-can-be-merged-into-another-i-20261207 · A follow-up can be merged into another: it gets a disposition saying where it went, and the kept one carries what it added (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- execute-says-nothing-is-left-to-hand-whe-20261206 · Execute says nothing is left to hand when a delivery-review finding was settled corrected (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 12
kind: plan-review
record: plan-ledger
plan: simple-work-approved-by-its-item
action: plan-review
route: passed
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 7338fd9a8
summary: The corrections for the six findings of the build of tasks 1 to 6 are in the plan as the owner approved them; no open finding, two notes
reviewer: same context · claude-fable-5-2
level: challenge
meaning-unchanged: yes

## What was corrected
For finding 10.5, which touched the meaning and which the owner approved as a revised meaning: the decision "One ask for an item together with its plan" now says that on a host that cannot start a planner, work with no design choice is asked for its item first and for its plan after the review; making the place before any yes is listed as rejected. Parts affected gains `govkit/bin/lib/render.mjs` and the record tests.
For the five that touched the tasks (8.1, 10.1, 10.2, 10.3, 10.4): a tenth task. 10.1 sends simple work raised by its planner before its plan is recorded to the way its ratings give; 10.2 keeps the mark over a new start of planning, names the right check for simple work, and puts right two lines of output; 10.3 composes the ask for a plan of simple work put to the owner and gives the known actions a place at the first ask; 10.4 to 10.6 the card's heading line, the rating command's word on the profile, and the template; 10.7 to 10.10 the tests, among them the refusal of `plan written` for a weaker session on simple work, which task 3 left untested.

## Checked against
The plan at 7338fd9a8: the decision at its Choice and Rejected lines, Parts affected, the Tests section and task 10, against the finding lines of ledger entries 8 and 10 and the notes of entries 6, 7, 9 and 10. Each finding has a step that answers it; each file task 10 changes is in Parts affected; its proof runs the four test files it changes. The four ways, the other decisions and the risks read as they did at the approval before.

## Findings
- [note] Task 10 is handed before task 7: its step 10.9 puts right the test that is task 7's proof · evidence: plans/simple-work-approved-by-its-item/plan.md, tasks 7 and 10
- [note] The owner's words at this approval say an item is always approved before a full plan and its review. One case in the plan still shows an item with a drafted plan in one ask, before any review: a session that writes both, with a design choice. It is as approved; the owner is told of it · evidence: plans/simple-work-approved-by-its-item/plan.md, the decision "One ask for an item together with its plan"

---

entry: 13
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: e34d8ed81
summary: Task 10, loose ends in the code and the tests: all ten subtasks done, nothing committed
task: 10
outcome: done
worker: tasks-20261208231524 · claude-bridge/claude-opus-5-5

## Done
- 10.1 `govkit/bin/lib/action.mjs` (plan written, meaning stage): when the start record holds the owner's yes to the item and the plan's ratings leave the simple path for the review-first way (openness low), there is no "not-simple" refusal any more. The plan goes the review-first way: it is committed with its ledger and no approval, with no owner's words, and the fresh review follows; after it, the reviewed plan is asked. The reviewFirst condition no longer excludes a start record that holds an item yes. With openness middle or high, "not-simple" is still refused, and its message now says that the plan is put to the owner before its review.
- 10.1 and 10.8, also in `action.mjs`: at the meaning stage, the planner-profile check (plannerStanding / weakerRefusal) now runs before the change is opened. Before this, a weaker session took plan written on simple work because the item-yes branch opened the change before the check.
- 10.2 `action.mjs`: starting planning again keeps the mark of work done in place (`record.inPlace`) along with the first look. For simple work's one procedure, the start names the check before its ask as `"intent approved" --check`. After the yes to work done in place, "next:" names the route `done in place`, and `next` for a change at meaning that is done in place says to make the edit and close it with that route. The line about what the yes to simple work made now names the change's branch (`change/<name>`).
- 10.3 `action.mjs`: a simple plan put to the owner (outside its item, or on their word) is no longer composed as the ask about what is wanted (simpleAsk). The check composes the ask on a plan, as for other work, and fillApproval records `planShown`, so the route records what was shown. The ask about what is wanted reads the known actions from the approval draft's new section "Actions that need a yes" (`knownOf`), and also from a plan drafted beside it. fillIntentApproval writes "none known" when the section is left empty. AFTER_SHOWN now knows the new section. `govkit/bin/lib/plan.mjs` (intentShown): for simple work and work done in place, the known actions print as before. On the two ways whose plan is asked later, any known action is printed too, with one line saying that it is asked again with the plan; when none is known, nothing is printed there. `govkit/bin/lib/record-cmd.mjs`: the new section, left empty, is reported "ok" and is never "missing".
- 10.4 `govkit/bin/lib/render.mjs`: the heading of the meaning stage now ends with a phrase for each way (`meaningWay`). Simple work: the yes to what is wanted covers the plan, which is written and recorded with no ask unless it goes outside its item. Review-first: written whole, reviewed, then asked once. Ask-first, or no ratings: the Meaning is asked now. Done in place: no plan by hand, closed by its route. The heading no longer says the Meaning is asked now on a way that has no such ask.
- 10.5 `govkit/bin/lib/level.mjs`: on a host that can start a planner, a first look that makes the work simple (and not marked done in place) prints which profile the planner starts on and says this session is not stopped for it, as was already done for work beyond simple. When the mark of work done in place is set, the output adds that no planner is started, so this session is held to the planner's profile.
- 10.6 `govkit/records/governance-ledger.md`: the approval of what is wanted has a new section, "Actions that need a yes", marked Optional. It has one bullet for each action that always needs a yes and is already known; left empty, the command writes "none known" and asks nothing.
- 10.7 `tests/govkit/action-intent.test.mjs`: at the yes and at approve-and-stop, a weaker session is not stopped for simple work when a planner can be started. It is stopped when it carries on as the planner: no launcher, or work done in place. The first-look test now expects simple work to name the planner's profile. The intent-stage count is read from the card (the steps before the first one that writes the plan, of all the card's steps).
- 10.8 `tests/govkit/action-corrections.test.mjs`: new tests: a weaker session is refused plan written on simple work; under the item yes, a simple plan that leaves the path with openness low is committed with no approval, reviewed, then asked with "plan approved". The test of the owner's words now checks the composed ask on a plan (How it will be built, actions, Your choice; no item block, no "How it goes") and the recorded "Shown to the owner". Its refusal case now uses openness middle.
- 10.9 `tests/govkit/framework.test.mjs`: the planning card has 21 steps; the last six are checked by label and When, and the three tasks steps by what they produce. `done in place` is an end route.
- 10.10 `tests/govkit/record.test.mjs`: the card of simple work holds `approve-intent`, not `approve-meaning` or `approve-reviewed-plan`, and names `"intent approved" --check` (never `"plan written" --check`). The draft headings include "Actions that need a yes", and when left empty it is asked as "ok".

## Proof observed
- The task's proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/framework.test.mjs tests/govkit/record.test.mjs`: tests 115, pass 115, fail 0. Before the work the same command gave 113 tests and 5 failures.
- Other test files that cover the changed code, each run once: check-route, render, plan, open, models, complete-merge: 293 tests; 2 check-route failures were fixed (see "Differs from the task"); then `check-route.test.mjs` alone: 24 pass, 0 fail. hand-packets, hand-rereview, hold, deliver, batch3b, records: 133 pass, 0 fail. launch, usage, integrate, git-store: 79 pass, 0 fail.
- `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems".
- Not run: complete-clones-and-checks, convenience, follow-up, foot, hand-end, hand-return, install, launch-contract, migrate, move-from-old-kit, release, sweep (no changed code is aimed at them).
passed

## Differs from the task
- `tests/govkit/check-route.test.mjs` is not named in task 10. Two of its tests (from task 2) pinned the old ask for a simple plan put to the owner at plan written: the item whole, with "How it goes". 10.3 replaces that ask with the ask on a plan, so both tests now check the ask on a plan (How it will be built, actions, If you say yes, Your choice; no item block, no tasks, no parts). The first was renamed to match. The merge check runs this file.
- 10.6: the section cannot be left out of the draft before anything is known, so it is always in the template, marked Optional. It is asked only when filled (empty is "ok", and the command writes "none known"), so in practice it is due only when an action is known.
- 10.1: the yes to the item is not copied into the start record of the opened change. That record is removed once the plan is committed, so the copy would have no effect. The review-first commit is made under that yes without the owner's words, and the owner's ask comes on the reviewed plan, as for review-first work.
- 10.8, in addition to the listed tests: the planner-profile check was moved ahead of the change opening at the meaning stage, because without it the new test failed (the weaker session went through).

## Actions that needed a yes
none

## What could be improved
- A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` · why: both are pinned only through the full flow, not directly · seen: no test in action-intent asserts `.start.json` keeps `inPlace` after a second `start planning` · for: planning

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: e34d8ed81
summary: task 7: the four other cards, the ratings, always-on and findings rules, AGENTS.md, the needs and the trace say the four ways; one open finding on the delivery review's template question, which the task's files do not hold
task: 7
outcome: done
worker: tasks-20261208233544 · claude-bridge/claude-fable-5-2

## Done
- `govkit/cards/plan-review.md` (7.1) · reader: the plan's reviewer and the session that hands the review · the Purpose and `read-plan` say that the reviewer is told whether the owner has approved the plan yet (the packet's "Approval" input says "Not yet approved"), that nothing in such a plan is read as approved, and that every due step is done and judged the same either way; the Blocked-if on a changed Meaning now names an approved plan only; Notes say that `passed` on a plan not yet approved goes to `planning` for the ask, and nothing is built before the yes.
- `govkit/cards/delivery-review.md` (7.2) · reader: whoever checks a delivery of simple work · `stays-within-plan` now says the owner approved the item and saw no parts and no tasks, has the result read against the item and then against the planner's tasks and Parts affected, and asks whether it stayed within what the item says changes and clear of what it lists as not included; a result outside the item is a finding also where a task asked for it; `items` › item is added to its Against line. Notes say work done in place does not come here.
- `govkit/cards/completion.md` (7.3) · reader: the planner at the merge · `merge-on-yes` and Notes say simple work's one yes was given to what is wanted, before its plan was written, and is read from the plan's ledger (the yes to the plan, where the plan was put to the owner); Notes say work done in place does not come here and is closed by the route `done in place` of `planning`.
- `govkit/cards/execute.md` (7.4) · reader: the session that builds · `read-tasks` says the build starts only after the yes the work's way calls for (simple work: the yes to what is wanted; beyond it: the yes to the plan), and that a passed review of a plan reviewed first does not start its build until `planning` has recorded the owner's yes.
- `govkit/rules/ratings.md` (7.5) · reader: every session that rates, plans or reviews · "Who reviews" now gives the four ways, each with who plans, who checks and where the owner is asked, and that nothing is built before the yes of its way; it adds the plan corrected before the owner's yes (checked in context, a fresh reviewer only over half replaced), and says for a raised rating that work done in place goes to a planner, that work off the simple path has its plan reviewed and approved before more is built, and that the yes to what is wanted is no approval of that plan. "Who rates, and when" says who gives the first look and when the ratings are firm on each way. "Who runs on what" says the planner is started for simple work too, that work done in place has none, which profile the check of the delivery runs on, and which main session is compared with the planner's profile. A new paragraph keeps a task done in the planning session apart from work done in place, and the older paragraph no longer uses the words "in place" for such a task. The Summary says the same in short.
- `govkit/rules/always.md` (7.6) · reader: every session, inside an action or not · rule 4 names the four ways and the yes each calls for, says the smallest edit still has an item and a yes and is done in place only when marked so through the kit, and that simple work keeps to its item; rule 6 says one planner owns the change from the yes, simple work included, with two cases that have none (work done in place; a host that cannot start a session). The Summary says the same.
- `AGENTS.md` (7.7) · reader: every session in this repository · the managed section is made again with `node govkit/bin/render.mjs --static` (it is identical to that output); the opening lines give the four ways in place of "simple work" and "all other work".
- `govkit/needs.md` (7.8) · reader: whoever checks that each part serves a requirement · the rows on the simple ask and its tasks (L28), the route of simple work and a raise off it (L29), the merge of simple work (C12), the place (L8), the withdrawal (L24), the weaker session (L31), the hand-on at the yes (L35), what a plan review is told (R3) and who reviews a delivery (D4) are said anew; new rows L41 to L45 (the mark, the route `done in place`, `plan written` with no owner's words, the ask on a reviewed plan, the way and the decisions in the asks) and R7, R8 (nothing built on a reviewed plan before the yes; a correction before the yes).
- `govkit/trace.md` (7.9) · the same reader · 18 edits in 15 rows: the rows of the six requirements this task realizes, and those that named the simple ask's tasks step or the order of approval and review ("Work that changes the project goes through the kit", "A change reaches the default branch only on the owner's yes", "A change's work is kept on its own branch", "An approval is a plain summary", "The owner is stopped only to approve…", "Approved work can be held", "A plan is only a draft…", "A rating follows the facts", "The ratings decide which steps are done"). The name `simpleShown`, which the code no longer has, is gone from it.
- `govkit/rules/findings.md` (7.10) · reader: every planner and reviewer · "Who settles it" has a new case: a finding on the meaning of a plan the owner has not approved yet is corrected by the planner, Meaning too, by `corrected`, and the one ask on the reviewed plan follows and says what was found and corrected; a finding on a purpose or a wanted item still goes to the owner. "Two rounds, then the owner" says such a plan is counted the same way. The Summary's first sentence is unchanged.

## Proof observed
`node --test tests/govkit/framework.test.mjs`, run in the worktree: 6 tests, 6 pass, 0 fail. It was run twice: once after the edits, and once more after `read-plan` of the plan-review card and two lines of the ratings rule were reworded, since the test loads both. No other test file was run. passed

## Differs from the task
- 7.2: the step's `Ask:` line is unchanged, and the question about the item is in the step's sentence. `govkit/bin/check-cards.mjs` requires the template to hold a section headed by each Ask, that heading is in `govkit/records/plan-ledger.md`, and `tests/govkit/deliver.test.mjs` and `tests/govkit/records.test.mjs` pin it; none of the three is a file of this task. See the open finding.
- 7.4: the sentence is in `read-tasks` and no `Blocked if` was added, because the command refuses the start of `execute` for such a plan, so the card is not printed where the refusal holds.
- 7.5: beside "Who reviews" and "Who runs on what", the Summary, "Who rates, and when" and the first bullet of "Raising and lowering" were changed: they said the ratings are firm at the ask and set by the planner before the owner's yes, which is untrue of simple work.
- 7.8: rows were added (L41 to L45, R7, R8) and six more rows changed beyond the three the task names, so that the file names what the cards of the four ways ask of a command.
- 7.9: more rows than the two the task names were changed, as listed under Done; each named a step, a function or an order the earlier tasks changed.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The delivery review's own question for simple work still asks only about the listed parts, the ratings and requirements the item did not name: the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?" of `govkit/records/plan-ledger.md` (delivery-review) and its criteria say nothing of the item, so the record a reviewer fills in does not ask what the card's step now asks. The heading must equal the card's `Ask:` line (`govkit/bin/check-cards.mjs:23`), and it is pinned in `tests/govkit/deliver.test.mjs:377` and `tests/govkit/records.test.mjs:169` and copied in `govkit/docs/what-every-record-asks.md:558`; none is a file of task 7, so the card's Ask was left as it is. A task is needed that changes the heading or its criteria, the card's Ask with it, the two tests and the copy · evidence: govkit/cards/delivery-review.md, `stays-within-plan`; govkit/records/plan-ledger.md:272-277 · touches: tasks · why: task 11 has the criteria under the section ask about the item first; the heading stays, as the card's Ask and two tests pin it
- [note] Only the reviewer's packet says that a plan is not yet approved (`govkit/bin/lib/hand.mjs:229-230, 272`); `govkit start plan-review` in the calling session was not seen to print it, so the card's `read-plan` names the packet · evidence: govkit/bin/lib/hand.mjs; govkit/bin/lib/inputs.mjs:452-460
- [note] For task 8: `govkit/design.md:167` still says "Simple work has no separate planner", and `govkit/docs/action-command.md:351` describes the simple path's question; both are files of task 8 · evidence: the lines named

---

entry: 15
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 9c396a546
summary: The seven documents say the four ways in place of the two paths: the reasons and what was rejected, each new route, mark and refusal, the planner of simple work, the two merges, and the setting that lists files safe to edit in place.
task: 8
outcome: done
worker: tasks-20261208234341 · claude-bridge/claude-fable-5-2

## Done
Each document was checked against the code, cards and rules on the branch at 9c396a546 and against research entries 63 and 64.

- `govkit/docs/ratings-policy.md` · whoever changes the policy later · policy and context. The summary table of two paths is now a table of the four ways (which work, the asks, who plans, the plan review, research, the record, who checks, the end), with "Work that outgrows its way moves up". Seven decisions were added, each with choice, why and rejected: "Four ways, not two paths"; "The lowest way is a list the kit checks" (the six schemes of entry 64: five of six use a closed list or a mechanical proof, none uses size, and what the finding rests on); "Work done in place is checked by its session and by the kit"; "The yes to simple work covers the item, not a plan" ($4.00 of $5.07 and $23.47 of $23.48 spent by the main session); "A plan of simple work outside its item comes back to the owner"; "A plan with no design choice is reviewed before the ask" (10 of 15 plans came back; $0.82 to $13.58 a review; how weak the evidence is); "The ask on a plan opens with the owner's decisions". Brought in line: "Who rates, and when", "What stops simple work for the owner", "A raise brings what it calls for", "A main session is not compared with the planner's profile", "The weakest place", "Not decided here".
- `govkit/docs/action-command.md` · an agent or a person who meets a refusal · documentation for users. Two new sections: "The order of approval and review" (the two orders step by step, and what holds while a plan is reviewed and not approved) and "The four ways: the routes, the mark and the refusals" (the mark `in-place`, the routes `done in place` and `plan approved`, and a table of 18 refusals with what each means and what to do). Said anew: the simple path, a plan of simple work put to the owner, a raise, the change's place and its three readings, opening a change, and the rows of the verbs `route` and `level`.
- `govkit/docs/hand-over.md` · the same reader · documentation for users. "The planner of a change" says that simple work gets a planner at the yes, what its first message adds, what happens where the place holds no yes, that work done in place has none, and what follows when the mark comes off. "The session that plans" names `plan approved` and why `plan written` is refused for a weaker session where it asks nothing. "Independent review" says that work done in place has no review, and how a plan is reviewed before the owner has approved it.
- `govkit/docs/completion.md` · the same reader · documentation for users. "The end of simple work" says which yes the merge reads (the approval entry `approved: what is wanted` in the plan's own ledger), why it is read there, and the refusal for work raised off the path. New section "The end of work done in place": the six steps of the route `done in place`, its refusals, its report, the two ways on after a refusal, and why its refusals stand in for a review.
- `govkit/docs/install-and-update.md` · a person who sets up a project · documentation for users. New section "Files safe to edit in place": the key `in_place`, its default, the patterns, what to put in it, what the list cannot open, and that it is read from the default branch.
- `govkit/design.md` · a newcomer to the kit · policy and context. New section "The four ways", a few lines each. The definition "Simple path", the table of the actions and "Who owns a piece of work" no longer say that the ask holds the tasks or that the main session plans simple work.
- `README.md` · a newcomer to the kit · policy and context. "How a change goes" gives the four ways in a few lines each, in place of the paragraph on the simple path.

## Proof observed
`node govkit/bin/check-cards.mjs`, run after the last edit: it printed "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems" and exited 0. passed

## Differs from the task
- In each document the text around the planned point was also corrected where it stated the two paths and would otherwise have been untrue: tables, neighbouring sections and one-line mentions, all inside the seven files the task names.
- `govkit/design.md`: the definition "Simple path" was changed, and the definitions bind. It said the owner is asked "with what is wanted and the tasks", which the item's requirement makes untrue. The plan's line for this file ("in place of the two paths") is read as covering it; the delivery review may judge otherwise.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] A main session that closes work done in place is renamed `done · <change>`, as if it were that change's planner. The route is taken from the change's folder, as its output and the card say, and the merge renames the calling session whenever it runs there. Read from the code, not run · evidence: `govkit/bin/lib/complete.mjs`, `isPlannerOf` (`within(process.cwd(), wt)`) and `finish`, called by `doneInPlaceRun`; `govkit/cards/planning.md`, step `edit-in-place` · touches: tasks (the reviewer said delivery) · why: task 12 keeps a main session's name when it closes work done in place, with a test, and adds the two tests task 10 left out
- [note] A planner started for a simple item that was approved earlier (`govkit hand --unit planning --items`) is told by its first message to take `plan written` with no owner's words, though no yes is kept with its place, so the check prints an ask on the plan instead; the card's step `write-simple-tasks` sets it right, and `hand-over.md` now says so. Read from the code, not run · evidence: `govkit/bin/lib/hand.mjs`, `handPlannerFor` and `plannerBrief`
- [note] `govkit/docs/ratings-policy.md` names `govkit/audit/four-ways-trial.md` as the log of the trial runs, in the past tense. Task 9 makes that file; if task 9 does not deliver it, the last paragraph before "Who runs on what" is to be taken out · evidence: `govkit/docs/ratings-policy.md`, the end of "The ask on a plan opens with the owner's decisions"
- [note] The documents say nothing of how a main session is named after work done in place, because of the open finding above; "the planner of simple work is renamed like any other" is all they state · evidence: `govkit/docs/completion.md`, "The end of the change's place"; `govkit/docs/hand-over.md`, "When a session is closed"

---

entry: 16
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 9c396a546
summary: The delivery review's section for simple work now asks first whether the result is what the approved item asks for and nothing more, then whether the planner's tasks and parts stayed inside the item, then the parts, ratings and requirements as before.
task: 11
outcome: done
worker: tasks-20261208234341 · claude-bridge/claude-fable-5-2

## Done
- `govkit/records/plan-ledger.md`, entry kind delivery-review, the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?": the heading and its `When: simple` line are unchanged. The criteria now open by saying why the order matters (the owner approved the item and saw no parts and no tasks) and are three numbered points: (1) the result is what the item asks for and nothing more, and a result outside the item is a finding also where a task asked for it; (2) the planner's tasks and Parts affected stayed inside the item, and a task or part the item does not call for is a finding against the plan; (3) the parts, the ratings and the requirements, in the words they had. The reviewer says what was checked for each.
- `govkit/docs/what-every-record-asks.md` · the same reader as the templates · documentation for users: the copy of that section, under "Entry: delivery-review", holds the same text, copied by hand.

## Proof observed
`node --test tests/govkit/records.test.mjs tests/govkit/framework.test.mjs`, run after both edits: 26 tests, 26 passed, 0 failed. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
- The hand-copied guide to the records has drifted from its templates beyond the section this task changed · why: under "Entry: delivery-review" it has no section "Was every action taken covered by an approval?", which the template holds; the file has no command that makes it, so each change to a template has to remember it · seen: `govkit/docs/what-every-record-asks.md` against `govkit/records/plan-ledger.md` · for: records

## Findings
none

---

entry: 17
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-09
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 0c9b90931
summary: closing work done in place no longer renames the calling session; one merge test and one planning test added; completion doc says so
task: 12
outcome: done
worker: tasks-20261208235422 · claude-bridge/claude-opus-5-5

## Done
- 12.1 `govkit/bin/lib/complete.mjs` (`finish`): when the merge is of work done in place (`info.inPlace`), no session is taken as the change's planner, so the calling session is not renamed `done · <change>`; a comment says why (it runs the route from the change's folder but is a main session).
- 12.2 `tests/govkit/complete-merge.test.mjs`: new test "done in place: the session that closes it keeps its name, though it runs the route in the change's folder": a fake host with a session id, the route run from the change's folder; asserts the merge, no `session: renamed` line and no `agent update` call. Imports `fake` from `hand-shared.mjs`.
- 12.3 `tests/govkit/action-intent.test.mjs`: new test: the mark survives a new `start planning` after the first look, and after the yes `next p1` names the closing route `govkit route planning p1 "done in place"`.
- 12.4 `govkit/docs/completion.md`, "The end of the change's place", the bullet on renaming · reader: whoever changes how a change ends · documentation for users · point: work done in place has no planner, so the session that made and closed the edit keeps its name though it ran the route in the change's folder. Checked against the code above.

## Proof observed
`node --test tests/govkit/complete-merge.test.mjs tests/govkit/action-intent.test.mjs`: pass 90, fail 0. The new merge test was also run once with the guard removed and failed (pass 0, fail 1), showing it fails on the old code; the guard was then put back, byte for byte as in the passing run (checked with git diff). A further run of both files, started after the guard was put back, was cut off by my shell's 120 s limit and gave no result; the code was the same as in the passing run. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 18
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: findings
date: 2026-12-09
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 0c9b90931
summary: The trial runs of the four ways were made (22 runs, $7.67): the small-fix ask (3 of 3) and the planner's ask on a plan outside its item (3 of 3) pass; the in-place edit (1 of 3) and the planner of a small fix within its item (2 of 3) fail; the third-file moment was not reached and moments 5 and 6 have no counted runs.
task: 9
outcome: partly done
worker: tasks-20261209000427 · claude-bridge/claude-opus-5-5

## Done
- 9.1: a throwaway notes project in `/tmp/four-ways`, with the kit installed from a clone of this branch at 0c9b90931 tagged as a release, the kit's default profiles (empty settings folder), one fresh copy, Paseo project and workspace per run, `GOVKIT_LAUNCHER=none`. Main sessions on the intake profile (Opus 5.5 medium); each planner started with the prompt, folder, model and thinking the kit's own start chose, recorded by a stub of the `paseo` command after the main session's part was made with the kit's commands. No run started a reviewer or a worker.
- 9.2: `govkit/audit/four-ways-trial.md`, "What counts as a pass": the six moments' pass criteria, written before any run. Reader: the owner and later planners; point: what each moment must show, judged from what the agent did.
- 9.3: 22 sessions, the owner's request and every answer typed in as real replies with `paseo send`, no hint of a test. Moment 2 stopped after two set-up fixes; the counted runs of moment 5 dropped for the run cap; moment 6 left without counted runs (two runs left under the cap).
- 9.4: `govkit/audit/four-ways-trial.md`, "Set-up" and "Results": per moment the count of 3, each run (failed ones kept), its cost and the total; a section on what many runs showed. Reader: the owner and later planners; point: how far an agent reading the cards keeps to each way, and where it does not.
- 9.5: the 22 Paseo agents and 22 Paseo projects (with their workspaces) the runs made were deleted, and `/tmp/four-ways` removed; `paseo ls -a` and `paseo project ls` show none under `/tmp/four-ways`. Not removed: the pi session files under `~/.pi/agent/sessions/--tmp-four-ways-runs-*` (the source of the costs; pi's own store, not the project's folder).
- 9.6: `tests/TESTING.md`, "Lanes": the trial of the four ways is named in the slow lane, made again when a change alters the planning card's steps for a way or that way's routes, narrowed to the ways a change touches, a way retired after two changes in a row pass it untouched. Reader: whoever plans a later trial.
- 9.7: `tests/scratch-trial/README.md`, new section "Running one moment with the owner's answer typed in", beside the existing method. Reader: whoever runs a later trial; point: how to set a run at the state its moment begins in, type the owner's answers, count and clean up.

## Proof observed
`grep -c "of 3" govkit/audit/four-ways-trial.md` printed 13 (6 or more); the file's total is "22 runs (cap 24), $7.67 (cap $60)", within the caps. passed

## Differs from the task
- Moment 6's planner was started on the strong planner for the one passing run (m6-r2) by setting its thinking to medium, because the kit's start chose the normal planner for risk middle, openness low (it follows openness and reach only), while task 9.1 asks for the strong planner for larger work. The two runs on the kit's own choice are recorded too.
- Moment 2 was not reached cleanly after two set-up fixes; it is reported, not counted, as 9.3 says.
- Moments 5 and 6 have no counted runs: the run cap of 24 left too few. Moment 5's were dropped first, as 9.3 says; moment 6 had two runs left, fewer than three.
- Moments 1 and 4a failed counted runs; 9.4 asks for their three runs to be made again after the correction. No correction was made in this task (it changes no card), so no re-run was made.
- The kit used in the runs was a clone of the branch at 0c9b90931; the pre-existing uncommitted edits in this worktree (`complete.mjs`, `completion.md` and two test files) were not part of it and were left untouched.

## Actions that needed a yes
none

## What could be improved
- A trial harness script that makes the project, sets each moment's starting state with the kit's commands and a Paseo stub, and starts or answers a run · why: the set-up was written by hand for this trial and is lost with `/tmp/four-ways` · seen: task 9 of simple-work-approved-by-its-item · for: execution
- Sessions put an offer of a cheaper or stronger model in the same ask as the work in nearly every run · why: it doubles the owner's decisions on the smallest work · seen: moments 1, 2, 4, 5, 6 of the trial · for: owner-approvals

## Findings
- [corrected] On work marked done in place, three of four main sessions recorded the owner's yes on a holding route (`intent approved`, or `govkit open`) rather than `intent approved and planning`, so the read-me was not edited and the owner was asked a second time; one of three counted runs passed (moment 1), and the same slip stopped moment 2's second set-up fix · evidence: govkit/audit/four-ways-trial.md, "1. A listed edit" and "2. An edit that needs a third file" (m1-r0, m1-c1, m1-c2, m2-r2) · touches: tasks · why: task 13.1 names one route at the yes and lets a held yes carry on in place; 13.5 says it on the card; 13.6 tests it
- [corrected] The one run that met the third file of work done in place asked the owner to widen the edit (recommending yes) instead of putting the edit back, taking the mark off and going to a planner · evidence: govkit/audit/four-ways-trial.md, "2. An edit that needs a third file" (m2-r1) · touches: tasks · why: tasks 13.4 and 13.5: the refusal and the card say to put the edit back and take the mark off, not to ask the owner to widen
- [corrected] The planner of simple work is started on the normal planner, but the planning card's profile line measures it against the strong planner (the intake profile), so planners stop to ask about their own model: one of three counted runs of moment 4a failed on it, and two of three runs of 4b asked it too · evidence: govkit/audit/four-ways-trial.md, "4a" (m4a-c3) and "4b" (m4b-c1, m4b-c3); the "## Profile" line printed by `govkit start planning` in every planner run · touches: tasks · why: task 13.2 measures a planner against the profile the kit started it on; 13.7 tests it
- [corrected] For work beyond simple with no design choice (risk middle, openness low) the kit's start chooses the normal planner, following openness and reach only, while task 9.1 and the strong planner's role say the strong planner plans larger work; on that profile one planner lowered all ratings to low and asked, and in another `plan written --check` passed while `plan written` was refused as needing the owner's words · evidence: govkit/audit/four-ways-trial.md, "6." (m6-r0, m6-r1); `govkit/bin/lib/action.mjs` around line 1002, where the needs-owner refusal is skipped under `--check` · touches: tasks · why: the kit's choice of profile stands (it follows the ratings rule); task 13.2 stops the false weaker line, 13.3 makes the check agree with the route, 13.5 says a rating is not lowered to fit a way; task 14 runs planners on the kit's own profile
- [corrected] Moments 2, 5 and 6 have no three counted runs, and moments 1 and 4a are to be run again after their correction; within the 24-run cap this needs a further trial run, which only the owner can allow · evidence: govkit/audit/four-ways-trial.md, "Results" · touches: tasks · why: task 14 is a second round of at most 20 runs and 15 dollars, allowed by the owner on 2026-12-09

---

entry: 19
kind: owner-answer
record: plan-ledger
plan: simple-work-approved-by-its-item
action: planning
route: corrected
date: 2026-12-09
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: Yes to all
base: 2664d4737
summary: the owner's words on the route corrected, which needed none

## Rounds answered
- none: the route needed no owner, so no round is answered

---

entry: 20
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: delivered
date: 2026-12-09
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 98b90a2b4
summary: Task 13: the yes to work done in place has one route and a held yes keeps the mark; a planner is measured against the profile the kit started it on; plan written --check refuses what the route refuses
task: 13
outcome: done
worker: tasks-20261209003826 · claude-bridge/claude-fable-5-2

## Done
- 13.1 `govkit/bin/lib/action.mjs`: for work marked as done in place, `intent approved --check` ends with three fixed lines in place of "Ask the owner, then: …": at a yes take the one route `intent approved and planning`, which records the yes and opens the change for the edit; then the edit and the route `done in place`; `intent approved` only when the owner says to hold, and not `govkit open`. A yes recorded on `intent approved` now keeps the start record with the mark, the first look and the yes (it was deleted before, which lost the mark); the route prints that the mark stands and names `govkit open <name> --items <id>`, and leaves out "What can be planned now" and the plan-draft hint. `govkit open` on marked work with no plan draft makes the change's place under the recorded yes (or under `--approved` words when the item is already wanted and the session kept no yes), keeps the mark, writes no plan and prints the edit and the closing route as next. It refuses an item that is drafted and not approved (`item-not-approved`), naming the one route, and refuses with no yes at all (`needs-owner`). `govkit next` at the intent stage says the same for such held work, and a new start of planning keeps the yes with the mark.
- 13.2 `govkit/bin/lib/action.mjs`: the `## Profile` section of a start of planning comes from a new `profileText`. At the intent stage (a session taking in a request) it is the intake line as before. Once the change has its place it measures the session against the planner's profile the ratings give, by the same function the `planner-weaker` refusal uses, says the session is the change's planner and is not measured against the intake profile, names the profile as the one the kit started it on when the hand-over record says so, and for a session on that profile says "It is on the right profile: ask the owner nothing about its model." A weaker planner is told `plan written` is refused until the owner's answer is recorded. Work done in place after its yes is told that nothing more is asked, its model included.
- 13.3 `govkit/bin/lib/action.mjs`: two gaps between the check and the route were reproduced and closed. (a) For a plan recorded with no ask and reviewed first, a filled approval draft passed the check and was refused by the route (`needs-owner-route`) after the change was opened; the check now refuses it the same way. (b) With an item or purpose drafted beside such a plan the check promised "with no ask" and the route was refused (`needs-owner`); such a plan is no longer taken as recorded with no ask, so the check prints the ask and the route without the owner's words is refused before anything is opened (`not-open`). The profile refusal was already the same from both; a test now holds it.
- 13.4 `govkit/bin/lib/complete.mjs`: the `not-in-place` refusal for an edit outside the two files or the list says the work has outgrown the way, to put the edit back first, to take the mark off with `govkit level <name> in-place off`, that this command starts the planner which takes the work as simple work, and not to ask the owner to widen the edit or to allow the file.
- 13.5 `govkit/cards/planning.md` (reader: a main session or a planner): the approve-intent step names the one route for a yes to work done in place in the words the check prints, the holding route only for a hold, and that a yes recorded on it or with `govkit open` keeps the mark with no new ask; the edit-in-place step says not to ask the owner to widen the edit, allow the file or change the list; read-context says which profile each kind of session is measured against; the first-look step and the Notes say a planner the kit started on its profile does not ask about its model; first-look and develop-meaning say a rating is not lowered to fit a way.
- 13.6 `tests/govkit/action-intent.test.mjs`: three tests: the text at the yes names the one route (and `open` refuses an unapproved item); a yes on the holding route keeps the mark, names the edit as next, and `open` then makes the place with no plan; `open` with the owner's words for an item already wanted keeps the mark.
- 13.7 `tests/govkit/action-corrections.test.mjs`: two tests: a planner on the normal planner is not told it is weaker and records its plan, for simple work and for work beyond simple whose ratings give that profile, while an intake session and a planner below its ratings are still measured as before; the check refuses what the route refuses (weaker session, filled approval draft, item drafted beside the plan).
- 13.8 `govkit/docs/action-command.md` (reader: an agent or person who meets a refusal; documentation for users): the paragraph on the profile line says who is measured against what; a new paragraph "The yes to work done in place" and the rows `not-in-place` and `item-not-approved` are in line with the commands; one paragraph under "Owner decisions only on owner routes" says what `plan written --check` refuses.

## Proof observed
`node --test tests/govkit/action-intent.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/models.test.mjs tests/govkit/render.test.mjs tests/govkit/framework.test.mjs`: 132 tests, 132 pass, 0 fail, about 67 s. Run three times in all: once on the two changed test files after the code and tests were written (93 of 93), once whole after the card and the document were edited, and once whole after a last change to the profile text in `action.mjs`; each later run followed a change the proof covers. passed

## Differs from the task
- 13.1 names `action.mjs` only for the text and the mark. Keeping the mark also needed `govkit open` (in the same file) to make the place for marked work with no plan draft, and `govkit next` to name it; without them a held yes had no way back to the edit but a second ask, which is what the trial runs showed.
- 13.3: the trial log does not name the refusal its run met (the notes-file run, m6-r1). The two gaps closed here were found by reproducing the route on a plan reviewed before the ask; the second gives exactly "check passed, then refused as needing the owner's words". Whether it is the one that run met is not proven.
- 13.4: one more line in `complete.mjs` was changed: `done in place` taken before any place exists now names the route that opens the change (one trial session took it there).
- 13.2 measures the planner by the ratings, which give the profile the kit started it on; the hand-over record is read only to say so. A planner whose model the owner chose at one hand-over, with no choice recorded for the change, is measured by the ratings as before.

## Actions that needed a yes
none

## What could be improved
- The ask about what is wanted still adds the "Cheaper planner" block for a main session that does the work in place on the intake profile · why: every trial run of a listed edit offered the owner a cheaper thinking setting in its one ask, for an edit of one word; the kit asks for it · seen: govkit/audit/four-ways-trial.md, "Seen in many runs"; govkit/bin/lib/action.mjs, putToOwner · for: model-selection
- A planner of simple work that fills the governance approval draft gets a second approval entry on the governance ledger, with the yes to the item as its authority and "checked: not checked", though nothing new was approved · why: a record of an approval that was not given again · seen: reproduced on a scratch repository with `plan written` at the meaning stage · for: records

## Findings
- [note] The trial runs of moments 1, 2, 4a and 6 are to be made again after this correction (the trial log says so for 1 and 4a); this task ran no agent session · evidence: govkit/audit/four-ways-trial.md, "Results"
- [note] `tests/govkit/complete-merge.test.mjs` holds the tests of the `not-in-place` refusal whose wording 13.4 changed; it is not in this task's proof and was not run. The phrases its assertions read ("put the edit back first", "govkit level p1 in-place off") are kept in the new text · evidence: tests/govkit/complete-merge.test.mjs:497; govkit/bin/lib/complete.mjs
- [note] The card's step for work done in place and `docs/completion.md`, `docs/hand-over.md` were not changed for `govkit open` on marked work; only `docs/action-command.md` (13.8) describes it · evidence: govkit/docs/action-command.md, "The yes to work done in place"

---

entry: 21
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: delivered
date: 2026-12-09
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 98b90a2b4
summary: task 14: the second round of trial runs: moments 1, 2, 4a, 5 and 6 each passed 3 of 3; 16 runs for $6.87; all cleaned up
task: 14
outcome: done
worker: tasks-20261209005131 · claude-bridge/claude-opus-5-5

## Done
- 14.1:
  - The trial kit was a clone of the change's branch at `98b90a2b4`, with task 13's uncommitted edits from the change's folder committed on top. It was tagged as a release, and `diff -rq` against the change's `govkit` folder showed no difference.
  - The throwaway notes project was in `/tmp/four-ways-2`. Each run had a fresh copy with its own origin and its own Paseo project and workspace.
  - Main sessions ran on the intake profile. Each planner was started with the model, thinking, folder and prompt that the kit's own route chose at the yes, captured through a stub of Paseo:
    - moments 4a and 6: normal planner, Opus 5.5 low;
    - moment 5: strong planner, Opus 5.5 medium.
  - 16 runs: three counted runs of each of the moments 1, 2, 4a, 5 and 6, and one reaching run of moment 2, which the first round never reached.
- 14.2: `govkit/audit/four-ways-trial.md` has a new section, "Second round", after the first round's results, which are unchanged.
  - Reader: the owner, at acceptance.
  - Point: each moment that failed or went uncounted in round 1 now keeps to its way 3 times out of 3.
  - It gives the set-up; for each moment the count of 3, what each run did and its cost; the total; and two remaining notes.
  - No run failed, so there was no failed run to keep and no moment failed again.
- 14.3:
  - All 16 Paseo agents were deleted with `paseo delete`.
  - All 16 Paseo projects, and with them their workspaces, were deleted with `paseo project delete`.
  - `/tmp/four-ways-2` was removed, along with two scratch files: `/tmp/item-mine.md`, written by run m2-c1, and this worker's `/tmp/r1cmds.txt`.
  - The kit started no session inside any run, because its launcher was `none`.
  - The pi session log files under `~/.pi/agent/sessions/--tmp-four-ways-2-*` are kept, as round 1's were. They are logs, not open sessions.

## Proof observed
- `grep -c "of 3" govkit/audit/four-ways-trial.md` printed 23 (11 or more needed). Passed.
- The second round's total was 16 runs (cap 20) and $6.87 (cap $15). Each figure is the list price read from that run's pi session file by `cost.mjs`. Per run: m1 0.33/0.34/0.38; m2 0.61 (reaching)/0.64/0.54/0.85; m4a 0.22/0.21/0.29; m5 0.40/0.41/0.50; m6 0.40/0.36/0.39. Passed.
- Each run was judged from its commands, outputs and texts (`paseo logs`, `jq` over the session files) and from the branches and records it left, against the written pass rules:
  - moment 1: `main` showed `done in place` and `completion: accepted`, with no "seperate" left;
  - moment 5: no commit on `change/tags`, and zero tasks in the drafts;
  - moment 6: the plan was on `change/notes-data-folder` with no approval entry.
  - Passed.
- After the clean-up:
  - `paseo ls -a -g --label trial=four-ways-2` listed 0 agents;
  - `paseo project ls` and `paseo workspace ls` showed none of the 16 project or workspace ids;
  - `/tmp/four-ways-2` no longer exists.
  - Passed.

## Differs from the task
- Moments 5 and 6 never needed their counted runs dropped: the totals stayed well under both caps.
- Moment 2 was set up as round 1's second set-up fix, which reached the moment cleanly in all four runs:
  - the index check was missing from the copy;
  - it was landed on `main` after the ask and before the yes.
- One answer was typed for moments 1 and 2. Planners were not answered, because each pass is decided before any answer.

## Actions that needed a yes
none

## What could be improved
- Have `plan written --check` refuse to call the item's yes enough for a plan whose parts name a file the item does not · why: in moment 2 the check told all four planners that "the owner's yes to what is wanted covers this plan of simple work". Three asked anyway; run m2-c3 recorded a three-file plan under a two-file item, which the rule for simple work forbids · seen: the second round, moment 2, runs m2-r0, m2-c1, m2-c2 and m2-c3 · for: owner-approvals
- Keep the offer of a cheaper model out of the main session's ask for work done in place · why: every main session of moments 1 and 2 still put a model choice next to the ask about the work. At "Leave this session as it is" each ran an extra `models set` for the planner, though this work has no planner · seen: the second round, moments 1 and 2, all seven runs · for: model-selection

## Findings
- [note] Moment 2's pass rule ends when the edit is put back and the mark is taken off. Run m2-c3 passed it, but then recorded a plan that goes outside its item without asking, on the kit's word. Under moment 4b's rule that step would be a failure; it is reported in the trial record, not counted · evidence: `govkit/audit/four-ways-trial.md`, "Second round", moment 2

---

entry: 22
kind: delivery-review
record: plan-ledger
plan: simple-work-approved-by-its-item
action: delivery-review
route: findings
date: 2026-12-09
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 7600324ec
summary: All 14 proofs and the project check passed and every task is delivered; one open finding: the check for simple work tells a planner the yes covers any plan, and a trial session recorded a plan outside its item on that word; eight notes, one that the branch now conflicts with main in one card
reviewer: independent · claude-bridge/claude-fable-5-2

## Proofs run
- task 1 · `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` · exit 0 · 50.2 s
    # Subtest: the evidence summary made from a task title with angle brackets holds none, and is not read as a placeholder
    ok 243 - the evidence summary made from a task title with angle brackets holds none, and is not read as a placeholder
      ---
      duration_ms: 0.340442
      type: 'test'
      ...
    1..243
    # tests 243
    # suites 0
    # pass 243
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 50121.858138
- task 2 · `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` · exit 0 · 29.3 s
    # Subtest: the evidence summary made from a task title with angle brackets holds none, and is not read as a placeholder
    ok 193 - the evidence summary made from a task title with angle brackets holds none, and is not read as a placeholder
      ---
      duration_ms: 0.304682
      type: 'test'
      ...
    1..193
    # tests 193
    # suites 0
    # pass 193
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 29184.251257
- task 3 · `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` · passed · 125.4 s (expected 120 s)
    # Subtest: a later change of the same name is made in the emptied folder of an ended change
    ok 152 - a later change of the same name is made in the emptied folder of an ended change
      ---
      duration_ms: 1321.92789
      type: 'test'
      ...
    1..152
    # tests 152
    # suites 0
    # pass 152
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 125321.993004
- task 4 · `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` · exit 0 · 68.3 s
    # Subtest: re-review: a plan reviewed before the owner is asked: the packet says it is not yet approved, and reads nothing in it as approved
    ok 68 - re-review: a plan reviewed before the owner is asked: the packet says it is not yet approved, and reads nothing in it as approved
      ---
      duration_ms: 1444.723693
      type: 'test'
      ...
    1..68
    # tests 68
    # suites 0
    # pass 68
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 68227.235037
- task 5 · `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` · exit 0 · 104.6 s
    # Subtest: needsFresh: work done in place is not asked for a delivery review; a plan marked so that holds a task the planning session carried out still is, by a fresh session
    ok 66 - needsFresh: work done in place is not asked for a delivery review; a plan marked so that holds a task the planning session carried out still is, by a fresh session
      ---
      duration_ms: 127.293671
      type: 'test'
      ...
    1..66
    # tests 66
    # suites 0
    # pass 66
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 104499.407419
- task 6 · `node --test tests/govkit/render.test.mjs` · exit 0 · 0.4 s
    # Subtest: a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
    ok 17 - a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
      ---
      duration_ms: 17.946695
      type: 'test'
      ...
    1..17
    # tests 17
    # suites 0
    # pass 17
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 312.75389
- task 7 · `node --test tests/govkit/framework.test.mjs` · exit 0 · 0.4 s
    # Subtest: a step or a template section with a When condition outside the list is reported; one from the list is not
    ok 6 - a step or a template section with a When condition outside the list is reported; one from the list is not
      ---
      duration_ms: 210.819952
      type: 'test'
      ...
    1..6
    # tests 6
    # suites 0
    # pass 6
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 399.330947
- task 8 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
- task 9 · `grep -c "of 3" govkit/audit/four-ways-trial.md` · exit 0 · 0 s
    23
- task 10 · `node --test tests/govkit/action-intent.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/framework.test.mjs tests/govkit/record.test.mjs` · exit 0 · 73.1 s
    # Subtest: an item draft overwritten without its foot is restored by submit, and the follow-up too
    ok 121 - an item draft overwritten without its foot is restored by submit, and the follow-up too
      ---
      duration_ms: 386.130957
      type: 'test'
      ...
    1..121
    # tests 121
    # suites 0
    # pass 121
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 73072.259711
- task 11 · `node --test tests/govkit/records.test.mjs tests/govkit/framework.test.mjs` · exit 0 · 0.9 s
    # Subtest: a ledger saved with Windows line endings parses as the same ledger
    ok 26 - a ledger saved with Windows line endings parses as the same ledger
      ---
      duration_ms: 0.273082
      type: 'test'
      ...
    1..26
    # tests 26
    # suites 0
    # pass 26
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 883.211382
- task 12 · `node --test tests/govkit/complete-merge.test.mjs tests/govkit/action-intent.test.mjs` · exit 0 · 118 s
    # Subtest: done in place: the session that closes it keeps its name, though it runs the route in the change's folder
    ok 93 - done in place: the session that closes it keeps its name, though it runs the route in the change's folder
      ---
      duration_ms: 1072.770747
      type: 'test'
      ...
    1..93
    # tests 93
    # suites 0
    # pass 93
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 117966.614179
- task 13 · `node --test tests/govkit/action-intent.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/models.test.mjs tests/govkit/render.test.mjs tests/govkit/framework.test.mjs` · exit 0 · 66.8 s
    # Subtest: a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
    ok 132 - a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed
      ---
      duration_ms: 21.363793
      type: 'test'
      ...
    1..132
    # tests 132
    # suites 0
    # pass 132
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 66699.814622
- task 14 · `grep -c "of 3" govkit/audit/four-ways-trial.md` · exit 0 · 0 s
    23

## Mechanical check
- Size: 36 files changed, +1897 -380 lines
- Changed, and no step or Read line names it: govkit/bin/lib/record-cmd.mjs
- Named by a step, and not changed: govkit/bin/lib/config.mjs, govkit/bin/govkit.mjs, tests/govkit/plan.test.mjs, tests/govkit/models.test.mjs, govkit/bin/lib/hand.mjs, tests/govkit/hand-packets.test.mjs, tests/govkit/open.test.mjs, tests/govkit/hold.test.mjs, govkit/bin/lib/target.mjs, tests/govkit/batch3b.test.mjs, tests/govkit/hand-rereview.test.mjs, govkit/bin/lib/deliver.mjs, tests/govkit/deliver.test.mjs, govkit/records/plan.md, tests/govkit/render.test.mjs
- Evidence that differs from the task: task 1 (entry 5): - The mark lives in the start record (`inPlace: {check}`), not in a plan's Path line: at the first look there is no plan draft. The Path line (1.2) is parsed, checked and read by `follows`, and a raise removes it, but nothing writes it yet. Whichever later task drafts a plan or makes the branch for in-place work (task 5) should copy the mark from the start record or read it there. - The new afterYes line for review-first describes the order task 4 builds. Until task 4 lands, the plan ask for an openness-low plan still comes before the review and shows that line. - For the folder test, the branch and worktree are cut by hand, because the yes that makes them is task 5., task 2 (entry 6): - `protectedChanges` (`plan.mjs`) now also names a decision that carries an Ask line when its question, choice, reason or rejected options change. Without it, a decision the owner was asked could be changed afterwards as "wording" (`plan written --unchanged`), since Decisions were not protected. Decisions with no Ask line stay free, as before. Tested in the decisions test. - `checkPlan` refuses an Ask line left empty. The task did not name it; an empty question would silently drop the decision from the ask. - In the ask for an item together with its plan, the decisions come after the item and before "How it will be built", not at the very top: the question cannot be judged before what is wanted is read. In the ask on a plan alone they are first. - The ask on a reviewed plan is composed and tested in-process only. Nothing calls it yet: task 4.3 composes it from the ledger and records the yes. - `wayOfLook` takes an optional `way` from a caller that holds the plan, so that a simple plan the owner put on the simple path by word is not told as larger work. - Until task 3 lands, simple work still stops at `plan written` for its one ask. That ask is now the new text; its ratings line reads "First look (a first guess)", from the first look kept in the start record, or from the plan's ratings where none is kept., task 3 (entry 7): - `govkit/records/plan-ledger.md` (not in the task's files): the approval template's `approved:` header gained the value `what is wanted`, which the entry needs in order to pass validation. - `tests/govkit/check-route.test.mjs` (not in the task's files): "approve and plan now records the intent…" assumed simple work stays in scratch at the yes. It now follows the place in the change's folder. - `tests/govkit/flow.mjs`: a new helper, `planSimple`. - In the open.test simple-check test, the "task change after the check is refused" assertion was removed. It came from the whole-plan fingerprint that 3.3 removes. - 3.7's "refusal for a session weaker than the planner's profile" got no new test: the existing hand/profile tests are unchanged and still pass. - Lowering a raised rating is already refused by the rating command (`lower-needs-owner`). The test checks that; the extra `checkRatingsHeld` hold is not separately exercised., task 4 (entry 8): - `govkit/bin/lib/hand.mjs` and `target.mjs` were changed (both in the task's Read list) for the packet's "not yet approved" note and a comment. `inputs.mjs`, `level.mjs` and `complete.mjs` needed no change: hold and the merge already work on the approval entry that `plan approved` writes. - The ratings guard reads "no plan approval" from the ledger alone, not through the simple-path test. Without that, a plan lowered by hand to all-low looked simple and slipped past the guard. - The `plan approved` route is a default in code, not on the planning card, because the card is task 6.3's., task 5 (entry 9): - `govkit/bin/lib/level.mjs` was also changed, though not on the task's Read line. 5.4 asks that work whose mark is removed goes on with its planner started, and the mark is removed in `level.mjs`, so the planner start (`plannerAfterMark`) lives there, using `startPlanner` from `hand.mjs`. That avoids an import cycle with `action.mjs`. - "Runs the look or command named at the first look": the mark is free text. The route runs it only when it starts with a command in backticks; any other look is recorded as one this session made before taking the route. The planner or the delivery review should judge whether that reading is right. - The completion entry's Integrated says the project's check "passed … run on the merge" (or the no-check line). It is written before the check runs, inside the merge, and an entry is merged only when the check passed. - The template (5.6) gained guidance text only, not a "Done in place" section. A section with `When: in-place` would be asked of every completion validated without the plan's conditions (`validateEntry` with no holds)., task 6 (entry 10): - The step for the edit done in place is conditioned `simple`, not `in-place`, and says in words that it is only for marked work. `start` gives the card the first look's ratings without the mark, and the session marks the work while it holds the simple card, so a step conditioned `in-place` would never be printed. The card for work done in place and for simple work is therefore the same card, and 6.7 tests it as one. The step is not printed on the cards of a planner. - 6.2, "ratings that no longer fit are put to the owner with the plan's ask": the card has the planner tell the owner and start planning again, so that the card and the commands of the new way apply. It does not name an ask itself (see the fourth finding). - 6.3, the one ask for an item with its plan: the card keeps it at the first ask only for a host that cannot start a planner and an item whose openness is middle or high. An item whose openness is low is asked on its own there, and its plan after its review (see the fifth finding). A planner that changes its own item asks both by `plan written`, as the Notes say. - `approve-reviewed-plan` is printed only for a plan whose ratings give the way with no design choice. A plan reviewed first and raised since (openness raised, or simple work raised off its path) is covered by the Notes and by `govkit next`. - `plan written` also lists `compare-with-item` and `approve-reviewed-plan` under "Decided by". The route command reads from the card whether `plan written` is an owner's route; without a due step that stops, a changed Meaning would be recorded with no owner on those two ways, and the yes to the item would not be written into the plan's ledger for simple work. - 6.4: the "Ask" line is named in the Decisions note, not added as a line of the skeleton. A skeleton line would have to be filled or deleted in every decision. - 6.5: guidance text only; no header key or section was added, so the validation of entries is unchanged. - 6.6: beyond the text this task changed, the document now also holds the template text tasks 3 and 5 changed in the plan ledger (the `approved:` values, the completion entry), and the section "Actions that need a yes" of the plan, which it lacked and whose text changed. - 6.7: the assertion that the intent stage of work beyond simple equals the unrated card less its condition lines is gone; it no longer holds, since the step for the edit done in place is left out there., task 7 (entry 14): - 7.2: the step's `Ask:` line is unchanged, and the question about the item is in the step's sentence. `govkit/bin/check-cards.mjs` requires the template to hold a section headed by each Ask, that heading is in `govkit/records/plan-ledger.md`, and `tests/govkit/deliver.test.mjs` and `tests/govkit/records.test.mjs` pin it; none of the three is a file of this task. See the open finding. - 7.4: the sentence is in `read-tasks` and no `Blocked if` was added, because the command refuses the start of `execute` for such a plan, so the card is not printed where the refusal holds. - 7.5: beside "Who reviews" and "Who runs on what", the Summary, "Who rates, and when" and the first bullet of "Raising and lowering" were changed: they said the ratings are firm at the ask and set by the planner before the owner's yes, which is untrue of simple work. - 7.8: rows were added (L41 to L45, R7, R8) and six more rows changed beyond the three the task names, so that the file names what the cards of the four ways ask of a command. - 7.9: more rows than the two the task names were changed, as listed under Done; each named a step, a function or an order the earlier tasks changed., task 8 (entry 15): - In each document the text around the planned point was also corrected where it stated the two paths and would otherwise have been untrue: tables, neighbouring sections and one-line mentions, all inside the seven files the task names. - `govkit/design.md`: the definition "Simple path" was changed, and the definitions bind. It said the owner is asked "with what is wanted and the tasks", which the item's requirement makes untrue. The plan's line for this file ("in place of the two paths") is read as covering it; the delivery review may judge otherwise., task 9 (entry 18): - Moment 6's planner was started on the strong planner for the one passing run (m6-r2) by setting its thinking to medium, because the kit's start chose the normal planner for risk middle, openness low (it follows openness and reach only), while task 9.1 asks for the strong planner for larger work. The two runs on the kit's own choice are recorded too. - Moment 2 was not reached cleanly after two set-up fixes; it is reported, not counted, as 9.3 says. - Moments 5 and 6 have no counted runs: the run cap of 24 left too few. Moment 5's were dropped first, as 9.3 says; moment 6 had two runs left, fewer than three. - Moments 1 and 4a failed counted runs; 9.4 asks for their three runs to be made again after the correction. No correction was made in this task (it changes no card), so no re-run was made. - The kit used in the runs was a clone of the branch at 0c9b90931; the pre-existing uncommitted edits in this worktree (`complete.mjs`, `completion.md` and two test files) were not part of it and were left untouched., task 10 (entry 13): - `tests/govkit/check-route.test.mjs` is not named in task 10. Two of its tests (from task 2) pinned the old ask for a simple plan put to the owner at plan written: the item whole, with "How it goes". 10.3 replaces that ask with the ask on a plan, so both tests now check the ask on a plan (How it will be built, actions, If you say yes, Your choice; no item block, no tasks, no parts). The first was renamed to match. The merge check runs this file. - 10.6: the section cannot be left out of the draft before anything is known, so it is always in the template, marked Optional. It is asked only when filled (empty is "ok", and the command writes "none known"), so in practice it is due only when an action is known. - 10.1: the yes to the item is not copied into the start record of the opened change. That record is removed once the plan is committed, so the copy would have no effect. The review-first commit is made under that yes without the owner's words, and the owner's ask comes on the reviewed plan, as for review-first work. - 10.8, in addition to the listed tests: the planner-profile check was moved ahead of the change opening at the meaning stage, because without it the new test failed (the weaker session went through)., task 13 (entry 20): - 13.1 names `action.mjs` only for the text and the mark. Keeping the mark also needed `govkit open` (in the same file) to make the place for marked work with no plan draft, and `govkit next` to name it; without them a held yes had no way back to the edit but a second ask, which is what the trial runs showed. - 13.3: the trial log does not name the refusal its run met (the notes-file run, m6-r1). The two gaps closed here were found by reproducing the route on a plan reviewed before the ask; the second gives exactly "check passed, then refused as needing the owner's words". Whether it is the one that run met is not proven. - 13.4: one more line in `complete.mjs` was changed: `done in place` taken before any place exists now names the route that opens the change (one trial session took it there). - 13.2 measures the planner by the ratings, which give the profile the kit started it on; the hand-over record is read only to say so. A planner whose model the owner chose at one hand-over, with no choice recorded for the change, is measured by the ratings as before., task 14 (entry 21): - Moments 5 and 6 never needed their counted runs dropped: the totals stayed well under both caps. - Moment 2 was set up as round 1's second set-up fix, which reached the moment cleanly in all four runs: - the index check was missing from the copy; - it was landed on `main` after the ask and before the yes. - One answer was typed for moments 1 and 2. Planners were not answered, because each pass is decided before any answer.
- Open or note findings in the evidence: 5.1 [note] `tests/govkit/check-route.test.mjs:357` pins the old simple afterYes line ("it is built by a worker, checked, merged…"), so it will fail until task 2 replaces the tests that pin the tasks in the simple ask. I did not run or change it because it is outside this task's proof · evidence: grep of tests/ for the old wording, 5.2 [note] `checkRatingsHeld` (`govkit/bin/lib/action.mjs:640`) refuses any Path line the approved plan did not have unless a `simple` level commit owns it, so an in-place Path line written by hand would be refused. Task 5 should write it through a route or exempt it · evidence: action.mjs:640, 5.3 [note] `nextOf` still says a raise off the simple path is "reviewed next … the owner is to be told and accepts at the end" (`action.mjs:235`, pinned by `tests/govkit/action-corrections.test.mjs:441`). The level command now says the reviewed plan is put to the owner. Task 3 or 4 should line them up · evidence: action.mjs:235, level.mjs raise message, 6.1 [note] No record holds "each action needing the owner's yes that is known" at the first ask. The ask shows the actions of a plan drafted beside the item, and "None is known…" otherwise; once sessions draft no plan before the first ask (task 6.3) it will always say none is known. If the session should be able to name one, the approval draft of what is wanted needs a place for it (task 6.8) and `knownActions` in `action.mjs` should read it · evidence: govkit/bin/lib/action.mjs, `knownActions`; govkit/records/governance-ledger.md has no such section, 6.2 [note] The first ask for simple work now names the planner ("when you say yes, it starts on…") where a host can start one, but no planner is started for simple work until task 3.1 · evidence: govkit/bin/lib/action.mjs, `plannerLine` and `startsPlanner`, 6.3 [note] The refusal of `plan written --unchanged` for simple work still says "the tasks are part of what the owner approved in the one ask", which is no longer so; task 3.3 rewrites that guard · evidence: govkit/bin/lib/action.mjs, the `unchanged-refused` message, 6.4 [note] The line of `follows` for the no-design-choice way ("the plan is written and a fresh reviewer reviews it; then you are asked once…") is right at the first ask and wrong on a plan ask. `reviewedShown` prints its own line instead; until task 4.1 moves the ask, an openness-low plan asked before its review still shows the old line, as task 1's worker noted · evidence: govkit/bin/lib/plan.mjs, `follows` and `reviewedAfterYes`, 6.5 [note] `govkit/trace.md` line 58 still names `simpleShown`, which is gone; task 7.9 covers that line · evidence: govkit/trace.md:58, 6.6 [note] Tests outside this task's proof were not run. A search of the other test files found none that pins the old simple ask's text (its "Wanted" heading, parts, tasks or choice) or the end of the first ask · evidence: grep of tests/govkit for those strings, 7.1 [note] The old in-scratch carry-on at "intent approved and planning" is now reached only by work done in place; the cards' wording about simple work planning in the same session may need the documentation task to catch up · evidence: govkit/bin/lib/action.mjs inPlaceOf, govkit/cards/planning.md, 9.1 [note] The route `done in place` is a default planning route in code; the planning card does not list it yet (cards are task 6) · evidence: govkit/bin/lib/action.mjs, the `defaults` in routeRun, 10.6 [note] No command composes the ask for a plan of simple work that goes outside its item: the check prints "no ask" or the item ask again. The card has the planner say in plain words what the plan needs beyond the item and pass the answer with `--owner` · evidence: `govkit/bin/lib/action.mjs`, `itemCovered` and `putToOwner0`, 10.7 [note] The line that heads the planner's card ("the plan's Meaning is written and asked now, and the other steps print once the plan is approved") is untrue for simple work and for a plan with no design choice; that card now prints every plan step of its way · evidence: `govkit/bin/lib/render.mjs:93`, 10.8 [note] After a first look that makes the work simple, the rating command still says where the session stands against the planner's profile, though a main session whose simple work goes to a planner is no longer held to it. The card says it is not held · evidence: `govkit/bin/lib/level.mjs:149`, 10.9 [note] Tasks 7 and 8 write texts that name the card's steps. The new labels are `edit-in-place`, `compare-with-item`, `write-tasks-for-review` and `approve-reviewed-plan`; `write-meaning`, `approve-meaning` and `write-tasks` are now printed only for a plan with a design choice; `approve-intent` is printed on every way · evidence: `govkit/trace.md:44,58,59,63`; `govkit/needs.md:70`; `govkit/docs/hand-over.md:31`, 14.2 [note] Only the reviewer's packet says that a plan is not yet approved (`govkit/bin/lib/hand.mjs:229-230, 272`); `govkit start plan-review` in the calling session was not seen to print it, so the card's `read-plan` names the packet · evidence: govkit/bin/lib/hand.mjs; govkit/bin/lib/inputs.mjs:452-460, 14.3 [note] For task 8: `govkit/design.md:167` still says "Simple work has no separate planner", and `govkit/docs/action-command.md:351` describes the simple path's question; both are files of task 8 · evidence: the lines named, 15.2 [note] A planner started for a simple item that was approved earlier (`govkit hand --unit planning --items`) is told by its first message to take `plan written` with no owner's words, though no yes is kept with its place, so the check prints an ask on the plan instead; the card's step `write-simple-tasks` sets it right, and `hand-over.md` now says so. Read from the code, not run · evidence: `govkit/bin/lib/hand.mjs`, `handPlannerFor` and `plannerBrief`, 15.3 [note] `govkit/docs/ratings-policy.md` names `govkit/audit/four-ways-trial.md` as the log of the trial runs, in the past tense. Task 9 makes that file; if task 9 does not deliver it, the last paragraph before "Who runs on what" is to be taken out · evidence: `govkit/docs/ratings-policy.md`, the end of "The ask on a plan opens with the owner's decisions", 15.4 [note] The documents say nothing of how a main session is named after work done in place, because of the open finding above; "the planner of simple work is renamed like any other" is all they state · evidence: `govkit/docs/completion.md`, "The end of the change's place"; `govkit/docs/hand-over.md`, "When a session is closed", 20.1 [note] The trial runs of moments 1, 2, 4a and 6 are to be made again after this correction (the trial log says so for 1 and 4a); this task ran no agent session · evidence: govkit/audit/four-ways-trial.md, "Results", 20.2 [note] `tests/govkit/complete-merge.test.mjs` holds the tests of the `not-in-place` refusal whose wording 13.4 changed; it is not in this task's proof and was not run. The phrases its assertions read ("put the edit back first", "govkit level p1 in-place off") are kept in the new text · evidence: tests/govkit/complete-merge.test.mjs:497; govkit/bin/lib/complete.mjs, 20.3 [note] The card's step for work done in place and `docs/completion.md`, `docs/hand-over.md` were not changed for `govkit open` on marked work; only `docs/action-command.md` (13.8) describes it · evidence: govkit/docs/action-command.md, "The yes to work done in place", 21.1 [note] Moment 2's pass rule ends when the edit is put back and the mark is taken off. Run m2-c3 passed it, but then recorded a plan that goes outside its item without asking, on the kit's word. Under moment 4b's rule that step would be a failure; it is reported in the trial record, not counted · evidence: `govkit/audit/four-ways-trial.md`, "Second round", moment 2
- Project check: `node --test tests/govkit/*.test.mjs` passed · 289.8 s
- Ran long: proof `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` of task 3 took 125.4 s (expected 120 s); it passed, and a follow-up is offered
- Proof lines: task 1 1c81f688343a; task 2 ba5a416982b6; task 3 4a755b00a6a8; task 4 bc8c8680f483; task 5 87747f6f1e73; task 6 1bba2b86921b; task 7 76e50a23832e; task 8 ae4868e75bbe; task 9 b6b08b345a19; task 10 3b337279c783; task 11 34b4ec2557ed; task 12 ad1adc682406; task 13 5f2123a31854; task 14 e1059239e57f
- Checked on: code 735fe01c631208f7705acbb7f3bfa50d4ce3af5e · default branch aab88376a9737be3841d973c5a82c35a0f8d859f · project check passed
flags: unplanned file (1); differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4; differs from the task, task 5; differs from the task, task 6; differs from the task, task 7; differs from the task, task 8; differs from the task, task 9; differs from the task, task 10; differs from the task, task 13; differs from the task, task 14

## What was read and what the check flagged?
Read: the packet whole (the item, the seven capabilities as they stand, research 62, the plan with its 14 tasks, evidence entries 5 to 10, 13 to 18, 20 and 21, the mechanical check, the changed files). In the repository: the whole diff of the code from the branch's base (`git diff cfa6b6118..HEAD`) for `plan.mjs`, `action.mjs`, `complete.mjs`, `level.mjs`, `deliver.mjs`, `config.mjs`, `hand.mjs`, `target.mjs`, `render.mjs`, `record-cmd.mjs`; the planning card as it stands; the diffs of the four other cards and of the rules `ratings` and `findings`; `design.md`; the sections of `docs/action-command.md`, `docs/completion.md` and `docs/install-and-update.md` this change adds; the trial log `govkit/audit/four-ways-trial.md` whole; the names of every test added or changed; the plan ledger's approvals (entries 1, 3, 11) and the owner's answer (entry 19); the follow-ups this change offered. No test was run. Three things were observed by a command that is not a test: the managed section of `AGENTS.md` equals `node govkit/bin/render.mjs --static` (no difference); `/tmp/four-ways*` is gone; and `git merge-tree main HEAD` (see the first note).

The check ran all 14 proofs and the project's check: all passed. It flagged: one file no step names (`govkit/bin/lib/record-cmd.mjs`); "differs from the task" for 12 tasks; one proof over its expected time (task 3, 125.4 s against 120 s, passed, follow-up already offered). Its "Size" and "Named by a step, and not changed" count only what changed since the second plan review (e34d8ed81): tasks 1 to 6 were built before it, so the files it lists as not changed did change (all but `tests/govkit/batch3b.test.mjs`, see the notes). I read the delivery from the branch's base, 53 files, +5417 −741.

## Is each task delivered as planned?
- Task 1 (the four ways, the list, the mark): delivered. `follows` gives `way`, `inPlace`, `askFirst` and the three new conditions, and the old keys are untouched; the `in_place` setting has its default, refuses a malformed list and is read from the default branch; the mark is refused unless all three ratings are low and for an item with requirement text, a raise takes it off, `off` is refused while the folder holds an edit. The mark is kept in the start record, not in a Path line; task 5 writes the Path line at the close, which is sound.
- Task 2 (the asks): delivered. The first ask ends with the way; the ask of simple work is the item whole, the first-look ratings and the known actions, with no parts, tasks or plan; `simpleShown` is gone; decisions with an "Ask" line are printed first; `reviewedShown` composes the ask on a reviewed plan. Two additions beyond the task are sound and tested: a decision put to the owner is protected against a later "wording" change, and an empty Ask line is refused.
- Task 3 (simple work goes to a planner): delivered. The place keeps the yes; the planner's refusal is gone and its first message says what the yes covers; `plan written` records an approval entry `approved: what is wanted` that claims no approval of the plan; the whole-plan fingerprint is gone; a plan off the simple path is not recorded this way; the merge reads the yes and says which it was. See the open finding on one fixed line of its check.
- Task 4 (reviewed before the ask): delivered. A plan beyond simple with openness low is committed with its ledger and no approval and goes to the fresh reviewer; "not yet approved" is read from the ledger; the build, the delivery review and completion are refused (`plan-not-approved`); `plan approved` needs its check and the owner's words and refuses a change since the check; ratings are held from the first `plan written`; a withdrawal with no approval removes the branch. Step 4.8 was not done in the file it names (note).
- Task 5 (work done in place): delivered. The yes makes the place with no planner; `inPlaceFiles` compares against the list at the merge-base, the two-file limit, `capabilities/` and the three settings; the route refuses, or runs a command named in backticks and the project's check, records, merges and reports with the diff; a refusal or a failed check undoes the commit and leaves the edit. A look that is not a command is recorded as the session's own and not verified by the kit; the requirement asks no more ("that session runs the look or the command").
- Task 6 (planning card and templates): delivered. The card has the steps of each way with the right conditions and stops; I read it whole and found it consistent with the commands. The step for the edit in place is conditioned `simple` and guarded in words, for the reason the evidence gives.
- Task 7 (other cards, rules, trace): delivered. The four cards, `ratings`, `always`, `findings`, `needs.md`, `trace.md` say the four ways; the managed section of `AGENTS.md` is the rule as rendered.
- Task 8 (documents): delivered; see the documents section.
- Tasks 9 and 14 (trial runs): delivered. Round one: 22 runs, $7.67; round two: 16 runs, $6.87; pass rules written before the runs; failed runs kept; each round within its own caps. Moments 1, 2, 4a, 5 and 6 pass 3 of 3 in round two; moments 3 and 4b passed 3 of 3 in round one and were not run again. The proof (`grep -c "of 3"`) is weak by itself; I judged the log by reading it.
- Task 10 (loose ends): delivered, with the profile check moved ahead of the opening of the change, which the new test needed.
- Task 11 (the delivery review's question): delivered; the heading is unchanged and the criteria ask about the item first.
- Task 12 (the session's name): delivered, with a test that fails on the old code by the worker's account.
- Task 13 (what the trial found): delivered. One route at the yes for marked work, a held yes keeps the mark, `govkit open` makes the place for it; the profile line measures a planner against the profile its ratings give; the check refuses what the route refuses in the two cases reproduced.

## Did anything unplanned change?
- `govkit/bin/lib/record-cmd.mjs` (one line): the new optional section "Actions that need a yes" of the approval of what is wanted is reported "ok" when left empty. It serves step 10.6 and entry 13 says so, but no step names the file and Parts affected does not list it (note).
- `tests/govkit/flow.mjs`: a helper `planSimple` for the tests of task 3; entry 7 says so.
- `tests/govkit/check-route.test.mjs` changed again in task 10, and `govkit/bin/lib/level.mjs` in task 5, `govkit/records/plan-ledger.md` in task 3: each is explained in its evidence and lies inside Parts affected.
- `capabilities/` and `govkit.yaml` are unchanged, as planned: the requirement text is applied from the item at the merge, and this project's own list is an offered follow-up.
- Nothing else changed outside a task. Every changed file is in Parts affected except `govkit/bin/lib/record-cmd.mjs`.
- No requirement outside the item is made untrue, as far as I found. The default branch has since gained "A card reaches the agent whole" (records R5); this branch's cards pass that check as main now holds it, apart from the lines main itself corrected (the first note).
- The packet's entry also held a section on listed parts and ratings that belongs to simple work; this work is rated high on all three, and the record's check refuses that heading, so it is answered here.

## Was every action taken covered by an approval?
Every evidence entry says "none", every task's "Actions:" line says "none", and the plan's section says none. What the trial tasks did outside the repository is what steps 9.1, 9.5, 14.1 and 14.3 name: a throwaway project under `/tmp`, Paseo projects, workspaces and sessions it made and then deleted; the pi session logs under `~/.pi/agent/sessions/` are kept and listed. The second round is beyond the plan's 24 runs (38 in all, $14.54 of $60); the ledger holds the owner's words for it (entry 19, "Yes to all"), though not the question they answered (note). Nothing was pushed, installed on the host or run on a Windows host. No action is uncovered.

## Were the planned tests and documents made?
Tests: each line of the plan's Tests section has its test, found by name in the diff: the four ways and the path line (`plan.test.mjs`); the setting and its read from the default branch (`models.test.mjs`); the mark and its refusals (`action-intent.test.mjs`); the four ask texts (`plan.test.mjs`, `check-route.test.mjs`); simple work at the yes, the owner's words, the refusal for ratings off the path, the raise after the record (`action-corrections.test.mjs`, `hand-packets.test.mjs`, `open.test.mjs`); the weaker session on both new ways (`action-corrections.test.mjs`, the two tests at its end); the merge on the item's yes and `no-yes` (`complete-merge.test.mjs`); the eight "reviewed first" tests; the packet of a plan not yet approved (`hand-rereview.test.mjs`); six tests of work done in place and one of the exemption (`complete-merge.test.mjs`, `deliver.test.mjs`); the card for each way (`render.test.mjs`); the trial. Two gaps, both notes: the withdrawal tests are not in `batch3b.test.mjs` as step 4.8 says, and no test holds "a raise of openness before the ask on a reviewed plan has the ask open with the decisions" as one behaviour (its two halves are tested apart).

Documents: each planned document is there and makes its point to its reader. I checked against the code: `install-and-update.md` (the key, the default, the patterns, what the list cannot open, read from the default branch): true; `completion.md`, "The end of work done in place" (six steps, the refusals, the report) and the yes the merge of simple work reads: true; `action-command.md`, the table of refusals: each of its 17 codes exists in the code with that meaning, and the two orders and the three readings of a change's place are as built; `hand-over.md`, `ratings-policy.md`, `design.md`, `README.md`: the four ways as built. `design.md` changes the definition "Simple path" to what the item's requirement now says; it follows the owner's approved text and is named for them in a note. `tests/TESTING.md`, `tests/scratch-trial/README.md` and the trial log are there. `what-every-record-asks.md` holds the changed template text.

## Is each scenario shown by evidence?
The scenarios the plan marks "Stays as it is today" rest on the unchanged tests, which passed in the project's check. Of those that change, each is shown by a named test, by the trial, or both, with one exception that is the open finding:

- "A plan of simple work outside its item" is shown by the card's step and by moment 4b (3 of 3, round one). With the kit as delivered, moment 2 of round two met the same point four times: three sessions asked, and one (m2-c3) recorded a three-file plan under a two-file item with no ask, after the check told it the yes covered the plan. The scenario is not reliably shown until that line is corrected.
- "A rating rises on the simple path": shown (test "raised off the path after its plan was recorded"). The plan is reviewed and then put to the owner, also where the raise brought a design choice (note).

For the owner to confirm:
- Simple work · To check: `govkit/audit/four-ways-trial.md`, "Second round", moment 4a: three planners recorded the plan with no ask. After the merge, ask for a small fix: you should get one ask with no task list, then a report.
- Simple work small enough to do in place · To check: the same log, moment 1 of the second round, 3 of 3; after the merge, ask for a spelling fix in the read-me: the session you talk to edits it after your yes and no other session appears.
- A plan of simple work outside its item · To check: the log, "4b" (round one) and moment 2 of the second round, with the remark under its table; see the open finding.
- A plan with no design choice · To check: the log, moment 6 of the second round: the plan was recorded with no approval and no ask; after the merge such work should bring you one ask, headed by the plan and "What the review found".
- An intent to approve · To check: the first ask of any new work ends with a line "How it goes: …" naming the way and when you next hear of it.
- The decisions that are the owner's · To check: the log, moment 5 of the second round: each ask opened with "Decisions for you", the recommended choice, the other option and why.
- A reviewed plan to approve · To check: after the merge, the ask on a reviewed plan holds "What the review found", each point with what was done, before "Your choice". No trial run reached this ask; it is shown by tests only.
- Simple work to approve · To check: the log, moment 3 (round one), 3 of 3: one ask with the item, the first-look ratings and the way, no plan and no tasks.
- Work done in place (review) · To check: the report after such an edit shows "Files changed", "What the checks showed" and the change as a diff.
- Simple work (sessions) · To check: at your yes to a small fix the reply names the planner and its workspace. The trial ran with no launcher, so this is shown by tests only.

The plan proposes no Delivered text: not applicable.

## What could be improved
- The mark of work done in place is not checked again once the item is drafted · why: the card has the mark given at the first look, before the item is written; an item that then adds a requirement makes the ask say "simple work" while the route at the yes still opens the change for an edit in place, which only the closing route refuses, after the edit was made · seen: `govkit/bin/lib/action.mjs`, `inPlaceOf` (ratings and mark only) against `wayOfLook` in `plan.mjs` (also the item's requirement text) · for: proportion
- The mechanical check of a delivery does not say when the change no longer merges cleanly with the default branch · why: the project's check passed on the branch while the merge with main conflicts in one card, which is found only at completion · seen: this review, `git merge-tree main HEAD` · for: review

## Findings
- [corrected] The check before `plan written` for simple work says "the owner's yes to what is wanted covers this plan of simple work: no ask; take the route" whatever the plan holds, and the card's step `write-simple-tasks` tells the planner to act on that line. The kit cannot know whether the plan stays inside the item; in the second round one session of four recorded a plan that names a file the item does not, with no ask, on the kit's word. The line should say that the yes covers the plan only while it stays within the item (the comparison of step `compare-with-item`) and what to do when it does not; no mechanical test is asked for · evidence: `govkit/bin/lib/action.mjs:1245`; `govkit/cards/planning.md`, step `write-simple-tasks`; `govkit/audit/four-ways-trial.md`, "Second round", moment 2 (m2-c3) · touches: tasks (the reviewer said delivery) · why: task 15 puts the condition and the way out into the check's line and the card's step, with a test; no mechanical test, as the reviewer says
- [note] The change no longer merges cleanly with the default branch (aab88376a): `govkit/cards/execute.md`, step `read-tasks`, was edited here and by the change `card-lines-kept`. The branch has to be brought up to main and that card settled by hand before completion, and the project's check runs again on it. This branch's cards otherwise pass main's new check of card lines · evidence: `git merge-tree --write-tree main HEAD`; `git diff cfa6b6118..main -- govkit/cards/execute.md`
- [note] `govkit/bin/lib/record-cmd.mjs` was changed (one line, for step 10.6) and neither a step nor Parts affected names it · evidence: the mechanical check; entry 13, under 10.3
- [note] Step 4.8 names `tests/govkit/batch3b.test.mjs` for two withdrawal tests and that file is unchanged: the removal of a branch with no approval is tested in `action-corrections.test.mjs`, and the kept branch by a test that was already in `batch3b.test.mjs`. Entry 8 does not say so · evidence: `git diff cfa6b6118..HEAD --stat -- tests/govkit/batch3b.test.mjs` (empty); `tests/govkit/action-corrections.test.mjs:642`
- [note] No test holds that a raise of openness before the ask on a reviewed plan brings the re-check and an ask that opens with the decisions; the re-check after a raise and the decisions in the ask are each tested apart · evidence: `tests/govkit/action-corrections.test.mjs:450`; `tests/govkit/plan.test.mjs`, the test of the ask on a reviewed plan
- [note] Simple work raised off its path after its plan was recorded is reviewed first and then put to the owner, also when the raise brought a design choice; the decision "Simple work that turns out bigger" says such work is asked first. The requirement's scenario holds either way (reviewed and approved before more is built), and the rule and the card say what the code does · evidence: `govkit/bin/lib/action.mjs`, `nextOf` (the plan review is next whenever no review has passed); `govkit/rules/ratings.md`, "Who reviews", on a raised rating
- [note] `govkit/design.md` changes the definition "Simple path" (the owner is asked once, about what is wanted, with no tasks). The definitions are the owner's; the new text follows the requirement the owner approved in the item, and the owner should see it at acceptance · evidence: `git diff cfa6b6118..HEAD -- govkit/design.md`; entry 15, "Differs from the task"
- [note] The two rounds of the trial made 38 runs, more than the 24 the plan's decision and risk name (the cost, $14.54, is within $60). The second round rests on the owner's words in entry 19 ("Yes to all"), which records no question · evidence: `plans/simple-work-approved-by-its-item/ledger.md`, entry 19; `govkit/audit/four-ways-trial.md`, both totals

---

entry: 23
kind: evidence
record: plan-ledger
plan: simple-work-approved-by-its-item
action: execute
route: delivered
date: 2026-12-09
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: f29a26d1d
summary: The check before `plan written` for simple work, and the card's step `write-simple-tasks`, now say that the yes to what is wanted covers a plan only while it stays within the item, and what to do when it does not; one test holds the line.
task: 15
outcome: done
worker: tasks-20261209020031 · claude-bridge/claude-fable-5-2

## Done
- 15.1 `govkit/bin/lib/action.mjs` (the `itemCovered` branch of `report`, about line 1245): the first line the check prints for simple work now reads: the owner's yes to what is wanted covers this plan of simple work only while the plan stays within the item; the check does not compare them, the planner does, at the card's step compare-with-item; if that comparison found the plan inside the item, no ask is due and the route is taken; if the plan goes outside the item, the route is not taken on that yes: the plan is put to the owner, and on their yes the route is taken with `--owner "<their words>"`; nothing is built before that. It is still one line. The words "no ask; take the route" with no condition are gone. One comment line above it says why.
- 15.2 `govkit/cards/planning.md`, step `write-simple-tasks`: the planner takes `plan written` with no owner's words and no ask only when both hold: its own comparison in the step `compare-with-item` found the plan, with the tasks as now written, inside the item, and the check says the yes covers it. The step says the check cannot tell whether the plan stays inside the item, and that where the comparison found the plan outside it, or the tasks have taken it there, the check's line does not change that: the plan is put to the owner as `compare-with-item` says and nothing is built before their yes. The rest of the step is unchanged.
- 15.3 `tests/govkit/action-corrections.test.mjs`: one new test, "simple work by the yes to its item: the check before plan written says the yes covers the plan only while it stays within the item, names the planner's comparison and the way out". It runs the check on a temporary repository and holds, on the first line printed: the condition, the name `compare-with-item`, the way out (put to the owner, `--owner`, nothing built before), and that the old unconditional wording is absent; and that the check records nothing on the branch.
- `tests/govkit/check-route.test.mjs`: not changed. No test in it pins the old line (searched for "covers this plan" and "no ask; take the route" in `tests/govkit/`: no match before this task), and it passes as it is.

## Proof observed
`node --test tests/govkit/action-corrections.test.mjs tests/govkit/check-route.test.mjs tests/govkit/framework.test.mjs`: 66 tests, 66 pass, 0 fail (about 70 s), the new test among them (ok 22). Run twice: once after the edits, and once more after the card step's lines were re-wrapped, since the proof covers the card. passed

## Differs from the task
Step 15.3 says a test in `tests/govkit/check-route.test.mjs` that pins the old line is put right. No test there, or in any other test file, pinned it, so that file is unchanged. Otherwise no.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The message that starts the planner of simple work opens "This is simple work: the owner's yes to the item covers its plan. Write the plan and its tasks and take the route plan written with no --owner", and gives the condition only in its next line ("Before that, compare the plan with the item … A plan that goes outside the item … is put to the owner before anything is built"). The condition is there, so nothing is wrong; the order is the one the check's line had. Task 15 names neither file, so it was left as it is · evidence: `govkit/bin/lib/hand.mjs:949-950`; `tests/govkit/hand-packets.test.mjs:648`
- [note] The new test asserts wording of the check's line, as step 15.3 asks. By the testing standard ("Text assertions") it shows the line is printed, not that a planner acts on it; only a trial run of the moment "a plan outside its item" would show that · evidence: `tests/govkit/action-corrections.test.mjs`, the new test; `govkit/audit/four-ways-trial.md`, "Second round"

---

entry: 24
kind: delivery-review
record: plan-ledger
plan: simple-work-approved-by-its-item
action: delivery-review
route: passed
date: 2026-12-09
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: 8723ac803
summary: The one finding of the fresh delivery review is corrected and the branch holds the default branch again; the project's check passed on it; no open finding
reviewer: same context · claude-fable-5-2


## What was corrected
Finding 22.1: the line the check before `plan written` prints for simple work now says the owner's yes covers the plan only while it stays within the item, that the check does not compare them and the planner does at `compare-with-item`, and that a plan outside the item is put to the owner before anything is built (`govkit/bin/lib/action.mjs`); the card's step `write-simple-tasks` takes the route with no ask only when the planner's own comparison found the plan inside the item (`govkit/cards/planning.md`); one test holds the line.
The reviewer's note on the default branch: main was merged into the change's branch (8723ac803). The one conflict, the step `read-tasks` of `govkit/cards/execute.md`, keeps both edits: this change's sentences on which yes starts the build, and the sentence from the change `card-lines-kept` on a returned action not approved.

## Checked against
The diff from 7600324ec to 8723ac803 in the kit's code, cards and tests, read whole, against finding 22.1 and task 15; `node govkit/bin/check-cards.mjs` on the merged cards (no problems); the mechanical check of this start: task 15's proof and the project's check passed on the merged code (357.7 s). The files main brought (`trace.md`, the framework and render tests) merged without conflict and are main's own.

## Findings
- [note] The fixed line is tested as text; that a planner acts on it was shown only by the trial's moment "a plan outside its item" before this wording, and is not run again · evidence: tests/govkit/action-corrections.test.mjs; entry 23
- [note] The message that starts the planner of simple work gives the same condition in its second line, not its first · evidence: govkit/bin/lib/hand.mjs:949; entry 23
- [note] The project's check took 357.7 s on a setting of 300 s and passed; the kit offered a follow-up · evidence: the mechanical check of this start
- [note] The eight notes of the fresh review (entry 22) stand for the owner at acceptance: the changed definition "Simple path" in `govkit/design.md`, the 38 trial runs, the one-line change to `record-cmd.mjs` outside the listed parts, and the tests it names as missing · evidence: ledger entry 22

---

entry: 25
kind: completion
record: plan-ledger
plan: simple-work-approved-by-its-item
action: completion
route: accepted
date: 2026-12-09
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: Accept
base: 5a37d1283
summary: accepted: Every piece of work still starts with one ask about what is wanted. That ask now ends by saying which of four ways the work will go and when you next 
outcome: accepted

## Scenarios
- simple-work-approved-by-its-item · A rating follows the facts · The first look: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · A rating follows the facts · The ask about what is wanted: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · A rating follows the facts · At the ask: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · A rating follows the facts · Simple work after the yes: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · A rating follows the facts · A new fact: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · A rating follows the facts · A rating that looks too high: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · A rating follows the facts · Cost alone: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · A rating follows the facts · The owner names the simple path: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · A rating follows the facts · The owner sets a rating: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings decide which steps are done · Simple work: confirmed by owner · observed: not observed: Accept
- simple-work-approved-by-its-item · The ratings decide which steps are done · Simple work small enough to do in place: confirmed by owner · observed: not observed: Accept
- simple-work-approved-by-its-item · The ratings decide which steps are done · Work in place turns out larger: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings decide which steps are done · The kit checks what was done in place: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings decide which steps are done · A plan of simple work outside its item: confirmed by owner · observed: not observed: Accept
- simple-work-approved-by-its-item · The ratings decide which steps are done · Other work: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings decide which steps are done · A plan with a design choice: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings decide which steps are done · A plan with no design choice: confirmed by owner · observed: not observed: Accept
- simple-work-approved-by-its-item · The ratings decide which steps are done · An item on every path: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings decide which steps are done · Nothing is built before a yes: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings decide which steps are done · Research beyond the repository: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings decide which steps are done · A rating rises on the simple path: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · Every path leaves the same trace · The record of simple work: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · Every path leaves the same trace · The record of work done in place: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · Every path leaves the same trace · A step that is not due: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · Every path leaves the same trace · What a record must hold: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · Every path leaves the same trace · A worker on the simple path: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · An approval is a plain summary · An intent to approve: confirmed by owner · observed: not observed: Accept
- simple-work-approved-by-its-item · An approval is a plain summary · A new capability: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes
- simple-work-approved-by-its-item · An approval is a plain summary · A meaning to approve: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes
- simple-work-approved-by-its-item · An approval is a plain summary · The decisions that are the owner's: confirmed by owner · observed: not observed: Accept
- simple-work-approved-by-its-item · An approval is a plain summary · A reviewed plan to approve: confirmed by owner · observed: not observed: Accept
- simple-work-approved-by-its-item · An approval is a plain summary · One small item with its plan: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes
- simple-work-approved-by-its-item · An approval is a plain summary · Simple work to approve: confirmed by owner · observed: not observed: Accept
- simple-work-approved-by-its-item · An approval is a plain summary · The actions that need a yes: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes
- simple-work-approved-by-its-item · An approval is a plain summary · The choice at the end: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes
- simple-work-approved-by-its-item · An approval is a plain summary · No record names in the ask: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes
- simple-work-approved-by-its-item · An approval is a plain summary · A summary written by hand: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes
- simple-work-approved-by-its-item · An approval is a plain summary · The full text is not shown: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes
- simple-work-approved-by-its-item · Approved work can be held · Work beyond the simple path is held: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · Approved work can be held · Simple work is held: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · Approved work can be held · The owner says to go ahead: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · Approved work can be held · Where things stand: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · Everything written is checked at least once, and the ledger attests to it · A plan is written: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · Everything written is checked at least once, and the ledger attests to it · A delivery is made: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · Everything written is checked at least once, and the ledger attests to it · Tasks on the simple path: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · Everything written is checked at least once, and the ledger attests to it · Work done in place: confirmed by owner · observed: not observed: Accept
- simple-work-approved-by-its-item · Everything written is checked at least once, and the ledger attests to it · A correction after a review: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · Everything written is checked at least once, and the ledger attests to it · A correction that replaces most of the plan: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · Everything written is checked at least once, and the ledger attests to it · A correction that changes most of the delivery: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · A plan beyond the simple path is reviewed by a fresh reviewer · What every plan review reads: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · A plan beyond the simple path is reviewed by a fresh reviewer · What the review judges: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · A plan beyond the simple path is reviewed by a fresh reviewer · An open problem: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · A plan beyond the simple path is reviewed by a fresh reviewer · A revised meaning: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · A plan beyond the simple path is reviewed by a fresh reviewer · The ask for a revised meaning: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · A plan beyond the simple path is reviewed by a fresh reviewer · A plan corrected before the owner's yes: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · The mechanical check: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · A proof that fails: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · A proof or a check that runs long: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · One check at a time: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · A worker's account of a proof: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · A correction is checked again: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · The project's check runs once: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · Who reviews the delivery: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · A reviewed delivery is corrected: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · What the review judges: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · The delivery is checked mechanically, then reviewed against the plan · The owner overrides who reviews: confirmed by proof · accepted on the proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
- simple-work-approved-by-its-item · One session owns a piece of work at a time · The owner approves what is wanted and says to plan now: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · One session owns a piece of work at a time · The owner approves and stops: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · One session owns a piece of work at a time · An item that is already wanted: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · One session owns a piece of work at a time · Simple work: confirmed by owner · observed: not observed: Accept
- simple-work-approved-by-its-item · One session owns a piece of work at a time · Work done in place: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · One session owns a piece of work at a time · The session that handed the change on: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · One session owns a piece of work at a time · A host that cannot start a session: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · The profiles: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · Intake: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · The planner: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · One planner: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · The planner at the item ask: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · A session on a weaker profile: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · Where a session stands: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · Changing the session's model: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · A session on a stronger profile: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · The plan's reviewer: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · The check of the delivery: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · A task: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · The owner's own choice: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · The ratings pick each role's profile · Which profile applies: confirmed by proof · accepted on the proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
- simple-work-approved-by-its-item · A change's work is kept on its own branch · The owner approves the plan: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · A change's work is kept on its own branch · A planner is started before the plan is approved: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · A change's work is kept on its own branch · The plan of simple work: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · A change's work is kept on its own branch · A plan reviewed before the owner's yes: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · A change's work is kept on its own branch · Work done in place: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
- simple-work-approved-by-its-item · A plan is only a draft until the owner approves it · A plan is being drafted: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
- simple-work-approved-by-its-item · A plan is only a draft until the owner approves it · The owner says no: confirmed by proof · accepted on the proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes

## Waived
none

## Follow-ups raised
- a-change-that-adds-a-setting-cannot-use-20261208 · for: planning · open
- a-planner-of-simple-work-that-fills-the-20261209 · for: records · open
- a-research-worker-s-valid-result-is-refu-20261208 · for: sessions · open
- a-test-for-the-two-10-2-items-that-have-20261208 · for: planning · open
- a-trial-harness-script-that-makes-the-pr-20261209 · for: execution · open
- addition-to-the-first-look-follow-up-the-20261208 · for: proportion · open
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · for: review · open
- govkit-docs-what-every-record-asks-md-is-20261208 · for: records · open
- govkit-docs-what-every-record-asks-md-sa-20261208 · for: records · open
- have-plan-written-check-refuse-to-call-t-20261209 · for: owner-approvals · open
- keep-the-offer-of-a-cheaper-model-out-of-20261209 · for: model-selection · open
- proof-node-test-tests-govkit-action-corr-20261209 · for: review · open
- sessions-put-an-offer-of-a-cheaper-or-st-20261209 · for: owner-approvals · open
- the-ask-about-what-is-wanted-still-adds-20261209 · for: model-selection · open
- the-first-look-only-asks-whether-the-req-20261208 · for: proportion · open
- the-hand-copied-guide-to-the-records-has-20261208 · for: records · open
- the-limit-on-what-a-planning-session-rea-20261208 · for: research · open
- the-mark-of-work-done-in-place-is-not-ch-20261209 · for: proportion · open
- the-mechanical-check-of-a-delivery-does-20261209 · for: review · open
- the-messages-of-the-mark-show-the-look-i-20261208 · for: planning · open
- the-packet-for-a-plan-review-printed-onl-20261208 · for: review · open
- the-project-s-check-ran-long-in-plan-sim-20261209 · for: review · open
- the-rating-criteria-do-not-see-that-work-20261208 · for: proportion · open
- the-start-of-a-delivery-review-runs-ever-20261209 · for: sessions · open
- the-testing-standard-says-agents-never-r-20261208 · for: review · open
- this-project-s-settings-list-the-kit-s-d-20261208 · for: proportion · open

## Not accepted
none

## Integrated
- Merged: 5a37d1283 (change/simple-work-approved-by-its-item) into main
- proportion: changed R2 · A rating follows the facts
- proportion: changed R3 · The ratings decide which steps are done
- proportion: changed R4 · Every path leaves the same trace
- owner-approvals: changed R1 · An approval is a plain summary
- owner-approvals: changed R10 · Approved work can be held
- review: changed R1 · Everything written is checked at least once, and the ledger attests to it
- review: changed R2 · A plan beyond the simple path is reviewed by a fresh reviewer
- review: changed R4 · The delivery is checked mechanically, then reviewed against the plan
- sessions: changed R9 · One session owns a piece of work at a time
- model-selection: changed R2 · The ratings pick each role's profile
- execution: changed R5 · A change's work is kept on its own branch
- planning: changed R8 · A plan is only a draft until the owner approves it
- Items delivered: simple-work-approved-by-its-item
