# Change Review findings

## Review provenance

- **Entry:** Automatic Execute-to-Change-Review handoff, supplemented by an
  owner-operated external Stage 1 packet supplied through human entry.
- **Delivery checkpoint:** Published
  `2384ba8f4e64dac27ea78225d0ca07de56f00588` on `origin/main`.
- **External coverage:** Substantive read-only Stage 1 inspection of the
  delivery, plan, deltas, roadmap Item 5, evidence, fixtures, and affected
  documentation journey. The external agent ran no local commands and claimed
  no lifecycle authority.
- **Local verification:** Exact OpenSpec 1.8.0 preflight is healthy; Apply
  reports 22/22 tasks complete; strict validation passes; the published branch
  contains the inspected checkpoint; unrelated `dist/osgk-release.tar.gz`
  dirt remains excluded.

## Review Finding 1: Core behavioral evidence duplicates the desired policy

- **Source:** Owner-operated external Stage 1 at `2384ba8`.
- **Evidence:** `tests/objective-preserving-boundaries.test.mjs` implements a
  test-local `decide` function that returns the fixture's expected policy
  labels. It invokes no actual OSGK instruction path. Structural source checks
  remain useful but do not independently prove the behavior asserted by
  Automated Evidence 3–5 or task 8.2.
- **Assessment:** `blocking now`. The stable plan separately requires focused
  behavioral proof independent of documentation layout. The current fixture
  conflicts with Testing and Evidence's prohibition on substituting duplicated
  fixture logic for the represented behavior.
- **Disposition:** `accept`.
- **Response:** `plan correction`. Replace the infeasible or self-proving
  automated claim with the cheapest faithful observation that can establish
  the decision journey, preserving structural automated checks as contract
  evidence and avoiding a generic evaluator, scorer, or agent experiment.
- **Affected surfaces:** Proposal Evidence and Acceptance Plan, design proof
  method, tasks, evidence claims, fixture/test scope, and later acceptance
  presentation.
- **Status:** Owner approved; correction applied for Plan Review.

## Review Finding 2: Subordinate separation conflicts with sufficiency rules

- **Source:** Owner-operated external Stage 1 at `2384ba8`; locally confirmed
  against Change Boundaries, Roadmaps, and the roadmap-development delta.
- **Evidence:** The new supporting-work rule permits a separate subordinate
  execution unit without independent value, but `A sufficient change`,
  `Combine work that is too small`, and Roadmaps still require standalone or
  independent value without an explicit precedence rule. The
  roadmap-development delta likewise combines an independently-valuable-item
  requirement with retention of required supporting items.
- **Assessment:** `blocking now`. The contradiction makes the central new
  behavior and future archive interpretation indeterminate.
- **Disposition:** `accept`.
- **Response:** `plan correction`. Preserve the plan's intended model:
  governance-justified execution separation may create a subordinate change or
  roadmap item without independent value, while the parent objective,
  discovery reason, usable subordinate result, constraints, and stopping
  conditions remain controlling. Independent promotion still requires present
  independent value and explicit owner authority. Reconcile canonical rules,
  deltas, tasks, and proof around that precedence.
- **Roadmap impact:** `no roadmap change`; Item 5's objective, outcome,
  sequence, dependencies, status, and boundaries remain unchanged.
- **Status:** Owner approved; correction applied for Plan Review.

## Review Finding 3: Planned standards reorganization is incomplete

- **Source:** Owner-operated external Stage 1 at `2384ba8`; locally confirmed
  by delivery-to-plan comparison.
- **Evidence:** Planning and Research largely retain their earlier organization;
  general lifecycle-boundary material remains under proof-specific Change
  Boundaries text; and general roadmap-alignment/finding procedure remains
  nested under Documentation-specific Review text. Tasks 2.1, 3.1, 3.2, 4.2,
  8.1, and 9.1 therefore overstate delivery.
- **Assessment:** `blocking now`. The owner-confirmed Human Acceptance 1 result
  requires a coherent five-standard mental model, not only correct added
  clauses.
- **Disposition:** `accept`.
- **Response:** `implementation correction` after the corrected plan is stable.
  Complete only the already-approved bounded reorganization: keep Research as
  evidence owner, Planning as composition/confirmation owner, move general
  boundary material out of proof-specific nesting, move general review
  procedure outside Documentation-specific nesting, preserve useful anchors,
  and update only affected crosswalk, tests, producer evaluation, and Fresh
  Reader evidence.
- **Status:** Correction task restored; pending stable Plan Review, then Change Execute
  -> Change Review.

## Stage 2 result

All three findings are accepted and blocking. Findings 1 and 2 change
protected proof and delta meaning and require one consolidated owner-confirmed
Change Update followed by Plan Review. Finding 3 stays within the existing
approved delivery boundary but must wait for that corrected stable plan before
Execute resumes. No Human Acceptance label is open while these findings remain
unresolved.

## Bounded Plan Review return

- **Checkpoint reviewed:** `4db5930` before safe review-record amendment.
- **Coverage and rigor:** `bounded`, Verification. The correction affects only
  accepted Review Findings 1–3 and leaves roadmap strategy, authority,
  lifecycle gates, Human Acceptance, and unrelated delivery meaning unchanged.
- **Proof-plan result:** Automated checks now prove actual instruction-contract
  presence and routing without claiming universal agent behavior. Independent
  Change Review and Human Acceptance retain applied-journey responsibility.
- **Boundary result:** Governed subordinate separation has explicit precedence
  over standalone-value and combine defaults only when a qualifying execution
  boundary exists; coherent subordinate delivery and parent constraints remain
  required, and independent promotion still requires present value plus owner
  authority.
- **Delivery result:** Four incomplete remediation tasks restore the bounded
  organization, implementation, crosswalk, reader, and proof work exposed by
  the originating Change Review.
- **Delta applicability:** The corrected governed-work and roadmap-development
  requirements remain additive and preserve all accepted scenarios. Direct
  comparison identifies no replacement or omission requiring another delta
  operation. `skip_specs` remains false.
- **Validation:** Exact OpenSpec 1.8.0 preflight, strict validation, affected
  planning tests, and `git diff --check` pass.
- **Disposition:** No new blocking plan item. The corrected plan is stable and
  returns to Change Execute under the already-approved sequence.
