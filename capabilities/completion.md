# completion

## Requirements

### Requirement: A change is built on its own branch (R1)
The work of a change is kept apart from the default branch until the owner accepts it.

#### Scenario: Before the owner's yes
- WHEN a plan is being drafted and the owner has not yet approved it
- THEN nothing is committed and no branch exists; a no leaves only drafts to delete

#### Scenario: The owner approves the plan
- WHEN the owner approves a plan's meaning
- THEN the change gets its own branch, and all its work and records are committed there

#### Scenario: The owner accepts
- WHEN the owner accepts the change
- THEN the project's check is run, and only if it passes is the change merged into the default branch

#### Scenario: A change is withdrawn
- WHEN the owner withdraws a change
- THEN its drafts, and its branch when nothing was built on it, are removed, and the withdrawal is recorded with the owner's words

(plan `direct-20261205`)

### Requirement: The owner accepts what they can observe (R2)
The owner accepts a change against the scenarios of the requirements its items add or change, on evidence they can see.

#### Scenario: The owner is asked to accept
- WHEN a change is put to the owner for acceptance
- THEN the ask says what was delivered, which scenarios a proof has shown, and what is left for the owner to look at, with how to look

#### Scenario: A scenario shown by a proof
- WHEN a scenario was shown by a proof the kit ran
- THEN its line names the proof

#### Scenario: A scenario the owner checks
- WHEN a scenario is for the owner to confirm
- THEN its line records what the owner said they saw, or their words accepting it without looking

#### Scenario: Ticked tasks
- WHEN every task is marked done
- THEN that alone shows nothing; a change is accepted only on its scenarios

#### Scenario: Part of a change is not accepted
- WHEN the owner does not accept part of a change
- THEN the record says what was not accepted, and the change is not merged as accepted

(plan `direct-20261205`)

### Requirement: Acceptance changes the requirements exactly as the items say (R3)
When a change is accepted, the capabilities' requirements are changed as its items say, and the items are marked delivered.

#### Scenario: A change is accepted
- WHEN the owner accepts a change
- THEN each requirement its items add, change or remove is written into its capability exactly as the item states it, and each item is recorded as delivered

#### Scenario: A requirement changed underneath
- WHEN a requirement an item changes has been changed by other work since the item was approved
- THEN the change is not completed until the owner has approved the item again

#### Scenario: Follow-ups the change answered
- WHEN an accepted change's items took up follow-ups
- THEN those follow-ups are recorded as taken

(plan `direct-20261205`)
