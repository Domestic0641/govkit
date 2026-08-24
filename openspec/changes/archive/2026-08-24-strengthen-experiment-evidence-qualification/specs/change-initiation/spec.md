## MODIFIED Requirements

### Requirement: Experiment plans explain how trustworthy evidence will be produced
When a change includes an experiment, Change Initiate SHALL plan:

- the question and evidence inherited from the experiment-value gate;
- each decision-critical measure's unit, observation boundary, authoritative
  source, derivation, ambiguity handling, and safe provenance;
- the response fields and terminal criteria that feed each measure and their
  actual validator, optional adapter, measurement derivation, scorer, and
  summary-admission path;
- the applicable parts of the real experiment route and how they will be
  checked against independent known answers before scoring;
- any relevant omission and why it cannot affect the claim, an important
  failure, privacy, containment, or interpretation;
- requested, selected, and independently observed runtime-setting claims and
  the effect of an unavailable actual value;
- prerequisites that must pass before implementation and those that must pass
  before scored dispatch;
- setup and run identities, assignment recording, terminal states, diagnostics,
  recovery, and separately stated evidence claims;
- the installed documentation and maintenance-only proof assets; and
- any finite recovery envelope approved by the owner.

A recovery envelope SHALL be optional. When one is approved, each eligible
failure-and-repair pair SHALL name its maximum successors, permitted repair,
repeated checks, cumulative limits, unchanged decisions, and conditions that
stop for new approval. It SHALL NOT authorize a repair chosen because of the
observed treatment result. A plan with no recovery SHALL state that no
successor is authorized.

The plan SHALL NOT authorize a manual comparison outside the checked evidence
path, a universal apparatus, or raw transcript retention.

#### Scenario: The plan checks only what matters
- **WHEN** a worthwhile experiment has known evidence needs and failure risks
- **THEN** the plan includes the smallest set of checks, diagnostics, recovery rules, documentation, and proof needed to make its result safe and interpretable

#### Scenario: A maintenance example proves an installed rule
- **WHEN** this repository uses an example apparatus and fixtures to prove the reusable method
- **THEN** the plan keeps those assets outside the installed package and requires a consumer-installation check

#### Scenario: The owner approves finite technical recovery
- **WHEN** predictable technical failures can be repaired without changing the experiment's approved meaning or risk
- **THEN** the plan may authorize a fixed number of separately identified and requalified successor generations with exact cumulative limits and stops

#### Scenario: Required cost evidence is missing before build
- **WHEN** a plan makes a credible cost or break-even estimate a prerequisite to implementation but provides no feasible method and expected result for it
- **THEN** initiation does not treat the plan as Apply-ready for implementation

#### Scenario: Planned comparison has no complete executable owner
- **WHEN** a terminal criterion relies on a rule that is not mapped to the actual validator, derivation, scorer, or summary-admission path
- **THEN** initiation keeps the first plan incomplete until the gap is resolved or the comparison is changed through confirmed planning

#### Scenario: Small experiment needs only a small trace
- **WHEN** a simple experiment has one direct observation, no derived measure, one checked comparison rule, and no approved recovery
- **THEN** initiation records that small complete path and the no-successor stop without adding unrelated schemas, telemetry, or recovery machinery
