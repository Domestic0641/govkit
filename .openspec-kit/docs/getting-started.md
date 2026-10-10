# Get started using OSGK

OSGK helps you work with an AI agent while keeping the purpose, boundaries and decisions of project work clear.

Describe the outcome you want. You normally do not need to select internal commands.

This guide assumes the Kit is installed in your project. For initial setup, the Pi extension and compatibility checks, see [Install or upgrade](install-or-upgrade.md).

## Ask for the outcome you want

You can begin with an ordinary request, such as:

> Plan a change to add CSV export to the reporting application.

The agent evaluates the request, identifies the appropriate working mode and establishes any information needed to proceed.

You can also specify a mode, a particular change or an authorized workflow when you already know what you want.

The agent should not require you to repeat decisions it can establish reliably from your current request and conversation.

## Choose a working mode

OSGK distinguishes four ways of working.

| Working mode | When to use it |
|---|---|
| **GOVERNED** | Develop or change project capabilities, requirements, architecture or governing rules through defined OSGK workflows. |
| **OPERATE** | Use an established project capability for its accepted purpose, without changing its behavior or contract. |
| **DIRECT** | Make an explicitly authorized project change outside the governed lifecycle, with the implications and exact scope understood. |
| **READ-ONLY** | Ask standalone questions or inspect information without changing project files or producing operational effects. |

### Examples

**GOVERNED**

> Use GOVERNED to plan a change that adds an Excel export feature.

The agent uses the applicable change workflows and preserves planning, review, implementation and acceptance decisions.

**OPERATE**

> Generate this month's report using the existing reporting tool and these inputs.

The agent uses an existing capability. OPERATE does not authorize changing that capability or performing unspecified operations.

**DIRECT**

> Use DIRECT to correct this typo in docs/help.md. Make no other changes.

The agent explains the implications of working outside the governed lifecycle and checks that the particular edit and its scope are authorized. A small or urgent change is not automatically DIRECT.

**READ-ONLY**

> Inspect the export implementation and explain why the output contains duplicate rows. Do not change anything.

The agent can inspect and explain but cannot mutate the project or perform operational effects under that standalone request.

For project-changing work, the agent recommends GOVERNED unless you explicitly request DIRECT for the work. An explicit DIRECT choice should not trigger another recommendation to use GOVERNED, although missing approval for specific effects must still be resolved.

## Working mode confirmation

For each eligible human message delivered to a session with the qualified Pi extension, the agent receives automatic Governance instructions.

The agent reviews your latest message **in the context of the existing conversation** to determine whether it should:

- Continue under the existing working mode and, where applicable, governed frame.
- Establish a new mode or frame because you have clearly changed direction.
- Ask a specific question when your intended work or required authority remains unclear.

For example, if you are already executing an approved change and ask how a test works, the agent should not automatically switch to READ-ONLY and abandon the change.

If you say, “Stop implementation and only investigate this problem,” the agent must assess that new direction and apply any withdrawal or restriction immediately.

If the agent asks a clarification question, you can answer naturally. Your answer is assessed in conversation; it does not require a special confirmation phrase.

An unchanged mode or frame does not require resubmission.

**Confirmation establishes the applicable working context. It does not itself authorize implementation, publication, installation or other effects.** Each receiving workflow and operation retains its own checks.

Automatic delivery requires the compatible extension to be loaded and qualified. Installing the Kit's files alone does not provide that behavior.

For the technical explanation, see [Working mode confirmation](governance-confirmation.md).

## GOVERNED targets

GOVERNED work always concerns a particular target.

There are three target types.

| Target | Meaning |
|---|---|
| **Roadmap** | A strategic objective organizing priorities, dependencies or a sequence of changes. |
| **Change** | One bounded project modification developed through planning, implementation, review and completion. |
| **Improvement** | An opportunity, problem or idea to investigate and record before deciding whether to pursue it. |

A target may already exist or may be newly created through an authorized workflow.

A roadmap can coordinate multiple changes, but **not every change requires a roadmap**. A coherent standalone change can proceed through the change lifecycle on its own.

When a roadmap applies, its intended relationship with a change is established during planning. The change's protected requirements and decisions are owned by the change, not inferred from a roadmap pointer.

Improvement Capture records an opportunity; it does not independently authorize implementing it.

## Governed lifecycle workflows

The following workflows define how GOVERNED work progresses.

### 1. Roadmap Develop — plan the larger direction

Use [Roadmap Develop](../../.agents/skills/osgk-roadmap-develop/SKILL.md) when one strategic objective needs several coordinated or sequenced changes.

For example:

> Develop a roadmap for moving our reporting processes from Power BI transformations to a reusable ETL framework.

A roadmap helps decide what to tackle, in what order and why. Its item statuses
are informational snapshots, not lifecycle gates or command pointers.

You may request a strategy correction while working on a change. The agent
preserves that change and qualifies a separate default-based roadmap workspace,
or gives one exact owner-started destination/return handoff if the host cannot
move safely. The strategy uses its existing confirmation and Review; publication
is separately authorized and verified or remains pending. Return to your
unchanged change without repairing pointers or synchronizing branches. See the
[owner journey](governed-git-lineage.md#correct-strategy-without-disrupting-an-active-change).

Roadmap Develop is not a mandatory step before every change. An individual change can be initiated without a roadmap when no roadmap is applicable.

### 2. Change workflows — deliver a bounded outcome

An individual project change moves through the following lifecycle.

**Change Initiate**

[Change Initiate](../../.agents/skills/osgk-change-initiate/SKILL.md) establishes the intended result and develops a complete plan, including applicable requirements, design, tasks, evidence and acceptance expectations.

**Plan Review**

[Plan Review](../../.agents/skills/osgk-plan-review/SKILL.md) challenges the complete plan before implementation. The review considers correctness, sufficiency, complexity, evidence and alignment with the authorized outcome.

**Change Execute**

[Change Execute](../../.agents/skills/osgk-change-execute/SKILL.md) implements the reviewed plan, carries out eligible verification and records the actual result.

**Change Review**

[Change Review](../../.agents/skills/osgk-change-review/SKILL.md) independently assesses completed delivery and its evidence, identifies any necessary corrections and presents remaining Human Acceptance decisions.

**Change Complete**

[Change Complete](../../.agents/skills/osgk-change-complete/SKILL.md) performs eligible final reconciliation, accepted-specification synchronization and archival after its exact completion and integration gates are satisfied.

These are distinct workflows, but you do not need to invoke each transition manually.
Completion checks the prospective merge tree so historical roadmap content cannot
silently replace current strategy. It preserves accepted change truth and, once
at the end, returns any warranted strategic correction separately. Pending
strategy work is not failed delivery; final-objective archive belongs to Roadmap
Develop. See [completion safety](governed-git-lineage.md#complete-without-promoting-historical-strategy).

#### When the plan needs correction

**Change Update** revises an existing change plan when feedback or evidence shows that the reviewed plan is materially incomplete or inaccurate.

The corrected plan returns to Plan Review before its changed meaning is implemented. Change Update is not a routine extra step in every change.

Implementation-only defects can be corrected through the appropriate Execute route without necessarily changing the approved plan.

### 3. Improvement Capture — investigate an opportunity

Use [Improvement Capture](../../.agents/skills/osgk-improvement-capture/SKILL.md) when you have identified a possible enhancement, defect or recurring problem but are not ready to authorize a change.

For example:

> Capture an improvement opportunity: test plans are becoming too large for the agent to execute reliably.

The agent helps investigate and present the opportunity, then requests the exact permission needed before preserving it in the repository.

Capture does not add automatic roadmap or change scope. Later adoption and any external submission are separate decisions.

See [Improvement proposals](improvement-proposals.md).

## What happens automatically?

OSGK is designed to continue authorized work without requiring your involvement at every routine transition.

For example, after Change Initiate completes a plan, it can hand directly to Plan Review. After Change Execute finishes delivery, it can hand directly to Change Review.

A normal checkpoint, completed subtask or question the agent can resolve through authorized inspection is not, by itself, a reason to return control to you.

The agent returns control when:
- The authorized outcome is complete.
- A specific owner approval, acceptance decision or substantive judgment is required.
- A genuine blocker prevents safe progress.

**Automatic handoff does not mean automatic permission.**

Planning approval does not automatically authorize implementation. Passing tests does not replace Human Acceptance. Acceptance does not grant unrelated publication, deployment or installation permission.

If a change becomes materially broader than authorized, the affected work must return through the appropriate decision process.

## Use an external advisor

For research, architecture, planning, significant writing or independent review, you can ask an external advisor to examine a specific repository checkpoint.

The advisor can develop a detailed analysis, document drafts, implementation recommendations and a review packet.

The external advisor does not become the governed agent. Your local governed agent retains lifecycle admission, host checks, Stage 2 decisions, implementation authority and Human Acceptance.

See [External Advisory](../standards/external-advisory.md).

## If confirmation is unavailable

If automatic Governance instructions do not arrive, the agent may use the repository-root confirmation CLI for bounded recovery when the current source and context can be qualified.

Manual retrieval can provide instructions and validate explicit input, but it does not recreate the extension's automatic delivery or qualified Pi session history.

Missing, stale or uncertain required context must not be treated as permission to continue affected work.

See [Manual confirmation and recovery](governance-confirmation.md#manual-confirmation-and-recovery).

## Further guidance

- [Install or upgrade](install-or-upgrade.md) — prepare the project and Pi extension.
- [Working mode confirmation](governance-confirmation.md) — understand mode/frame qualification and recovery.
- [Governed branches and worktrees](governed-git-lineage.md) — understand repository placement.
- [Governance rules](../standards/governed-routing.md) — inspect the authoritative mode and frame definitions.
- [Agent action framework](agent-action-runtime.md) — inspect how commands, actions and rules are assembled.
