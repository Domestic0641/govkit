# workflow

## Requirements

### Requirement: Four milestones govern every change (R1)
Every governed change progresses through four milestones—Intent, Plan, Delivered, and Accepted—with no legacy gate numbers or parallel commands.

#### Scenario: Standard four-milestone flow
- WHEN a governed change runs from start to finish
- THEN it passes Intent (owner agrees what is wanted—as one item or an ordered sequence), Plan (approach and tasks written, and reviewed when due; a plan that stays inside the agreed Intent then starts without a stop, also after a correction, and the owner is asked only when it changes the result, the scope or a requirement, adds waiting, stops or upkeep or a risk to live data or runs that the Intent does not name, needs an action that always needs a yes, an exception to the worker rules, later items queued or tests dropped as not worth keeping, or holds a question for the owner), Delivered (built, tested, and reviewed), and Accepted (owner accepts and merges)

#### Scenario: Multi-item sequence saved together
- WHEN Intent proposes multiple wanted items with sufficient thinking and basis, or the Plan of an open change puts part of the work in later items, whether or not the owner wants any started now
- THEN all well-founded items are drafted together, the agent asks the owner to save them all and never discards them or files them as follow-ups without the owner's word, and the owner's single approval of that Intent or Plan, asked with the items named, saves the sequence on `records` with only substantive `Depends on` links (never cautious ordering), opening the starting item(s) at Intent and keeping the rest queued so planning work is not lost

#### Scenario: Planning may propose Intent updates inline
- WHEN research or design during Plan reveals a needed adjustment to Intent (scope, wording, or requirements)
- THEN the planner proposes the Intent change inside the Plan approval ask so the owner's single yes approves both without returning to Intent, except that a changed `## Design` is agreed with the owner first

#### Scenario: A revised Intent can be approved on its own
- WHEN the owner says yes to a revised Intent alone
- THEN that yes is recorded for the Intent only, the Plan still needs its own yes when it has something to ask the owner, and a plan review counts only for the Intent it read

#### Scenario: One progression command
- WHEN an agent or owner advances a change
- THEN `govkit advance <name>` checks the current milestone and dispatches or reports the next step

#### Scenario: Plan checks stop only for substance
- WHEN `advance` checks a plan that is not written yet or has only format gaps
- THEN it names the next step or lists the gaps as notes, and refuses only for a missing decision, reason, task, proof or approval, a worker's task that lists a path no worker may write, a missing, baseline-only or failing pre-review trial for `## Expected lengths`, a comparator-and-unit figure in `Assumes:`, or a `Time:` line promising a faster set, or an incomplete make-or-break assumption (all-low changes exempt), or a failure of the plan check the project names in its settings

#### Scenario: A change already merged reads as finished
- WHEN a change's accepted work is in the default branch and its old branch still exists
- THEN `next` and `status` show it as finished and never ask for its acceptance again

(plan `owner-asks-that-matter`)

### Requirement: Ratings and narrow protected surfaces decide the path (R2)
Risk, openness, and reach ratings determine whether work takes the fast path or isolated worker/review paths, and protected surfaces cover only governance boundaries.

#### Scenario: Fast path for low unprotected work
- WHEN risk, openness, and reach are all low and no protected surface is touched
- THEN the change may run in-context in the current session, skip separate plan review, and skip worktree isolation

#### Scenario: Protected surfaces cover governance boundaries only
- WHEN a change edits ordinary project source code, docs, or tests (including `govkit/bin/` in this repository)
- THEN it is not treated as a protected surface; only `capabilities/`, `AGENTS.md`, `govkit.yaml`, `.github/`, and the kit's policy file are protected

#### Scenario: High risk or protected work isolates cleanly
- WHEN risk or openness is above low, or a protected surface is touched
- THEN execution runs in an isolated change branch/worktree and passes delivery review before acceptance

#### Scenario: Only the owner can lower a rating
- WHEN a previously recorded risk, openness, or reach rating is lowered without the owner's words
- THEN the kit refuses, before any review is started; ratings may be raised on facts, but only the owner can lower them

(plan `kit-distil`)

### Requirement: Execution uses two clean paths and surfaces scope instead of aborting (R3)
A change builds either in-context inside its worktree (checkpointing green after each cohesive slice) or via `govkit` / Paseo-delegated slices, and never aborts on safe adjacent edits outside a guessed file list.

#### Scenario: Cohesive slices run in-context or via Paseo delegation
- WHEN a change moves into execution
- THEN cohesive 1–3 slice or architectural work may run directly in the change worktree session, while well-specified `standard`/`mechanical` slices, cross-provider builds, or unattended multi-slice runs delegate through `govkit` / Paseo (never invisible native coding subagents); a planner that starts in-context may switch remaining slices to Paseo delegation at or below `strong-executor` without asking the owner, provided the approved meaning does not change

#### Scenario: Safe adjacent edits auto-continue
- WHEN a worker edits a safe, unprotected test or helper file outside a task's initial file list
- THEN the runner keeps the edit and records the extra file for delivery review rather than aborting or discarding the work

#### Scenario: Protected or unsafe paths still stop execution
- WHEN a worker touches a protected surface, `.git`, or a path outside the repository
- THEN execution stops and reports the blocker to the planner

#### Scenario: Worker commits nothing
- WHEN a worker finishes a task
- THEN it returns its result and proof output without committing; the runner or planner commits verified work

#### Scenario: Finished tasks stay finished
- WHEN a plan is approved again and a delivered task's text has changed
- THEN no worker starts on that task until the planner states whether it needs rework, and an unchanged result keeps its evidence

#### Scenario: A finished task is re-checked, not rebuilt
- WHEN code under a finished task changes
- THEN its proof is run again, and the task goes back to a worker only if that proof fails

#### Scenario: An unfinished task continues where it stopped
- WHEN a task ends partly done or blocked and the planner settles what stopped it
- THEN `next` and `advance` continue that task without refusing the files its own worker left, while any other change in the worktree still stops the loop

#### Scenario: The same worker is resumed when its approach was sound
- WHEN the planner continues an unfinished task on the same model and its approach was sound
- THEN the planner's direction is saved in the repository and sent to the same worker session, whose result passes the same checks as a new worker's; a wrong approach, a changed model or a session that cannot be reopened gets a fresh worker with the earlier result in its packet

#### Scenario: The quick check runs with each task that touches code
- WHEN a task changes more than documents and the project names a quick check
- THEN that check has to pass with the task's own proof before the task is done, without the plan naming it, a loop runs it again, and a run that takes more than 10 seconds is stopped and holds nothing up

(plan `caught-in-planning`)

### Requirement: Acceptance squash-merges cleanly on the owner's yes (R4)
A change reaches the default branch only on the owner's acceptance, landing as one clean squash commit by default.

#### Scenario: Owner accepts and squash-merges
- WHEN the owner says yes at Accepted
- THEN the change is squash-merged onto the default branch as one commit, capability changes are applied, and cost/timing metrics are recorded

#### Scenario: One yes keeps the follow-ups
- WHEN the owner says yes to an acceptance ask that offers follow-ups
- THEN that one yes keeps every offered follow-up the owner did not turn down

#### Scenario: The preview and acceptance agree
- WHEN `advance --check` previews an acceptance
- THEN it applies the same test as acceptance itself, and anything missing is named before the owner is asked

#### Scenario: Narrow auto-merge exception for all-low unprotected work
- WHEN risk, openness, and reach are all low, no protected surface is touched, no manual scenario or open finding exists, and the project check passes
- THEN the change may squash-merge automatically on the owner's earlier approval without a second stop at Accepted

#### Scenario: Owner-observed checks do not block completion
- WHEN a change includes an outcome the owner observes directly rather than an automated test
- THEN completion presents it for owner confirmation and never blocks on a mechanical proof failure

#### Scenario: Only reviewed code is offered for acceptance
- WHEN code changes after a delivery review passed
- THEN `advance` runs the delivery check and a review of what changed, and files it, before acceptance is offered

(plan `trustworthy-gates-and-placed-prose`)

### Requirement: Whole-kit complexity stays within owner-only caps (R5)
The kit keeps owner-only complexity budgets, on its total code and tests as well as its rules, so governance machinery cannot regrow OSGK-level bloat, and gives each change a code allowance that the owner approves with it.

#### Scenario: Complexity caps enforced by check
- WHEN the kit's check runs
- THEN it enforces caps of at most 120 capability scenarios and 200 lines of policy config, and a cap on the total lines of `govkit/bin/` and of `tests/`; a change that would pass a cap removes as much as it adds, or the owner raises that cap in words that name the new figure

#### Scenario: No dual modes or compatibility bridges
- WHEN a new governance model replaces an old one
- THEN the old model, commands, and fixtures are deleted in the same change rather than kept alongside it

#### Scenario: Each change has its own code allowance
- WHEN a change to the kit is approved and later delivered
- THEN the approval names the growth of `govkit/bin/` it expects, with the reason; delivery shows the actual growth and the size of the whole kit, and stops only when the growth is more than 25% and more than 100 lines over what was approved, until the owner accepts the new figure in their own words

(plan `kit-subtraction`)

### Requirement: Friction triggers simplification before new features (R6)
A project that uses the kit, and the kit itself, adds lasting code or a rule only when its use is worth its later cost; safeguards are built only against problems that are serious and come back, one-off agent mistakes do not become permanent code guards, and friction in recent changes is weighed against new features.

#### Scenario: What is added is weighed before it is agreed
- WHEN an Intent of any Kind is put to the owner
- THEN it says that nothing lasting is added, or gives the benefit, what happens if nothing is done, what is replaced, what later changes will pay and a verdict; the Intent check refuses it while that is missing, the owner is shown the verdict with building nothing as an option, and review compares the answer with what is planned and built

#### Scenario: Two-incidents and surface-first rule
- WHEN a change would add a check, command, setting or record against a problem
- THEN its Intent says how often the problem happened, what it did and whether it can be undone; a mechanical check requires two separate real incidents of a serious problem that a program can detect, and defaults to surfacing the fact to delivery review; a serious problem that takes judgment gets guidance or review; and against a problem that is rare, cheap and easy to undo nothing is built

#### Scenario: Recent changes weighed in a strategic review
- WHEN a strategic review runs
- THEN it compares the recorded cost, time and rework of recent changes with each one's scope, reads which blocking findings of their plan and delivery reviews repeat, and removing repeated friction competes with new features; it proposes for removal each check that the session logs show never stopped anything, unless the check guards against lost work, unwanted publishing or an approval the owner did not give; no fixed time limit or automatic warning applies

(plan `upkeep-asked-at-intent`)

### Requirement: Strategic review before adding, and batched follow-up triage (R7)
Bug fixes and simplifications that add nothing lasting fast-track, while any new addition requires strategic review, follow-ups are reviewed together against the codebase to spot patterns and simplifications, and the owner can ask for that review at any time inside Intent planning.

#### Scenario: Bug fixes and simplifications fast-track
- WHEN a request fixes a bug in existing behaviour or simplifies/deletes existing machinery, and adds no lasting code, rule, check, setting, command or record
- THEN it says so in its Intent and proceeds without a strategic justification hurdle

#### Scenario: Batched follow-up review against the codebase
- WHEN open follow-ups accumulate
- THEN they are reviewed together against the codebase to spot recurring patterns, group related items, and prefer one simplification over piecemeal additions

#### Scenario: Strategic review inside Intent on the owner's request
- WHEN the owner asks, in any words, for strategy work or help choosing what to work on next
- THEN Intent planning runs at full depth against the codebase and objectives, drafts all well-founded candidate items so planning work is preserved, and offers follow-up dispositions and new Intent items as separate groups in one stop so the owner can approve merging and closing follow-ups with or without opening new items

(plan `upkeep-asked-at-intent`)

### Requirement: Each rule of the kit sits in the strongest place that can hold it (R8)
This binds the kit's own repository and no hosted project: there the kit neither asks for a rule's place nor shows the placement policy. A command does or refuses what it can; what a command cannot do is a field of a record; prose holds only what needs judgement, is said once, and sits where the fewest sessions have to read it.

#### Scenario: A plan changes instruction text
- WHEN a plan in the kit's own repository has tasks that add or change text in an instruction file
- THEN it gives each added or changed rule's place and why no stronger place can hold it, and the plan check refuses it, naming the file, while that is missing

#### Scenario: An unplanned edit to instruction text
- WHEN a change in the kit's own repository edits an instruction file its plan gives no place for
- THEN delivery stops until the plan gives it

#### Scenario: Prose goes to the narrowest reader and can be found
- WHEN a rule has to be prose
- THEN it goes in a card if one action needs it, in a standard if one kind of work does, in a shared rule fetched when needed if two or more actions judge by it, and in always-on text only if it must hold before any action or outside them all; each card whose action needs a standard or shared rule names it, or a command gives it with that action's inputs

#### Scenario: Reviews test the place
- WHEN a plan review or delivery review reads such a change
- THEN a rule that a command or record could hold, that repeats one, or that sits where more sessions read it than need it, is a finding

#### Scenario: The owner sees prose that could be stronger
- WHEN a rule stays in prose although a command or record could hold it
- THEN the Plan ask, or the acceptance ask when the plan needed none, says so and why, and it names every rule added to always-on text

(plan `owner-asks-that-matter`)

### Requirement: A direct change that weakens a critical policy warns (R9)
The owner may change anything directly; the kit makes a weakened policy visible and limits nothing.

#### Scenario: A direct commit removes protected text
- WHEN a commit made outside a governed change removes text from a protected file
- THEN `govkit next` names the commit and the files until the next change is accepted, and no command refuses or asks for approval because of it

(plan `testing-and-structure-controls`)

### Requirement: The strategic assessment is recorded with the item (R10)
The Strategy check of an Intent can record which of the owner's priorities an item belongs to, how far it advances the objectives and what effort it takes, with no stop of its own.

#### Scenario: The Intent yes covers the assessment
- WHEN an Intent holds an assessment and the owner says yes to it
- THEN that yes records it, and no other command or question is needed

#### Scenario: A queued item is assessed again
- WHEN the owner says yes to a new assessment of queued items
- THEN one command records it with the owner's words, each item's approval binds its new text, and an item whose Intent differs in anything else is refused

#### Scenario: An assessment guides and never blocks
- WHEN an item has no assessment, or work is started out of turn
- THEN nothing is refused and no reason is asked for

(plan `priority-groups`)

### Requirement: A real design choice is agreed before the detail is written (R11)
When more than one design would do, or code is restructured, the owner agrees a short design or the target shape with the Intent, and the detailed plan follows from it.

#### Scenario: The design is agreed with the Intent
- WHEN Openness is middle or high, or the change is a cleanup, and an Intent is put to the owner
- THEN it holds how the design works, the options and what could go wrong where Openness calls for it, and for a cleanup the modules the code ends with, what each decides and which are pure, or why no code is restructured; one yes covers all of it, the Intent check refuses it while any of it is missing, and the plan names the project's own rule that holds each pure module

#### Scenario: The design changes later
- WHEN a finding or the owner changes the agreed design
- THEN the owner agrees the new design before the plan's detail is rewritten

(plan `standards-a-project-cannot-drop`)
