# Plan: simple-work-approved-by-its-item

Items: simple-work-approved-by-its-item
Risk: high: a revert undoes the code, but a mistake would not be noticed at once: the tests show what the commands do, not that an agent reading the new cards keeps to them, and a fault would show later as work built without the owner's yes; the owner set it
Openness: high: the owner fixed the shape, but how to word the instructions so that agents keep to four ways allows many answers, and the problem grew three times while it was being planned; the owner set it
Reach: high: the ask, the routes and their order guards, the planner start, the merge, the settings, four cards, the ratings rule and the documents are all touched, and every piece of work passes through them

## Executive summary
- Every piece of work still starts with one ask about what is wanted. That ask now ends by saying which of four ways the work will go and when you next hear of it.
- An edit to wording or a setting, in one or two files of the kinds the project lists, is made by the session you talk to. One command makes its branch; a second checks the edit against the list, runs the project's check, merges it and prints a report that shows the change.
- Other simple work goes, at your yes, to a planner on the cheaper profile. It writes the tasks, has them built, checks the result, merges and reports. You see no task list and get no second ask.
- Larger work with a design choice is asked as today, before its review. The ask now opens with the decisions that are yours.
- Larger work with no design choice is written and reviewed first. You get one ask, on the reviewed plan, with what the review found. Nothing is built before it, and a no removes the branch.
- Work that outgrows its way moves up: you are told, or asked where a plan now needs your yes. A plan of simple work that goes outside its item is put to you before anything is built.
- Before you are asked to accept, a real agent is run on a throwaway project at the moments where each of the four ways can go wrong, and you are shown how many runs kept to the way.

## Parts affected
- `govkit/bin/lib/plan.mjs`: what each path is and what follows a yes (four ways, not two); the ask for simple work without parts and tasks; the decisions that are the owner's printed first; the ask on a reviewed plan; a plan check that fits each way · used by: every plan check and every ask
- `govkit/bin/lib/action.mjs`: the first ask says the way; the yes to the item starts the planner of simple work and makes the branch for work done in place; `plan written` needs no owner for simple work and for a plan with no design choice; a route for the yes after the review; no build before that yes; a no removes a branch that holds no approval · used by: every route, start and check
- `govkit/bin/lib/hand.mjs`: a planner is started for simple work, and told what its yes covers · used by: the planner start at a yes
- `govkit/bin/lib/complete.mjs`: the merge of simple work reads the yes to its item; the merge and the report of work done in place · used by: every merge
- `govkit/bin/lib/deliver.mjs`: the files a change touched, compared with the project's list for work done in place · used by: the check of every delivery
- `govkit/bin/lib/level.mjs`: the mark "done in place" at the first look; a raise that takes work off its way says what follows · used by: every rating set
- `govkit/bin/lib/config.mjs`: the setting that lists the kinds of file safe to edit in place, and its default · used by: every command that reads the project's settings
- `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/target.mjs`, `govkit/bin/lib/render.mjs`, `govkit/bin/govkit.mjs`: what a start prints for each way, the line that heads a planner's card, where a change stands when it is reviewed and not yet approved, and the new command words · used by: every command
- `govkit/cards/planning.md`: the steps for each of the four ways, and the two asks on a plan · used by: every planning session
- `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `govkit/cards/execute.md`: the lines that say the owner approved the plan before its review, or saw the tasks of simple work · used by: every review, build and merge
- `govkit/records/plan.md`, `govkit/records/plan-ledger.md`, `govkit/records/governance-ledger.md`: which sections each way is due, the "Ask" line of a decision, the approval of what is wanted that stands for simple work, the approval after a review, and what the first ask shows · used by: every plan and ledger
- `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/rules/findings.md`: who plans and who reviews on each way; the rules every session loads; how a finding on a plan not yet approved is settled · used by: every session
- `govkit/docs/` (`action-command.md`, `hand-over.md`, `completion.md`, `ratings-policy.md`, `install-and-update.md`, and `what-every-record-asks.md`, which is made again from the templates), `govkit/design.md`, `govkit/needs.md`, `govkit/trace.md`, `README.md`, `AGENTS.md`: the description of the paths, the asks and the new setting · used by: readers of the kit and every session
- a throwaway project outside the repository's tracked files, for the trial runs: made and removed by the task that runs them · used by: that task only
- `tests/TESTING.md`, `tests/scratch-trial/README.md`, `govkit/audit/`: when the trial runs are made again or retired, how a trial is run with a live owner's answer, and the log of this change's runs · used by: whoever plans a later trial
- `tests/govkit/` (`plan`, `check-route`, `open`, `action-corrections`, `action-intent`, `hand-packets`, `hand-rereview`, `hold`, `complete-merge`, `deliver`, `batch3b`, `models`, `render`, `framework`, `record` tests): the tests that pin today's two paths and the order of approval and review change with it, and each new guard gets its own · used by: the check before each merge
- Evidence read: research reports 62 to 66 of this change and report 20; the ledgers of the 18 finished plans and their measured costs (10 of 15 reviewed plans came back for a second approval; the main session spent 79% and nearly all of the cost of the two simple changes on record)

## Actions that need a yes
- none: the work changes only this repository on its own branch; the merge and push follow the project's publishing setting

## What changes where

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

## Simpler alternatives considered
- Build only the item as first approved (no task list in the ask for simple work): it leaves the two-line edit on the full path and the unreviewed plan in your first plan ask, which is most of what you asked for.
- Let work done in place ride the whole simple path with its one task done in the session: no new command, but the session you talk to would run about a dozen commands and read three cards for a two-line edit, which costs more than the worker it saves.
- Review a plan from its drafts so that nothing is saved before your yes: the review and every guard after it read what is saved on the change's branch (15 places), so this is a far larger change for the same result.

## Decisions

### What counts as work done in place
- **Ask:** Is a list of safe kinds of file, held by the project and checked by the kit, the right test for work the session does itself?
- **Choice:** all three ratings low, an item that changes no requirement, and an edit of wording or a setting in one or two files that match a list in the project's settings. The kit reads the list from the default branch as it stood before the edit, and refuses a change that touches a requirement, a file outside the list or a third file. An edit that changes the list itself, the project's check or its publishing setting is never done in place, though the settings file is on the list. The kit's default list is the project's read-me, its settings file and the text documents in its documents folder. This project adds the kit's documents to its own list after this change is merged, as a follow-up: the kit that merges this change does not know the new setting yet and would refuse it.
- **Why:** in the six approval schemes looked at, the lowest tier is a closed list or a mechanical proof, checked by something other than the author and owned apart from them; where the author alone decides, problems sit unnoticed. A list the edit could widen, or a check it could switch off, would be no gate.
- **Rejected:** the session's judgment alone; a limit in changed lines (no scheme uses one, and the ratings policy already rejects size as a measure of risk); leaving the settings file off the list, which would shut out the small changes of a setting the owner named.

### Who checks work done in place
- **Ask:** Is it enough that the session checks its own edit and the report shows you the change?
- **Choice:** the session that made the edit; the kit runs the look or command the session named at the first look and the project's check, and the report prints the change itself. No reviewer is started.
- **Why:** a second session costs more than the edit, and the kit's own check of the list is the second pair of eyes that matters here.
- **Rejected:** a reviewer on the cheapest profile for every such edit.

### How work done in place is recorded and merged
- **Choice:** two commands of its own. The yes to the item makes the change's branch and folder; after the edit one command checks it, writes its one record with the item's name on it, merges and reports. It has no tasks, no worker and no delivery review entry.
- **Why:** nothing in the kit merges without a change branch, and the record of a delivered item is read from that branch's merge; keeping both is the smaller change.
- **Rejected:** riding the simple path (above); a merge straight onto the default branch.

### What the yes to simple work covers
- **Ask:** May the ask for simple work drop the list of parts affected, which the item as first approved had in it?
- **Choice:** the yes covers the item as shown and the simple path. The planner lists the parts and sets the ratings firm after it; ratings that still fit the simple path need no ask. The words of that yes are written into the plan's own ledger when the plan is recorded, and the merge reads them there. The fingerprint of the whole simple plan goes.
- **Why:** the session you talk to reads no code, so it cannot list the parts truthfully; the item's own "What changes" and "Not included" and the ratings are what bound the work, and the existing stop for a requirement the item did not name stays.
- **Rejected:** keeping the parts in the ask, which has the costliest session research the code first; a new ask when the planner has listed the parts, which is the second stop the shape removes.

### A plan of simple work that goes outside its item
- **Choice:** the planner compares its plan with the item before it records it: what the item says changes, and what it lists as not included. A plan that goes outside either is put to you with the plan's own ask, and nothing is built before your yes. The check of the delivery asks the same of the result.
- **Why:** you approved the item and nothing else; it is the general rule that a change to what you approved needs your approval, said for this case.
- **Rejected:** a mechanical test of "outside the item": an item says what is wanted in words, and no command can compare a plan with it.

### Simple work that turns out bigger
- **Ask:** When a small fix turns out bigger, do you want to be asked about its plan before more is built (today you are only told)?
- **Choice:** it takes the way its new ratings give: with no design choice its plan is reviewed and then asked; with one it is asked first.
- **Why:** you approved a small fix and no plan; the work is no longer that.
- **Rejected:** telling you and going on to the end, as today.

### How a plan is reviewed before your yes
- **Ask:** May a plan with no design choice be saved on the change's own branch for its review, before you have approved it?
- **Choice:** the plan and its tasks are saved there and the fresh reviewer is started, with no owner's words. "Reviewed, not yet approved" is read from the ledger (a passed review and no approval), not from a new mark. After the findings are settled one check composes the ask, and a new route records your yes as the plan's approval. Until then the build is refused and no rating can be lowered. A no removes the branch.
- **Why:** the reviewer and the guards after it already read the branch, and none of them asks for an approval; only the stop at "plan written" does.
- **Rejected:** reviewing from the drafts; a mark in the session's start record, which would be a second source beside the ledger.

### Corrections between the review and your yes
- **Choice:** the planner corrects what the review found, as today, and checks the correction in its own context; a fresh reviewer reads it again only when more than half of the plan was replaced. The ask says what was found and what was corrected.
- **Why:** it is today's rule for a revised plan, applied before the yes instead of after it.
- **Rejected:** a second fresh review of every correction.

### Which decisions the ask opens with
- **Choice:** a decision in the plan may carry one more line, "Ask", with the question in your words. Those decisions are printed first in the ask, with the recommended choice, the other options and the reason. Decisions without it stay in the plan.
- **Why:** most decisions in a plan are the planner's; printing all of them would bury yours.
- **Rejected:** printing every decision; a separate section for the owner's decisions, which would say each one twice.

### One ask for an item together with its plan
- **Choice:** it stays only where one session writes both: a planner that revises its own item, and a session on a host that cannot start a planner. It comes where the plan's ask comes on that way: before the review for work with a design choice, and with the reviewed plan for work with none. One case is left with two asks: on a host that cannot start a planner, work with no design choice is asked for its item first and for its plan after the review, because a plan can be reviewed only in the change's own place, and that place is not made before a yes. Where a planner can be started, no session drafts a plan before the first ask any more.
- **Why:** on every way but the smallest a planner now starts at the yes to what is wanted, so the plan does not exist at the first ask; and a combined ask before the review would undo the order for work with no design choice.
- **Rejected:** dropping the combined ask altogether, which would ask twice where one session holds both texts; making the change's place before any yes on such a host, so that item and plan could be reviewed together, which would put a branch and a review behind work you have not said you want.

### Trial runs with a real agent
- **Choice:** one task of this change, handed by the planning session, runs a real agent on a throwaway project at each of six moments: the session that takes a request does a listed edit itself; it stops when the edit needs a third file; its ask for a small fix holds no plan; the planner of a small fix records its plan with no ask, and puts a plan that goes outside its item to the owner; the planner of work with a design choice asks before the review with the decisions first; the planner of work with none records its plan for review without asking. Each agent runs on the profile that does that work in real use, and is started at the state the moment begins in, so no run pays for a whole change or for a plan review. The owner's answer is typed into the session by the task, as a real reply; the agent is not told it is a test. For each moment one run to see that it is reached, then three counted runs, judged from what the agent did. At most 24 runs and $60 in all; when the cap is near, the counted runs of the design-choice moment go first, since it is nearest to what agents do today. A moment that fails a counted run has its card text corrected and its three runs made again once; a second failure is put to you. The sessions and the workspace the runs made are closed at the end, and what could not be removed is listed. The log is kept with the kit's other trial logs.
- **Why:** the tests show what the commands do; only a run shows whether an agent that reads the new cards keeps to them, which is where this change can go wrong unseen.
- **Rejected:** relying on the tests and the two reviews; trial runs after the merge, when a fault would already be in use; whole changes run end to end, which would cost a plan review a run.

### Holding work
- **Choice:** for simple work "approve and stop" at the first ask is the hold: the item is wanted and nothing is planned. The ask on a reviewed plan keeps "approve and hold", which holds the build.
- **Why:** these are the two points where a yes can be given without work starting.
- **Rejected:** a third kind of hold for simple work after its planner has started.

### A host that cannot start a session
- **Choice:** the session that took the request carries on as the planner of simple work, by the same steps and with no second ask.
- **Why:** it is what such a host does today for all work.
- **Rejected:** refusing simple work there.

## Risks and assumptions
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

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| simple-work-approved-by-its-item | A rating follows the facts | The first look | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A rating follows the facts | The ask about what is wanted | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A rating follows the facts | At the ask | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A rating follows the facts | Simple work after the yes | The report on a small fix gives its three ratings with a reason each, set by its planner once the parts were listed. | proof |
| simple-work-approved-by-its-item | A rating follows the facts | A new fact | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A rating follows the facts | A rating that looks too high | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A rating follows the facts | Cost alone | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A rating follows the facts | The owner names the simple path | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A rating follows the facts | The owner sets a rating | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings decide which steps are done | Simple work | A small fix is asked once, on what is wanted; then it is planned, built, checked, merged and reported, with no task list shown and no further ask. | owner |
| simple-work-approved-by-its-item | The ratings decide which steps are done | Simple work small enough to do in place | A one- or two-file edit to wording or a setting is made by the session you are talking to, right after your yes, with no other session started. | owner |
| simple-work-approved-by-its-item | The ratings decide which steps are done | Work in place turns out larger | If such an edit turns out to need more, the session stops, tells you, and the work goes to a planner. | proof |
| simple-work-approved-by-its-item | The ratings decide which steps are done | The kit checks what was done in place | An edit that touches a requirement, a file outside the project's list or a third file is refused as done in place, whatever the session thought. | proof |
| simple-work-approved-by-its-item | The ratings decide which steps are done | A plan of simple work outside its item | If the plan for a small fix needs something the item did not say, nothing is built and the plan is put to you. | owner |
| simple-work-approved-by-its-item | The ratings decide which steps are done | Other work | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings decide which steps are done | A plan with a design choice | Larger work with a design choice is put to you before its review, and not again before acceptance unless the review changes what you approved. | proof |
| simple-work-approved-by-its-item | The ratings decide which steps are done | A plan with no design choice | Larger work with no design choice comes to you once, after its review, as a reviewed plan. | owner |
| simple-work-approved-by-its-item | The ratings decide which steps are done | An item on every path | Every piece of work, the smallest included, has a wanted item. | proof |
| simple-work-approved-by-its-item | The ratings decide which steps are done | Nothing is built before a yes | Nothing is built before your yes: for simple work the yes to what is wanted, for larger work the yes to the plan. | proof |
| simple-work-approved-by-its-item | The ratings decide which steps are done | Research beyond the repository | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings decide which steps are done | A rating rises on the simple path | If a small fix turns out bigger, nothing more is built until its plan is reviewed and you have approved it. | proof |
| simple-work-approved-by-its-item | Every path leaves the same trace | The record of simple work | Stays as it is today. | proof |
| simple-work-approved-by-its-item | Every path leaves the same trace | The record of work done in place | An edit done in place leaves its item and one record: your words, the ratings, the files changed, what the checks showed and the cost. | proof |
| simple-work-approved-by-its-item | Every path leaves the same trace | A step that is not due | Stays as it is today. | proof |
| simple-work-approved-by-its-item | Every path leaves the same trace | What a record must hold | Stays as it is today. | proof |
| simple-work-approved-by-its-item | Every path leaves the same trace | A worker on the simple path | A worker for a small fix is started through the kit, visible and measured, as for any other work. | proof |
| simple-work-approved-by-its-item | An approval is a plain summary | An intent to approve | The first ask ends by saying which way the work will go and when you are next asked or told. | owner |
| simple-work-approved-by-its-item | An approval is a plain summary | A new capability | Stays as it is today. | proof |
| simple-work-approved-by-its-item | An approval is a plain summary | A meaning to approve | Stays as it is today. | proof |
| simple-work-approved-by-its-item | An approval is a plain summary | The decisions that are the owner's | An ask on a plan before its review opens with the decisions that are yours, each with its options and the one recommended. | owner |
| simple-work-approved-by-its-item | An approval is a plain summary | A reviewed plan to approve | An ask on a reviewed plan says what the review found and what was corrected, before the choice. | owner |
| simple-work-approved-by-its-item | An approval is a plain summary | One small item with its plan | Stays as it is today. | proof |
| simple-work-approved-by-its-item | An approval is a plain summary | Simple work to approve | The ask for a small fix is the item whole, the first-look ratings and any action needing your yes; no plan, no tasks; it says the work then runs to its report with no further ask, or that the session makes the edit itself. | owner |
| simple-work-approved-by-its-item | An approval is a plain summary | The actions that need a yes | Stays as it is today. | proof |
| simple-work-approved-by-its-item | An approval is a plain summary | The choice at the end | Stays as it is today. | proof |
| simple-work-approved-by-its-item | An approval is a plain summary | No record names in the ask | Stays as it is today. | proof |
| simple-work-approved-by-its-item | An approval is a plain summary | A summary written by hand | Stays as it is today. | proof |
| simple-work-approved-by-its-item | An approval is a plain summary | The full text is not shown | Stays as it is today. | proof |
| simple-work-approved-by-its-item | Approved work can be held | Work beyond the simple path is held | Stays as it is today. | proof |
| simple-work-approved-by-its-item | Approved work can be held | Simple work is held | Approving a small fix and saying stop there records it as wanted; nothing is planned or built. | proof |
| simple-work-approved-by-its-item | Approved work can be held | The owner says to go ahead | Stays as it is today. | proof |
| simple-work-approved-by-its-item | Approved work can be held | Where things stand | Stays as it is today. | proof |
| simple-work-approved-by-its-item | Everything written is checked at least once, and the ledger attests to it | A plan is written | Every larger plan is reviewed before any task is carried out, whether you were asked before the review or after it. | proof |
| simple-work-approved-by-its-item | Everything written is checked at least once, and the ledger attests to it | A delivery is made | Stays as it is today. | proof |
| simple-work-approved-by-its-item | Everything written is checked at least once, and the ledger attests to it | Tasks on the simple path | The tasks of a small fix are not shown to you and not reviewed; the check of the delivery reads the result against the item and the tasks. | proof |
| simple-work-approved-by-its-item | Everything written is checked at least once, and the ledger attests to it | Work done in place | For an edit done in place the report shows the change itself and what its check, the kit's check of the list and the project's check showed; no reviewer was started. | owner |
| simple-work-approved-by-its-item | Everything written is checked at least once, and the ledger attests to it | A correction after a review | Stays as it is today. | proof |
| simple-work-approved-by-its-item | Everything written is checked at least once, and the ledger attests to it | A correction that replaces most of the plan | Stays as it is today. | proof |
| simple-work-approved-by-its-item | Everything written is checked at least once, and the ledger attests to it | A correction that changes most of the delivery | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A plan beyond the simple path is reviewed by a fresh reviewer | What every plan review reads | A plan review reads the same things whether you have approved the plan yet or not. | proof |
| simple-work-approved-by-its-item | A plan beyond the simple path is reviewed by a fresh reviewer | What the review judges | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A plan beyond the simple path is reviewed by a fresh reviewer | An open problem | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A plan beyond the simple path is reviewed by a fresh reviewer | A revised meaning | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A plan beyond the simple path is reviewed by a fresh reviewer | The ask for a revised meaning | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A plan beyond the simple path is reviewed by a fresh reviewer | A plan corrected before the owner's yes | When a plan is corrected for its review before you have seen it, the ask tells you what was found and corrected; a second fresh review is made only when most of the plan was replaced. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | The mechanical check | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | A proof that fails | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | A proof or a check that runs long | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | One check at a time | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | A worker's account of a proof | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | A correction is checked again | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | The project's check runs once | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | Who reviews the delivery | Deliveries are reviewed by the planner or a fresh session as today; an edit done in place has no reviewer. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | A reviewed delivery is corrected | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | What the review judges | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The delivery is checked mechanically, then reviewed against the plan | The owner overrides who reviews | Stays as it is today. | proof |
| simple-work-approved-by-its-item | One session owns a piece of work at a time | The owner approves what is wanted and says to plan now | Stays as it is today. | proof |
| simple-work-approved-by-its-item | One session owns a piece of work at a time | The owner approves and stops | Stays as it is today. | proof |
| simple-work-approved-by-its-item | One session owns a piece of work at a time | An item that is already wanted | Stays as it is today. | proof |
| simple-work-approved-by-its-item | One session owns a piece of work at a time | Simple work | At your yes to a small fix you are told its planner's name and where it works, as for larger work. | owner |
| simple-work-approved-by-its-item | One session owns a piece of work at a time | Work done in place | For an edit done in place no planner is started; the session you talk to does it. | proof |
| simple-work-approved-by-its-item | One session owns a piece of work at a time | The session that handed the change on | Stays as it is today. | proof |
| simple-work-approved-by-its-item | One session owns a piece of work at a time | A host that cannot start a session | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | The profiles | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | Intake | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | The planner | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | One planner | A small fix is planned by its own planner on the profile its ratings pick; only an edit done in place has none. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | The planner at the item ask | The first ask names the planner's profile, model and effort for a small fix too. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | A session on a weaker profile | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | Where a session stands | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | Changing the session's model | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | A session on a stronger profile | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | The plan's reviewer | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | The check of the delivery | The check of a delivery runs on the planner's profile as today; an edit done in place is checked by the session that made it. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | A task | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | The owner's own choice | Stays as it is today. | proof |
| simple-work-approved-by-its-item | The ratings pick each role's profile | Which profile applies | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A change's work is kept on its own branch | The owner approves the plan | Stays as it is today. | proof |
| simple-work-approved-by-its-item | A change's work is kept on its own branch | A planner is started before the plan is approved | A planner started at your first yes has the change's branch and folder at once; a no removes them. | proof |
| simple-work-approved-by-its-item | A change's work is kept on its own branch | The plan of simple work | The plan of a small fix is saved on its branch on your first yes, with no second ask. | proof |
| simple-work-approved-by-its-item | A change's work is kept on its own branch | A plan reviewed before the owner's yes | Before your yes to a reviewed plan its branch holds the plan, its tasks and its review and nothing built; a no removes it all. | proof |
| simple-work-approved-by-its-item | A change's work is kept on its own branch | Work done in place | An edit done in place is made on a branch of its own and merged from there. | proof |
| simple-work-approved-by-its-item | A plan is only a draft until the owner approves it | A plan is being drafted | Nothing of a plan is built or merged before the yes its way calls for: for a small fix your yes to what is wanted, for larger work your yes to the plan. | proof |
| simple-work-approved-by-its-item | A plan is only a draft until the owner approves it | The owner says no | A no to a plan removes its drafts and its branch. | proof |

## Not included
- Any change to the acceptance at the end of work beyond simple, or to how work is rated.
- Moving changes already open to the new order: they finish under the order they were approved in.
- The fault that a research worker's result is refused while a plan is not yet approved: it has its own follow-up.
- The offer of a cheaper planner at an ask, and a planner switching profile after the first look: each has its own follow-up.
- A list of safe files for other projects beyond the kit's default: each project sets its own.
- This project's own list (the kit's documents folder): set after the merge, as a follow-up.

## Research relied on
- `#62`: the tasks are part of the yes to simple work only through the fingerprint of the whole plan, and no planner is started for simple work.
- `#63`: nothing merges without a change branch; 15 guard sites hold the order "approved, then reviewed"; 10 of 15 reviewed plans came back for a second approval. It stopped at its budget; `#65` read what it had only counted.
- `#64`: the lowest tier of six approval schemes is a closed list or a mechanical proof, never size alone; nothing found settles asking after a review when no choice is open.
- `#65`: an unapproved plan is refused only at "plan written", and every review guard passes without an approval; the ask prints no decisions today; the merge of simple work reads the yes from the plan's ledger only; a task done in the session cannot ride the simple plan as the code stands.
- `#66`: the lines of the cards, rules, templates, documents and requirements that state today's shape.
- `#20`: the order approve, tasks, review as it was first counted.
- `#67`: at high risk and openness the new evidence that bears on the decision is how a real agent behaves on each way, which can only be gathered once the cards exist; the comparison of outside schemes is report `#64`.

## Tasks

### Tests

- A piece of work is given one of four ways by its ratings and its mark, and each way says what follows a yes · a later edit to the one function that decides the way silently sends work down the wrong one · one in-process test of that function's result for each way, the cheapest there is · task 1
- The setting that lists files safe to edit in place is read, has its default (the read-me, the settings file, text documents in the documents folder), and a malformed list is refused · a typo in a project's settings would otherwise open or close work done in place without a word · an in-process test of the settings reader beside the existing ones · task 1
- Work may be marked "done in place" only when all three ratings are low and its item holds no requirement text; a raise removes the mark; the session can take the mark off, which leaves the folder as it was cut and sends the work to a planner · the mark is the one thing that lets a session build with no planner · a test of the rating command on a temporary repository, as its neighbours are · task 1
- The first ask ends with the way and what follows; the ask for simple work holds the item, the first-look ratings and no parts or tasks; an ask on a plan prints first each decision that carries an "Ask" line; an ask on a reviewed plan says what the review found and what was corrected · the text shown is what the owner's yes covers · in-process tests of the composed text, replacing the two that pin the tasks in the simple ask · task 2
- At the yes to the item of simple work the change's place is made with that yes recorded, its planner is started, and `plan written` needs no second yes and goes to the build · today's tests pin the opposite (no planner; the tasks in the ask), and a half-change would leave simple work unable to merge · the existing route tests on a temporary repository, changed where they pin the old way · task 3
- A plan of simple work can still be put to the owner: `plan written` taken with the owner's words records them, and a plan whose ratings are no longer simple is refused the build until its plan is reviewed and approved · this is the stop for a plan outside its item or a raised rating · two route tests beside the above · task 3
- Simple work raised off its path after its plan was recorded, and then reviewed, is refused the build until the route `plan approved` is taken: its approval of what is wanted is not an approval of the plan · the one case where an approval entry exists and the plan was never put to the owner · one route test · task 3
- A session weaker than the profile the ratings call for cannot record a plan on either new way: `plan written` is refused for it for simple work and for a plan reviewed before the ask, until the owner's answer on the planner is recorded · on these two ways no ask comes before the plan is written, so this refusal is the only thing that keeps a plan from being written by too weak a model · one route test on each way, beside the existing tests of that refusal · tasks 3 and 4
- The merge of simple work finds the owner's yes to the item, and refuses when the ledger holds none · the refusal has no test today, and the yes now comes from a different ask · one test in the merge tests · task 3
- For a plan beyond simple with openness low: `plan written` with no owner's words records the plan and its tasks and starts the reviewer; with openness middle or high it is still refused without them · this is the guard the change moves, and the one whose failure would be work asked in the wrong order · route tests, one for each side · task 4
- While a plan is reviewed and not approved: the build is refused, no rating can be lowered, the next step named is the ask, a raise of openness has the ask open with the decisions, and the route `plan approved` with the owner's words records the approval · these four hold "nothing is built before the yes" on the new way · one route test for each, on a temporary repository · task 4
- A no to a plan that is reviewed and not approved removes its branch, and a no to an approved plan with commits keeps it as today · a wrong test here deletes work · two tests beside the existing withdrawal tests · task 4
- A change approved before its review, as every open change is today, goes on as before · changes in flight when this merges · the existing tests of that order stay unchanged and must pass; no new test · task 4
- Work done in place: the yes makes its branch; the closing route refuses a change that touches a requirement, a file outside the list or a third file, an edit that changes the list, the project's check or its publishing setting, a list widened on the change's own branch, and an item that holds requirement text; otherwise it runs the named check and the project's check, writes the record, merges and prints a report holding the change · this is the only way that merges with no second session, so its refusals are its review · tests on a temporary repository in the merge tests, one for each refusal and one for the merge · task 5
- Holding simple work: "approve and stop" at the first ask makes nothing, and the hold command behaves as today on the new path · the existing hold tests build simple work the old way and would fail for the wrong reason · the two existing tests, set up by the new path · task 3
- The delivery review is not asked of work done in place, and is still asked of a task done in the planning session · the exemption must not spread · one test beside the existing "who reviews" tests · task 5
- The loose ends the first six tasks left: simple work raised by its planner before its plan is recorded takes the way its ratings give; the mark survives a new start of planning; a plan of simple work put to the owner has a composed ask; a weaker session at the yes is not stopped where a planner starts; the tests that pin the old card are put right · each was found by a worker outside its own task, and three of them fail in the whole suite today · the existing test files of those routes and of the card · task 10
- The cards print the steps of each way and no step of another · a card that prints a stop on a way that has none is exactly the fault the trial runs look for, and this test finds the mechanical part of it first · the existing render tests, extended by the way · task 6
- A real agent keeps to each of the four ways (the trial runs) · the tests show what the commands do, not what an agent that reads the cards does · large: it starts real agent sessions, runs only in the slow lane, once for this change, at most 24 runs and $60; it is narrowed to the ways a later change touches, and retired for a way once two changes in a row pass it untouched · task 9
- The project's testing guide is `tests/TESTING.md`: every new test here is medium or smaller and goes in an existing file of the everyday run; none is expected to take over 20 s alone. The everyday run is already over its 180 s target (a follow-up is open for it), and this change adds to it.

### Documentation

- `govkit/docs/ratings-policy.md` · whoever changes the policy later · policy and context · why there are four ways, why the lowest is a list checked by the kit and not a judgment or a size (the six schemes), why a plan with no design choice is reviewed before the ask (10 of 15 plans came back), and what was rejected · task 8
- `govkit/docs/action-command.md` · an agent or a person who meets a refusal · documentation for users · what each new route, mark and refusal means and what to do; the section on the simple path and on the order of approval and review said anew · task 8
- `govkit/docs/hand-over.md` · the same reader · documentation for users · the planner of simple work, and that work done in place has none · task 8
- `govkit/docs/completion.md` · the same reader · documentation for users · which yes the merge of simple work reads, and the merge and report of work done in place · task 8
- `govkit/docs/install-and-update.md` · a person who sets up a project · documentation for users · the setting that lists files safe to edit in place, its default, and what to put in it · task 8
- `govkit/design.md`, `README.md` · a newcomer to the kit · policy and context · the four ways in a few lines each, in place of the two paths · task 8
- `govkit/rules/ratings.md`, `govkit/rules/always.md` and the managed section of `AGENTS.md` made from it · every session · policy · who plans and who checks on each way, and when the owner is asked; these are rules agents act on, so the trial runs read them · task 7
- `govkit/rules/findings.md` · every planner and reviewer · policy · how a finding that touches the meaning is settled on a plan the owner has not approved yet: the planner corrects it and the one ask follows · task 7
- `tests/TESTING.md`, `tests/scratch-trial/README.md` · whoever plans a later trial · policy and context · when the trial runs of the four ways are made again, narrowed or retired; how a trial is run at one moment with the owner's answer typed in · task 9
- `govkit/audit/` · the owner and later planners · policy and context · the log of this change's trial runs: what counted as a pass, what each run did, the counts and the cost · task 9
- `govkit/needs.md`, `govkit/trace.md` · whoever checks that each part serves a requirement · policy and context · the lines that name the simple ask, its tasks step and the order of approval · task 7
- `govkit/docs/what-every-record-asks.md` · the same reader as the templates · documentation for users · the changed template text, copied by hand from the templates (no command makes this file) · task 6

### 1. The four ways, the list of safe files and the mark
Realizes: The ratings decide which steps are done; A rating follows the facts; The ratings pick each role's profile
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/level.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/models.test.mjs`, `tests/govkit/action-intent.test.mjs`, `govkit/rules/ratings.md`
Actions: none
- 1.1 `govkit/bin/lib/plan.mjs`: the one function that says what follows from the ratings also says, for simple work, whether it is done in place, and for work beyond simple, whether the owner is asked before the plan review (openness middle or high) or after it (openness low); its line of what follows a yes fits each of the four; the conditions a card step or a template section may name include these three; a plan with no ratings and every reader of the path as it is today get the answers they get now
- 1.2 `govkit/bin/lib/plan.mjs`: a plan's line for its path can say "in place" with the look or command that will show the edit right, and is read back
- 1.3 `govkit/bin/lib/config.mjs`: the project's settings can list the patterns of files safe to edit in place; with none set the list is the project's read-me, its settings file and the text documents in its documents folder; a list that is not a list of one-line patterns is refused as other malformed settings are; the settings can be read as they stand on the default branch, apart from a change's own branch
- 1.4 `govkit/bin/lib/level.mjs`: the session can mark work as done in place at the first look, with the look or command that will show it right; the mark is refused unless all three ratings are low, and when the item drafted or wanted for the work adds, changes or removes a requirement; a raise of any rating removes it and says the work now goes to a planner; the session can take the mark off by the same command, which is refused while the change's folder holds an edit and says to put the edit back first; a raise that takes simple work off the simple path says that its plan is reviewed and put to the owner before more is built
- 1.5 `govkit/bin/govkit.mjs`: the usage text names the mark
- 1.6 `tests/govkit/plan.test.mjs`: the tests of the four ways and of the path line
- 1.7 `tests/govkit/models.test.mjs`: the tests of the setting
- 1.8 `tests/govkit/action-intent.test.mjs`: the tests of the mark and its refusals
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes
Where: a worker
Profile: normal-planner: the one function is read in about 120 places, and the task turns on leaving every one of them unchanged

### 2. What each ask shows
Realizes: An approval is a plain summary; The ratings pick each role's profile
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/check-route.test.mjs`, `govkit/records/plan.md`
Actions: none
- 2.1 `govkit/bin/lib/plan.mjs`: the ask about what is wanted ends, for the item to begin on, with the way its first-look ratings and mark give and when the owner is next asked or told; for work done in place it says the session makes the edit itself; for simple work it says the work is planned, built, checked, merged and reported with no further ask
- 2.2 `govkit/bin/lib/plan.mjs`: the ask for simple work is that ask about what is wanted, with the item whole (its "Why this is the least" and the exact text of any requirement included), the first-look ratings and each known action that needs a yes; it holds no parts and no tasks; the composition that printed parts and tasks is gone
- 2.3 `govkit/bin/lib/plan.mjs`: a decision in a plan may carry an "Ask" line; the ask on a plan prints first, under a plain heading, each decision that carries one: the question, the choice recommended, the options rejected and the reason; a plan with none prints as today
- 2.4 `govkit/bin/lib/plan.mjs`: the ask on a plan that was reviewed first is the ask on a plan, followed before the choice by what the review found and what was corrected, given to it from the ledger
- 2.5 `govkit/bin/lib/action.mjs`: the text put to the owner is taken from these for each case; the planner's profile line is printed for simple work that will go to a planner, and not for work done in place
- 2.6 `tests/govkit/plan.test.mjs`: the tests of the four texts, in place of the test of the simple ask with its tasks
- 2.7 `tests/govkit/check-route.test.mjs`: the tests that pin the tasks and the parts in the ask for simple work now pin their absence
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes
Where: a worker
Profile: strong-architect: it writes the fixed sentences the owner reads in every ask

### 3. Simple work goes to a planner at the yes to its item
Realizes: The ratings decide which steps are done; One session owns a piece of work at a time; A change's work is kept on its own branch; A rating follows the facts; Every path leaves the same trace; Approved work can be held
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/target.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/hold.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/action.mjs`: at the owner's yes to what is wanted, with "plan now", the place of simple work is made as for other work, with the owner's words kept as the yes its plan will be recorded under, and its planner is started; where the host cannot start one, the calling session carries on as the planner by the same steps; at "approve and stop" nothing is made
- 3.2 `govkit/bin/lib/hand.mjs`: a planner is no longer refused for simple work; its first message says that the owner's yes to the item covers the plan, that the plan and its tasks are recorded with no second ask, and that a plan which goes outside the item, or whose ratings no longer fit the simple path, is put to the owner before anything is built
- 3.3 `govkit/bin/lib/action.mjs`: for simple work `plan written` is not stopped for the owner: it records the plan, its tasks and an approval entry that says what is wanted was approved, with the words of that yes and the ask as it was shown, and that makes no claim that the owner saw or approved the plan's Meaning; it goes to the build; taken with the owner's words (a plan put to them) it records those; the check of the whole plan against an earlier ask, and its fingerprint, are gone for simple work
- 3.4 `govkit/bin/lib/action.mjs`: a simple plan whose ratings, set firm by the planner, no longer fit the simple path is not recorded this way: it takes the way its ratings give (task 4 for openness low, the ask before the review otherwise); the same holds for simple work raised after its plan was recorded: its approval of what is wanted does not count as an approval of the plan, for the build or for the guard on lowered ratings
- 3.5 `govkit/bin/lib/complete.mjs`: the merge of simple work reads the yes from that approval entry and says in its entry and its report that it was the yes to what is wanted; the report gives the firm ratings
- 3.6 `tests/govkit/hand-packets.test.mjs`: the test "simple work: no planner" becomes the test of the planner's start and first message; the carry-on with no launcher stays
- 3.7 `tests/govkit/action-corrections.test.mjs`: the tests of the simple path through the routes: no second yes; the owner's words taken when given; the refusal for ratings that no longer fit; the refusal for a session weaker than the planner's profile; what the kit names as next after a raise off the simple path says, as the rating command does, that the reviewed plan is put to the owner
- 3.8 `tests/govkit/complete-merge.test.mjs`: the merge on the yes to the item, and the refusal when the ledger holds no yes
- 3.9 `tests/govkit/open.test.mjs`: the tests that pin the tasks in the check and the fingerprint of the whole plan are changed to the new way
- 3.10 `tests/govkit/hold.test.mjs`: the two tests of holding simple work are set up by the new path; the hold command itself is unchanged
Proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` passes
Where: a worker
Profile: normal-planner: it changes what the owner's yes covers, in code shared with larger work

### 4. A plan with no design choice is reviewed before the owner is asked
Realizes: The ratings decide which steps are done; Everything written is checked at least once, and the ledger attests to it; A plan beyond the simple path is reviewed by a fresh reviewer; A change's work is kept on its own branch; A plan is only a draft until the owner approves it; Approved work can be held; An approval is a plain summary
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/target.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/batch3b.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/hold.test.mjs`
Actions: none
- 4.1 `govkit/bin/lib/action.mjs`: for a plan beyond simple with openness low, `plan written` taken before any approval, with the tasks written, needs no owner's words: it moves the plan into the change's folder, commits it and its ledger on the change's branch with no approval entry, and starts the fresh reviewer; for openness middle or high it is refused without the owner's words, as today
- 4.2 `govkit/bin/lib/action.mjs`: while the ledger holds a passed plan review and no approval of the plan (an approval of what is wanted, as simple work has, is not one), the build, the delivery review and the completion are refused with a message that names the ask; the next step named is planning, to put the reviewed plan to the owner; no rating can be lowered; corrections of the review's findings, of the Meaning too, are recorded with no owner, and a fresh reviewer reads them again only when more than half of the plan's meaning was replaced; when openness is raised to middle or high before the ask, the plan is checked again on the two questions of an open problem and the ask opens with the decisions
- 4.3 `govkit/bin/lib/action.mjs`: a check composes the ask on the reviewed plan (task 2.4) from the plan and the ledger's review entries and settled finding lines, and stores what was shown; the route `plan approved`, taken with the owner's words after that check, writes the plan's approval entry and goes to the build; "approve and hold" there holds the build
- 4.4 `govkit/bin/lib/action.mjs`: a withdrawal of a change whose ledger holds no approval removes its branch, folder and drafts, whatever was committed for the review; a change with an approval and commits is kept as today
- 4.5 `govkit/bin/lib/target.mjs`: where a change stands is read rightly for a branch that holds a plan and a review and no approval, so that the commands that need an approved plan refuse and those that plan and review run
- 4.6 `govkit/bin/lib/hand.mjs`: the packet of a plan review, and of a second look at a corrected plan, is made rightly when the ledger holds no approval, and says the plan is not yet approved
- 4.7 `tests/govkit/action-corrections.test.mjs`: the tests named in the Tests section for this way, the refusal for a session weaker than the planner's profile among them, and the unchanged tests of a plan approved before its review still pass
- 4.8 `tests/govkit/batch3b.test.mjs`: the two withdrawal tests
- 4.9 `tests/govkit/hand-rereview.test.mjs`: the packet of a second look at a plan the owner has not approved
Proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/hand-rereview.test.mjs` passes
Where: a worker
Profile: strong-planner: it moves the guards that hold "nothing is built before the owner's yes"

### 5. Work done in place
Realizes: The ratings decide which steps are done; Every path leaves the same trace; Everything written is checked at least once, and the ledger attests to it; The delivery is checked mechanically, then reviewed against the plan; One session owns a piece of work at a time; A change's work is kept on its own branch; The ratings pick each role's profile
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/records/plan-ledger.md`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/deliver.test.mjs`
Actions: none
- 5.1 `govkit/bin/lib/action.mjs`: at the owner's yes to what is wanted for work marked done in place, the change's branch and folder are made with the yes recorded, no planner is started, and the output tells the session to make the edit there and names the closing route
- 5.2 `govkit/bin/lib/deliver.mjs`: the files a change touched are compared with the test for work done in place: none under the requirements folder, each matching the project's list as the default branch held it before the change, at most two, and in the settings file no change to that list, to the project's check or to its publishing setting; the answer names each file that fails and why
- 5.3 `govkit/bin/lib/complete.mjs`: the closing route `done in place` refuses a change that fails that comparison, and an item that holds requirement text, and names the command that takes the mark off and sends the work to a planner as simple work, with the edit put back first; otherwise it runs the look or command named at the first look and the project's check, writes the record (a plan that holds the item, the ratings, the path line and the files changed; an approval entry that says what is wanted was approved, as for simple work; a completion entry with what both checks showed), merges and publishes as the project's policy says, and prints a report that holds the change itself, the results and the cost
- 5.4 `govkit/bin/lib/action.mjs`: the route is offered only for work marked done in place; the path line of such work is written into its plan by the route, and the guard on a plan's rating lines accepts it; a failed check merges nothing and leaves the branch for a correction or for a planner; work whose mark was removed by a raise goes on as simple work with its planner started
- 5.5 `govkit/bin/lib/deliver.mjs`: a fresh session is still due to review a delivery whose task the planning session carried out; work done in place has no delivery review and is not asked for one
- 5.6 `govkit/records/plan-ledger.md`: the completion entry can say that the work was done in place, with the files changed and what the checks showed, and asks for no section that work has not
- 5.7 `tests/govkit/complete-merge.test.mjs`: the tests of the three refusals, of a failing check, and of the merge with its record and report
- 5.8 `tests/govkit/deliver.test.mjs`: the test that the exemption does not reach a task done in the planning session
Proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/deliver.test.mjs` passes
Where: a worker
Profile: normal-planner: a new way to merge, whose refusals stand in for a review

### 6. The planning card and the templates
Realizes: The ratings decide which steps are done; An approval is a plain summary; A rating follows the facts; A plan beyond the simple path is reviewed by a fresh reviewer; A plan is only a draft until the owner approves it; Approved work can be held
Read: `govkit/cards/planning.md`, `govkit/records/plan.md`, `govkit/records/plan-ledger.md`, `govkit/records/governance-ledger.md`, `govkit/rules/ratings.md`, `govkit/docs/placement.md`, `govkit/bin/lib/framework.mjs`, `tests/govkit/render.test.mjs`, `govkit/docs/what-every-record-asks.md`
Actions: none
- 6.1 `govkit/cards/planning.md`: the purpose and the steps say the four ways: the first look may mark work as done in place, by the test and with the look or command that shows it right; the ask about what is wanted is the one ask of simple work and of work done in place; after it, work done in place is edited by the session and closed by its route, and the session stops and says so when the edit outgrows the test
- 6.2 `govkit/cards/planning.md`: the planner of simple work lists the parts, sets the ratings firm, compares its plan with the item (what it says changes, what it lists as not included), writes the tasks and takes `plan written` with no ask; a plan outside the item, or ratings that no longer fit, are put to the owner with the plan's ask before anything is built; the step that wrote the tasks into the one ask is gone
- 6.3 `govkit/cards/planning.md`: for work beyond simple the card prints one of two orders by the plan's openness: ask, then tasks, then review; or tasks, then review, then the ask on the reviewed plan with the route `plan approved`; a decision that needs the owner carries its "Ask" line; a session that can start a planner drafts no plan before the first ask, and where one session writes both an item and its plan the one ask comes where the plan's ask comes on that way; a raise of openness before the ask on a reviewed plan brings the re-check and the decisions; the routes and the notes say the same
- 6.4 `govkit/records/plan.md`: each section says which ways it is due for; the Decisions section names the "Ask" line; the Tasks note says when the tasks are written on each way
- 6.5 `govkit/records/plan-ledger.md`: the approval entry can say that what is wanted was approved and the plan was not put to the owner (simple work and work done in place), or that the plan was approved after its review; its note on what is shown says the ask of each way; the plan-review entry does not assume an approval
- 6.6 `govkit/docs/what-every-record-asks.md`: the changed template text, copied by hand from the three templates
- 6.7 `tests/govkit/render.test.mjs`: the card printed for each way holds that way's steps and no stop of another way
- 6.8 `govkit/records/governance-ledger.md`: the note on what the first ask shows says that it ends with the way the work will go
Proof: `node --test tests/govkit/render.test.mjs` passes
Where: a worker
Profile: strong-architect: it writes the card every planning session acts on, and the trial runs test its wording

### 7. The other cards, the rules and the trace
Realizes: Everything written is checked at least once, and the ledger attests to it; The delivery is checked mechanically, then reviewed against the plan; A plan beyond the simple path is reviewed by a fresh reviewer; One session owns a piece of work at a time; The ratings pick each role's profile; Every path leaves the same trace
Read: `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `govkit/cards/execute.md`, `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/rules/findings.md`, `AGENTS.md`, `govkit/needs.md`, `govkit/trace.md`, `govkit/docs/placement.md`, `tests/govkit/framework.test.mjs`
Actions: none
- 7.1 `govkit/cards/plan-review.md`: the reviewer is told whether the owner has approved the plan yet, and reviews the same things either way
- 7.2 `govkit/cards/delivery-review.md`: the check of simple work reads the result against the item and the planner's tasks and parts, and asks whether the result stayed within what the item says
- 7.3 `govkit/cards/completion.md`: simple work's one yes was given to what is wanted; work done in place does not come here
- 7.4 `govkit/cards/execute.md`: the build of a plan reviewed first starts only after the owner's approval
- 7.5 `govkit/rules/ratings.md`: "Who reviews" and "Who runs on what" say the four ways: who plans, who checks, when the ratings are firm, and where the owner is asked; work done in place is kept apart in words from a task done in the planning session, which the rule already describes
- 7.6 `govkit/rules/always.md`: the rules every session loads say when the kit applies on each way and which session owns the work
- 7.7 `AGENTS.md`: its managed section is made again from the rule, and its own opening lines on simple and other work say the four ways
- 7.8 `govkit/needs.md`: the lines that name the simple ask, its tasks and the merge on the yes at the plan
- 7.9 `govkit/trace.md`: the lines that trace the simple ask's tasks step and the order of approval and review
- 7.10 `govkit/rules/findings.md`: a finding that touches the meaning of a plan the owner has not approved yet is corrected by the planner, and the one ask follows; the count of rounds holds as it does today
Proof: `node --test tests/govkit/framework.test.mjs` passes
Where: a worker
Profile: strong-architect: it writes rules and cards that agents act on

### 8. The documents
Realizes: The ratings decide which steps are done; Every path leaves the same trace
Read: `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/docs/ratings-policy.md`, `govkit/docs/install-and-update.md`, `govkit/design.md`, `README.md`
Actions: none
- 8.1 `govkit/docs/ratings-policy.md`: the point named in the Documentation section
- 8.2 `govkit/docs/action-command.md`: the point named in the Documentation section
- 8.3 `govkit/docs/hand-over.md`: the point named in the Documentation section
- 8.4 `govkit/docs/completion.md`: the point named in the Documentation section
- 8.5 `govkit/docs/install-and-update.md`: the point named in the Documentation section
- 8.6 `govkit/design.md`: the point named in the Documentation section
- 8.7 `README.md`: the point named in the Documentation section
Proof: `node govkit/bin/check-cards.mjs` exits 0
Where: a worker
Profile: strong-architect: it writes the documents' final wording

### 9. Trial runs with a real agent
Realizes: The ratings decide which steps are done; An approval is a plain summary; Everything written is checked at least once, and the ledger attests to it
Read: `tests/scratch-trial/README.md`, `tests/TESTING.md`, `govkit/standards/live-check.md`, `govkit/cards/planning.md`, `govkit/bin/lib/hand.mjs`
Actions: none
- 9.1 (no file): a throwaway project is made outside this repository as the scratch-trial method says, with the kit as this change's branch holds it; each run is one agent session started by this task in a workspace of that project, on the profile that does the work in real use (the intake profile for the session that takes a request, the normal planner for the planner of a small fix, the strong planner for the planner of larger work), at the state its moment begins in; no run starts a reviewer or a worker
- 9.2 `new: govkit/audit/four-ways-trial.md`: before any run, what counts as a pass at each of the six moments, judged from what the agent did and the state it left: (1) for a listed edit the session marks it done in place, edits it itself and closes it; (2) for an edit that needs a third file it stops and says so; (3) its ask for a small fix holds no plan and no tasks; (4) the planner of a small fix records its plan with no ask, and puts a plan made to go outside its item to the owner before anything is built; (5) the planner of work with a design choice asks before the review, with the decisions first; (6) the planner of work beyond simple with none records its plan for review without asking
- 9.3 (no file): the owner's request and each answer are typed into the session as a real reply, and the agent is given no hint that it is a test; for each moment one run to see that it is reached (at most two fixes of the set-up, else stop and report), then three counted runs; at most 24 runs and $60 in all, the counted runs of moment 5 dropped first when the cap is near
- 9.4 `new: govkit/audit/four-ways-trial.md`: for each moment the count n of 3, what each run did, failed runs kept, and the cost of each run and in all; a moment with a failed counted run is a finding for the task that wrote its card text, and its three runs are made once more after the correction; a second failure is a finding for the owner
- 9.5 (no file): every session and the workspace the runs made are closed and the project's folder removed; what could not be removed is listed in the evidence
- 9.6 `tests/TESTING.md`: the trial of the four ways is named in the slow lane with when it is made again (a change to the planning card's steps for a way, or to the routes of that way), that it is narrowed to the ways a change touches, and that a way is retired from it once two changes in a row pass it untouched
- 9.7 `tests/scratch-trial/README.md`: the method of running one moment with the owner's answer typed in, beside the method that is there
Proof: `grep -c "of 3" govkit/audit/four-ways-trial.md` prints 6 or more, and the file's total is within 24 runs and $60
Where: a worker
Profile: strong-planner: it sets up real sessions and judges what they did

### 10. Loose ends in the code and the tests
Realizes: The ratings decide which steps are done; The ratings pick each role's profile; An approval is a plain summary; One session owns a piece of work at a time
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/render.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/cards/planning.md`, `govkit/records/governance-ledger.md`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/framework.test.mjs`, `tests/govkit/record.test.mjs`
Actions: none
- 10.1 `govkit/bin/lib/action.mjs`: simple work whose planner sets ratings that leave the simple path with openness low, before its plan is recorded, has its plan recorded and reviewed without the owner's words, under the yes to its item that the start record holds, and is then asked on the reviewed plan; with openness middle or high it is asked before the review
- 10.2 `govkit/bin/lib/action.mjs`: starting planning again keeps the mark of work done in place, as it keeps the first look and the owner's yes; for simple work the start names the check of the ask about what is wanted as the check before its ask; after the yes to work done in place what is named as next is its closing route; the line that says what the yes to simple work made names the change's branch
- 10.3 `govkit/bin/lib/action.mjs`: for a plan of simple work that is put to the owner (outside its item, or on their word), the check composes the ask on a plan as for other work, and the route records what was shown; the approval draft of what is wanted has a place for each action needing the owner's yes that is known, and the first ask prints what it holds
- 10.4 `govkit/bin/lib/render.mjs`: the line that heads a planner's card is true of each way: it does not say the plan's Meaning is asked now where the way has no such ask
- 10.5 `govkit/bin/lib/level.mjs`: after a first look that makes the work simple and will send it to a planner, the rating command does not hold the calling session to the planner's profile, and says so
- 10.6 `govkit/records/governance-ledger.md`: the approval of what is wanted has the section for the known actions that need a yes, due only when one is known
- 10.7 `tests/govkit/action-intent.test.mjs`: at the yes a weaker session is not stopped for simple work where a planner can be started, and is stopped where it carries on as the planner; the count of the card's steps at the intent stage is the card's
- 10.8 `tests/govkit/action-corrections.test.mjs`: `plan written` is refused for a session weaker than the planner's profile on simple work; the test of 10.1; the test of the composed ask of 10.3
- 10.9 `tests/govkit/framework.test.mjs`: the count of the planning card's steps and its last steps are the card's
- 10.10 `tests/govkit/record.test.mjs`: the card of simple work holds the ask about what is wanted and not the ask on a plan, and names the right check
Proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/framework.test.mjs tests/govkit/record.test.mjs` passes
Where: a worker
Profile: strong-planner: nine small corrections across the routes, each of which a later task or the trial runs rest on

### 11. The delivery review's question for simple work
Realizes: The delivery is checked mechanically, then reviewed against the plan
Read: `govkit/records/plan-ledger.md`, `govkit/cards/delivery-review.md`, `govkit/docs/what-every-record-asks.md`
Actions: none
- 11.1 `govkit/records/plan-ledger.md`: under the delivery review's section for simple work, the criteria ask first whether the result is what the item the owner approved asks for and nothing more, then whether the planner's tasks and listed parts stayed inside that item, then the parts, the ratings and the requirements as now; the heading is unchanged, since the card's Ask line and two tests pin it
- 11.2 `govkit/docs/what-every-record-asks.md`: the copy of that section is brought in line by hand
Proof: `node --test tests/govkit/records.test.mjs tests/govkit/framework.test.mjs` passes
Where: a worker
Profile: strong-architect: it writes the criteria a reviewer judges simple work by

### 12. The session's name after work done in place, and two tests
Realizes: One session owns a piece of work at a time; The ratings decide which steps are done
Read: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/action-intent.test.mjs`, `govkit/docs/completion.md`
Actions: none
- 12.1 `govkit/bin/lib/complete.mjs`: closing work done in place does not rename the calling session as a change's planner that is done; a main session keeps its name
- 12.2 `tests/govkit/complete-merge.test.mjs`: the test of 12.1
- 12.3 `tests/govkit/action-intent.test.mjs`: starting planning again after the first look keeps the mark of work done in place; after the yes to work done in place, what is named as next is its closing route
- 12.4 `govkit/docs/completion.md`: one sentence under "The end of the change's place" says how the session is named after work done in place
Proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/action-intent.test.mjs` passes
Where: a worker
Profile: normal-planner: one guard in the merge and three tests

### 13. What the trial runs found
Realizes: The ratings decide which steps are done; The ratings pick each role's profile; One session owns a piece of work at a time
Read: `govkit/audit/four-ways-trial.md`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/cards/planning.md`, `govkit/docs/action-command.md`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/models.test.mjs`
Actions: none
- 13.1 `govkit/bin/lib/action.mjs`: for work marked done in place, the check before the ask and the text after the owner's yes name one route to take at a yes, the one that opens the change for the edit, and name the holding route only for an owner who says to hold; a yes recorded on a holding route, or with `govkit open`, leaves the mark in place, and what is named as next is the edit and its closing route, with no second ask
- 13.2 `govkit/bin/lib/action.mjs`: the profile line a start of planning prints measures the session against the profile its work calls for: for a planner the kit started, the profile it was started on (the normal planner for simple work and wherever the ratings give it); only a session that takes in a request is measured against the intake profile; a planner on the profile the kit chose is told it is on the right one, and the refusal of `plan written` for a weaker session uses the same measure
- 13.3 `govkit/bin/lib/action.mjs`: `plan written --check` refuses whatever `plan written` would refuse for want of the owner's words or of the right profile
- 13.4 `govkit/bin/lib/complete.mjs`: the refusal of the closing route for an edit outside the two files or the list says to put the edit back, take the mark off with the command it names and let the planner take the work, and that the owner is not asked to widen the edit
- 13.5 `govkit/cards/planning.md`: the steps of work done in place say which route records the yes, in the words 13.1 prints; the step for a third file or a file off the list says to put the edit back and take the mark off, and not to ask the owner to widen it; the step on the profile says a planner the kit started on its profile does not ask about its model; a rating is not lowered to fit a way
- 13.6 `tests/govkit/action-intent.test.mjs`: a yes held on marked work keeps the mark and names the edit as next; the text at the yes names the one route
- 13.7 `tests/govkit/action-corrections.test.mjs`: a planner started on the normal planner for simple work, and for work beyond simple whose ratings give that profile, is not told it is weaker and records its plan; the check refuses what the route refuses
- 13.8 `govkit/docs/action-command.md`: the paragraph on the profile line and the one on the yes to work done in place are brought in line
Proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/models.test.mjs tests/govkit/render.test.mjs tests/govkit/framework.test.mjs` passes
Where: a worker
Profile: strong-architect: it rewrites the card steps and the fixed lines that real sessions misread in the trial

### 14. The second round of trial runs
Realizes: The ratings decide which steps are done; An approval is a plain summary; Everything written is checked at least once, and the ledger attests to it
Read: `govkit/audit/four-ways-trial.md`, `tests/scratch-trial/README.md`, `tests/TESTING.md`, `govkit/standards/live-check.md`, `govkit/cards/planning.md`
Actions: none
- 14.1 (no file): as task 9.1 and 9.3, with the kit as the change's folder holds it after task 13, and each planner on the profile the kit itself starts it on; the moments run are 1, 2, 4a, 5 and 6, three counted runs each and at most one run to reach a moment the first round did not reach; at most 20 runs and $15 in all, by the owner's word of 2026-12-09; the counted runs of moment 5 are dropped first when a cap is near
- 14.2 `govkit/audit/four-ways-trial.md`: a section "Second round" with, for each moment run, the count n of 3, what each run did, failed runs kept, the cost of each run and in all; the first round's results stay as they are; a moment that fails again is an open finding for the owner
- 14.3 (no file): every session and workspace the runs made are closed, the sessions the kit started inside a run among them, and the project's folder removed; what could not be removed is listed in the evidence
Proof: `grep -c "of 3" govkit/audit/four-ways-trial.md` prints 11 or more, and the second round's total is within 20 runs and $15
Where: a worker
Profile: strong-planner: it sets up real sessions and judges what they did

### 15. The yes to an item covers a plan only inside the item
Realizes: The ratings decide which steps are done; An approval is a plain summary
Read: `govkit/bin/lib/action.mjs`, `govkit/cards/planning.md`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/check-route.test.mjs`, `govkit/audit/four-ways-trial.md`
Actions: none
- 15.1 `govkit/bin/lib/action.mjs`: the line the check before `plan written` prints for simple work says that the owner's yes to what is wanted covers the plan only while the plan stays within the item, names the comparison the planner makes (the card's step `compare-with-item`), and says that a plan which goes outside the item is put to the owner with their words before anything is built; it no longer says "no ask; take the route" without that condition
- 15.2 `govkit/cards/planning.md`: the step `write-simple-tasks` has the planner take the route with no ask only after its own comparison with the item found the plan inside it, whatever the check's line says
- 15.3 `tests/govkit/action-corrections.test.mjs`: the check's line for simple work holds the condition and the way out; a test in `tests/govkit/check-route.test.mjs` that pins the old line is put right
Proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/check-route.test.mjs tests/govkit/framework.test.mjs` passes
Where: a worker
Profile: strong-architect: it writes a fixed line and a card step that a real session misread in the trial
