# Get started using OSGK

This guide begins after OSGK is installed in your project. For prerequisites,
the qualified Pi/Paseo route, installation, upgrade, or recovery, use the
canonical [install-or-upgrade guide](install-or-upgrade.md).

## Ask for the outcome you need

Describe the result in ordinary language. The agent checks your intent before
continuing and asks when a missing decision affects what it may do.

## Choose a working mode

A working mode describes the kind of work, not unlimited permission. Describe
your outcome or name a mode explicitly:

| Mode | Purpose | Example request |
| --- | --- | --- |
| **GOVERNED** | Change capabilities, requirements, architecture or governing rules through the planning/review lifecycle. | “Use GOVERNED to plan a change that adds CSV export.” |
| **OPERATE** | Use an existing capability for its accepted purpose, without changing its behavior or contract. | “Run the existing monthly report for September using these inputs.” |
| **DIRECT** | Explicitly approved project changes outside the governed lifecycle. | “Use DIRECT to correct this typo in docs/help.md; change nothing else.” |
| **READ-ONLY** | Standalone questions or inspection, without mutation or operational effects. | “Inspect the export implementation and explain it; make no changes.” |

The agent recommends GOVERNED for project changes unless you explicitly choose
DIRECT. DIRECT omits that lifecycle for the work; the agent still explains the
implications and obtains any missing approval for the exact changes. Urgency or
a small edit does not imply DIRECT. Naming OPERATE does not approve unspecified
operations; provide their inputs and scope.

To change direction, say so—for example, “Stop implementation; inspect this
failure only.” Restrictions and withdrawn permission apply immediately. Additional
DIRECT scope can require approval without requiring another mode. Related
informational questions stay with their authorized work; they do not automatically
switch to READ-ONLY. Mixed or unclear requests may need one specific clarification.

## Understand confirmation

Confirmation checks the current mode and authority. For GOVERNED work, it also
identifies the exact roadmap, improvement or change, the workflow entry you
authorized, and the source of that authority. This record is called a frame.
It records entry authority, not current lifecycle progress.

The qualified Pi extension supplies turn-specific Governance instructions once
for each delivered human message, including clarification replies. Stable policy
comes from project AGENTS.md. Internal tools and model continuations receive no
additional automatic packet. Missing or stale required context stops affected
work; it never grants permission.

Answer clarification questions naturally; no special phrase is required. The
agent assesses your reply with the question and current conversation. A clear
answer should not trigger the same question again. An unchanged mode/frame needs
no resubmission. A clear authorized change is validated against current facts;
rejection or withdrawal does not revive older permission.

Ongoing governed work resumes its actual workflow/gate rather than restarting
the original entry. Each receiving workflow retains its own admission checks.
Confirmation, facts, history and successful validation grant no effect permission.

If automatic instructions are absent, explicit CLI retrieval is available. It
is limited manual assistance, not equivalent automatic delivery or qualified
native-history continuity. See [manual CLI recovery](agent-action-runtime.md#manual-cli-retrieval-and-recovery).
You normally ask for an outcome; the agent runs the commands.

## Follow the lifecycle

For a project change, OSGK keeps the target, authority, scope, evidence,
checkpoint, and next decision visible. Most work uses these owner actions:

1. **Change Initiate** turns one authorized outcome into a complete plan.
2. **Plan Review** challenges that plan before implementation.
3. **Change Execute** implements and proves the stable plan.
4. **Change Review** checks delivery and presents any Human Acceptance items.
5. **Change Complete** synchronizes specifications and archives an accepted
   change.

Use **Roadmap Develop** first when one strategic objective genuinely requires
multiple sequenced changes. Use **Improvement Capture** when you want to
preserve an evidence-backed opportunity without authorizing implementation.

The agent continues through automatic review handoffs. It returns control when
the requested result is complete, one exact approval or human judgment remains,
or a concrete blocker prevents safe progress.

## Use an external advisor for independent reasoning

During an eligible lifecycle phase, you can ask an external agent with GitHub access to provide independent advice through the [External Advisory procedure](../standards/external-advisory.md). Its reasoning starts read-only. Improvement Capture alone can later use the existing improvement packet and draft-PR route after exact owner approvals.

This is particularly useful when you want a more capable or higher-reasoning model to do intensive research, exploration, planning, architecture, review, or significant document drafting. The external advisor can develop detailed recommendations or a blueprint for the governed agent to use, but the governed workflow retains local validation, required decisions, writes, acceptance, and lifecycle authority.

You can ask your governed agent to prepare the advisory assignment, or start directly with the external advisor. External Advisory is optional; the governed agent can perform the complete lifecycle without it.

## Know what you control

Planning approval does not authorize implementation. Passing tests does not
substitute for Human Acceptance. Acceptance does not authorize completion,
publication, deployment, or another external effect unless you grant that
authority explicitly.

Each final handoff states the current lifecycle position, checkpoint, and one
eligible next action. You can ask a question at any time without changing the
active phase or granting new authority.

## Find detailed guidance

- [Kit overview](../README.md) — owner workflow and primary references.
- [Action inspection](agent-action-runtime.md#inspect-and-edit-an-action) — source-backed commands, routing, facts, rules and effects; the catalog is not printed into every turn.
- [Governance rules](../standards/governed-routing.md) — the decision rules used
  by the agent, for readers who need the exact contract.
- [Install or upgrade](install-or-upgrade.md) — the single user procedure for
  setup, upgrade, recovery, compatible harnesses, and the Pi extension.
- [Improvement proposals](improvement-proposals.md) — capture and disposition
  an opportunity without silently creating roadmap or change scope.


### Reference-only actions and stable project policy

The three actions reference generated AGENTS policy. Required current context must be qualified; missing or stale instructions stop dependent work. See [the runtime guide](agent-action-runtime.md#generated-stable-rules). No live reload or activation follows from generation.

### Simplified confirmation and working mode guidance

Establish clarifies missing intent and validates a complete authorized state.
Continue retains an applicable state or submits an authorized change. After
Validation returns the matching continuation instructions. Clear explicit
direction needs no repeated mode/target confirmation. Unresolved decisions stop
dependent work, while safe resolving inspection and recovery remain available.
DIRECT still requires an explanation of implications and any missing approval
for exact changes; receiving-workflow gates remain independent. See
[Working mode guidance](../../AGENTS.md#working-mode-guidance).
