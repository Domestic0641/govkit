## Why

The current review lifecycle splits initial plan review, direct Plan Review,
Change Update, and post-execution Change Review across different owners and
return rules. That asymmetry makes it difficult to tell who dispositions human
or AI-sourced feedback, when another independent reviewer is allowed, and how
a reviewed result becomes stable again after correction.

Roadmap item 7 unifies those rules after `streamline-governance-intake` has
established the visible governed frame, input classification, protected-plan
boundary, authority checks, and affected-surface analysis that review depends
on.

## What Changes

- Establish two review modes for stable plans and completed delivery:
  one initial isolated read-only review and bounded non-independent review
  after every later mutation of the reviewed plan, delivery, or an evidence
  dependency that invalidates an affected review claim.
- Make Plan Review and Change Review the review-owning wrappers for their
  respective gates. Each dispositions both isolated-review findings and
  material owner feedback about its stable target through one shared method
  while preserving source and authority differences.
- Require Change Update and Change Execute to return an exact correction
  checkpoint, changed surfaces, and affected-surface set. Mutation workflows
  never certify their own corrections.
- Require owner responses after a stop to re-enter Governance authority and
  scope qualification before mutation.
- Consolidate approved-plan protection, impact reconciliation, initial review,
  bounded correction review, dispositions, records, and correction routing in
  one shared review-and-response standard.
- Rewrite the Plan Review and Change Review procedures in the common
  action-first gate structure established by `streamline-governance-intake`,
  and align Initiate, Update, Execute, roadmap review, Governance, operations,
  and owner orientation with the shared contract.
- Preserve roadmap development's existing single independent challenge,
  Plan Review's `required`, `recommended`, `not needed`, and
  `owner-requested` triggers, and the rule that reviewer findings are advisory
  Feedback rather than Direction.
- Preserve roadmap state mechanically: early planning kept item 7 Proposed;
  predecessor completion has now marked it Ready. Initiation performs no
  additional roadmap edit.

## Capabilities

### New Capabilities

- `governed-review`: Defines the shared initial-review, bounded correction
  review, source-preserving disposition, owner-response re-entry, review
  record, and mutation-return contract used by Plan Review and Change Review.

### Modified Capabilities

- `plan-review`: Expands Plan Review from a direct advisory entry point into
  the complete pre-execution review gate for autonomous and owner-requested
  review, material feedback disposition, and bounded review of plan
  corrections.
- `change-review`: Distinguishes initial isolated delivery review from bounded
  review after remediation and keeps acceptance blocked until returned
  corrections are dispositioned.
- `change-initiation`: Stops after producing the first complete plan and
  frozen packet dependencies, handing the result to the Plan Review gate for
  autonomous classification instead of owning review or dispositions.
- `change-update`: Returns every reviewed-plan correction to Plan Review with
  a correction checkpoint and exact affected-surface set, without launching
  or certifying review.
- `change-execution`: Returns every post-review delivery correction to Change
  Review with a correction checkpoint and impact set, and waits for stable
  Plan Review before resuming a plan-changing remediation.
- `governed-work`: Assigns shared review-and-response rules one canonical
  owner while preserving Governance authority, review-wrapper disposition,
  mutation-workflow, and owner-decision boundaries.

## Impact

- **Roadmap trace:** V1 roadmap item 7, its canonical support brief, and the
  maintained governance and review flowchart. The change delivers their
  approved target architecture but does not edit roadmap strategy during
  initiation.
- **Primary implementation surfaces:** `.openspec-kit/GOVERNANCE.md`;
  `.openspec-kit/standards/review-and-response.md`,
  `planning-and-exploration.md`, `feedback-and-corrections.md`, and
  `operations-and-handoffs.md`; the `change-initiate`, `plan-review`,
  `change-update`, `change-execute`, `change-review`, and `roadmap-develop`
  skills; `.openspec-kit/README.md`; and only the standards-inventory passage
  in the V1 roadmap support brief.
- **Planning and proof surfaces:** this change's proposal, delta
  specifications, design, tasks, later `plan-review.md`, `findings.md`, and
  `evidence.md`.
- **Dependencies:** `streamline-governance-intake` is accepted, archived, and
  Done at completion checkpoint
  `5c4ab5d80c5cf8d6c85d76d99c9fb812d23b233b`. The pending
  `add-toolkit-installation` and
  `strengthen-project-exploration` plans overlap future review and standards
  paths and must remain unexecuted until they are reconciled against this
  accepted result.
- **Non-goals:** no generic worker framework, isolated planner or execution
  worker, nested reviewers, automatic remediation, roadmap-review skill,
  enhanced Explore behavior, completion automation, hidden lifecycle state,
  installation, upgrade, or execution of another change.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Plan and delivery review routes preserve ownership and authority

- **Check:** Exercise representative complete-plan and completed-delivery
  scenarios for initial review, `not needed`, accepted and declined
  `recommended`, human Feedback, isolated-review findings, owner Direction
  after a stop, implementation-only correction, plan-changing correction with
  and without a prior Plan Review checkpoint, repeated mutation, and an
  unbounded correction.
- **Expected result:** Plan Review or Change Review owns every disposition for
  its stable target; Governance qualifies every mutation; Update and Execute
  return exact correction impact; and no mutation workflow self-certifies.

#### Automated Evidence 2: Distributed review procedures have one coherent operational owner

- **Check:** Run focused structural, terminology, responsibility, stable-label,
  record, link, distribution-boundary, and duplication checks across
  Governance, shared standards, the six affected lifecycle skills, roadmap
  development, the kit README, and the accepted delta specifications.
- **Expected result:** The new review-and-response standard owns shared review
  mechanics; each skill retains the common section and gate structure; no
  stale operational reference targets the removed standard; and the managed
  entry point and roadmap flowchart remain accurate.

#### Automated Evidence 3: The real change uses initial and bounded Change Review correctly

- **Check:** After execution, invoke Change Review on this change's frozen
  delivery with one isolated reviewer. If review dispositions an authorized
  remediation, run Change Execute and then bounded non-independent Change
  Review over the returned correction identity.
- **Expected result:** Initial review uses one isolated read-only reviewer,
  every remediation is dispositioned by the review owner, any later review is
  bounded and non-independent, and stable delivery reaches acceptance without
  recursive isolated review.

### Human Acceptance

#### Human Acceptance 1: An owner can predict the complete-plan review route

- **Observation or decision:** From the final owner guidance and Plan Review
  procedure, confirm who handles human Feedback and AI reviewer findings, when
  no reviewer runs, why Update cannot certify a correction, and how owner
  approval after a stop reaches mutation.
- **Expected result:** The owner predicts the Plan Review, Governance, Change
  Update, and bounded-review transitions without relying on hidden context or
  treating Feedback as authority.
- **Timing:** After independent review

#### Human Acceptance 2: An owner can predict the completed-delivery correction route

- **Observation or decision:** From the final owner guidance and Change Review
  procedure, confirm the difference between initial and bounded review and
  predict both implementation-only and plan-changing remediation through
  acceptance.
- **Expected result:** The owner identifies when an isolated reviewer runs,
  why later correction review is bounded and non-independent, when Plan Review
  must intervene, and what decision remains with the owner.
- **Timing:** After independent review
