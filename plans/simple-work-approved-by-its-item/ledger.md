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
