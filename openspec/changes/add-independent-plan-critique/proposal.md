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
- Keep the reviewer advisory: it reports prioritized findings, evidence,
  suggested remedies, and a verdict, but never decides what planning changes
  are made. Put one shared feedback-assessment procedure in the standard.
  `change-initiate` and `roadmap-develop` use it internally at their normal
  review points. A direct owner-requested `plan-review` sends actionable
  findings to assessment-only `change-update`, which verifies the evidence,
  recommends dispositions and one exact correction set, and returns for owner
  approval before changing planning or delivery.
- Add `plan-review.md` as the dedicated change-planning review record when
  review runs, is requested, or remains pending. Keep `findings.md` reserved
  for post-execution review. Record a `not needed` decision concisely in an
  existing planning artifact instead of creating an empty review file.
- Make `change-update` assess actionable findings from a direct `plan-review`
  without repeating the open-ended critique, accept direct owner feedback
  through the same procedure, and preserve or invalidate the planning-review
  baseline when later corrections occur. Give Update the same proportionate
  repository inspection, research, decision, and upstream Explore resources
  used during initial planning while retaining its narrower
  outcome-preserving correction authority.
- Add `plan-review` as the direct review-only entry point for one named,
  complete Apply-ready OpenSpec plan before execution begins. Incomplete plans
  return to planning, and executing or executed changes return to their
  lifecycle workflow. A `Ready` result or non-actionable optional advice
  returns directly. Blocking, `Should fix`, or possible human-judgment
  findings—and optional advice the owner chooses to pursue—flow into
  assessment-only `change-update`. Update decides whether human judgment is
  actually required and returns its governing recommendation before any
  correction or delivery.
- Distinguish feedback from direction for complete plans and completed
  implementations. Feedback receives assessment and a recommendation;
  direction authorizes the smallest bounded correction it clearly identifies;
  ambiguous material input returns for clarification. The governing agent
  requests human judgment only when evidence and existing authority cannot
  settle a consequential choice, and it presents the decision, options,
  consequences, evidence, recommendation, and blocked effect.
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

- `plan-review`: Provide one direct review-only entry point for independently
  assessing a complete existing OpenSpec change plan and handing actionable
  findings to assessment-only Update.

### Modified Capabilities

- `change-initiation`: Add proportional independent plan-review selection,
  context isolation, durable status, and internal use of the shared
  feedback-assessment procedure before Apply readiness.
- `roadmap-development`: Add proportional independent review of consequential
  objective, architecture, scope, sequence, dependency, risk, and proof
  recommendations before owner approval.
- `change-update`: Add assessment-only handling of direct-review findings and
  owner feedback, proportionate investigation and exploration, exact
  correction recommendations, and review-baseline invalidation or focused
  re-review after authorized corrections.
- `change-review`: Distinguish assess-first feedback from correction direction,
  avoid a redundant route-selection question when owner intent is already
  clear, and apply the shared human-decision test to review recommendations.
- `governed-work`: Define the shared feedback-versus-direction interpretation
  and the governing agent's human-decision threshold.

## Impact

- Shared method:
  `.openspec-kit/standards/planning-and-exploration.md`, initially containing
  the independent-review section and linked from the standards router in
  `.openspec-kit/GOVERNANCE.md`.
- Consumer workflows: `.agents/skills/change-initiate/SKILL.md`,
  `.agents/skills/change-update/SKILL.md`, and
  `.agents/skills/roadmap-develop/SKILL.md`.
- Post-execution review: `.agents/skills/change-review/SKILL.md` and the
  completed-execution feedback rule in `.openspec-kit/GOVERNANCE.md`, with the
  matching correction-routing wording in
  `.agents/skills/change-execute/SKILL.md`.
- Direct supporting entry point: `.agents/skills/plan-review/SKILL.md`. It
  validates and reviews a complete change plan, then invokes assessment-only
  Update only when actionable feedback exists. Ordinary initiation and
  roadmap review continue applying the shared method internally rather than
  invoking the owner-facing entry point.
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
- **Expected result:** The shared standard owns review and feedback
  assessment; initiation and roadmap development retain their existing
  authority and stop boundaries; direct `plan-review` returns non-actionable
  results directly and sends actionable findings to assessment-only Update;
  incomplete, executing, and executed targets use their owning lifecycle
  routes; clear feedback and direction do not trigger redundant owner-choice
  questions; neither review nor assessment changes planning or implementation
  without applicable authority; and no new lifecycle phase, hidden controller,
  automatic roadmap mutation, or unrelated distributed surface is introduced.

#### Automated Evidence 3: Representative plans receive the intended review, record, and invalidation behavior

- **Check:** Apply the documented classification rules to focused
  representative packets covering simple reversible change and roadmap work,
  borderline planning work, a consequential cross-boundary change, and a
  roadmap with important architecture, scope, dependency, sequencing, and
  proof decisions; exercise direct `plan-review` with actionable and
  non-actionable results, owner feedback before and after review, and an
  approved-plan correction through `change-update`.
- **Expected result:** Simple work is `not needed`, borderline work is
  `recommended` with reasons, and consequential change and roadmap work is
  `required`; count or document length alone determines no result;
  `plan-review.md` is used only for an actual, requested, pending, declined, or
  waived change-plan review; direct review refuses incomplete, executing, and
  executed targets; non-actionable results avoid unnecessary Update;
  actionable feedback receives one assessment-only Update pass before owner
  approval; feedback, direction, and ambiguous material input take distinct
  routes; human judgment is requested only after the governing-agent test; and
  only materially invalidated surfaces receive fresh review.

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
  request review without first choosing a planning workflow, distinguish the
  reviewer's suggested remedy from Update's governing recommendation, decide
  whether any exact correction should change the plan or delivery, and
  identify what limitations remain without a review request being mistaken
  for correction authority. The owner can also give clear feedback or
  correction direction without receiving a redundant route-selection
  question, and can see why a consequential item does or does not require
  human judgment.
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
