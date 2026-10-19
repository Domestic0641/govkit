## ADDED Requirements

### Requirement: Completion proves accepted specs only combine with the default branch
Before the real archive, the archive rehearsal SHALL compare every accepted
spec the change's delta touches in the prospective merge tree with the result
of archiving the same delta onto **T**'s specs. Any difference, or failure to
compute the comparison, SHALL be a judged stop. After the real archive,
Completion SHALL give a judged stop instead of merging when **T** changed a
spec path since the rehearsal that the change also changed.

#### Scenario: Different requirements of one spec merge cleanly
- **WHEN** **T** and the change modify different requirements of one accepted spec and the merged spec equals the delta archived onto **T**
- **THEN** the rehearsal passes the spec-combination check and Completion continues

#### Scenario: Merge is clean but the specs do not combine
- **WHEN** Git merges a spec cleanly but the merged bytes differ from the delta archived onto **T**
- **THEN** the rehearsal reports `spec-combination-mismatch` with the paths and both digests, and Completion leaves the change active and gives a judged stop

#### Scenario: Overlapping edits to one requirement
- **WHEN** **T** and the change modify the same requirement
- **THEN** the rehearsal reports a non-mechanical result and Completion gives a judged stop with the fixed choices

## MODIFIED Requirements

### Requirement: Completion verifies merge parents on direct and required-PR routes
A permitted direct route SHALL produce and verify no-fast-forward merge **M**
whose first parent is **T** and second parent is **C**. On the publishing
route `./osgk integrate` creates and verifies **M**; on the local-only route
Completion creates it. A required-PR policy result SHALL stop without a
fallback.

#### Scenario: Accepted lineage integrates locally
- **WHEN** the local-only route is permitted and authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Accepted lineage integrates on the publishing route
- **WHEN** the publishing route is authorized and every recheck passes
- **THEN** `./osgk integrate` creates and verifies **M** with parents **T** and **C**, and Completion records **M** from the command's result

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

### Requirement: Balanced and always policies publish and reconcile the integrated result
`balanced` and `always` SHALL require Change Complete to publish and verify
the exact integrated default-branch result through the permitted route. On
the publishing route `./osgk integrate` publishes and reads back first, then
runs its cleanup, which reconciles the exact remote governed branch only when
its expected identity, containment, protection, and recovery predicates pass.

#### Scenario: Balanced completion publishes and cleans the remote lineage
- **WHEN** `balanced` is selected and direct integration is permitted
- **THEN** `./osgk integrate` publishes and verifies the integrated default-branch tip, then deletes and verifies only an eligible contained remote governed branch, and Completion creates no post-merge evidence successor or second default publication

#### Scenario: Always completion publishes and cleans the remote lineage
- **WHEN** `always` is selected and direct integration is permitted
- **THEN** `./osgk integrate` publishes and verifies the integrated default-branch tip, then deletes and verifies only an eligible contained remote governed branch, and Completion creates no post-merge evidence successor or second default publication

### Requirement: Completion resolves mechanical problems and reports judged stops
Change Complete SHALL resolve a problem itself only when a script verifies it
as mechanical. Every other problem SHALL be a judged stop with a judgment of
protected-meaning impact and a recommendation. A default-branch judged stop
SHALL offer exactly: keep the default branch's version, keep the change's
version, or route to Change Execute. A stop after the real archive SHALL first
commit a recovery checkpoint.

#### Scenario: Whitespace-only problem is fixed
- **WHEN** a completion check fails only on trailing whitespace, blank lines at end of file or a missing final newline, and the content is otherwise identical
- **THEN** Change Complete normalizes the whitespace, verifies that the whitespace-insensitive difference is empty and the whitespace check is clean, records it, and continues

#### Scenario: Generated output conflicts
- **WHEN** the only conflict with **T** is in a generated documentation path
- **THEN** Change Complete merges **T**, regenerates the output with its generator, requires the generator check to pass, records the merge as an **A..C** effect, and continues

#### Scenario: Conflict needs semantic judgment
- **WHEN** a conflict or failure involves an accepted spec, design, skill or code path that is not whitespace-only, or any unclassified path
- **THEN** Change Complete makes no merge or edit for it, commits a recovery checkpoint if already archived, and stops with the paths, the differences, its judgment of protected-meaning impact and seriousness, the three fixed choices and one recommended choice

#### Scenario: Owner approves a judged-stop recommendation
- **WHEN** Completion judges that a recommended resolution does not affect protected meaning, meaning the project's approved capabilities and functions, and the owner approves it
- **THEN** Change Complete applies exactly that resolution under the owner's recorded grant, which is not a review pass and leaves **A** and Human Acceptance unchanged, verifies it, and continues without re-entering Change Execute or Change Review

#### Scenario: Resolution needs a serious protected-meaning change
- **WHEN** the only acceptable resolution affects protected meaning: accepted requirements, behavior, design, policies or workflow rules that define the approved capabilities and functions
- **THEN** Change Complete stops and routes the correction to the existing Execute, Update and Review owners

### Requirement: Completion integrates through the shared command on the publishing route
After its rechecks and reconciliation, Completion SHALL integrate **C** through
`./osgk integrate` on a publishing route, binding the change branch, **C**,
planning base **B**, qualified **T** and exactly the paths reported by
`./osgk integrate-paths` for those commits. The skill SHALL NOT compute Git
paths itself; a `stopped` path report stops before integration. It SHALL
record the command's results and run no second merge, push or cleanup. A
local-only route SHALL keep the local merge and local-only cleanup. A/C/T,
archive, rehearsal and roadmap safeguards stay Completion's.

#### Scenario: Direct completion succeeds
- **WHEN** the publishing route is authorized and `./osgk integrate` returns `integrated` or `already-integrated` with verified publication
- **THEN** Completion records **M**, publication and cleanup from the result and finishes without its own merge, push or cleanup

#### Scenario: Path report stops
- **WHEN** `./osgk integrate-paths` returns `stopped`
- **THEN** Completion does not call `./osgk integrate`, keeps **C** unchanged, and reports the reason under the judged-stop or setup-failure route

#### Scenario: Default moves before integration
- **WHEN** `./osgk integrate` stops because the default moved
- **THEN** **C** is unchanged and Completion returns to its reconciliation step once, otherwise giving a judged stop

#### Scenario: Command leaves a recoverable worktree
- **WHEN** `./osgk integrate` stops and reports a `recoverableWorktree`
- **THEN** Completion reports that path with the result and does not call the command again until the worktree is released under the existing recovery or cleanup rules

#### Scenario: Manual completion lacks remote authority
- **WHEN** local completion is qualified but remote mutation is not authorized
- **THEN** Completion creates local **M**, runs local-only cleanup with no remote deletion, and the result reports that limitation

#### Scenario: Paseo holds the branch
- **WHEN** the completed change workspace remains human-managed
- **THEN** cleanup retains the workspace, backing worktree and held branch

#### Scenario: Cleanup fails
- **WHEN** verified publication is followed by removal failure or uncertainty
- **THEN** Completion preserves publication and reports exact residue without force, rollback or another default publication

## RENAMED Requirements

- FROM: `### Requirement: Completion invokes shared cleanup without replacing its merge procedure`
- TO: `### Requirement: Completion integrates through the shared command on the publishing route`
