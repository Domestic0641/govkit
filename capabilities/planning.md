# planning

## Requirements

### Requirement: A stale item is shown as stale (R1)
Every list of wanted items shows a stale item as stale, with the reason, and never as ready.

#### Scenario: A stale item with changed requirements
- WHEN an item's dependencies are delivered and a requirement it changes or removes has changed since the item was approved
- THEN the list shows the item as stale and names the requirement

#### Scenario: A stale item for another reason
- WHEN an item is stale for another reason `govkit open` refuses as stale (it adds a requirement whose name is now taken, or its base is not a commit of the repository)
- THEN the list shows it as stale with that reason

#### Scenario: Only ready items listed
- WHEN only ready items are listed (`govkit items --ready`, "What can be planned now", "Now ready")
- THEN a stale item is not among them

#### Scenario: A stale item approved again
- WHEN the owner approves the stale item again
- THEN the list shows it as ready

#### Scenario: An item that is not stale
- WHEN an item is not stale
- THEN its line reads as it did before

(plan `stale-item-in-lists`)

### Requirement: A wanted item is one outcome (R2)
Each wanted item is one outcome that can be delivered, shown and accepted on its own, and the items are the fewest that deliver what the owner wants.

#### Scenario: A request with several outcomes
- WHEN a request holds outcomes that could each be delivered and accepted alone
- THEN each becomes its own item, and none is a bundle joined only by timing

#### Scenario: Nothing left over
- WHEN the items for a request are put to the owner
- THEN together they deliver all of what the owner asked, with no item the request does not need

#### Scenario: One change, one item
- WHEN an item is taken to plan
- THEN the change delivers that one item, unless the owner chooses to deliver several together

#### Scenario: What an item holds
- WHEN an item is written
- THEN it holds what is needed to deliver the outcome and no more: it says what is wanted, never how it will be built

#### Scenario: An item that changes no requirement
- WHEN a piece of work changes the project and none of its requirements
- THEN its item names the capability it serves and holds no requirement text

(plan `levels`)

### Requirement: The owner is told what can be done next (R3)
When what is wanted has been worked out, the owner is shown the order the items can go in and a recommendation of which to do first, composed from item dependency data rather than a hand-written essay.

#### Scenario: Items that depend on others
- WHEN an item is written
- THEN it names each item it depends on and why, or says that it depends on none

#### Scenario: The recommendation
- WHEN the items are put to the owner
- THEN the command composes the order and next-item recommendation from the items' dependencies and priority, and the owner's choice is recorded

(plan `single-change-artifact`)

### Requirement: A requirement lives in one capability (R4)
Each requirement an item adds goes to the one capability that covers its area.

#### Scenario: An item that touches several capabilities
- WHEN an item adds or changes requirements in more than one capability
- THEN it lists them under each capability, and no requirement appears under two

#### Scenario: A new rule for the project
- WHEN a change adds or alters something the project must do
- THEN it is written as a requirement of one capability, and nowhere else

(plan `direct-20261205`)

### Requirement: Every opportunity to improve is offered as a follow-up (R5)
The agent looks for what could improve the project or the way it works, and offers each thing it finds to the owner as a follow-up; none joins the work in hand by itself.

#### Scenario: Something is noticed
- WHEN the agent notices a bug, or a way the project or its way of working could be better, that belongs to other work
- THEN it offers a follow-up for the capability it belongs to, saying what was seen and why it matters, and carries on with what it was doing; if a similar open follow-up exists, the command warns and names it

#### Scenario: The agent is asked
- WHEN a task's evidence or a review is recorded
- THEN the record asks what could be improved, and each answer with both why it matters and what was seen is offered as a follow-up

#### Scenario: A worker's follow-up omits why or what was seen
- WHEN a worker returns a follow-up with an empty `why` or `seen`
- THEN the kit refuses to file it instead of substituting placeholder text

#### Scenario: The owner decides
- WHEN a follow-up is offered
- THEN it is kept only if the owner agrees, and the owner's words are recorded with it; a follow-up raised by the owner is marked as coming from the owner and keeps that mark

#### Scenario: An ad-hoc request is planned
- WHEN Phase 1 starts without an existing wanted item or an explicit list of follow-up IDs as the complete scope
- THEN the command shows a bounded shortlist of open follow-ups matching the touched capabilities, named files or request terms, owner-raised matches first, and the planner may add matches that address the same work to the item’s `Follow-ups taken up` and ignore the rest without accounting for them

#### Scenario: Pre-scoped work is planned
- WHEN Phase 1 starts from an existing wanted item or an explicit list of follow-up IDs as the complete scope
- THEN the command shows only the linked or named follow-ups and skips the broader lookup

#### Scenario: A follow-up is taken up
- WHEN the owner approves an item that takes up a follow-up
- THEN the follow-up is marked taken and names the item

#### Scenario: A follow-up is merged into another
- WHEN a duplicate or overlapping follow-up is merged into another follow-up (including one already marked `taken`) with the owner's approval
- THEN the merged follow-up records a disposition naming the kept follow-up, and the kept follow-up keeps its status and carries what the merged one added

(plan `slim-ceremony-and-triage`)

### Requirement: The wanted items are one set, planned as a whole (R6)
The project has one list of wanted items, and it shows what each depends on.

#### Scenario: The owner looks at what is wanted
- WHEN the owner asks what is wanted
- THEN they see every item, its state, and what it depends on, with the items that can be started now marked as ready

(plan `direct-20261205`)

### Requirement: A new capability needs a reason (R7)
A capability is proposed as new only when the items' requirements fit no existing capability's purpose.

#### Scenario: Requirements that fit a capability
- WHEN an item's requirements fit an existing capability's purpose
- THEN they go there, and the ask says how the item adds to it

#### Scenario: Requirements that fit none
- WHEN they fit none
- THEN a new capability is proposed, and the ask says what it is and why the item belongs there

#### Scenario: Capabilities proposed
- WHEN capabilities are proposed, for a project with none or with some
- THEN only those the request needs are proposed

(plan `owner-facing-approvals`)

### Requirement: A plan is only a draft until the owner approves it (R8)
Active changes live in one progressive `change.md` (`# Intent`, `# Plan`, `# Delivery`) while queued ideas stay lightweight; until the owner's yes that the work calls for, nothing is built or merged, so a no costs nothing to undo.

#### Scenario: A plan is being drafted
- WHEN an active change is being drafted in `change.md` and the owner has not yet given the yes the work calls for
- THEN nothing is built and nothing is merged; what exists is the progressive `change.md` artifact (with `# Intent`, and `# Plan` once unlocked, preserving task `Verify:` and `Where:` fields) and, where the kit has made the change's place, its branch

#### Scenario: Queued ideas stay lightweight
- WHEN an idea is queued for later work rather than started now
- THEN it is stored as a lightweight queued item without pre-generated `# Plan` or `# Tasks` sections

#### Scenario: The owner says no
- WHEN the owner does not approve the change
- THEN the `change.md` draft is deleted, and the change's branch with it where one was made

(plan `single-change-artifact`)

### Requirement: The meaning is measured by what the owner will observe (R9)
The meaning says, for each scenario, what the owner will see or be able to do, not which test runs.

#### Scenario: How a scenario is shown
- WHEN the meaning says how a scenario will be shown
- THEN it names what the owner will observe, and no test, file or command

#### Scenario: A test detail changes
- WHEN a test or other implementation detail has to change during the work
- THEN it is corrected as implementation and is not put to the owner as a change of meaning

#### Scenario: Implementation listings stay outside meaning
- WHEN a plan revision only updates implementation listings such as affected file lists or kit-text proof rows without changing observable behavior, items, scenarios, exclusions, owner decisions, or restricted actions
- THEN it is corrected as implementation and is not put to the owner as a change of meaning

(plan `simple-revision-no-extra-stop`)

### Requirement: Tasks are written from the code they change (R10)
The planner writes a task only after reading the code it changes.

#### Scenario: The tasks are about to be written
- WHEN the planner comes to write the tasks
- THEN the step that says to read the code first is printed at that moment

#### Scenario: A task that may not be doable
- WHEN the planner cannot tell whether a task can be done as written
- THEN it hands that question to a research worker before the plan goes to review

(plan `observed-proofs-and-cheap-corrections`)

### Requirement: Each task says what it serves and how it will be shown (R11)
Every task of a plan names the requirement it makes true and a small proof that will show it.

#### Scenario: A task is planned
- WHEN a task is written in a plan
- THEN it names the requirement it realizes and the proof that will show it

#### Scenario: A task's proof
- WHEN a task's proof is written
- THEN it is one named test or one short check, not a whole suite or a long job

(plan `direct-20261205`)

### Requirement: A plan says what else was considered and what it assumes (R12)
The meaning the owner approves names the simpler alternatives that were considered, and the risks and assumptions the plan rests on.

#### Scenario: Simpler alternatives
- WHEN a plan's meaning is written
- THEN it says which simpler ways were considered and why each was not chosen, or that none is simpler

#### Scenario: Risks and assumptions
- WHEN a plan's meaning is written
- THEN it says what it assumes and what could go wrong

(plan `direct-20261205`)

### Requirement: Documents say what governs, not what the code shows (R13)
A plan adds a document only for what a reader cannot get from the code.

#### Scenario: A document that repeats the code
- WHEN a planned document would only say what the code already shows
- THEN it is not written

(plan `direct-20261205`)

### Requirement: A project files follow-ups for the kit in the kit (R14)
A follow-up about the kit, noticed in a project that uses it, is offered in the kit's own follow-ups.

#### Scenario: Filed for the kit
- WHEN an agent in a project files a follow-up for the kit
- THEN it is added to the kit's own follow-ups on this host as offered, naming the project it came from, and nothing is written in the project

#### Scenario: The kit is not here
- WHEN the kit's checkout cannot be found on this host
- THEN the follow-up is refused, the refusal says where it looked, and nothing is written

(plan `projects-stay-current`)

### Requirement: Planning runs in two code-rendered phases (R15)
Planning uses one compact additive-reveal card and one transition command (`govkit advance <name>`): before Gate 0 approval it reveals only Intent instructions, and after Gate 0 it unlocks Plan and execution-prep instructions while keeping Intent visible as a locked-by-default reference.

#### Scenario: Intent View before Gate 0 approval
- WHEN planning begins before Gate 0 approval
- THEN the card shows only `# Intent` instructions and `govkit advance <name>`, preventing premature design or task slicing

#### Scenario: Approving a sequence of items
- WHEN the owner approves a proposed sequence of items and chooses what to work on now
- THEN the whole sequence is recorded as lightweight wanted items with its dependencies, and the starting item becomes `change.md`

#### Scenario: Expanded View after Gate 0 approval
- WHEN Gate 0 is approved
- THEN planning unlocks `# Plan` and execution-prep instructions while keeping Intent visible as a locked-by-default reference (printing only the newly unlocked block when the same session continues, or the full combined card once for a fresh session)

#### Scenario: Single transition command
- WHEN the agent finishes a step and runs `govkit advance <name>`
- THEN the command validates, commits, evaluates the seven gates from top to bottom, auto-skips `none`/`skip` gates, dispatches due reviewers or execution loops, and prints a one-line gate trace (`record submit` is optional on the happy path)

#### Scenario: Revising Intent after Gate 0
- WHEN `# Intent` in `change.md` is edited after Gate 0 approval
- THEN its hash change automatically invalidates Gate 0 on the next `govkit advance` and triggers a targeted re-approval

#### Scenario: Findings stop work
- WHEN an open finding exists
- THEN `govkit advance` surfaces findings resolution before allowing approval or build gates to pass

(plan `mechanical-gates-and-advance`)

### Requirement: Tasks are sliced as independently verifiable units with clear edit boundaries (R16)
Every worker task is an independently verifiable unit whose `Write` list keeps the repository self-consistent and green at its boundary, with explicit profile, scope, and verification mode.

#### Scenario: Self-consistent task boundary
- WHEN a plan slices work into tasks
- THEN each task's `Write` list names every file needed to keep the repository self-consistent and green at that task boundary, including production code, direct tests, affected callers, and ratcheted limit files
- THEN high-fan-out refactors use expand-and-contract slicing rather than broken intermediate states, and red-before-green test verification happens within the same task rather than a separate pre-fix test commit

#### Scenario: Orthogonal task parameters
- WHEN a worker task is written in a plan
- THEN it states its starting `Profile`, exact `Write` and `Read` boundaries, and explicit verification mode (`command`, `structural`, or `observation`), without a binary `Mechanical: eligible | ineligible` gate

#### Scenario: A worker weakens a check
- WHEN a worker returns edits for any dispatched task assignment
- THEN the pinned assignment identity, `Write` boundary, and proof terms are checked against the committed task so a worker cannot silently widen scope or alter its proof

(plan `unified-execution-loop`)

### Requirement: Repeatable standards-alignment refactoring process (R17)
Govkit provides a repeatable agent process for hosted projects to audit existing code and tests with mechanical hotspot indicators, rank refactoring candidates, and plan behaviour-preserving refactors against the code-design and testing standards.

#### Scenario: Hosted project triages refactoring candidates
- WHEN the owner starts a standards-alignment refactor through govkit
- THEN the process gathers mechanical hotspot indicators (file size, commit frequency, diff churn, and test timing), ranks candidate seams, and guides a behaviour-preserving refactor plan.

(plan `hosted-project-refactor-process`)
