# Manage documentation

Documentation management improves the completeness, accuracy, organization,
and effectiveness of project documentation. It works in two ways:

- During an approved, tracked OpenSpec change, documentation is planned,
  delivered, and reviewed with the rest of the approved work.
- When no project behavior or recorded OpenSpec or roadmap decision needs to
  change, the standalone action can improve one document, one topic across
  related documents, one named documentation area such as operations or
  contributor guidance, or assess the whole repository without editing.

For a standalone edit, ask the agent to use `manage-documentation` and name the
document, topic, or outcome you want improved. The agent will inspect the
relevant documents, propose an exact set of changes, and wait for your approval
before editing.

For an assessment without edits, say, “Use `manage-documentation` to assess
the documentation for `<document, topic, area, or whole repository>` only.
Report findings and recommendations; do not edit files.” The result states
what was covered, what was excluded, and any limits on the assessment.

Most projects use the default [documentation
map](../standards/documentation-map.md) without extra configuration.

## What happens during an OpenSpec change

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

The skill uses five stages: discover the relevant documents, assess them,
recommend specific improvements, implement only an approved edit set, and
validate and checkpoint the result. It checks completeness and correctness,
writing quality and audience effectiveness, and organization and document
relationships together unless you explicitly narrow the request.

For an edit request, it presents **Proposed documentation changes** with each
deficiency, evidence, consequence, improvement, affected documents, and proof.
It edits only after you approve that exact set. Assessment-only work stops
after recommendations and does not create a checkpoint.

This focused action does not create or execute an OpenSpec change, edit
implementation, revise accepted requirements or change records, or alter a
roadmap. If the documentation problem depends on one of those effects, it
reports which change or roadmap action must handle it.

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
