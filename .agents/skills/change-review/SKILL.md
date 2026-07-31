---
name: change-review
description: Independently verify one completed OpenSpec change against its plan, applicable standards, evidence, and acceptance needs without editing planning or implementation.
---

# Review a change

## Eligibility

- Use this skill only after Change Execute has completed and checkpointed one
  change.
- Review is a fresh independent action. It verifies delivery and prepares
  owner acceptance without editing planning, implementation, or delivered
  documentation.
- Return incomplete or unsafe execution to Change Execute. Repository status
  alone never activates review.

## Required inputs

- Read root `AGENTS.md`. When its managed kernel permits frame reuse, inherit
  the complete reliable frame without rereading
  [Governance](../../../.openspec-kit/GOVERNANCE.md); otherwise read that
  contract. If an input below contradicts the inherited frame, stop and read
  Governance before requalification or mutation.
- Read the architecture, coding, testing/evidence, documentation,
  documentation-map, change-boundary, operations, and applicable project
  standards.
- Run `openspec status --change <name> --json` and
  `openspec instructions apply --change <name> --json`; read every reported
  context file.
- Reconstruct the approved plan and roadmap trace, completed tasks and
  delivery, execution evidence and limitations, findings, execution
  checkpoint, current Git scope, stable evidence and acceptance labels, and
  exact review-owned paths.
- Compose the installed `openspec-verify-change` skill for completeness,
  correctness, and coherence assessment.

## Authority gate

- **Entry:** One completed execution checkpoint is named for fresh review.
- **Pass:** All execution work is complete, the checkpoint and delivery scope
  are trustworthy, evidence dependencies are current, review paths are
  separable, and exact owner invocation authorizes review.
- **Return:** Send incomplete, changed, ambiguous, or unsafe delivery to Change
  Execute or the applicable owner.
- **Mutations while unresolved:** None.
- **Stop:** Do not enter review or write review records before the gate passes.

When it passes, emit the Governance declaration with `Phase: review`,
`Lifecycle position / gate: completed execution at Change Review`, exact
invocation, mode, change and roadmap item, review-only paths, and checkpoint.
Review inherits no planning or implementation authority.

## Procedure

1. Follow upstream Verify for plan-task completeness, requirement correctness,
   and design coherence.
2. Independently assess roadmap and proposal fidelity; every requirement and
   scenario; architecture and upstream composition; removable complexity;
   coding and project rules; failure, safety, permission, and operations;
   documentation; validation; real-use evidence; acceptance readiness; Git
   scope; and other applicable mandatory standards.
3. Audit every documentation-plan entry against delivered behavior, owning
   documents, links and copies, and execution evidence. Apply all three
   documentation lenses and the editorial rubric to actual rewritten passages.
4. Verify execution's fresh-reader evidence for substantive writing. Do not
   delegate another reader; review supplies its own independent judgment.
5. Distinguish material defects and proof gaps from optional preference.
6. Record and route findings through the gate below.
7. After review passes, present one concise overview of each remaining Human
   Acceptance label with its claim, evidence, requested observation or
   decision, expected result, and safe alternatives. Accept a combined owner
   response or guide the owner item by item.

## Permitted writes

- Write only review-owned `findings.md` entries when needed, review and
  acceptance entries in `evidence.md`, concise task evidence notes when
  applicable, and the exact review checkpoint.
- Do not create an empty findings file.
- Never edit the approved plan, implementation, delivered documentation,
  accepted specifications, roadmap, or archive.
- Never infer or record acceptance on the owner's behalf.

## Review and correction gate

- **Entry:** Independent assessment or material owner Feedback identifies a
  possible defect, proof gap, or correction.
- **Pass:** No blocking finding remains and the delivered result is supported
  by the plan, standards, and evidence.
- **Return:** Route implementation-only within-plan correction to Change
  Execute; every planning correction through Change Update and then Change
  Execute when delivery changes; strategy to Roadmap Develop; and an
  independent outcome to a separate change.
- **Mutations while unresolved:** Review records findings, dispositions, and
  evidence only. Planning and delivery remain read-only.
- **Stop:** Stop at every blocking finding, unresolved owner decision, or
  required remediation. Review never fixes or certifies a correction.

Apply the shared
[feedback and correction rules](../../../.openspec-kit/standards/feedback-and-corrections.md).
Preserve full stable Feedback Item and Review Finding labels with source,
checkpoint, affected requirement or path, evidence, effect, disposition,
route, status, and result. Review findings never cause Update to launch
another independent reviewer. A separately invoked Change Review after
remediation is a new lifecycle action.

## Validation and evidence

- Record upstream Verify result, standards assessment, documentation
  observations, findings and dispositions, review checkpoint, limitations,
  and acceptance readiness in `evidence.md`.
- Human Acceptance results must be `passed`, `delegated`, `not applicable`, or
  `waived` with the required source, reason, instruction, and limitation.
- Review every review-owned diff, run focused checks and `git diff --check`,
  and preserve stable proposal labels.

## Checkpoint

- Apply the operations standard's exact-path checkpoint.
- Use `review:` followed by a target-bearing summary.
- Report the reviewed commit, result, findings, acceptance status, commit SHA,
  limitations, and remaining unrelated dirt.

## Stop and next action

- If review passes but acceptance remains, the next action is the named owner
  acceptance decision within this review gate.
- After passing review and complete explicit acceptance, the one eligible next
  action is separately invoked `change-complete <change>`.
- Do not edit delivery, invoke remediation or completion, archive, mutate a
  roadmap, push, or publish. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
