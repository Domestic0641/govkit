# owner-approvals

## Requirements

### Requirement: An approval is a plain summary (R1)
Every approval planning asks of the owner is a plain summary under plain headings, composed by the command from the records, and the summary is what is recorded as approved.

#### Scenario: An intent to approve
- WHEN the owner is asked to approve an intent
- THEN the command composes the ask from the items, after one line with the first-look ratings: for each item a block headed with its number and title, giving its capability marked new or existing, what it depends on, its Why, What changes and Not included; and last, what a yes does: the items recorded, their order and the recommendation of what comes next

#### Scenario: A new capability
- WHEN the intent proposes a new capability
- THEN it is explained once, before the items, with what it is

#### Scenario: A meaning to approve
- WHEN the owner is asked to approve a meaning
- THEN the ask gives the plan's summary bullets, what changes where, the simpler alternatives considered, the risks and assumptions, the work's three ratings with a line of reason each, what follows from them after a yes, and the actions that need the owner's yes, and ends with what a yes does and the choice

#### Scenario: One small item with its plan
- WHEN one small item is asked together with its plan
- THEN the item comes first, then how it will be built, then what a yes does, once, at the end

#### Scenario: Simple work to approve
- WHEN the owner is asked to approve simple work
- THEN the ask gives the item (what is wanted, why this is the least that does it, and the exact text of any requirement added, changed or removed), the parts affected, the tasks, the three ratings and the actions that need the owner's yes, and ends with what a yes does: the work is built, checked, merged and published as the project's policy says, with no further ask; then the choice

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

(plan `risky-effects-and-hold`)

### Requirement: A new capability needs a reason (R2) (removed)
Moved to `planning`, "A new capability needs a reason".

(plan `direct-20261205`)

### Requirement: The minimum is shown before the approval (R3)
Before an intent or a meaning is approved, the owner is shown why it is the least that does what was asked.

#### Scenario: An intent or meaning put to the owner
- WHEN an intent or a meaning is put to the owner
- THEN the ask says what was considered and left out, and why each part that remains is needed

(plan `owner-facing-approvals`)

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
- THEN the intent is recorded and planning carries on to the meaning in the same session, with no second start

#### Scenario: One small item
- WHEN the intent is one small item
- THEN the intent and the meaning are approved in one stop

(plan `owner-facing-approvals`)

### Requirement: The meaning is measured by what the owner will observe (R5) (removed)
Moved to `planning`, "The meaning is measured by what the owner will observe".

(plan `direct-20261205`)

### Requirement: What is recorded as approved is what was shown (R6)
An owner's approval is recorded only when the drafts and the approval, with the summary put to the owner, are unchanged since the check run before the owner was asked, and the approval says when that check ran.

#### Scenario: The check passes
- WHEN the check passes
- THEN it prints the approval's summary as the text to put to the owner

#### Scenario: A draft or approval changed after the check
- WHEN a draft or the approval changed after the last check
- THEN the owner route refuses, names what changed, and says to check again and show the owner the changed text

#### Scenario: No check before the owner route
- WHEN no check was run before the owner route
- THEN the owner route refuses and says to check first

#### Scenario: Nothing changed since the check
- WHEN everything is unchanged since the last check
- THEN the approval is recorded with the owner's words and the time the check ran, and nothing else is written after the answer

#### Scenario: A different next step chosen
- WHEN the owner chooses a next step other than the one the approval recommends
- THEN the route taken records the owner's choice and the approval is not rewritten

(plan `observed-proofs-and-cheap-corrections`)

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
A change stops for the owner to approve what is wanted, to approve the plan and to accept the change, simple work stops once, and no work stops at any other point unless only the owner can settle it or an action on the list that the owner has not approved is needed.

#### Scenario: Simple work
- WHEN work on the simple path runs from request to merge
- THEN the owner is asked once, before anything is built, and is given a report at the end

#### Scenario: A change with nothing unusual
- WHEN work beyond the simple path runs from request to merge and no finding touches what the owner approved
- THEN the owner is asked at those three points only, or at two when one small item is approved together with its plan

#### Scenario: What is wanted is worked out in conversation
- WHEN planning works out what is wanted
- THEN the agent may talk it through with the owner for as long as it takes, and the result is approved once, at the end

#### Scenario: Several things to ask in one action
- WHEN an action needs more than one answer from the owner
- THEN the agent works out all of them first and asks them in one stop, each with its own recommendation, and a yes is taken only for the decision it answers

#### Scenario: A question the agent can settle
- WHEN a question's answer would not change the outcome, or the repository answers it
- THEN the owner is not asked

#### Scenario: A question only the owner can answer
- WHEN the work cannot go on truthfully without something only the owner knows or decides
- THEN the agent stops and asks that one question

(plan `risky-effects-and-hold`)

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
- WHEN the owner chooses approve and hold for simple work
- THEN nothing is built

#### Scenario: The owner says to go ahead
- WHEN the owner says to go ahead with held work
- THEN their words are recorded and the build starts

#### Scenario: Where things stand
- WHEN the state of the work is shown
- THEN held work is shown as held

(plan `risky-effects-and-hold`)
