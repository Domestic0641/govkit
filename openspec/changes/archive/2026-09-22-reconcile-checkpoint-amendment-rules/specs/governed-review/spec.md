## MODIFIED Requirements

### Requirement: One governed workflow run finalizes one durable commit

One lifecycle mutation owner SHALL own each roadmap, plan, or delivery
**governed workflow run**. A run begins with an owner invocation or automatic
handoff, includes the mutation, required review, and same-owner authorized
corrections, and ends at a stable result, qualified stop, or cross-owner
handoff. Before substantive review or another meaningful dependency relies on
a checkpoint identity, the run SHALL finalize one durable commit containing
its initial mutation, review records, consolidated correction batch, bounded
recheck, and any permitted newly introduced-defect follow-up when every
amendment-safety predicate passes. Once substantive review uses the identity
as its baseline or result, or another meaningful reliance boundary is crossed,
that checkpoint SHALL remain immutable regardless of its publication or Git
dependency state. Qualified later work SHALL use coherent linked successor
batches as defined below.

The operations-and-handoffs standard SHALL exclusively own one instructional
checkpoint decision table, placed before the numbered commit procedure so it
visibly selects the action that procedure performs, covering staging,
working-commit creation, reliance, safe amendment, conservative current-ref
publication/dependency checks, validation, finalization, and the manual
record-only review exception. The workflow SHALL decide meaningful reliance
before evaluating whether the remaining amendment-safety predicates permit
amendment. Each lifecycle workflow SHALL supply only its exact path set,
evidence dependencies, prefix, message, handoff, stop conditions, and thin
reference to that table. Missing required operational evidence SHALL fail
closed.

When the current working commit is unpublished `HEAD`, no actual dependent
commit names it as parent, all dirt is run-owned, no substantive review,
evidence, acceptance, handoff, downstream work, publication, or other
meaningful reliance has used its identity, and the remaining amendment-safety
checks pass, every automatic review record and same-run correction SHALL amend
that commit while preserving its mutation prefix and message. Crossing between
mutation and automatic review, creating the commit on the default branch, or
merely narrating its provisional hash before substantive review SHALL NOT by
itself make the commit depended upon, final, relied upon, or unsafe to amend.
The final commit identity SHALL be reported only after the last amendment and
stable return.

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
result, and limitation. Publication evidence SHALL NOT override a reliance
boundary already established before the publication check.

The fresh publication-evidence check SHALL be a distinct numbered procedure
action immediately before final safety verification and amendment. The
complete numbered ordinary-Git procedure SHALL be its own section, sibling to
the detailed publication-evidence section, and SHALL link to that detail from
the pre-amendment action. The workflow SHALL NOT perform a second publication
recheck after amendment or claim to close the interval in which another
process may publish. It SHALL state that concurrency limitation.
Fast-forward-only pull guidance may stop rather than merge when later
synchronization discovers divergence, but it does not replace the
pre-amendment check.

A substantive review baseline or result, cross-owner mutation handoff,
qualified stop, publication, evidence/reference dependency, acceptance,
downstream use, actual dependent commit, or other meaningful reliance SHALL
finalize and preserve the current checkpoint. The current separately
authorized coherent correction or acceptance-record batch SHALL use one
explicitly linked successor on the same governed lineage. Every correction in
that batch SHALL amend the successor while it remains provisional and every
amendment-safety predicate passes. If that successor later becomes
meaningfully relied upon, the workflow SHALL preserve it. A later independently
authorized coherent batch MAY use the next explicitly linked successor; no
lineage-wide one-successor quota applies. Successor mechanics SHALL NOT grant
correction, review, or lifecycle authority and SHALL NOT create one commit per
finding or record. When no meaningful reliance establishes qualified
continuation but base, tree, ownership, validation, publication evidence, or
another ordinary safety predicate is unreliable, the workflow SHALL preserve
state and fail closed under the existing stop or qualification rule rather
than treating another successor as automatic permission. A separate `review:`
commit SHALL be permitted only for a manual record-only review outside an
active mutation and review run.

The canonical Operations mechanics MAY note fast-forward-only pull behavior as
a user-controlled defense so editor synchronization stops on divergence
instead of automatically merging it. Internal amendment safety SHALL NOT be
added to installation/onboarding guidance or the Kit README. Any Operations
note SHALL state that the Kit does not change Git configuration, branch
protection, remotes, or publication state automatically and that fast-forward-
only pull does not replace amendment-safety checks.

This release SHALL strengthen instructions, user guidance, and representative
regression checks only. It SHALL NOT add a post-amendment publication recheck,
automatic publication-race recovery, a checkpoint helper, Git wrapper, hook,
controller, hidden state, default kit-managed worktree, or claim that
structural or disposable-remote tests certify historical non-publication or
universal agent or concurrent-process behavior.

The table SHALL identify an immutable package-source commit whose package
manifest depends on its hash as a concrete genuine-dependency example:
preserve that source and use one coherent successor for package evidence and
review, rather than amend the source or create one successor per record.

#### Scenario: Isolated Stage 1 returns findings
- **WHEN** isolated Stage 1 returns one labeled advisory packet
- **THEN** that invocation ends and Stage 2 dispositions and routes the result

#### Scenario: Review record changes during an active run
- **WHEN** the working commit is scope-clean, dependency-free `HEAD`, no substantive review or other meaningful reliance has used its identity, and conservative fresh evidence establishes that it is not currently reachable from the declared publishing refs
- **THEN** Stage 2 follows Operations to amend the review record into that commit rather than creating a record-only commit

#### Scenario: Change Review enters automatically from Change Execute
- **WHEN** Change Review has not yet fixed the working identity as its substantive baseline or result and adds records during automatic review of a safe `execute:` working commit
- **THEN** it amends those records into that commit, preserves the `execute:` prefix and message, and does not create a separate `review:` commit

#### Scenario: Provisional hash was mentioned during the run
- **WHEN** commentary or an automatic packet merely narrates the current working hash before substantive review uses it and no other reliance, dependent commit, or publishing ref exists
- **THEN** the narration does not justify a successor and the workflow applies the remaining amendment-safety predicates to the provisional working commit

#### Scenario: Substantive review relies on the checkpoint
- **WHEN** Plan Review or Change Review uses a checkpoint identity as its substantive baseline or result
- **THEN** the workflow preserves that identity and places the current coherent authorized correction batch in one linked successor

#### Scenario: Published predecessor is detected before amendment
- **WHEN** a fresh publication check finds that the working commit is an ancestor of a declared publishing ref
- **THEN** the workflow preserves that commit, refuses amendment, and routes only separately qualified coherent work through the applicable successor or stop boundary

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
- **WHEN** the working commit is relied upon, published, is not `HEAD`, has an actual dependent commit, contains unrelated paths, has an unreliable base, or lacks reliable current publication evidence
- **THEN** the workflow preserves the identity, does not rewrite history, and applies the existing qualified successor or fail-closed boundary according to the reason amendment is unavailable

#### Scenario: Qualified work follows an unsafe finalized commit
- **WHEN** a coherent same-owner correction batch is independently qualified after the predecessor run stops
- **THEN** it opens one linked successor for that batch and amends that successor only while it remains provisional and safe

#### Scenario: A relied-upon successor receives a later authorized correction
- **WHEN** a linked correction successor has itself become a substantive review result, publication or reference dependency, accepted result, handoff, downstream dependency, or other meaningful reliance boundary and a later coherent correction batch is independently authorized
- **THEN** the workflow preserves that successor and places the later batch in the next explicitly linked successor rather than amending the relied-upon identity or stopping solely because a predecessor already had a successor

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
