## REMOVED Requirements

### Requirement: Required-PR roadmap publication verifies the same result or retains R pending
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use Roadmap publication composes the shared direct integration command; retain R pending whenever policy cannot permit direct integration; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

## MODIFIED Requirements

### Requirement: Isolated roadmap authoring and reviewed publication
Roadmap Develop SHALL create or revise an owner-approved date-free collection
at roadmaps/<identity>/ with roadmap.md, review.md and only necessary owned
support. It SHALL link externally owned sources rather than copy them, propose
substantial support paths before writing, and ship blank templates with
informational item statuses.

#### Scenario: Owner approves new collection
- **WHEN** confirmed new strategy and exact collection/support paths are admitted
- **THEN** Authoring writes only those owned surfaces and enters its normal review before claiming stability

#### Scenario: Update starts from active change
- **WHEN** the owner requests a strategic correction while active change files are dirty
- **THEN** the source remains untouched while the isolated destination is qualified or an exact pending handoff is returned

#### Scenario: Bounded or first roadmap review
- **WHEN** Authoring reaches review with a reliable bounded baseline or a new target
- **THEN** existing proportional review rules select the proper scope and context, without a new engine

#### Scenario: Default advances before publication
- **WHEN** the latest default differs from the reviewed source base
- **THEN** the publisher inspects changed meaning and repeats only affected reconciliation/review before any authorized integration

#### Scenario: Roadmap publication preserves exact scope and lineage
- **WHEN** reviewed R from B and fresh T qualify under explicit publication authority and compatible policy
- **THEN** publication verifies P with parents T then R, only approved roadmap changes/links and exact authorized reviewed packet effects, unchanged unrelated T content and exact published default identity; harmless default drift does not alone trigger re-review

#### Scenario: Authorized improvement adoption traverses the roadmap lane
- **WHEN** the owner explicitly authorizes same-workflow adoption of one uniquely selected active packet and authorizes stable reviewed roadmap publication in the initial conditional sequence or a later exact decision
- **THEN** the lane verifies the intact archive move, disposition, source absence and roadmap reference under improvement-reporting; P preserves unrelated T content with exact parents T then R and no unrelated improvement or change files

#### Scenario: Packet scope or default no longer qualifies
- **WHEN** packet adoption authority is missing, unauthorized packet effects appear, affected packet paths conflict with T or the verified T advances before publication
- **THEN** publication stops before effect for missing authority/scope/conflict, or requalifies changed T and affected review before proceeding; it never silently expands permission or overwrites default packet content

#### Scenario: Policy cannot realize roadmap publication
- **WHEN** the permitted host route cannot produce and verify the required parents, tree or exact scope
- **THEN** reviewed R remains pending without force, bypass, change-completion machinery or a false current-strategy claim

#### Scenario: Publication unavailable
- **WHEN** reviewed strategy lacks authority, eligible placement or compatible policy
- **THEN** the result is retained and reported as unpublished with the exact pending effect
### Requirement: Roadmap Develop may perform authorized packet adoption with exact enumeration
Roadmap Develop MAY also perform an exact separately owner-authorized
same-workflow improvement packet adoption/disposition under the accepted
improvement-reporting contract. It SHALL enumerate selected active source,
intact archive destination, disposition and required roadmap reference in
approved scope and the review packet, preserving unique source/slug,
collision/destination-absence, intact bytes, exact source removal and link
closure.

#### Scenario: Authorized improvement adoption traverses the roadmap lane
- **WHEN** the owner explicitly authorizes same-workflow adoption of one uniquely selected active packet and authorizes stable reviewed roadmap publication in the initial conditional sequence or a later exact decision
- **THEN** the lane verifies the intact archive move, disposition, source absence and roadmap reference under improvement-reporting; P preserves unrelated T content with exact parents T then R and no unrelated improvement or change files
### Requirement: Only stable reviewed strategy and authorized packet effects are eligible for integration
Only stable reviewed strategy, scoped files, necessary links and the exact authorized reviewed improvement packet adoption/disposition effects SHALL be eligible for explicitly authorized policy-qualified non-force default integration, including authority from the initial unchanged conditional sequence. Other improvement files, unauthorized packet history and unfinished change files SHALL remain excluded.

#### Scenario: Packet scope or default no longer qualifies
- **WHEN** packet adoption authority is missing, unauthorized packet effects appear, affected packet paths conflict with T or the verified T advances before publication
- **THEN** publication stops before effect for missing authority/scope/conflict, or requalifies changed T and affected review before proceeding; it never silently expands permission or overwrites default packet content
### Requirement: Direct roadmap publication verifies merge parents and scope
A permitted direct route SHALL produce a verifiable merge P with parents T
then R, preserving unrelated T content and introducing only approved
roadmap-owned changes, necessary links and exact authorized reviewed packet
adoption/disposition effects. Complete B..R history and P tree verification
SHALL cover these exact packet paths and repeat changed-default/overlap checks
before publication.

#### Scenario: Roadmap publication preserves exact scope and lineage
- **WHEN** reviewed R from B and fresh T qualify under explicit publication authority and compatible policy
- **THEN** publication verifies P with parents T then R, only approved roadmap changes/links and exact authorized reviewed packet effects, unchanged unrelated T content and exact published default identity; harmless default drift does not alone trigger re-review

#### Scenario: Authorized improvement adoption traverses the roadmap lane
- **WHEN** the owner explicitly authorizes same-workflow adoption of one uniquely selected active packet and authorizes stable reviewed roadmap publication in the initial conditional sequence or a later exact decision
- **THEN** the lane verifies the intact archive move, disposition, source absence and roadmap reference under improvement-reporting; P preserves unrelated T content with exact parents T then R and no unrelated improvement or change files
## ADDED Requirements

### Requirement: Roadmap publication composes the shared direct integration command
Roadmap Develop SHALL disclose authoring, checkpoint, existing review, conditional direct integration, push and cleanup as one sequence. Exact initial owner approval SHALL suffice for unchanged effects after stable review. Publication SHALL use osgk integrate with B, R, fresh T and approved paths, preserving the existing P parent/tree and packet-adoption constraints.

#### Scenario: Stable reviewed result is authorized
- **WHEN** the result is stable and the initial approval covers unchanged publication and cleanup
- **THEN** Roadmap Develop integrates directly, verifies P with parents T then R, runs cleanup and asks no second routine publication approval

#### Scenario: Review changes protected meaning
- **WHEN** review requires meaning or effects outside the original approval
- **THEN** the normal correction/confirmation route applies before publication

#### Scenario: Policy is not direct eligible
- **WHEN** repository policy requires PRs or is incompatible or unresolved
- **THEN** R remains pending with the reason and no PR fallback, bypass or completion machinery

### Requirement: Roadmap entry and integration invoke safe cleanup
Roadmap Develop SHALL invoke branch-cleanup sweep at entry under applicable authority and cleanup after verified publication. Without effect authority it SHALL inventory only until the disclosed approval. Unsafe or Paseo-held state SHALL remain with reasons and unrelated retained residue SHALL not block strategy work.

#### Scenario: Prior roadmap was merged manually
- **WHEN** entry finds an eligible contained clean unoccupied plain worktree/branch
- **THEN** the authorized shared sweep removes and verifies only safe residue

#### Scenario: Workspace is held or uncertain
- **WHEN** a candidate belongs to Paseo or lacks reliable ownership/cleanup facts
- **THEN** the workflow reports retention and does not tear down the workspace

### Requirement: Caller binds assessed default and cleanup release evidence
Roadmap publication SHALL pass its caller-assessed T to integration. Entry cleanup SHALL inventory unknown historical candidates and include exact owner release in the existing approval; final same-operation cleanup SHALL use creator release. Missing or conflicting evidence SHALL retain state.

#### Scenario: Caller supplies exact integration and cleanup inputs
- **WHEN** a reviewed roadmap is ready for publication
- **THEN** the caller supplies its assessed default and current exact release evidence, and does not turn changed or unknown facts into approval

### Requirement: Consumers preserve corrected release and approval inputs
Consumers SHALL use canonical repository/common-directory release identity across worktrees, qualify native creator/owner evidence under the shared absence rule, and preserve caller/primary protection. Unknown provider facts SHALL retain state.

#### Scenario: Caller supplies corrected shared inputs
- **WHEN** the approved consumer reaches integration or cleanup
- **THEN** it supplies the bound independent scope and release inputs, or retains/stops on unmet qualification without a broader effect
