## ADDED Requirements

### Requirement: Change Review verifies proportional verification, repository-wide cleanup, and retained protection
Change Review SHALL verify that tests built or materially revised during delivery apply the canonical proportional-verification rule and use a faithful level justified by the importance of the accepted behavior, credible regression risk, and recurring burden. For an approved repository-wide verification cleanup, it SHALL verify that the shared rule and thin lifecycle consumers were usable before assessment, every in-scope test family has one current evidence-backed decision, concrete cleanup was delivered, before-and-after evidence is truthful, and retained or replacement checks continue to protect their named accepted behavior and recurring risks. It SHALL distinguish automated proof from the owner's Human Acceptance decision and SHALL NOT treat an inventory or recommendations without delivered cleanup as completion.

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
