# completion

## Requirements

### Requirement: A change reaches the default branch only on the owner's yes (R1)
Nothing of a change is merged into the default branch without the owner's yes: their Gate 7 acceptance, or their Gate 0 intent approval when Gate 7 qualifies for auto-merge.

#### Scenario: The owner accepts
- WHEN Gate 7 requires owner acceptance and the owner accepts the change
- THEN the change is merged into the default branch only if the project's check has passed on the code being merged

#### Scenario: A change is withdrawn
- WHEN the owner withdraws a change
- THEN its drafts, and its branch when nothing was built on it, are removed, and the withdrawal is recorded with the owner's words

#### Scenario: Gate 7 auto-merge
- WHEN a change passes Gate 6 with no open finding, the project's check has passed on the code being merged, and Gate 7 returns `auto-merge` (low risk and reach, no manual `owner`-confirmed scenarios, no waivers, and no kit-text limit raises)
- THEN it is merged on the owner's Gate 0 approval, any requirement text its item holds is applied to the capability as approved, and the owner is given a diff and proof report with cost

#### Scenario: Auto-merge blocked by finding
- WHEN a change otherwise eligible for Gate 7 auto-merge has an open finding the agent cannot settle within approved intent
- THEN nothing is merged, and the owner is asked

(plan `mechanical-gates-and-advance`)

### Requirement: The owner accepts what they can observe (R2)
When Gate 7 requires owner acceptance, the owner accepts the change against its scenarios on evidence they can see; when Gate 7 auto-merges, Gate 6 mechanical proofs and review judge them.

#### Scenario: The owner is asked to accept
- WHEN Gate 7 returns `owner-accept`
- THEN the ask says what was delivered, which scenarios a proof has shown, and what is left for the owner to look at, with how to look

#### Scenario: A scenario shown by a proof
- WHEN a scenario was shown by a proof the kit ran
- THEN its line names the proof

#### Scenario: A scenario the owner checks
- WHEN a scenario is for the owner to confirm
- THEN its line records what the owner said they saw, or, when the owner accepts without looking, says "not observed" with their words

#### Scenario: Ticked tasks
- WHEN every task is marked done on a change where Gate 7 returns `owner-accept`
- THEN the change is still put to the owner on its scenarios

#### Scenario: Proof-only change at Gate 7 auto-merge
- WHEN a change qualifies for Gate 7 auto-merge
- THEN Gate 6 verifies every scenario is shown by proof before the merge and prints the diff and proof report

#### Scenario: Part of a change is not accepted
- WHEN the owner does not accept part of a change
- THEN the change is not merged, and what the owner did not accept is recorded as findings

(plan `mechanical-gates-and-advance`)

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
