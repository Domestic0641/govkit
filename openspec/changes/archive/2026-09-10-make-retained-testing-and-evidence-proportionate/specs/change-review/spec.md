## ADDED Requirements

### Requirement: Change Review verifies proportionate tests and verification, repository-wide cleanup, and retained protection
Change Review SHALL verify that the shared rule's proportional guidance threshold was applied and that required project guidance exists.
Change Review SHALL verify that tests and supporting apparatus built, retained, or materially revised during delivery apply the canonical proportional tests-and-verification rule and use a faithful level justified by the importance of the accepted behavior, credible regression risk, and combined construction, setup, execution, diagnosis, cleanup, and maintenance burden. When current project test-family guidance exists, Change Review SHALL verify that it remains usable and current, agrees with the executable inventory, explains family rationale without duplicating file or tier membership, and was updated when delivery changed family meaning. It SHALL verify that retained fixture trees and temporary or canary repositories protect named repository-level behavior and remain bounded. It SHALL treat exact-text assertions as proof only of stable machine-consumed contracts and SHALL NOT infer writing quality, procedural compliance, sound judgment, or a governed event from ordinary prose presence. Those claims require inspection of the actual artifact or record, behavioral evidence, or the required review. For an approved repository-wide cleanup, Change Review SHALL verify that the shared rule and thin lifecycle consumers were usable before assessment, every in-scope test family has one current evidence-backed decision, concrete cleanup was delivered, before-and-after evidence is truthful, and retained or replacement checks continue to protect their named accepted behavior and recurring risks. It SHALL distinguish automated proof from the owner's Human Acceptance decision and SHALL NOT treat an inventory or recommendations without delivered cleanup as completion.

#### Scenario: The cleanup demonstrates the shared rule
- **WHEN** delivery installs the shared rule and thin consumers before applying them to the current OSGK suite
- **THEN** Change Review verifies that the recorded retention and cleanup decisions use those criteria and reports whether the repository-wide application supplies the planned real-use evidence

#### Scenario: Every family is assessed and cleanup is delivered
- **WHEN** the delivery maps the current repository suite to family decisions, changes justified candidates, and passes the affected evidence
- **THEN** Change Review reports the repository-wide cleanup result and any remaining limitations for Human Acceptance

#### Scenario: Assessment produces no concrete cleanup
- **WHEN** delivery contains only an inventory, recommendations, or retention explanations without any justified suite cleanup
- **THEN** Change Review leaves the confirmed cleanup outcome incomplete

#### Scenario: Cleanup weakens a named necessary protection
- **WHEN** a removed, consolidated, or re-tiered check leaves an accepted behavior or credible regression risk without faithful evidence at its required trigger
- **THEN** Change Review records a blocking implementation defect and routes remediation through the existing lifecycle

#### Scenario: Phrase presence is reported as governance proof
- **WHEN** delivery or review cites a passing word or phrase search in ordinary prose as proof that a writing standard, procedure, judgment, or governed event is correct
- **THEN** Change Review rejects that claim and requires evidence of the actual artifact, behavior, record, or review

#### Scenario: Exact text is a machine-consumed contract
- **WHEN** a parser, command, field, marker, or link consumer depends on exact stable text or syntax
- **THEN** Change Review may accept a focused exact-text assertion as evidence of that interface and no broader human-quality claim

#### Scenario: Maintained guidance and executable inventory diverge

- **WHEN** current family guidance is stale, unusable, or duplicates or conflicts with file or tier membership in the executable inventory
- **THEN** Change Review records a blocking documentation or implementation defect and requires the two surfaces to be reconciled
