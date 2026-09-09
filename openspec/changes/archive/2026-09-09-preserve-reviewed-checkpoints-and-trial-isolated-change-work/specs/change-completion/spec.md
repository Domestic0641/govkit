## MODIFIED Requirements

### Requirement: Guarded completion qualification

`change-complete` SHALL check that one named active change is eligible for
completion. It SHALL inspect completed delivery tasks, strict OpenSpec
validation, independent review, blocking findings, post-review human
acceptance, dependencies, Git state, and exact permission to update
specifications, archive the change, make applicable roadmap changes, create an
authorized completion descendant, integrate it, and clean only conclusively
safe local state. These results SHALL be present in the change's reviewed
`evidence.md`.

By default, completion SHALL require an honest recorded result for every
applicable check and SHALL require blocking delivery defects to be resolved. A
review or acceptance obligation MAY be `passed`, `delegated`, `not
applicable`, or `waived` as permitted by shared governance. Completion SHALL
apply that shared waiver policy without redefining it, record every waived
check and known limitation in `evidence.md`, and SHALL NOT describe a waiver
as passing evidence.

For every governed change, completion SHALL verify that Change Review recorded
whether the confirmed outcome was achieved and resolved or explicitly
dispositioned every blocking finding about missing work, work shifted to the
user, or evidence that the plan may be wrong. Completion SHALL stop when that
review result is missing, unresolved, stale, or applies to a different delivery
checkpoint. It SHALL NOT repeat Change Review's substantive assessment or infer
the outcome from task progress, tests of individual parts, a subordinate stop,
a waiver, or acceptance alone.

Before honoring an exact override, completion SHALL state which
repository-required prerequisites will be skipped and any known risk. It SHALL
then proceed without asking the owner to confirm the same exact override again.

Completion SHALL compare the proposal's Evidence and Acceptance Plan with
`evidence.md`. Every full stable `Automated Evidence` and `Human Acceptance`
label SHALL have an actual terminal result. `not applicable` SHALL include a
reason; `waived` SHALL include the exact owner waiver and known limitation. A
missing label or unexplained disposition SHALL block completion.

Completion SHALL also inspect the linked `findings.md` when one exists. Every
blocking `Feedback Item` or `Review Finding` SHALL have a final status and
resolution evidence or an exact accepted disposition. Completion SHALL not
depend on coded identifiers or require historical archived labels to be
renamed.

Before any completion mutation, completion SHALL qualify every available
integration-policy, target, overlap, authority, dependency, and evidence guard.
It SHALL preserve accepted checkpoint **A**, produce completion checkpoint
**C** only as **A**'s authorized descendant, and recheck relevant current facts
immediately before integrating **C** into target **T**. A known inability to
integrate SHALL stop before specification synchronization or archive mutation.

Completion SHALL NOT implement or silently fix delivery work. It MAY perform
only the authorized specification updates, archive, roadmap, link, validation,
checkpoint, integration, and cleanup work. A waiver changes a check's recorded
result, not whether an operation succeeded. A failed check that was not waived,
or a failed completion operation, SHALL leave or report the exact recoverable
state.

After each successful or failed completion operation, completion SHALL append
the actual specification update, archive, roadmap transition, validation,
checkpoint, integration, and cleanup result to `evidence.md` at the active or
archived change path. It SHALL record the exact **A..C** completion effects and,
when integration succeeds, merge **M** with first parent **T** and second parent
**C**. A chat handoff SHALL NOT be the only durable completion record.

#### Scenario: Default acceptance is missing
- **WHEN** completion is invoked without a final recorded acceptance result and no exact owner waiver applies
- **THEN** it reports the remaining acceptance work and makes no completion change

#### Scenario: A planned evidence ID is missing
- **WHEN** a full label in the proposal's Evidence and Acceptance Plan has no corresponding terminal result in `evidence.md`
- **THEN** completion reports that exact missing label and makes no completion change

#### Scenario: Default review has a blocking finding
- **WHEN** an unresolved blocking Feedback Item or Review Finding exists and no exact owner waiver applies
- **THEN** completion redirects to the applicable correction route without editing implementation

#### Scenario: One exact check is waived
- **WHEN** the owner names one change, requests completion, and explicitly waives its missing independent review
- **THEN** completion records `review: waived`, preserves the known limitation, and continues the other applicable completion operations without inventing a pass

#### Scenario: All remaining repository prerequisites are waived
- **WHEN** the owner explicitly requests completion of one named change and waives all remaining repository-required prerequisites for that result
- **THEN** completion lists each prerequisite as honestly waived, states any known risk, and attempts the authorized specification update, archive, roadmap, checkpoint, integration, and cleanup work without another confirmation

#### Scenario: Every default check passes
- **WHEN** delivery, validation, review, findings, acceptance, dependency, Git, permission, and available integration guards pass
- **THEN** completion begins its ordered work with passing results

#### Scenario: A completion operation fails after a waiver
- **WHEN** applicable checks are waived but specification update, archive, roadmap, validation, checkpoint, integration, or cleanup work fails
- **THEN** completion reports the exact partial state and recovery need rather than claiming the change completed

#### Scenario: Archive and roadmap transition succeed
- **WHEN** completion archives the change and applies an authorized roadmap transition
- **THEN** the archived `evidence.md` records the actual archive path, roadmap before-and-after state, validation result, completion checkpoint **C**, integration result, and cleanup result

#### Scenario: Acceptance is missing
- **WHEN** completion is invoked without explicit acceptance of the reviewed result
- **THEN** it reports the exact remaining Human Acceptance labels and performs no lifecycle mutation

#### Scenario: Finding or work remains
- **WHEN** incomplete work or an unresolved blocking Feedback Item or Review Finding exists
- **THEN** completion redirects to execution or review correction without editing the result

#### Scenario: Every guard passes
- **WHEN** implementation, validation, review, findings, acceptance, dependency, Git, authority, and available integration guards pass
- **THEN** completion may begin its ordered lifecycle mutation

#### Scenario: Review leaves the outcome unresolved
- **WHEN** Change Review records a technical stop but does not establish what it means for the confirmed outcome
- **THEN** completion reports the unresolved review result and performs no lifecycle mutation

#### Scenario: Review records unfinished necessary work
- **WHEN** Change Review records necessary delivery work as unfinished
- **THEN** completion stops and returns control to the lifecycle owner recorded by Change Review rather than archiving the change

#### Scenario: Owner exactly waives an unresolved repository requirement
- **WHEN** the owner exactly waives an unresolved repository requirement while requesting completion
- **THEN** completion records the unresolved outcome, exact waiver, risk, and limitation, continues only the other authorized guards and operations, and does not claim the parent outcome passed

#### Scenario: Integration guard fails before completion mutation
- **WHEN** an available integration policy, target, overlap, authority, dependency, or evidence guard fails before completion mutation
- **THEN** completion preserves **A**, performs no specification synchronization or archive mutation, and reports the exact retained state and route

## ADDED Requirements

### Requirement: Change Complete integrates and cleans the governed lineage safely

Change Complete SHALL preserve reviewed-and-accepted delivery checkpoint **A**
and, only after every available integration-policy, target, overlap, authority,
dependency, and evidence guard passes, produce authorized completion checkpoint
**C** as a descendant of **A** on the governed branch. Immediately before
integration it SHALL recheck current facts against qualified target **T** and
verify **A**, **C**, the authorized **A..C** completion effects, the proposed
result, exact merge
parents, applicable repository merge policy, changed-base semantic and
evidence effects, cleanliness, recovery artifacts, active workspaces, and Git
operation state. When eligible, it SHALL create no-fast-forward merge **M**
whose first parent is **T** and second parent is **C**, preserve **A** unchanged,
verify the integrated result and durable completion evidence,
and remove only the clean temporary local worktree and merged local branch.

Conflicts, overlapping or semantic drift, prohibited merge commits, dirty or
untracked state, failed integration, another active workspace, or ambiguity
SHALL stop cleanup and retain exact recovery state. Pull-request merge,
publication, remote deletion, and repository settings SHALL remain separate
external effects requiring their applicable authority.

#### Scenario: Accepted lineage integrates locally
- **WHEN** local integration is authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Completion effects descend from acceptance
- **WHEN** specification synchronization, archive, roadmap, link, validation, evidence, or checkpoint work is authorized after acceptance
- **THEN** Change Complete records those exact **A..C** effects, keeps **C** on the governed branch, and never treats **A** and **C** as interchangeable

#### Scenario: Changed base can affect accepted truth
- **WHEN** the default branch advanced in a way that changes a dependency, accepted requirement, assumption, evidence basis, roadmap relationship, or owner-visible result
- **THEN** Change Complete retains the branch and worktree and routes only affected reconciliation and proof through existing lifecycle owners before integration

#### Scenario: Cleanup is ambiguous or fails
- **WHEN** any integration or cleanup predicate is absent, contradictory, unresolved, or fails
- **THEN** Change Complete reports the exact branch, tip, cleanliness, publication state, failed operation, and recovery owner and performs no force deletion

#### Scenario: Acceptance-evidence dependency remains outstanding
- **WHEN** a later suitable change has not yet supplied passing evidence for the change's bounded deferred-acceptance observation
- **THEN** Change Complete does not integrate, complete, or clean up the earlier change and preserves its governed branch and recovery state

#### Scenario: Remote branch cleanup is governed
- **WHEN** local cleanup is eligible and a published governed branch remains
- **THEN** Change Complete deletes and verifies the exact remote ref only under explicit authority or an accepted repository policy and otherwise records it as retained
