## Why

`change-initiate` and `roadmap-develop` currently rely on their governing
agent's own quality review before owner approval. That review is necessary,
but consequential plans and strategic recommendations can benefit from a
second agent that sees only the completed planning result and relevant
repository evidence, while simple reversible work should not pay that cost.

This is a standalone, change-driven improvement. It is not part of the active
installation roadmap. It will be implemented first so its first real
owner-visible use can independently review the pending
`add-toolkit-installation` plan before that change executes.

**Roadmap:** None — change-driven.

## What Changes

- Add a shared planning-and-exploration standard with a separate section for
  independent review that classifies review as required, recommended, or not
  needed from observable consequences, reversibility, uncertainty,
  architecture, boundaries, strategic commitment, risk, and proof rather than
  file or task count alone. The later
  `strengthen-project-exploration` change will add the separate exploration
  section without changing this review method's timing or authority.
- Make `change-initiate` apply the shared method to a completed OpenSpec plan
  before declaring it ready for execution.
- Make `roadmap-develop` apply the shared method to a completed strategic
  recommendation before requesting owner approval, especially when important
  architecture, elevated risk, significant complexity or scope, costly
  sequencing, multiple credible strategies, or material evidence gaps are
  present.
- When review is required, or recommended and isolation is available, give one
  context-isolated, read-only reviewer the completed change plan or roadmap
  recommendation, applicable requirements and standards, and focused
  repository evidence, but not the planning conversation or the planner's
  private reasoning.
- Prefer a reviewer more capable than the planner. For Codex, recommend
  `gpt-5.6-sol` with medium reasoning as the minimum useful configuration and
  high reasoning for highly complex, cross-boundary, high-risk, or
  weak-evidence work; use an equivalent advanced reviewer elsewhere and
  disclose unavailable model control.
- Require the reviewer to assess outcome and requirement coverage,
  architecture and boundaries, objective and scope fit, unnecessary
  complexity, assumptions, compatibility, failure and recovery behavior,
  validation and acceptance, sequencing, dependencies, conflicts,
  parallelization, proof, and rollback. It must challenge the selected design
  with credible alternatives and inspect relevant existing code, framework
  facilities, packages, libraries, services, and build-versus-reuse choices.
- Keep planning ownership with the invoking workflow: the reviewer reports
  prioritized findings and a verdict, while `change-initiate` or
  `roadmap-develop` decides dispositions, reconciles accepted findings, and
  repeats its normal quality gate. When a finding exposes a consequential
  choice that evidence and existing authority cannot settle, require the
  governing workflow to present the decision, options, trade-offs,
  recommendation, and readiness effect to the owner before disposition.
- Add `plan-review.md` as the dedicated change-planning review record when
  review runs, is requested, or remains pending. Keep `findings.md` reserved
  for post-execution review. Record a `not needed` decision concisely in an
  existing planning artifact instead of creating an empty review file.
- Make `change-update` preserve or invalidate that planning-review baseline
  when approved-plan corrections occur during execution or review, and allow
  an owner to request an assessment-only independent review of an existing
  approved plan before choosing any correction.
- Add `plan-review` as a thin supporting skill for directly requesting review
  of one named existing OpenSpec change. It qualifies the plan state and
  composes `change-initiate`, assessment-only `change-update`, or the current
  governing phase without owning a lifecycle phase, review method,
  disposition, planning edit, or implementation. A direct invocation carries
  review-only authority into the selected workflow: after recording the
  advisory result, that workflow always returns the findings and asks the
  owner whether to leave the plan unchanged, investigate further, correct the
  plan only, or authorize a bounded correction-and-delivery sequence.
- Define one shared review procedure with two transports. When the host can
  launch an isolated subagent, the governing workflow exchanges the input and
  output packets directly. When it cannot and review is required, or the owner
  accepts a recommended manual review, the workflow preserves resumable state
  and the owner carries the same input packet to a fresh prompt-driven,
  read-only reviewer and returns the same structured output. A recommended
  review may instead be declined. The governing workflow handles either
  output identically. Self-review may be advisory but cannot satisfy
  independent review. Existing owner-override rules remain the only route to
  waive required review.
- Preserve a fast path for simple, reversible, established-pattern plan or
  roadmap work with direct proof and no consequential architecture,
  permission, data, external, operational, strategic, or sequencing risk.
  Retain `recommended` when review's expected material benefit exceeds its
  cost but residual risk is bounded and proceeding without review remains
  reasonable.

## Capabilities

### New Capabilities

- `plan-review`: Provide one direct, state-aware entry point for manually
  requesting independent review of an existing OpenSpec change plan while
  preserving the owning planning workflow and shared review method.

### Modified Capabilities

- `change-initiation`: Add proportional independent plan-review selection,
  context isolation, finding reconciliation, durable status, and a truthful
  manual input/output packet fallback when an isolated reviewer is
  unavailable.
- `roadmap-development`: Add proportional independent review of consequential
  objective, architecture, scope, sequence, dependency, risk, and proof
  recommendations before owner approval.
- `change-update`: Add assessment-only owner-requested plan review and
  review-baseline invalidation or focused re-review when later plan
  corrections materially change an independently reviewed surface.

## Impact

- Shared method:
  `.openspec-kit/standards/planning-and-exploration.md`, initially containing
  the independent-review section and linked from the standards router in
  `.openspec-kit/GOVERNANCE.md`.
- Consumer workflows: `.agents/skills/change-initiate/SKILL.md`,
  `.agents/skills/change-update/SKILL.md`, and
  `.agents/skills/roadmap-develop/SKILL.md`.
- Direct supporting entry point: `.agents/skills/plan-review/SKILL.md`. The
  three consumer workflows continue applying the shared standard directly;
  they do not invoke this entry point as a nested workflow. When this entry
  point selects initiation, Update, or a current governing phase, its
  review-only authority and mandatory owner handoff override that workflow's
  ordinary reconciliation or continuation authority for this invocation.
- Accepted contracts: `openspec/specs/change-initiation/spec.md`,
  `openspec/specs/change-update/spec.md`, and
  `openspec/specs/roadmap-development/spec.md`, plus the new `plan-review`
  capability.
- Human orientation will receive one small owner-facing update in
  `.openspec-kit/README.md`. The supporting entry point is not a lifecycle
  phase or a second owner of the review method.
- The implementation must compose the host's existing subagent capability
  when available and use the shared input/output packet protocol when it is
  not.
  It must not add an orchestration controller, hidden session state, a new
  lifecycle phase, or a fixed review-loop count.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: The change remains a valid, apply-ready OpenSpec plan

- **Check:** Run `openspec validate add-independent-plan-critique --strict`.
- **Expected result:** Strict validation passes with coherent proposal,
  requirements, design, tasks, and evidence obligations.

#### Automated Evidence 2: The shared method preserves workflow and distribution boundaries

- **Check:** Inspect the exact implementation diff, run focused repository
  link and distribution-boundary checks, and run `git diff --check`.
- **Expected result:** The shared standard owns the common method; initiation
  and roadmap development retain their existing authority and stop
  boundaries; `plan-review` only qualifies and composes the owning workflow;
  a direct invocation never changes the plan or implementation before a new
  exact owner choice; and no new lifecycle phase, hidden controller,
  automatic roadmap mutation, or unrelated distributed surface is introduced.

#### Automated Evidence 3: Representative plans receive the intended review, record, and invalidation behavior

- **Check:** Apply the documented classification rules to focused
  representative packets covering simple reversible change and roadmap work,
  borderline planning work, a consequential cross-boundary change, and a
  roadmap with important architecture, scope, dependency, sequencing, and
  proof decisions; exercise direct `plan-review` routing for pending and
  approved changes, owner feedback before and after review, and an
  approved-plan correction through `change-update`.
- **Expected result:** Simple work is `not needed`, borderline work is
  `recommended` with reasons, and consequential change and roadmap work is
  `required`; count or document length alone determines no result;
  `plan-review.md` is used only for an actual, requested, pending, declined, or
  waived change-plan review; direct pending, approved, and retained-parent
  review routes all stop for an owner choice before correction; and only
  materially invalidated surfaces receive fresh review.

### Human Acceptance

#### Human Acceptance 1: Proportional review improves change and roadmap confidence without burdening simple work

- **Observation or decision:** Review the delivered classification, bounded
  packet, model selection, alternative-design analysis, finding format, and
  recorded dispositions; exercise or inspect direct `plan-review` routing;
  and review a real independent assessment of
  `add-toolkit-installation` plus one roadmap use, then decide whether the
  shared method adds useful challenge without turning small maintenance or
  clear roadmap updates into ceremony.
- **Expected result:** The owner can understand why review ran or was skipped,
  request review without first choosing the owning planning workflow,
  understand what the independent reviewer found, decide whether any finding
  should change the plan or delivery, and identify what limitations remain
  without a review request being mistaken for correction authority.
- **Timing:** After independent review

#### Human Acceptance 2: Missing subagent support produces an honest manual review handoff

- **Observation or decision:** Review or exercise the no-isolated-reviewer
  branches, exact copyable input packets, and returned output packets.
- **Expected result:** Initiation durably checkpoints its plan as
  review-pending; roadmap development returns a self-contained packet without
  writing an unapproved recommendation; the fresh reviewer stays prompt-driven
  and read-only; self-review is not mislabeled independent; and the governing
  workflow can verify and persist the returned output without hidden state.
- **Timing:** After independent review
