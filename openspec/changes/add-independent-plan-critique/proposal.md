## Why

`change-initiate` and `roadmap-develop` currently rely on their governing
agent's own quality review before owner approval. That review is necessary,
but consequential plans and strategic recommendations can benefit from a
second agent that sees only the completed planning result and relevant
repository evidence, while simple reversible work should not pay that cost.

This is a standalone, change-driven improvement. It is not part of the active
installation roadmap, and its execution must follow completion of
`add-toolkit-installation` because both changes can affect `change-initiate`
and the distributed workflow surface.

**Roadmap:** None — change-driven.

## What Changes

- Add a shared independent-plan-review standard that classifies review as
  required, recommended, or not needed from observable consequences,
  reversibility, uncertainty, architecture, boundaries, strategic commitment,
  risk, and proof rather than file or task count alone.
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
- Require the reviewer to assess outcome and requirement coverage,
  architecture and boundaries, objective and scope fit, unnecessary
  complexity, assumptions, compatibility, failure and recovery behavior,
  validation and acceptance, sequencing, dependencies, conflicts,
  parallelization, proof, and rollback.
- Keep planning ownership with the invoking workflow: the reviewer reports
  prioritized findings and a verdict, while `change-initiate` or
  `roadmap-develop` decides dispositions, reconciles accepted findings, and
  repeats its normal quality gate.
- Record the review classification, reviewer isolation, findings and
  dispositions, final result, and limitations in the owning plan or roadmap
  record without creating a parallel review database.
- When required isolation is unavailable, use the owning workflow's truthful
  fresh-task route: checkpoint a complete pending change plan, or return a
  self-contained roadmap recommendation packet without writing it. Self-review
  may be advisory but cannot satisfy independent review. Existing
  owner-override rules remain the only route to waive required review.
- Preserve a fast path for simple, reversible, established-pattern plan or
  roadmap work with direct proof and no consequential architecture,
  permission, data, external, operational, strategic, or sequencing risk.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-initiation`: Add proportional independent plan-review selection,
  context isolation, finding reconciliation, durable status, and a truthful
  fresh-task fallback when an isolated reviewer is unavailable.
- `roadmap-development`: Add proportional independent review of consequential
  objective, architecture, scope, sequence, dependency, risk, and proof
  recommendations before owner approval.

## Impact

- Shared method:
  `.openspec-kit/standards/independent-plan-review.md`, linked from the
  standards router in `.openspec-kit/GOVERNANCE.md`.
- Consumer workflows: `.agents/skills/change-initiate/SKILL.md` and
  `.agents/skills/roadmap-develop/SKILL.md`.
- Accepted contracts: `openspec/specs/change-initiation/spec.md` and
  `openspec/specs/roadmap-development/spec.md`.
- Human orientation will receive one concise update in
  `.openspec-kit/README.md`; no new lifecycle phase or standalone reviewer
  skill is introduced.
- The implementation must compose the host's existing subagent capability
  when available and use the owning workflow's ordinary checkpoint or
  self-contained review packet plus a fresh owner-invoked task when it is not.
  It must not add an orchestration controller, hidden session state, or a
  fixed review-loop count.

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
  boundaries; no new lifecycle phase, hidden controller, automatic roadmap
  mutation, or unrelated distributed surface is introduced.

#### Automated Evidence 3: Representative change and roadmap plans receive the intended review classification

- **Check:** Apply the documented classification rules to focused
  representative packets covering simple reversible change and roadmap work,
  borderline planning work, a consequential cross-boundary change, and a
  roadmap with important architecture, scope, dependency, sequencing, and
  proof decisions.
- **Expected result:** Simple work is `not needed`, borderline work is
  `recommended` with reasons, and consequential change and roadmap work is
  `required`; count or document length alone determines no result.

### Human Acceptance

#### Human Acceptance 1: Proportional review improves change and roadmap confidence without burdening simple work

- **Observation or decision:** Review the delivered classification, bounded
  packet, finding format, and recorded dispositions from real
  `change-initiate` and `roadmap-develop` uses, then decide whether the shared
  method adds useful challenge without turning small maintenance or clear
  roadmap updates into ceremony.
- **Expected result:** The owner can understand why review ran or was skipped,
  what the independent reviewer found, how findings changed the plan or
  recommendation, and what limitations remain.
- **Timing:** After independent review

#### Human Acceptance 2: Missing subagent support produces honest and usable workflow-specific continuations

- **Observation or decision:** Review or exercise the no-isolated-reviewer
  branches and their exact fresh-task continuation instructions.
- **Expected result:** Initiation durably checkpoints its plan as
  review-pending; roadmap development returns a self-contained packet without
  writing an unapproved recommendation; self-review is not mislabeled
  independent; and a fresh task can reconstruct the owning action without
  hidden state.
- **Timing:** After independent review
