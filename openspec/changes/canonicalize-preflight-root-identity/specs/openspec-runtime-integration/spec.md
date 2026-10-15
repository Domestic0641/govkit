## MODIFIED Requirements

### Requirement: OpenSpec preflight uses generic Git placement
Ordinary and bootstrap preflight SHALL preserve exact required OpenSpec runtime,
repository-root, schema, name, Status, Instructions, and ordering checks while
qualifying change-relative mutation through generic Git placement. Bootstrap
SHALL NOT run change Status or emit change-relative Status before a scaffold
exists. Preflight SHALL resolve the selected project root, the Git top level,
and every Doctor, Status and Context root it compares to the real filesystem
folder before comparison. It SHALL report the real Git top-level folder as
`repositoryIdentity`. When a required root cannot be resolved, preflight SHALL
fail with a structured `root_unresolvable` result naming the root role and
path. It SHALL NOT fall back to lexical comparison.

#### Scenario: Correct destination runs ordinary preflight
- **WHEN** a scaffold exists in the unique canonical worktree at the required checkpoint
- **THEN** ordinary preflight resolves the canonical repository root and evaluates the change there without Paseo health facts

#### Scenario: Local or wrong placement refuses protected mutation
- **WHEN** preflight is asked to authorize change-relative mutation from the primary/default checkout or another wrong or ambiguous worktree
- **THEN** it refuses before mutation with the observed Git placement and expected canonical branch/worktree

#### Scenario: Context follows placement
- **WHEN** a new change is being scaffolded
- **THEN** bootstrap validates only bootstrap-safe facts, destination placement is verified, the supported scaffold is created, and only then may ordinary Status and artifact Instructions run

#### Scenario: Pre-scaffold Status is prohibited
- **WHEN** the proposed change does not yet exist
- **THEN** bootstrap does not call Status or another change-dependent command for that name

#### Scenario: Root canonicalization survives linked worktrees
- **WHEN** preflight runs inside a registered linked worktree
- **THEN** it resolves the intended repository/OpenSpec root without substituting the primary checkout path

#### Scenario: Aliased paths to one checkout agree
- **WHEN** preflight reaches the same checkout through a direct path and through a symbolic-link or other alias path
- **THEN** every root comparison passes and both runs report the same real `repositoryIdentity`

#### Scenario: Different repositories are still rejected
- **WHEN** a Doctor, Status or Context root resolves to a real folder different from the canonical project root
- **THEN** preflight fails with the existing root-mismatch or Context-unresolved failure

#### Scenario: Unresolvable root fails closed
- **WHEN** a required root cannot be resolved to a real folder
- **THEN** preflight fails with `root_unresolvable`, the root role and the unresolved path, and does not compare paths as text or report success
