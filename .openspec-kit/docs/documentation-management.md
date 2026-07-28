# Manage documentation

Documentation management improves the completeness, accuracy, organization,
and effectiveness of project documentation. It works in two ways:

- When a change uses the kit's `change-*` workflows, documentation is planned,
  delivered, and reviewed with the rest of that change.
- When no project behavior or recorded OpenSpec or roadmap decision needs to
  change, the standalone action can improve one document, one topic across
  related documents, or one bounded documentation area.

For a standalone edit, ask the agent to use `manage-documentation` and name the
document, topic, or outcome you want improved. The agent will inspect the
relevant documents, propose an exact set of changes, and wait for your approval
before editing. An assessment-only request stops with findings and
recommendations.

Most projects use the default [documentation
map](../standards/documentation-map.md) without extra configuration.

## What happens during a governed change

Documentation uses the same change workflow and delivery task list as
implementation:

1. [change-initiate](../../.agents/skills/change-initiate/SKILL.md) decides
   what future people or agents need to know, where that knowledge should be
   documented, and how the result will be checked. Each documentation action
   becomes a delivery task.
2. [change-execute](../../.agents/skills/change-execute/SKILL.md) completes
   those tasks alongside implementation, validation, and cleanup. It does not
   wait for a separate documentation pass.
3. [change-review](../../.agents/skills/change-review/SKILL.md) checks the
   delivered documents and their links independently, including whether a new
   reader can understand the instructions.
4. [change-complete](../../.agents/skills/change-complete/SKILL.md) requires
   that review and any planned owner acceptance before completion.

If delivery reveals that the plan itself is wrong,
[change-update](../../.agents/skills/change-update/SKILL.md) corrects the plan
before the changed result is implemented.

The [documentation standard](../standards/documentation.md) defines the
governance boundary, what knowledge should be documented, audience,
completeness and accuracy, placement, progressive disclosure, document
relationships, writing quality, repetition control, plan fields, and reader
check.

## What the standalone action can accomplish

Use [manage-documentation](../../.agents/skills/manage-documentation/SKILL.md)
when you want to:

- fill missing documentation or correct inaccurate, outdated, or misleading
  content;
- improve existing documentation for clarity, effectiveness, concision,
  examples, terminology, or audience fit;
- improve organization through document structure, a curated index, a local
  map, entry points, or links; or
- receive a read-only assessment and recommendation.

The skill starts with read-only discovery. It identifies a bounded scope,
selects the applicable modes, and examines how related documents work
together. For an edit request, it presents **Proposed documentation changes**
and edits only after the owner approves that exact set.

This focused action does not start a change lifecycle or edit implementation,
specifications, active changes, evidence, or roadmaps. If the documentation
problem depends on changing one of those surfaces, it reports the correct
change or roadmap workflow instead.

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
complete [governance boundary](../standards/documentation.md#govern-documentation-work).
