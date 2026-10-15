## MODIFIED Requirements

### Requirement: Only the destination session applies Paseo session placement checks
Only the owner-started destination session SHALL apply ordinary Git placement,
checkpoint and lifecycle cleanliness checks plus actual session/startup cwd
and canonical `PASEO_AGENT_CWD` equality before change lifecycle mutation;
changing a command cwd SHALL NOT substitute for actual session placement for
that mutation. These session checks SHALL NOT apply to the qualified isolated
roadmap lane, where the current session operates by command working directory.

#### Scenario: Later lifecycle mutation requires the actual Paseo session
- **WHEN** a Paseo-bound agent prepares planning, update, execution, review-record or completion mutation
- **THEN** its actual session/startup cwd and PASEO_AGENT_CWD identify the canonical branch workspace before mutation, in addition to ordinary Git, checkpoint, cleanliness and OpenSpec checks

#### Scenario: Command cwd cannot replace session placement
- **WHEN** the agent session is outside the canonical Paseo change workspace even though a command runs inside it
- **THEN** OSGK does not create a generic Git worktree for placement, hands off to the exact existing workspace or provisions once when absent and eligible, returns the workspace action and complete continuation together, and stops without launching a replacement agent

#### Scenario: Roadmap work from a Paseo change workspace
- **WHEN** a Paseo-bound session in a change workspace receives an authorized roadmap request and the isolated roadmap worktree qualifies
- **THEN** the session authors in that worktree by command working directory without a startup-cwd or PASEO_AGENT_CWD handoff and without restarting on the default branch

### Requirement: The roadmap lane keeps host safety and never qualifies change mutation
The roadmap-only placement exception SHALL retain repository/common-directory,
worktree ownership, occupancy, active-operation, branch/checkpoint, scope and
host-safety checks. The current session SHALL operate in the qualified roadmap
worktree by running commands with that worktree as their working directory.
The roadmap-only placement exception SHALL not qualify change mutation in a
roadmap workspace. The source active change, dirt and session SHALL remain
untouched.

#### Scenario: Lane contains unfinished change work
- **WHEN** the proposed roadmap diff contains unrelated active change files or ambiguous ownership
- **THEN** the roadmap effect stops without publishing mixed history

#### Scenario: Scoped roadmap lane qualifies
- **WHEN** a separate unique default-based lineage contains only approved roadmap-owned files, required links and exact separately authorized same-workflow packet adoption/disposition effects
- **THEN** Roadmap Develop may author/review there under its existing authority and host safety checks

#### Scenario: Governance placement display for a roadmap target
- **WHEN** Governance confirms a roadmap target while the current branch is a change branch
- **THEN** the placement check reports the roadmap isolated-workspace route as workflow-qualified rather than a default-branch mismatch

### Requirement: Historical roadmap content cannot silently enter change integration
Before eligible change integration or authorized PR merge, Operations SHALL
inspect the actual proposed merge tree against the freshly qualified default
target T across roadmap-owned paths and necessary strategy links, including
historical additions, removals and modifications outside the latest change
commit. A change completion MAY carry only the origin item's completion-owned
Done `Status` entry computed from T.

#### Scenario: Conflict-free historical addition
- **WHEN** a topic branch carries an unpublished roadmap addition absent from T and its normal merge is conflict-free
- **THEN** the tree comparison detects that addition and integration preserves T or stops pending exact authorized resolution

#### Scenario: Historical overwrite or deletion
- **WHEN** the prospective merge changes current default strategy through old topic content
- **THEN** integration detects the difference before effect rather than checking only the latest commit paths

#### Scenario: Completion status line is admitted
- **WHEN** the prospective tree differs from T only by the origin item's completion-owned Status entry
- **THEN** the guard admits that entry, meaning the Status marker line and its continuation lines in T replaced by one `Done` line with the archived-change link, records it, and continues; any additional roadmap difference still stops

#### Scenario: Required PR cannot preserve strategy
- **WHEN** the host-permitted merge cannot prove the required preserved tree and T/C parents
- **THEN** the workflow stops with exact refs, tree differences and required permitted recovery without bypass or force

#### Scenario: Preservation is explicitly eligible
- **WHEN** authority and policy permit a source-bounded resolution preserving T strategy and accepted result with final parents T and C
- **THEN** the route verifies the actual resulting tree and ancestry before publication and cleanup

#### Scenario: Historical packet effects lack current authority
- **WHEN** inherited roadmap-associated packet adoption/disposition would enter the prospective result without applicable current authorization
- **THEN** the effect stops recoverably before integration even if roadmap paths match T; an authorized change-owned adoption is not discarded as strategy history

#### Scenario: Default changes after proof
- **WHEN** T advances after prospective comparison
- **THEN** the affected tree/meaning/authority checks are repeated before the effect

### Requirement: Paseo-bound lifecycles transfer before placement without adopting a worktree
For a Paseo-bound change lifecycle entered outside the canonical workspace,
exact repository, branch and checkpoint transfer qualification SHALL precede
generic mutation placement. The source session SHALL NOT create or adopt a
generic Git worktree merely to satisfy change placement. When an eligible route
exists, OSGK SHALL provision or reuse the Paseo workspace, return the exact
workspace action and complete copyable receiving-agent continuation in the
same response, and stop.

#### Scenario: Command cwd cannot replace session placement
- **WHEN** the agent session is outside the canonical Paseo change workspace even though a command runs inside it
- **THEN** OSGK does not create a generic Git worktree for placement, hands off to the exact existing workspace or provisions once when absent and eligible, returns the workspace action and complete continuation together, and stops without launching a replacement agent

#### Scenario: Roadmap work from a Paseo change workspace
- **WHEN** a Paseo-bound session in a change workspace receives an authorized roadmap request and the isolated roadmap worktree qualifies
- **THEN** creating that qualified worktree is the roadmap lane, not a change placement substitute, and the session authors there by command working directory without a startup-cwd or PASEO_AGENT_CWD handoff and without restarting on the default branch
