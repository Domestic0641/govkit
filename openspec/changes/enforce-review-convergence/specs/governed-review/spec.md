## MODIFIED Requirements

### Requirement: Bounded corrections converge in at most two batches
The review owner SHALL complete Stage 1 before mutation, disposition all findings into one consolidated batch, and perform the bounded recheck without a reviewer. It MAY permit one further batch only for a defect introduced or exposed by the first. Each review SHALL record its round and correction cycle in its own record and count them across baselines and sessions. At the limit Stage 2 SHALL stop with an owner decision packet unless the record holds the owner's decision to continue.

#### Scenario: Bounded recheck finds another defect
- **WHEN** the first bounded recheck finds a defect newly introduced or exposed by the consolidated batch
- **THEN** Stage 2 may route one follow-up batch and SHALL stop if another blocking cycle remains

#### Scenario: Limit reached
- **WHEN** Stage 2 at correction cycle 2 finds another blocking item
- **THEN** it routes no correction and returns an owner decision packet naming what is blocking, the corrections tried, the options and a recommendation

#### Scenario: New session does not reset the count
- **WHEN** a review continues in a different session or against a new baseline
- **THEN** it reads the recorded round and correction cycle and continues the same count

## ADDED Requirements

### Requirement: Confirmed corrections return as bounded
A return whose changed surfaces and direct effects stay inside its confirmed correction packet SHALL be classified `bounded`, including protected meaning the packet changed with owner approval. It SHALL be `effectively new` only when it goes beyond the packet into replacement-level reframing, extensive interacting modifications or cumulative effects.

#### Scenario: Owner-approved meaning correction returns
- **WHEN** Change Update returns exactly the owner-approved correction that changed one requirement
- **THEN** Preflight records `bounded` coverage and Stage 1 stays in the presiding context
