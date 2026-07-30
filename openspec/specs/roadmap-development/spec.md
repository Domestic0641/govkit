## Purpose

Define evidence-led, owner-approved roadmap development for tangible multi-change objectives.

## Requirements

### Requirement: Evidence-led roadmap development
The `roadmap-develop` skill SHALL explicitly invoke or follow installed
`openspec-explore` for a new objective. It SHALL also use that upstream skill
when a proposed revision could change the objective, sequence, scope,
architecture, or proof of success and current evidence does not resolve
important ambiguity, risks, trade-offs, or multiple credible approaches. It
SHALL examine the actual project objective, relevant source code,
configuration, tests, documentation, Git history, planning artifacts, other
repository evidence, constraints, facts, assumptions, options, trade-offs,
approved decisions, and rejected paths before recommending a sequence. When
the owner asks for help exploring a problem or developing ideas, or when
external current practice can materially change the recommendation, the skill
SHALL use proportional independent research under the shared
research-and-decisions standard.
Because every roadmap item defines proof of success, the skill SHALL also load and apply the shared testing-and-evidence standard when shaping primary real use scenarios and their limitations.

#### Scenario: New objective is explored
- **WHEN** an owner asks to develop a roadmap for a new longer-term objective
- **THEN** the skill explores the objective, explains material findings and questions in plain language, and distinguishes facts, assumptions, recommendations, and owner decisions

#### Scenario: Primary proof is proposed
- **WHEN** the skill proposes a primary real use scenario for a roadmap item
- **THEN** it uses actual project work or the closest safe representative that can honestly prove the claim and does not treat a repository created only to exercise the capability as primary integration or usability evidence

#### Scenario: Supplementary canary is useful
- **WHEN** a safe representative canary protects a named risk more cheaply or safely than another invocation
- **THEN** the skill may recommend it only as supplementary evidence and states the claim it can and cannot prove

### Requirement: Tangible multi-change objective
The skill SHALL define a roadmap objective as a tangible functional outcome for an identified audience or user that requires multiple sequenced OpenSpec changes and durable strategy across them. Research or architecture work inside one bounded change SHALL NOT by itself require a roadmap.

#### Scenario: One change needs architecture research
- **WHEN** one coherent change needs research or architecture decisions but does not need durable sequencing across multiple changes
- **THEN** the work remains change-driven rather than creating a roadmap

### Requirement: Minimum viable strategic sequence
The skill SHALL propose the minimum viable sequence of bounded OpenSpec change candidates likely to achieve one objective, where each roadmap item has one coherent outcome, one primary real use scenario, one clear sequencing reason, and explicit boundaries without pre-writing the later OpenSpec plan.
It SHALL identify dependencies and material conflict surfaces and MAY recommend multiple dependency-ready items or changes as active when they can proceed independently without conflicting outcomes, write sets, decisions, proof, or safe delivery.

#### Scenario: Candidate work is speculative
- **WHEN** a candidate roadmap item is not necessary for the objective or has not earned its complexity
- **THEN** the skill omits it from the minimum sequence or records it as a future idea rather than presenting it as committed work

#### Scenario: Multiple candidates are independently ready
- **WHEN** two candidates are dependency-ready and have no genuine conflict
- **THEN** the roadmap may mark both active or ready for parallel governed actions

#### Scenario: Candidates conflict or depend on one another
- **WHEN** candidates overlap materially or one depends on the other
- **THEN** the roadmap sequences, combines, or flags them for owner resolution rather than claiming safe parallel readiness

### Requirement: Owner-approved project-owned artifacts
The kit SHALL ship blank roadmap and future-ideas templates under
`.openspec-kit/templates/`, and `roadmap-develop` SHALL create or revise
`roadmaps/<objective>-roadmap.md` and only necessary project-owned support
material after owner approval.

Every roadmap item in the distributed roadmap template SHALL include a
`Status` field capable of recording `Proposed`, `Ready`, `Active`, or `Done`
so the created roadmap can express the lifecycle states used by initiation
and completion.

The skill SHALL assess whether substantial research, reasoning,
recommendations, trade-offs, rejected paths, or architectural decisions need a
linked project-owned support brief to remain durable without overloading the
roadmap. When warranted, it SHALL propose the brief's exact path before writing
and create or update it only after owner approval. The kit SHALL NOT require a
support brief for every roadmap or impose a mandatory brief template. Merely
retaining or copying a controlling source document SHALL NOT substitute for
recording new roadmap-developed reasoning.

#### Scenario: Bootstrap templates are installed
- **WHEN** the distributable bootstrap payload is inspected before acceptance
- **THEN** it contains blank templates and no pre-populated live project roadmap

#### Scenario: Roadmap template records lifecycle status
- **WHEN** `roadmap-develop` creates a roadmap from the distributed template
- **THEN** every item can record the `Proposed`, `Ready`, `Active`, or `Done` status used by later governed actions

#### Scenario: Owner approves a new roadmap
- **WHEN** the owner approves the recommended objective and minimum sequence
- **THEN** the skill creates the distinctly named live roadmap from current project evidence and approved decisions

#### Scenario: Substantial reasoning needs durable support
- **WHEN** roadmap development produces substantial research, recommendations, or architectural decisions that would be lost or make the roadmap unwieldy
- **THEN** the skill proposes an exact support-brief path and, after owner approval, creates or updates a linked project-owned brief that preserves the consequential reasoning and its evidence

#### Scenario: Roadmap is sufficiently self-contained
- **WHEN** the roadmap can remain concise and preserve all consequential context without a separate brief
- **THEN** the skill creates no support brief and records no ceremonial placeholder

#### Scenario: Objective remains active
- **WHEN** implementation learning requires the active objective's strategy to change
- **THEN** the same live roadmap file is revised rather than creating numbered ordinary-update copies

#### Scenario: Useful idea falls outside the objective
- **WHEN** roadmap work surfaces an idea that does not directly support the active objective but is useful to preserve
- **THEN** the skill records it in the project-owned future-ideas file only after the owner approves that write and does not add it to the active sequence

### Requirement: Roadmap action stop boundary
The skill SHALL not initiate an OpenSpec change, implement a roadmap item, or automatically transition into another governed action.

#### Scenario: Roadmap is approved and written
- **WHEN** roadmap development and any authorized explicit-path checkpoint are complete
- **THEN** the skill reports the result and next recommended governed action and states `**Control returned because:** Approval required` with the exact authority needed to initiate or implement a change

### Requirement: Real bootstrap acceptance
The change SHALL remain incomplete until the owner personally observes one real source-repository scenario in which Codex discovers and invokes `roadmap-develop`, reads the roadmap-linked project brief and approved bootstrap and repository evidence, communicates findings and implications, recommends the minimum viable remaining toolkit sequence, obtains approval, creates or revises the project-owned roadmap and only necessary support material, validates exact checkpoint paths, and stops before initiating the next change. For this research-heavy bootstrap objective, the accepted support material SHALL be `roadmaps/openspec-governance-kit-v1-brief.md`; the roadmap SHALL link it; and the superseded v4 brief and standalone bootstrap runbook under `docs/` SHALL be removed only after their relevant durable information is migrated and live references are updated. The complete original v4 brief SHALL remain available under `roadmaps/references/` as explicitly non-canonical historical evidence.

#### Scenario: Bootstrap sources are consolidated
- **WHEN** the research-heavy bootstrap roadmap is prepared for repeated human acceptance
- **THEN** the roadmap links one project-owned support brief containing the relevant durable product, research, architecture, proof, and lesson context, while neither superseded bootstrap document remains under `docs/` and no live reference depends on them

#### Scenario: Original design detail is consulted
- **WHEN** a later design question needs detail omitted by the current synthesis
- **THEN** the exact original v4 brief is available under `roadmaps/references/` with a clear notice that the current roadmap and support brief remain authoritative

#### Scenario: Human accepts the bootstrap scenario
- **WHEN** the owner observes every required behavior in the real source repository and approves the resulting live roadmap
- **THEN** the active change records the observed acceptance facts and the initial roadmap becomes the project-owned strategy for remaining toolkit work

#### Scenario: Human acceptance is missing
- **WHEN** automated checks pass but the owner has not observed and approved the real use scenario
- **THEN** the change remains acceptance-pending and cannot honestly pass review or archive

### Requirement: Roadmap objective archival
The roadmap lifecycle SHALL distinguish objective realization from owner-driven
abandonment or supersession. When the final accepted roadmap item realizes the
objective, `change-complete` MAY perform the approved mechanical archive of
the roadmap and linked support documents after final acceptance and link
checks.

When the owner abandons or supersedes an objective, `roadmap-develop` SHALL own
the strategic decision, any replacement objective or terminal disposition, the
exact roadmap and support-record archive set, and affected project-owned links.
It SHALL preserve the roadmap and support documents together under
`roadmaps/archive/` and SHALL NOT require a final change to pretend the
objective was realized.

#### Scenario: Final change realizes the objective
- **WHEN** the final roadmap item completes and accepted evidence establishes the objective is realized
- **THEN** completion may mechanically archive the roadmap and its linked support documents and update project-owned inbound links

#### Scenario: Owner abandons the objective
- **WHEN** the owner decides to stop pursuing the active objective without replacing it
- **THEN** roadmap development records the decision and archives the roadmap and support documents without claiming successful realization

#### Scenario: New objective supersedes the old one
- **WHEN** owner-approved strategy replaces the active objective with a materially different objective
- **THEN** roadmap development archives the superseded roadmap with its support records and develops the replacement under separate explicit authority

### Requirement: Proportional independent roadmap review

After the strategic recommendation is complete and before requesting approval
to write project-owned roadmap artifacts, Roadmap Develop SHALL autonomously
classify independent review as `required`, `recommended`, or `not needed`.
Classification SHALL use consequences, uncertainty, reversibility, and
decision cost rather than roadmap size. Review SHALL be required for
unresolved consequential objective, architecture, scope, sequence, dependency,
risk, external, proof, or acceptance decisions. It SHALL be recommended when
independent challenge has credible material value but bounded residual risk.
It MAY be not needed for a clear, reversible, well-supported update with no
consequential choice.

#### Scenario: Consequential roadmap requires review
- **WHEN** the recommendation contains an unresolved consequential objective, architecture, scope, sequence, dependency, risk, external, proof, or acceptance decision
- **THEN** Roadmap Develop records `required` with concrete triggers and obtains independent review before requesting write approval

#### Scenario: Borderline roadmap recommends review
- **WHEN** review has credible material benefit but proceeding without it has bounded residual risk
- **THEN** Roadmap Develop records `recommended` with reasons and presents the ordinary review choice

#### Scenario: Clear roadmap update skips review
- **WHEN** the update is clear, reversible, directly supported, and contains no consequential choice
- **THEN** Roadmap Develop records `not needed` with a concise reason and continues to owner approval

#### Scenario: Roadmap size alone does not trigger review
- **WHEN** a roadmap has many items but no consequential review trigger
- **THEN** Roadmap Develop does not classify review solely from item count or document length

### Requirement: Roadmap review remains advisory and nonrecursive

When roadmap review runs, Roadmap Develop SHALL select an isolated reviewer
before building the shared packet containing the complete unwritten or pending
recommendation, challenge instructions, relevant evidence, and output
contract. The reviewer SHALL be read-only and advisory. Roadmap Develop SHALL
disposition findings, apply the human-judgment test, and update the pending
recommendation only within existing authority. It SHALL NOT launch another
independent reviewer because reconciliation changed a reviewed surface.

#### Scenario: Reviewer challenges the strategic recommendation
- **WHEN** required or accepted recommended review runs
- **THEN** one isolated reviewer returns prioritized findings, evidence or confidence, suggested remedies, and a verdict without writing roadmap artifacts

#### Scenario: Governing workflow reconciles findings
- **WHEN** review identifies a material defect
- **THEN** Roadmap Develop dispositions the finding and corrects or reframes the pending recommendation within authority without recursive independent review

#### Scenario: Review requires owner judgment
- **WHEN** evidence and existing owner decisions do not resolve more than one credible consequential strategic option
- **THEN** Roadmap Develop presents the exact decision, options, consequences, evidence, recommendation, and blocked effect

#### Scenario: Review does not replace owner approval
- **WHEN** review returns `Ready` or the governing workflow reconciles its findings
- **THEN** Roadmap Develop still requests owner approval before writing or revising project-owned roadmap artifacts

### Requirement: Honest roadmap continuation without an isolated reviewer

When required independent review cannot run automatically, Roadmap Develop
SHALL preserve the no-write-before-approval boundary and return the complete
unwritten recommendation in an exact packet for manual independent review in a
fresh task. When recommended review is unavailable, it SHALL offer that same
manual route or proceeding without review and record a decline truthfully.
Self-review SHALL NOT be labeled independent.

#### Scenario: Required roadmap review waits for manual review
- **WHEN** required review cannot use an isolated reviewer
- **THEN** Roadmap Develop returns a self-contained packet with recommendation, evidence, challenge, model guidance, and output contract without writing project-owned roadmap artifacts

#### Scenario: Manual review output returns
- **WHEN** the owner returns an output from manual independent review in a fresh task
- **THEN** Roadmap Develop verifies packet identity, dispositions the findings, and resumes the approval workflow without another independent-review round

#### Scenario: Recommended review is unavailable
- **WHEN** recommended review cannot run automatically
- **THEN** Roadmap Develop offers the manual route or proceeding without review and records the selected path accurately

#### Scenario: Owner waives required roadmap review
- **WHEN** the owner explicitly waives required roadmap review for the exact target and result
- **THEN** Roadmap Develop records the override and limitations under governance before requesting write approval
