## ADDED Requirements

### Requirement: Change Review detects delivery that no longer matches the objective or plan
Change Review SHALL compare the delivered result and the combined effect of its corrections with the governing objective and approved plan. It SHALL identify added product features, responsibilities, mandatory dependencies, or lasting complexity that the objective and plan did not justify. It SHALL preserve necessary safeguards and use the existing implementation, plan, strategy, or separate-outcome response route.

#### Scenario: Delivery promotes a helper into a product
- **WHEN** an optional report, diagnostic, or helper becomes a required or separately maintained capability without reviewed need and owner approval
- **THEN** Change Review records a blocking defect and routes the appropriate plan or objective correction

#### Scenario: Delivery remains necessarily complex
- **WHEN** the delivered complexity is required by the approved outcome's correctness, safety, recovery, compatibility, migration, documentation, or proof
- **THEN** Change Review does not reject it merely because a superficially smaller implementation exists
