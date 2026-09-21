## MODIFIED Requirements

### Requirement: Change Review can consume external substantive delivery review

Under the shared external-advisory route, Change Review SHALL allow the
selected external agent to inspect the exact repository-visible delivery and
perform eligible read-only Stage 1 work, including implementation-versus-plan
assessment, architecture, defects, unnecessary complexity, outcome
achievement, repository-visible evidence, documentation and maintainability,
findings, and recommendations. The Change Review skill SHALL state this local
eligibility and its retained responsibilities, then link to the shared
handoff rule without copying it.

the presiding governed agent SHALL retain current qualification, local or runtime evidence
unavailable externally, Stage 2, acceptance, correction routing, records,
checkpointing, and all governed effects. It SHALL NOT repeat an applicable
external Stage 1 merely to reproduce the same findings.

Supported material external findings SHALL be remediation-ready where proportionate. They SHALL distinguish an implementation defect against an adequate stable plan from a plan defect, evidence or proof defect, unnecessary implementation complexity, or possible roadmap-layer effect. They SHALL identify the violated or unsupported plan or requirement, visible implementation surface, intended remediation, affected and preserved surfaces, evidence to repeat and preserve, remaining host or runtime checks, and the likely Execute, Change Update, or roadmap consequence without claiming final routing authority.

#### Scenario: External agent reviews completed delivery
- **WHEN** the owner returns an applicable packet containing substantive Change Review Stage 1 work against the qualified delivery checkpoint
- **THEN** Change Review checks current and local gaps and proceeds through presiding Stage 2 without materially repeating the external semantic review

#### Scenario: Owner begins Change Review externally
- **WHEN** the owner starts directly with an external agent against an exact inspectable completed-delivery checkpoint
- **THEN** the returned packet may supply eligible Stage 1 work without a prior governed-agent-created review session or handoff

#### Scenario: External finding is remediation-ready
- **WHEN** inspectable evidence supports an implementation defect against an adequate stable plan
- **THEN** the finding identifies the violated plan, affected and preserved implementation surfaces, remediation meaning, evidence consequences, remaining local checks, and likely Execute route without claiming Stage 2 authority

#### Scenario: External finding exposes a plan defect
- **WHEN** the visible delivery conforms to a stable plan but the plan cannot produce the intended outcome
- **THEN** the finding identifies the plan defect and likely Change Update consequence instead of inventing an implementation workaround
