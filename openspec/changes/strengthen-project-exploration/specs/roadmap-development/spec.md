## MODIFIED Requirements

### Requirement: Evidence-led roadmap development
The `roadmap-develop` skill SHALL compose upstream OpenSpec Explore through the
kit's `explore-develop` method for a new objective. It SHALL also use that
method when a proposed revision could change the objective, sequence, scope,
architecture, or proof of success and current evidence does not resolve
important ambiguity, risks, trade-offs, or multiple credible approaches.

Exploration SHALL retain the roadmap-development phase and apply the
exploration section of the shared planning-and-exploration standard
proportionally. Roadmap development SHALL preserve the applicable detailed
research and rationale in the approved roadmap or a warranted support brief
and SHALL remain the owner of the recommendation, owner approval,
project-owned artifacts, and strategic stop.

The skill SHALL examine the actual project objective, relevant source code,
configuration, tests, documentation, Git history, planning artifacts, other
repository evidence, constraints, facts, assumptions, options, trade-offs,
approved decisions, and rejected paths before recommending a sequence. When
the owner asks for help exploring a problem or developing ideas, or when
external current practice can materially change the recommendation, the skill
SHALL use proportional independent research under the shared
research-and-decisions standard.

Because every roadmap item defines proof of success, the skill SHALL also load
and apply the shared testing-and-evidence standard when shaping primary real
use scenarios and their limitations.

#### Scenario: New objective is explored
- **WHEN** an owner asks to develop a roadmap for a new longer-term objective
- **THEN** the skill uses the shared exploration method, explains material findings and questions in plain language, and distinguishes facts, assumptions, recommendations, and owner decisions

#### Scenario: Strategic ambiguity triggers deeper exploration
- **WHEN** an unclear premise, important architecture, materially different strategy, costly sequence, external dependency, or other shared deepening trigger can change the roadmap
- **THEN** the skill challenges the premise, investigates relevant current evidence, and compares credible options before recommending a sequence

#### Scenario: Clear revision remains lightweight
- **WHEN** a roadmap update changes only established wording, status, or sequence detail and no material exploration trigger is present
- **THEN** the skill performs only the focused inspection needed and does not impose a ceremonial alternative analysis

#### Scenario: Primary proof is proposed
- **WHEN** the skill proposes a primary real use scenario for a roadmap item
- **THEN** it uses actual project work or the closest safe representative that can honestly prove the claim and does not treat a repository created only to exercise the capability as primary integration or usability evidence

#### Scenario: Supplementary canary is useful
- **WHEN** a safe representative canary protects a named risk more cheaply or safely than another invocation
- **THEN** the skill may recommend it only as supplementary evidence and states the claim it can and cannot prove
