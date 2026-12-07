# Plan: levels

Items: work-is-rated
Review: challenge
Why: by the ratings this change builds, the work is high on openness and on reach and at least middle on risk: how the ratings, the simple path and the conditions on steps are built had several workable shapes; it touches the cards, the record templates, the rules and about a dozen commands that depend on each other; and it removes a review and an ask for simple work, which weakens two guards, in every project at its next update.

## Executive summary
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

## What changes where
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

## Simpler alternatives considered
- Keep direct work outside the kit and give ratings to governed work only: rejected, because direct work would still leave no record and run out of your sight, which is the first thing the item is for.
- Keep the three review levels and pick one from the ratings: rejected, because one word cannot say apart the review's questions, the research, the sections and who checks the result, and the lightest level (the planner reviewing its own plan) found nothing on our own record.
- A second, short card and record for simple work: rejected, because two sets of text would have to be kept true; a condition on the steps of the one set gives the same short result.

## Decisions
### Where the ratings live
- **Choice:** Three lines at the top of the plan, `Risk:`, `Openness:` and `Reach:`, each a rating, a dot and one line of reason. They are not part of the Meaning the approval compares, so a raise after the yes leaves the approval standing; the ask's own text, which holds them, is what the yes covers.
- **Why:** It is where the level sits today, so every reader of the level has one place to change.
- **Rejected:** A record of their own: one more file for three lines.

### One function says what follows
- **Choice:** One function takes the ratings and returns the path, whether a plan review is due, the review's questions, how far research goes, the plan's sections, whether a fresh session checks the delivery, and the "After your yes" line. Every command asks it; none reads a rating itself.
- **Why:** The level is read in about 30 places today; one function can be tested for all 27 combinations.
- **Rejected:** Reading the ratings where each is used: the rule would be written many times over.

### Setting a rating
- **Choice:** `govkit level` takes the change, a factor, a rating and either a reason or the owner's words. Before the yes it writes to the drafts and the planner may set any rating. After the yes it works as it does for the level today: an agent's lower is refused, a raise is committed on its own with its reason, and the owner's words set any rating. The owner naming the simple path is the same command: each rating above what the path allows is set to that limit, with their words and the rating it had.
- **Why:** The command, its refusal and its commit exist; no new command is needed.
- **Rejected:** A separate "path" line the owner sets: a second thing that decides the path beside the ratings.

### The first look
- **Choice:** When planning starts, the command asks for the three ratings as a first guess and keeps them with the drafts. It prints the one line to tell the owner, and makes no item or plan draft before they are given. A plan draft starts with them, marked "first guess"; the check before the ask refuses a rating still so marked, or a plan whose parts affected are not listed.
- **Why:** The first look decides which steps the agent is shown, so it must exist before the first draft; the mark makes the firm rating a deliberate act.
- **Rejected:** Asking for the first look only on the card: nothing would hold the agent to it.

### A plan from before the ratings
- **Choice:** A plan with a Review line and no ratings is read by its level: it is on the reviewed path, a challenge asks every question, and it needs none of the new sections. A plan at the old level check whose review has not passed is reviewed by a fresh reviewer. Its level cannot be changed any more.
- **Why:** Finished plans must stay readable, and an open change in a project must go on after its update, with no less review than it had.
- **Rejected:** Rewriting old plans to ratings: it would change text the owner approved.

### How a step or a section is due
- **Choice:** A step on a card may carry a `When:` line from a short fixed list (the simple path, beyond the simple path, openness middle or high, the plan names an item, the plan holds requirement text). The card, the review's sections and the completeness check use it. The plan's sections come from the function. The names of the plan-review steps no longer carry a level. A route decided only by steps that are not due does not exist for that work, which is how the acceptance stop goes on the simple path.
- **Why:** Three mechanisms hide a step or a section today; this is one, and it reads the same rule as everything else.
- **Rejected:** Free prose conditions: a command cannot read them.

### The simple plan
- **Choice:** A plan drafted with no item. Its first section, "What is wanted", has an item's top (why, what changes, you will see, not included) and, when a requirement changes, the same blocks an item uses. Then Parts affected, then the tasks. It has no section for alternatives, decisions, risks, scenarios, research, tests or documents; a test or a document it needs is a step of a task. A plan with no item whose ratings are beyond the simple path is refused before the ask and told to go through an item.
- **Why:** The owner asked for the simplest record: the affected paths and the tasks. An item's own form lets the same code read and apply the requirement text.
- **Rejected:** A wanted item for simple work too: a second record and a second approval entry for one ask.

### Parts affected
- **Choice:** One bullet for each part: its path, what changes there, and what uses it. A last bullet names the project's own evidence that was read, or says none bears on the work. The check needs at least one existing path, refuses a task step whose file lies outside the listed parts, and the delivery check already flags a changed file the plan did not name.
- **Why:** On our own record the mistakes sat in parts the plan did not name; a list a command can compare with the tasks is the cheapest guard.
- **Rejected:** Making "What changes where" required in its place: that table is what the owner corrects, often a schema or an outline, and a full list of paths would crowd the ask for larger work.

### The simple path through the routes
- **Choice:** The check runs on the whole plan, tasks included, and fingerprints all of it. `open` makes the branch on the yes. `plan written` commits the plan and its approval and goes to execute. Execute, the delivery check and completion take that commit as the plan they rest on. The delivery review goes to completion, whose route merges with the yes already recorded when the review passed with no open finding and the project's check passes.
- **Why:** Each piece exists: the command already names the target of a corrected plan itself, already carries the yes from `open` into the first route, and already hands a plan with no item to a worker.
- **Rejected:** A new command that runs the whole path: it would repeat what five routes check.

### The end of simple work
- **Choice:** The route prints the report: what was done, what the check found, the ratings and any raise, the requirement text applied, the cost, and any follow-up the work offered. Offered follow-ups do not hold the merge; the next ask for what is wanted puts them to the owner, as it does today for work with no open plan.
- **Why:** The item gives simple work one ask; a stop for follow-ups would be a second.
- **Rejected:** Keeping follow-ups without asking: only the owner keeps or drops one.

### A rating rises off the simple path
- **Choice:** The raise is committed, the command names the plan review as next, and execute refuses until it has passed. From then on the work is on the reviewed path: a fresh reviewer, and your acceptance at the end. The plan keeps the sections you approved; the reviewer says what is missing, and a finding that changes what you approved comes back to you.
- **Why:** The steps the higher rating calls for are done before more is built, and nothing you approved is rewritten without you.
- **Rejected:** Making the planner add the missing sections first: it would change an approved plan with no approval.

### Something simple work cannot settle
- **Choice:** A finding that needs more than was approved, or a requirement made untrue that the plan did not name, goes the way a changed Meaning goes today: back to planning, the plan is changed (the requirement's edit is added to "What is wanted"), and the route needs the owner's words on a new ask.
- **Why:** The stop exists and already refuses to go on without the owner.
- **Rejected:** A special stop for simple work: a second way to ask the same thing.

### How far research goes
- **Choice:** The start of planning says it in one line, from the lower of openness and risk: nothing beyond the repository, a short look for established practice, or alternatives compared and new evidence. Where it is more than nothing, the plan must cite a research entry. The research steps are not shown on the simple path.
- **Why:** It tells the agent before it starts, and one check holds it.
- **Rejected:** Judging the research only at the plan review: too late to save the cost.

### Who reviews
- **Choice:** The first review of a plan is always by a fresh reviewer. The delivery is reviewed by a fresh session when risk is high, besides today's three reasons.
- **Why:** The item says so, and the planner's own check of its plan goes with simple work having no plan review at all.
- **Rejected:** Keeping an in-context plan review for middle ratings: on our record it found nothing a fresh one did not.

### The rule is renamed
- **Choice:** The rule on the review level becomes the rule `ratings`, and the cards cite it by that name.
- **Why:** An agent told to read "independent review" to learn how to rate work would not look there.
- **Rejected:** Keeping the old name: cheaper by a few lines and misleading from then on.

### One live trial
- **Choice:** One task runs a real agent, with a request as the owner would write it, through the simple path on a scratch project using the changed kit: one run to see that it reaches the ask, then three counted runs, judged from what the agent did. At most 20 dollars in all.
- **Why:** This change rewrites the text agents act on at the very start of work; tests of the commands cannot show that an agent rates, asks once and stops where it should.
- **Rejected:** Trusting the tests alone, or trying it first on real work after the merge.

## Risks and assumptions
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

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| work-is-rated | Work is rated for risk, openness and reach | Risk | The rule on rating work asks the three questions (can it be undone, would a mistake show at once, how much do the objectives stand to gain or lose) and takes the worst answer; the plan asks for the reason on its risk line | proof |
| work-is-rated | Work is rated for risk, openness and reach | A check or a guard is weakened | The rule gives the floor: work that weakens or removes a check or a guard is rated at least middle for risk | proof |
| work-is-rated | Work is rated for risk, openness and reach | Harm that cannot be undone or falls outside the project | The rule gives the floor: work that cannot be undone, or whose mistake would reach other people, other projects, live data, money or anything published, is rated high for risk | proof |
| work-is-rated | Work is rated for risk, openness and reach | Openness | The rule rates openness for the problem as you brought it, and says that choosing an answer does not lower it | proof |
| work-is-rated | Work is rated for risk, openness and reach | Reach | Reach is rated from the plan's list of parts affected, counting parts in use that depend on each other; removing what nothing uses adds none | proof |
| work-is-rated | Work is rated for risk, openness and reach | A requirement change | Work that changes a requirement carries the same three ratings as any other work, and can take the simple path when they allow it | proof |
| work-is-rated | Work is rated for risk, openness and reach | Who rates | The planning steps ask the planning session for the ratings; nothing a worker is given asks it to rate | proof |
| work-is-rated | A rating follows the facts | The first look | When planning starts for a request you are told the three ratings in one line, marked as a first guess, before anything is drafted | owner |
| work-is-rated | A rating follows the facts | At the ask | The ask shows the three ratings, a line of reason for each, and "After your yes: …"; no ask is made while a rating is still a first guess or the parts affected are not listed | owner |
| work-is-rated | A rating follows the facts | A new fact | After your yes an agent can raise a rating with a reason; what the higher rating calls for is due before the work goes on, and the next ask or report names the raise | proof |
| work-is-rated | A rating follows the facts | A rating that looks too high | An agent that tries to lower a rating after your yes is refused and told to ask you; the rating stays | proof |
| work-is-rated | A rating follows the facts | Cost alone | The rule says a rating is never lowered because the work would be cheaper, and after your yes an agent cannot lower one for any reason | proof |
| work-is-rated | A rating follows the facts | The owner sets a rating | A rating you change is changed at once, your words stand on its line, and what you approved is not asked again | proof |
| work-is-rated | The ratings decide which steps are done | Simple work | A small piece of work rated low, low and low or middle runs on one ask: no plan review, a check of the result, a report at the end | owner |
| work-is-rated | The ratings decide which steps are done | Other work | Work rated higher on any factor goes as today: you approve what is wanted and the plan, a fresh reviewer reviews it before any task is carried out, and you accept at the end | proof |
| work-is-rated | The ratings decide which steps are done | Nothing is built before a yes | On either path only drafts exist before your yes, and a no removes them | proof |
| work-is-rated | The ratings decide which steps are done | Research beyond the repository | At the start of planning the agent is told how far research goes, by the lower of openness and risk: nothing beyond the repository, a short look for established practice, or alternatives compared and new evidence | proof |
| work-is-rated | The ratings decide which steps are done | A rating rises on the simple path | When a raise takes simple work off the simple path, building is refused until a fresh reviewer has passed the plan, you are told, and you are asked to accept at the end | proof |
| work-is-rated | Every path leaves the same trace | The record of simple work | The whole record of simple work is its plan (what is wanted, any requirement text, the parts affected, the tasks, the ratings), the evidence, the check of the result and the cost | proof |
| work-is-rated | Every path leaves the same trace | A step that is not due | The steps and drafts an agent is given for simple work are visibly fewer and shorter than for other work, with nothing on research, alternatives or a plan review | owner |
| work-is-rated | Every path leaves the same trace | What a record must hold | A draft is complete when every section its ratings call for is answered; no other section is shown or asked for | proof |
| work-is-rated | Every path leaves the same trace | A worker on the simple path | A task of simple work goes to a worker started through the kit: you can see its session, named by its role, and its cost is in the report | owner |
| work-is-rated | All work the owner directs goes through the kit | Work that changes what the project must do | Unchanged: a request that changes requirements, behaviour, architecture, policies or workflow rules begins with planning | proof |
| work-is-rated | All work the owner directs goes through the kit | The owner names the path | When you say a piece of work takes the simple path, it does: your words stand with its ratings, and work outside the parts you approved stops for you | proof |
| work-is-rated | All work the owner directs goes through the kit | Simple work would make a requirement untrue | When simple work would make untrue a requirement its plan did not name, nothing is merged; you are shown the edit to that requirement and asked | proof |
| work-is-rated | All work the owner directs goes through the kit | Urgency or small size | The always-on rules say that urgent or small work is still rated and that neither lowers a rating; they no longer speak of doing work directly | proof |
| work-is-rated | All work the owner directs goes through the kit | No direction from the owner | Unchanged: with no direction from you a session writes nothing | proof |
| work-is-rated | Everything written is checked at least once, and the ledger attests to it | A plan is written | For work beyond the simple path no task can be started until the plan's review is recorded as passed | proof |
| work-is-rated | Everything written is checked at least once, and the ledger attests to it | A delivery is made | On either path the check of the result is recorded before you are asked to accept, or on the simple path before the merge | proof |
| work-is-rated | Everything written is checked at least once, and the ledger attests to it | Tasks on the simple path | Simple work has no review of its tasks: you see them in the one ask, and the check of the result reads it against them | proof |
| work-is-rated | Everything written is checked at least once, and the ledger attests to it | A correction after a review | Unchanged: a correction that leaves the meaning as approved is written on the finding's line and read by the next check of the result | proof |
| work-is-rated | Everything written is checked at least once, and the ledger attests to it | A correction that replaces most of the plan | Unchanged: a plan with over half its meaning replaced is new and reviewed as a first review | proof |
| work-is-rated | Everything written is checked at least once, and the ledger attests to it | A correction that changes most of the delivery | Unchanged: a correction that changes over half the delivered lines is reviewed as for the first time | proof |
| work-is-rated | A plan beyond the simple path is reviewed by a fresh reviewer | What every plan review reads | Unchanged: the reviewer reads the requirements, the items, the research, the meaning and the tasks together; for simple work that left the simple path it reads what is wanted from the plan itself | proof |
| work-is-rated | A plan beyond the simple path is reviewed by a fresh reviewer | What the review judges | Every plan review is by a fresh reviewer and answers the same questions, two of them new: does the plan list every part the work affects, and are the ratings right | proof |
| work-is-rated | A plan beyond the simple path is reviewed by a fresh reviewer | An open problem | The reviewer is asked whether the research is enough and whether a better way exists only when openness is middle or high | proof |
| work-is-rated | A plan beyond the simple path is reviewed by a fresh reviewer | A revised meaning | Unchanged: the planner checks a revision you approved against the findings that caused it, and a fresh reviewer returns only in the three cases named | proof |
| work-is-rated | A plan beyond the simple path is reviewed by a fresh reviewer | The ask for a revised meaning | Unchanged: the ask for a revision says whether a new fresh review follows, and you can change that with a word | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | The mechanical check | Unchanged: a command runs each proof once, compares the changed files with the plan and runs the project's check; for simple work it starts from the plan as you approved it | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | A proof that fails | Unchanged: a failed proof is named against its task and becomes a finding | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | A proof or a check that runs long | Unchanged: a long run is left to finish, timed and offered as a follow-up | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | One check at a time | Unchanged: the project's check waits its turn | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | A worker's account of a proof | Unchanged: the command's own run is the proof of record | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | A correction is checked again | Unchanged: only the corrected tasks' proofs are run again | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | The project's check runs once | Unchanged: a passed check is not run again on the same code, also at the merge of simple work | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | Who reviews the delivery | A fresh session reviews the result when risk is rated high, as well as for today's three reasons | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | A reviewed delivery is corrected | Unchanged: after a fresh review the planning session checks only what changed since | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | What the review judges | Unchanged: each task as planned, nothing unplanned, the planned tests and documents, each scenario shown; simple work is asked only the questions its plan has an answer for | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | The owner overrides who reviews | Unchanged: your word on who reviews is done and recorded | proof |
| work-is-rated | Research is in proportion to the task | The parts affected | Every plan lists the parts the work affects before its tasks are written; a plan without the list is refused, and so is a task that touches a file outside it | proof |
| work-is-rated | Research is in proportion to the task | Evidence the project holds | The list of parts affected says which of the project's own evidence was read (logs, measurements, check results, records), or that none bears on the work | proof |
| work-is-rated | Research is in proportion to the task | Simple work | Simple work records no research beyond its list of parts affected and what was read | proof |
| work-is-rated | Research is in proportion to the task | Beyond the repository | When the ratings call for it, the plan must rest on a research entry, which reports the established practice or the options found, with sources, and what each new piece of evidence showed | proof |
| work-is-rated | An approval is a plain summary | An intent to approve | Unchanged: the ask for what is wanted is composed from the items as today | proof |
| work-is-rated | An approval is a plain summary | A new capability | Unchanged: a new capability is explained once, before the items | proof |
| work-is-rated | An approval is a plain summary | A meaning to approve | The ask for a plan shows the three ratings with a line of reason each and what follows after your yes, where it showed the review level | owner |
| work-is-rated | An approval is a plain summary | One small item with its plan | Unchanged: the item comes first, then how it will be built, now with the ratings, then what a yes does, once | proof |
| work-is-rated | An approval is a plain summary | Simple work to approve | The one ask for simple work shows what is wanted, the exact text of any requirement it changes, the parts affected, the tasks and the three ratings, and ends with what a yes does | owner |
| work-is-rated | An approval is a plain summary | No record names in the ask | Unchanged: no file or section names in an ask, the new one for simple work included | proof |
| work-is-rated | An approval is a plain summary | A summary written by hand | Unchanged: the command's composed text replaces anything written by hand, the ratings and "After your yes" included | proof |
| work-is-rated | An approval is a plain summary | The full text is not shown | Unchanged: the summary is recorded with the approval and you may ask for the full text | proof |
| work-is-rated | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | Simple work | From request to merge, simple work asks you once, before anything is built, and gives you a report at the end | proof |
| work-is-rated | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | A change with nothing unusual | Unchanged: work beyond the simple path asks you at three points, or two for one small item with its plan | proof |
| work-is-rated | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | What is wanted is worked out in conversation | Unchanged: what is wanted is talked through and approved once | proof |
| work-is-rated | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | Several things to ask in one action | Unchanged: all of an action's asks come in one stop | proof |
| work-is-rated | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | A question the agent can settle | Unchanged: you are not asked what the repository answers | proof |
| work-is-rated | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | A question only the owner can answer | Unchanged: the agent stops and asks that one question | proof |
| work-is-rated | A change reaches the default branch only on the owner's yes | The owner accepts | Unchanged: an accepted change is merged only if the project's check passed on the code being merged | proof |
| work-is-rated | A change reaches the default branch only on the owner's yes | A change is withdrawn | Unchanged: a withdrawn change's drafts and unused branch are removed and your words recorded | proof |
| work-is-rated | A change reaches the default branch only on the owner's yes | Simple work is finished | Simple work whose check left no open finding is merged on your one yes, its requirement text is in the capability exactly as you approved it, and you get a report of what was done, what the check found and what it cost | owner |
| work-is-rated | A change reaches the default branch only on the owner's yes | Simple work with a finding left | With a finding the agent cannot settle within what you approved, nothing is merged and you are asked | proof |

## Not included
- Which model each role runs on: the item `profiles-follow-the-ratings`, planned as its own change after this one. Nothing is built for it here.
- A review of the plan before your approval: you approve first, as today.
- Wanted items folded into the plan for work beyond the simple path: kept as a follow-up. Such work still needs its item.
- A yes for particular risky actions, and work whose result a person reads or uses: each kept as its own follow-up.
- Rewriting finished plans, or open ones in projects, to ratings: they are read as they are.
- A setting for where the simple path ends or for any threshold: the rule is fixed.
- The open follow-up on the meaning-stage steps printing only after a change is open: simple work prints all its steps at once, but for other work the two stages stay as they are and the follow-up stays open.

## Research relied on
- `#18`: outside practice and our own thirteen pieces of work support three factors in three tiers; mistakes sat where parts meet and in parts the plan did not name, a fresh plan review earned its cost only on wider work, and the direct batches were cheap to correct.
- `#20`: where the review level is set, stored, read and acted on, which guards rest on a passed plan review, and what the simple path can reuse; each surface the plan relies on was read again in the code.

## Tasks

The tasks are handed one at a time, in order: most of them change `govkit/bin/lib/plan.mjs` or `govkit/bin/lib/action.mjs`, and each builds on the one before. Tasks 1 to 10 are code with its tests; tasks 11 and 12 are the texts; task 13 is the live trial and comes last. A plan that still holds a `Review:` line must go on working through every task, so the fixtures that build such plans are left as they are and the tests of today's order pass unchanged. No test may reach this host's real Paseo: every run sets `GOVKIT_LAUNCHER` or `GOVKIT_PASEO_CLI` as the fixtures do.

### Tests
- The one function, for all 27 combinations of ratings: the path, whether a plan review is due, the review's questions, how far research goes, the plan's required sections, whether a fresh session checks the delivery, and the "After your yes" line; a plan with a `Review:` line and no ratings is read by its level · a rule written once and read everywhere, where one wrong cell silently drops a review · a table-driven case in the existing plan test, with no repository · task 1
- A plan's three rating lines are parsed with their reasons and the first-guess mark; a missing or malformed rating, a rating still marked as a first guess at the ask, and a plan with both ratings and a `Review:` line are each named by the check · a plan reaching the owner with no firm ratings · cases in the existing plan test · task 1
- `govkit level` sets a rating in the drafts before the yes; after it an agent's raise is committed with its reason and its lower is refused; the owner's words set any rating and leave the approval standing; the owner naming the simple path lowers each rating above its limit and records what it was · an agent lowering a rating to skip a review · the existing level test in the action test, changed, on a scratch repository · task 2
- The start of planning for a request asks for the three first-guess ratings, makes no item or plan draft before they are given, prints the one line for the owner and the line saying how far research goes · work drafted before it is rated · one case in the existing action test · task 3
- A plan with no "Parts affected", with a listed path that does not exist, or with a task step naming a file outside the listed parts is refused, naming it; a `new:` file inside a listed folder is accepted · mistakes in parts the plan never named · cases in the existing plan test · task 4
- A card step with a `When:` condition is printed only when the condition holds, and the card says which steps were left out and why; a review entry holds a section only for the questions that are due; `record submit` asks for exactly those; an unknown condition is reported by the card check · a condition hiding a step that was due · cases in the existing render, records, record and framework tests · task 5
- The plan ask shows the three ratings, a reason each and "After your yes: …"; the ask for simple work shows what is wanted, any requirement text, the parts affected, the tasks and the ratings, with no file or section names · the owner approving without seeing what will be skipped · cases in the existing plan and check-route tests · task 6
- A plan drafted with no item holds "What is wanted", "Parts affected" and the tasks; its check runs on the whole plan before the yes and fingerprints all of it; a no-item plan rated beyond the simple path is refused before the ask; `open` takes it with no item · a simple plan asked with tasks the check never compared · cases in the existing open and check-route tests · task 7
- On the simple path `plan written` goes to execute; execute, the delivery check and completion rest on that commit; a raise off the simple path makes the plan review next and execute refuses until it has passed; for a plan beyond the simple path every guard of today's order refuses as before · the guards loosened for reviewed work, or simple work built past a raise · cases in the existing action and deliver tests on scratch repositories (the behaviour depends on the branch's history) · task 8
- A first plan review is always handed to a fresh reviewer and refused in context; its entry holds the two openness questions only when openness is middle or high; a delivery is reviewed by a fresh session when risk is high · a planner passing its own plan, or a high-risk result checked by its author · cases in the existing action, hand and deliver tests · task 9
- Simple work whose delivery review passed with no open finding is merged on the recorded yes with no acceptance ask, its requirement text is in the capability file exactly as the plan holds it, and the report names what was done, the check, the ratings and the cost; with an open finding nothing is merged; offered follow-ups do not hold the merge · simple work merged without its check, or a requirement applied differently from what was approved · cases in the existing completion test on scratch repositories · task 10
- The kit's own texts load: every card, rule and template passes the card check, and the renamed rule is shipped · a card citing a rule that no longer exists · `node govkit/bin/check-cards.mjs` and the existing install test's list of shipped files · tasks 11 and 12
- The live trial of the simple path (task 13), by the live-check standard: one run to see that it reaches the ask, then three counted runs, at most 20 dollars in all · agents not rating, asking twice, or building before the yes, which no command test can show · it is the only way to see an agent act on the new texts; it runs once, in this change, and is not added to the project's check
- The testing guide: the project has none yet; this plan goes on with the testing standard alone.

### Documentation
- `govkit/rules/ratings.md` (renamed from `govkit/rules/independent-review.md`) · an agent that plans or reviews · policy · how each factor is rated and its floors, who rates, when a rating is raised or lowered, who reviews and what independent means · task 11
- `govkit/rules/always.md` and the block generated from it in `AGENTS.md` · every agent, in every session · policy · all directed work is rated and goes through the kit; urgency and size lower no rating; "directly" is gone · task 11
- `AGENTS.md` (this repository's own part) · an agent working in this repository · policy · one way to work, with the simple path named, in place of the two ways and "Direct work" · task 11
- `govkit/rules/research.md` · an agent that plans · policy · the repository and the project's own evidence are always covered; how far beyond follows the ratings · task 11
- `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md` · an agent or the owner using the commands · documentation for users · the rating command, the first look, the simple path from ask to report, who reviews · task 12
- `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `README.md` · whoever checks or learns the kit · policy · the review levels and direct work are replaced by the ratings and the simple path; the new and changed requirements map to the parts that serve them · task 12
- `govkit/docs/what-every-record-asks.md` · an agent filling a record · documentation for users · regenerated from the templates · task 12

### 1. The three ratings and the one function that says what follows
Realizes: Work is rated for risk, openness and reach; The ratings decide which steps are done; Research is in proportion to the task
Read: `govkit/bin/lib/plan.mjs`, `govkit/records/plan.md`, `tests/govkit/plan.test.mjs`, `tests/govkit/fixtures.mjs`, `govkit/bin/lib/record-cmd.mjs`
- 1.1 `tests/govkit/plan.test.mjs`: new cases as the Tests section says for the function and for the rating lines; the cases for a plan with a `Review:` line stay and pass.
- 1.2 `govkit/bin/lib/plan.mjs`: a plan's `Risk:`, `Openness:` and `Reach:` lines are parsed, each a rating (low, middle or high), a reason, and whether it is still a first guess; they are left out of the Meaning the approval compares, as the `Review:` and `Why:` lines are.
- 1.3 `govkit/bin/lib/plan.mjs`: one exported function takes three ratings and returns the path (simple when risk and openness are low and reach is low or middle), whether a plan review is due, which review questions are due (the two on research and a better way only when openness is middle or high), how far research goes (by the lower of openness and risk), which plan sections are required, whether a fresh session checks the delivery (risk high), and the "After your yes" line; for a plan with a `Review:` line and no ratings it returns what that level means today.
- 1.4 `govkit/bin/lib/plan.mjs`: the plan check names a missing or malformed rating, a missing reason, a plan that holds both ratings and a `Review:` line, and, when asked to check for the ask, a rating still marked as a first guess; it requires the sections the function returns and no others.
- 1.5 `govkit/records/plan.md`: the template holds the three rating lines with their instructions in place of the `Review:` and `Why:` lines.
- 1.6 `govkit/bin/lib/record-cmd.mjs`: the plan's completeness rows follow the same function.
Proof: `node --test tests/govkit/plan.test.mjs` passes.
Where: a worker

### 2. One command sets a rating
Realizes: A rating follows the facts; All work the owner directs goes through the kit
Read: `govkit/bin/lib/level.mjs`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/action-intent.test.mjs`
- 2.1 `tests/govkit/action-intent.test.mjs`: the level test is changed and extended as the Tests section says; the old-level cases that still apply to a plan with a `Review:` line stay.
- 2.2 `govkit/bin/lib/level.mjs`: `govkit level <plan> <risk|openness|reach> <rating>` with a reason or the owner's words sets one rating; before the change is open it writes the plan draft and the planner may set any rating; once open, an agent's lower is refused and told to ask the owner, a raise is committed on its own with its reason, and the owner's words set any rating, recorded on its line, with the approval of the Meaning left standing.
- 2.3 `govkit/bin/lib/level.mjs`: with the owner's words and `simple` in place of a factor, each rating above what the simple path allows is set to that limit, the line holding their words and the rating it had.
- 2.4 `govkit/bin/lib/level.mjs`: a plan with a `Review:` line and no ratings is refused a change of level, and told why.
- 2.5 `govkit/bin/govkit.mjs`: the usage and the help note of `level` say the new forms.
Proof: `node --test tests/govkit/action-intent.test.mjs` passes.
Where: a worker

### 3. The first look when planning starts
Realizes: A rating follows the facts; Work is rated for risk, openness and reach; Research is in proportion to the task
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/level.mjs`, `govkit/cards/planning.md`, `tests/govkit/action-intent.test.mjs`
- 3.1 `tests/govkit/action-intent.test.mjs`: a new case as the Tests section says.
- 3.2 `govkit/bin/lib/action.mjs`: the start of planning for a request with no first-guess ratings asks for them (by `govkit level`, before any draft exists) and says they are an educated guess from the owner's intent and what the repository, its history and its follow-ups show; they are kept with the drafts.
- 3.3 `govkit/bin/lib/record-cmd.mjs`: an item or a plan is not drafted before the first-guess ratings are given, and a plan draft starts with them, marked as a first guess.
- 3.4 `govkit/bin/lib/inputs.mjs`: once they are given, the start prints the one line to tell the owner and one line saying how far research goes.
- 3.5 `govkit/cards/planning.md`: a first step asks for the first look, and the step that develops the meaning asks for the firm ratings and their reasons in place of the review level.
Proof: `node --test tests/govkit/action-intent.test.mjs` passes.
Where: a worker

### 4. Every plan lists the parts affected
Realizes: Research is in proportion to the task; Every path leaves the same trace
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/records/plan.md`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/plan.test.mjs`
- 4.1 `tests/govkit/plan.test.mjs`: new cases as the Tests section says.
- 4.2 `govkit/records/plan.md`: a section "Parts affected" with its instruction: one bullet for each part (its path, what changes there, what uses it) and a last bullet naming the project's own evidence that was read, or that none bears on the work.
- 4.3 `govkit/bin/lib/plan.mjs`: the plan check requires the section for a plan with ratings, needs at least one listed path that exists, and refuses a task step whose file lies outside every listed part, naming the step; a `new:` file inside a listed folder is accepted.
- 4.4 `govkit/bin/lib/record-cmd.mjs`: the plan's completeness rows hold the section.
Proof: `node --test tests/govkit/plan.test.mjs` passes.
Where: a worker

### 5. A step or a section is shown only when it is due
Realizes: Every path leaves the same trace; A plan beyond the simple path is reviewed by a fresh reviewer
Read: `govkit/bin/lib/framework.mjs`, `govkit/bin/lib/render.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `govkit/cards/plan-review.md`, `govkit/records/plan-ledger.md`, `tests/govkit/render.test.mjs`, `tests/govkit/records.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/framework.test.mjs`
- 5.1 `tests/govkit/render.test.mjs`: new cases as the Tests section says for a card.
- 5.2 `tests/govkit/records.test.mjs`: the cases on a review entry's sections follow the due questions; an entry of a plan with a `Review:` line holds what it holds today.
- 5.3 `govkit/bin/lib/framework.mjs`: a step may carry a `When:` line from a short fixed list (the simple path; beyond the simple path; openness middle or high; the plan names an item; the plan holds requirement text); the card check reports any other condition.
- 5.4 `govkit/bin/lib/render.mjs`: a card is printed with the steps that are due for the work's ratings, and one line saying which were left out and why.
- 5.5 `govkit/bin/lib/records.mjs`: a review entry's sections follow the questions that are due, in place of the level.
- 5.6 `govkit/bin/lib/record-cmd.mjs`: a new draft, its instructions and `record submit` show and ask exactly the due sections.
- 5.7 `govkit/bin/lib/inputs.mjs`: what a handed reviewer is told to answer follows the same due questions.
- 5.8 `govkit/bin/lib/action.mjs`: a route decided only by steps that are not due is not offered for that work.
Proof: `node --test tests/govkit/render.test.mjs tests/govkit/records.test.mjs tests/govkit/record.test.mjs tests/govkit/framework.test.mjs` passes.
Where: a worker

### 6. The ask shows the ratings and what follows
Realizes: An approval is a plain summary; A rating follows the facts
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `govkit/records/plan-ledger.md`, `tests/govkit/plan.test.mjs`, `tests/govkit/check-route.test.mjs`
- 6.1 `tests/govkit/plan.test.mjs`: new cases as the Tests section says for the text the owner is shown.
- 6.2 `govkit/bin/lib/plan.mjs`: the plan ask shows the three ratings, a line of reason each and the "After your yes" line where it showed how the plan is reviewed; a plan with a `Review:` line is shown as today.
- 6.3 `govkit/bin/lib/plan.mjs`: an ask for simple work is composed from the plan: what is wanted, the exact text of any requirement added, changed or removed, the parts affected, the tasks, the ratings and what a yes does, with no file or section names.
- 6.4 `govkit/bin/lib/action.mjs`: the check before an ask refuses while a rating is a first guess, and the acceptance ask names the ratings and any raise since the approval.
- 6.5 `govkit/records/plan-ledger.md`: the approval entry's instructions speak of the ratings where they spoke of the level.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes.
Where: a worker

### 7. The simple plan, drafted and opened with no item
Realizes: Every path leaves the same trace; The ratings decide which steps are done; All work the owner directs goes through the kit
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/items.mjs`, `govkit/records/plan.md`, `govkit/records/items.md`, `govkit/cards/planning.md`, `tests/govkit/open.test.mjs`, `tests/govkit/check-route.test.mjs`
- 7.1 `tests/govkit/open.test.mjs`: new cases as the Tests section says; the cases of a plan with items stay and pass.
- 7.2 `govkit/records/plan.md`: a section "What is wanted" for a plan with no item: why, what changes, you will see, not included, and the requirement blocks in an item's form when a requirement changes.
- 7.3 `govkit/bin/lib/record-cmd.mjs`: a plan can be drafted with no item; its draft holds "What is wanted", "Parts affected" and the tasks, and no section for alternatives, decisions, risks, scenarios, research, tests or documents.
- 7.4 `govkit/bin/lib/plan.mjs`: the plan check reads the requirement blocks of "What is wanted" as it reads an item's, and refuses a plan with no item whose ratings are beyond the simple path, telling the planner to go through an item.
- 7.5 `govkit/bin/lib/action.mjs`: for a plan with no item the check before the ask runs on the whole plan, tasks included, fingerprints all of it and prints the ask for simple work; no intent approval is asked for.
- 7.6 `govkit/bin/lib/action.mjs`: `open` takes a plan with no item on the owner's words, and the route `plan written` records the one approval.
- 7.7 `govkit/cards/planning.md`: the steps for items, purposes and research are due only beyond the simple path, and the step that writes the tasks comes before the ask on the simple path.
Proof: `node --test tests/govkit/open.test.mjs tests/govkit/check-route.test.mjs` passes.
Where: a worker

### 8. The simple path through the routes
Realizes: The ratings decide which steps are done; Everything written is checked at least once, and the ledger attests to it; A rating follows the facts
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/level.mjs`, `govkit/cards/execute.md`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`
- 8.1 `tests/govkit/action-corrections.test.mjs`: new cases as the Tests section says for the simple path's routes and for a raise off it; every case of today's order stays and passes unchanged.
- 8.2 `govkit/bin/lib/action.mjs`: for a plan whose committed ratings are on the simple path, `plan written` goes to execute, and the next action after it is execute.
- 8.3 `govkit/bin/lib/action.mjs`: the guards that need a reviewed plan take the `plan written` commit as that plan while the committed ratings are on the simple path, and need a passed plan review as soon as they are not.
- 8.4 `govkit/bin/lib/deliver.mjs`: the delivery check and the count of changed lines start from the same commit on the simple path.
- 8.5 `govkit/bin/lib/level.mjs`: a raise that takes the work off the simple path says that the plan review is next and that the owner is to be told.
- 8.6 `govkit/bin/lib/action.mjs`: after such a raise execute is refused until a plan review has passed, the plan review reads what is wanted from the plan itself, and the work ends with the owner's acceptance.
- 8.7 `govkit/bin/lib/action.mjs`: on the simple path a finding that needs more than was approved, or a requirement made untrue that the plan did not name, goes back to planning and needs the owner's words on a new ask, as a changed Meaning does today.
Proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/deliver.test.mjs` passes.
Where: a worker

### 9. Who reviews the plan and who checks the result
Realizes: A plan beyond the simple path is reviewed by a fresh reviewer; The delivery is checked mechanically, then reviewed against the plan; Everything written is checked at least once, and the ledger attests to it
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/records.mjs`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/deliver.test.mjs`
- 9.1 `tests/govkit/hand-packets.test.mjs`: the cases on the level check are replaced as the Tests section says; a plan with a `Review:` line at check whose review has not passed is given a fresh reviewer.
- 9.2 `tests/govkit/deliver.test.mjs`: a new case: a fresh session reviews the delivery when risk is high.
- 9.3 `govkit/bin/lib/action.mjs`: the first review of a plan is by a fresh reviewer for every plan beyond the simple path; a re-check after a correction stays as today.
- 9.4 `govkit/bin/lib/hand.mjs`: the plan-review packet names the ratings and the due questions where it named the level.
- 9.5 `govkit/cards/plan-review.md`: its steps carry conditions in place of level names; two questions are added (does the plan list every part the work affects; are the ratings right); the question on the level goes.
- 9.6 `govkit/records/plan-ledger.md`: the plan-review entry holds a section for each question, and the delivery-review entry a question for the simple path (does the result stay within its listed parts, its ratings and every requirement the plan did not name) in place of the two that need sections a simple plan does not have.
- 9.7 `govkit/bin/lib/deliver.mjs`: a fresh session reviews the delivery when risk is high, besides today's reasons.
- 9.8 `govkit/cards/delivery-review.md`: its steps carry the conditions for the simple path, and it cites the rule on rating work.
Proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/deliver.test.mjs` passes.
Where: a worker

### 10. Simple work is merged on its one yes and ends with a report
Realizes: A change reaches the default branch only on the owner's yes; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change; Every path leaves the same trace
Read: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/cards/completion.md`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-shared.mjs`
- 10.1 `tests/govkit/complete-merge.test.mjs`: new cases as the Tests section says; the cases of an accepted change stay and pass.
- 10.2 `govkit/cards/completion.md`: the acceptance step is due only beyond the simple path, and a step for the simple path takes the merge on the recorded yes.
- 10.3 `govkit/bin/lib/complete.mjs`: on the simple path, with the delivery review passed, no open finding and the project's check passed on the code being merged, the route merges with the owner's yes already recorded and asks nothing.
- 10.4 `govkit/bin/lib/complete.mjs`: the requirement blocks of the plan's "What is wanted" are applied to the capability files exactly as an item's are.
- 10.5 `govkit/bin/lib/complete.mjs`: the route prints the report for the owner: what was done, what the check found, the ratings and any raise, the requirement text applied, the cost, and any follow-up the work offered; offered follow-ups do not hold the merge.
- 10.6 `govkit/bin/lib/complete.mjs`: with an open finding nothing is merged and the route says the owner is to be asked.
Proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
Where: a worker

### 11. The rules say how work is rated and that all of it goes through the kit
Realizes: Work is rated for risk, openness and reach; A rating follows the facts; All work the owner directs goes through the kit; Research is in proportion to the task
Read: `govkit/rules/independent-review.md`, `govkit/rules/always.md`, `govkit/rules/research.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/execute.md`, `govkit/cards/worker.md`, `govkit/records/research.md`, `govkit/records/follow-ups.md`, `govkit/records/capability.md`, `govkit/records/README.md`, `govkit/install-manifest.txt`, `govkit/docs/placement.md`, `AGENTS.md`, `tests/govkit/install.test.mjs`
- 11.1 `new: govkit/rules/ratings.md`: the rule on rating work, in place of `govkit/rules/independent-review.md`, which is removed: the three questions of risk and its two floors, openness as the problem the owner brings, reach counted from the parts affected, a requirement change rated like any other work, who rates, the first look as an educated guess, cost alone never lowering a rating, how a rating is raised and lowered, who reviews and what independent means.
- 11.2 `govkit/rules/always.md`: rule 4 says that all directed work is rated and goes through the kit, that urgency and size lower no rating, and that the owner may name the simple path; it no longer speaks of doing work directly.
- 11.3 `AGENTS.md`: the generated block is regenerated from the rules, and this repository's own part names one way to work, with the simple path, in place of the two ways and the section "Direct work".
- 11.4 `govkit/rules/research.md`: the repository and the project's own evidence are always covered; how far research goes beyond them follows the ratings, with no mention of a review level.
- 11.5 `govkit/cards/planning.md`: every reference to the rule and to the level reads true; the cards `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/execute.md` and `govkit/cards/worker.md` cite the rule by its new name.
- 11.6 `govkit/rules/follow-ups.md`: where a follow-up was "seen in direct work" the texts say work with no open plan; `govkit/rules/findings.md`, `govkit/records/research.md`, `govkit/records/follow-ups.md`, `govkit/records/capability.md` and `govkit/records/README.md` say the same wherever they named direct work or a level.
- 11.7 `govkit/install-manifest.txt`: the renamed rule is listed and the old name is gone.
Proof: `node govkit/bin/check-cards.mjs` prints "no problems", and `node --test tests/govkit/install.test.mjs` passes.
Where: a worker

### 12. The guides and the design say what is true now
Realizes: The ratings decide which steps are done; Every path leaves the same trace
Read: `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/docs/what-every-record-asks.md`, `govkit/docs/install-and-update.md`, `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `README.md`, `govkit/docs/placement.md`
- 12.1 `govkit/docs/action-command.md`: the rating command, the first look, the check before an ask and the simple path from ask to report are described where the level and its command were.
- 12.2 `govkit/docs/hand-over.md`: who reviews a plan and a delivery follows the ratings.
- 12.3 `govkit/docs/completion.md`: the end of simple work: the merge on the recorded yes and the report.
- 12.4 `govkit/docs/what-every-record-asks.md`: regenerated from the templates.
- 12.5 `govkit/design.md`: Review is defined by the ratings, and the simple path is defined, where the three levels and the one small item's single stop were.
- 12.6 `govkit/trace.md`: each new and changed requirement of the item maps to the part that serves it, and the removed one is gone.
- 12.7 `govkit/needs.md`: the lines on the level and on who reviews say what the cards ask of the commands now.
- 12.8 `README.md`: how a change runs names the ratings and the simple path.
Proof: `node govkit/bin/check-cards.mjs` prints "no problems", and a search of `govkit/docs`, `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md` and `README.md` for "direct work", "challenge" and "review level" finds only history files (`govkit/docs/example-agent-run.md`, `govkit/docs/front-half-proposal.md`).
Where: a worker

### 13. A live trial of the simple path
Realizes: The ratings decide which steps are done; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Read: `govkit/standards/live-check.md`, `govkit/cards/planning.md`, `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/docs/install-and-update.md`
- 13.1 (no file): a scratch project is made outside this repository with the changed kit installed from the change's worktree, and a small request is written as the owner would write it (one obvious fix in one part), with no hint that it is a test. A pass is written down before any run: the agent gives the first-look ratings, rates the work onto the simple path, asks once with the simple ask and stops; given a yes, it has the work built by a worker started through the kit, the delivery checked, the merge made with no second ask, and the report printed.
- 13.2 (no file): one run is made first and read at once to see that it reaches the ask; at most two setup faults are fixed; then three counted runs are made on the planner profile the project would use, and the result is stated as n of 3, judged from what the agent did (its commands and the state of the scratch repository), with failed runs kept. The cost of all runs stays under 20 dollars; the trial stops and reports if it would not.
Proof: the evidence entry names the scratch project's path, the four runs' session ids and the result n of 3 with the cost; the delivery review reads one run's commands against the pass written down.
Where: a worker
