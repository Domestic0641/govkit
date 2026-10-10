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

- Classify input as Question, Feedback, or Direction. Questions are read-only;
  Feedback requests assessment; Direction still requires qualified scope,
  permission, and safety.
- Classify action before frame discovery.
  BUILD/CHANGE alters source, architecture, governed behavior, defining
  configuration, specifications, workflows, policy, or deployment contracts
  and continues through Governance.
  OPERATE uses an accepted capability under its contract—even when it
  changes data, calls an API, or sends an intended notification—and creates no Governance Kit frame,
  phase, or development mode; project permission and
  safety apply. Reclassify an
  operation before changing its contract. Classification grants no permission.
- Preserve the latest visible governed frame: target, lifecycle gate and phase,
  mode, authority, approved scope, evidence dependencies,
  trusted checkpoint, authorized sequence, and outstanding owner decisions.
  Repository state is evidence, not phase or authority.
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

The shared rules below own aligned non-Governance duties and presentation. Historical Governance owns request classification, frame reuse/requalification and routing; it does not use governance.confirm-frame or automatic preparation.

Always apply the [shared workflow rules](.openspec-kit/standards/workflow-rules.md):

- Respect stops, restrictions and exact authority/scope. Confirmation, facts and history grant no effect permission. READ-ONLY permits no mutation or operational effects.
- Apply receiving-workflow admission and triggered safeguards. Before mutation, qualify placement and emit the complete state declaration as a Markdown bullet list: one field per line, bold labels, and the canonical field order. Include mode, governed target/entry, authority, workflow/gate, approved scope, branch and checkpoint; omit inapplicable fields. Do not replace the declaration with an inline or prose summary.
- Continue safe authorized work and required handoffs until complete, explicitly stopped, missing necessary authority or genuinely blocked. A routine checkpoint, completed subtask or uncertainty resolvable through authorized inspection is not a stopping point. Automatic mutation-to-review handoffs continue in the same turn without another owner prompt. Never expand scope or perform unapproved effects.
- Treat owner overrides as exact target/result/prerequisite waivers. Disclose skipped checks and risks, record “waived,” not “passed,” and do not request the same confirmation again. Never bypass platform safeguards or fabricate success.
- Communicate plainly. Before presenting substantial decisions, reviews, recommendations, plans or handoffs, invoke the [same-context rewrite](.agents/skills/osgk-same-context-rewrite/SKILL.md) in the producing conversation. Preserve meaning, necessary conditions and structured metadata; reconcile every writing target. Apply the [documentation writing rules](.openspec-kit/standards/documentation.md#documentation-requirements) to new or materially revised durable documents.
- Before governed OpenSpec mutation, run the [exact-version preflight](.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work). Generated `openspec-*` workflows are project-owned; custom `osgk-*` workflows are kit-owned. Install or upgrade the kit only through repository-root `./osgk` from a qualified canonical checkout.

### Control return and footer

Give the selected workflow's required handoff, then one thematic break and the footer below. Use one bullet per field, bold labels, the listed order, and one concise value per line. Do not replace it with a paragraph, italic sentence or compact inline summary.

Omit Target and Authorized entry outside GOVERNED. Omit other conditional fields only when inapplicable. Do not include Approved scope in the footer.

---

- **Working mode:** <GOVERNED | OPERATE | DIRECT | READ-ONLY>
- **Target:** <kind / identity; GOVERNED only>
- **Authorized entry:** <owner-authorized entry; GOVERNED only>
- **Authority evidence:** <concise provenance and applicable approval>
- **Current workflow / gate:** <current workflow and gate, when applicable>
- **Branch:** <freshly observed branch, when applicable>
- **Checkpoint / commit:** <trusted checkpoint and remaining dirt, when applicable>
- **Next recommended action:** <one eligible next action; None when none>

**Control returned because:** <Complete | Approval required | Blocked> — <concrete reason>.

The pure footer renderer is an optional formatting helper, including on the Pi-through-Paseo path. Calling it is not required; the assistant response must follow the footer presentation above whether authored directly or rendered. Tool or TUI display does not replace placing the footer in the assistant response. The footer reports qualified state; it grants no authority or permission.

Only the [specified whole-response handoff exceptions](.openspec-kit/standards/workflow-rules.md#handoff-and-final-footer) omit this ordinary footer.

Read the linked subsection and triggered skill/standard for exact mechanics when applicable. Remote-only advisors follow [External advisory work](.openspec-kit/standards/external-advisory.md).
<!-- END OPENSPEC GOVERNANCE KIT -->
