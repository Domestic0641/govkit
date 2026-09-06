## ADDED Requirements

### Requirement: Change Review verifies documentation conformity and actual surfaces

When documentation is material to delivered change review, Change Review
SHALL first establish the approved Documentation Plan, relevant tasks and
proof, accepted requirements, and reviewed corrections. It SHALL verify every
required action, planned owner-consumer relationship, retained local
prerequisite or constraint, and any unplanned omission exposed by delivery. A
completed task checkbox SHALL NOT prove conformity.

Change Review SHALL then independently inspect every new or materially revised
document, directly affected consumer, changed human or agent entry point,
guide, reference, navigation surface, summary, intentional synchronized copy,
required generated documentation, and the smallest complete related-document
set needed for the result. It SHALL apply all applicable Documentation
requirements to the real surfaces. Checked tasks, resolving links, nominal
canonical ownership, Fresh Reader passage, or conformity with a flawed plan
SHALL NOT establish a pass.

Copied shared content SHALL be a documentation-architecture defect when
deleting it and retaining the canonical reference plus justified local content
would lose no necessary audience-specific action, constraint, navigation, or
understanding. Change Review SHALL remain read-only and SHALL route
implementation-only defects through the existing Execute correction route,
plan defects through Change Update -> Plan Review -> Execute -> originating
Change Review, and strategic defects through the existing roadmap route.

#### Scenario: Checked tasks leave duplicated consumer procedure
- **WHEN** all planned documentation tasks are checked but one consumer repeats most of its canonical owner's procedure without justified local purpose
- **THEN** Change Review fails the normative delivered-documentation assessment

#### Scenario: Plan-conformant procedure is difficult to follow
- **WHEN** delivery exactly matches the approved plan but the resulting procedure materially violates an applicable Documentation requirement
- **THEN** Change Review records the defect and Stage 2 routes it as a plan or implementation-only correction according to its cause

#### Scenario: Planned action is missing from good documents
- **WHEN** individual changed documents are sound but one approved Documentation Plan action was not delivered
- **THEN** Change Review fails approved-plan conformity
