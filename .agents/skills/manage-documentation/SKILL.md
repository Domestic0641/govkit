---
name: manage-documentation
description: Improve the completeness, accuracy, organization, and effectiveness of project documentation.
---

# Manage project documentation

Use this skill to fill documentation gaps, correct inaccurate or outdated
content, improve existing writing, or make related documents easier to find
and use without changing project behavior or governed decisions.

The skill first determines the affected documentation and presents proposed
changes for owner approval. After approval, it performs only that bounded
prompt-driven work with `Phase: None`.

## Discover and bound the documentation need

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, the
   [documentation standard](../../../.openspec-kit/standards/documentation.md),
   [default map](../../../.openspec-kit/standards/documentation-map.md), and
   [operations standard](../../../.openspec-kit/standards/operations-and-handoffs.md).
2. Inspect the request and repository entry points read-only. Choose the
   smallest useful scope:
   - one document;
   - one topic or project feature spanning related documents; or
   - one bounded documentation area such as operations or contributor
     guidance.
3. For that scope, inspect the relevant behavior or decision, the document
   containing the complete explanation, human and agent entry points, related
   guides and references, inbound and outbound links, and intentional
   summaries or copies.
4. Select one or more functional modes:
   - **Complete and correct:** fill gaps and repair inaccurate, outdated, or
     misleading content.
   - **Improve quality:** improve clarity, effectiveness, concision, examples,
     terminology, and audience fit.
   - **Organize and connect:** improve placement, structure, indexes, maps,
     entry points, and links.
   - **Assess only:** report findings without editing.
5. Resolve the exact project-owned paths, validation, evidence dependencies,
   and checkpoint paths. Apply the operations standard's overlap check.
6. Leave installed `.openspec-kit/` content and the kit-delivered skills named
   in the installed kit README unchanged. Project-owned skills may share
   `.agents/skills/`; classify them by ownership rather than parent folder.
7. Exclude implementation, accepted specifications, active or archived
   changes, evidence, and roadmaps. If documentation exposes a defect there,
   identify the governed wrapper that owns the correction.

A broad request such as “clean up all docs” does not authorize a repository
inventory or edits. Narrow it through discovery. Route a project-wide taxonomy
redesign, wholesale migration, implementation change, governed-decision
change, or lifecycle-record correction to `change-initiate`,
`change-update`, or `roadmap-develop` as applicable.

## Propose changes and obtain approval

Before any file mutation, present **Proposed documentation changes** with:

- the intended result and bounded scope;
- selected functional modes;
- the project reality used to assess completeness and accuracy;
- each affected document, its role, and its relationship to the others;
- entry points, indexes, maps, links, summaries, or copies to reconcile;
- governed surfaces and other work explicitly excluded; and
- focused validation and new-reader checks.

Stop for owner approval of that exact set. The initial request authorizes
discovery, not an inferred write set. An assess-only request stops with the
findings and required final state fields and control-return line, but without a
pre-write state declaration, mutation, or checkpoint.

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

## Perform the approved modes

Apply the shared documentation standard to only the approved paths and
relationships. Correct gaps or inaccuracies, improve writing, or reorganize
and reconnect documents as approved. Keep maps focused on placement rules and
indexes focused on important documents and starting points. Preserve
progressive disclosure, remove contradictory guidance, and record any deferred
correction with its reason, risk, and owning workflow.

Do not invoke or imitate a lifecycle wrapper. Lifecycle wrappers reuse the
standard's assessment method directly; they do not nest this standalone
skill's prompt-driven approval and checkpoint workflow.

## Validate, checkpoint, and stop

Re-read every changed path. Apply the documentation standard's
[new-reader check](../../../.openspec-kit/standards/documentation.md#check-the-writing-as-a-new-reader).
Check completeness, accuracy against the identified project reality,
organization, progressive disclosure, affected links, writing quality, and
unnecessary or conflicting repetition. Run project-specific focused
documentation checks when they exist, then `git diff --check`.

Use the operations standard to stage and commit only the exact reviewed
project-owned paths. Report the result, evidence, limitations, commit SHA, and
remaining unrelated dirt. Stop with `Phase: None`; do not enter planning,
execution, review, completion, roadmap development, installation, upgrade,
push, publication, or deployment.
