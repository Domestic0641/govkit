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
working-commit creation, safe amendment, fresh remote-aware
publication/dependency checks, validation, finalization, publication-race
recovery, and the manual record-only review exception. Each lifecycle workflow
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

Immediately before amendment, the workflow SHALL capture the predecessor
commit and intended tree, inspect current remote configuration, refresh every
relevant configured publishing remote, and determine whether any current
publishing ref contains the predecessor. A repository with no publishing
remote MAY establish local-only unpublished status. Positive publication
evidence, a failed or unavailable required refresh, ambiguous remote or ref
identity, or evidence that is no longer current SHALL make amendment unsafe.
The workflow SHALL record the command class, observed ref relationship, result,
and limitation without exposing credentials or unsafe raw remote values.

Immediately after amendment, the workflow SHALL refresh and check publication
again using the captured predecessor. If another process published that
predecessor during the pre-check/amendment window, the workflow SHALL preserve
the published predecessor, preserve the amended intended tree, and replace the
divergent local amendment with one explicitly linked successor whose parent is
the published predecessor and whose tree is the intended final tree. It SHALL
verify that the local branch is a fast-forward descendant of the published
predecessor, contains no merge commit introduced by recovery, and leaves the
remote ref unchanged. If those facts cannot be established exactly, it SHALL
stop without push, merge, history rewrite, or broader recovery.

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

The Kit SHALL recommend fast-forward-only pull behavior as a user-controlled
defense so editor synchronization stops on divergence instead of automatically
merging it. That recommendation SHALL state that the Kit does not change Git
configuration, branch protection, remotes, or publication state automatically
and that fast-forward-only pull does not replace amendment-safety checks.

This release SHALL strengthen instructions, user guidance, and representative
regression checks only. It SHALL NOT add a checkpoint helper, Git wrapper,
hook, controller, hidden state, default kit-managed worktree, or claim that
structural or disposable-remote tests certify universal agent or concurrent-
process behavior.

The table SHALL identify an immutable package-source commit whose package
manifest depends on its hash as a concrete genuine-dependency example: preserve
that source and use one consolidated successor for package evidence and review,
rather than amend the source or create one successor per record.

#### Scenario: Isolated Stage 1 returns findings
- **WHEN** isolated Stage 1 returns one labeled advisory packet
- **THEN** that invocation ends and Stage 2 dispositions and routes the result

#### Scenario: Review record changes during an active run
- **WHEN** the working commit is scope-clean, dependency-free `HEAD`, and fresh remote-aware evidence proves it remains unpublished
- **THEN** Stage 2 follows Operations to amend the review record into that commit rather than creating a record-only commit

#### Scenario: Change Review enters automatically from Change Execute
- **WHEN** Change Review adds findings or evidence during the active automatic review of a safe `execute:` working commit
- **THEN** it amends those records into that commit, preserves the `execute:` prefix and message, and does not create a separate `review:` commit

#### Scenario: Provisional hash was mentioned during the run
- **WHEN** commentary or the automatic review packet names the current working hash but no actual dependent commit or publishing ref exists
- **THEN** the mention does not justify a successor and the workflow amends the safe working commit

#### Scenario: Published predecessor is detected before amendment
- **WHEN** a fresh publication check finds that a publishing ref contains the working commit
- **THEN** the workflow preserves that commit, refuses amendment, and returns the existing one-consolidated-successor route

#### Scenario: Publication status cannot be established
- **WHEN** a required remote refresh fails or remote or publishing-ref identity is unavailable, ambiguous, or stale
- **THEN** the workflow fails closed without amendment and reports the exact missing evidence and safe successor or stop boundary

#### Scenario: Another process publishes during amendment
- **WHEN** the pre-check proves the predecessor unpublished but the immediate post-amendment check finds that another process published it during the check/amendment window
- **THEN** recovery preserves the published predecessor and intended final tree in one fast-forward successor without a merge, remote rewrite, or additional correction commit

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
