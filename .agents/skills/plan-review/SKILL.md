---
name: plan-review
description: Review one complete Apply-ready OpenSpec plan through proportional fresh or bounded review, disposition every item, and return a stable plan or exact correction boundary.
---

# Review a complete change plan

## Eligibility

- Use this skill for one complete Apply-ready plan before execution.
- Enter automatically from the first complete Change Initiate result and every
  checkpointed Change Update result. An exact owner request for an eligible
  complete plan also enters review.
- Return incomplete planning to Change Initiate and executing or delivered
  work to Change Execute or Change Review.
- Review never authorizes execution and never edits planning or delivery.

## Required inputs

- Read root `AGENTS.md`; inherit a reliable governed frame or read full
  [Governance](../../../.openspec-kit/GOVERNANCE.md) when the kernel requires
  requalification.
- Read the [review and response](../../../.openspec-kit/standards/review-and-response.md),
  [planning and exploration](../../../.openspec-kit/standards/planning-and-exploration.md),
  [operations](../../../.openspec-kit/standards/operations-and-handoffs.md),
  change-boundary, architecture, documentation, testing/evidence, roadmap, and
  applicable project standards.
- Run `openspec status --change <name> --json` and current planning validation.
  Read every complete plan artifact, roadmap trace or standalone status,
  `plan-review.md`, applicable accepted specs, dependencies, history, active
  overlap, and the checkpoint or mutation-return packet.
- Load `.openspec-kit/config/isolated-agent-profiles.json` and validate the
  selected profile and harness mapping before entering fresh Plan Review.

## Authority gate

- **Entry:** One complete pre-execution plan and frozen checkpoint are named.
- **Pass:** The plan is complete and Apply-ready; target, mode, roadmap trace,
  evidence dependencies, review record paths, overlap, and checkpoint are
  trustworthy; and automatic handoff or exact owner request authorizes review.
- **Return:** Send missing first-plan artifacts to Change Initiate, planning
  mutation to Change Update, strategy to Roadmap Develop, and implementation
  or delivery to its current owner.
- **Mutations while unresolved:** None.
- **Stop:** Do not enter review or write `plan-review.md` before the gate
  passes.

When it passes, emit the Governance declaration with `Phase: review`,
lifecycle position `complete plan under review`, review-only authority, exact
target and roadmap item, record path, and trusted checkpoint.

## Select mode, rigor, and complete Stage 1

1. Select fresh mode for the first complete plan or an objectively new plan
   generation. A new generation requires invalidation of the core outcome,
   principal requirements, architecture or authority model, major risk, or
   proof strategy. File count, wording, terminology, formatting, record
   placement, and permission cleanup are insufficient. Select bounded main-
   context mode only after verifying a reliable `bounded episode continuation`
   return; requalify an unbounded return.
2. Calibrate and record Verification, Focused challenge, Deep challenge, or
   Adversarial premise review from scope, risk, complexity, uncertainty,
   reversibility, invalidated claims, and credible alternative value.
3. Record `(top-level session, Plan Review, change plan, generation)`. For
   fresh mode, select `independent-review`. Under Codex request `gpt-5.6-sol`
   with medium reasoning, or high reasoning for Deep, Adversarial, or
   equivalent high-risk review. Run Plan Review itself as the one context-
   isolated lifecycle-review owner. It owns both stages, `plan-review.md`, and
   safe episode checkpointing, launches no nested reviewer, and terminates
   after one consolidated packet. If isolation is unavailable, return the
   same packet for manual Plan Review in a fresh task unless an exact override
   waives it.
4. At Adversarial rigor, optionally compose `openspec-explore` only through
   the narrow read-only procedure in the planning standard. Explore receives
   no authoring conversation, creates no artifact, implements nothing,
   performs no auto-capture, and returns advisory input only.
5. Receive human input and review-workflow findings in Stage 1. Preserve each source,
   stable label, claim, evidence, confidence or limitation, remedy, and
   affected surface. Verify, Explore, and fresh readers never write records.

## Complete Stage 2 and route corrections

1. Apply the shared complete impact assessment and disposition to every item.
2. Record one governing recommendation, disposition, correction class,
   affected-surface set, authority result, and lifecycle route separately from
   reviewer advice.
3. Complete Stage 1 before returning one consolidated correction packet. The
   fresh isolated invocation then terminates and cannot be resumed or followed
   up. A manual review request alone supplies no mutation authority.
4. The presiding main-agent context routes an exact correction to Change
   Update only when existing qualified planning authority covers it. Finalize
   the predecessor episode first; Change Update opens a linked `update:`
   successor and returns its base, tree, affected surfaces, claims, and
   identity. The main agent verifies that return and performs bounded review
   without dispatching a reviewer.
5. Permit one further correction batch only for a defect newly introduced or
   exposed by the consolidated batch. Another blocking cycle stops. A new
   plan generation returns a frozen packet for a new top-level session even
   when its own fresh allowance is unused.
6. Before stable return, assess every planned Automated Evidence and Human
   Acceptance label. Preview what execution must prove and what the owner must
   later observe or decide, explain why each human gate remains, and invite
   feedback or questions. Never record the preview as acceptance.

## Permitted writes

- Write only `openspec/changes/<change>/plan-review.md` and perform safe
  episode checkpointing under the exact
  `review-record-and-checkpoint-only` permission.
- Preserve all prior episodes, stable labels, decisions, corrections, and
  limitations.
- Do not edit planning, implementation, roadmap strategy, accepted specs,
  evidence results, or acceptance; do not execute, complete, archive, push,
  or publish.

## Validation and evidence

- Verify packet identity, mode, rigor reasons, profile validity, requested and
  actual configuration when known, fallback, sources, every Stage 2 result,
  correction identity, planned proof, acceptance preview, and limitations.
- Re-read the stable result against the proposal, deltas, design, tasks,
  roadmap trace, applicable standards, and active-work evidence.
- Run strict OpenSpec validation, focused link and structure checks, and
  `git diff --check`.

## Checkpoint

- Apply the operations standard's episode-atomic checkpoint. Fold the review
  record and any authorized same-owner bounded correction into the existing
  safe unpublished mutation-owner tip; do not create an intermediate record-
  only commit.
- Before amendment verify expected `HEAD`, tree and parent, no publication ref
  or dependent commit, exact path scope, reliable base and dependencies,
  focused validation, and `git diff --check`. Preserve the mutation owner's
  prefix and message. If any condition fails, finalize or stop without
  rewriting history.
- Report episode id, target generation, session label, immutable base, final
  tree and commit, predecessor/successor links, mode, rigor, configuration,
  result, limitations, and unrelated dirt. A manual record-only review may use
  one `review:` episode commit.

## Stop and next action

- Return only when the plan is stable, one exact correction or owner decision
  remains, or a concrete blocker prevents review.
- A stable plan still requires a separately qualified owner invocation of
  `change-execute <change>`; review supplies no execution authority.
- Do not invoke execution, delivery review, completion, archive, successor
  work, push, or publication. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
