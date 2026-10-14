## MODIFIED Requirements

### Requirement: Plans name anticipated effects and cross-host steps
Change Initiate SHALL list foreseeable external effects, such as downloads, paid
model calls, private data access or publication, and any step that must run on
another host or environment, with purpose, targets, limits, safeguards and stop
conditions. For runs that touch real systems, cost money or take a long time it
SHALL add recovery terms under the shared recovery standard, naming what each
run holds fixed, its retry budget and its time limit, and freezing nothing else.
It SHALL distinguish effects suitable for bounded approval at Execute entry from
consequential decisions requiring later approval. Planning SHALL NOT grant
permission for them.

#### Scenario: Delivery needs another host
- **WHEN** a required test or operation must run on a different host or environment
- **THEN** the plan names that step, its host, purpose, and limits in its tasks and evidence plan, and execution asks the owner before using any available remote access for it

#### Scenario: A live run needs recovery terms
- **WHEN** the plan proposes a live, paid, external, shared-system or long-running run
- **THEN** its recovery terms name what the run holds fixed and its retry budget, and leave setup the run does not test correctable during execution

### Requirement: Finite recovery envelopes are optional and bounded
A recovery envelope SHALL be optional and SHALL follow the shared recovery
standard. When one is approved, it SHALL name its maximum successors, repeated
checks, cumulative limits, unchanged decisions, and conditions that stop for
new approval. It MAY name expected failures and their repairs; a known-cause
repair that leaves every fixed decision unchanged needs no advance pairing. It
SHALL NOT authorize a repair chosen because of the observed treatment result.
A plan that makes failure terminal SHALL state that no successor is
authorized.

#### Scenario: The owner approves finite technical recovery
- **WHEN** predictable technical failures can be repaired without changing the experiment's approved meaning or risk
- **THEN** the plan may authorize a fixed number of separately identified and requalified successor generations with exact cumulative limits and stops

#### Scenario: Small experiment needs only a small trace
- **WHEN** a simple experiment has one direct observation, no derived measure, one checked comparison rule, and no approved recovery
- **THEN** initiation records that small complete path and the no-successor stop without adding unrelated schemas, telemetry, or recovery machinery
