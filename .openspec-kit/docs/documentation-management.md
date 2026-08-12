# Manage documentation

Documentation management improves the completeness, accuracy, organization,
and effectiveness of project documentation. It works in two ways:

- During an approved, tracked OpenSpec change, documentation is planned,
  delivered, edited in context, conditionally checked by a fresh reader after
  the packet is stable, and independently reviewed with the approved work.
- When no project behavior or recorded OpenSpec or roadmap decision needs to
  change, the standalone action can improve one document, one topic across
  related documents, one named documentation area such as operations or
  contributor guidance, or assess the whole repository without editing. A
  substantial assessment makes an evidence-backed reader dispatch decision
  before producing recommendations.

Ask the agent to use `osgk-manage-documentation` and name the document, topic,
area, or whole repository you want assessed. Every request starts read-only and
returns findings, recommendations, and an implementation pathway. If you ask
for implementation, the agent still waits for approval of the exact
prompt-driven edit set before changing files.

For a whole-repository assessment, the agent states the complete target and
exclusions before inspecting content. In this Governance Kit source
repository, that target automatically includes the root README, the
content above the `<!-- BEGIN OPENSPEC GOVERNANCE KIT -->` marker in root
`AGENTS.md`, `docs/`, `.openspec-kit/`, and the skill directories under
`.agents/skills/osgk-*/` named in `.openspec-kit/README.md`. It excludes
generated `.agents/skills/openspec-*/`, OpenSpec specifications, change
records, evidence, and roadmaps unless you explicitly ask to assess them. The agent may consult the
minimum current record needed to check a documentation fact without treating
that record as part of the documentation sweep. The included kit-source
surfaces are assessment targets only in this standalone action; correcting
`.openspec-kit/` or a named kit-delivered skill goes to the current lifecycle
owner without automatic invocation: Change Initiate before a complete plan,
Change Update for an existing complete-plan correction, or the active
lifecycle workflow when work is underway.

Most projects use the default [documentation
map](../standards/documentation-map.md) without extra configuration.

## What happens during an OpenSpec change

Documentation uses the same change workflow and delivery task list as
implementation:

1. [osgk-change-initiate](../../.agents/skills/osgk-change-initiate/SKILL.md) decides
   what future people or agents need to know, where that knowledge should be
   documented, and how the result will be checked. Each documentation action
   becomes a delivery task.
2. [osgk-change-execute](../../.agents/skills/osgk-change-execute/SKILL.md) completes
   those tasks alongside implementation, performs the same-context editorial
   pass, and applies the documentation standard's conditional Fresh Reader
   rule after the writing packet is stable.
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
relationships, writing quality, repetition control, plan fields, and reader
check.

## What the standalone action can accomplish

Use [osgk-manage-documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md)
when you want to:

- fill missing documentation or correct inaccurate, outdated, or misleading
  content;
- improve existing documentation for clarity, effectiveness, concision,
  examples, terminology, or audience fit;
- improve organization through document structure, a curated index, a local
  map, entry points, or links; or
- inspect relevant project-owned agent skills and their linked instructions; or
- receive a read-only assessment and implementation recommendation.

The skill discovers the relevant surfaces, assesses them, recommends specific
improvements, and groups them into coherent batches with one pathway each.
For a substantial assessment, including a whole-repository sweep, it first
records passage-specific observations and performs a same-context editorial
pass. It then records whether the stable packet meets the documentation
standard's Fresh Reader triggers. When selected, it runs one context-isolated
read-only agent through the shared `fresh-reader` profile. The
isolated-agent profile standard owns exact harness selection and fallback;
documentation does not vary it with the producer or passage complexity. A
consequential concern that exceeds the reader role is routed to its governed
owner. The governing agent evaluates every comment and incorporates
useful comments into the applicable recommendations. The report records the
dispatch reason, profile, harness, requested and actual settings when known,
elapsed effort when available, accepted and rejected comments, overlap,
resulting action, rerun decision, fallback, and limitations. If isolation is
unavailable, it uses the documentation standard's labeled simulated-reader
self-check and never claims fresh or independent observation.

The [documentation standard's canonical decision rule](../standards/documentation.md#decide-when-to-check-the-writing-as-a-new-reader)
defines the four triggers, stable-packet prerequisite, material finding threshold,
and rerun conditions. The [isolated-agent profile standard](../standards/isolated-agent-profiles.md)
defines profile selection and harness mapping. The documentation standard
continues to own the reader packet, editorial rubric, triggers, materiality and
rerun criteria, advisory boundary, fallback, limitations, and generic evidence
fields. Standalone assessment and execution own exact stable-packet timing,
comment disposition, correction handling, and evidence location.

The recommendation report is the complete proposed change set. You may select
one independent batch, several batches, all batches, or none; the agent does
not present the recommendations a second time. It checks completeness and
correctness, writing quality and audience effectiveness, and organization and
document relationships together unless you explicitly narrow the request.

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
unchanged to their current lifecycle owner without invoking it. It re-reads
and validates prompt-driven edits against the selected recommendations and the
assessment's reader contribution without running a second reader by default.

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
complete [governance boundary](../standards/documentation.md#govern-documentation-work).
