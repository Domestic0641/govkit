# Decompose composite delivery tasks without hierarchy ceremony

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Decompose composite delivery tasks without hierarchy ceremony
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

OSGK's numbered work-package headings generally organize change plans well,
but some tracked checkboxes combine several parts that could be implemented or
proved independently. The checkbox then remains wholly pending after meaningful
parts are complete, giving a later executing or reviewing agent little precise
information about what remains.

Some task ledgers have also included work owned by later lifecycle stages, such
as presenting an owner walkthrough or maintaining Human Acceptance state. This
weakens the existing boundary between delivery work and review, acceptance,
completion, archive, or roadmap work.

The desired outcome is for each tracked checkbox to be one coherent delivery
unit that can be completed and proved without leaving materially independent
parts unfinished. OpenSpec subtasks should be used selectively when they make
execution or proof more truthful, while lifecycle-owned work stays outside the
delivery ledger.

## Current understanding and evidence

The repository currently uses OpenSpec 1.8.0. Its task instructions already
say to group related work, keep tasks small enough for one session, and make
each task verifiable. Its installed parser accepts leading indentation and
counts every checkbox in progress; Apply returns each parsed checkbox as an
ordinary task. Nested checkboxes therefore support decomposition and truthful
progress, but do not provide dependency-tree orchestration.

OSGK's current canonical Operations rule keeps `tasks.md` to implementation,
documentation, cleanup, validation, and evidence preparation. It assigns
review, acceptance, completion, archive, and roadmap transitions to their own
workflows and records. Planning and Exploration owns complete-plan composition,
and Change Initiate and Plan Review already consume that contract. The
architecture therefore has both a suitable rule owner and suitable consumers.

Current and recent plans show the remaining gap. The active
`replace-writing-evaluation-with-same-context-rewrite` ledger includes tasks
that span several independently executable surfaces or several distinct forms
of proof inside one checkbox. The archived
`simplify-proposed-solutions-and-preserve-parent-objective` correction included
a task that combined a Change Review walkthrough with maintaining rejected
Human Acceptance state. These are evidence of coarse execution boundaries and
lifecycle leakage, not evidence that every large task or flat ledger is wrong.

The September 8 Item 5B plan at checkpoint
`8573f379cd8980e9cced2c1440becf5c48481219` adds another direct recurrence.
Its `tasks.md` included explicit independent Change Review and Human Acceptance
work even though the accepted delivery-only task rule already assigned those
actions to their later lifecycle workflows. This strengthens the recurrence
evidence but adds no new failure class, owner, or architectural need.

This inspection establishes a recurring planning-quality risk and a feasible
small correction. The Item 5B recurrence reinforces the need for producer and
reviewer application of the existing ownership boundary; it does not measure
how frequently composite tasks impair delivery, prove that nested tasks improve
every plan, or establish the exact future wording and test surface.

## Exploration, ideas, and options

Leaving the current rules unchanged preserves a simple ledger but leaves task
quality dependent on individual judgment without a shared criterion.

A general task-tree schema, dependency engine, task-management workflow, or
semantic evaluator would add machinery that neither the observed problem nor
OpenSpec's actual behavior requires. Requiring every task to have children or
using task counts, fixed depth, numbering, or prose as quality proxies would
turn decomposition into administration.

The smallest complete option is one canonical planning-quality rule. A tracked
checkbox should describe a coherent delivery unit that can be completed and
proved without materially independent unfinished parts. When a planned outcome
contains parts that can meaningfully be executed or verified separately, the
planner may express those parts as OpenSpec subtasks. A parent checkbox should
exist only when it represents real integration or closure work; a heading or
ordinary prose is sufficient when it merely labels children.

Focused proof may remain with a leaf task, while a later integration task
should exist only when it proves a genuinely broader claim. Decomposition
should follow executable or provable boundaries rather than document or file
structure.

## Recommendation and likely value

Add the minimal rule to Planning and Exploration's existing **Complete a
governed plan** section. Let Change Initiate apply it while composing a plan and
Plan Review treat a materially composite or unverifiable checkbox, or lifecycle
leakage, as an ordinary plan-quality defect. Keep Change Execute thin and rely
on OpenSpec's existing task discovery and progress behavior.

Later planning should first test whether the canonical-owner edit is sufficient.
Add consumer wording only where current evidence shows the shared invocation is
not reliable, and add a focused deterministic test only if it can protect the
meaning without making formatting contractual.

This should improve partial-progress truth, continuation after interruptions,
execution scope, local verification, and review visibility without creating a
new task system or lifecycle tracker.

## Related proposals and roadmap fit

No active improvement packet or open pull request addresses this task-unit
criterion. The active deterministic-governance-action-packets roadmap values
clearer plans and constrained machinery, but this correction is not required
for its current objective or sequence. The proposal should remain standalone
advisory input unless a later authorized Roadmap Develop or Change Initiate
decision adopts it.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

Do not create a task-management service, task schema, dependency graph,
task-quality score, automated semantic evaluator, mandatory hierarchy,
required hierarchy depth, fixed task count, new review stage, or lifecycle
tracker. Do not require every task to have subtasks, use task count as a proxy
for quality or simplicity, duplicate upstream OpenSpec's general task-writing
instructions, or make exact numbering, wording, or formatting contractual.

Keep independent review, Human Acceptance, completion, archive, and roadmap
activity outside `tasks.md`. This packet does not settle exact prose, exact
file edits, consumer changes, test fixtures, or implementation scope, and it
grants no roadmap, change, implementation, acceptance, publication, or other
lifecycle authority.
