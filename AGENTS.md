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

[Governance](.openspec-kit/GOVERNANCE.md) owns authority, scope, routing,
declarations, stops, and handoffs. Continue only with a reliable governed frame.
The [frame standard](.openspec-kit/standards/governed-frame.md) owns the exact
three-section model; the [routing standard](.openspec-kit/standards/governed-routing.md)
owns contextual continuation, requalification, and receiving-action entry.

- Interpret the whole request in its lifecycle and authority context; no
  message label is required. Questions and feedback grant no new permission.
  Eligible reviewed-plan or delivery input enters its owning Review Stage 2;
  exact prior authority may still cover a correction. Preserve mixed requests,
  conditions, pauses, and revocations; direction bypasses no retained gate.
- Classify action before frame discovery.
  BUILD/CHANGE alters source, architecture, governed behavior, defining
  configuration, specifications, workflows, policy, or deployment contracts
  and continues through Governance.
  OPERATE uses an accepted capability under its contract—even when it
  changes data, calls an API, or sends an intended notification—and creates no Governance Kit frame,
  phase, or development mode; project permission and
  safety apply. Reclassify an
  operation before changing its contract. Classification grants no permission.
- Preserve the latest visible governed frame: target (including its optional
  qualified roadmap relationship), current action, and authority. Authority solely
  owns permission and prospective sequences. Preserve lifecycle gate, phase, mode,
  approved scope, trusted checkpoint, and displayed sequence as compatibility
  projections; preserve decisions, blockers, recommendation, and return reason
  in session status.
  Repository state is evidence, not phase or authority.
- When invocation-scoped safety applies, bypass the affected mechanism and
  consult the known root or last-reliable Governance, selected skill, standards,
  and workflow records directly. An unaffected dispatcher may use `--safety`
  only to point to a qualified Markdown fallback; it grants no authority and
  fails closed without candidate fallthrough.
- On the supported Codex-through-Paseo path, when the exception above does not
  apply, invoke `osgk
  governance.confirm-frame retrieve` at the beginning of each governed
  response, read its private packet file, submit an explicit decision for every
  frame section, and place the rendered header
  before substantive content. Reconfirm affected meaning after observed
  steering or contradictory consequential evidence. This is agent-invoked,
  not automatic host message detection; stored state and rendered output grant
  no authority.
- When changing or migrating a governed task, transition, CLI, or frame
  confirmation, consult the known reliable sources directly and never let the
  affected mechanism approve itself. Preserve the affected scope, last reliable
  sources, activation reason, and restoration condition across turns and handoffs.
  Restore confirmed-frame use only after reviewed delivery, applicable Human
  Acceptance, and an explicit scoped owner decision.
- With a reliable frame, handle related read-only input, resume authorized
  active-phase work, apply a recorded owner decision, or hand off an explicit
  request for the recorded next action. The skill checks exact
  eligibility, authority, overlap, safety, evidence, declaration, checkpoint,
  and stops. Frame reuse grants nothing and skips no gate.
- Read full Governance before reconstructing or requalifying a missing, stale,
  changed, or conflicting frame. Read it after material change to target,
  route, authority, scope, risk,
  consequences, evidence, or checkpoint. Other triggers are possible protected-meaning change, expanded permission,
  external or destructive effects, an unrecorded route, retained-gate bypass,
  owner override, contradictory skill input, or another unqualified
  consequential decision.
- Route strategy to `osgk-roadmap-develop`, first plans to
  `osgk-change-initiate`, complete-plan corrections to `osgk-change-update`,
  approved delivery to `osgk-change-execute`, delivered work to
  `osgk-change-review`, and reviewed explicitly accepted work to
  `osgk-change-complete`.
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
