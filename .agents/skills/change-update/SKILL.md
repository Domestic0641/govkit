---
name: change-update
description: Assess input about one complete OpenSpec plan or apply one authorized planning correction, returning every plan mutation automatically to Plan Review.
---

# Update a complete change plan

## Eligibility

- Use this skill for assessment or authorized correction of one existing
  complete plan before or after execution begins.
- Use Change Initiate while required first-plan artifacts are incomplete.
- Update may be standalone or embedded in planning, execution, or review. An
  embedded Update retains its parent phase and authority.
- Update edits no implementation, grants no delivery authority, launches no
  reviewer, and certifies no correction.

## Required inputs

- Read root `AGENTS.md`; inherit a reliable frame or read full Governance when
  required.
- Read the change-boundary,
  [review-and-response](../../../.openspec-kit/standards/review-and-response.md),
  operations, architecture, documentation, testing/evidence, roadmap, and
  applicable project standards.
- Run `openspec status --change <name> --json`; read the complete plan,
  roadmap trace, relevant delivery, support records, evidence, checkpoints,
  active overlap, and parent return boundary.
- Use `plan-review.md` before execution and `findings.md` plus `evidence.md`
  after it begins.
- Compose installed `openspec-update-change` for artifact discovery,
  instructions, dependencies, and coherent revision.

## Authority gate

- **Entry:** Input concerns one complete plan and may need assessment or
  correction.
- **Pass:** Target, parent, protected meaning, correction class, roadmap fit,
  exact affected surfaces, paths, overlap, safety, authority, and return are
  qualified.
- **Return:** Send incomplete planning to Change Initiate, strategy to Roadmap
  Develop, an independent outcome to a separate change, Feedback without
  mutation authority to recommendation, and consequential choice to the
  owner.
- **Mutations while unresolved:** Read-only assessment only.
- **Stop:** Do not mutate until authority covers the exact reconciled result.

Standalone mutation reports `Phase: update`; embedded mutation reports its
parent phase and subordinate Update activity in the Governance declaration.

## Procedure

1. Apply the shared Stage 2 impact assessment and classify no change, bounded
   correction, material plan change, strategic change, or independent outcome.
2. Record the governing recommendation and disposition separately from human
   or agent advice. State whether intended result changes and name the exact
   affected-surface set.
3. A read-only no-change or implementation-only assessment returns its
   recommendation without a correction checkpoint or Plan Review trigger.
4. For authorized plan correction, follow upstream Update and reconcile every
   affected proposal, requirement, design, task, documentation, evidence,
   acceptance, dependency, risk, record, and roadmap-trace surface.
5. Preserve stable labels and unaffected decisions. Stop if reconciliation
   exposes an unapproved choice, effect, risk, outcome, path, or strategy.
6. Validate every plan mutation. When Update owns the current episode, create
   or amend its safe unpublished `update:` provisional tip. When called from
   another lifecycle owner, require that predecessor to finalize first, open a
   linked successor episode, then return it automatically to Plan Review.
   Execution may resume only after Plan Review returns a stable plan and
   applicable execution authority remains.

## Permitted writes

- Edit only existing planning artifacts and lifecycle-appropriate
  `plan-review.md`, `findings.md`, and `evidence.md` records in the qualified
  affected-surface set.
- Upstream Update owns artifact mechanics; this wrapper owns authority,
  lifecycle identity, standards, records, validation, checkpoint, and return.
- Do not create missing schema artifacts, edit implementation, mutate roadmap
  strategy, review, accept, complete, archive, push, or publish.

## Correction return

Every plan mutation return contains:

- immutable episode base, current unpublished provisional tree, prior plan and
  review checkpoints, and predecessor/successor links;
- exact changed planning surfaces and directly affected context;
- invalidated and preserved proof, acceptance, dependency, risk, failure,
  recovery, security, permission, and external-effect claims;
- limitations and unresolved uncertainty; and
- `bounded episode continuation`, `new-session fresh renewal required`, or
  `unbounded - requalification required`, with reasons.

Update hands that packet automatically to Plan Review and never certifies the
identity or result. A fresh Plan Review invocation is terminal; the presiding
main-agent context performs bounded review of a reliable return without
resuming or following up with the isolated reviewer. No-change and
implementation-only assessments produce no mutation return.

## Validation and evidence

- Re-read the affected plan for outcome, protected meaning, roadmap fit,
  requirements, dependencies, documentation, validation, evidence,
  acceptance, delivery consequences, and risk.
- Run strict OpenSpec validation and focused checks over the exact affected
  surfaces.
- Record input source, disposition, authority, revisions, invalidated and
  preserved claims, identity, validation, limitations, and return condition.

## Checkpoint

- Apply the operations standard's episode-atomic explicit-path checkpoint.
- Stage only exact Update-owned paths, inspect the staged diff, and use one
  unpublished `update:` provisional tip with a target-bearing summary.
- Record episode id, target generation, session label, immutable base,
  provisional/final tree, message, and predecessor/successor links. Amend only
  while expected `HEAD` is unpublished, dependency-free, scope-clean, based on
  a reliable ancestor, and focused validation plus `git diff --check` pass.
- Fold the correction, Plan Review record, main-context bounded recheck, and
  permitted newly introduced-defect follow-up into one final Update commit.
  Report that commit, affected surfaces, identity, limitations, links, and
  unrelated dirt.

## Stop and next action

- A checkpointed plan mutation hands automatically to Plan Review. A no-change
  or implementation-only assessment returns to its parent without review.
- Update stops before implementation and self-certification.
- Never perform delivery, acceptance, completion, archive, roadmap mutation,
  push, or publication. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
