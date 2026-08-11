## ADDED Requirements

### Requirement: Review findings do not promote themselves into active scope

Stage 2 SHALL explicitly disposition a useful nonblocking opportunity as
rejected, deferred, or eligible for a separately authorized later preservation
route. A finding SHALL NOT by itself create implementation scope, active-roadmap
scope, a new change, or an external action. Existing complete-pass,
consolidated-return, bounded-recheck, and follow-up-cycle behavior remains
unchanged.

#### Scenario: Review identifies a useful later idea
- **WHEN** a valid opportunity is unnecessary for the current target and does not block its claims
- **THEN** Stage 2 records a nonblocking disposition and the opportunity changes no active scope unless an owner authorizes a dated improvement packet or its later roadmap/change adoption

### Requirement: Protected planning meaning requires one canonical pre-write confirmation

The planning standard SHALL own one canonical confirmation rule used by the
three workflows that write protected planning meaning: Roadmap Develop,
Change Initiate, and Change Update. Before the first roadmap/support write,
change scaffold or planning-artifact write, or complete-plan correction, the
applicable workflow SHALL present an owner-visible summary containing:

- the proposed protected meaning and intended outcome;
- the protected meaning, boundaries, and non-goals that remain unchanged;
- the governing roadmap objective/item or standalone owner objective;
- affected artifacts and direct roadmap, dependency, risk, evidence, and
  acceptance consequences; and
- the exact planning effects and proposed lifecycle sequence.

The workflow SHALL stop for owner confirmation or revision unless an earlier
exact Direction already confirms that complete summary and sequence. Approval
of the summary authorizes only its stated planning writes and SHALL NOT
authorize implementation, external effects, acceptance, or a later unnamed
phase. The workflow SHALL preserve the exact summary, confirmation source, and
authorized sequence in its existing lifecycle-appropriate record and frozen
scope packet; it SHALL NOT create a separate confirmation artifact. Each of
the three skills SHALL link to this canonical planning-standard rule and state
only its phase-specific timing and consequence.

When Feedback, a broad correction request, or an agent interpretation could
change protected meaning, Stage 2 SHALL assemble this same summary before
routing Change Update. Feedback or general direction such as “address these
comments” SHALL NOT by itself approve the interpreted result.

#### Scenario: Broad feedback has consequential interpretations
- **WHEN** addressing owner feedback requires the agent to choose new protected behavior, ownership, authority, architecture, or lifecycle meaning
- **THEN** Stage 2 presents the canonical pre-write summary and stops before Change Update until the owner approves or revises it

#### Scenario: Change initiation would establish protected meaning
- **WHEN** Change Initiate has completed read-only outcome and roadmap qualification but has not run mutation admission, created a change scaffold, or written a planning artifact
- **THEN** it presents the canonical change-framing summary and stops for owner confirmation unless exact prior Direction already covers the complete summary and sequence; after confirmation it runs the required admission immediately before its admitted mutation

#### Scenario: Roadmap authoring would establish protected strategy
- **WHEN** Roadmap Develop is ready to write new or corrected protected roadmap meaning
- **THEN** it presents the same canonical summary at the strategy boundary before the first roadmap or support-surface write

#### Scenario: Owner approves an exact correction sequence
- **WHEN** the owner confirms the proposed protected meaning and explicitly authorizes named later workflow steps
- **THEN** review records only that exact meaning and sequence without requesting redundant approval while no new material choice appears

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
working-commit creation, safe
amendment, publication/dependency checks, validation, finalization, and the
manual record-only review exception. Each lifecycle workflow SHALL supply only
its exact path set, evidence dependencies, prefix, message, handoff, stop
conditions, and thin reference to that table. Missing required operational
evidence SHALL fail closed.

When the current working commit is unpublished `HEAD`, no actual dependent
commit names it as parent, all dirt is run-owned, and the remaining
amendment-safety checks pass, every automatic review record and same-run
correction SHALL amend that commit while preserving its mutation prefix and
message. Crossing between mutation and automatic review, or mentioning the
provisional hash in commentary or a review packet, SHALL NOT by itself make the
commit depended upon or final. The final commit identity SHALL be reported only
after the last amendment and stable return.

A cross-owner mutation handoff or qualified stop SHALL finalize the current
run. When a working commit is genuinely published, has an actual dependent
commit, or otherwise cannot be amended safely, the current run SHALL stop
without rewriting it. One qualified remaining correction MAY open one
explicitly linked consolidated successor run; every later correction covered
by that successor SHALL amend its safe working commit. If that successor also
becomes unsafe, the workflow SHALL stop rather than create another correction
commit. A separate `review:` commit SHALL be permitted only for a manual
record-only review outside an active mutation/review run.

This release SHALL strengthen instructions and structural regression checks
only. It SHALL NOT add a checkpoint helper, Git wrapper, hook, controller, or
claim that structural tests certify universal agent compliance.

The table SHALL identify an immutable package-source commit whose package
manifest depends on its hash as a concrete genuine-dependency example: preserve
that source and use one consolidated successor for package evidence and review,
rather than amend the source or create one successor per record.

#### Scenario: Isolated Stage 1 returns findings
- **WHEN** isolated Stage 1 returns one labeled advisory packet
- **THEN** that invocation ends and Stage 2 dispositions and routes the result

#### Scenario: Review record changes during an active run
- **WHEN** the unpublished working commit is scope-clean and remains dependency-free `HEAD`
- **THEN** Stage 2 follows Operations to amend the review record into that commit rather than creating a record-only commit

#### Scenario: Change Review enters automatically from Change Execute
- **WHEN** Change Review adds findings or evidence during the active automatic review of a safe `execute:` working commit
- **THEN** it amends those records into that commit, preserves the `execute:` prefix and message, and does not create a separate `review:` commit

#### Scenario: Provisional hash was mentioned during the run
- **WHEN** commentary or the automatic review packet names the current working hash but no actual dependent commit or publishing ref exists
- **THEN** the mention does not justify a successor and the workflow amends the safe working commit

#### Scenario: Working commit cannot be amended safely
- **WHEN** the working commit is published, is not `HEAD`, has an actual dependent commit, contains unrelated paths, or has an unreliable base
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
