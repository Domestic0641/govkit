# completion

## Requirements

### Requirement: A change reaches the default branch only on the owner's yes (R1)
Nothing of a change is merged into the default branch without the owner's yes: their acceptance, or on the simple path their yes to its one ask.

#### Scenario: The owner accepts
- WHEN the owner accepts the change
- THEN the change is merged into the default branch only if the project's check has passed on the code being merged

#### Scenario: A change is withdrawn
- WHEN the owner withdraws a change
- THEN its drafts, and its branch when nothing was built on it, are removed, and the withdrawal is recorded with the owner's words

#### Scenario: Simple work is finished
- WHEN work on the simple path is delivered, the check of the delivery has no open finding and the project's check has passed on the code being merged
- THEN it is merged on the owner's yes to its one ask, any requirement text its item holds is applied to the capability exactly as approved, and the owner is given a report of what was done, what the check found and what it cost

#### Scenario: Simple work with a finding left
- WHEN the check of simple work leaves a finding the agent cannot settle within what the owner approved
- THEN nothing is merged, and the owner is asked

(plan `levels`)

### Requirement: The owner accepts what they can observe (R2)
The owner accepts a change against the scenarios of the requirements its items add or change, on evidence they can see; for simple work the check of the delivery judges them.

#### Scenario: The owner is asked to accept
- WHEN a change is put to the owner for acceptance
- THEN the ask says what was delivered, which scenarios a proof has shown, and what is left for the owner to look at, with how to look

#### Scenario: A scenario shown by a proof
- WHEN a scenario was shown by a proof the kit ran
- THEN its line names the proof

#### Scenario: A scenario the owner checks
- WHEN a scenario is for the owner to confirm
- THEN its line records what the owner said they saw, or, when the owner accepts without looking, says "not observed" with their words

#### Scenario: Ticked tasks
- WHEN every task of work beyond the simple path is marked done
- THEN the change is still put to the owner on its scenarios

#### Scenario: Simple work that changes a requirement
- WHEN simple work whose item changes a requirement is delivered
- THEN the check of the delivery judges whether each of its scenarios is shown by evidence, before the merge

#### Scenario: Part of a change is not accepted
- WHEN the owner does not accept part of a change
- THEN the change is not merged, and what the owner did not accept is recorded as findings

(plan `levels`)

### Requirement: Acceptance changes the requirements exactly as the items say (R3)
When a change is accepted, the capabilities' requirements are changed as its items say, and the items are marked delivered.

#### Scenario: A change is accepted
- WHEN the owner accepts a change
- THEN each requirement its items add, change or remove is written into its capability exactly as the item states it, and each item is recorded as delivered

#### Scenario: A requirement changed underneath
- WHEN a requirement an item changes has been changed by other work since the item was approved
- THEN the change is not completed until the owner has approved the item again

(plan `direct-20261205`)

### Requirement: A completed plan is never reopened (R4)
Once a change is accepted, its plan and its ledger stay as they are.

#### Scenario: Something is wrong after acceptance
- WHEN a fault is found in a change that was accepted
- THEN the fix is a new wanted item, and the completed plan is not changed

(plan `direct-20261205`)

### Requirement: No change is stopped for a budget, and its cost is measured afterwards (R5)
A change has no cost limit that stops it; what it cost can be seen once it is done.

#### Scenario: A change costs more than expected
- WHEN a change takes more money, time or messages than expected
- THEN it is not stopped for that reason

#### Scenario: A change is done
- WHEN a change is completed
- THEN the kit can report what it cost in money and time, and how many messages the owner sent

(plan `direct-20261205`)

### Requirement: Predictable completion refusals are visible before delivery passes (R6)
A delivery cannot pass with a known obstacle to applying the approved change.

#### Scenario: The proposed result cannot be accepted
- WHEN delivery is checked before a pass
- THEN check merge compatibility, exact requirement application including duplicates and stale items, approval coverage, exceptions and evidence without changing project state or consuming acceptance, and report all discoverable blockers together

#### Scenario: The default branch moves
- WHEN completion acts after a readiness check
- THEN revalidate final safeguards against the actual merge inputs and invalidate affected evidence without discarding unrelated valid results

(plan `delivery-convergence`)
