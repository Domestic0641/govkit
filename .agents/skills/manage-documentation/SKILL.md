---
name: manage-documentation
description: Improve the completeness, accuracy, organization, and effectiveness of project documentation.
---

# Manage project documentation

Use this skill to fill documentation gaps, correct inaccurate or outdated
content, improve existing writing, or make related documents easier to find
and use without changing project behavior or governed decisions.

For an edit request, the skill first assesses the affected documentation and
presents proposed changes for owner approval. After approval, it performs only
the approved documentation edits. For an assessment-only request, it reports
findings and recommendations without editing.

## Discover the documentation need

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, the
   [documentation standard](../../../.openspec-kit/standards/documentation.md),
   [default map](../../../.openspec-kit/standards/documentation-map.md), and
   [operations standard](../../../.openspec-kit/standards/operations-and-handoffs.md).
2. Inspect the request and repository entry points read-only. Choose the
   smallest useful scope:
   - one document;
   - one topic or project feature spanning related documents; or
   - one bounded documentation area such as operations or contributor
     guidance; or
   - one named whole-repository read-only assessment.
3. For that scope, inspect the relevant behavior or decision, the document
   containing the complete explanation, human and agent entry points, related
   guides and references, inbound and outbound links, and intentional
   summaries or copies.
4. Apply all three assessment lenses unless the owner explicitly narrows the
   request:
   - **Completeness and correctness:** find missing, inaccurate, outdated, or
     misleading content.
   - **Writing quality and audience effectiveness:** check clarity,
     effectiveness, concision, examples, terminology, and audience fit.
   - **Organization and document relationships:** check placement, structure,
     indexes, maps, entry points, links, summaries, and copies.
5. For a whole-repository assessment, declare the documents and relationships
   covered, exclusions, depth, and limitations. Its breadth grants no edit
   authority.
6. Resolve the exact project-owned paths, validation, evidence dependencies,
   and checkpoint paths. Apply the operations standard's overlap check.
7. Leave installed `.openspec-kit/` content and the kit-delivered skills named
   in the installed kit README unchanged. Project-owned skills may share
   `.agents/skills/`; classify them by ownership rather than parent folder.
8. Exclude implementation, accepted specifications, active or archived
   changes, evidence, and roadmaps. If documentation exposes a defect there,
   name the change or roadmap action that owns the correction.

A broad request such as “clean up all docs” may authorize a declared
whole-repository read-only assessment, but it does not authorize
repository-wide edits. Route a project-wide taxonomy redesign, wholesale
migration, implementation change, accepted-decision change, active-change
correction, or roadmap correction to `change-initiate`, `change-update`, or
`roadmap-develop` as applicable.

## Assess and recommend

For each deficiency, record:

- the observed problem;
- the evidence and applicable documentation rule;
- the consequence for a reader or the documentation system;
- one specific proposed improvement;
- the documents and relationships the improvement affects; and
- the check that would prove the improvement.

Apply the three lenses to the same related-document set instead of treating
them as competing modes. If the owner requests only one lens, honor that limit
while still reporting any material safety, permission, or factual defect as a
finding. Do not edit that defect; state which additional permission or
governed action would be required.

Assessment-only is a disposition after discovery, assessment, and
recommendation. Return the findings, recommendations, coverage, and
limitations without a pre-write state declaration, mutation, or checkpoint.
Create a durable report file only when the owner separately approves it.

## Propose edits and obtain approval

Before any file mutation, present **Proposed documentation changes** with:

- the intended result and bounded scope;
- the three lenses applied and any explicit owner constraint;
- the project reality used to assess completeness and accuracy;
- each deficiency, evidence, consequence, proposed improvement, affected
  documents and relationships, and proof;
- entry points, indexes, maps, links, summaries, or copies to reconcile;
- governed surfaces and other work explicitly excluded; and
- focused validation and new-reader checks.

Stop for owner approval of that exact set. The initial request authorizes
discovery and assessment, not an inferred write set.

After approval, emit the canonical state block with:

- `Phase: None`;
- the approved proposed changes as approval evidence;
- `Mode: prompt-driven`;
- no selected change or roadmap;
- the approved project-owned paths and related-document set; and
- the starting branch and commit.

## Read only what the approved scope needs

Begin with the documentation standard, default map, project index or map when
one exists, approved target, related documents, and direct links. Expand search
only when ownership is unclear, a move has unknown inbound links, or focused
evidence identifies a wider contradiction.

## Implement the approved improvements

Apply the shared documentation standard to only the approved paths and
relationships. Correct gaps or inaccuracies, improve writing, or reorganize
and reconnect documents as approved. Keep maps focused on placement rules and
indexes focused on important documents and starting points. Preserve
progressive disclosure, remove contradictory guidance, and record any deferred
correction with its reason, risk, and owning workflow.

Do not create, execute, review, or complete an OpenSpec change from this skill.
Those actions apply the standard's assessment method directly; they do not
nest this standalone approval and checkpoint procedure.

## Validate, checkpoint, and stop

Re-read every changed path. Apply the documentation standard's
[new-reader check](../../../.openspec-kit/standards/documentation.md#check-the-writing-as-a-new-reader).
Check completeness, accuracy against the identified project reality,
organization, progressive disclosure, affected links, writing quality, and
unnecessary or conflicting repetition. Run project-specific focused
documentation checks when they exist, then `git diff --check`.

For new or materially rewritten standalone instructions, approval or safety
boundaries, major human or agent entry points, mixed audiences, or document
moves, splits, or cross-document restructuring, use one read-only cold reader
when subagents are available. Small mechanical edits do not require
delegation.

Use the documentation standard's cold-reader packet and output requirements.
When explicit configuration is supported, prefer `gpt-5.6-terra` with medium
reasoning and no inherited conversation; this is a cost preference, not a
portable requirement.

The governing agent remains responsible for all three lenses, accuracy, scope,
approval, edits, and validation. Apply a reader recommendation only when it
fits the approved set; otherwise report it without expanding scope. Record the
actual model and configuration when known, incremental defects, accepted and
rejected recommendations, corrections caused, available latency or usage, and
limitations.

Use the operations standard to stage and commit only the exact reviewed
project-owned paths. Report the result, evidence, limitations, commit SHA, and
remaining unrelated dirt. Stop with `Phase: None`; do not enter planning,
execution, review, completion, roadmap development, installation, upgrade,
push, publication, or deployment.
