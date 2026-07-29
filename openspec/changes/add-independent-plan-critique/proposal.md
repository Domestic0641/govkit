## Why

`change-initiate` currently relies on the planning agent's own complete-plan
review before owner approval. That review is necessary, but consequential
plans can benefit from a second agent that sees only the completed plan and
relevant repository evidence, while simple reversible changes should not pay
that cost.

This is a standalone, change-driven improvement. It is not part of the active
installation roadmap, and its execution must follow completion of
`add-toolkit-installation` because both changes can affect `change-initiate`
and the distributed workflow surface.

## What Changes

- Add a proportional decision to `change-initiate` that classifies independent
  plan critique as required, recommended, or not needed from observable risk
  and complexity rather than file count alone.
- When critique is required, or recommended and isolation is available, give
  one context-isolated, read-only reviewer the completed OpenSpec artifacts,
  applicable requirements and standards, and focused repository evidence, but
  not the planning conversation or the planner's private reasoning.
- Require the reviewer to assess outcome and requirement coverage,
  architecture and boundaries, unnecessary complexity, assumptions,
  compatibility, failure and recovery behavior, validation and acceptance,
  sequencing, dependencies, and rollback.
- Keep planning ownership with `change-initiate`: the reviewer reports
  prioritized findings and a verdict, while the governing planning agent
  decides dispositions, reconciles accepted findings, and repeats validation.
- Record the critique classification, reviewer isolation, findings and
  dispositions, final result, and limitations in the plan.
- When required isolation is unavailable, checkpoint the complete
  critique-pending plan and return an exact fresh-task continuation
  instruction. Self-review may be advisory but cannot satisfy an independent
  critique. Existing owner-override rules remain the only route to waive a
  required critique.
- Preserve a fast path for small, reversible, established-pattern changes with
  direct proof and no consequential architecture, permission, data, external,
  or operational risk.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-initiation`: Add proportional independent plan-critique selection,
  context isolation, finding reconciliation, durable status, and a truthful
  fresh-task fallback when an isolated reviewer is unavailable.

## Impact

- Primary workflow: `.agents/skills/change-initiate/SKILL.md`.
- Accepted contract:
  `openspec/specs/change-initiation/spec.md`.
- Human orientation will receive one concise update in
  `.openspec-kit/README.md`; no new lifecycle phase or standalone critic skill
  is introduced.
- The implementation must compose the host's existing subagent capability
  when available and use an ordinary checkpoint plus a fresh owner-invoked
  task when it is not. It must not add an orchestration controller, hidden
  session state, or a fixed review-loop count.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: The change remains a valid, apply-ready OpenSpec plan

- **Check:** Run `openspec validate add-independent-plan-critique --strict`.
- **Expected result:** Strict validation passes with coherent proposal,
  requirements, design, tasks, and evidence obligations.

#### Automated Evidence 2: The delivered workflow preserves its distribution and lifecycle boundaries

- **Check:** Inspect the exact implementation diff, run focused repository
  link and distribution-boundary checks, and run `git diff --check`.
- **Expected result:** Only the approved initiation contract, skill,
  orientation, tests or checks, and evidence change; no new lifecycle phase,
  hidden controller, roadmap mutation, or unrelated distributed surface is
  introduced.

#### Automated Evidence 3: Representative plans receive the intended critique classification

- **Check:** Apply the documented classification rules to focused
  representative plan packets covering a simple reversible change, a
  borderline change, and a consequential cross-boundary change.
- **Expected result:** The simple plan is classified `not needed`, the
  borderline plan is `recommended` with its reasons, and the consequential
  plan is `required`; file count alone does not determine any result.

### Human Acceptance

#### Human Acceptance 1: Proportional critique improves confidence without burdening simple work

- **Observation or decision:** Review the delivered classification,
  independent-review packet, finding format, and recorded disposition from a
  real planning use, then decide whether the workflow adds useful challenge
  without turning small maintenance into ceremony.
- **Expected result:** The owner can understand why critique ran or was
  skipped, what the independent reviewer found, how findings changed the plan,
  and what limitations remain.
- **Timing:** After independent review

#### Human Acceptance 2: Missing subagent support produces an honest and usable continuation

- **Observation or decision:** Review or exercise the no-isolated-reviewer
  branch and its exact fresh-task continuation instruction.
- **Expected result:** The plan is durably checkpointed as critique-pending,
  self-review is not mislabeled independent, and a fresh task can reconstruct
  and complete the same initiation without hidden state.
- **Timing:** After independent review
