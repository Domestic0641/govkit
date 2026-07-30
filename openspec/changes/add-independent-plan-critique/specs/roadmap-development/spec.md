## ADDED Requirements

### Requirement: Proportional independent roadmap review

Roadmap Develop SHALL explicitly follow upstream `openspec-explore` for
grounded investigation and option comparison, while retaining Governance Kit
objective qualification, strategic research, recommendation, review,
owner-approval, write, validation, checkpoint, and stop boundaries. After the
strategic recommendation is complete and before requesting approval to write
project-owned roadmap artifacts, it SHALL autonomously classify independent
review as `required`, `recommended`, or `not needed`.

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

#### Scenario: Evidence resolves a possible strategic decision

- **WHEN** focused research determines one response under applicable requirements and accepted owner decisions
- **THEN** Roadmap Develop records the resolution and does not ask the owner to decide it again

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

#### Scenario: Owner waives required review

- **WHEN** the owner explicitly waives required roadmap review for the exact target and result
- **THEN** Roadmap Develop records the override and limitations under governance before requesting write approval
