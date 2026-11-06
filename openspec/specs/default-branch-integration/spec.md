# default-branch-integration Specification

## Purpose
Integrate exactly approved work into the verified default branch and remove
only conclusively safe OSGK branch/worktree residue without burdening the owner
with a pull request or disturbing the operator checkout.

## Requirements

### Requirement: Integration binds approved scope and qualified default facts
`./osgk integrate` SHALL bind one repository, compatible remote, symbolic default,
reviewed source base, exact approved branch tip and literal approved paths. It
SHALL fetch and verify current default and require a bound `direct-eligible`
policy report. Missing authority remains a calling-workflow stop; command
arguments and policy facts SHALL NOT grant lifecycle or effect permission.

#### Scenario: Qualified approved tip
- **WHEN** the source branch equals the approved tip, its reviewed base is an ancestor, scope is exact and default policy is direct-eligible
- **THEN** integration proceeds only within those bound facts and disclosed effects

#### Scenario: Policy is not direct eligible
- **WHEN** policy reports pull-request, incompatible, unresolved or cannot be bound to the repository/default
- **THEN** integration stops with the reason without a PR fallback, settings change, bypass or default update

#### Scenario: Source or scope is ambiguous
- **WHEN** the tip moved, base ancestry fails, paths escape the repository or inherited changes exceed approved scope
- **THEN** integration stops before publication and reports retained state

### Requirement: Integration preserves checkout and verifies the actual merge tree
Integration SHALL work in an owned temporary worktree without switching,
stashing, resetting or modifying the operator checkout. A new integration
SHALL preserve source history in a no-fast-forward merge with exact first
parent current default and second parent approved tip. Its actual tree change
from default SHALL contain only approved paths.

#### Scenario: Caller has unrelated work
- **WHEN** a qualified integration is invoked from a topic checkout with unrelated changes
- **THEN** the caller branch, HEAD, index and working files remain unchanged and the merge is built separately

#### Scenario: Conflict or unexpected result
- **WHEN** the merge conflicts, has unexpected parents or changes an unapproved path
- **THEN** no publication occurs and exact recoverable temporary state is retained and reported

#### Scenario: Approved tip is already integrated
- **WHEN** the exact approved tip is contained in freshly qualified default history
- **THEN** the command reports already-integrated without another merge or push and performs only independently qualified cleanup

### Requirement: Publication is an exact non-force update with independent read-back
Integration SHALL requalify source/default tips and scope before publication,
bind the push to the expected advertised old default tip and use a non-force
exact-ref update. It SHALL independently verify the resulting remote identity,
tree and parents before cleanup. Drift or uncertainty SHALL preserve state,
with no blind retry, force update or rollback of verified publication.

#### Scenario: Default moves at publication
- **WHEN** the remote advertised old tip differs from the qualified tip or moves during receive
- **THEN** the update is refused without overwriting the new default

#### Scenario: Push result is uncertain
- **WHEN** the push is interrupted or reports failure after a possible effect
- **THEN** the command reads the exact ref back, reports verified or uncertain state and issues no automatic second push

#### Scenario: Cleanup fails after publication
- **WHEN** default publication is verified but cleanup fails
- **THEN** the published result is preserved and the command reports integration success separately from exact residual cleanup failure

### Requirement: Cleanup selects only approved branch families
`./osgk branch-cleanup` SHALL support exactly one of `--branch <name>` or
`--sweep`. Eligible families SHALL be `improvement/*`, `roadmap/*`, `change/*`,
`osgk/upgrade-*` and `osgk/install-*`, plus any family the caller declares
for that run with a repeatable `--eligible-prefix <prefix/>`. It SHALL never
select the default branch, `archive/*` or other families, and prefix
membership alone SHALL NOT prove ownership, authority, integration or safe
removal.

#### Scenario: Manual merge leaves eligible residue
- **WHEN** a sweep discovers an eligible branch whose exact tip is contained in qualified integration and every removal guard passes
- **THEN** it removes only that eligible residue and verifies the result

#### Scenario: Excluded branch is named
- **WHEN** the caller names default, archive or another excluded branch
- **THEN** cleanup reports refusal or retention and makes no deletion

#### Scenario: Cleanup is rerun
- **WHEN** eligible state was already removed and absence is verified
- **THEN** the command reports absent with no additional effect

#### Scenario: Declared prefix makes a family eligible
- **WHEN** the caller passes `--eligible-prefix job/` and a `job/x` branch is contained in qualified integration and passes every removal guard
- **THEN** cleanup removes `job/x` with either `--branch job/x` or `--sweep`

#### Scenario: Undeclared family stays excluded
- **WHEN** the caller declares only `job/` and cleanup sees `project/y`, or the caller declares no prefix and cleanup sees `job/x`
- **THEN** cleanup retains that branch as excluded and makes no deletion

#### Scenario: Declared prefix does not bypass retention
- **WHEN** a branch in a declared family is unmerged, current, primary, Paseo-held, unsafe or lacks required release evidence
- **THEN** cleanup retains it with the same reason it would give a default-family branch

#### Scenario: Unsafe or forbidden prefix is refused
- **WHEN** an `--eligible-prefix` value does not end in exactly one `/`, contains characters refused for `--branch`, or has `archive` as its first segment
- **THEN** cleanup stops before any effect and reports the refusal

### Requirement: Cleanup requires current safe local and remote state
Cleanup SHALL require exact tip containment, unchanged refs, clean unoccupied
plain worktrees, exclusive qualified ownership and no dependency or recovery
value. It SHALL recheck before each destructive effect, use non-force removal
and expected-old ref semantics, and independently verify absence. Remote
deletion additionally SHALL require authority and containment in verified
published default history.

#### Scenario: Unsafe local state remains
- **WHEN** state is unmerged, dirty, has untracked or ignored recovery content, locked, occupied, moved, divergent, missing or ambiguous
- **THEN** cleanup retains affected state with its reason, without force removal or automatic prune

#### Scenario: Remote branch differs
- **WHEN** the observed remote tip changes before deletion or cannot be proved contained and authorized
- **THEN** deletion stops and the remote ref is retained rather than substituting the new tip

#### Scenario: Removal only partly succeeds
- **WHEN** an earlier qualified removal succeeds but a later operation fails
- **THEN** the result identifies each removed and remaining object honestly and does not claim that all state was removed or retained

### Requirement: Paseo workspaces remain human managed
Ordinary integration and cleanup SHALL report and preserve every Paseo-held
workspace, backing worktree and held branch. Unknown ownership SHALL retain
affected state. Only the actor that created a workspace for testing and
recorded it as temporary at creation MAY remove it through the qualified
public harness route after the test; the ordinary cleanup command SHALL NOT
supply that exception as a bypass.

#### Scenario: Completed change has a Paseo workspace
- **WHEN** its branch is integrated but the workspace still holds it
- **THEN** cleanup reports retained Paseo state and performs no workspace teardown

#### Scenario: Provider evidence is unavailable
- **WHEN** necessary ownership evidence cannot distinguish plain Git state from Paseo-held state
- **THEN** cleanup retains the affected candidate with an uncertainty reason

#### Scenario: Temporary test workspace finishes
- **WHEN** its creator has the creation-time temporary designation, exact teardown authority and passing current safety checks
- **THEN** that actor uses the harness teardown route and verifies release, without extending permission to human-managed workspaces

### Requirement: Command results distinguish integration cleanup and uncertainty
Commands SHALL expose versioned JSON results `osgk-integrate/v1` and
`osgk-branch-cleanup/v1`, identifying bound refs/tips, performed effects,
verification, retained objects and reasons. Human output SHALL distinguish
verified integration from cleanup completion and report actionable stops.
Stopped/uncertain effects SHALL NOT be represented as success.

#### Scenario: Machine consumer reads retained cleanup
- **WHEN** integration is verified and a Paseo-held branch is retained
- **THEN** the result records both facts and does not claim a residue-free result

#### Scenario: Operator sees a refusal
- **WHEN** a safety predicate fails
- **THEN** output names the failed condition and exact recoverable state without exposing credentials or proposing force recovery

### Requirement: Local-only completion cleanup preserves its publication boundary
Cleanup SHALL support Completion's explicitly supplied verified local integration
tip without requiring remote publication or issuing remote mutation. It SHALL
verify that tip against the qualified local default result and apply every
local removal safeguard. This mode SHALL NOT claim published containment or
satisfy the normal integrate command's publication outcome.

#### Scenario: Manual completion remains local
- **WHEN** Completion supplies its qualified local merge tip and local-only scope without remote authority
- **THEN** cleanup considers only independently safe local state and reports remote state as retained or unobserved without a push or deletion

### Requirement: Integration binds the caller assessed default tip
Integration SHALL require an exact expected default tip from its caller. Before
creating a worktree or merge it SHALL resolve and fetch current default and
compare that tip with the caller's expected value. A mismatch SHALL stop with
both identities for caller-owned semantic and authority requalification; the
command SHALL NOT silently adopt a newer default.

#### Scenario: Default moves before initial fetch
- **WHEN** default advances after caller assessment but before the command fetches it
- **THEN** integration stops before merge or publication and returns expected and observed tips

#### Scenario: Caller default is missing
- **WHEN** invocation lacks the exact caller-assessed default tip
- **THEN** the command refuses rather than substituting its own freshly fetched tip

### Requirement: Cleanup binds current release evidence rather than inferring non-use
Cleanup SHALL require current exact-candidate release evidence from the creating
operation after end of use or from the owning user for historical state. Git and
harness observations SHALL override release on conflict. Missing, stale or
ambiguous release SHALL retain state. Transient input SHALL NOT authenticate
approval or establish a persistent ownership registry.

#### Scenario: Same operation finishes with temporary state
- **WHEN** the creator supplies its current creation identity and end-of-use release and every observed safeguard passes
- **THEN** cleanup may remove only the bound candidate without a further routine owner approval

#### Scenario: Historical candidate is released
- **WHEN** the owning user releases the exact inventoried candidate and its dependency/recovery need in the existing workflow approval
- **THEN** cleanup rechecks production Git and harness observations before eligible removal

#### Scenario: Clean contained candidate is still needed
- **WHEN** an owner withholds release or current evidence shows continued use or a dependency
- **THEN** cleanup retains it despite clean state and merged history

#### Scenario: Candidate or evidence changes
- **WHEN** the repository, path, branch, expected tips or current release provenance no longer matches
- **THEN** cleanup retains the candidate and never substitutes new state into the old approval

#### Scenario: Sweep has no release evidence
- **WHEN** a sweep discovers historical candidates without qualified current release
- **THEN** it reports them for release in the existing approval and makes no deletion; read-only inventory grants no effect authority

### Requirement: Qualified native cleanup and canonical release identity
Release SHALL bind canonical primary repository/common-directory identity across worktrees. Native ownership SHALL require exact current creator-native or owner-native evidence, launcher-not-found and no contradictory provider/session/metadata signal. Installed but unavailable providers SHALL remain unknown. Caller/primary paths SHALL remain protected regardless of release.

#### Scenario: Native creator state ends use
- **WHEN** bound native creator release and reliable absence conditions all pass
- **THEN** eligible state may be removed without a live provider service

#### Scenario: Identity or provider facts disagree
- **WHEN** release identity mismatches or provider facts are unknown or contradictory
- **THEN** report the specific condition and retain affected state

### Requirement: Qualified default imports do not become topic approval
Integration SHALL exclude only history proven reachable from caller-qualified T when checking source effects, inspect topic-exclusive history and scoped changes relative to qualified default parents, and retain final T..M tree/parent checks. Ambiguous ancestry and unrelated topic effects hidden by reverts SHALL stop publication.

#### Scenario: Topic merges qualified default
- **WHEN** a topic imports default history while preserving only approved topic effects
- **THEN** scope checking permits those proven default imports without weakening topic scope

#### Scenario: Unapproved topic effect was reverted
- **WHEN** exclusive topic history contains an unapproved effect despite a later revert
- **THEN** integration refuses publication

### Requirement: Local cleanup takes an explicit qualified default
Local-only cleanup SHALL require caller-qualified default-branch and integration-tip inputs, verify that local branch equals M and perform no remote operation. It SHALL NOT infer default from origin or primary occupancy. Release help and mismatch diagnostics SHALL state canonical identity and required operation inputs.

#### Scenario: Explicit local default is missing or wrong
- **WHEN** local-only default is absent, invalid or does not hold M
- **THEN** cleanup refuses without remote access or deletion

### Requirement: Published cleanup fast-forwards the local default
After verifying the remote default tip T in published mode, `./osgk branch-cleanup`
SHALL advance the local default branch to T only by a pure fast-forward: a
guarded ref update when no worktree holds it, or a fast-forward-only merge that
never overwrites ignored files in a clean, idle primary checkout that is not
the invoking or startup checkout. Otherwise it SHALL leave the local default
unchanged. This is the only effect in the primary checkout; its protection from
removal is unchanged.

#### Scenario: Unoccupied local default is behind
- **WHEN** published cleanup runs, the local default is a strict ancestor of T and no worktree holds it
- **THEN** the local default ref moves to T, guarded by its observed old value, and `localDefault.status` is `advanced`

#### Scenario: Clean main checkout holds the default
- **WHEN** the primary checkout holds the default branch, is not the invoking or startup checkout, has no uncommitted tracked changes and no operation in progress, and its default is behind T
- **THEN** a fast-forward-only merge advances it to T, untracked and ignored files are unchanged, and `localDefault.status` is `advanced`

#### Scenario: Local default is already current
- **WHEN** the local default already equals T
- **THEN** no effect occurs and `localDefault.status` is `current`

#### Scenario: Fast-forward is not safe
- **WHEN** the local default has commits not in T, is absent, or the holding checkout has uncommitted tracked changes, an operation in progress, untracked or ignored files in T's way, is a non-primary worktree, or is the invoking or startup checkout
- **THEN** the local default and that checkout are unchanged and `localDefault.status` is `retained` with the specific reason

### Requirement: Local default outcome is reported and never blocks
The `osgk-branch-cleanup/v1` result SHALL include `localDefault` with status
`advanced`, `current`, `retained` or `not-applicable`, the before and observed
after tips, and the reason; human output SHALL show it on one line. No
local-default outcome, including a failed or unverifiable update, SHALL change
the cleanup or integration status or exit code. Inventory and local-only modes
SHALL make no local-default change.

#### Scenario: Update fails or cannot be verified
- **WHEN** the fast-forward command fails or the ref does not verify at T afterwards
- **THEN** `localDefault.status` is `retained` with the observed tip and reason, and the cleanup and integration status and exit code are what they would otherwise be

#### Scenario: Inventory and local-only modes
- **WHEN** cleanup runs with `--dry-run` or `--local-only`, including a local-only run that stops on its own validation
- **THEN** no local-default change occurs and `localDefault.status` is `not-applicable`

### Requirement: Integration accepts a qualified completion lineage
`./osgk integrate` SHALL integrate a Change Complete lineage whose tip **C**
descends from planning base **B** and may contain merges of qualified default
history, when the approved paths cover the net diff from the last merged
default to **C** and each topic commit's diff against its default-side or
only parent. Paths deleted by the archive SHALL need approval like any other
path.

#### Scenario: Archived completion lineage
- **WHEN** a change branch from **B** creates a change directory, merges a moved default, and **C** archives that directory, and the call binds **B**, **C**, current **T** and every path reported by `./osgk integrate-paths`
- **THEN** the command returns `integrated` and the published **M** has parents **T** and **C**

#### Scenario: Only net paths are approved
- **WHEN** the same lineage is passed with only the net diff paths, or with any one reported path removed
- **THEN** the command stops before publication with a scope reason

### Requirement: Integration reports its checked paths read-only
`./osgk integrate-paths --tip <C> --base <B> --expected-default <T> --json`
SHALL report exactly the paths `./osgk integrate` checks for those commits,
computed by the same function. It SHALL NOT fetch, write or publish, and SHALL
return `stopped` with a reason whenever `./osgk integrate` would refuse the
ancestry or a path.

#### Scenario: Path report matches the check
- **WHEN** `./osgk integrate-paths` returns `ok` for an archived completion lineage
- **THEN** its paths are exactly the set `./osgk integrate` accepts for that lineage

#### Scenario: Path report refuses ambiguous ancestry
- **WHEN** `./osgk integrate-paths` is asked about a lineage whose merge parents or merge base are ambiguous
- **THEN** it returns `stopped` with a reason, reports no paths, and leaves the repository unchanged

### Requirement: Integration compares paths literally and accepts brackets
`./osgk integrate` and `./osgk integrate-paths` SHALL treat every integration
path as an exact repository-relative string. They SHALL compare paths only as
strings and SHALL NOT pass them to Git as pathspecs. Path validation SHALL
accept `[` and `]`, and SHALL keep refusing `*`, `?`, backslash, control
characters, a leading `-` or `/`, drive prefixes, empty, `.` or `..` segments
and paths that are not normalised.

#### Scenario: Bracket path in a lineage is reported and accepted
- **WHEN** a change lineage commits a file such as `jobs/Table[Column].json` and `./osgk integrate-paths` is asked about it
- **THEN** it returns `ok` and lists that exact path, and `./osgk integrate --path jobs/Table[Column].json` accepts it as that literal file

#### Scenario: Pattern and unsafe characters stay refused
- **WHEN** an integration path contains `*`, `?`, a backslash or a control character
- **THEN** validation refuses it as an unsafe integration path before any effect

### Requirement: Integrate passes declared prefixes to its cleanup
`./osgk integrate` SHALL accept a repeatable `--eligible-prefix <prefix/>`,
validated as for `branch-cleanup`, and SHALL pass the declared prefixes only
to its post-publication branch cleanup. The option SHALL NOT change source,
scope, merge, policy or publication checks.

#### Scenario: Integrate cleans a declared family after publication
- **WHEN** integrate publishes a merged `job/x` with `--eligible-prefix job/` and every cleanup guard passes
- **THEN** its cleanup removes `job/x` and integration reports `integrated`

#### Scenario: Integrate without the prefix keeps the branch
- **WHEN** integrate publishes a merged `job/x` without `--eligible-prefix`
- **THEN** integration reports `integrated` and cleanup retains `job/x` as excluded, as it does now

#### Scenario: Integrate refuses an unsafe prefix
- **WHEN** an `--eligible-prefix` value given to integrate fails validation
- **THEN** integrate stops before fetch, merge or publication
