## MODIFIED Requirements

### Requirement: Roadmap, Plan, and Change Review use symmetric two-stage finding handling

Roadmap Develop review mode, Plan Review, and Change Review SHALL each use two
explicit stages after Preflight. **Stage 1 — inspect and challenge** SHALL
inspect the scoped target and primary evidence; verify the claimed mutation or
result actually occurred; inspect completeness, correctness, omissions,
inaccuracies, unintended effects, unfinished work, unnecessary complexity,
redundancy, clarity, maintainability, compliance with project and kit
instructions, standards, and documentation, fidelity to underlying human
intent without over-literal or over-broad substitution, and governance
integrity including authority, scope, evidence, checkpoint, dependency, route,
and acceptance gaps; challenge assumptions, alternatives, risks, and affected
claims; and return only material findings and
limitations with a stable label, source, claim, evidence, confidence or
limitation, smallest remedy, and affected surface. Plan Review SHALL obtain
agent findings through its proportional review process. Change Review SHALL
explicitly compose upstream `openspec-verify-change`. Only an isolated Stage 1
SHALL run outside the presiding context.

Preflight SHALL preserve eligible human Feedback and qualified Direction and
send it directly to **Stage 2 — assess, decide, and route**. Stage 2 SHALL
preserve source and SHALL NOT collapse Feedback into Direction. For every human
or Stage 1 item it SHALL state the concern or alternative; verify the claim;
identify what the response would change and every requirement, behavior,
dependency, proof, or risk affected directly; recover relevant approved
decisions, evidence, rationale, assumptions, constraints, and rejected paths;
inspect current delivery evidence when relevant; classify `no change`, `local
correction`, `plan correction`, `strategic correction`, or `separate outcome`;
record `accept`, `reject`, `defer`, or `pending owner decision`; form one
governing response; determine available authority and any owner decision; and
produce the exact affected-surface set and lifecycle route.

For every accepted response that could change complete-plan or roadmap
meaning, Stage 2 SHALL also classify roadmap impact as `no roadmap change`,
`current-item roadmap update`, or `strategic roadmap change` and include that
result, its evidence, authority, exact roadmap paths, and route in the
governing recommendation.

`no change` SHALL record the reason and perform no mutation. `local
correction` SHALL route the exact same-owner mutation. `plan correction` SHALL
route Change Update and Plan Review. `strategic correction` SHALL route
Roadmap Develop. `separate outcome` SHALL route a distinct change or roadmap
item rather than expanding the reviewed target.

`no roadmap change` SHALL require no canonical roadmap edit. An explicitly
authorized `current-item roadmap update` MAY travel through Change Update only
when the correction packet names the existing roadmap path and proves that the
objective, outcome, sequence, dependencies, boundaries, status, and later
items remain unchanged; Plan Review SHALL verify the roadmap and plan together.
A `strategic roadmap change` identified by Plan or Change Review for the active
change SHALL route through Roadmap Develop, Change Update, Plan Review, Change
Execute, and Change Review in that order. Because a material roadmap-and-plan
correction necessarily changes the execution surface, the route SHALL NOT
bypass Change Execute. If execution authority is unavailable, it SHALL stop
before Change Execute.

Change Boundaries SHALL own only whether a proposed correction remains within
the current change, requires roadmap work, or has become a separate outcome.
Review Preflight SHALL own review-scope classification and Stage 1 selection.
Operations SHALL contain the detailed Git checkpoint procedure.

Stage 1 SHALL inspect existing evidence and identify gaps. Stage 2 SHALL decide
each gap's consequence, owner, invalidation, and route. Whole-plan review SHALL
assess every planned Automated Evidence and Human Acceptance label; bounded
review SHALL assess only affected labels. Plan Review SHALL explain later proof
and owner obligations without marking either passed. Change Review SHALL verify
actual results and present remaining Human Acceptance only after stable Stage
2.

Impact assessment and recommendation SHALL inform authority qualification but
SHALL NOT themselves grant authority. Stage 2 SHALL route a stable result,
bounded correction, exact owner decision, missing authority, or lifecycle
requalification only after this method is complete.


For a material accepted correction, Stage 2 SHALL trace changed protected meaning through the smallest materially affected authoritative owner set, including accepted scenarios, roadmap constraints, canonical documentation, evidence and acceptance claims, and prior conclusions. Unresolved authoritative contradiction SHALL prevent stable return.

#### Scenario: Human and agent findings concern the same defect
- **WHEN** Stage 2 receives human Feedback and a Stage 1 finding about the same surface
- **THEN** the wrapper preserves both sources and may record one evidence-backed disposition without treating either source as mutation authority

#### Scenario: Verify Change reports an implementation defect
- **WHEN** Change Review Stage 1 receives an upstream verification finding
- **THEN** it preserves that agent source and Stage 2 dispositions it with any human or review-workflow input

#### Scenario: Qualified human Direction is supplied
- **WHEN** Stage 2 receives Direction that exactly authorizes one correction
- **THEN** Stage 2 still verifies scope, protected meaning, consequences, and safety before routing mutation

#### Scenario: Finding is rejected after impact assessment
- **WHEN** verified evidence shows a received finding is incorrect, already satisfied, or would harm protected meaning
- **THEN** Stage 2 records `reject`, the evidence and recommendation, and no mutation

#### Scenario: Finding requires a material plan change
- **WHEN** impact assessment shows that the proposed correction changes a settled consequential plan element
- **THEN** Stage 2 records the complete affected-surface set and routes Change Update only after the exact authority is qualified

#### Scenario: Review has no material item
- **WHEN** Stage 1 returns no material finding and no supplied human item requires disposition or correction
- **THEN** the review owner skips the Stage 2 item loop, records any supplied nonblocking input, completes scoped validation and applicable evidence or acceptance-readiness checks, and returns the stable result

#### Scenario: Named finding is fixed but an affected owner conflicts
- **WHEN** the direct finding is fixed while another live authoritative owner retains the superseded rule
- **THEN** Stage 2 keeps the result unstable and routes the complete affected correction

### Requirement: Mutation returns provide facts for Preflight and convergence

The owning mutation workflow SHALL return the governed-workflow-run base and
current unpublished working commit after a reviewed plan or delivery is mutated, including the
changed surfaces, directly affected context, invalidated and preserved review
claims, affected evidence and assumptions, limitations, and unresolved
uncertainty. It SHALL NOT select review mode.

Preflight SHALL verify those facts against Git, durable records, and the
review baseline and classify the return as bounded, effectively new, or
unbounded before selecting Stage 1.
It SHALL review every changed surface and repeat earlier proof only when the
change alters evidence or assumptions that proof relied on. Merely recording
an already-decided disposition SHALL NOT reopen the reviewed claim.
It SHALL complete Stage 1 before mutation, disposition all findings into one
consolidated correction batch, and the presiding review owner SHALL perform the
bounded recheck without a reviewer. It MAY permit one further batch only for a defect newly introduced or
newly exposed by the first batch. Another blocking cycle SHALL stop for one
exact owner decision, authority gap, requalification, or new-session review.


The mutation factual return SHALL identify the reconciled affected-authority set and any unresolved authoritative conflict introduced by the correction.

#### Scenario: Preflight classifies a bounded return
- **WHEN** Update or Execute returns complete facts whose effects remain reliably bounded against the review baseline
- **THEN** Preflight records `bounded` before limiting Stage 1 to changed and directly affected context

#### Scenario: Mutation cannot bound its consequences
- **WHEN** the return records unresolved or unbounded impact
- **THEN** the review owner refuses a bounded pass and routes requalification

#### Scenario: Bounded recheck finds another defect
- **WHEN** the first bounded recheck finds a defect newly introduced or exposed by the consolidated batch
- **THEN** Stage 2 may route one follow-up batch and SHALL stop if another blocking cycle remains

#### Scenario: Correction return has unresolved authority
- **WHEN** a correction changes protected meaning and leaves an affected accepted owner unresolved
- **THEN** the return names the owner and Preflight cannot treat the correction as stable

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
evidence, acceptance, identity-bearing durable handoff, downstream work, publication, or other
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

A substantive review baseline or result, identity-bearing durable handoff,
qualified stop requiring exact recovery, publication, evidence/reference dependency, acceptance,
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


A procedural cross-owner mutation handoff alone SHALL NOT freeze an intermediate identity. An authorized same-context Review record and correction MAY converge in one destination-mutation checkpoint while each workflow edits only its own paths. A durable transfer SHALL preserve the exact intermediate checkpoint; mutation returning to substantive review SHALL commit the corrected target. Automatic Review SHALL NOT create a standalone review-prefixed commit; the manual record-only exception remains. Published and substantively reviewed checkpoints remain immutable.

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

#### Scenario: Same-context correction converges
- **WHEN** Stage 2 authorizes correction in the same governed context and no one requires the record-only SHA
- **THEN** the Review record and mutation converge in one correction checkpoint before substantive re-review
