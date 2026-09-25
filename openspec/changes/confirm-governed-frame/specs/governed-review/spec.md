## MODIFIED Requirements

### Requirement: One governed workflow run finalizes one durable commit

One lifecycle mutation owner SHALL own each roadmap, plan, or delivery
**governed workflow run**. A run begins with an owner invocation or automatic
handoff, includes the mutation, required review, and same-owner authorized
corrections, and ends at a stable result, qualified stop, or cross-owner
handoff. Before substantive review relies on a checkpoint identity, the run
SHALL finalize one durable commit containing its initial mutation, review
records, consolidated correction batch, bounded recheck, and any permitted
newly introduced-defect follow-up. Once substantive review uses the identity
as its baseline or result, that relied-upon checkpoint SHALL remain immutable
and qualified correction SHALL use the one consolidated successor rule below.

The operations-and-handoffs standard SHALL exclusively own one instructional
checkpoint decision table, placed before the numbered commit procedure so it
visibly selects the action that procedure performs, covering staging,
working-commit creation, safe amendment, conservative current-ref
publication/dependency checks, validation, finalization, reliance, and the
manual record-only review exception. Each lifecycle workflow SHALL supply only
its exact path set, evidence dependencies, prefix, message, handoff, stop
conditions, and thin reference to that table. Missing required operational
evidence SHALL fail closed.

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
result, and limitation.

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

A substantive review baseline or result, cross-owner mutation handoff, or
qualified stop SHALL finalize and preserve the current checkpoint. When a
working commit is reviewed, published, referenced by evidence, acceptance,
handoff, or downstream work, has an actual dependent commit, has unreliable
publication evidence, or otherwise cannot be amended safely, the current run
SHALL stop without rewriting it. One qualified remaining correction MAY open
one explicitly linked consolidated successor run on the same governed lineage;
every later correction covered by that successor SHALL amend its safe working
commit until that successor itself becomes relied upon. If the successor also
becomes relied upon or otherwise unsafe to amend, the workflow SHALL preserve
it and stop that run. Separately qualified remaining work MAY create the next
explicitly linked consolidated successor. This SHALL NOT grant correction
authority, reset the review convergence limit, or require one commit per
finding. Missing or conflicting scope or attribution SHALL stop checkpointing. A separate `review:` commit SHALL be
permitted only for a manual record-only review outside an active mutation and
review run.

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
manifest depends on its hash as a concrete genuine-dependency example: preserve
that source and use one consolidated successor for package evidence and review,
rather than amend the source or create one successor per record.

#### Scenario: Isolated Stage 1 returns findings
- **WHEN** isolated Stage 1 returns one labeled advisory packet
- **THEN** that invocation ends and Stage 2 dispositions and routes the result

#### Scenario: Review record changes during an active run
- **WHEN** the working commit is scope-clean, dependency-free `HEAD`, no substantive review has used its identity, and conservative fresh evidence establishes that it is not currently reachable from the declared publishing refs
- **THEN** Stage 2 follows Operations to amend the review record into that commit rather than creating a record-only commit

#### Scenario: Change Review enters automatically from Change Execute
- **WHEN** Change Review has not yet fixed the working identity as its substantive baseline or result and adds records during automatic review of a safe `execute:` working commit
- **THEN** it amends those records into that commit, preserves the `execute:` prefix and message, and does not create a separate `review:` commit

#### Scenario: Provisional hash was mentioned during the run
- **WHEN** commentary or an automatic packet merely narrates the current working hash before substantive review uses it and no other reliance, dependent commit, or publishing ref exists
- **THEN** the narration does not justify a successor and the workflow amends the safe working commit

#### Scenario: Substantive review relies on the checkpoint
- **WHEN** Plan Review or Change Review uses a checkpoint identity as its substantive baseline or result
- **THEN** the workflow preserves that identity and places qualified later correction in one linked consolidated successor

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
- **WHEN** the working commit is relied upon, published, is not `HEAD`, has an actual dependent commit, contains unrelated paths, has an unreliable base, or lacks reliable current publication evidence
- **THEN** the workflow stops the current run with the exact boundary and does not rewrite history

#### Scenario: Qualified work follows an unsafe finalized commit
- **WHEN** remaining same-owner correction is qualified after the unsafe predecessor run stops
- **THEN** it opens at most one consolidated successor run and amends that successor through stability or until it becomes relied upon

#### Scenario: Correction crosses lifecycle owners
- **WHEN** Change Review routes a roadmap or plan correction before delivery resumes
- **THEN** it finalizes the current delivery run and links separate roadmap, plan, and successor-delivery run commits in dependency order

#### Scenario: Owner responds after a finalized stop
- **WHEN** a qualified owner response permits work after a run finalized at a stop
- **THEN** the applicable mutation owner opens a linked successor run without amending the stopped commit

#### Scenario: Manual record-only review is invoked
- **WHEN** no mutation/review run is active and an owner invokes a review that changes only its review record
- **THEN** the workflow may create one `review:` commit under the manual record-only exception

#### Scenario: A relied-upon successor has separately qualified work
- **WHEN** substantive review or another reliance boundary makes the current successor immutable and exact remaining work is separately authorized
- **THEN** the workflow preserves that successor and places the coherent qualified batch in the next linked successor while retaining all review and convergence gates

#### Scenario: A relied-upon successor receives a later authorized correction
- **WHEN** a linked correction successor has itself become a substantive review result, publication or reference dependency, accepted result, handoff, downstream dependency, or other meaningful reliance boundary and a later coherent correction batch is independently authorized
- **THEN** the workflow preserves that successor and places the later batch in the next explicitly linked successor rather than amending the relied-upon identity or stopping solely because a predecessor already had a successor

#### Scenario: User enables fast-forward-only pull
- **WHEN** a user applies the documented fast-forward-only Git configuration and local and remote histories diverge
- **THEN** editor synchronization stops instead of creating an automatic merge, while the governed workflow still performs its own publication checks
