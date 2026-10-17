## MODIFIED Requirements

### Requirement: Dynamic rule omission requires matching actual loaded context
Stable Governance rules in generated AGENTS SHALL supply common policy only
when actual qualified host loading is established. Dynamic Governance entry
instructions SHALL be sent once per eligible delivered human input, not
repeatedly on later internal requests. An unqualified or missing kernel SHALL
NOT be presumed available. A session whose prompt contains the OSGK managed
block marker SHALL count as having loaded it, even when the rules after the
marker are cut off or differ; that case is divergence, not a missing kernel.

#### Scenario: Matching generated rules are actually loaded
- **WHEN** supported actual context establishes matching complete generated rules/guidance
- **THEN** initial selected delivery and subsequent stable/conversation/workflow context retain essential instructions without repeated dynamic entry/work projection

#### Scenario: Kernel is absent or loading is unqualified
- **WHEN** essential host loading cannot be qualified
- **THEN** existing qualified initial/manual self-contained serving is permitted, but absent essential later context stops affected work or uses qualified recovery

#### Scenario: Loaded rules A differ from current source B
- **WHEN** the session loaded the OSGK managed block, including a cut-off one, but its policy A differs from relevant current template source B
- **THEN** work continues with a delivered divergence warning that names the template as the latest instructions; hashes and disk B grant no permission and every other gate still applies

#### Scenario: New delivered input with matching kernel
- **WHEN** a clarification answer, ordinary turn or supported steering is newly delivered
- **THEN** ordinary source/native qualification supplies one initial preparation/projection for that occurrence, without native question bypass

#### Scenario: Unresolved assessment or manual recovery
- **WHEN** assessment, required instruction availability or authority is unresolved
- **THEN** dependent work stops while existing bounded current-source recovery remains available when qualified; uncertain effects and historical authority are not replayed

### Requirement: Loaded and current policy mismatches refuse and hashes grant no authority
A known loaded-A/current-source-B mismatch SHALL refuse or require qualified
reconstruction, except that loaded Governance rules differing from the current
rules template SHALL continue with the divergence warning. No source hash,
cache hit or historical record SHALL grant owner authority.
Source/session/worktree/ancestry, current target/archive/entry/stability,
native receipt/result and uncertainty qualification SHALL remain independent
of body projection.

#### Scenario: Loaded rules A differ from current source B
- **WHEN** known loaded rules A differ from the current rules template B
- **THEN** work continues with the divergence warning pointing to B; hashes and disk B cannot silently rebind state or grant permission

#### Scenario: Other loaded and current source differ
- **WHEN** other loaded action source differs from relevant current source
- **THEN** reliance refuses or requires qualified reconstruction/fresh session
