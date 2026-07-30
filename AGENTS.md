# OpenSpec Governance Kit

This repository is the source and maintenance home for the OpenSpec Governance
Kit, and it uses the kit to govern its own development.

This file has two layers:

- this project-owned introduction explains how to orient within and maintain
  the kit source repository; and
- the marked managed block below is the reusable, project-neutral entry point
  installed in projects that use the kit. It governs development in any such
  project, including this repository.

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

Follow the [governance contract](.openspec-kit/GOVERNANCE.md):

- Preserve the visible governed frame for a related turn unless its target,
  lifecycle position, protected plan meaning, authority, scope, risk,
  consequences, or trusted checkpoint needs requalification.
- Otherwise determine or requalify the frame before routing the request.
- Interpret owner input as Question, Feedback, or Direction. Questions are
  read-only; Feedback requests assessment; Direction still requires ordinary
  qualification and authority.
- For a requested phase, use the confirmed frame to reject only clear
  incompatibility; otherwise invoke the requested skill for exact
  qualification. Candidacy is not phase entry or mutation authority.
- Repository state is evidence for the frame and never activates a phase.
- Use `roadmap-develop` for strategy, `change-initiate` for a durable bounded
  outcome, and `change-update` for a complete-plan correction.
- Keep small reversible work prompt-driven only when it does not bypass needed
  planning. Apply the governance owner-override rule only to an exact waiver.
- Before mutation, emit the complete state declaration including lifecycle
  position and exact approved scope. Do not expand scope or begin an
  unapproved next action.
- Use plain language and follow the
  [documentation writing rules](.openspec-kit/standards/documentation.md#write-clearly-and-effectively).
- End every final response with the governance footer. It reports the current
  frame, omits approved scope, and grants no authority.
<!-- END OPENSPEC GOVERNANCE KIT -->
