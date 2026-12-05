# records

## Requirements

### Requirement: Decisions, approvals and evidence are committed (R1)
The repository is the source of truth: what was decided, approved and shown counts once it is committed.

#### Scenario: An action begins
- WHEN an action begins
- THEN the command gives it its inputs from the repository, and it does not work from memory of the conversation

#### Scenario: Something is relied on
- WHEN a decision, an approval or a piece of evidence is to be relied on, handed over, or left at a stop
- THEN it is committed first

#### Scenario: The conversation and the repository differ
- WHEN what was said in conversation differs from what the repository holds
- THEN the repository stands, and the owner is told of the difference

(plan `direct-20261205`)

### Requirement: A complete record is what lets an action go on (R2)
Every action has records to fill, and it takes a route only when they are complete.

#### Scenario: An action is entered
- WHEN an action begins
- THEN the command creates every record the action must provide and prints, for each section, what to answer and how to judge the answer

#### Scenario: A record is submitted
- WHEN the agent submits a record
- THEN the command confirms what it received and says of each part whether it is complete, missing or wrongly formed

#### Scenario: Something is missing or wrong
- WHEN a part of a record is missing or wrongly formed, at a submit or at a route
- THEN the message gives that part's instruction and the command that corrects it

#### Scenario: A route with an incomplete record
- WHEN a route is taken while a record it commits is incomplete
- THEN the route is refused and nothing is committed

#### Scenario: A record that cannot be completed truthfully
- WHEN the agent cannot complete a record truthfully
- THEN the action is blocked, the blocker is written as a finding, and nothing is reconstructed or guessed

(plan `direct-20261205`)

### Requirement: A command checks a record's form, and a reader judges its content (R3)
A command decides whether a record is complete by its structure, never by the words of an answer.

#### Scenario: An answer in the agent's own words
- WHEN a section holds an answer
- THEN the command accepts or refuses it on whether it is there and well formed, and does not look for particular words or count them

#### Scenario: A name from another record
- WHEN a record refers to a requirement, a scenario, an item or a ledger entry
- THEN the name must match one that exists exactly, and a miss lists the names to choose from

#### Scenario: A section that does not apply
- WHEN a section does not apply to the work
- THEN the agent answers "not applicable" with the reason, and that is a complete answer

(plan `direct-20261205`)

### Requirement: The command writes what it already knows (R4)
The agent writes only its own judgments; whatever the command can take from the repository or from the route, it writes itself.

#### Scenario: The owner's words
- WHEN a route records an owner's decision
- THEN the command writes the owner's words into the record from the route

#### Scenario: Fixed forms
- WHEN a record needs something with a fixed form that other records already give, such as a task's number, its proof, or a row for each scenario
- THEN the command fills it in when it creates the record

(plan `direct-20261205`)

### Requirement: Each delivered task traces to what it serves (R5)
A delivered task can be followed through its records to the requirement it makes true and the scenario that shows it.

#### Scenario: A task is planned
- WHEN a task is written in a plan
- THEN it names the requirement it realizes and the proof that will show it

#### Scenario: A scenario is accepted
- WHEN a change is completed
- THEN each scenario of the items' requirements has a line saying how it was shown and who confirmed it

(plan `direct-20261205`)

### Requirement: Records are safe to keep (R6)
No record holds credentials, personal data or raw transcripts.

#### Scenario: Something unsafe would be recorded
- WHEN an answer, a proof's output or the owner's words would put a credential, personal data or a raw transcript into a record
- THEN it is left out or described instead

(plan `direct-20261205`)

### Requirement: What governs is written once (R7)
The requirements and policies that govern the project are written once, in the capability they belong to; what the code itself shows is not documented again.

#### Scenario: A new rule for the project
- WHEN a change adds or alters something the project must do
- THEN it is written as a requirement of one capability, and nowhere else

#### Scenario: A document that repeats the code
- WHEN a planned document would only say what the code already shows
- THEN it is not written

(plan `direct-20261205`)
