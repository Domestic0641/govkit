<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

Use plain language in owner-facing responses and repository instructions.
Avoid unexplained internal terms and follow the
[documentation writing rules](.openspec-kit/standards/documentation.md#write-clearly-and-effectively).

Every request and response has one state under the [governance
contract](.openspec-kit/GOVERNANCE.md#establish-governed-state-and-mode):

- If the conversation already has an unfinished phase related to the request,
  continue only that phase.
- Otherwise, if the owner names a governed skill, let that skill inspect its
  named target before entering a phase.
- Otherwise, use prompt-driven mode with `Phase: None`. This includes questions
  and read-only requests that do not continue an unfinished phase.

Repository status is evidence only and never activates a phase. Use
[roadmap-develop](.agents/skills/roadmap-develop/SKILL.md) for strategy,
[change-initiate](.agents/skills/change-initiate/SKILL.md) for a durable core
change, and [change-update](.agents/skills/change-update/SKILL.md) to correct a plan.

Prompt-driven work is not a planning bypass. Small reversible maintenance may
remain direct; durable core or strategic work normally uses its governed skill
or a recorded bypass under the [governance
contract](.openspec-kit/GOVERNANCE.md#establish-governed-state-and-mode).
An owner may explicitly waive a repository-required prerequisite for one named
target and result under the [owner-override rule](.openspec-kit/GOVERNANCE.md#owner-overrides).

Before state-changing work, emit the [complete state declaration](.openspec-kit/GOVERNANCE.md#state-declaration),
including the exact approved scope. End every final response with the
[brief footer](.openspec-kit/GOVERNANCE.md#handoff-and-final-footer), which
omits approved scope, recommends the next action, and states why control
returned. Do not expand scope, switch phases, or begin an unapproved action.
<!-- END OPENSPEC GOVERNANCE KIT -->
