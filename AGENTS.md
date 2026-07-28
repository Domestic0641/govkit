# OpenSpec Governance Kit

This repository maintains the OpenSpec Governance Kit and uses the kit to
manage its own work. It contains both the distributable kit and the
project-owned maintenance work used to develop it.

Orient before acting:

- `roadmaps/` contains active strategy and any supporting decision context.
- `openspec/` contains active and archived changes, canonical specifications,
  planning artifacts, and durable evidence.
- `.openspec-kit/` and `.agents/skills/` contain the distributable kit. Read
  `.openspec-kit/distribution.txt` for the exact payload boundary.
- `.codex/skills/` contains OpenSpec-generated Codex integration for this
  source worktree, not custom or distributable Governance Kit workflows. Read
  `README.md#generated-openspec-integration` for the canonical explanation.
- Root documentation describes this source repository and its maintenance work;
  the kit's installed-user orientation begins at `.openspec-kit/README.md`.
- For the project documentation index and links to the local placement map,
  kit guidance, OpenSpec changes, and roadmaps, read
  `docs/README.md`.

<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

Use plain language in owner-facing responses and repository instructions.
Avoid unexplained internal terms and follow the
[documentation writing rules](.openspec-kit/standards/documentation.md#write-clearly-and-effectively).

This repository is governed by the OpenSpec Governance Kit. Before responding
or acting, choose the current state under the [governance
contract](.openspec-kit/GOVERNANCE.md#establish-governed-state-and-mode):

- If the conversation already has an unfinished phase related to the request,
  continue only that phase.
- Otherwise, if the owner names a governed skill, let that skill inspect its
  named target before entering a phase.
- Otherwise, work in prompt-driven mode with no formal phase.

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

Before state-changing work, emit the [canonical state
block](.openspec-kit/GOVERNANCE.md#state-declaration). End every final
response—including questions, read-only results, approval stops, blockers, and
completed work—with every required field and the control-return line. Do not
expand scope, switch phases, or begin an unapproved action.
<!-- END OPENSPEC GOVERNANCE KIT -->
