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

#### Scenario: What the command already knows
- WHEN a record needs something the command can take from the repository or from the route, such as the owner's words, a task's number, its proof, or a row for each scenario
- THEN the command writes it, and the agent writes only its own judgments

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

### Requirement: Records are safe to keep (R4)
No record holds credentials, personal data or raw transcripts.

#### Scenario: Something unsafe would be recorded
- WHEN an answer, a proof's output or the owner's words would put a credential, personal data or a raw transcript into a record
- THEN it is left out or described instead

(plan `direct-20261205`)

### Requirement: A card reaches the agent whole (R5)
Every line written in a step of a card is shown to the agent the card is printed for, or the card is refused.

#### Scenario: A step line the reader does not know
- WHEN a step of a card holds a line that is not one of the step's known fields, nor the continuation of one, nor part of the step's opening text
- THEN the check of the cards refuses the card and names the card, the step and the line

#### Scenario: The kit's own cards
- WHEN the kit's cards are checked
- THEN no line of any step is missing from the card as printed for an agent or put in a worker's packet

(plan `card-lines-kept`)
