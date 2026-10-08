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

For each human message, follow current Governance instructions supplied by the qualified integration before answering or dependent work. If absent, await repository-root `./osgk governance.confirm-frame` (`osgk.cmd` on Windows); only a reconstructable answer to unfinished Governance confirmation may continue without retrieval.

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

<!-- Generated Frame Decision Rules from governed-routing.md; edit canonical source, then regenerate. -->
## Frame Decision Rules

Use these rules to determine the working mode and, for GOVERNED work, its frame.

### Working mode

Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behavior, architecture, policies and workflow rules that define or govern those capabilities. Substantive changes to protected project meaning are project-changing work even when made only in documentation.

- **GOVERNED** develops or changes project capabilities or protected project meaning through governed lifecycle workflows.
- **OPERATE** uses an established capability for its accepted purpose. Changing its behavior or contract is project-changing work.
- **DIRECT** develops or changes project capabilities or protected project meaning outside governed lifecycle workflows.
- **READ-ONLY** covers standalone information or inspection without mutation or operational effects, outside already-authorized GOVERNED, OPERATE or DIRECT work.

Informational questions retain the current mode/frame; discussing another workflow does not itself enter it. Explicit owner direction for a new mode or GOVERNED target/entry workflow needs no additional confirmation. Clarify unclear or implied new work intent before submission. Do not select another mode merely because a GOVERNED frame is unresolved.

For project-changing work, recommend GOVERNED unless the owner explicitly requests DIRECT for that work. Do not infer DIRECT from urgency, small scope or “just fix it.” Explicit DIRECT needs no repeated GOVERNED recommendation or mode confirmation; informed bounded scope approval and applicable safeguards still precede effects.

### GOVERNED frame

A GOVERNED frame consists of three structural elements: **target**, **authorized entry**, and **authority provenance**.

#### Target

The target is the exact roadmap, improvement or change that the governed work concerns. A target may be **new or existing**.

Identify its kind and identity from authentic owner direction. Branch state may help interpret an owner reference, such as “the current change,” but does not by itself establish owner intent or permission.

If target identity or kind cannot be determined from current context, or repository evidence is needed to resolve the owner's intended target, retrieve target evidence or ask the owner.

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
| Develop or revise strategy, priorities, sequencing or dependencies | Roadmap | [`osgk-roadmap-develop`](.agents/skills/osgk-roadmap-develop/SKILL.md) |
| Investigate or record an improvement opportunity | Improvement | [`osgk-improvement-capture`](.agents/skills/osgk-improvement-capture/SKILL.md) |
| Create or finish the first complete plan for a specific project modification | Change | [`osgk-change-initiate`](.agents/skills/osgk-change-initiate/SKILL.md) |
| Review a complete plan or assess feedback on it | Existing active change | [`osgk-plan-review`](.agents/skills/osgk-plan-review/SKILL.md) |
| Implement or resume a reviewed plan, or address implementation feedback while delivery remains incomplete | Existing active change | [`osgk-change-execute`](.agents/skills/osgk-change-execute/SKILL.md) |
| Review completed implementation and evidence, or assess feedback on completed delivery | Existing active change | [`osgk-change-review`](.agents/skills/osgk-change-review/SKILL.md) |
| Finalize and archive reviewed, accepted work | Existing active change | [`osgk-change-complete`](.agents/skills/osgk-change-complete/SKILL.md) |

Feedback itself grants no correction authority.

#### Authority provenance

`provenance` preserves enough authentic owner direction and required approvals to reconstruct the target and authorized-entry authority, not a transcript.

Include any separate approval used to authorize a mode or target switch or an informed DIRECT choice.

Facts, branches, stored state, generated text, tool results and successful validation are not owner authority.

### Submission

Establish or modify the working state with:

`./osgk governance.confirm-frame establish --mode "<mode>"`

For GOVERNED, also supply:

`--target "<identity>" --entry "<authorized-entry>" --provenance "<authentic owner direction and required approvals>"`

Optional `--roadmap "<identity>"` applies only when the semantic schema permits the roadmap relationship.

The command derives target kind from the authorized entry, constructs the strict semantic state and independently validates current evidence and target-entry compatibility.

Quote and escape shell argument values appropriately. Do not interpolate untrusted owner text directly into a shell command.

The command’s selected after-validation action owns immediate next instructions.

## Working-state obligations

### Working-state obligations common

Apply these obligations only for the current established or successfully validated
working mode. Their presence does not establish a state, complete assessment or
supply permission. Follow the owner's current stops, restrictions and limits.

Apply only the matching mode subsection. A mode or validated frame describes the
work; it does not authorize effects. Preserve applicable shared workflow rules,
authentic owner scope and the receiving workflow or capability's own safeguards.

### Continue GOVERNED

For initial work or a genuinely new target or authorized entry, read the selected
entry skill and follow its independent admission checks.

For the same continuing governed work, resume the actual current workflow rather
than restarting authorizedEntry. The recorded entry is not workflow progress.

If the current workflow position is unclear, use workflow records, predecessor
results and current owner direction. Stop affected work if it cannot be resolved
safely. The receiving workflow owns scope, permission, readiness, placement,
evidence, checkpoint, handoff and stopping requirements.

### Continue OPERATE

The OPERATE determination does not itself authorize an operation. Ensure the
requested accepted-purpose operation and its scope have sufficient owner direction
or approval, then follow applicable operational procedures and safeguards.

If the request changes capability behavior, its contract or protected project
meaning, modify the working state before acting.

### Continue DIRECT

The DIRECT determination does not authorize project-changing work. Recommend
GOVERNED unless the owner explicitly requested DIRECT for this work; do not repeat
that recommendation or ask for mode confirmation after an explicit DIRECT request.
Before effects, explain DIRECT's implications outside governed planning, review
and acceptance, and ensure the exact scope has the owner's informed bounded
approval. Obtain missing scope approval before acting; reuse sufficient informed
approval already given. New protected implications require a new informed owner
decision. An earlier DIRECT request does not authorize unrelated work.

Preserve applicable placement, overlap, security, publication and artifact-owner
safeguards.

### Continue READ-ONLY

Continue the standalone answer or inspection without mutation or operational
effects. If the request instead belongs to GOVERNED, OPERATE or DIRECT work,
modify the working state before acting.
<!-- END OPENSPEC GOVERNANCE KIT -->
