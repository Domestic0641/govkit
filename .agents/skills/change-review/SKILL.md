---
name: change-review
description: Independently verify one completed OpenSpec change against its plan, applicable standards, evidence, and acceptance needs without editing planning or implementation.
---

# Review a change

Use this skill only after `change-execute` has completed and checkpointed one
change. Review is a fresh independent action. It may write only review-owned
findings when needed, review and acceptance entries in `evidence.md`, concise
task notes that record those results, and its exact checkpoint. It never edits
approved planning or implementation.

The installed `openspec-verify-change` skill owns completeness, correctness,
and coherence assessment. This skill adds independent qualification,
applicable standards, durable finding classification, correction routing,
human-acceptance readiness, checkpoint, and handoff.

## Check the target

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, and the
   [architecture](../../../.openspec-kit/standards/architecture-and-design.md),
   [coding](../../../.openspec-kit/standards/coding.md),
   [testing/evidence](../../../.openspec-kit/standards/testing-and-evidence.md),
   [documentation](../../../.openspec-kit/standards/documentation.md),
   [documentation map](../../../.openspec-kit/standards/documentation-map.md),
   [change-boundary](../../../.openspec-kit/standards/change-boundaries.md),
   and [operations](../../../.openspec-kit/standards/operations-and-handoffs.md)
   standards plus applicable project-owned rules.
2. Name exactly one change. Run `openspec status --change <name> --json` and
   `openspec instructions apply --change <name> --json`; read every reported
   context file.
3. Reconstruct the approved plan and roadmap trace, completed tasks and
   implementation, execution evidence and limitations, existing findings,
   execution checkpoint, current Git scope, the proposal's stable automated
   evidence and human-acceptance IDs, and exact review-owned paths.
4. If required execution work is incomplete or the execution checkpoint is unsafe,
   redirect to `change-execute` without pretending to review a complete result.
   Repository status alone never activates review.
5. When eligible, emit the governance state block with `Phase: review`,
   the exact owner invocation, mode, selected change and roadmap item,
   review-only paths, and starting checkpoint.

Review inherits no implementation or planning mutation authority.

## Compose upstream Verify

Invoke or follow the installed `openspec-verify-change` skill for the selected
change. Use its completeness, correctness, and coherence assessment rather
than recreating the task, requirement, scenario, or design heuristics.

Then assess the broader governed delivery contract:

- roadmap and proposal outcome fidelity;
- every requirement and scenario;
- architecture, upstream composition, and removable complexity;
- coding and project conventions;
- failure, safety, permission, and operational behavior;
- documentation accuracy, ownership, links, and communication quality;
- validation strength, real-use evidence, and limitations;
- findings, acceptance readiness, and Git scope; and
- every other applicable mandatory standard.

Distinguish a material violation or proof gap from optional preference.
Preference alone is not blocking.

## Audit the documentation result

Independently compare every approved documentation-plan entry with the
delivered implementation, documents containing the complete explanations,
affected links and copies, and
execution evidence. Apply the [documentation
standard](../../../.openspec-kit/standards/documentation.md), [default
map](../../../.openspec-kit/standards/documentation-map.md), and applicable
project index or map.

Assess completeness, factual and behavioral accuracy, currency, placement,
audience need, organization, progressive disclosure, document relationships,
clarity, effectiveness, concision, link integrity, unnecessary or conflicting
repetition, and the truth of `NONE` entries and deferrals.

For each new or materially rewritten instruction, apply the standard's
[editorial rubric](../../../.openspec-kit/standards/documentation.md#check-the-writing-as-a-new-reader)
to the actual passage. Record:

- the passage and intended reader;
- whether its purpose, actor, action, and next step are clear;
- whether every necessary specialized term is explained; and
- whether the passage links to shared rules instead of copying them.

For substantively new or rewritten documentation, verify the delivered
passages and execution's fresh-reader evidence. Do not delegate another reader;
execution has already supplied that signal. Review remains responsible for
its own independent judgment against the plan, standards, repository facts,
and actual passages.

Named qualities alone are not evidence. Include the observations that support
the pass or finding.

Record actionable documentation defects as findings and use the existing
correction contract. Review does not edit planning, implementation, or
documentation, and it does not silently add or remove a planned documentation
claim.

## Record and route findings

Apply governance's
[feedback-versus-direction
rule](../../../.openspec-kit/GOVERNANCE.md#distinguish-feedback-from-direction)
before entering review. Owner input that asks for assessment is review
feedback. Clear correction direction belongs to the smallest authorized
remediation route without a redundant assess-versus-implement question.
Clarify ambiguous material input before planning or implementation changes.

Record each material supplied feedback item and each additional actionable
finding in `findings.md` using the operations standard's readable sections.
Use the full stable `Feedback Item <number>` label for supplied feedback and
`Review Finding <number>` for an additional review defect. Include source and
checkpoint, affected requirement, standard, or path, evidence and assessment,
effect, disposition and correction route, status, and final result. Link the
record from `evidence.md`. Blocking findings prevent a pass. Review itself does
not fix findings, and it does not create an empty findings file when no
material item exists.

When the owner asks for assessment after completed execution, use the complete
independent-review baseline. Treat every supplied Feedback Item as explicit
focus without narrowing that baseline, assess it against the plan,
implementation, standards, tests, and evidence, and record a disposition and
recommendation. Remain read-only and stop without Update or remediation.

A reviewer label or owner concern does not by itself establish human judgment.
After focused investigation, use `needs owner decision` only when evidence,
applicable requirements and standards, and existing owner decisions do not
determine one authorized response and the remaining choice can materially
affect the outcome, scope, architecture, behavior, permissions, risk
treatment, external effects, proof, acceptance, or another consequential
boundary. Do not transfer a resolvable fact, rule-determined correction, or
already-authorized action to the owner.

For each needed owner decision, state the exact decision, credible options,
material consequences, evidence and uncertainty, the governing agent's
recommendation and reason, and what remains blocked without an answer.

When direct remediation follows a completed full review, use that review as
the baseline for a fresh independent re-check of only the remediated items and
the requirements, paths, risks, tests, or evidence invalidated by the
correction. Preserve the passing result for the unchanged surface; expand the
re-check only when the correction has wider effects.

Consolidate related findings into the smallest route:

- implementation-only remediation against an adequate plan;
- embedded `change-update` for important planning defects;
- one combined correction when both are required;
- `roadmap-develop` for strategy; or
- a separate change for an independent outcome.

When correction preserves the approved result, stays within the listed files
or directly related rules, and adds no important effect or risk, use the
existing approval for the implementation correction, plan updates needed to
describe it accurately, and affected evidence. Present one exact approval
request only when the change-boundary standard says a new decision is
required. Every correction returns for fresh independent review unless the
owner explicitly waives that check; the remediating context and its validation
do not certify their own result.

## Assess acceptance and return

After review passes, begin with the proposal's stable human-acceptance IDs and
apply the testing/evidence standard to select only the owner-visible claims and
important risks that automation and independent review cannot establish.
Internal or documentation-only work may need an evidence summary and
satisfaction decision rather than a ceremonial hands-on sequence.

Review may refine how an observation is performed but may not silently add or
remove a planned claim. Route a material claim change through
`change-update`. Preserve earlier observations only when later changes leave
the claim, behavior, evidence, risk, and owner-visible consequence unchanged.

Start by presenting one concise combined overview of every remaining ID. For
each ID, include its claim, requested observation or decision, high-level
relevant evidence, expected result, and safe alternatives. Invite the owner to
provide every result together or request a guided walkthrough. Do not require a
route-selection turn before showing this useful context.

For a guided walkthrough, bring each requirement's claim, relevant artifact
evidence, requested observation or decision, expected result, and safe
alternatives into the conversation before asking for its honest `passed`,
`delegated`, `not applicable`, or `waived` result. Help interpret and record
the response before advancing. Do not require the owner to open the proposal,
evidence, or other artifacts merely to understand the requirement.

For a combined response, accept the owner's results directly from the initial
overview or provide more detail when requested. After every requirement has a
result, ask for overall satisfaction and whether completion should proceed;
the combined route may include those decisions in the same question.

Record returned results in `evidence.md`; do not create `acceptance.md`, infer
acceptance, or describe a waiver as a pass.

Review every review-owned diff, run applicable focused checks and
`git diff --check`, and use the operations standard for its exact-path local
checkpoint and handoff. Record the reviewed commit and overall result in
`evidence.md`, link any findings, and report the Verify result, standards
assessment, findings and dispositions, limitations, acceptance readiness,
commit SHA, and remaining unrelated dirt. New review checkpoints use `review:`
followed by a target-bearing summary.

Use the canonical governance footer. End without editing planning or
implementation, recording acceptance on the owner's behalf, invoking
completion, archiving, changing a roadmap, pushing, or publishing.
