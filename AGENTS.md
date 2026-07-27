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
- Root documentation describes this source repository and its maintenance work;
  the kit's installed-user orientation begins at `.openspec-kit/README.md`.
- For project-specific documentation placement and navigation, read
  `docs/documentation-map.md`.

<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

This repository is governed by the OpenSpec Governance Kit. Before responding or
acting, establish state from the request and conversation under the [governance
contract](.openspec-kit/GOVERNANCE.md#establish-governed-state-and-mode):

Use plain language in owner-facing responses and repository instructions.
Avoid unexplained internal terms and follow the
[documentation writing rules](.openspec-kit/standards/documentation.md#write).

- directly continue only an unfinished phase that the request concerns;
- otherwise let an explicitly invoked governed skill check its target before entry;
- otherwise use prompt-driven mode with no formal phase.

Repository status is evidence only and never activates a phase. Use
[roadmap-develop](.agents/skills/roadmap-develop/SKILL.md) for strategy,
[change-initiate](.agents/skills/change-initiate/SKILL.md) for a durable core
change, and [change-update](.agents/skills/change-update/SKILL.md) to correct a plan.

Prompt-driven is a governed fallback, not a planning bypass. Small reversible
maintenance may remain direct; durable core or strategic work normally uses its governed skill or a recorded bypass.
An owner may explicitly waive a repository-required prerequisite for one named
target and result under the [owner-override rule](.openspec-kit/GOVERNANCE.md#owner-overrides).

Before state-changing work, emit the [canonical state
block](.openspec-kit/GOVERNANCE.md#state-declaration). End every final
response—including questions, read-only results, approval stops, blockers, and
completed work—with every required field and the control-return line. Do not expand scope, switch phases, or begin an unapproved action.
<!-- END OPENSPEC GOVERNANCE KIT -->
