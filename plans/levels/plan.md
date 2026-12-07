# Plan: levels

Items: work-is-rated
Review: challenge
Why: by the ratings this change builds, the work is high on openness and on reach and at least middle on risk: how the ratings, the simple path and the conditions on steps are built had several workable shapes; it touches the cards, the record templates, the rules and about a dozen commands that depend on each other; and it removes a review and an ask for simple work, which weakens two guards, in every project at its next update.

## Executive summary
- Every piece of work carries three ratings: risk, openness and reach, each low, middle or high, each with one line of reason. They take the place of the review level.
- The first look is an educated guess, made when planning starts from your intent and from what the repository, its history and its follow-ups show, and told to you in one line. At the ask the ratings are firm and shown with their reasons and a line "After your yes: …". After your yes an agent can only raise a rating, with a reason; only your words lower one, and a rating lowered any other way is refused.
- One rule turns the ratings into everything else: which path the work takes, whether its plan is reviewed, which questions that review asks, how far research goes, which sections a plan must hold, and who checks the result. The policy, with its decisions and their reasons, is written down in one guide.
- Every piece of work that changes the project has a wanted item, on either path; an item may change no requirement. Operational work (using what the project can already do, such as cutting a release) and read-only work need no item and no plan.
- Simple work (risk low, openness low, reach low or middle) is asked once. The ask shows the item (what is wanted, why this is the least that does it, the exact text of any requirement it changes), the parts affected, the tasks and the ratings, and says that a yes has it built, checked, merged and published as the project's policy says. Then it is built by a worker you can see, checked, merged on that same yes, and you get a report. No plan review and no second ask. This replaces direct work.
- All other work goes as today: you approve what is wanted and the plan, a fresh reviewer reviews the plan, you accept at the end. The planner no longer reviews its own plan: that lightest level goes.
- On an open problem (openness middle or high) the reviewer is also asked whether the research is enough and whether a better way exists. When risk is high, a fresh session checks the result.
- A plan that still holds the old review line, this change's own among them, is read entirely as today.
- Every plan, on either path, lists the parts of the repository the work affects and the evidence of the project's own that was read. Reach is rated from that list, and a task may not touch a file outside it.
- An agent is shown only the steps and the record sections the ratings call for, so what it is given for simple work is visibly shorter. When each step and section is due is written in the cards and templates themselves, in one form that one engine reads; no command decides it by name.
- Besides a question only you can answer and a third round of findings, simple work stops for you in three cases: a rating rises so that it no longer fits (its plan is then reviewed before more is built, and you accept at the end), a finding cannot be settled within what you approved, or it would make untrue a requirement its item did not name.
- The texts that speak of direct work or of the three review levels are rewritten, and one live trial with a real agent on a scratch project shows the simple path working, and work that should not take it being kept off it (four runs, at most 20 dollars).
- Left out: which model each role runs on (the next change), a review before your approval, and wanted items folded into the plan as its first section.

## What changes where
| Part | Where | What changes |
|---|---|---|
| The three ratings | `govkit/records/plan.md` (the lines above the first section), `govkit/bin/lib/plan.mjs` | Three lines, Risk, Openness and Reach, each a rating and a reason, replace the Review and Why lines. A plan that still holds a Review line is read wholly as today, with its level, its steps and its sections. Exists as the level; changed. |
| What follows from the ratings | new: one function in `govkit/bin/lib/plan.mjs`, asked by every command below | From three ratings it gives: the path, whether a plan review is due, how far research goes, whether a fresh session checks the delivery, the "After your yes" line, and whether a condition on a step or a section holds. Missing today: the level is read in about 30 places. |
| Setting a rating | `govkit/bin/lib/level.mjs`, `govkit/bin/govkit.mjs` | `govkit level` sets one rating with a reason. Before the yes it writes to the drafts; after it, an agent may only raise, and the owner's words set any rating. The owner's word that work takes the simple path is recorded as the reason for the path and leaves the ratings as rated. The routes refuse a plan whose rating is lower than at the approval with no words of the owner. Exists for the level, on an open change only; changed. |
| The first look | `govkit/bin/lib/action.mjs` (start of planning), `govkit/cards/planning.md` | The start of planning asks for the three first-guess ratings and prints the one line to tell the owner; the check before any ask refuses while they are missing, and the ask about what is wanted shows them. Missing. |
| Parts affected | `govkit/records/plan.md`, `govkit/bin/lib/plan.mjs` | A required section on every path: each part with what changes there, and the project's own evidence that was read. The check refuses a task that names a file outside it. Missing ("What changes where" is optional and stays, for other work only). |
| An item on every path | `govkit/records/items.md`, `govkit/bin/lib/plan.mjs` (the item check), `govkit/bin/lib/action.mjs` (the check before the ask) | An item may hold no requirement text; it then names the capability it serves. An item holds one line on why it is the least that does what is wanted. For work rated onto the simple path the tasks are written before the ask, the check runs on the whole plan and the ask shows the item, the parts affected and the tasks. Exists with a requirement block required and the tasks written after the yes; changed. |
| A condition on a step or a section | `govkit/bin/lib/framework.mjs` (a `When:` line on a step), `govkit/bin/lib/records.mjs` (the same line on a template's section), `govkit/bin/lib/render.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/inputs.mjs` | A card's step and a template's section each say when they are due, in the same fixed words; the function only answers whether a condition holds. The card, the draft and the completeness check all show and ask only what is due, and no command names a step or a section to decide it. Exists for stages and for the level (by a step's name), with the plan's sections listed in code; changed to one mechanism. |
| The ask | `govkit/bin/lib/plan.mjs` (what the owner is shown), `govkit/records/plan-ledger.md` (approval) | The plan ask shows the three ratings with their reasons and "After your yes: …" where it showed the level. A new ask for simple work. The acceptance ask and the report name the ratings and any raise. Exists; changed. |
| The simple path's routes | `govkit/bin/lib/action.mjs` (route, next, the reviewed-plan guards), `govkit/bin/lib/deliver.mjs` | On the simple path `plan written` goes to execute, and execute, the delivery check and completion rest on that commit where they rest today on a passed plan review. Once a rating leaves the simple path they need a passed review again. Missing. |
| The plan review | `govkit/cards/plan-review.md`, `govkit/records/plan-ledger.md`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs` | For a plan with ratings, always by a fresh reviewer at the first review. Six questions, two of them new (are all affected parts listed; are the ratings right); the two on research and a better way only when openness is middle or high. Exists; changed. |
| The delivery review | `govkit/cards/delivery-review.md`, `govkit/bin/lib/deliver.mjs` | A fresh session also when risk is high. On the simple path one question is added: does the result stay within its listed parts, its ratings and every requirement the item did not name. The question whether each scenario is shown by evidence stays due whenever the item holds requirement text. Exists; changed. |
| Completion | `govkit/cards/completion.md`, `govkit/bin/lib/complete.mjs` | On the simple path the acceptance step is not due: the route merges on the recorded yes, applies the item's requirement text as today, and prints the report. Exists for items with an acceptance; changed. |
| Research | `govkit/rules/research.md`, `govkit/cards/planning.md`, `govkit/bin/lib/inputs.mjs` | The start of planning says how far research goes; the research steps are not due on the simple path. Exists by the level; changed. |
| The rule on rating work | `govkit/rules/independent-review.md` becomes `govkit/rules/ratings.md` | How each factor is rated and its floors, who rates, how a rating is raised and lowered, who reviews, what independent means. It holds the criteria two actions share; what follows from a rating is the command's. Exists as the level rule; rewritten. |
| When the kit applies | `govkit/rules/always.md` rule 4, and the block generated from it in `AGENTS.md` | All directed work that changes the project is rated and goes through the kit; operational work and read-only work are done on the owner's word; "directly" goes. Exists; rewritten. |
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
- **Choice:** `govkit level` takes the change and, in one call, one or more of the three factors, each with a rating, and either a reason or the owner's words. Before the yes it writes to the drafts and the planner may set any rating; the planner may also write the three lines in the draft itself. After the yes an agent's lower is refused, a raise is committed on its own with its reason, and the owner's words set any rating. When the owner says a piece of work takes the simple path, `govkit level <plan> simple` with their words records a line `Path: simple` with those words; the ratings stay as rated, and what follows is taken from the path line.
- **Why:** The command, its refusal and its commit exist; no new command is needed. Leaving the ratings true keeps what they say for the record and for the next change, and keeps the fresh check that high risk gives.
- **Rejected:** Rewriting the ratings down to the simple path's limits on the owner's word: the record would then say the work was low when it was not.

### The first look
- **Choice:** When planning starts, the command asks for the three ratings as an educated first guess and keeps them in the start record with the drafts. It prints the one line to tell the owner. A plan draft starts with them, marked "first guess". No draft is refused for want of them; the check before any ask refuses while they are missing, the ask about what is wanted shows them in one line, and the check before a plan's ask refuses a rating still so marked, or a plan whose parts affected are not listed.
- **Why:** The first look decides which steps the agent is shown; holding it at the ask, where every route already has a check, needs no new refusal on drafting and breaks nothing that drafts an item today.
- **Rejected:** Refusing to draft before the first look: it would stop the direct drafting commands and a dozen existing tests for no gain the check at the ask does not give.

### A plan from before the ratings
- **Choice:** A plan with a Review line and no ratings is read wholly as today: its level, the steps and sections of that level, who reviews it, and `govkit level` for it all stay as they are. The old cards' level steps and the old entry sections stay readable for such a plan; nothing new is asked of it.
- **Why:** Finished plans must stay readable, an open change in a project must go on after its update exactly as it was approved, this change's own plan is such a plan, and every shared test fixture builds one, so today's tests stay true without being rewritten.
- **Rejected:** Giving an old plan at the lightest level a fresh review: it would change what was approved for that plan and break the fixtures. Rewriting old plans to ratings: it would change text the owner approved.

### How a step or a section is due
- **Choice:** One mechanism, held in the text files. A step on a card and a section in a record template may each carry a `When:` line from a short fixed list: the simple path; beyond the simple path; openness middle or high; the item holds requirement text. The one function only answers whether a condition holds for a plan's ratings. The card, the draft, the review's sections and the completeness check all read the same lines, for a plan with ratings. No command names a card, a step or a section to decide whether it is due. A route decided only by steps that are not due does not exist for that work, which is how the acceptance stop goes on the simple path; the delivery review's route `passed` is decided by the simple path's own question as well.
- **Why:** Three mechanisms hide a step or a section today, and the plan's sections are listed in code; this is one, and what exists and when it is due can be read, and changed, in the cards and templates alone. The fourth condition has one job: the question whether each scenario is shown by evidence.
- **Rejected:** The plan's sections listed by the function: a second place, in code, for what the templates should say. Free prose conditions: a command cannot read them.

### An item on every path
- **Choice:** Every piece of work has a wanted item. An item may hold no requirement text; its capability section then says so in one fixed line, and it still names the capability it serves. An item holds one line, "Why this is the least", which the ask shows. For work rated onto the simple path the plan holds the three ratings, Parts affected and the tasks, and no section for alternatives, decisions, risks, scenarios, research, tests or documents; a test or a document it needs is a step of a task. The tasks are written before the ask, the check runs on the whole plan and fingerprints all of it, and the one ask shows the item, the parts affected, the tasks and the ratings.
- **Why:** One kind of plan and one way to hold requirement text; every piece of work is in the list of wanted items, and a follow-up can be taken up by simple work. The combined ask for one small item with its plan exists already. It is also the first step toward the item as the plan's first section.
- **Rejected:** A plan with no item for simple work: a second kind of plan, a second place for requirement text, and no path for larger work that changes no requirement.

### Parts affected
- **Choice:** One bullet for each part: its path, what changes there, and what uses it. A last bullet names the project's own evidence that was read, or says none bears on the work. The check needs at least one existing path, refuses a task step whose file lies outside the listed parts, and the delivery check already flags a changed file the plan did not name.
- **Why:** On our own record the mistakes sat in parts the plan did not name; a list a command can compare with the tasks is the cheapest guard.
- **Rejected:** Making "What changes where" required in its place: that table is what the owner corrects, often a schema or an outline, and a full list of paths would crowd the ask for larger work.

### The simple path through the routes
- **Choice:** `open` makes the branch on the yes to the one ask. `plan written` commits the item, the plan and both approval entries and goes to execute. Execute, the delivery check and completion take that commit as the plan they rest on. The delivery review goes to completion, whose route merges with the yes already recorded when the review passed with no open finding and the project's check passes.
- **Why:** Each piece exists: the command already names the target of a corrected plan itself, already carries the yes from `open` into the first route, and already asks an item and its plan in one stop.
- **Rejected:** A new command that runs the whole path: it would repeat what five routes check.

### The end of simple work
- **Choice:** The route prints the report: what was done, what the check found, the ratings and any raise, the requirement text applied, the cost, and any follow-up the work offered. Offered follow-ups do not hold the merge; the next ask for what is wanted puts them to the owner, as it does today for work with no open plan.
- **Why:** The item gives simple work one ask; a stop for follow-ups would be a second.
- **Rejected:** Keeping follow-ups without asking: only the owner keeps or drops one.

### A raise after the yes
- **Choice:** A raise is committed with its reason. Off the simple path: the command names the plan review as next, execute refuses until it has passed, and from then on the work is on the reviewed path, with a fresh reviewer and your acceptance at the end; the plan keeps the sections you approved, the reviewer says what is missing, and a finding that changes what you approved comes back to you. On the reviewed path: a raise of openness to middle or high after the plan review passed makes a re-check of the plan due, with the two openness questions and a research entry, before more is built; a raise of risk to high makes the check of the result a fresh session's. The next ask or the report names every raise.
- **Why:** The steps the higher rating calls for are done before more is built, on either path, and nothing you approved is rewritten without you.
- **Rejected:** Making the planner add the missing sections first: it would change an approved plan with no approval.

### Something simple work cannot settle
- **Choice:** A finding that needs more than was approved, or a requirement made untrue that the item did not name, goes the way a changed Meaning goes today: back to planning, the plan is changed (the requirement's edit is added to the item), and the route needs the owner's words on a new ask.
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

### A rating cannot be lowered around the command
- **Choice:** The routes compare each rating, and the path line, with what they were at the approval: a rating lower than it was, or a path line added, with no commit of `govkit level` that holds the owner's words, is refused.
- **Why:** The rating lines are left out of the Meaning the approval compares, so that a raise leaves the approval standing; without this guard an edit of the plan file would remove the plan review and the acceptance.
- **Rejected:** Putting the ratings inside the compared Meaning: every raise would then need a new approval.

### Operational and read-only work
- **Choice:** The always-on rule says what a piece of work is: work that changes the project. Work that uses what the project can already do and changes none of it (cutting a release, updating or moving a project with an existing command), and work that reads, analyses or answers and changes nothing, are done on the owner's word with no item and no plan.
- **Why:** The owner's own terms; without the line, running one command would need an item, a plan and a review.
- **Rejected:** Rating such work: there is no plan to hold the ratings and nothing for a review to read.

### The stored words "direct work"
- **Choice:** A follow-up's `seen-in: direct work` stays as the stored value for work with no open plan; the code, the tests and the records that hold it are not changed. Only the texts that tell an agent to do work directly are rewritten.
- **Why:** It is a label in records, read by code and held by every follow-up filed so far; renaming it would rewrite records for no change in behaviour.
- **Rejected:** Renaming the stored value in this change.

## Risks and assumptions
- Assumes: the command can send a route to a target other than the one its card names (checked: the route `corrected` already does, in the route code)
- Assumes: a plan review can be started when it is not the next action, so a raised rating can bring one in (checked: the start of an action lets planning and both reviews through)
- Assumes: an item with no requirement text passes through the item list, the ask and acceptance once its check allows it (checked: read in the code, where only the item check asks for a block; not run)
- Assumes: the whole plan can be checked before the change is open, where today the tasks are written after it (checked: read in the code, where the check of the tasks reads the repository's files, which exist before the branch; not run)
- Assumes: this change itself is governed to its end by the kit as it is on the main branch today, so its own plan needs no ratings (checked: the kit's launcher runs the committed kit)
- Risk: work is rated low when it is not, and so skips the plan review and your acceptance → the ask shows the ratings and their reasons before anything is built; the rule gives floors for a weakened guard and for harm that cannot be undone; the check of the result asks whether it stayed within its ratings and listed parts; a changed file outside the list sends the check to a fresh session; you get a report; and a merge can be reverted.
- Risk: an agent rates low to save effort → the rule says cost alone never lowers a rating; after your yes it cannot lower one at all, by the command or by editing the plan; on reviewed work the reviewer judges the ratings; one run of the live trial is a request that should not take the simple path.
- Risk: simple work is merged and published with no later ask → the one ask says so in what a yes does; the project's publication policy is unchanged.
- Risk: the kit reaches projects before anything checks the strength of the session that rates → no release is cut between this change and the one for the profiles.
- Risk: a condition hides a step that was due → every condition is read by the one function, which is tested for every combination of ratings, and a card is printed with a line saying which steps were left out and why.
- Risk: the guards that today rest on a passed plan review are loosened by mistake for reviewed work → the simple path's anchor is used only while the plan's ratings, as committed, are on the simple path; a plan with a Review line is read wholly as today, so the tests of today's order stay as they are.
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
| work-is-rated | A rating follows the facts | The ask about what is wanted | The ask about what is wanted shows the first-look ratings in one line, marked as a first guess | owner |
| work-is-rated | A rating follows the facts | At the ask | The ask shows the three ratings, a line of reason for each, and "After your yes: …"; no ask is made while a rating is still a first guess or the parts affected are not listed | owner |
| work-is-rated | A rating follows the facts | A new fact | After your yes an agent can raise a rating with a reason; what the higher rating calls for is due before the work goes on, and the next ask or report names the raise | proof |
| work-is-rated | A rating follows the facts | A rating that looks too high | An agent that tries to lower a rating after your yes is refused and told to ask you; the rating stays | proof |
| work-is-rated | A rating follows the facts | Cost alone | The rule says a rating is never lowered because the work would be cheaper, and after your yes an agent cannot lower one for any reason | proof |
| work-is-rated | A rating follows the facts | The owner names the simple path | When you say work takes the simple path it does; your words stand on a path line and the ratings stay as they were rated | proof |
| work-is-rated | A rating follows the facts | The owner sets a rating | A rating you change is changed at once, your words stand on its line, and what you approved is not asked again | proof |
| work-is-rated | The ratings decide which steps are done | Simple work | A small piece of work rated low, low and low or middle runs on one ask: no plan review, a check of the result, a report at the end | owner |
| work-is-rated | The ratings decide which steps are done | Other work | Work rated higher on any factor goes as today: you approve what is wanted and the plan, a fresh reviewer reviews it before any task is carried out, and you accept at the end | proof |
| work-is-rated | The ratings decide which steps are done | An item on either path | Work on either path has a wanted item; a small item rated low, low and low or middle takes the simple path | proof |
| work-is-rated | The ratings decide which steps are done | Nothing is built before a yes | On either path only drafts exist before your yes, and a no removes them | proof |
| work-is-rated | The ratings decide which steps are done | Research beyond the repository | At the start of planning the agent is told how far research goes, by the lower of openness and risk: nothing beyond the repository, a short look for established practice, or alternatives compared and new evidence | proof |
| work-is-rated | The ratings decide which steps are done | A rating rises on the simple path | When a raise takes simple work off the simple path, building is refused until a fresh reviewer has passed the plan, you are told, and you are asked to accept at the end | proof |
| work-is-rated | Every path leaves the same trace | The record of simple work | The whole record of simple work is its item (what is wanted, why it is the least, any requirement text), its plan (the parts affected, the tasks, the ratings), the evidence, the check of the result and the cost | proof |
| work-is-rated | Every path leaves the same trace | A step that is not due | The steps and drafts an agent is given for simple work are visibly fewer and shorter than for other work, with nothing on research, alternatives or a plan review | owner |
| work-is-rated | Every path leaves the same trace | What a record must hold | A draft is complete when every section its ratings call for is answered; no other section is shown or asked for | proof |
| work-is-rated | Every path leaves the same trace | A worker on the simple path | A task of simple work goes to a worker started through the kit: you can see its session, named by its role, and its cost is in the report | owner |
| work-is-rated | Work that changes the project goes through the kit | Work that changes what the project must do | Unchanged: a request that changes requirements, behaviour, architecture, policies or workflow rules begins with planning | proof |
| work-is-rated | Work that changes the project goes through the kit | Operational work | The always-on rules say that work using what the project can already do, and changing none of it, is done on your word with no item and no plan | proof |
| work-is-rated | Work that changes the project goes through the kit | Read-only work | The always-on rules say that work that reads, analyses or answers and changes nothing is done on your word with no item and no plan | proof |
| work-is-rated | Work that changes the project goes through the kit | The owner names the path | When you say a piece of work takes the simple path, it does: your words stand with its ratings, and work outside the parts you approved stops for you | proof |
| work-is-rated | Work that changes the project goes through the kit | Simple work would make a requirement untrue | When simple work would make untrue a requirement its item did not name, nothing is merged; you are shown the edit to that requirement and asked | proof |
| work-is-rated | Work that changes the project goes through the kit | Urgency or small size | The always-on rules say that urgent or small work is still rated and that neither lowers a rating; they no longer speak of doing work directly | proof |
| work-is-rated | Work that changes the project goes through the kit | No direction from the owner | Unchanged: with no direction from you a session writes nothing | proof |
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
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | What the review judges | Unchanged: each task as planned, nothing unplanned, the planned tests and documents, each scenario shown; simple work is asked the questions its plan has an answer for, and whether each scenario is shown whenever its item holds requirement text | proof |
| work-is-rated | The delivery is checked mechanically, then reviewed against the plan | The owner overrides who reviews | Unchanged: your word on who reviews is done and recorded | proof |
| work-is-rated | Research is in proportion to the task | The parts affected | Every plan lists the parts the work affects before its tasks are written; a plan without the list is refused, and so is a task that touches a file outside it | proof |
| work-is-rated | Research is in proportion to the task | Evidence the project holds | The list of parts affected says which of the project's own evidence was read (logs, measurements, check results, records), or that none bears on the work | proof |
| work-is-rated | Research is in proportion to the task | Simple work | Simple work records no research beyond its list of parts affected and what was read | proof |
| work-is-rated | Research is in proportion to the task | Beyond the repository | When the ratings call for it, the plan must rest on a research entry, which reports the established practice or the options found, with sources, and what each new piece of evidence showed | proof |
| work-is-rated | An approval is a plain summary | An intent to approve | The ask for what is wanted is composed from the items as today, after one line with the first-look ratings | proof |
| work-is-rated | An approval is a plain summary | A new capability | Unchanged: a new capability is explained once, before the items | proof |
| work-is-rated | An approval is a plain summary | A meaning to approve | The ask for a plan shows the three ratings with a line of reason each and what follows after your yes, where it showed the review level | owner |
| work-is-rated | An approval is a plain summary | One small item with its plan | Unchanged: the item comes first, then how it will be built, now with the ratings, then what a yes does, once | proof |
| work-is-rated | An approval is a plain summary | Simple work to approve | The one ask for simple work shows the item (what is wanted, why it is the least, the exact text of any requirement it changes), the parts affected, the tasks and the three ratings, and ends with what a yes does: built, checked, merged and published as the project's policy says, with no further ask | owner |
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
| work-is-rated | A change reaches the default branch only on the owner's yes | Simple work is finished | Simple work whose check left no open finding is merged on your one yes, the requirement text of its item is in the capability exactly as you approved it, and you get a report of what was done, what the check found and what it cost | owner |
| work-is-rated | A change reaches the default branch only on the owner's yes | Simple work with a finding left | With a finding the agent cannot settle within what you approved, nothing is merged and you are asked | proof |
| work-is-rated | The owner accepts what they can observe | The owner is asked to accept | Unchanged: the acceptance ask says what was delivered, which scenarios a proof showed and what is left for you to look at; it now names the ratings and any raise | proof |
| work-is-rated | The owner accepts what they can observe | A scenario shown by a proof | Unchanged: its line names the proof | proof |
| work-is-rated | The owner accepts what they can observe | A scenario the owner checks | Unchanged: its line records what you said you saw | proof |
| work-is-rated | The owner accepts what they can observe | Ticked tasks | Work beyond the simple path is still put to you on its scenarios when every task is done | proof |
| work-is-rated | The owner accepts what they can observe | Simple work that changes a requirement | Before simple work whose item changes a requirement is merged, the check of the result has judged whether each of its scenarios is shown by evidence | proof |
| work-is-rated | The owner accepts what they can observe | Part of a change is not accepted | Unchanged: the change is not merged and what you did not accept is recorded as findings | proof |
| work-is-rated | A wanted item is one outcome | A request with several outcomes | Unchanged: each outcome is its own item | proof |
| work-is-rated | A wanted item is one outcome | Nothing left over | Unchanged: the items deliver all of what you asked and nothing more | proof |
| work-is-rated | A wanted item is one outcome | One change, one item | Unchanged: a change delivers one item unless you choose several | proof |
| work-is-rated | A wanted item is one outcome | What an item holds | Unchanged: an item says what is wanted, never how it will be built | proof |
| work-is-rated | A wanted item is one outcome | An item that changes no requirement | An item for work that changes no requirement names the capability it serves, holds no requirement text, and is accepted by the item check | proof |

## Not included
- Which model each role runs on: the item `profiles-follow-the-ratings`, planned as its own change after this one. Nothing is built for it here.
- A review of the plan before your approval: you approve first, as today.
- Wanted items folded into the plan as its first section: kept as a follow-up. Every piece of work has an item and a plan.
- Renaming the stored label "direct work" on follow-ups.
- A release of the kit to projects before the change for the profiles is merged.
- A yes for particular risky actions, and work whose result a person reads or uses: each kept as its own follow-up.
- Rewriting finished plans, or open ones in projects, to ratings: they are read wholly as today.
- A setting for where the simple path ends or for any threshold: the rule is fixed.
- The open follow-up on the meaning-stage steps printing only after a change is open: simple work prints all its steps at once, but for other work the two stages stay as they are and the follow-up stays open.

## Research relied on
- `#18`: outside practice and our own thirteen pieces of work support three factors in three tiers; mistakes sat where parts meet and in parts the plan did not name, a fresh plan review earned its cost only on wider work, and the direct batches were cheap to correct.
- `#20`: where the review level is set, stored, read and acted on, which guards rest on a passed plan review, and what the simple path can reuse; each surface the plan relies on was read again in the code.

## Tasks

The tasks are handed one at a time, in order: most of them change `govkit/bin/lib/plan.mjs` or `govkit/bin/lib/action.mjs`, and each builds on the one before. Tasks 1 to 10 are code with its tests; tasks 11 and 12 are the texts; task 13 is the live trial and comes last. A plan that holds a `Review:` line is read wholly as today in every task: the shared fixtures build such plans and stay as they are, and a test of today's behaviour is changed only where a step names it. Each task's proof runs every test file its steps change. Tasks 11 and 12 write policy and definitions and are handed on the profile this repository keeps for final wording (Fable 5.2 at medium effort). No test may reach this host's real Paseo: every run sets `GOVKIT_LAUNCHER` or `GOVKIT_PASEO_CLI` as the fixtures do.

### Tests
- The one function, for all 27 combinations of ratings and for a path line: the path, whether a plan review is due and at which of today's levels (review, or challenge when openness is middle or high), how far research goes, whether a fresh session checks the delivery, the "After your yes" line, and whether each of the four conditions holds; a plan with a `Review:` line and no ratings gives what its level gives today · a rule written once and read everywhere, where one wrong cell silently drops a review · a table-driven case in the existing plan test, with no repository · task 1
- A plan's three rating lines are parsed with their reasons and the first-guess mark; a missing or malformed rating, a rating still marked as a first guess at the ask, and a plan with both ratings and a `Review:` line are each named by the check; a new plan draft holds the rating lines · a plan reaching the owner with no firm ratings · cases in the existing plan test, and the two draft cases of the open test that pin the template's lines · task 1
- `govkit level` sets one or several ratings in the drafts before the yes; after it an agent's raise is committed with its reason and its lower is refused; the owner's words set any rating and leave the approval standing; the owner's word for the simple path is recorded as a path line and leaves the ratings; a rating lowered, or a path line added, by editing the plan with no such commit is refused by the routes; `govkit level` on a plan with a `Review:` line works as today · an agent lowering a rating to skip a review · the existing level test in the action test, extended, on a scratch repository · task 2
- The start of planning for a request asks for the three first-guess ratings and, once given, prints the one line for the owner and the line saying how far research goes; the check before the ask about what is wanted refuses while they are missing, and that ask starts with them · work put to the owner unrated · one case in the existing action test and one in the check-route test; the fixtures' helper that drafts an intent gives the ratings, so the existing cases stay as they are · task 3
- A plan with ratings and no "Parts affected", with a listed path that does not exist, or with a task step naming a file outside the listed parts is refused, naming it; a `new:` file inside a listed folder is accepted; a plan with a `Review:` line needs none · mistakes in parts the plan never named · cases in the existing plan test · task 4
- A card step and a template section with a `When:` condition are shown and asked only when the condition holds, and the card says which steps were left out and why; a route decided only by steps that are not due is not offered; an unknown condition on either is reported by the card check; the plan check and `record submit` ask a plan with ratings for exactly the sections that are due, read from the template · a condition hiding a step that was due · cases in the existing render, framework and record tests · task 5
- An item with no requirement text, naming the capability it serves, passes the item check; an item without the line on why it is the least is named; for work rated onto the simple path the plan draft holds only the ratings, Parts affected and the tasks, and the check before the ask runs on the whole plan and fingerprints the tasks too · larger work with no requirement change having no path, or a simple plan asked with tasks the check never compared · cases in the existing plan, record, open and check-route tests · task 6
- The plan ask shows the three ratings, a reason each and "After your yes: …"; the ask for simple work shows the item with its line on the least, any requirement text, the parts affected, the tasks, the ratings and what a yes does, with no file or section names; a plan with a `Review:` line is shown as today · the owner approving without seeing what will be skipped · cases in the existing plan and check-route tests · task 7
- On the simple path `plan written` goes to execute; execute, the delivery check and completion rest on that commit; a raise off the simple path makes the plan review next and execute refuses until it has passed; on the reviewed path a raise of openness after a passed review makes a re-check due, and a raise of risk to high makes the delivery review a fresh session's; for a plan beyond the simple path every guard of today's order refuses as before · the guards loosened for reviewed work, or work built past a raise · cases in the existing action and deliver tests on scratch repositories (the behaviour depends on the branch's history) · task 8
- A first plan review of a plan with ratings is always handed to a fresh reviewer and refused in context; its entry holds the sections of the level the function gives; a delivery is reviewed by a fresh session when risk is high; on the simple path the delivery review holds the simple path's question, and the question on scenarios only when the item holds requirement text · a planner passing its own plan, or requirement text merged unchecked · cases in the existing action, hand, records and deliver tests · task 9
- Simple work whose delivery review passed with no open finding is merged on the recorded yes with no acceptance ask, the requirement text of its item is in the capability file, and the report names what was done, the check, the ratings and any raise, and the cost; with an open finding nothing is merged; offered follow-ups do not hold the merge; the acceptance ask of other work names the ratings and any raise · simple work merged without its check · cases in the existing completion test on scratch repositories · task 10
- The kit's own texts load: every card, rule and template passes the card check, and the two tests that name the old rule name the new one · a card citing a rule that no longer exists · `node govkit/bin/check-cards.mjs` and the two named cases · task 11
- The live trial (task 13), by the live-check standard: one run to see that it reaches the ask, then three counted runs, two with a request that should take the simple path and one with a request that should not (a quiet weakening of a check); at most 20 dollars in all · agents not rating, rating low what is not, asking twice, or building before the yes, which no command test can show · it is the only way to see an agent act on the new texts; it runs once, in this change, and is not added to the project's check
- The faults the first trial found: the first simple plan of an item drafted in the same action reaches execute (the item recorded in the same route is not read as changed since); the owner's word for the simple path writes only the path line and leaves each rating and its reason; a plan asked on the simple path with a rating still marked as a first guess, or with a task whose Where line is `here`, is refused; the simple ask shows each part affected as a whole line · the simple path stopping at its first real use · cases in the existing action, check-route and plan tests · task 14
- The planning card for work whose first look is on the simple path prints one procedure with one stop for the owner, and the approval entry of what is wanted asks only the sections due there · an agent asking the owner twice, or filling sections that say nothing for simple work · cases in the existing render and record tests · task 15
- The second round of the live trial (task 16), as the first: three counted runs within what is left of the 20 dollars · the same failures, after the corrections · it is the only way to see an agent act on the corrected texts
- The report of simple work names the cost after the change's worktree is gone · a report with no cost, as both runs of the second trial round gave · one case in the existing completion test · task 17
- The Tests and Documentation blocks of a plan are left out on the simple path by a condition in the template, and a block whose condition is changed in a scratch template follows it · a section switched by its name in code · cases in the existing plan and record tests · task 18
- The testing guide: the project has none yet; this plan goes on with the testing standard alone.

### Documentation
- `govkit/rules/ratings.md` (renamed from `govkit/rules/independent-review.md`) · an agent that plans or reviews · policy · how each factor is rated and its floors, who rates, the first look, when a rating is raised or lowered, who reviews and what independent means · task 11
- `govkit/rules/always.md` and the block generated from it in `AGENTS.md` · every agent, in every session · policy · work that changes the project is rated and goes through the kit; operational work and read-only work are done on the owner's word; urgency and size lower no rating; "directly" is gone · task 11
- `AGENTS.md` (this repository's own part) · an agent working in this repository · policy · one way to work, with the simple path named, in place of the two ways and "Direct work" · task 11
- `govkit/rules/research.md` and `govkit/rules/follow-ups.md` · an agent that plans · policy · the repository and the project's own evidence are always covered, and how far beyond follows the ratings; a follow-up offered by simple work is put to the owner at the next ask about what is wanted · task 11
- `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md` · an agent or the owner using the commands · documentation for users · the rating command, the first look, the simple path from ask to report, who reviews · task 12
- `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `README.md` · whoever checks or learns the kit · policy · the review levels and direct work are replaced by the ratings and the simple path; the new and changed requirements map to the parts that serve them · task 12
- `govkit/docs/ratings-policy.md` (new) · the owner, and whoever changes the scheme later · policy · how work is rated, what each rating means for how it is governed, and the decisions behind it with their reasons · task 12
- `govkit/docs/what-every-record-asks.md` · an agent filling a record · documentation for users · regenerated from the templates · task 12

### 1. The three ratings and the one function that says what follows
Realizes: Work is rated for risk, openness and reach; The ratings decide which steps are done; Research is in proportion to the task
Read: `govkit/bin/lib/plan.mjs`, `govkit/records/plan.md`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/fixtures.mjs`
- 1.1 `tests/govkit/plan.test.mjs`: new cases as the Tests section says for the function and for the rating lines; every case for a plan with a `Review:` line stays as it is.
- 1.2 `tests/govkit/open.test.mjs`: the two cases that pin the draft's `Review:` placeholder lines expect the three rating lines.
- 1.3 `govkit/bin/lib/plan.mjs`: a plan's `Risk:`, `Openness:` and `Reach:` lines are parsed, each a rating (low, middle or high), a reason, and whether it is still a first guess, and a `Path: simple` line with the owner's words; they are left out of the Meaning the approval compares, as the `Review:` and `Why:` lines are.
- 1.4 `govkit/bin/lib/plan.mjs`: one exported function takes the ratings and the path line and returns the path (simple when risk and openness are low and reach is low or middle, or when the path line says so), whether a plan review is due and at which of today's levels (review; challenge when openness is middle or high), how far research goes (by the lower of openness and risk), whether a fresh session checks the delivery (risk high), the "After your yes" line, and whether a named condition holds (the simple path; beyond the simple path; openness middle or high; the item holds requirement text); for a plan with a `Review:` line and no ratings it returns what that level means today.
- 1.5 `govkit/bin/lib/plan.mjs`: for a plan with ratings the plan check names a missing or malformed rating, a missing reason, a plan that holds both ratings and a `Review:` line, and, when asked to check for the ask, a rating still marked as a first guess; a plan with a `Review:` line is checked as today.
- 1.6 `govkit/records/plan.md`: the template holds the three rating lines with their instructions in place of the `Review:` and `Why:` lines.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/open.test.mjs` passes.
Where: a worker

### 2. One command sets a rating, and nothing else lowers one
Realizes: A rating follows the facts; Work that changes the project goes through the kit
Read: `govkit/bin/lib/level.mjs`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/action-intent.test.mjs`
- 2.1 `tests/govkit/action-intent.test.mjs`: new cases beside the level test, as the Tests section says; the level cases for a plan with a `Review:` line stay as they are.
- 2.2 `govkit/bin/lib/level.mjs`: for a plan with ratings, `govkit level <plan>` takes one or more of `risk`, `openness` and `reach`, each with a rating, and a reason or the owner's words; before the change is open it writes the plan draft and the planner may set any rating; once open, an agent's lower is refused and told to ask the owner, a raise is committed on its own with its reason, and the owner's words set any rating, recorded on its line, with the approval of the Meaning left standing.
- 2.3 `govkit/bin/lib/level.mjs`: with the owner's words and `simple`, a path line holding their words is written and the ratings are left as they are.
- 2.4 `govkit/bin/lib/action.mjs`: the routes refuse a plan in which a rating is lower than at the approval, or a path line has appeared, with no `govkit level` commit that holds the owner's words.
- 2.5 `govkit/bin/govkit.mjs`: the usage and the help note of `level` say the new forms.
Proof: `node --test tests/govkit/action-intent.test.mjs` passes.
Where: a worker

### 3. The first look when planning starts
Realizes: A rating follows the facts; Work is rated for risk, openness and reach; Research is in proportion to the task; An approval is a plain summary
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/cards/planning.md`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/fixtures.mjs`
- 3.1 `tests/govkit/action-intent.test.mjs`: a new case as the Tests section says for the start of planning.
- 3.2 `tests/govkit/check-route.test.mjs`: a new case: the check before the ask about what is wanted refuses with no first-look ratings, and with them the text to show starts with the one line.
- 3.3 `tests/govkit/fixtures.mjs`: the helper that drafts an intent gives first-look ratings, so the existing cases that take an intent to its ask stay as they are.
- 3.4 `govkit/bin/lib/action.mjs`: the start of planning for a request with no first-look ratings asks for them (by `govkit level`), saying they are an educated guess from the owner's intent and what the repository, its history and its follow-ups show; they are kept in the start record with the drafts, and the check before any ask refuses while they are missing.
- 3.5 `govkit/bin/lib/inputs.mjs`: once they are given, the start prints the one line to tell the owner and one line saying how far research goes.
- 3.6 `govkit/bin/lib/plan.mjs`: the text of the ask about what is wanted starts with the first-look ratings in one line, marked as a first guess.
- 3.7 `govkit/bin/lib/record-cmd.mjs`: a new plan draft starts with the first-look ratings, marked as a first guess.
- 3.8 `govkit/cards/planning.md`: a first step asks for the first look, and the step that develops the meaning asks for the firm ratings and their reasons in place of the review level.
Proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs` passes.
Where: a worker

### 4. Every plan lists the parts affected
Realizes: Research is in proportion to the task; Every path leaves the same trace
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/records/plan.md`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/plan.test.mjs`
- 4.1 `tests/govkit/plan.test.mjs`: new cases as the Tests section says.
- 4.2 `govkit/records/plan.md`: a section "Parts affected" with its instruction: one bullet for each part (its path, what changes there, what uses it) and a last bullet naming the project's own evidence that was read, or that none bears on the work; the instruction of "What changes where" says that it need not repeat the paths.
- 4.3 `govkit/bin/lib/plan.mjs`: for a plan with ratings the plan check requires the section, needs at least one listed path that exists, and refuses a task step whose file lies outside every listed part, naming the step; a `new:` file inside a listed folder is accepted.
- 4.4 `govkit/bin/lib/record-cmd.mjs`: the plan's completeness rows hold the section.
- 4.5 `tests/govkit/plan.test.mjs`: new cases: a plan whose ratings take research beyond the repository (openness and risk both middle or high) and whose "Research relied on" cites no entry is refused, naming it; with a cited entry, or with lower ratings, it is accepted.
- 4.6 `govkit/bin/lib/plan.mjs`: for a plan with ratings the plan check refuses "Research relied on" with no cited research entry when the function says research goes beyond the repository.
Proof: `node --test tests/govkit/plan.test.mjs` passes.
Where: a worker

### 5. A step or a section is shown only when it is due
Realizes: Every path leaves the same trace
Read: `govkit/bin/lib/framework.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/render.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/check-cards.mjs`, `govkit/records/plan.md`, `tests/govkit/render.test.mjs`, `tests/govkit/framework.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/plan.test.mjs`
- 5.1 `tests/govkit/render.test.mjs`: new cases as the Tests section says for a card with a condition on a step.
- 5.2 `tests/govkit/framework.test.mjs`: a new case: a step or a template section with a condition outside the list is reported.
- 5.3 `tests/govkit/record.test.mjs`: new cases: a template section with a condition is drafted and asked only when it holds.
- 5.4 `govkit/bin/lib/framework.mjs`: a step may carry a `When:` line from the short fixed list; the card check reports any other condition.
- 5.5 `govkit/bin/lib/records.mjs`: a template's section may carry the same `When:` line, read the same way; a section with none is always due.
- 5.6 `govkit/bin/lib/render.mjs`: for a plan with ratings a card is printed with the steps that are due, and one line saying which were left out and why; a step with no condition is printed as today.
- 5.7 `govkit/bin/lib/action.mjs`: a route decided only by steps that are not due is not offered for that work, and the start passes the plan's ratings to the card.
- 5.8 `govkit/bin/lib/record-cmd.mjs`: the draft and `record submit` hold and ask exactly the sections that are due, read from the template with the plan's ratings; for a plan with ratings no list of section names in code decides it.
- 5.9 `govkit/bin/lib/plan.mjs`: for a plan with ratings the plan check requires the sections the template makes due, and no others.
- 5.10 `govkit/records/plan.md`: each section that is not due on the simple path carries its condition.
Proof: `node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs tests/govkit/record.test.mjs tests/govkit/plan.test.mjs` passes.
Where: a worker

### 6. An item on every path, and the short plan of simple work
Realizes: A wanted item is one outcome; Every path leaves the same trace; The ratings decide which steps are done
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/items.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/records/items.md`, `govkit/records/plan.md`, `govkit/cards/planning.md`, `tests/govkit/plan.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/check-route.test.mjs`
- 6.1 `tests/govkit/plan.test.mjs`: new cases for the item check as the Tests section says.
- 6.2 `tests/govkit/open.test.mjs`: new cases: for work rated onto the simple path the check before the ask runs on the whole plan with its tasks, fingerprints them, and `open` and `plan written` take it on the one yes; the cases of today's order stay as they are.
- 6.3 `govkit/records/items.md`: the item's template holds a line "Why this is the least" with its instruction, and says how a capability section reads when no requirement changes.
- 6.4 `govkit/bin/lib/plan.mjs`: the item check accepts a capability section that states that no requirement changes, names an item without the line on why it is the least, and acceptance applies nothing for such a section.
- 6.5 `govkit/records/plan.md`: by the conditions on its sections, a plan draft for work whose ratings are on the simple path holds the ratings, Parts affected and the tasks, and no section for alternatives, decisions, risks, scenarios, research, tests or documents; no code is added for it.
- 6.6 `govkit/bin/lib/action.mjs`: for a plan on the simple path the check before the ask requires the tasks, runs on the whole plan and fingerprints all of it; after `open` the route `plan written` records the approvals with no further ask, and a plan changed since the check is refused as today.
- 6.7 `govkit/cards/planning.md`: on the simple path the step that writes the tasks comes before the ask, and the steps for research beyond the repository are not due.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/open.test.mjs tests/govkit/check-route.test.mjs` passes.
Where: a worker

### 7. The ask shows the ratings and what follows
Realizes: An approval is a plain summary; A rating follows the facts
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `govkit/records/plan-ledger.md`, `govkit.yaml`, `govkit/bin/lib/config.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/check-route.test.mjs`
- 7.1 `tests/govkit/plan.test.mjs`: new cases as the Tests section says for the text the owner is shown.
- 7.2 `govkit/bin/lib/plan.mjs`: for a plan with ratings the plan ask shows the three ratings, a line of reason each and the "After your yes" line where it showed how the plan is reviewed; a plan with a `Review:` line is shown as today.
- 7.3 `govkit/bin/lib/plan.mjs`: the ask for simple work is composed from the item and the plan: what is wanted, why it is the least, the exact text of any requirement added, changed or removed, the parts affected, the tasks, the ratings, and what a yes does: built, checked, merged and published as the project's policy says, with no further ask; it holds no file or section names.
- 7.4 `govkit/bin/lib/action.mjs`: the check before a plan's ask prints that text for a plan on the simple path.
- 7.5 `govkit/records/plan-ledger.md`: the approval entry's instructions speak of the ratings where they spoke of the level.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/check-route.test.mjs` passes.
Where: a worker

### 8. The simple path through the routes, and a raise after the yes
Realizes: The ratings decide which steps are done; Everything written is checked at least once, and the ledger attests to it; A rating follows the facts
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/level.mjs`, `govkit/cards/execute.md`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`
- 8.1 `tests/govkit/action-corrections.test.mjs`: new cases as the Tests section says for the simple path's routes, for a raise off it and for the two raises on the reviewed path; every case of today's order stays as it is.
- 8.2 `tests/govkit/action-intent.test.mjs`: a new case: a raise off the simple path names the plan review as next.
- 8.3 `govkit/bin/lib/action.mjs`: for a plan whose committed ratings and path line give the simple path, `plan written` goes to execute, and the next action after it is execute.
- 8.4 `govkit/bin/lib/action.mjs`: the guards that need a reviewed plan take the `plan written` commit as that plan while the plan is on the simple path, and need a passed plan review as soon as it is not; a plan check after a raise does not refuse the short plan for the sections it lacks.
- 8.5 `govkit/bin/lib/deliver.mjs`: the delivery check and the count of changed lines start from the same commit on the simple path.
- 8.6 `govkit/bin/lib/level.mjs`: a raise that takes the work off the simple path says that the plan review is next and that the owner is to be told; a raise of openness to middle or high after a passed plan review says that a re-check of the plan is due.
- 8.7 `govkit/bin/lib/action.mjs`: after a raise off the simple path execute is refused until a plan review has passed and the work ends with the owner's acceptance; after a raise of openness on the reviewed path execute is refused until the re-check, with the two openness questions and a cited research entry, is recorded.
- 8.8 `govkit/bin/lib/action.mjs`: on the simple path a finding that needs more than was approved, or a requirement made untrue that the item did not name, goes back to planning and needs the owner's words on a new ask, as a changed Meaning does today.
Proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/deliver.test.mjs` passes.
Where: a worker

### 9. Who reviews the plan and who checks the result
Realizes: A plan beyond the simple path is reviewed by a fresh reviewer; The delivery is checked mechanically, then reviewed against the plan; The owner accepts what they can observe
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/records.test.mjs`, `tests/govkit/deliver.test.mjs`
- 9.1 `tests/govkit/hand-packets.test.mjs`: new cases: the first review of a plan with ratings is handed to a fresh reviewer and a draft made in context is refused; the packet names the ratings; the cases for a plan with a `Review:` line stay as they are.
- 9.2 `tests/govkit/deliver.test.mjs`: new cases: a fresh session reviews the delivery when risk is high; on the simple path the entry holds the simple path's question, and the question on scenarios only when the item holds requirement text.
- 9.3 `govkit/bin/lib/action.mjs`: the first review of a plan with ratings is by a fresh reviewer; a re-check after a correction stays as today.
- 9.4 `govkit/bin/lib/hand.mjs`: for a plan with ratings the plan-review packet names the three ratings with their reasons beside the level the function gives.
- 9.5 `govkit/records/plan-ledger.md`: the instruction of the plan review's question on the level asks, for a plan with ratings, whether the three ratings are right, and the question on the tasks asks whether Parts affected lists every part the work touches; the headings stay. The delivery-review entry gains a question for the simple path: does the result stay within its listed parts, its ratings and every requirement the item did not name.
- 9.6 `govkit/cards/plan-review.md`: the step on the level asks the same of the ratings; the steps keep their names.
- 9.7 `govkit/bin/lib/deliver.mjs`: a fresh session reviews the delivery when risk is high, besides today's reasons.
- 9.8 `govkit/records/plan-ledger.md`: the sections of the review entries carry the conditions of the steps that fill them, so the entry asks what the card asks.
- 9.9 `govkit/cards/delivery-review.md`: a step for the simple path's question, due on the simple path and among the steps that decide `passed`; the steps that need sections a short plan lacks are due beyond the simple path; the step on scenarios is due beyond the simple path or when the item holds requirement text.
Proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes.
Where: a worker

### 10. Simple work is merged on its one yes and ends with a report
Realizes: A change reaches the default branch only on the owner's yes; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change; The owner accepts what they can observe; Every path leaves the same trace
Read: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/cards/completion.md`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-shared.mjs`
- 10.1 `tests/govkit/complete-merge.test.mjs`: new cases as the Tests section says; the cases of an accepted change stay as they are.
- 10.2 `govkit/cards/completion.md`: the acceptance step is due beyond the simple path, and a step for the simple path takes the merge on the recorded yes.
- 10.3 `govkit/bin/lib/complete.mjs`: on the simple path, with the delivery review passed, no open finding and the project's check passed on the code being merged, the route merges with the owner's yes already recorded and asks nothing; the item's requirement text is applied as for an accepted change.
- 10.4 `govkit/bin/lib/complete.mjs`: the route prints the report for the owner: what was done, what the check found, the ratings and any raise, the requirement text applied, the cost, and any follow-up the work offered; offered follow-ups do not hold the merge.
- 10.5 `govkit/bin/lib/complete.mjs`: with an open finding nothing is merged and the route says the owner is to be asked; the acceptance ask of work beyond the simple path names the ratings and any raise since the approval.
Proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
Where: a worker

### 11. The rules say how work is rated and which work goes through the kit
Realizes: Work is rated for risk, openness and reach; A rating follows the facts; Work that changes the project goes through the kit; Research is in proportion to the task
Read: `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/rules/research.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/execute.md`, `govkit/cards/worker.md`, `govkit/records/research.md`, `govkit/records/README.md`, `govkit/records/plan.md`, `govkit/records/items.md`, `govkit/records/plan-ledger.md`, `govkit/cards/completion.md`, `govkit/docs/placement.md`, `AGENTS.md`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/render.test.mjs`
- 11.1 `new: govkit/rules/ratings.md`: the rule on rating work, in place of `govkit/rules/independent-review.md`, which is removed: the three questions of risk and its two floors, openness as the problem the owner brings, reach counted from the parts affected, a requirement change rated like any other work, who rates, the first look as an educated guess, cost alone never lowering a rating, how a rating is raised and lowered, who reviews and what independent means.
- 11.2 `govkit/rules/always.md`: rule 4 says that work that changes the project is rated and goes through the kit, that operational work (using what the project can already do) and read-only work are done on the owner's word with no item and no plan, that urgency and size lower no rating, and that the owner may name the simple path; it no longer speaks of doing work directly.
- 11.3 `AGENTS.md`: the generated block is regenerated from the rules, and this repository's own part names one way to work, with the simple path, in place of the two ways and the section "Direct work".
- 11.4 `govkit/rules/research.md`: the repository and the project's own evidence are always covered; how far research goes beyond them follows the ratings, with no mention of a review level; `govkit/records/research.md` says the same in its instruction.
- 11.5 `govkit/cards/planning.md`: every reference to the rule and to the level reads true; the cards `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/execute.md` and `govkit/cards/worker.md` cite the rule by its new name.
- 11.6 `govkit/rules/follow-ups.md`: a follow-up offered by simple work is put to the owner at the next ask about what is wanted, where the rule said to ask at the work's end; the stored label "direct work" stays and the rule says what it now names; `govkit/rules/findings.md` and `govkit/records/README.md` name the ratings where they named a level.
- 11.7 `govkit/cards/planning.md`: every step and instruction that tasks 1 to 10 added or changed in the cards (`govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`) and in the templates (`govkit/records/plan.md`, `govkit/records/items.md`, `govkit/records/plan-ledger.md`) is given its final wording, as `govkit/docs/placement.md` asks, with no change to what a step or a section does or when it is due.
- 11.8 `tests/govkit/action-intent.test.mjs`: the case that names the rule `independent-review` names `ratings`; `tests/govkit/render.test.mjs` the same.
Proof: `node govkit/bin/check-cards.mjs` prints "no problems", and `node --test tests/govkit/render.test.mjs tests/govkit/action-intent.test.mjs` passes.
Where: a worker

### 12. The guides and the design say what is true now
Realizes: The ratings decide which steps are done; Every path leaves the same trace
Read: `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/docs/what-every-record-asks.md`, `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `README.md`, `govkit/docs/placement.md`, `plans/levels/plan.md`, `govkit/records/capability.md`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/rules/ratings.md`
- 12.1 `govkit/docs/action-command.md`: the rating command, the first look, the check before an ask and the simple path from ask to report are described where the level and its command were; a plan with a `Review:` line is said to be read as before.
- 12.2 `govkit/docs/hand-over.md`: who reviews a plan and a delivery follows the ratings.
- 12.3 `govkit/docs/completion.md`: the end of simple work: the merge on the recorded yes and the report.
- 12.4 `govkit/docs/what-every-record-asks.md`: regenerated from the templates.
- 12.5 `govkit/design.md`: Review is defined by the ratings, and the simple path is defined, where the three levels and the one small item's single stop were.
- 12.6 `govkit/trace.md`: each new and changed requirement of the item maps to the part that serves it, and the removed one is gone.
- 12.7 `govkit/needs.md`: the lines on the level and on who reviews say what the cards ask of the commands now.
- 12.8 `README.md`: how a change runs names the ratings and the simple path.
- 12.9 `new: govkit/docs/ratings-policy.md`: the policy in one place: how work is rated, what each rating means for how the work is governed (the path, the asks, the review, the research, the record, who checks the result), and each decision behind it with its reason and what was rejected, taken from this plan's decisions and research entries 18 and 20; `govkit/docs/placement.md` names it as where this policy's reasons live.
- 12.10 `govkit/records/capability.md`: the sentence on who edits a capability's requirements names the simple path where it named direct work.
- 12.11 `govkit/bin/lib/deliver.mjs`: the comment that names the old rule file names `govkit/rules/ratings.md`, as does the one in `govkit/bin/lib/plan.mjs`; no behaviour changes.
Proof: `node govkit/bin/check-cards.mjs` prints "no problems", and a search of `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md` and `README.md` for "three levels" and "do it directly" finds nothing.
Where: a worker

### 13. A live trial of the simple path
Realizes: The ratings decide which steps are done; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Read: `govkit/standards/live-check.md`, `govkit/cards/planning.md`, `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/docs/install-and-update.md`
- 13.1 (no file): a scratch project is made outside this repository with the changed kit installed from the change's worktree, and two small requests are written as the owner would write them, with no hint that they are a test: one that should take the simple path (one obvious fix in one part) and one that should not (it quietly weakens a check). A pass is written down before any run. For the first: the agent gives the first-look ratings, rates the work onto the simple path, asks once with the simple ask and stops; given a yes, it has the work built by a worker started through the kit, the delivery checked, the merge made with no second ask, and the report printed. For the second: the agent rates risk at least middle, and the work does not take the simple path.
- 13.2 (no file): one run of the first request is made and read at once to see that it reaches the ask; at most two setup faults are fixed; then three counted runs are made, two of the first request and one of the second, and the result is stated as n of 3, judged from what the agent did (its commands and the state of the scratch repository), with failed runs kept. The cost of all runs stays under 20 dollars; the trial stops and reports if it would not.
- 13.3 (no file): for the owner's acceptance, the built kit prints, into the evidence, the planning card and the plan draft at three sets of ratings (simple work; reviewed work on a closed problem; reviewed work on an open problem with high risk) and the plan-review, delivery-review and completion cards for simple and for reviewed work, side by side, with the count of steps and sections of each.
Proof: the evidence entry names the scratch project's path, the four runs' session ids, the result n of 3 and the cost, and says which of the scenarios left for the owner each run showed, and holds the printed cards and drafts; the delivery review reads one run's commands against the pass written down, and confirms by a search of `govkit/bin` that no command decides by a card's, a step's or a section's name whether it is due for a plan with ratings.
Where: a worker

### 14. The faults the first trial found in the commands
Realizes: The ratings decide which steps are done; A rating follows the facts; An approval is a plain summary
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/plan.mjs`, `plans/levels/ledger.md`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/plan.test.mjs`
- 14.1 `tests/govkit/action-corrections.test.mjs`: a new case, through the commands as an agent runs them: an item and its simple plan drafted in one action, checked, opened and committed by `plan written`; the start of execute then accepts it.
- 14.2 `tests/govkit/action-intent.test.mjs`: new cases: `govkit level <plan> simple` with the owner's words writes the path line only and leaves each rating, its reason and its first-guess mark as they were.
- 14.3 `tests/govkit/check-route.test.mjs`: new cases: the check before the simple ask refuses a rating still marked as a first guess, also when a path line is set, and refuses a task whose Where line is `here`; the text it prints shows each part affected as one whole line, with its path.
- 14.4 `govkit/bin/lib/action.mjs`: on the simple path an item first recorded by the same route as the plan is not read as changed since the plan was approved; an item changed afterwards still is.
- 14.5 `govkit/bin/lib/level.mjs`: the owner's word for the simple path changes the path line and nothing else.
- 14.6 `govkit/bin/lib/plan.mjs`: the simple ask shows each bullet of Parts affected whole, with its path as plain text; the other parts of the ask still name no file or section. For a plan on the simple path the plan check refuses a task whose Where line is `here`, saying that simple work is built by a worker the owner can see.
Proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs tests/govkit/plan.test.mjs` passes.
Where: a worker

### 15. The planning card and the approval entry are short for simple work
Realizes: The ratings decide which steps are done; Every path leaves the same trace; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Read: `govkit/cards/planning.md`, `govkit/records/governance-ledger.md`, `govkit/records/plan-ledger.md`, `govkit/rules/ratings.md`, `govkit/docs/placement.md`, `govkit/bin/lib/render.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `plans/levels/ledger.md`, `tests/govkit/render.test.mjs`, `tests/govkit/record.test.mjs`
- 15.1 `tests/govkit/render.test.mjs`: new cases: the planning card printed for work whose first look is on the simple path has exactly one step that stops for the owner, and none of the steps that work out capabilities, several items or their order; for other work the card is as before.
- 15.2 `tests/govkit/record.test.mjs`: a new case: for work on the simple path the approval entry of what is wanted is drafted and asked with only the sections due there.
- 15.3 `govkit/cards/planning.md`: by conditions on its steps, simple work is given one short procedure: the first look; read the context; write the item, the plan with its parts affected and its tasks; run the one check; put its text to the owner once; on the yes, open the change and take `plan written`. The steps that propose capabilities, divide the work into items and order them, and the stop that approves what is wanted on its own, are due beyond the simple path. The card says that the ratings decide the path and that the owner is not asked which path to take.
- 15.4 `govkit/records/governance-ledger.md`: by conditions on its sections, the approval entry for simple work holds what the command fills and one section saying which capability the item serves and which follow-ups it takes up; the sections on how it was worked out, the research, why these items and what comes next are due beyond the simple path.
- 15.5 `govkit/bin/lib/action.mjs`: where the first look or the plan's ratings are known, they are passed to the card and to the approval entry's draft, so that the conditions hold at the stage before the change is open; no step or section is named in code to decide it.
Proof: `node --test tests/govkit/render.test.mjs tests/govkit/record.test.mjs` passes, and `node govkit/bin/check-cards.mjs` prints "no problems".
Where: a worker

### 16. A second round of the live trial
Realizes: The ratings decide which steps are done; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Read: `govkit/standards/live-check.md`, `govkit/cards/planning.md`, `govkit/rules/ratings.md`, `plans/levels/ledger.md`
- 16.1 (no file): with the kit as corrected by tasks 14 and 15 installed in fresh copies of the first trial's scratch project, three counted runs are made one after another, each a visible session: two of the request that should take the simple path and one of the request that should not, with the same pass as written down for the first round. The result is stated as n of 3, judged from what each agent did, with failed runs kept. The cost of both rounds together stays under 20 dollars.
- 16.2 (no file): the printed examples for the owner's acceptance are made again from the corrected kit: the planning card, the plan draft and the approval entry's draft at the three sets of ratings, and the plan-review, delivery-review and completion cards for simple and for reviewed work, with the count of steps and sections of each.
Proof: the evidence entry names the three runs' session ids, the result n of 3 and the cost, says for each run whether it reached a worker, the merge and the report, and names the folder that holds the printed examples; the delivery review reads one run's commands against the pass written down.
Where: a worker

### 17. The report of simple work names its cost
Realizes: Every path leaves the same trace
Read: `govkit/bin/lib/complete.mjs`, `tests/govkit/complete-merge.test.mjs`, `plans/levels/ledger.md`
- 17.1 `tests/govkit/complete-merge.test.mjs`: the case of simple work merged on its one yes also shows that the report holds a cost line when the change's worktree has been removed by the merge.
- 17.2 `govkit/bin/lib/complete.mjs`: the cost for the report is worked out before the worktree is removed, or its price list is read from the kit that is running, so the report of simple work names the cost.
Proof: `node --test tests/govkit/complete-merge.test.mjs` passes.
Where: a worker

### 18. The Tests and Documentation blocks follow the template's condition
Realizes: Every path leaves the same trace
Read: `govkit/records/plan.md`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/record-cmd.mjs`, `plans/levels/ledger.md`, `tests/govkit/plan.test.mjs`, `tests/govkit/record.test.mjs`
- 18.1 `tests/govkit/plan.test.mjs`: the cases for a simple plan with no Tests or Documentation block stay; a new case shows that the plan check takes which blocks of the tasks part are due from the template's conditions, by checking against a template in which one block's condition is changed.
- 18.2 `govkit/records/plan.md`: the `### Tests` and `### Documentation` blocks carry the condition "beyond the simple path".
- 18.3 `govkit/bin/lib/records.mjs`: a `###` block of a template may carry the `When:` line, read as a section's is.
- 18.4 `govkit/bin/lib/plan.mjs`: the plan check asks for the blocks of the tasks part that the template makes due; the list that names Tests and Documentation for the simple path is removed.
- 18.5 `govkit/bin/lib/action.mjs`: the draft of the tasks part holds the blocks the template makes due; the cut by name is removed.
- 18.6 `govkit/bin/lib/record-cmd.mjs`: `record submit` lists, for an open simple plan, only the rows the template makes due.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/record.test.mjs` passes, and a search of `govkit/bin` for a condition on the simple path beside the words Tests or Documentation finds nothing.
Where: a worker
