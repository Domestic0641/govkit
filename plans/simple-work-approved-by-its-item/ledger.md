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
