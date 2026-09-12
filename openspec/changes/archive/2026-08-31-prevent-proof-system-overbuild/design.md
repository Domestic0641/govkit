## Context

See `proposal.md` for motivation. Reviewed roadmap Item 3A is the strategic
authority and fixes the sequence: this correction must be accepted before the
active `define-preflight-task-contract` plan is updated and re-reviewed.

The present rules already contain minimum sufficiency, risk-based evidence,
experiment value and readiness, objective preservation, and review routing.
The defect is not absence of principles; it is that method selection,
parent-objective inheritance, cumulative reset, finding disposition, and
evidence reuse are not joined at the decisions where proof machinery can grow.
Three advisory packet families supply evidence but remain distinct and
non-authoritative. No external research is needed because direct project
evidence, the reviewed roadmap, accepted specs, and current standards resolve
the design choice.

## Goals / Non-Goals

**Goals:**

- Establish one canonical owner for each normative concept and use thin links
  from lifecycle consumers.
- Make the conditional gate visible in the existing Evidence and Acceptance
  Plan without imposing ceremony on ordinary focused tests.
- Keep controlled-scored readiness complete and trustworthy while making its
  activation explicitly specialist and conditional.
- Preserve the exact roadmap boundary and prove it through three bounded
  source/fixture cases.

**Non-Goals:**

- Numeric budgets, complexity thresholds, line or test ratios, registries,
  databases, classifiers, runners, scorers, daemons, or per-test forms.
- A new lifecycle phase, artifact type, quasi-standard, runtime service,
  configuration surface, credential, or automation mechanism.
- Editing the active Preflight task-contract plan, implementing bounded
  adaptive experiment authority, resolving the separate review bugs, or
  archiving active improvement packets.

## Decisions

### 1. Own general evidence selection and cumulative reset in testing/research standards

`.openspec-kit/standards/testing-and-evidence.md` will own the operational
evidence hierarchy, conditional Proof Method Gate content, evidence reuse and
invalidation, and the semantic reset signal. The canonical experiment-value
decision in `.openspec-kit/standards/research-and-decisions.md` will link to
that selection/reset rule and retain its existing decision and source-quality
concerns. This avoids repeating proportionality prose across lifecycle files.

Alternative: create a proof-governance standard. Rejected because it would be
the second quasi-standard the change is intended to avoid and would split
closely related evidence rules.

### 2. Own inherited proof objectives in change boundaries

`.openspec-kit/standards/change-boundaries.md` will state the narrow transitive
rule: proof and proof-only prerequisites inherit the parent objective and have
no independent value merely because they occupy separate files, modules, or
changes. It will state the promotion gate and reconsideration signals. The
active objective-hierarchy packet keeps its ownership and history; this change
adopts only the coherent narrow rule authorized by Item 3A.

Alternative: duplicate the rule in Initiate, Execute, and Review. Rejected
because local repetition would drift and obscure the canonical boundary.

### 3. Own finding classification in review and response

`.openspec-kit/standards/review-and-response.md` will require Stage 2 to make
the four parent-relative value distinctions and record the concrete consequence
for `blocking now`. They are a semantic assessment mapped onto the existing
disposition and response-class fields, not a third recorded taxonomy:

- `blocking now` uses `accept` plus the applicable local, plan, or strategic
  correction and names the current consequence;
- `separate valuable outcome` uses `defer` plus `separate outcome`;
- `optional assurance` uses `defer` or `no change`; and
- `reject` uses the existing `reject` disposition and `no change`.

`osgk-plan-review` will contain only the local timing and link. Existing
correctness and terminal-evidence requirements remain intact: a finding with a
real present consequence still blocks.

Alternative: add four more persisted classification values beside disposition
and response class. Rejected because the required distinctions are fully
expressible through the existing record and another taxonomy would recreate
the framework overbuild this change corrects.

### 4. Keep one specialist controlled-experiment owner

`.openspec-kit/standards/testing-and-evidence.md` will remain the one canonical
normative owner of the detailed controlled-scored method, with corresponding
behavior in the `experiment-readiness` specification. Broadly useful
evidence-integrity rules remain visible in general testing/research guidance.
Change Initiate, Plan Review, Change Execute, and Change Review will link to
the specialist method only after the evidence-method gate selects it.

`.openspec-kit/docs/experiment-readiness.md` remains an installed,
owner-oriented walkthrough: it explains when and how to use the canonical
method, links to the standard, and may use a bounded example, but it does not
restate or independently own the complete normative contract. Implementation
will reduce only duplicated normative detail needed to make that boundary
true, preserving the existing guide path, standard anchor, README navigation,
and distribution payload links. Focused documentation tests covering those
paths and links are directly affected.

Alternative: repeat a compact controlled-experiment checklist in every
lifecycle skill. Rejected because thin consumers are an explicit boundary and
repetition contributed to unconditional activation.

### 5. Use static/source regression examples, not a generic harness

Add the smallest fixtures or source assertions compatible with the existing
standards/spec test conventions:

1. A sanitized Dagster RDP trace must select ordinary launcher feasibility
   (`launched`, `did not launch`, or `inconclusive`) once only path feasibility
   remains.
2. The current Preflight plan must distinguish direct task-contract output
   validation from proof-about-proof and require independent justification
   before auxiliary agent scorers or aggregators become prerequisites.
3. A high-risk release, shared-runtime, destructive-recovery, migration,
   security, or permission case must retain its contract-required broader
   evidence.

These examples validate rule meaning, not a universal evidence classifier.

Alternative: build a meta-governance validator or reusable scoring harness.
Rejected because the fixtures answer the current regression decision more
directly and avoid recreating the defect.

### 6. Preserve proposal relationships without lifecycle disposition

- `proportional-test-evidence-architecture` is primary evidence for proof cost
  and portfolio growth.
- `isolate-controlled-experiment-infrastructure` supplies specialist
  activation and consolidation concerns and is coordinated where coherent.
- `preserve-objective-hierarchy-across-subordinate-work` keeps its distinct
  transitive-objective ownership/history while contributing its narrow rule.
- `bounded-adaptive-experiment-authority` is deferred and excluded.
- `prevent-repeated-isolated-review-dispatch` and
  `close-plan-review-obligation-and-terminal-evidence-gaps` remain separate;
  the latter's correctness guarantees are preserved.
- `require-evidence-before-new-configuration-surface` supplies the existing-
  contract/evidenced-need principle when proof proposes configuration.

No packet is archived or marked adopted by this lifecycle action.

## Risks / Trade-offs

- **[Rules become repetitive or hard to locate]** → Assign one owner per
  concept, keep consumers to timing/consequence/link, and run focused link and
  distribution-boundary checks.
- **[Conditional experiment activation weakens evidence integrity]** → Keep
  the complete `experiment-readiness` guarantees unchanged after activation
  and add a regression that checks the specialist link and protected clauses.
- **[The evidence hierarchy is mistaken for permission to skip safety]** →
  State explicitly that it is a selection preference subordinate to required
  safety, permission, privacy, recovery, and integration checks.
- **[Semantic warning signals become covert quotas]** → Use examples only,
  prohibit numeric activation thresholds, and require parent-decision
  reasoning.
- **[Stage 2 dismisses legitimate blockers as optional]** → Require a
  concrete current consequence for blockers and retain all accepted
  correctness contracts.
- **[The change itself overbuilds proof governance]** → Limit delivery to
  the canonical edits, thin consumers, accepted-spec deltas, and three bounded
  regressions; Plan Review must classify any proposed machinery before making
  it a stability requirement.

## Migration Plan

1. Edit canonical standards and delta specifications first. Keep accepted
   specifications unchanged during execution; OpenSpec archive is the sole
   synchronization path after review and acceptance. Verify in a temporary
   copy that every added requirement and scenario appears exactly once after
   archive.
2. Reduce lifecycle skills to local timing, consequence, and canonical links.
3. Add the three bounded regression examples using existing test organization.
4. Run focused documentation/spec/source tests, strict OpenSpec validation,
   and only the broader suite whose assumptions the delta actually changes.
5. After accepted delivery, route `define-preflight-task-contract` through a
   separate Change Update and Plan Review. Do not edit it in this change.

Rollback is ordinary source reversal before acceptance. No data, runtime,
configuration, migration, or external state is introduced.

## Documentation Plan

- Update the installed testing/evidence and change-boundary standards where
  they canonically own the new rules; update review/response only for Stage 2's
  local classification contract.
- Keep lifecycle skill edits to local timing, consequence, and links. Do not
  copy the general hierarchy, reset questions, inheritance rule, or specialist
  readiness procedure into those consumers.
- Keep the complete controlled-experiment contract in
  `testing-and-evidence.md`; bound `docs/experiment-readiness.md` to a concise
  owner walkthrough, canonical link, and non-normative example while
  preserving its path and installed navigation.
- Update corresponding accepted specifications with the changed normative
  behavior and run the distribution-boundary and documentation-link checks
  that cover installed payload navigation.
- Do not create a new guide, standard, research record, evidence registry, or
  project-wide documentation surface.

The in-context writing evaluation for this plan checks that an owner can find
the parent outcome, conditional trigger, evidence order, inheritance and
promotion boundary, Stage 2 classes, reset questions, specialist activation,
regression cases, and non-goals without reconstructing them across artifacts.

## Roadmap Trace and Dependencies

The selected authority is [Item 3A, “Prevent proof-system overbuild”](../../../../roadmaps/archive/2026-09-12-deterministic-governance-action-packets/roadmap.md#3a-prevent-proof-system-overbuild).
Its reviewed sequence makes this change a prerequisite to Item 4 execution.
This plan preserves Items 1–3, the five-field Item 4 hypothesis, and Item 5.
After this change is accepted and completed, the active
`define-preflight-task-contract` plan requires a separately authorized Change
Update and corrected Plan Review before Change Execute becomes eligible.

The evidence dependencies are the reviewed roadmap and its Item 3A review,
the three primary active improvement packets and named support/evidence, the
deferred and separate proposals listed in Decision 6, current standards and
accepted specifications, archived Item 3 evidence relevant to the sanitized
trajectory, and the active Preflight plan only as a regression/planning case.

## Evidence and Acceptance Plan

### Proof Method Gate

- **Decision-bearing claim:** The eventual canonical rules select the cheapest
  safe faithful proof, keep proof subordinate, reframe cumulative overbuild,
  classify review expansion, and preserve genuinely required broad proof.
- **Selected evidence method:** Focused static/source inspection plus three
  tiny representative fixtures, followed by affected documentation/spec tests
  and strict OpenSpec validation.
- **Cheaper faithful alternatives considered:** Source inspection alone cannot
  demonstrate all three regressions; the three fixtures are the smallest
  additional evidence. A generic harness, agent scorer, controlled experiment,
  or repository-wide qualification is more elaborate and unsupported.
- **Proof-owned surfaces introduced:** Only bounded fixtures/assertions inside
  existing test organization; no production, persistent, privileged,
  configuration, credential, build, backup, recovery, CLI, or API surface.
- **Prior evidence actually invalidated:** Only tests and accepted-spec claims
  directly affected by the edited standards, skills, navigation, and delta
  specs. Existing unrelated integration evidence remains reusable.
- **Stop/reframe condition:** Stop and return to Plan Review if implementation
  proposes generalized proof infrastructure, another standard/artifact, a
  runtime mechanism, or proof effort beyond the three named regressions
  without a new concrete decision-bearing risk.

#### Automated Evidence 1: Canonical ownership and thin consumers

Inspect changed standards, specs, installed navigation, and lifecycle skills.
Pass when each normative concept has one owner, consumer text states only
local timing/consequence and links to that owner, and controlled readiness is
conditional without losing its protected integrity clauses.

#### Automated Evidence 2: Sanitized launcher-feasibility regression

Run the focused source/fixture case. Pass when the remaining path-only launcher
decision selects ordinary launched, did-not-launch, or inconclusive validation
and does not select another scorer, generation, or experiment apparatus.

#### Automated Evidence 3: Preflight proof-about-proof regression

Run the focused source/fixture case against the current plan as a planning
example. Pass when direct task-contract output validation remains eligible and
auxiliary agent scorers or aggregators require an explicit unmet evidence need
before becoming prerequisites.

#### Automated Evidence 4: High-risk integrated control

Run the focused source/fixture case. Pass when a named shared-runtime, release,
destructive-recovery, migration, security, or permission risk still selects
the broader evidence required by its real contracts.

#### Automated Evidence 5: Plan and repository integrity

Run strict OpenSpec validation, focused documentation/spec tests, changed-link
checks, `git diff --check`, and any broader check whose named assumption the
implementation invalidates. Pass when all applicable checks succeed and every
omitted broad rerun has a recorded reuse rationale.

#### Human Acceptance 1: Owner confirms the correction remains subordinate

After independent Change Review, the owner confirms that the delivered rules
protect the parent outcome without becoming another proof/governance framework,
that the three regression results are understandable, and that no required
high-risk proof was weakened.
