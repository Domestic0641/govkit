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

## Repository publication policy

Policy: balanced

<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

[Governance](.openspec-kit/GOVERNANCE.md) confirms target and owner-authorized workflow entry. The [frame standard](.openspec-kit/standards/governed-frame.md) defines the small frame; the [routing standard](.openspec-kit/standards/governed-routing.md) defines current-input interpretation and handoffs. Skills own admission, work, and checkpoints.

- Before answering or doing task work for each new user message, run and await
  `./osgk governance.confirm-frame` as a standalone tool action from the
  repository root (`osgk.cmd` on Windows). Follow its returned procedure before
  dependent work; do not chain or parallelize dependent commands with it.
- Exception: a direct answer within a reconstructable explicit question asked
  by active frame confirmation because it cannot yet finish resumes that same
  confirmation under [Procedural-response continuity](.openspec-kit/standards/governed-routing.md#procedural-response-continuity).
  Questions asked after confirmation by lifecycle workflows, operations, DIRECT
  work or other activities do not qualify; their owner answers confirm normally.
  Unknown, consumed or superseded context grants no exception. New/mixed
  requests or scope/target changes reconfirm the whole message. Stops and
  revocations apply immediately.
- The [routing standard](.openspec-kit/standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
  owns GOVERNED, OPERATE, DIRECT and READ-ONLY meaning, transition approval and
  informed bounded DIRECT choices. Classification grants no permission.
  Confirmation replaces one private observation note; unchanged continuation
  writes no accepted state, frame, provenance or project files. One governance
  decision is active per bound session; new confirmation cancels the prior
  decision. Overlapping decisions with unchanged generation are unsupported.
- The frame contains target and authorized workflow entry, not lifecycle status.
  The receiving skill owns exact admission, scope, work, checkpoint, and
  handoff. Entry names no current phase; ordinary authorized handoffs do not
  rewrite the frame.
- Place the established Target and Authorized workflow before substantive
  governed BUILD/CHANGE content, then address the human's request. Null authorized entry
  grants no workflow admission. Command failure stops dependent work. This is
  voluntary agent invocation, not host enforcement.
- Use Governance's [Entry routes](.openspec-kit/GOVERNANCE.md#entry-routes)
  to select a compatible receiving workflow for a governed roadmap,
  improvement, or change. Qualified direct work and standalone documentation
  follow [supporting paths](.openspec-kit/GOVERNANCE.md#supporting-paths)
  after confirmation and applicable transition/establishment, without a fake
  governed target or persisted scope.
- External advisory agents follow [External advisory
  work](.openspec-kit/standards/external-advisory.md) and its five named skills.
  Operations owns generic exact-state transfer and publication mechanics.
- Before governed OpenSpec mutation, run the exact-version preflight in the
  [OpenSpec integration guide](.openspec-kit/docs/openspec-integration.md).
  Generated `openspec-*` workflows are project-owned; custom `osgk-*` workflows
  are kit-owned. Install or upgrade only with repository-root `osgk` from a
  qualified canonical checkout.
- Before change-relative mutation, use ordinary preflight and Operations to
  verify the exact canonical branch, checkpoint, and registered non-primary
  worktree. [Harness workspaces](.openspec-kit/standards/harness-workspaces.md#paseo-workspace-provisioning)
  owns optional Paseo provisioning, naming, and later archive. A Paseo-bound
  agent must also have actual startup cwd and `PASEO_AGENT_CWD` in that exact
  workspace; a command cwd is insufficient. Native operation remains Paseo-
  independent, and the adapter grants no authority or daemon/provider gate.
  For an out-of-place Paseo-bound lifecycle, Harness transfer precedes generic
  mutation placement; do not create a generic worktree as a substitute.
- Before mutation, emit the complete state declaration, including lifecycle
  position and approved scope. If it or its authority is unreliable, read
  Governance. Change only qualified scope; start no unapproved action.
- Write responses and authored prose in plain, direct language, including brief
  messages. Prefer concrete actions and familiar words; explain necessary
  technical terms. When rewriting, compare the result with its source:
  preserve clear owner-approved wording when no clearer faithful alternative
  results, and reject unnecessary added jargon or abstraction. Preserve
  necessary meaning, technical precision, and required metadata.
- Before presenting substantial communication, apply Governance's
  [clear communication rule](.openspec-kit/GOVERNANCE.md#clear-communication)
  and invoke the [same-context rewrite](.agents/skills/osgk-same-context-rewrite/SKILL.md).
  Apply the [documentation writing rules](.openspec-kit/standards/documentation.md#documentation-requirements)
  to new or materially revised durable documents; required structured metadata
  remains unchanged.
- Return control only when complete, one exact owner decision remains, or a
  concrete blocker prevents progress. End responses with a governance footer
  unless Governance requires a qualified whole-response handoff; preserve
  reliable fields, omit approved scope, and never treat presentation as
  authority.
<!-- END OPENSPEC GOVERNANCE KIT -->
