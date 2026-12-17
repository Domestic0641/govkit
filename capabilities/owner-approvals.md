# owner-approvals

## Requirements

### Requirement: An approval is a plain summary (R1)
Every approval planning asks of the owner is a plain summary under plain headings, composed by the command from the records, and the summary is what is recorded as approved.

#### Scenario: An intent to approve
- WHEN the owner is asked to approve an intent
- THEN the command composes a slim ask from the items, with the ratings for what starts now (each with its reason): for each item a block headed with its number and title, giving its capability marked new or existing, what it depends on, its Why, What changes and Not included (omitting `Contributes to`, `Why this is the least`, and repetitive boilerplate); and last, what a yes does: the items recorded, their order, the recommendation of what comes next, and for the item or items to begin on, the path their ratings give and when the owner is next asked or told
- THEN the ask names the follow-ups the items take up, but does not require a `Follow-ups read` accounting or keep, merge or drop decisions for unabsorbed or unrelated follow-ups

#### Scenario: A new capability
- WHEN the intent proposes a new capability
- THEN it is explained once, before the items, with what it is

#### Scenario: A meaning to approve
- WHEN the owner is asked to approve a meaning
- THEN the ask gives the plan's summary bullets, the simpler alternatives considered, the risks and assumptions, the work's three ratings with a line of reason each, what follows from them after a yes, and the actions that need the owner's yes, and ends with what a yes does and the choice

#### Scenario: The decisions that are the owner's
- WHEN a plan put to the owner before its review rests on design decisions
- THEN the ask begins with them: each decision with its options, the one recommended and why

#### Scenario: A reviewed plan to approve
- WHEN the owner is asked to approve a plan that was reviewed first
- THEN the ask is that of a meaning, and says before the choice what the review found and what was corrected

#### Scenario: One small item with its plan
- WHEN one small item is asked together with its plan
- THEN the item comes first, then how it will be built, then what a yes does, once, at the end

#### Scenario: Simple work to approve
- WHEN the owner is asked to approve what is wanted and the item to begin on is simple work
- THEN the ask gives that item slimmed (what is wanted, what is not included, and only the added, changed or removed requirement scenarios), the ratings for what starts now (each with its reason) and each action needing the owner's yes that is known; it holds no plan and no tasks, and what a yes does says that the work is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported; for work small enough to do in place it says instead that the session makes the edit itself

#### Scenario: The actions that need a yes
- WHEN a plan is put to the owner
- THEN the ask has a numbered block of the actions on the list that the work needs, one line each with what, where and why, or one line saying there are none, and what a yes does says that only those are taken

#### Scenario: The choice at the end
- WHEN a plan is put to the owner
- THEN the ask ends with one recommended choice, approve and begin, that a yes takes, and lists the others: approve and hold, revise and withdraw, each with what it does

#### Scenario: No record names in the ask
- WHEN the ask is printed
- THEN it holds no record file names and no section names such as "Executive summary"

#### Scenario: A summary written by hand
- WHEN the agent has written its own text where the summary goes
- THEN the command replaces it with the composed text, and that is what the check prints and the approval records as shown

#### Scenario: The full text is not shown
- WHEN the owner is not shown the full record text
- THEN the summary is recorded with the approval; the owner may ask to see the full text

(plan `slim-ceremony-and-triage`)

### Requirement: A new capability needs a reason (R2) (removed)
Moved to `planning`, "A new capability needs a reason".

(plan `direct-20261205`)

### Requirement: The minimum is shown before the approval (R3)
Before an intent or a meaning is approved, the owner is shown what was left out (`Not included` at intent) and what simpler alternatives were weighed and rejected (`Simpler alternatives considered` at plan meaning), without requiring a separate `Why this is the least` item essay.

#### Scenario: An intent or meaning put to the owner
- WHEN an intent or a meaning is put to the owner
- THEN an intent shows `Not included` and a meaning shows `Simpler alternatives considered` and `Not included`, guarding against overengineering without a separate `Why this is the least` paragraph on items

(plan `slim-ceremony-and-triage`)

### Requirement: Planning stops only where a decision is needed (R4)
Planning stops for the owner only to settle something unclear or to approve, and proposes only the capabilities the request needs.

#### Scenario: A clear request
- WHEN the owner's request is clear
- THEN planning goes to its proposal with no stop to say the request back

#### Scenario: An unclear request
- WHEN the request is truly unclear
- THEN planning asks what is unclear, and nothing more, before it proposes

#### Scenario: Approve and plan now
- WHEN the owner chooses "approve and plan now"
- THEN the intent is recorded and the plan's meaning is worked out next with no second ask to begin: by the change's planner, which the kit starts at that yes, or in the same session where the host cannot start one

(plan `one-place-and-owner`)

### Requirement: The meaning is measured by what the owner will observe (R5) (removed)
Moved to `planning`, "The meaning is measured by what the owner will observe".

(plan `direct-20261205`)

### Requirement: What is recorded as approved is what was shown (R6)
An owner's approval is recorded only when the relevant `change.md` section hashes (`# Intent`, `# Plan`, `# Delivery`) and approval metadata are unchanged since the check run before the owner was asked, and the approval record holds only metadata, owner words, and section hashes without hand-written essay sections.

#### Scenario: The check passes
- WHEN the check passes
- THEN it prints the approval's summary as the text to put to the owner and records the hashes of the checked `change.md` sections

#### Scenario: A draft or approval changed after the check
- WHEN a checked `change.md` section or the approval changed after the last check
- THEN the owner route refuses, names which section changed, and says to check again and show the owner the changed text

#### Scenario: Editing another section does not invalidate an approved section
- WHEN `# Plan` or `# Delivery` is edited without changing `# Intent`
- THEN the `# Intent` section hash remains valid and no intent re-approval is triggered

#### Scenario: No check before the owner route
- WHEN no check was run before the owner route
- THEN the owner route refuses and says to check first

#### Scenario: Nothing changed since the check
- WHEN the checked section hashes are unchanged since the last check
- THEN the approval is recorded with the owner's words, section hashes, and the time the check ran, and nothing else is written after the answer

#### Scenario: Above the line vs below the line
- WHEN the kit composes an owner ask from `change.md`
- THEN it shows only above-the-line owner content (intent outcome, Definition of Done, `Not included`, requirement deltas, `Ask:` decisions, `Simpler alternatives considered`, key risks, `owner`-confirmed scenarios, always-ask actions, and delivery diff/proof summary) while keeping `Parts affected`, `Tasks`, test/doc tables, research citations, and unrelated follow-ups below the line (committed and hash-tracked, shown only on request)

#### Scenario: A different next step chosen
- WHEN the owner chooses a next step other than the one the approval recommends
- THEN the route taken records the owner's choice and the approval is not rewritten

(plan `single-change-artifact`)

### Requirement: Every ask can be answered with one word (R7)
Every ask to the owner lays out the options, recommends one, and says what a one-word yes will do, with one decision per yes.

#### Scenario: A decision put to the owner
- WHEN the owner is asked to decide
- THEN the ask lays out the options, recommends one, and ends by saying what a yes will do

#### Scenario: A change accepted with one yes
- WHEN the owner is asked to accept a change
- THEN one yes accepts it, merges it and keeps every follow-up offered to the owner during the change

(plan `observed-proofs-and-cheap-corrections`)

### Requirement: The owner is stopped only to approve what is wanted, to approve the plan and to accept the change (R8)
A change stops for the owner only at the gates that return `owner-stop` or `owner-accept` (Gate 0 Intent, Gate 2 Design Stop or Gate 4 Pre-Build Stop, and Gate 7 Completion when not auto-merged), and never at any other point unless only the owner can settle it or an unapproved always-ask action is needed.

#### Scenario: Auto-merged low-risk change
- WHEN a change passes with Gate 2 skipped, Gate 4 auto-proceeding, and Gate 7 returning `auto-merge`
- THEN the owner is asked once at Gate 0 before anything is built and given a diff and proof report at the end

#### Scenario: Change with design or pre-build stop and acceptance
- WHEN a change triggers Gate 2 or Gate 4 and Gate 7 returns `owner-accept`
- THEN the owner is stopped only at those due gates (at most three stops on the happy path, since Gate 2 and Gate 4 are mutually exclusive)

#### Scenario: What is wanted is worked out in conversation
- WHEN planning works out what is wanted before Gate 0
- THEN the agent may talk it through with the owner for as long as it takes, and the result is approved once at Gate 0

#### Scenario: Several things to ask in one action
- WHEN a gate needs more than one answer from the owner
- THEN the agent works out all of them first and asks them in one stop, each with its own recommendation, and a yes is taken only for the decision it answers

#### Scenario: A question the agent can settle
- WHEN a question's answer would not change the outcome, or the repository answers it
- THEN the owner is not asked

#### Scenario: A question only the owner can answer
- WHEN the work cannot go on truthfully without something only the owner knows or decides
- THEN the agent stops and asks that one question

(plan `mechanical-gates-and-advance`)

### Requirement: The owner is spoken to in plain everyday words (R9)
Whatever the agent writes for the owner can be read quickly by someone who does not know the kit.

#### Scenario: The agent writes to the owner
- WHEN the agent asks, reports or explains something to the owner
- THEN it uses plain everyday words in short paragraphs or bullets, puts the practical point first, and says what changes for the owner and what could go wrong

#### Scenario: Something with a code or a number
- WHEN the agent mentions a finding, an item, a requirement or anything else that has a code
- THEN it says what the thing is in plain words first, with the code in brackets after it

(plan `direct-20261205`)

### Requirement: Approved work can be held (R10)
The owner may approve a plan and hold it, and nothing is built until the owner says to go ahead.

#### Scenario: Work beyond the simple path is held
- WHEN the owner chooses approve and hold for work beyond the simple path
- THEN its tasks are written and the plan is reviewed, and the work waits before anything is built

#### Scenario: Simple work is held
- WHEN the owner approves what is wanted for simple work and says to stop there
- THEN the item is recorded as wanted and nothing is planned or built

#### Scenario: The owner says to go ahead
- WHEN the owner says to go ahead with held work
- THEN their words are recorded and the build starts

#### Scenario: Where things stand
- WHEN the state of the work is shown
- THEN held work is shown as held

(plan `simple-work-approved-by-its-item`)
