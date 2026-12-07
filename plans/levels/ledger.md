# Plan ledger: levels

---

entry: 1
kind: approval
record: plan-ledger
plan: levels
action: planning
route: plan written
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: First look is an educated guess based on the human intent and the context of the repo and history and follow Ups. The userntitnent is often highly surmisable. Appprve
base: fd81684ec
summary: Every piece of work carries three ratings: risk, openness and reach, each low, middle or high, each with one line of reason. They take the place of the review l
approved: meaning
checked: 2026-12-07T05:20:54.884Z
recorded: 2026-12-07T05:23:28.146Z

## Approved
The Meaning part of plans/levels/plan.md as checked (fingerprint 6fde057e2426).
## Shown to the owner
### How it will be built

- Every piece of work carries three ratings: risk, openness and reach, each low, middle or high, each with one line of reason. They take the place of the review level.
- The first look is an educated guess, made when planning starts from your intent and from what the repository, its history and its follow-ups show, and told to you in one line. At the ask the ratings are firm and shown with their reasons and a line "After your yes: …". After your yes an agent can only raise a rating, with a reason; only your words lower one.
- One rule turns the ratings into everything else: which path the work takes, whether its plan is reviewed, which questions that review asks, how far research goes, which sections a plan must hold, and who checks the result.
- Simple work (risk low, openness low, reach low or middle) is asked once. The ask shows what is wanted, the exact text of any requirement it changes, the parts affected, the tasks and the ratings. Then it is built by a worker you can see, checked, merged on that same yes, and you get a report. No plan review and no second ask. This replaces direct work.
- All other work goes as today: you approve what is wanted and the plan, a fresh reviewer reviews the plan, you accept at the end. The planner no longer reviews its own plan: that lightest level goes.
- On an open problem (openness middle or high) the reviewer is also asked whether the research is enough and whether a better way exists. When risk is high, a fresh session checks the result.
- Every plan, on either path, lists the parts of the repository the work affects and the evidence of the project's own that was read. Reach is rated from that list, and a task may not touch a file outside it.
- An agent is shown only the steps and the record sections the ratings call for, so what it is given for simple work is visibly shorter.
- Simple work stops for you in three cases only: a rating rises so that it no longer fits (its plan is then reviewed before more is built, and you accept at the end), a finding cannot be settled within what you approved, or it would make untrue a requirement its plan did not name.
- The texts that speak of direct work or of the three review levels are rewritten, and one live trial with a real agent on a scratch project shows the simple path working (four runs, at most 20 dollars).
- Left out: which model each role runs on (the next change), a review before your approval, and wanted items folded into the plan for work beyond the simple path.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The three ratings | `govkit/records/plan.md` (the lines above the first section), `govkit/bin/lib/plan.mjs` | Three lines, Risk, Openness and Reach, each a rating and a reason, replace the Review and Why lines. A plan that still holds a Review line is read as before. Exists as the level; changed. |
| What follows from the ratings | new: one function in `govkit/bin/lib/plan.mjs`, asked by every command below | From three ratings it gives: the path, whether a plan review is due, the review's questions, how far research goes, the plan's required sections, whether a fresh session checks the delivery, and the "After your yes" line. Missing today: the level is read in about 30 places. |
| Setting a rating | `govkit/bin/lib/level.mjs`, `govkit/bin/govkit.mjs` | `govkit level` sets one rating with a reason. Before the yes it writes to the drafts; after it, an agent may only raise, and the owner's words set any rating or name the simple path. Exists for the level, on an open change only; changed. |
| The first look | `govkit/bin/lib/action.mjs` (start of planning), `govkit/cards/planning.md` | The start of planning asks for the three first-guess ratings and prints the one line to tell the owner; no draft is made before they are given. Missing. |
| Parts affected | `govkit/records/plan.md`, `govkit/bin/lib/plan.mjs` | A required section on every path: each part with what changes there, and the project's own evidence that was read. The check refuses a task that names a file outside it. Missing ("What changes where" is optional and stays, for other work only). |
| The simple plan | `govkit/records/plan.md`, `govkit/bin/lib/action.mjs` (draft, open), `govkit/bin/lib/record-cmd.mjs` | A plan drafted with no item opens with "What is wanted" (why, what changes, you will see, not included, and requirement blocks in an item's form), then Parts affected, then the tasks. Missing. |
| A condition on a step or a section | `govkit/bin/lib/framework.mjs` (a `When:` line on a step), `govkit/bin/lib/render.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/inputs.mjs` | A step says when it is due, in fixed words the function reads; a review question's section follows its step; the plan's sections follow the function. The card, the draft and the completeness check all show and ask only what is due. Exists for stages and for the level (by a step's name); changed to one mechanism. |
| The ask | `govkit/bin/lib/plan.mjs` (what the owner is shown), `govkit/records/plan-ledger.md` (approval) | The plan ask shows the three ratings with their reasons and "After your yes: …" where it showed the level. A new ask for simple work. The acceptance ask and the report name the ratings and any raise. Exists; changed. |
| The simple path's routes | `govkit/bin/lib/action.mjs` (route, next, the reviewed-plan guards), `govkit/bin/lib/deliver.mjs` | On the simple path `plan written` goes to execute, and execute, the delivery check and completion rest on that commit where they rest today on a passed plan review. Once a rating leaves the simple path they need a passed review again. Missing. |
| The plan review | `govkit/cards/plan-review.md`, `govkit/records/plan-ledger.md`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs` | Always by a fresh reviewer at the first review. Six questions, two of them new (are all affected parts listed; are the ratings right); the two on research and a better way only when openness is middle or high. Exists; changed. |
| The delivery review | `govkit/cards/delivery-review.md`, `govkit/bin/lib/deliver.mjs` | A fresh session also when risk is high. On the simple path one question replaces two: does the result stay within its listed parts, its ratings and every requirement the plan did not name. Exists; changed. |
| Completion | `govkit/cards/completion.md`, `govkit/bin/lib/complete.mjs` | On the simple path the acceptance step is not due: the route merges on the recorded yes, applies the plan's requirement text as it does an item's, and prints the report. Exists for items with an acceptance; changed. |
| Research | `govkit/rules/research.md`, `govkit/cards/planning.md`, `govkit/bin/lib/inputs.mjs` | The start of planning says how far research goes; the research steps are not due on the simple path. Exists by the level; changed. |
| The rule on rating work | `govkit/rules/independent-review.md` becomes `govkit/rules/ratings.md` | How each factor is rated and its floors, who rates, how a rating is raised and lowered, who reviews, what independent means. It holds the criteria two actions share; what follows from a rating is the command's. Exists as the level rule; rewritten. |
| When the kit applies | `govkit/rules/always.md` rule 4, and the block generated from it in `AGENTS.md` | All directed work is rated and goes through the kit; "directly" goes. Exists; rewritten. |
| This repository's own rules | `AGENTS.md` ("Direct work", the two ways to work) | One way to work; the simple path is named. Exists; rewritten. |
| The other texts | `govkit/cards/execute.md`, `govkit/cards/worker.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/records/README.md`, `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/docs/what-every-record-asks.md`, `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `README.md` | Each sentence about the levels or direct work says what is true now. Exists; changed. |

### Simpler alternatives considered

- Keep direct work outside the kit and give ratings to governed work only: rejected, because direct work would still leave no record and run out of your sight, which is the first thing the item is for.
- Keep the three review levels and pick one from the ratings: rejected, because one word cannot say apart the review's questions, the research, the sections and who checks the result, and the lightest level (the planner reviewing its own plan) found nothing on our own record.
- A second, short card and record for simple work: rejected, because two sets of text would have to be kept true; a condition on the steps of the one set gives the same short result.

### Risks and assumptions

- Assumes: the command can send a route to a target other than the one its card names (checked: the route `corrected` already does, in the route code)
- Assumes: a plan review can be started when it is not the next action, so a raised rating can bring one in (checked: the start of an action lets planning and both reviews through)
- Assumes: a worker can be handed the tasks of a plan with no item (checked: the hand-over writes "Items: none" in the packet)
- Assumes: the code that applies an item's requirement blocks can apply the same blocks read from a plan (checked: read in the code, which takes the changes by capability and requirement number; not run)
- Assumes: the whole plan can be checked before the change is open, where today the tasks are written after it (checked: read in the code, where the check of the tasks reads the repository's files, which exist before the branch; not run)
- Assumes: this change itself is governed to its end by the kit as it is on the main branch today, so its own plan needs no ratings (checked: the kit's launcher runs the committed kit)
- Assumes: no project holds an open change at the old level check whose review has not passed; if one does, it gets a fresh review, which costs a few dollars and loses nothing (not checked)
- Risk: work is rated low when it is not, and so skips the plan review and your acceptance → the ask shows the ratings and their reasons before anything is built; the rule gives floors for a weakened guard and for harm that cannot be undone; the check of the result asks whether it stayed within its ratings and listed parts; a changed file outside the list sends the check to a fresh session; you get a report; and a merge can be reverted.
- Risk: an agent rates low to save effort → the rule says cost alone never lowers a rating; after your yes it cannot lower one at all; on reviewed work the reviewer judges the ratings.
- Risk: a condition hides a step that was due → every condition is read by the one function, which is tested for every combination of ratings, and a card is printed with a line saying which steps were left out and why.
- Risk: the guards that today rest on a passed plan review are loosened by mistake for reviewed work → the simple path's anchor is used only while the plan's ratings, as committed, are on the simple path; the tests of today's order stay and must pass unchanged.
- Risk: the change breaks the kit for this repository once merged → the full check runs on the merged code before the merge, and the kit can be run as it was at an earlier commit while a repair is made.
- Risk: agents in projects go on doing "direct work" from their old rules → a project's update replaces the rules block with the kit's files; until then the old kit and its rules stay consistent with each other.

How it is reviewed: by a fresh reviewer, who also looks for a simpler or better way and for what would make it fail. Why: by the ratings this change builds, the work is high on openness and on reach and at least middle on risk: how the ratings, the simple path and the conditions on steps are built had several workable shapes; it touches the cards, the record templates, the rules and about a dozen commands that depend on each other; and it removes a review and an ask for simple work, which weakens two guards, in every project at its next update.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)
- the-delivery-check-lists-as-unplanned-th-20261206 · The delivery check lists as unplanned the files a merge of main brought into the change (open when the Meaning was checked)
- research-entries-are-numbered-when-writt-20261206 · Research entries are numbered when written, so two changes drafting at once can take each other's numbers before a plan cites them (open when the Meaning was checked)
- completion-s-not-accepted-route-refuses-20261206 · Completion's not-accepted route refuses the owner's reasons written as [open], as its own card asks, and findings refuses an owner decision (open when the Meaning was checked)
- after-a-delivery-finding-adding-a-task-r-20261206 · After a delivery finding, adding a task refuses the route 'delivery corrected' with advice that sends the planner in a circle (open when the Meaning was checked)
- a-research-report-does-not-close-the-que-20261206 · A research report does not close the questions it answers, and a packet can carry the question without its report (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)
