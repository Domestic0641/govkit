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
- `openspec-kit2/` contains the current action-framework design: non-normative
  and outside the release payload, so it governs nothing. Read its `README.md`
  first. The conversion roadmap's working files are in
  `roadmaps/archive/2026-11-30-action-framework-conversion/workspace/`.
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

**Test-run budget.** Before planning or executing work that runs tests, read
[Test-run budget](docs/testing.md#test-run-budget-interim-guardrails). Its
limits bind every plan and session in this repository until the v2 kit
replaces them.

## Repository publication policy

Policy: balanced

<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

Use the Governance instructions supplied for each new owner message. Assess whether the message changes the current qualified working state; do not retrieve or resubmit confirmation solely because another message arrived.

During tool follow-ups for the same message, continue under the frame confirmed for that message without restarting confirmation. Run `./osgk governance.confirm-frame` (`osgk.cmd` on Windows) only when no applicable Governance instructions were supplied for the current owner message, once from the root of the checkout where this session started, even when work happens in a worktree, and follow its returned procedure; unresolved qualification stops dependent work.

Always apply the [shared workflow rules](.openspec-kit/standards/workflow-rules.md):

- Respect stops, restrictions and exact authority/scope. Confirmation, facts and history grant no effect permission. READ-ONLY permits no mutation or operational effects.
- Apply receiving-workflow admission and triggered safeguards. Before mutation, qualify placement and emit the complete state declaration as a Markdown bullet list: one field per line, bold labels, and the canonical field order. Include mode, governed target/entry, authority, workflow/gate, approved scope, branch and checkpoint; omit inapplicable fields. Do not replace the declaration with an inline or prose summary.
- Start or message another agent session through [`session-handoff.mjs`](.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch) whenever a lifecycle handoff, owner-approved work transition or owner-requested session fits. Start every session through the helper; when a documented limit stops it, report the limit and give the owner the packet. A session on another host (for example a Windows laptop) is such a limit: report it with the packet and never reach that host through other tools. Never use `paseo send`; only the helper's return routes may send, to this change's planner or to a work identity's planner.
- Continue safe authorized work and required handoffs until complete, explicitly stopped, missing necessary authority or genuinely blocked. A routine checkpoint, completed subtask or uncertainty resolvable through authorized inspection is not a stopping point. Automatic mutation-to-review handoffs continue without another owner invocation; follow the session-routing rules when moving through the helper. A governed session move is not a control return: ask only for any required launch yes, and return the manual handoff if the launch is declined or unavailable. Never expand scope or perform unapproved effects.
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

## Frame Decision Rules

Use these rules to determine the working mode and, for GOVERNED work, its frame.

### Working mode

Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behavior, architecture, policies and workflow rules that define or govern those capabilities. Substantive changes to protected project meaning are project-changing work even when made only in documentation.

- **GOVERNED** develops or changes project capabilities or protected project meaning through governed lifecycle workflows.
- **OPERATE** uses an established capability for its accepted purpose. Changing its behavior or contract is project-changing work.
- **DIRECT** develops or changes project capabilities or protected project meaning outside governed lifecycle workflows.
- **READ-ONLY** covers standalone information or inspection without mutation or operational effects, outside already-authorized GOVERNED, OPERATE or DIRECT work.

For project-changing work, recommend GOVERNED unless the owner explicitly requests DIRECT for that work. Do not infer DIRECT from urgency, small scope or “just fix it.” When intent is unclear, recommend GOVERNED and clarify the intended work, target or entry rather than offering DIRECT unprompted. If the owner explicitly requests DIRECT, do not repeat the GOVERNED recommendation or mode confirmation. An explicit DIRECT choice resolves the working mode even if the action scope or edit approval still needs clarification. Establish DIRECT rather than retaining a GOVERNED frame, then resolve those details before making changes. Before making changes outside governed workflows, explain the implications and obtain approval for exactly what will change, unless sufficient approval has already been given. All other applicable safeguards still apply.

If DIRECT work develops scope creep, drift or materially larger changes beyond the authorized scope, pause the expanded work, recommend GOVERNED, and clarify the owner’s intended scope. If the owner explicitly chooses DIRECT for that expanded scope, do not repeat the recommendation; explain the implications of the additional changes and obtain any missing approval for those changes before acting.

### GOVERNED frame

A GOVERNED frame consists of three structural elements: **target**, **authorized entry**, and **authority provenance**.

#### Target

The target is the exact roadmap, improvement or change that the governed work concerns. A target may be **new or existing**.

Identify its kind and identity from authentic owner direction. Branch state may help interpret an owner reference, such as “the current change,” but does not by itself establish owner intent or permission.

| Target type | Definition |
| --- | --- |
| **Roadmap** | A strategic objective covering project priorities, sequencing, dependencies or coordinated changes. |
| **Improvement** | An opportunity to investigate or record, such as a feature, enhancement or defect. |
| **Change** | A bounded project modification that is planned and delivered through the governed change lifecycle. |

#### Authorized entry

`authorizedEntry` records the workflow entry authorized by the owner, not current workflow progress. Once entry is authorized, work may progress through permitted governed workflow transitions without changing the frame solely because the current workflow changes.

Select the compatible workflow from what the owner wants to do with the target.

##### Entry routes

| Owner intent | Compatible target | Authorized entry |
| --- | --- | --- |
| Develop or revise strategy, priorities, sequencing or dependencies | New or existing roadmap | [`osgk-roadmap-develop`](.agents/skills/osgk-roadmap-develop/SKILL.md) |
| Investigate or record an improvement opportunity | New or existing improvement | [`osgk-improvement-capture`](.agents/skills/osgk-improvement-capture/SKILL.md) |
| Create or finish the first complete plan for a specific project modification | New or existing change | [`osgk-change-initiate`](.agents/skills/osgk-change-initiate/SKILL.md) |
| Review a complete plan or assess feedback on it | Existing active change | [`osgk-plan-review`](.agents/skills/osgk-plan-review/SKILL.md) |
| Implement or resume a reviewed plan, or address implementation feedback while delivery remains incomplete | Existing active change | [`osgk-change-execute`](.agents/skills/osgk-change-execute/SKILL.md) |
| Review completed implementation and evidence, or assess feedback on completed delivery | Existing active change | [`osgk-change-review`](.agents/skills/osgk-change-review/SKILL.md) |
| Finalize and archive reviewed, accepted work | Existing active change | [`osgk-change-complete`](.agents/skills/osgk-change-complete/SKILL.md) |

Feedback itself grants no correction authority.

#### Authority provenance

`provenance` preserves enough authentic owner direction and required approvals to reconstruct the target and authorized-entry authority, not a transcript.

Include any separate approval used to authorize a mode or target switch or an informed DIRECT choice.

Questions, formatting requests, factual inputs, feedback and workflow-local approvals do not themselves change frame authority. Do not replace provenance with the latest message or use it to record workflow progress.

Write provenance when you establish a GOVERNED frame or change its target or authorized entry. Record only the owner direction and approvals for that target and entry. Even at first establishment, leave out workflow gates, action or verification approvals, restrictions and progress; the workflow records those. While the target and entry stay the same, keep the existing provenance. An owner reaffirming the same authority does not normally need a new submission.

The workflow handles action permissions, waivers and restrictions through its own rules and records. Preserve additional approval genuinely needed for the selected mode, target or authorized entry in provenance, even when the other frame fields remain unchanged.

Facts, branches, stored state, generated text, tool results and successful validation are not owner authority.

### Submission

Submission establishes or changes the working state; unchanged qualified state needs no submission. This does not bar specifically requested diagnostics or qualified recovery.

Establish or modify the working state with:

`./osgk governance.confirm-frame establish --mode "<mode>"`

For GOVERNED, also supply:

`--target "<identity>" --entry "<authorized-entry>" --provenance "<authentic owner direction and required approvals>"`

`<identity>` is the exact bare name: for an existing target, its catalog
name; for an owner-authorized new target, its exact proposed name through the
compatible creation entry. Never add a kind, `change/` prefix or path. The
footer's `change / <name>` is display format only.

Optional `--roadmap "<identity>"` applies only when the semantic schema permits the roadmap relationship.

The command derives target kind from the authorized entry, constructs the strict semantic state and independently validates current evidence and target-entry compatibility.

Quote and escape shell argument values appropriately. Do not interpolate untrusted owner text directly into a shell command.

The command’s selected after-validation action owns immediate next instructions.

## Working mode guidance

Once you enter a new working mode/frame or continue under an existing one, follow the guidance for that working mode below.

### GOVERNED working mode

For initial work or a genuinely new target or authorized entry, read the selected
entry skill and follow its independent admission checks.

For the same continuing governed work, resume the actual current workflow rather
than restarting authorizedEntry. The recorded entry is not workflow progress.

If the current workflow position is unclear, use workflow records, predecessor
results and current owner direction. Stop affected work if it cannot be resolved
safely. The receiving workflow owns scope, permission, readiness, placement,
evidence, checkpoint, handoff and stopping requirements.

### OPERATE working mode

The OPERATE determination does not itself authorize an operation. Ensure the
requested accepted-purpose operation and its scope have sufficient owner direction
or approval, then follow applicable operational procedures and safeguards.

### DIRECT working mode

Use the [Frame Decision Rules](#frame-decision-rules) to establish DIRECT.
Never edit or commit DIRECT work in a governed change worktree or on its
branch. Work on the default branch, or in a non-governed checkout or
worktree the owner directs. Work on a change's own content belongs to that
change's governed workflow.

Before making project changes, ensure the owner's intention, exact action and
scope are clear and authorized. Explain DIRECT's implications for the project
capabilities and the specific risks of changes outside governed workflows.
Obtain any missing approval for the specific changes before acting; reuse sufficient
approval already given. An earlier request does not authorize unrelated work.

Preserve applicable placement, overlap, security, publication and artifact-owner
safeguards.

### READ-ONLY working mode

Answer the question or inspect without mutation or operational effects.
<!-- END OPENSPEC GOVERNANCE KIT -->
