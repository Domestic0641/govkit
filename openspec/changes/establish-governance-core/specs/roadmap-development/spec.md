## ADDED Requirements

### Requirement: Evidence-led roadmap development
The `roadmap-develop` skill SHALL use upstream OpenSpec Explore for a new
objective. It SHALL also use Explore when a proposed revision could change the
objective, sequence, scope, architecture, or proof of success and current
evidence does not resolve important ambiguity, risks, trade-offs, or multiple
credible approaches. It SHALL examine the actual project objective, relevant
source code, configuration, tests, documentation, Git history, planning
artifacts, other repository evidence, constraints, facts, assumptions, options,
trade-offs, approved decisions, and rejected paths before recommending a
sequence. When the owner asks for help exploring a problem or developing ideas,
or when external current practice can materially change the recommendation,
the skill SHALL use proportional independent research under the shared
research-and-decisions standard.

#### Scenario: New objective is explored
- **WHEN** an owner asks to develop a roadmap for a new longer-term objective
- **THEN** the skill explores the objective, explains material findings and questions in plain language, and distinguishes facts, assumptions, recommendations, and owner decisions

### Requirement: Tangible multi-change objective
The skill SHALL define a roadmap objective as a tangible functional outcome for
an identified audience or user that requires multiple sequenced OpenSpec
changes and durable strategy across them. Research or architecture work inside
one bounded change SHALL NOT by itself require a roadmap.

#### Scenario: One change needs architecture research
- **WHEN** one coherent change needs research or architecture decisions but
  does not need durable sequencing across multiple changes
- **THEN** the work remains change-driven rather than creating a roadmap

### Requirement: Minimum viable strategic sequence
The skill SHALL propose the minimum viable sequence of bounded OpenSpec change
candidates likely to achieve one objective, where each roadmap item has one
coherent outcome, one primary real use scenario, one clear sequencing reason,
and explicit boundaries without pre-writing the later OpenSpec plan.

#### Scenario: Candidate work is speculative
- **WHEN** a candidate roadmap item is not necessary for the objective or has not earned its complexity
- **THEN** the skill omits it from the minimum sequence or records it as a future idea rather than presenting it as committed work

### Requirement: Owner-approved project-owned artifacts
The kit SHALL ship blank roadmap and future-ideas templates under
`.openspec-kit/templates/`, and `roadmap-develop` SHALL create or revise
`roadmaps/<objective>-roadmap.md` and only necessary project-owned support
material after owner approval.

#### Scenario: Bootstrap templates are installed
- **WHEN** the distributable bootstrap payload is inspected before acceptance
- **THEN** it contains blank templates and no pre-populated live project roadmap

#### Scenario: Owner approves a new roadmap
- **WHEN** the owner approves the recommended objective and minimum sequence
- **THEN** the skill creates the distinctly named live roadmap from current project evidence and approved decisions

#### Scenario: Objective remains active
- **WHEN** implementation learning requires the active objective's strategy to change
- **THEN** the same live roadmap file is revised rather than creating numbered ordinary-update copies

#### Scenario: Useful idea falls outside the objective
- **WHEN** roadmap work surfaces an idea that does not directly support the
  active objective but is useful to preserve
- **THEN** the skill records it in the project-owned future-ideas file only
  after the owner approves that write and does not add it to the active
  sequence

### Requirement: Roadmap action stop boundary
The skill SHALL not initiate an OpenSpec change, implement a roadmap item, or automatically transition into another governed action.

#### Scenario: Roadmap is approved and written
- **WHEN** roadmap development and any authorized explicit-path checkpoint are complete
- **THEN** the skill reports the result and next recommended governed action, then stops

### Requirement: Real bootstrap acceptance
The change SHALL remain incomplete until the owner personally observes one real
source-repository scenario in which Codex discovers and invokes
`roadmap-develop`, reads the v4 brief and approved bootstrap and repository
evidence, communicates findings and implications, recommends the minimum viable
remaining toolkit sequence, obtains approval, creates the initial project-owned
roadmap and only necessary support material, validates exact checkpoint paths,
and stops before initiating the next change.

#### Scenario: Human accepts the bootstrap scenario
- **WHEN** the owner observes every required behavior in the real source repository and approves the resulting live roadmap
- **THEN** the active change records the observed acceptance facts and the initial roadmap becomes the project-owned strategy for remaining toolkit work

#### Scenario: Human acceptance is missing
- **WHEN** automated checks pass but the owner has not observed and approved the real use scenario
- **THEN** the change remains acceptance-pending and cannot honestly pass review or archive
