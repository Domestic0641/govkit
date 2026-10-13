# toolkit-upgrade Specification

## Purpose
Define a safe, approval-bound upgrade from one valid recognized current
Governance Kit installation to one exact incoming source release.
## Requirements
### Requirement: Routine upgrade recognizes current managed state without history reconstruction
Upgrade SHALL bind the target's exact committed base and compare only the
complete OSGK-owned file inventory and marked `AGENTS.md` block against the
installed or selected compatibility manifest. Unchanged managed bytes SHALL
remain recognized after rebase, squash, cherry-pick, or unrelated history
rewrite.

#### Scenario: Current managed state matches after history rewrite
- **WHEN** every OSGK-owned file and the managed block match the applicable manifest at the exact committed base despite rewritten project history
- **THEN** upgrade recognizes the installation without historical inspection

#### Scenario: One managed surface drifts
- **WHEN** a managed file type, mode where relevant, digest, path inventory, or managed block differs from its manifest
- **THEN** upgrade reports the exact managed drift and stops before creating or changing an upgrade branch

#### Scenario: Only unrelated active work exists
- **WHEN** the active checkout contains uncommitted project-owned changes outside managed paths
- **THEN** recognition uses the exact committed base and continues without reading, copying, or changing that work

### Requirement: Upgrade is one deterministic managed-state transformation
For a recognized installed manifest and exact verified incoming release,
upgrade SHALL compute the proposed state from the old and incoming managed
inventories: remove formerly managed paths absent from the incoming inventory,
install incoming managed bytes and relevant modes, replace only the marked
OSGK block in `AGENTS.md`, invoke the narrow OpenSpec integration only when
declared integration inputs changed, and write the new state manifest.

#### Scenario: Incoming release adds replaces and removes managed files
- **WHEN** the old and incoming inventories differ and current state is recognized
- **THEN** the proposed transformation contains exactly the corresponding managed additions, replacements, removals, block update, narrow integration result, and new state

#### Scenario: Exact release is already installed
- **WHEN** current state is recognized and its exact release identity and manifest equal the selected incoming release
- **THEN** upgrade returns `already-current` without creating a branch, worktree, commit, approval prompt, or remote effect

### Requirement: Normal upgrade produces an isolated pull request
Normal upgrade SHALL bind one unambiguous credential-free canonical
repository/remote and PR base, reject conflicting fetch/push topology and
local or remote head collisions, then create a collision-free branch and
isolated worktree from the exact committed base. It SHALL apply and validate
the deterministic transformation, stage only disclosed paths, and create one
verified commit without disturbing the active checkout.

#### Scenario: Owner confirms remote effects
- **WHEN** preparation and validation pass and the owner confirms the exact remote, branch, commit, and pull request
- **THEN** upgrade pushes only that branch, opens the pull request, and returns its reference

#### Scenario: Owner declines remote effects
- **WHEN** the owner declines or provides any response other than the exact confirmation
- **THEN** upgrade performs no push or pull-request creation and reports the prepared local branch and worktree disposition

#### Scenario: Preparation fails
- **WHEN** transformation, OpenSpec integration, validation, staging, or commit verification fails
- **THEN** upgrade performs no remote effect and reports the exact isolated residual or safely cleaned state without changing the active checkout

#### Scenario: Remote command result is ambiguous
- **WHEN** push or pull-request creation returns nonzero or is interrupted after a possible effect
- **THEN** upgrade queries the exact disclosed remote ref or pull request, reports the observed or still-ambiguous state, and performs no force update or automatic deletion

### Requirement: Supported v1 and v2 migration is finite and current-state based
Upgrade SHALL support valid v1/v2 state whose recorded source commit is the
peeled commit of a canonical stable tag from `v0.3.0` through `v1.9.7`, or one
of accepted pre-tag installed sources
`a893484a8bb4a88b427b722dde9ab64fd0b5aa12`,
`92e7de84c4ecc36d3c4f617346e5fbc816edc1e8`, and
`ea1847e349ae540bc2b724ea8c759840e93134f6`.

#### Scenario: Published predecessor matches current managed state
- **WHEN** valid v1/v2 state records a promised source commit and its managed surfaces match the selected compatibility manifest
- **THEN** upgrade migrates through the ordinary deterministic transformation and writes only the new state format

#### Scenario: Development or divergent predecessor is not cataloged
- **WHEN** state names an unpromised source or current managed bytes do not match its compatibility manifest
- **THEN** upgrade refuses automatic migration with exact drift or manual-migration guidance and does not invoke generic history archaeology

### Requirement: Local preparation uses the same engine
The installed Bash and Windows commands SHALL support equivalent local
preparation such as `osgk upgrade --prepare` and `osgk.cmd upgrade --prepare`.
They SHALL use the same release selection, reviewed local-candidate option,
recognition, transformation, isolation, and validation implementation as
normal upgrade, create no remote effect, and report the prepared branch and
commit.

#### Scenario: Owner requests local preparation
- **WHEN** the owner invokes the supported prepare-only mode
- **THEN** upgrade returns a validated local branch and commit without pushing or opening a pull request

### Requirement: Terminal upgrade preparation reconciles eligible local residue
The updater or one bounded shared maintenance operation SHALL derive current
state on demand for OSGK-created `osgk/upgrade-*` worktrees and branches.
Terminal integration SHALL be proved either by containment of the exact
prepared commit in qualified integration or by an exact verified
merged-pull-request record whose repository, head ref, recorded head SHA,
qualified base, and merged state agree with the expected preparation and whose
integration result is present in qualified base history.

#### Scenario: Merged upgrade residue converges
- **WHEN** exact commit containment or an exact verified merged-pull-request record proves qualified integration and every local cleanup predicate holds at removal time
- **THEN** the temporary local worktree and branch are removed idempotently

#### Scenario: Closed upgrade pull request is not treated as merged
- **WHEN** an upgrade pull request is closed without an exact verified merged state and qualified integration result
- **THEN** reconciliation retains its local state and does not infer integration from closure

#### Scenario: Upgrade recovery state is retained
- **WHEN** the preparation is unpublished, open, unique, dirty, divergent, occupied, ambiguous, dependency-bearing, or recovery-bearing
- **THEN** reconciliation preserves it and reports the reason

#### Scenario: Upgrade cleanup failure is nonblocking
- **WHEN** eligible cleanup cannot complete
- **THEN** the result reports the local residue without preventing unrelated upgrade or development work

### Requirement: Incoming runtime selection is independent from installed recognition
The updater SHALL recognize installed state before applying the verified
incoming runtime contract. Preparation and integration SHALL select its exact
package/generation and tracked profile, not the operator checkout or installed
pin. Equal integration inputs SHALL retain generated content.

#### Scenario: Incoming and installed contracts differ
- **WHEN** a recognized target is prepared against a verified incoming bundle with changed runtime inputs
- **THEN** the selected actual package and generation match the incoming contract, and the installed contract remains authoritative for current-state recognition

#### Scenario: Preparation cannot admit incoming runtime
- **WHEN** the incoming generation is unavailable, incomplete or contract-incompatible
- **THEN** the updater performs no global fallback, package preparation or successful commit and reports preserved target and isolated recovery state

#### Scenario: Integration inputs are unchanged
- **WHEN** incoming and installed tool, profile and runtime inputs agree
- **THEN** the updater preserves generated content and performs only applicable compatibility validation

### Requirement: Incoming new managed paths cannot acquire unowned content
Upgrade SHALL check incoming managed paths absent from the recognized old inventory against the exact target base and relevant active-checkout overlap before preparation. It SHALL refuse existing unowned content, unsupported file types or unsafe parent paths rather than adopt or overwrite them. Known eligible managed predecessors SHALL continue through the ordinary transformation; unrelated Pi settings and resources SHALL remain unchanged.

#### Scenario: Old-to-new upgrade adds the Pi entry
- **WHEN** recognized old state lacks the incoming local entry and that destination is safely absent
- **THEN** ordinary upgrade adds and records the entry from the incoming release

#### Scenario: A new managed path is already occupied
- **WHEN** a path absent from old managed state contains unrelated content at the target base or overlapping active work
- **THEN** upgrade refuses with the exact collision before overwriting project content

#### Scenario: Managed predecessor entry is replaced
- **WHEN** a recognized predecessor manages the local entry
- **THEN** ordinary transformation updates its bytes and inventory while preserving unrelated settings

### Requirement: Installed upgrade reports bundled Pi readiness
The repository-bound updater SHALL run incoming read-only Pi compatibility
diagnostics after successful upgrade and on already-current when Pi is
available. It SHALL distinguish absent/unsupported Pi, intended managed source
readiness, drift/missing resources, identifiable legacy conflicts and
indeterminate conditions, separately from actual loaded-session qualification.

#### Scenario: Upgrade updates the bundled source
- **WHEN** a recognized project upgrades to a different bundled-model release
- **THEN** the entry and extension use incoming managed bytes without a second extension release selection

#### Scenario: Kit and configured source are current
- **WHEN** current managed state matches and no identifiable selection conflict exists
- **THEN** diagnostics report source preparation without claiming observed loading or requiring a package action

#### Scenario: Post-operation check is indeterminate
- **WHEN** the Kit operation succeeds but loading or compatibility cannot be safely established
- **THEN** the Kit result remains successful, reports the exact limitation and performs no global change

### Requirement: Routine recognition avoids history reconstruction and unrelated content
Routine recognition SHALL NOT locate an installation checkpoint, walk
historical ancestry, acquire predecessor objects, replay provenance, inspect
unrelated product content, or require unrelated active-checkout cleanliness.

#### Scenario: Current managed state matches after history rewrite
- **WHEN** every OSGK-owned file and the managed block match the applicable manifest at the exact committed base despite rewritten project history
- **THEN** upgrade recognizes the installation without historical inspection

#### Scenario: Only unrelated active work exists
- **WHEN** the active checkout contains uncommitted project-owned changes outside managed paths
- **THEN** recognition uses the exact committed base and continues without reading, copying, or changing that work

### Requirement: Upgrade transformation is deterministic and bounded
Equal inputs SHALL produce equal managed output and path operations. The
transformation SHALL NOT perform arbitrary three-way project merges, infer
ownership, repair drift, or implement a general migration or transaction
framework.

#### Scenario: Incoming release adds replaces and removes managed files
- **WHEN** the old and incoming inventories differ and current state is recognized
- **THEN** the proposed transformation contains exactly the corresponding managed additions, replacements, removals, block update, narrow integration result, and new state

### Requirement: Upgrade remote effects need one explicit confirmation
Normal upgrade SHALL then ask once before the exact branch push and `gh pr
create` effects. Only explicit confirmation SHALL authorize a contained
callback-neutral, explicit non-force refspec push and PR creation with exact
repository/base/head arguments.

#### Scenario: Owner confirms remote effects
- **WHEN** preparation and validation pass and the owner confirms the exact remote, branch, commit, and pull request
- **THEN** upgrade pushes only that branch, opens the pull request, and returns its reference

#### Scenario: Owner declines remote effects
- **WHEN** the owner declines or provides any response other than the exact confirmation
- **THEN** upgrade performs no push or pull-request creation and reports the prepared local branch and worktree disposition

### Requirement: Upgrade reports remote outcomes and reconciles ambiguity without force
Success SHALL return the pull-request reference; rejection or blank input
SHALL retain or safely clean the local prepared branch as disclosed and
perform no remote effect. After a nonzero or interrupted remote command,
upgrade SHALL reconcile the exact remote ref or PR identity and report
success, absence, or unresolved ambiguity without force or compensating
deletion.

#### Scenario: Owner confirms remote effects
- **WHEN** preparation and validation pass and the owner confirms the exact remote, branch, commit, and pull request
- **THEN** upgrade pushes only that branch, opens the pull request, and returns its reference

#### Scenario: Owner declines remote effects
- **WHEN** the owner declines or provides any response other than the exact confirmation
- **THEN** upgrade performs no push or pull-request creation and reports the prepared local branch and worktree disposition

#### Scenario: Remote command result is ambiguous
- **WHEN** push or pull-request creation returns nonzero or is interrupted after a possible effect
- **THEN** upgrade queries the exact disclosed remote ref or pull request, reports the observed or still-ambiguous state, and performs no force update or automatic deletion

### Requirement: Supported predecessors migrate through bundled compatibility manifests
Upgrade SHALL select the corresponding release-bundled compatibility manifest,
map the projection class recorded by valid old state, compare current
OSGK-owned bytes and managed block, and emit the new state on success without
target-history reconstruction.

#### Scenario: Published predecessor matches current managed state
- **WHEN** valid v1/v2 state records a promised source commit and its managed surfaces match the selected compatibility manifest
- **THEN** upgrade migrates through the ordinary deterministic transformation and writes only the new state format

### Requirement: Uncataloged predecessors require manual migration or a named adapter
Other untagged development, malformed, damaged, or locally divergent
installations SHALL stop with manual-migration guidance. A promised identity
that cannot be represented from current bytes SHALL require a named one-time
adapter class accepted during planning rather than a generic legacy
recognizer.

#### Scenario: Development or divergent predecessor is not cataloged
- **WHEN** state names an unpromised source or current managed bytes do not match its compatibility manifest
- **THEN** upgrade refuses automatic migration with exact drift or manual-migration guidance and does not invoke generic history archaeology

### Requirement: Local preparation needs no foreign shell and keeps no unsupported routes
Neither platform SHALL require another platform's shell or an undocumented Node command. No active-branch mutation or bespoke rollback implementation SHALL remain as a supported route.

#### Scenario: Local preparation runs on either platform
- **WHEN** the owner runs local preparation on Bash or Windows
- **THEN** it uses that platform's installed command without another platform's shell or an undocumented Node command, and no active-branch mutation or bespoke rollback route is offered

### Requirement: Upgrade residue is removed only after destructive predicates pass and recovery state is retained
After every destructive predicate is rechecked, the clean, unoccupied,
nondivergent, unchanged-tip local worktree and branch MAY be removed. Prepared
but unpublished recovery state, open pull requests, closed-unmerged unique
work, dirty or divergent state, occupancy, ambiguity, dependencies, and
recovery-bearing objects SHALL be retained.

#### Scenario: Merged upgrade residue converges
- **WHEN** exact commit containment or an exact verified merged-pull-request record proves qualified integration and every local cleanup predicate holds at removal time
- **THEN** the temporary local worktree and branch are removed idempotently

#### Scenario: Closed upgrade pull request is not treated as merged
- **WHEN** an upgrade pull request is closed without an exact verified merged state and qualified integration result
- **THEN** reconciliation retains its local state and does not infer integration from closure

#### Scenario: Upgrade recovery state is retained
- **WHEN** the preparation is unpublished, open, unique, dirty, divergent, occupied, ambiguous, dependency-bearing, or recovery-bearing
- **THEN** reconciliation preserves it and reports the reason

### Requirement: Upgrade cleanup failure is nonblocking and remote deletion is separately qualified
Failure SHALL be reported but SHALL NOT block unrelated work, and remote
deletion SHALL remain separately qualified.

#### Scenario: Upgrade cleanup failure is nonblocking
- **WHEN** eligible cleanup cannot complete
- **THEN** the result reports the local residue without preventing unrelated upgrade or development work

### Requirement: Missing incoming runtime generations stop with a verified preparation entry
Missing generations SHALL stop with an executable verified-bundle preparation
entry usable by older targets before new commands exist; approved preparation
SHALL be followed by fresh admission, never substitute installed pin or
operator cwd. Runtime preparation SHALL require separate approval; failure
SHALL preserve the active target and report recoverable isolated state without
remote or global effects.

#### Scenario: Preparation cannot admit incoming runtime
- **WHEN** the incoming generation is unavailable, incomplete or contract-incompatible
- **THEN** the updater performs no global fallback, package preparation or successful commit and reports preserved target and isolated recovery state

### Requirement: Pi readiness diagnostics take no package trust or checkpoint action
The updater SHALL NOT issue ordinary separate OSGK Git-package installation
recommendations, execute package commands, change trust/global settings or
alter the verified checkpoint.

#### Scenario: Kit and configured source are current
- **WHEN** current managed state matches and no identifiable selection conflict exists
- **THEN** diagnostics report source preparation without claiming observed loading or requiring a package action

#### Scenario: Post-operation check is indeterminate
- **WHEN** the Kit operation succeeds but loading or compatibility cannot be safely established
- **THEN** the Kit result remains successful, reports the exact limitation and performs no global change

