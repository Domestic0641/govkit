## MODIFIED Requirements

### Requirement: Evidence-led roadmap development
The `roadmap-develop` skill SHALL apply the shared exploration classification
at its objective and revision decision points. For a new objective, it SHALL
compose upstream OpenSpec Explore through the kit's `explore-develop` method
at the shared standard's required minimum targeted depth or the greater depth
selected by that classification. For a revision, it SHALL compose Explore only
when the shared classification selects it and at the selected depth.

Exploration SHALL retain the roadmap-development phase and apply the
exploration section of the shared planning-and-exploration standard
proportionally. Roadmap development SHALL preserve the applicable detailed
research and rationale in the approved roadmap or a warranted support brief
and SHALL remain the owner of the recommendation, owner approval,
project-owned artifacts, and strategic stop. It SHALL NOT define a competing
local selection threshold, risk list, or depth method.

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
- **WHEN** the shared standard classifies unresolved strategic uncertainty as requiring targeted or consequential exploration
- **THEN** the skill applies the selected depth before recommending a sequence

#### Scenario: Clear revision remains lightweight
- **WHEN** a roadmap update changes only established wording, status, or sequence detail and no material exploration trigger is present
- **THEN** the skill performs only the focused inspection needed and does not impose a ceremonial alternative analysis

#### Scenario: Primary proof is proposed
- **WHEN** the skill proposes a primary real use scenario for a roadmap item
- **THEN** it uses actual project work or the closest safe representative that can honestly prove the claim and does not treat a repository created only to exercise the capability as primary integration or usability evidence

#### Scenario: Supplementary canary is useful
- **WHEN** a safe representative canary protects a named risk more cheaply or safely than another invocation
- **THEN** the skill may recommend it only as supplementary evidence and states the claim it can and cannot prove
