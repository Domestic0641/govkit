# Manage documentation

The [same-context rewrite](../../.agents/skills/osgk-same-context-rewrite/SKILL.md)
requires the author to make an actual clarity pass over every new or materially
revised durable passage before presenting it as ready. The pass preserves
permissions, conditions, exceptions, safeguards, uncertainty, identifiers,
references, ownership, consequences, and stops; it returns a reconciliation of
what was simplified, retained with a reason, or left unresolved. It does not
change authority, acceptance, lifecycle state, or protected metadata. A small
or already-clear passage still receives an attempt, while an unresolved
ambiguity returns to the owning workflow.

For example, instead of “apply the relevant controls before proceeding,”
write: “Before changing the file, confirm that the request is approved and
within the named scope. If either is unclear, stop and ask the owner.” Use
necessary technical terms when the intended reader understands them or when
they are defined before use.

Choose one of two paths. When documentation supports a product or workflow
change, plan and deliver it inside that OpenSpec change. For documentation-only
work, use the standalone documentation-management skill.

## Manage documentation during an OpenSpec change

Documentation uses the same change workflow and delivery task list as
implementation:

1. [osgk-change-initiate](../../.agents/skills/osgk-change-initiate/SKILL.md) decides
   what future people or agents need to know, where that knowledge should be
   documented, which directly affected documents need a change, and how to
   check the result. Each required owner or consumer change becomes a delivery
   task. A local edit unrelated to shared content stays lightweight.
2. [osgk-change-execute](../../.agents/skills/osgk-change-execute/SKILL.md) completes
   those tasks alongside implementation and applies the shared same-context
   rewrite to the actual revised passages.
3. [osgk-change-review](../../.agents/skills/osgk-change-review/SKILL.md) checks the
   delivered documents, links, writing, and execution evidence independently
   without delegating another reader.
4. [osgk-change-complete](../../.agents/skills/osgk-change-complete/SKILL.md) requires
   that review and any planned owner acceptance before completion.

If delivery reveals that the plan itself is wrong,
[osgk-change-update](../../.agents/skills/osgk-change-update/SKILL.md) corrects the plan
before the changed result is implemented.

The [documentation standard](../standards/documentation.md) defines the
governance boundary, what knowledge should be documented, audience,
completeness and accuracy, placement, progressive disclosure, document
relationships, writing quality, repetition control, plan fields, and how the
rewrite reconciliation is recorded.

## Manage documentation as standalone work

Ask the agent to use `osgk-manage-documentation` and name the document, topic,
area, or whole repository you want assessed. Every request starts read-only and
returns findings, recommendations, and an implementation pathway. If you ask
for implementation, the agent still waits for approval of the exact
documentation-only edit set before changing files.

Use [osgk-manage-documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md)
when you want to:

- fill missing documentation or correct inaccurate, outdated, or misleading
  content;
- improve existing documentation for clarity, effectiveness, concision,
  examples, terminology, or audience fit;
- improve organization through document structure, a curated index, a local
  map, entry points, or links; or
- inspect relevant project-owned agent skills and their linked instructions;
- receive a read-only assessment and implementation recommendation.

The skill discovers the relevant documents and evaluates them against all
applicable Documentation requirements. When implementation is authorized, it
applies the shared same-context rewrite to each actual revised target and
groups recommended improvements into coherent batches. Assessment remains
read-only until the exact edit set is approved; no separate writing reviewer is
needed to perform the rewrite.

For a whole-repository assessment, the agent states the complete target and
exclusions first. In this source repository, the default target includes the
root README, the project-owned part of `AGENTS.md`, `docs/`, `.openspec-kit/`,
and distributable `osgk-*` skills. It excludes generated `openspec-*` skills,
OpenSpec records, evidence, and roadmaps unless explicitly named. Corrections
to kit behavior still route to their governed lifecycle owner.

Most projects use the default [documentation map](../standards/documentation-map.md)
without extra configuration. The [isolated-agent profile
standard](../standards/isolated-agent-profiles.md) defines Stage 1 lifecycle
review selection; it is not a writing-authoring route.

The recommendation report is the complete proposed change set. You may select
one independent batch, several batches, all batches, or none; the agent does
not present the recommendations a second time. The assessment applies all
relevant Documentation requirements together unless you explicitly narrow the
request. A narrowed assessment still reports any material factual, permission,
or safety defect outside its requested scope.

For a bounded documentation-only correction that preserves project behavior,
agent workflow, permissions, architecture, and recorded decisions, the batch
uses prompt-driven implementation. If a batch changes one of those
boundaries, an accepted decision or lifecycle record, or requires a broad
taxonomy or migration, it goes to the current lifecycle owner without
automatic invocation: Change Initiate before a complete plan, Change Update
for an existing complete-plan correction, or the active lifecycle workflow
when work is underway. Governed work includes only that batch and inseparable
dependencies; independent prompt-driven batches remain separately selectable.

After your decision, the agent implements selected prompt-driven batches that
are safe in the recorded sequence and reports selected governed batches
unchanged to their current lifecycle owner without invoking it. It rereads and
validates prompt-driven edits against the selected recommendations and records
the actual rewrite reconciliation for every revised durable target.

This focused action does not create or execute an OpenSpec change, edit
implementation, revise accepted requirements or change records, or alter a
roadmap. If it finds a problem in an active change, it reports the problem to
that change's owning workflow. Change Update is the route for correcting an
existing complete plan, not a general standalone documentation implementation
route.

Prompt-driven wording or organization edits may change a project-owned agent
skill only when its behavior and authority remain the same. Substantive skill
workflow, permission, or governance changes go to the current lifecycle owner
without automatic invocation. Installed kit skills remain unchanged in a
project that merely uses the kit.

## How indexes and maps differ

A documentation index tells people and agents which important durable
documents exist and where to start. A small project may use its root README.
A larger project may use `docs/README.md`.

A documentation map explains where different kinds of documentation belong.
Projects may add useful subfolders under `docs/` without listing them in a
map.

## When a project needs a local documentation map

Most projects do not need one. Add `docs/documentation-map.md` only when the
project uses different top-level documentation locations, has audience entry
points the default does not cover, or has local publication rules.

## When the requested edit is inside the installed kit

A project using the kit owns its project documentation and project-owned
skills, including any that share `.agents/skills/`. It does not own installed
`.openspec-kit/` content or the kit-delivered skills named in the kit README.
Leave those kit-owned files unchanged and follow the documentation standard's
complete [responsibility boundary](../standards/documentation.md#decide-documentation-responsibility).
