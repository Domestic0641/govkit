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

Use this always-loaded kernel to decide whether the complete
[governance contract](.openspec-kit/GOVERNANCE.md) is needed.

- Preserve the latest visible governed frame for related work: target,
  lifecycle position or gate, phase, mode, authority, approved scope and
  evidence dependencies, trusted checkpoint, authorized sequence, and
  outstanding owner decisions. Load Governance if a field, protected plan
  meaning, risk, or consequence may no longer be reliable.
- Interpret input as Question, Feedback, or Direction. A Question is
  read-only. Feedback requests assessment and grants no mutation authority.
  Direction still requires qualification, scope, permission, and safety.
- Handle an ordinary related Question or small read-only prompt-driven action
  from this kernel when a reliable frame exists and none of the loading
  triggers below applies. Preserve the current frame and perform only the
  requested read-only work. A state-changing action uses the mutation trigger.
- Read the complete governance contract before:
  - reconstructing or requalifying a missing, changed, stale, or conflicting
    frame;
  - changing repository, document, external, or other durable state;
  - prequalifying, entering, or continuing a governed lifecycle skill;
  - reconciling a possible change to protected approved-plan meaning;
  - applying an owner override; or
  - making another consequential authority, safety, stop, or handoff decision
    whose complete rule is not in this kernel.
- Repository state is evidence and never activates a phase. After loading the
  contract, use `roadmap-develop` for strategy, `change-initiate` for a durable
  bounded outcome, `change-update` for a complete-plan correction,
  `change-execute` for approved delivery, `change-review` for completed
  delivery, and `change-complete` only after review and explicit acceptance.
- Before mutation, emit the contract's complete state declaration, including
  lifecycle position and exact approved scope. Change only the qualified
  scope; do not begin an unapproved next action.
- Return control only when the authorized action is complete, one exact owner
  decision remains, or a concrete blocker prevents safe progress.
- Use plain language and follow the
  [documentation writing rules](.openspec-kit/standards/documentation.md#write-clearly-and-effectively).
- End every final response with the governance footer. For a kernel-only
  related turn, preserve its current fields and update only changed values. If
  no reliable footer exists, read the complete contract. The footer omits
  approved scope and grants no authority.
<!-- END OPENSPEC GOVERNANCE KIT -->
