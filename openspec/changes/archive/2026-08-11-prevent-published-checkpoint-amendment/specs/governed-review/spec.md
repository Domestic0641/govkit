## MODIFIED Requirements

### Requirement: One governed workflow run finalizes one durable commit

One lifecycle mutation owner SHALL own each roadmap, plan, or delivery
**governed workflow run**. A run begins with an owner invocation or automatic
handoff, includes the mutation, required review, and same-owner authorized
corrections, and ends at a stable result, qualified stop, or cross-owner
handoff. The run SHALL finalize one durable commit containing its initial
mutation, review records, consolidated correction batch, bounded recheck, and
any permitted newly introduced-defect follow-up.

The operations-and-handoffs standard SHALL exclusively own one instructional
checkpoint decision table, placed before the numbered commit procedure so it
visibly selects the action that procedure performs, covering staging,
working-commit creation, safe amendment, conservative current-ref
publication/dependency checks, validation, finalization, and the manual
record-only review exception. Each lifecycle workflow
SHALL supply only its exact path set, evidence dependencies, prefix, message,
handoff, stop conditions, and thin reference to that table. Missing required
operational evidence SHALL fail closed.

When the current working commit is unpublished `HEAD`, no actual dependent
commit names it as parent, all dirt is run-owned, and the remaining
amendment-safety checks pass, every automatic review record and same-run
correction SHALL amend that commit while preserving its mutation prefix and
message. Crossing between mutation and automatic review, mentioning the
provisional hash in commentary or a review packet, or creating the commit on
the default branch SHALL NOT by itself make the commit depended upon, final,
or unsafe to amend. The final commit identity SHALL be reported only after the
last amendment and stable return.

Immediately before amendment, the workflow SHALL capture the predecessor commit
and intended tree and resolve one publishing remote using the branch's
`pushRemote`, then `remote.pushDefault`, then the branch's configured remote.
A repository with no configured remote MAY establish local-only current status.
More than one plausible publishing destination, differing fetch and push
endpoints, multiple URLs, a restricted or excluding fetch refspec, or absence
of a full remote-head mapping SHALL be ambiguous and unsafe to amend.

For the one supported common remote topology, the workflow SHALL perform one
fresh refresh of the selected named remote immediately before amendment and
determine whether the predecessor is an ancestor of any mapped remote-tracking
branch. Positive containment, failed refresh, unavailable or ambiguous
configuration, or evidence that is no longer current SHALL make amendment
unsafe. Absence establishes only that the predecessor is not currently
reachable from the declared freshly observed publishing refs; it SHALL NOT be
reported as proof that the commit was never published historically or sent to
an undeclared destination. The workflow SHALL record the command class,
selected remote identity without unsafe raw values, observed ref relationship,
result, and limitation.

The fresh publication-evidence check SHALL be a distinct numbered procedure
action immediately before final safety verification and amendment. The
complete numbered ordinary-Git procedure SHALL be its own section, sibling to
the detailed publication-evidence section, and SHALL link to that detail from
the pre-amendment action. The
workflow SHALL NOT perform a second publication recheck after amendment or
claim to close the interval in which another process may publish. It SHALL
state that concurrency limitation. Fast-forward-only pull guidance may stop
rather than merge when later synchronization discovers divergence, but it does
not replace the pre-amendment check.

A cross-owner mutation handoff or qualified stop SHALL finalize the current
run. When a working commit is genuinely published, has an actual dependent
commit, has unreliable publication evidence, or otherwise cannot be amended
safely, the current run SHALL stop without rewriting it. One qualified
remaining correction MAY open one explicitly linked consolidated successor
run; every later correction covered by that successor SHALL amend its safe
working commit. If that successor also becomes unsafe, the workflow SHALL stop
rather than create another correction commit. A separate `review:` commit
SHALL be permitted only for a manual record-only review outside an active
mutation/review run.

The canonical Operations mechanics MAY note fast-forward-only pull behavior as
a user-controlled defense so editor synchronization stops on divergence
instead of automatically merging it. Internal amendment safety SHALL NOT be
added to installation/onboarding guidance or the Kit README. Any Operations
note SHALL state that the Kit does not change Git configuration, branch
protection, remotes, or publication state automatically and that fast-forward-
only pull does not replace amendment-safety checks.

This release SHALL strengthen instructions, user guidance, and representative
regression checks only. It SHALL NOT add a post-amendment publication recheck,
automatic publication-race recovery,
a checkpoint helper, Git wrapper, hook, controller, hidden state, default kit-
managed worktree, or claim that structural or disposable-remote tests certify
historical non-publication or universal agent or concurrent-process behavior.

The table SHALL identify an immutable package-source commit whose package
manifest depends on its hash as a concrete genuine-dependency example: preserve
that source and use one consolidated successor for package evidence and review,
rather than amend the source or create one successor per record.

#### Scenario: Isolated Stage 1 returns findings
- **WHEN** isolated Stage 1 returns one labeled advisory packet
- **THEN** that invocation ends and Stage 2 dispositions and routes the result

#### Scenario: Review record changes during an active run
- **WHEN** the working commit is scope-clean, dependency-free `HEAD`, and conservative fresh evidence establishes that it is not currently reachable from the declared publishing refs
- **THEN** Stage 2 follows Operations to amend the review record into that commit rather than creating a record-only commit

#### Scenario: Change Review enters automatically from Change Execute
- **WHEN** Change Review adds findings or evidence during the active automatic review of a safe `execute:` working commit
- **THEN** it amends those records into that commit, preserves the `execute:` prefix and message, and does not create a separate `review:` commit

#### Scenario: Provisional hash was mentioned during the run
- **WHEN** commentary or the automatic review packet names the current working hash but no actual dependent commit or publishing ref exists
- **THEN** the mention does not justify a successor and the workflow amends the safe working commit

#### Scenario: Published predecessor is detected before amendment
- **WHEN** a fresh publication check finds that the working commit is an ancestor of a declared publishing ref
- **THEN** the workflow preserves that commit, refuses amendment, and returns the existing one-consolidated-successor route

#### Scenario: Publication status cannot be established
- **WHEN** the selected publishing destination has differing fetch and push endpoints, multiple plausible remotes, restricted ref coverage, a failed refresh, or another unavailable, ambiguous, or stale fact
- **THEN** the workflow fails closed without amendment and reports the exact missing evidence and safe successor or stop boundary

#### Scenario: Another process publishes after the fresh check
- **WHEN** another process publishes after the distinct pre-amendment publication-evidence action
- **THEN** the workflow makes no post-amendment recheck or race-closure claim and reports this concurrency interval as a limitation

#### Scenario: Reader locates the complete checkpoint procedure
- **WHEN** a reader follows the Operations checkpoint mechanics
- **THEN** the complete numbered ordinary-Git procedure appears in its own section and its pre-amendment action links to the sibling publication-evidence detail

#### Scenario: Former publication is no longer visible
- **WHEN** a commit was previously published but the observed publishing ref moved or was deleted before the current check
- **THEN** the workflow reports only the bounded current-ref result and limitation and does not claim that Git proved the commit was never published

#### Scenario: Working commit cannot be amended safely
- **WHEN** the working commit is published, is not `HEAD`, has an actual dependent commit, contains unrelated paths, has an unreliable base, or lacks reliable current publication evidence
- **THEN** the workflow stops the current run with the exact boundary and does not rewrite history

#### Scenario: Qualified work follows an unsafe finalized commit
- **WHEN** remaining same-owner correction is qualified after the unsafe predecessor run stops
- **THEN** it opens at most one consolidated successor run and amends that successor through stability

#### Scenario: Correction crosses lifecycle owners
- **WHEN** Change Review routes a roadmap or plan correction before delivery resumes
- **THEN** it finalizes the current delivery run and links separate roadmap, plan, and successor-delivery run commits in dependency order

#### Scenario: Owner responds after a finalized stop
- **WHEN** a qualified owner response permits work after a run finalized at a stop
- **THEN** the applicable mutation owner opens a linked successor run without amending the stopped commit

#### Scenario: Manual record-only review is invoked
- **WHEN** no mutation/review run is active and an owner invokes a review that changes only its review record
- **THEN** the workflow may create one `review:` commit under the manual record-only exception

#### Scenario: User enables fast-forward-only pull
- **WHEN** a user applies the documented fast-forward-only Git configuration and local and remote histories diverge
- **THEN** editor synchronization stops instead of creating an automatic merge, while the governed workflow still performs its own publication checks

## ADDED Requirements

### Requirement: Approved improvement captures receive one local checkpoint

The shared Operations checkpoint framework SHALL own local checkpoint
selection, exact-path staging, validation, commit creation, and stop handling
for both governed workflow runs and approved non-lifecycle local writes.
Improvement Capture SHALL be a thin consumer of that framework and SHALL NOT
define or invoke a parallel checkpoint procedure.

Before asking the owner to approve a new or enhanced packet, Improvement
Capture SHALL disclose that the local effects include one commit and SHALL name
the proposed `improvement: <short description>` message. After it authors the
packet and verifies that its paths, file set, material content, boundaries, and
effects match the settled owner-approved result, it SHALL stage only those
exact packet paths, inspect the staged names and diff, run proportionate
validation, and create that local commit before reporting the capture as
durable. Separable unrelated dirt SHALL remain unstaged. Failed validation, an
unavailable Git repository or identity, a failed commit, inseparable overlap,
or an unresolved fidelity mismatch SHALL stop with the exact uncommitted state
and SHALL NOT produce a checkpoint.

Each later owner-approved enhancement SHALL create a new `improvement:` commit
and SHALL NOT amend the earlier packet checkpoint merely to reduce commit
count. The checkpoint SHALL preserve advisory and non-promotion boundaries.
Its authority SHALL NOT create a branch, push, submit a draft pull request,
merge, adopt the proposal, activate roadmap or change scope, implement work, or
perform another external effect. Any Governance Kit draft-PR route SHALL retain
its separate exact preview and authorization and MAY reference the existing
local packet checkpoint.

#### Scenario: New improvement packet is checkpointed
- **WHEN** the disclosed local commit effect was approved and the new packet passes post-write fidelity and proportionate validation
- **THEN** Improvement Capture commits only its exact packet paths in one local `improvement:` checkpoint and reports no remote or lifecycle effect

#### Scenario: Approved enhancement preserves prior history
- **WHEN** the owner approves an enhancement to an already checkpointed packet and the enhanced result passes fidelity and validation
- **THEN** Improvement Capture creates a new `improvement:` commit and does not amend the earlier packet checkpoint

#### Scenario: Improvement packet cannot be checkpointed safely
- **WHEN** fidelity remains mismatched, validation fails, Git or commit identity is unavailable, the commit fails, or packet state cannot be separated safely from overlapping work
- **THEN** Improvement Capture reports the exact uncommitted state and stops without creating a checkpoint or performing any later effect

#### Scenario: Commit effect was not approved
- **WHEN** the owner approved packet content but the confirmation did not disclose the local commit effect and proposed message
- **THEN** Improvement Capture stops before committing and requests exact approval for that additional local effect

#### Scenario: Unrelated dirt is separable
- **WHEN** an approved packet is ready for checkpoint and unrelated working-tree changes do not affect its files, validation, or evidence
- **THEN** Improvement Capture stages and commits only the exact packet paths and leaves the unrelated changes unstaged

#### Scenario: Governance Kit packet has no remote authorization
- **WHEN** a verified Governance Kit packet has a local `improvement:` checkpoint but its branch, push, and draft-PR effects have not been separately authorized
- **THEN** the workflow may preview the remote route using that checkpoint but performs no branch or remote mutation
