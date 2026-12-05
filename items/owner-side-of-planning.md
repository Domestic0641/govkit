# Planning asks the owner only what needs deciding, in plain words first, with the minimum shown and a meaning the owner can observe.

## Why
The owner meets planning as a short conversation: no stop just to repeat
the request back; only the capabilities the request needs, each new one
with its reason; each approval a plain summary (each item's overview with
its capability highlighted, what it does in practice, what a yes sets
going, and what was left out as not needed), recorded with the approval.
"Approve and plan now" carries straight on to the plan, and a small item
is approved in one stop. The plan's "Measured by" says what the owner will
see, so a test detail never comes back to the owner as a change of meaning.
The constitution's clause 9 changes to match: the owner approves a plain
summary, not the exact record text.

## What changes
- (see Why; written before this layout)

## Not included
Whether the recorded text matches what was shown: that is the item
`approved-is-shown`. Who does the tasks and the reviews: that is the item
`fresh-workers-do-the-work`. The old kit's naming of risky effects one by
one, and "approve but hold" before execution (their follow-up stays open).
The Budget line's unit and other small unclear points of the planning
inputs.

## Depends on
none

## Capability: owner-approvals

### Added requirements

#### Requirement: An approval is a plain summary
Every approval planning asks of the owner is a plain summary, and the summary is what is recorded as approved.

##### Scenario: An intent to approve
- WHEN the owner is asked to approve an intent
- THEN the ask gives each item's overview with its capability highlighted: for a new capability, what it is and why the item belongs there; for an existing one, how the item adds to it; and it says what a yes sets going

##### Scenario: A meaning to approve
- WHEN the owner is asked to approve a meaning
- THEN the ask says in plain words what will be built, what it does in practice and what a yes sets going

##### Scenario: The full text is not shown
- WHEN the owner is not shown the full record text
- THEN the records are written to match the summary, and the summary is recorded with the approval; the owner may ask to see the full text

#### Requirement: A new capability needs a reason
A capability is proposed as new only when the items' requirements fit no existing capability's purpose.

##### Scenario: Requirements that fit a capability
- WHEN an item's requirements fit an existing capability's purpose
- THEN they go there, and the ask says how the item adds to it

##### Scenario: Requirements that fit none
- WHEN they fit none
- THEN a new capability is proposed, and the ask says what it is and why the item belongs there

#### Requirement: The minimum is shown before the approval
Before an intent or a meaning is approved, the owner is shown why it is the least that does what was asked.

##### Scenario: An intent or meaning put to the owner
- WHEN an intent or a meaning is put to the owner
- THEN the ask says what was considered and left out, and why each part that remains is needed

#### Requirement: Planning stops only where a decision is needed
Planning stops for the owner only to settle something unclear or to approve, and proposes only the capabilities the request needs.

##### Scenario: A clear request
- WHEN the owner's request is clear
- THEN planning goes to its proposal with no stop to say the request back

##### Scenario: An unclear request
- WHEN the request is truly unclear
- THEN planning asks what is unclear, and nothing more, before it proposes

##### Scenario: Capabilities proposed
- WHEN capabilities are proposed, for a project with none or with some
- THEN only those the request needs are proposed

##### Scenario: Approve and plan now
- WHEN the owner chooses "approve and plan now"
- THEN the intent is recorded and planning carries on to the meaning in the same session, with no second start

##### Scenario: One small item
- WHEN the intent is one small item
- THEN the intent and the meaning are approved in one stop

#### Requirement: The meaning is measured by what the owner will observe
The meaning says, for each scenario, what the owner will see or be able to do, not which test runs.

##### Scenario: How a scenario is shown
- WHEN the meaning says how a scenario will be shown
- THEN it names what the owner will observe, and no test, file or command

##### Scenario: A test detail changes
- WHEN a test or other implementation detail has to change during the work
- THEN it is corrected as implementation and is not put to the owner as a change of meaning

## Follow-ups taken up
- what-the-owner-is-asked-to-approve-shoul-20261204
- the-proposed-capabilities-and-wanted-ite-20261204
- planning-stops-to-say-the-request-back-o-20261204
- the-planning-card-s-scope-step-asks-for-20261204
- approve-and-plan-now-has-no-route-of-its-20261204
- minimum-sufficiency-is-always-considered-20261204
- the-kit-should-tell-an-implementation-co-20261204

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-04
- session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
- authority: Approve
- base: b80a089d040937d90d5c0d647c0f306bd12856fd
- summary: Planning asks the owner only what needs deciding, in plain words first, with the minimum shown and a meaning the owner can observe.
- status: wanted
- note:
