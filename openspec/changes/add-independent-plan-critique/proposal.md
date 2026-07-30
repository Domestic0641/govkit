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
  are made. The governing workflow dispositions the findings once and never
  asks another independent reviewer to review the resulting corrections.
- Separate direct and autonomous review triggers. A direct owner-requested
  `plan-review` always runs and records trigger `owner-requested`. Only
  `change-initiate` and `roadmap-develop` apply the proportional `required`,
  `recommended`, or `not needed` classification at their ordinary approval
  boundaries.
- Organize the shared review method in execution order: decide the route and,
  for autonomous review, classification; choose the reviewer and model; build
  one packet containing the complete plan, challenge instructions, and output
  contract; run automatic or manual independent review; receive findings and
  a verdict; then return them to the governing workflow.
- Define one shared feedback-and-correction procedure used before and after
  execution. Feedback asks for assessment; direction asks for correction; and
  ambiguous material input is clarified. A requested correction is then
  classified as either within the existing intended result or a substantive
  change to that intended result. The governing agent requests human judgment
  only when evidence and existing authority cannot settle a consequential
  choice.
- Use `plan-review.md` before execution to record human feedback about a
  complete plan, independent-review results, governing dispositions, owner
  decisions, and revisions. Once execution begins, record material feedback
  and findings in `findings.md` and delivery or review results in
  `evidence.md`.
- Make `change-update` the single Governance Kit editor for every complete
  plan, regardless of whether execution has begun. It invokes or follows
  `openspec-update-change` for schema-driven artifact discovery and coherent
  planning edits, while the wrapper owns lifecycle, authority, records,
  standards, validation, checkpoint, and return behavior. `change-initiate`
  remains responsible for creating the first complete plan.
- Permit `change-initiate` at most one internal independent-review round.
  Permit `change-update` at most one independent-review round, only when human
  feedback initiated that Update and no independent review was already
  supplied. Review findings never trigger recursive review. Later corrections
  receive governing assessment, validation, and truthful checkpoint recording
  without another independent review.
- Define one shared review procedure with automatic isolated review and manual
  independent review in a fresh task as transports of the same packet. The
  governing workflow verifies either output identically. Self-review may be
  advisory but cannot satisfy independence. Existing owner-override rules
  remain the only route to waive required review.
- Require every Governance Kit lifecycle wrapper to name the installed
  upstream OpenSpec workflow it composes, delegate upstream mechanics
  explicitly, and describe only the governance-specific responsibility added
  by the wrapper.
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
  findings to lifecycle-aware Change Update.

### Modified Capabilities

- `change-initiation`: Add proportional independent plan-review selection,
  context isolation, a single internal review round, durable status, and
  delegation of complete-plan revisions to Change Update.
- `roadmap-development`: Add proportional independent review of consequential
  objective, architecture, scope, sequence, dependency, risk, and proof
  recommendations before owner approval.
- `change-update`: Make one lifecycle-aware wrapper own every revision to a
  complete plan, explicitly compose upstream `openspec-update-change`, apply
  the shared intent classification and record routing, and prohibit recursive
  independent review.
- `change-review`: Assess post-execution feedback once, send
  existing-intent implementation corrections to execution, send intended-result
  changes through Change Update and then execution, and preserve all items in
  `findings.md`.
- `governed-work`: Define the shared feedback-versus-direction interpretation,
  existing-intent versus changed-intent classification, governing-agent
  human-decision threshold, and lifecycle record boundary.

## Impact

- Shared method:
  `.openspec-kit/standards/planning-and-exploration.md`, initially containing
  the independent-review section and linked from the standards router in
  `.openspec-kit/GOVERNANCE.md`.
- Consumer workflows: `.agents/skills/change-initiate/SKILL.md`,
  `.agents/skills/change-update/SKILL.md`,
  `.agents/skills/change-execute/SKILL.md`,
  `.agents/skills/change-review/SKILL.md`, and
  `.agents/skills/roadmap-develop/SKILL.md`.
- Post-execution review: `.agents/skills/change-review/SKILL.md` and the
  completed-execution feedback rule in `.openspec-kit/GOVERNANCE.md`, with the
  matching correction-routing wording in
  `.agents/skills/change-execute/SKILL.md`.
- Direct supporting entry point: `.agents/skills/plan-review/SKILL.md`. It
  validates and reviews a complete pre-execution plan, records trigger
  `owner-requested`, and sends actionable feedback to Change Update without
  starting another review.
- Upstream composition: `change-initiate` explicitly selects and delegates to
  `openspec-explore`, `openspec-propose`, `openspec-new-change`,
  `openspec-continue-change`, or `openspec-ff-change`; `change-update`
  delegates existing-artifact revision to `openspec-update-change`;
  `change-execute`, `change-review`, and `change-complete` retain their
  existing explicit Apply, Verify, Sync, and Archive composition; and
  `roadmap-develop` explicitly composes `openspec-explore`.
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
  lifecycle phase, or a recursive independent-review loop.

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
  authority and stop boundaries; direct `plan-review` always runs for an
  eligible owner-requested target and returns actionable findings to
  lifecycle-aware Change Update; every edit to a complete plan uses Change
  Update and upstream `openspec-update-change`; incomplete plans remain with
  their artifact-creation workflow; execution remains the parent when Update
  is embedded; clear feedback and direction do not trigger redundant
  owner-choice questions; neither review nor assessment changes planning or
  implementation without applicable authority; and no new lifecycle phase,
  hidden controller, automatic roadmap mutation, or unrelated distributed
  surface is introduced.

#### Automated Evidence 3: Representative plans receive the intended review, record, and lifecycle behavior

- **Check:** Apply the documented classification rules to focused
  representative packets covering simple reversible change and roadmap work,
  borderline planning work, a consequential cross-boundary change, and a
  roadmap with important architecture, scope, dependency, sequencing, and
  proof decisions; exercise direct `plan-review` with actionable and
  non-actionable results; and exercise owner feedback before execution,
  during execution, and after completed delivery.
- **Expected result:** Simple work is `not needed`, borderline work is
  `recommended` with reasons, and consequential change and roadmap work is
  `required`; count or document length alone determines no result;
  direct owner-requested review records `owner-requested` without autonomous
  risk classification; `plan-review.md` records human and independent-review
  feedback before execution, while `findings.md` and `evidence.md` own the
  record after execution begins; direct review refuses incomplete, executing,
  and executed targets; feedback, direction, and ambiguous material input
  take distinct routes; requested corrections are classified against the
  intended result; human judgment is requested only after the
  governing-agent test; every complete-plan edit uses Change Update; and no
  reviewer finding triggers another independent review.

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
  question, understand whether it preserves or changes the intended result,
  see why a consequential item does or does not require human judgment, and
  confirm that corrections do not recurse through independent reviewers.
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
