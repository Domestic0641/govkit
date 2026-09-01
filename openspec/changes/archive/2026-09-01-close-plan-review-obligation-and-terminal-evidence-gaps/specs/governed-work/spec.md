## ADDED Requirements

### Requirement: Change Initiate fails closed on mandatory plan obligations

Before checkpointing a first complete plan, Change Initiate SHALL verify from the schema-reported artifacts that the plan contains exactly one Documentation Plan in its canonical planning location and one Evidence and Acceptance Plan in the proposal. It SHALL verify the full stable Automated Evidence and Human Acceptance obligations required by accepted evidence policy, including any explicit policy-compliant inapplicability. It SHALL NOT treat an absent object or empty obligation set as successfully assessed, and SHALL return incomplete planning for correction.

#### Scenario: Documentation Plan is absent
- **WHEN** a first-plan candidate has every schema artifact but no Documentation Plan in its canonical planning location
- **THEN** Change Initiate rejects the candidate as incomplete and does not checkpoint or hand it to Plan Review

#### Scenario: Evidence and Acceptance Plan is absent
- **WHEN** a first-plan candidate has no Evidence and Acceptance Plan in its proposal
- **THEN** Change Initiate rejects the candidate as incomplete rather than treating zero obligations as satisfied

#### Scenario: Stable evidence obligations are missing
- **WHEN** accepted evidence policy requires later automated proof or human satisfaction but the plan omits the corresponding full stable numbered labels
- **THEN** Change Initiate rejects the candidate and identifies the missing obligation class

#### Scenario: Explicit inapplicability is allowed
- **WHEN** accepted policy permits an evidence or acceptance obligation to be inapplicable and the plan records the policy basis and remaining proof
- **THEN** Change Initiate assesses that explicit case without inventing a placeholder obligation

### Requirement: Change Initiate reconciles reused prerequisite evidence with terminal authority

When a first plan relies on earlier governed-work evidence, Change Initiate SHALL start from the cited prerequisite change and its canonical `evidence.md`. It SHALL inspect directly linked `findings.md`, review records, completion and archive entries, and explicitly linked supplements that can change the cited claim. It SHALL preserve the authoritative terminal disposition unless an authorized owning record explicitly changes it, preserve bounded supplements only within their stated scope, and record current owner authority separately from historical evidence. A favorable intermediate state, archive event, or waiver SHALL NOT become a pass or current authority. Missing, conflicting, stale, or inaccessible ownership, chronology, links, or terminal evidence SHALL remain an explicit limitation or blocker according to the claim it supports. Change Initiate SHALL NOT require repository-wide historical search without a concrete contradiction that can affect the claim.

#### Scenario: Intermediate summary conflicts with terminal failure
- **WHEN** a plan summarizes a prerequisite favorably but its authoritative terminal record reports failure
- **THEN** Change Initiate rejects or corrects the summary and does not use the intermediate state as proof

#### Scenario: Archive waiver did not create a pass
- **WHEN** prerequisite completion records an owner waiver for archive while explicitly preserving a failed or unresolved result
- **THEN** Change Initiate records the waiver and limitation without describing the prerequisite as passed

#### Scenario: Later supplement has bounded meaning
- **WHEN** a post-completion supplement establishes narrower technical facts without changing the terminal disposition
- **THEN** Change Initiate may reuse those facts only within their recorded scope and preserves the unchanged terminal result

#### Scenario: Current authority is separate from historical evidence
- **WHEN** an owner knowingly authorizes current use despite a failed historical prerequisite
- **THEN** Change Initiate records that current decision separately and does not rewrite the historical result

#### Scenario: Direct evidence history conflicts
- **WHEN** directly linked records have conflicting ownership, chronology, or terminal meaning
- **THEN** Change Initiate stops with an explicit limitation or blocker instead of selecting a favorable record or searching unrelated history
