---
name: manage-documentation
description: Improve the completeness, accuracy, organization, and effectiveness of project documentation.
---

# Manage project documentation

Use this skill to fill documentation gaps, correct inaccurate or outdated
content, improve existing writing, or make related documents easier to find
and use without changing project behavior or governed decisions.

Every request begins with a read-only assessment and recommendations. Each
coherent recommendation batch names its implementation pathway. The initial
request does not authorize edits: bounded prompt-driven changes require
approval of the exact proposed set, while durable behavior or governance
changes route to `change-initiate`.

## Discover documentation scope

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, the
   [documentation standard](../../../.openspec-kit/standards/documentation.md),
   [default map](../../../.openspec-kit/standards/documentation-map.md), and
   [operations standard](../../../.openspec-kit/standards/operations-and-handoffs.md).
   Read the project documentation index and local map when they exist.
2. Inspect the request and repository entry points read-only. Choose the
   smallest useful scope:
   - one document;
   - one topic or project feature spanning related documents; or
   - one bounded documentation area such as operations or contributor
     guidance; or
   - one named whole-repository read-only assessment.
3. Before inspecting content for a whole-repository assessment, declare:
   - the complete documentation target set and relationships;
   - excluded paths and record classes;
   - the depth of content, writing, structure, link, and relationship checks;
   - known limitations; and
   - reconciled categories or counts when the report uses them.

   When root guidance and the local map identify this OpenSpec Governance Kit
   source repository, say directly that the assessment includes:
   - source-repository maintenance documentation in root `README.md`, the
     content above the `<!-- BEGIN OPENSPEC GOVERNANCE KIT -->` marker in root
     `AGENTS.md`, and `docs/`; and
   - reusable Governance Kit documentation in `.openspec-kit/` and the
     skill directories under `.agents/skills/` that are named in
     `.openspec-kit/README.md`.

   Use `docs/README.md` to identify important entry points and
   `docs/documentation-map.md` to confirm ownership. Exclude generated
   `.codex/skills/`, OpenSpec records, and roadmaps unless the owner explicitly
   names them. Do not apply this source-repository exception to a project that
   merely has an installed kit.

   Including `.openspec-kit/` and the named kit-delivered skill directories in
   this assessment does not authorize standalone edits to them. Route any
   proposed correction to those distributable kit sources through
   `change-initiate` as governed kit-source work.
4. Keep OpenSpec specifications, active or archived changes, evidence, and
   roadmap records outside the documentation assessment, editorial review, and
   structural sweep unless the owner explicitly names them. Read the minimum
   current record needed to establish a documentation fact only as accuracy
   source material; label it that way rather than counting or reviewing it as
   documentation. Route any defect through the governed skill or process that
   owns that record.
5. For the declared scope, inspect the relevant behavior or decision, the
   document containing the complete explanation, human and agent entry points,
   related guides and references, inbound and outbound links, intentional
   summaries or copies, and relevant project-owned or installed agent skills
   with their directly linked instructions or assets.
6. Resolve the exact project-owned paths, validation, evidence dependencies,
   and checkpoint paths. Apply the operations standard's overlap check.
7. Leave installed `.openspec-kit/` content and the kit-delivered skills named
   in the installed kit README unchanged. Project-owned skills may share
   `.agents/skills/`; classify them by ownership rather than parent folder.

Every assessment is read-only. A whole-repository assessment differs only in
its declared target set, exclusions, depth, limitations, and passage-specific
coverage record; its breadth does not create edit authority.

## Assess and recommend

For each deficiency, record:

- the observed problem;
- the evidence and applicable documentation rule;
- the consequence for a reader or the documentation system;
- one or more specific recommended improvements;
- the documents and relationships those improvements affect; and
- the check that would prove the improvement.

Apply the standard's
[three-lens assessment](../../../.openspec-kit/standards/documentation.md#assess-documentation-through-three-lenses)
to the same related-document set. If the owner requests only one lens, honor
that limit while still reporting any material safety, permission, or factual
defect as a finding. Do not edit that defect; state which additional
permission or governed action would be required.

For a substantial or whole-repository assessment, add a writing-coverage
record for every document or skill claimed as deeply reviewed. Record either
an actionable finding or a concise pass observation on an actual passage.
Name the intended reader and task, purpose, actor, action, next step,
terminology, relevant document relationship, result, and limitation. A list of
qualities without passage-specific observations is not evidence that the
writing lens was applied. Turn every material style defect into the same
deficiency-specific recommendation record used for accuracy or organization
defects.

After completing those passage observations and before preparing the
recommendation report, run the documentation standard's
[fresh-reader procedure](../../../.openspec-kit/standards/documentation.md#check-the-writing-as-a-new-reader).
For a substantial assessment, including a whole-repository sweep, use one
context-isolated read-only subagent when available. If an isolated reader is
unavailable, use the standard's labeled simulated-reader fallback and do not
claim that it was fresh or independent. Evaluate every reader comment against
the actual passages, applicable standards, project facts, and owner scope.
Incorporate useful comments into the applicable deficiency-specific
recommendations, and record the reader's contribution, rejected comments with
reasons, and limitations in the report. The reader does not determine scope,
facts, authority, governed intent, requirements, or the final recommendation
set. Reject or route any comment that would change one of those boundaries.

Present one recommendation report containing:

- the intended result and bounded scope;
- the lenses applied and any owner constraint;
- the project reality used for accuracy;
- the declared coverage record, including passage-specific writing
  observations for every document or skill claimed as deeply reviewed in a
  substantial or whole-repository assessment;
- the reader observation's contribution, comment dispositions, and
  limitations;
- assessment-only targets and the governed route required to correct them;
- each deficiency and its complete record above;
- entry points or copies to reconcile and excluded governed surfaces; and
- the smallest coherent improvement batches, each with its exact scope,
  dependencies, safe sequence, and one implementation pathway.

Use one of these pathways for each batch:

- **Prompt-driven update:** the correction is bounded, reversible, and
  documentation-only. It preserves behavior, agent workflow, permissions,
  architecture, accepted decisions, and lifecycle records.
- **`change-initiate`:** the correction changes behavior, agent workflow,
  permissions, architecture, an accepted decision, or requires a broad
  taxonomy redesign or migration.

The owner may select any independent batch, several batches together, or none.
A `change-initiate` pathway governs only its batch and inseparable
dependencies; it does not absorb unrelated prompt-driven batches.

When the finding concerns an active change, report it to that change's owning
workflow. Do not offer `change-update` as a general standalone route.

The recommendation report is the complete proposed change set. Present it once
and stop for the owner's decision. The initial request authorizes discovery,
assessment, and recommendations, not an inferred write set. Create a durable
report file only when the owner separately approves it.

## Continue after the owner's decision

Do not present the recommendations again. Follow only the batches the owner
selects and preserve their recorded sequence:

- For a selected prompt-driven batch, continue below under its exact recorded
  scope.
- For a selected `change-initiate` batch, leave it unchanged and route its
  recorded scope and dependencies to `change-initiate`.
- When both pathways are selected, complete only independent prompt-driven
  batches that the recorded sequence makes safe, then return the remaining
  change-driven batches through the `change-initiate` route.
- If the owner selects no batch, stop without mutation or checkpoint.

For every selected prompt-driven batch, derive focused checks from its
deficiency proof, applicable standards, resolved project checks, and validation
dependencies. Track and run those checks during execution, then record the
actual results in the handoff or authorized evidence location. Do not present
the recommendation or a separate validation proposal again. A selected
`change-initiate` batch receives its validation obligations through the
resulting change plan.

Before a selected prompt-driven batch changes files, emit the canonical state
block with:

- `Phase: None`;
- the selected recommendation batches as approval evidence;
- `Mode: prompt-driven`;
- no selected change or roadmap;
- the approved project-owned paths and related-document set; and
- the starting branch and commit.

## Read only what the approved scope needs

Begin with the documentation standard, default map, project index or map when
one exists, approved target, relevant agent skills and their directly linked
material, related documents, and direct links. Expand search only when
ownership is unclear, a move has unknown inbound links, or focused evidence
identifies a wider contradiction.

## Implement the approved improvements

Apply the shared documentation standard to only the approved paths and
relationships. Correct gaps or inaccuracies, improve writing, or reorganize
and reconnect documents as approved. Keep maps focused on placement rules and
indexes focused on important documents and starting points. Preserve
progressive disclosure, remove contradictory guidance, and record any deferred
correction with its reason, risk, and owning workflow.

A project-owned agent skill may receive prompt-driven wording or organization
edits only when they preserve its behavior, authority, permissions, and
decisions. Route any substantive workflow or governance change to
`change-initiate`. In a consumer project, leave installed kit-owned skills
unchanged and report reusable corrections for governed kit-source work.

Do not create, execute, review, or complete an OpenSpec change from this skill.
Those actions apply the standard's assessment method directly; they do not
nest this standalone approval and checkpoint procedure.

Before validation, re-read the result against the selected recommendations
and the assessment's reader contribution. Do not run a second reader by
default; the standalone reader belongs to assessment before recommendations.

## Validate, checkpoint, and stop

Re-read every changed path and confirm the assessment reader evidence exists
when the approved work followed a substantial assessment.
Check completeness, accuracy against the identified project reality,
organization, progressive disclosure, affected links, writing quality, and
unnecessary or conflicting repetition. Run project-specific focused
documentation checks when they exist, then `git diff --check`.

The governing agent remains responsible for all three lenses, accuracy, scope,
approval, edits, and validation.

Use the operations standard to stage and commit only the exact reviewed
project-owned paths. Report the result, evidence, limitations, commit SHA, and
remaining unrelated dirt. Stop with `Phase: None`; do not enter planning,
execution, review, completion, roadmap development, installation, upgrade,
push, publication, or deployment.
