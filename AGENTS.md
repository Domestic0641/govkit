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
- `improvements/` contains active evidence-backed opportunities and archived
  dispositions; packets create no roadmap or change scope by themselves.
- `openspec/` contains active and archived changes, canonical specifications,
  planning artifacts, and durable evidence.
- `.openspec-kit/` and `.agents/skills/osgk-*/` contain the distributable kit.
  Read `.openspec-kit/distribution.txt` for the exact payload boundary.
- `.agents/skills/openspec-*/` contains OpenSpec-generated integration for this
  source worktree, not custom or distributable Governance Kit workflows. Read
  the source `README.md#generated-openspec-integration` section for the
  canonical explanation and `.openspec-kit/docs/openspec-integration.md` before
  maintaining that integration.
- Root documentation describes this source repository and its maintenance work;
  the kit's installed-user orientation begins at `.openspec-kit/README.md`.
- For the project documentation index and links to the local placement map,
  kit guidance, OpenSpec changes, and roadmaps, read
  `docs/README.md`.

<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

Full [Governance](.openspec-kit/GOVERNANCE.md) establishes or requalifies the
governed frame and owns authority, scope, routing, declarations, stops, and
handoffs. This kernel permits only related read-only input and qualified
continuation with a reliable, complete frame. Always read full Governance for
these triggers or when unsure this kernel permits an action.

- Classify input as Question, Feedback, or Direction. Question is read-only;
  Feedback requests assessment only; Direction requires qualification, scope,
  permission, and safety.
- Before looking for a governed frame, the agent classifies any requested
  action; the user need only state the requested outcome.
  BUILD/CHANGE alters
  source, architecture, governed behavior, defining configuration,
  specifications, workflows, governing policy, or deployment contract and
  continues through Governance. OPERATE is ordinary use of an accepted project
  capability under its project-owned contract, even when it changes data,
  calls an API, sends an intended notification, or produces output. OPERATE
  creates no governed frame and no Governance Kit phase or development mode:
  stop governed routing and use project-owned permission and safety. If the
  contract must change, reclassify that action as BUILD/CHANGE. A Question or
  Feedback with no proposed action remains read-only and need not be forced
  into either class.
- Preserve the latest visible governed frame for related governed work:
  target, lifecycle position or gate, phase, mode, authority, approved scope
  and evidence dependencies, trusted checkpoint, authorized sequence, and
  outstanding owner decisions. Load Governance if a field, protected plan
  meaning, risk, or consequence may no longer be reliable.
- With a reliable, complete frame, this kernel may handle related read-only
  input, resume authorized active-phase work, apply a recorded owner
  decision, or hand off an explicit owner request for the recorded next
  lifecycle action. The selected skill runs exact eligibility, authority,
  overlap, safety, evidence, declaration, checkpoint, and stop checks. Frame
  reuse alone never invokes a skill, enters a phase, grants authority, or
  skips a retained gate.
- Read the complete governance contract before:
  - reconstructing or requalifying a missing, changed, stale, or conflicting
    frame;
  - acting after the target, focus, lifecycle route, authority, scope, risk,
    consequences, evidence dependencies, or checkpoint changes materially;
  - reconciling a possible change to protected approved-plan meaning;
  - expanding permissions or external or destructive effects;
  - taking an unrecorded lifecycle route or bypassing a retained gate;
  - applying an owner override; or
  - resolving a skill input that contradicts the inherited frame, or another
    consequential decision whose complete rule and qualified result are not
    already established.
- Repository state is evidence and never activates a phase. Use
  `osgk-roadmap-develop` for strategy, `osgk-change-initiate` for a durable
  bounded outcome, `osgk-change-update` for a complete-plan correction,
  `osgk-change-execute` for approved delivery, `osgk-change-review` for
  completed delivery, and `osgk-change-complete` only after review and explicit
  acceptance.
- Before governed OpenSpec mutation, use the installed exact-version preflight.
  Generated `openspec-*` workflows are project-owned upstream integration;
  custom `osgk-*` workflows are kit-owned. Installation and upgrade use the
  repository-root `osgk` command from a qualified canonical source checkout.
- Before mutation, emit the complete state declaration established for the
  frame, including lifecycle position and exact approved scope. If that
  declaration or its authority is not reliable, read Governance first. Change
  only the qualified scope; do not begin an unapproved next action.
- Return control only when the authorized action is complete, one exact owner
  decision remains, or a concrete blocker prevents safe progress.
- Use plain language and follow the
  [documentation writing rules](.openspec-kit/standards/documentation.md#write-clearly-and-effectively).
- Before first presenting new or materially revised durable documentation as
  ready, apply the documentation standard's in-context writing evaluation.
  Explain protected-meaning recommendations practically before required
  metadata; keep necessary technical language defined and proportionate.
- Use the [OpenSpec integration guide](.openspec-kit/docs/openspec-integration.md)
  for the exact runtime prerequisite, generated-workflow ownership, structured
  diagnostics, feature policy, and transactional archive boundaries.
- End every final response with the governance footer. For a kernel-only
  related turn, preserve its current fields and update only changed values. If
  no reliable footer exists, read the complete contract. The footer omits
  approved scope and grants no authority.
<!-- END OPENSPEC GOVERNANCE KIT -->
