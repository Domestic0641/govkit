---
name: manage-documentation
description: Improve the completeness, accuracy, organization, and effectiveness of project documentation.
---

# Manage project documentation

Use this skill to fill documentation gaps, correct inaccurate or outdated
content, improve existing writing, or make related documents easier to find
and use without changing project behavior or governed decisions.

Every request begins with a read-only assessment and recommendations. The
recommendation names the appropriate implementation pathway. The initial
request does not authorize edits: bounded prompt-driven changes require
approval of the exact proposed set, while durable behavior or governance
changes route to `change-initiate`.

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
   guides and references, inbound and outbound links, intentional summaries or
   copies, and relevant project-owned or installed agent skills with their
   directly linked instructions or assets.
4. For a whole-repository assessment, declare the documents and relationships
   covered, exclusions, depth, and limitations. Its breadth grants no edit
   authority.
5. Resolve the exact project-owned paths, validation, evidence dependencies,
   and checkpoint paths. Apply the operations standard's overlap check.
6. Leave installed `.openspec-kit/` content and the kit-delivered skills named
   in the installed kit README unchanged. Project-owned skills may share
   `.agents/skills/`; classify them by ownership rather than parent folder.
7. Exclude implementation, accepted specifications, active or archived
   changes, evidence, and roadmaps. If documentation exposes a defect there,
   report it to the workflow that owns that active record.

Every assessment is read-only. A whole-repository assessment differs only in
its declared coverage, exclusions, depth, and limitations; its breadth does
not create edit authority.

## Assess and recommend

For each deficiency, record:

- the observed problem;
- the evidence and applicable documentation rule;
- the consequence for a reader or the documentation system;
- one specific proposed improvement;
- the documents and relationships the improvement affects; and
- the check that would prove the improvement.

Apply the standard's
[three-lens assessment](../../../.openspec-kit/standards/documentation.md#assess-documentation-through-three-lenses)
to the same related-document set. If the owner requests only one lens, honor
that limit while still reporting any material safety, permission, or factual
defect as a finding. Do not edit that defect; state which additional
permission or governed action would be required.

For each recommendation, choose one implementation pathway:

- **Prompt-driven update:** the correction is bounded, reversible, and
  documentation-only. It preserves behavior, agent workflow, permissions,
  architecture, accepted decisions, and lifecycle records.
- **`change-initiate`:** the correction changes behavior, agent workflow,
  permissions, architecture, an accepted decision, or requires a broad
  taxonomy redesign or migration.

When the finding concerns an active change, report it to that change's owning
workflow. Do not offer `change-update` as a general standalone route.

Return the findings, recommendations, pathway, coverage, and limitations
without a pre-write state declaration, mutation, or checkpoint. Create a
durable report file only when the owner separately approves it.

## Propose edits and obtain approval

Only a recommended prompt-driven update can continue inside this skill. Before
any file mutation, present **Proposed documentation changes** with:

- the intended result and bounded scope;
- the three lenses applied and any explicit owner constraint;
- the project reality used to assess completeness and accuracy;
- each deficiency, evidence, consequence, proposed improvement, affected
  documents and relationships, and proof;
- entry points, indexes, maps, links, summaries, or copies to reconcile;
- governed surfaces and other work explicitly excluded; and
- focused validation and new-reader checks.

Stop for owner approval of that exact set. The initial request authorizes
discovery, assessment, and recommendations, not an inferred write set. If the
owner asks to implement the `change-initiate` pathway, stop and route to that
skill instead of editing here.

After approval, emit the canonical state block with:

- `Phase: None`;
- the approved proposed changes as approval evidence;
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

## Cold-read substantive writing

After writing and before validation, obtain one read-only cold-reader
observation for every substantively new or rewritten documentation surface.
Small mechanical edits such as an unambiguous link or typo correction do not
require a cold read.

Use the documentation standard's
[cold-reader packet](../../../.openspec-kit/standards/documentation.md#check-the-writing-as-a-new-reader).
When explicit configuration is supported, prefer `gpt-5.6-terra` with medium
reasoning and no inherited conversation; this is a cost preference, not a
portable requirement.

Apply a reader recommendation only when it fits the approved set. If the
correction substantively rewrites the surface, repeat the cold read. Report an
expanded-scope recommendation without applying it. Record the passage, actual
reader configuration when known, findings, accepted and rejected
recommendations, corrections, final result, and limitations.

## Validate, checkpoint, and stop

Re-read every changed path. Apply the documentation standard's
[new-reader check](../../../.openspec-kit/standards/documentation.md#check-the-writing-as-a-new-reader).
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
