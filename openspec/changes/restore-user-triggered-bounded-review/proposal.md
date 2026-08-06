## Why

The unified review rules currently select isolated Stage 1 from target identity
alone, so human review entry can dispatch an isolated reviewer. The reviewed V1
roadmap now restores the original intent: only automatic mutation-to-review
entry may permit isolation; human entry must always stay bounded in the
presiding context unless the same invocation explicitly requests isolated,
fresh, or sub-agent review.

## What Changes

- Make review-entry provenance an explicit Preflight input alongside target
  identity, baseline, scope, and rigor.
- Require bounded Stage 1 for every human entry into Roadmap Develop Review,
  Plan Review, or Change Review, even for a first or effectively new target and
  regardless of earlier work in the session, unless the same invocation
  explicitly requests isolated, fresh, or sub-agent review.
- Preserve isolated Stage 1 eligibility only for qualifying automatic review
  after Roadmap Develop Authoring, Change Initiate, Change Update, or Change
  Execute mutation.
- Define explicit automatic-versus-human entry evidence and fail-closed
  behavior without adding hidden session state.
- Treat an explicit isolated, fresh, or sub-agent review instruction in the
  human invocation as review-mode authority only, never mutation authority.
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
  for an explicit isolated/fresh/sub-agent review instruction.

## Impact

The change affects the shared review standard, Governance Kit lifecycle
skills, managed and source-repository orientation, accepted OpenSpec review
requirements, distributable payload parity, and automated documentation and
workflow-contract checks. It changes reviewer dispatch only; review authority,
Stage 2 ownership, proportional rigor, correction routing, mutation-to-review
automatic handoffs, acceptance, and completion remain unchanged.

## Roadmap Trace

- **Roadmap:** [OpenSpec Governance Kit V1 roadmap, item 7](../../../roadmaps/openspec-governance-kit-v1-roadmap.md#7-unify-governed-review-and-lifecycle-routing).
- **Reviewed correction:** Roadmap checkpoints `a63d093`, `9e4a809`, and
  `b99111c` restore the entry-provenance rule and its explicit human-request
  exception.
- **Objective contribution:** Preserve proportional review while preventing an
  isolated reviewer from appearing solely because a human invoked review.
- **Primary real-use scenario:** In fresh sessions, invoke Roadmap Develop
  Review, Plan Review, and Change Review normally and prove each stays bounded;
  invoke each again with an explicit isolated, fresh, or sub-agent review
  instruction and prove exactly one isolated read-only Stage 1 is permitted.
- **Dependency closure:** The accepted unified-review architecture, semantic
  reviewer profile, visible governed frame, and bounded-review mechanics remain
  stable and supply every prerequisite.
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
- **Expected result:** Qualifying automatic entry may dispatch one isolated
  Stage 1; ordinary human entry never dispatches; an explicit mode instruction
  dispatches exactly one isolated read-only Stage 1.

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

### Human Acceptance

#### Human Acceptance 1: Review entry behavior matches the owner’s intent

- **Observation or decision:** Review the evidence summary contrasting
  automatic entry, ordinary human entry, and an explicit isolated/fresh/sub-
  agent human invocation for Roadmap, Plan, and Change Review.
- **Expected result:** The owner confirms that ordinary human invocation stays
  bounded, the explicit mode instruction is the sole human-entry exception,
  and qualifying automatic entry may still isolate.
- **Timing:** After independent review
