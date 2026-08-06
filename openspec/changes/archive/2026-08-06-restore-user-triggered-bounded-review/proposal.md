## Why

The unified lifecycle rules create two avoidable sources of context churn:
human review entry can dispatch an isolated reviewer from target identity
alone, and an initiated change can be forced to mirror detailed change-layer
meaning back into its roadmap item. The reviewed V1 roadmap restores the
original review intent and makes the initiated OpenSpec change canonical for
change-layer meaning.

## What Changes

- Make review-entry provenance an explicit Preflight input alongside target
  identity, baseline, scope, and rigor.
- Require bounded Stage 1 for every human entry into Roadmap Develop Review,
  Plan Review, or Change Review, even for a first or effectively new target and
  regardless of earlier work in the session, unless the same invocation
  explicitly requests isolated, fresh, or sub-agent review.
- Preserve isolated Stage 1 eligibility for qualifying higher-rigor automatic
  review after governed mutation and for a human invocation that explicitly
  requests isolated, fresh, or sub-agent review.
- Define explicit automatic-versus-human entry evidence and fail-closed
  behavior without adding hidden session state.
- Treat an explicit isolated, fresh, or sub-agent review instruction in the
  human invocation as review-mode authority only, never mutation authority.
- Strengthen the existing Preflight proportional classification so it records
  evidence for every review-depth factor and its result controls Stage 1 mode.
  Coverage explicitly distinguishes `new`, `bounded`, `effectively new`, and
  `unbounded`. Automatic Roadmap and Plan Verification stays
  context-integrated; automatic Change Review isolates only for `new` or
  `effectively new` delivery.
- Make the roadmap item canonical for candidate meaning before initiation and
  the OpenSpec change canonical for detailed change-layer outcome,
  requirements, design, tasks, evidence, and acceptance after initiation.
- Keep only roadmap-layer objective, item identity/link, sequence,
  dependencies, lifecycle status, inter-item boundaries, and later-item
  relationships canonical in the roadmap after initiation.
- Make the shared review-and-response standard canonical for complete-plan
  alignment inspection and response-impact assessment. Keep lifecycle skills
  to concise role consequences and links instead of copying the procedure.
- Stop Change Initiate and Change Update from synchronizing plan detail into a
  roadmap item or discovering and dispositioning roadmap consequences. Plan
  Review Stage 1 identifies current plan-to-roadmap misalignment or uncertainty;
  Stage 2 assesses the proposed response's complete impact, including roadmap
  impact, recommends Roadmap Develop when warranted, and asks the owner whether
  to update now or defer/skip. Preserve mechanical status transitions where authorized and
  record deferred divergence without claiming roadmap fit.
- Treat successive Plan Review and Change Update corrections for the same plan
  as one governed run and one unpublished working commit. Amend and consolidate
  that commit through stability instead of creating a commit per iteration;
  use a linked successor only when publication or dependency makes amendment
  unsafe.
- Align the managed governance payload, lifecycle skills, accepted
  specifications, documentation, distribution surfaces, and regression checks.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: Make automatic-versus-human entry provenance a mandatory
  review-mode input and give every human entry bounded-mode precedence over
  first/effectively-new isolation criteria unless the invocation explicitly
  requests isolated, fresh, or sub-agent review.
- `roadmap-development`: Require human Roadmap Develop Review entry to run
  bounded Stage 1 by default and honor an explicit isolated/fresh/sub-agent
  review instruction.
- `plan-review`: Require direct human Plan Review entry to run bounded Stage 1,
  including for a first complete or effectively new plan, except for an
  explicit isolated/fresh/sub-agent review instruction.
- `change-review`: Require direct human Change Review entry to run bounded
  Stage 1, including for a first completed or effectively new delivery, except
  for an explicit isolated/fresh/sub-agent review instruction; automatic
  Change Review isolates new/effectively-new delivery and keeps bounded
  corrections or revisions context-integrated.
- `change-initiation`: Establish the canonical-ownership transition from a
  candidate roadmap item to an initiated OpenSpec change and stop detailed
  plan-to-roadmap synchronization.
- `change-update`: Keep corrections canonical in the initiated change and
  remove the current-item roadmap-detail bundling route.

## Impact

The change affects the shared review standard, Governance Kit lifecycle
skills, managed and source-repository orientation, accepted OpenSpec review
requirements, roadmap/change ownership boundaries, distributable payload
parity, and automated documentation and workflow-contract checks. It changes
reviewer dispatch and canonical ownership; review authority, Stage 2 ownership,
proportional rigor, automatic handoffs, and roadmap-layer strategic routing
remain intact.

## Standalone Classification and Historical Context

- **Classification:** This is a standalone change-driven maintenance outcome.
  It has no governing roadmap item, roadmap mutation, roadmap synchronization,
  or roadmap completion effect.
- **Historical context:** V1 roadmap checkpoints `a63d093`, `9e4a809`,
  `b99111c`, and `01d2fa5` preserve earlier reasoning about entry provenance
  and change-layer ownership. They are context, not current authority,
  dependency, or a surface this change must keep synchronized. The intermediate
  `bdad91a` alignment rule is superseded.
- **Objective contribution:** Preserve proportional review while preventing an
  isolated reviewer from appearing solely because a human invoked review.
- **Primary real-use scenario:** In fresh sessions, invoke Roadmap Develop
  Review, Plan Review, and Change Review normally and prove each stays bounded;
  invoke each again with an explicit isolated, fresh, or sub-agent review
  instruction and prove exactly one isolated read-only Stage 1 is permitted.
  Then refine an initiated roadmap-linked plan and prove the OpenSpec change
  remains canonical without a roadmap edit while Plan Review still detects any
  true roadmap-layer conflict.
- **Dependency closure:** The accepted unified-review architecture, semantic
  reviewer profile, visible governed frame, and bounded-review mechanics remain
  stable and supply every prerequisite without a roadmap relationship.
- **Non-goals:** New review workflows, changed lifecycle eligibility, review
  mutation, hidden session state, relaxed automatic review, acceptance, or
  completion behavior.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Entry provenance controls isolation

- **Check:** Exercise structural or focused scenario checks for automatic
  mutation handoff, ordinary human Feedback/Direction/comment/invocation, and
  explicit isolated/fresh/sub-agent human invocation across all three review
  owners.
- **Expected result:** Automatic Roadmap and Plan Verification stays
  context-integrated; their qualifying automatic first/effectively-new
  Focused, Deep, or Adversarial review may dispatch one isolated Stage 1;
  automatic Change Review dispatches isolated read-only Stage 1 for `new` or
  `effectively new` delivery and keeps a `bounded` correction
  context-integrated; ordinary human entry never dispatches; an explicit mode
  instruction dispatches exactly one isolated read-only Stage 1.

#### Automated Evidence 2: Bounded human review retains full review behavior

- **Check:** Inspect shared and owner-specific contracts for complete scope,
  proportional rigor, Stage 1, Stage 2, input preservation, records, authority,
  correction routing, and convergence.
- **Expected result:** Default human entry changes only context isolation and
  remains a complete review without being called independent.

#### Automated Evidence 3: Governance and distribution stay coherent

- **Check:** Run strict OpenSpec validation, delta archive-applicability
  comparison, managed payload and skill consistency checks, Markdown links,
  exact terminology assertions, and `git diff --check`.
- **Expected result:** The shared standard, lifecycle skills, accepted deltas,
  orientation, and distributable payload express one rule with no conflicting
  unconditional human-isolation path.

#### Automated Evidence 4: Initiated change-layer meaning does not require roadmap mirroring

- **Check:** Exercise initiation and update scenarios that refine outcome
  detail, requirements, design, tasks, evidence, or acceptance while preserving
  roadmap-layer objective, identity/link, sequence, dependencies, status,
  inter-item boundaries, and later-item relationships; also exercise one true
  roadmap-layer change.
- **Expected result:** Change artifacts update without a roadmap write for the
  bounded refinements. A true roadmap-layer effect produces an exact Roadmap
  Develop recommendation and now/later choice; “now” routes, while
  “later/skip” records divergence and continues without claiming roadmap fit.

#### Automated Evidence 5: Plan corrections converge in one commit

- **Check:** Exercise multiple successive Plan Review findings and Change
  Update returns for the same unpublished plan, then repeat with a published or
  depended-on checkpoint.
- **Expected result:** The unpublished correction loop amends one working
  commit through stability. An unsafe-to-amend checkpoint remains intact and
  uses one explicitly linked consolidated successor rather than rewriting
  published or depended-on history.

### Human Acceptance

#### Human Acceptance 1: Review entry behavior matches the owner’s intent

- **Observation or decision:** Review the evidence summary contrasting
  automatic entry, ordinary human entry, and an explicit isolated/fresh/sub-
  agent human invocation for Roadmap, Plan, and Change Review.
- **Expected result:** The owner confirms that ordinary human invocation stays
  bounded, the explicit mode instruction is the sole human-entry exception,
  automatic Roadmap and Plan Verification stays context-integrated,
  higher-rigor qualifying automatic planning entry may isolate, and automatic
  Change Review isolates only for `new` or `effectively new` delivery.
- **Timing:** After independent review

#### Human Acceptance 2: Canonical ownership removes synchronization churn

- **Observation or decision:** Review one before/after example where an
  initiated plan becomes more precise without changing roadmap-layer truth and
  one example that genuinely changes roadmap-layer truth.
- **Expected result:** The owner confirms the first stays solely in OpenSpec and
  the second presents a clear update-now or defer/skip choice, with no ambiguity
  about which surface controls or whether roadmap fit is current.
- **Timing:** After independent review
