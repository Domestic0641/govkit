# Agent journey: clear actions and representative sequences

## Provenance and limits

Runtime source: `263d7bab654fac767987b012dc11b7c21735c3ff`. Capture time: `2026-10-04T05:00:14.980Z`. Disposable fixture: `/tmp/osgk-owner-journey-nvj5IF`, commit `682e7aa5d11e869fc1bfc2b8ea183f1678895126`. Each scenario uses an independent synthetic session. No live subject was launched.

[The paired JSON capture](current-agent-journeys.capture.json) retains all 32 scenarios and 132 actual calls, exact argv/stdin/stdout/stderr, exit codes, bytes, hashes and before/after accepted records. Source hashes and this document’s hash are included. The full capture-file hash is recorded in [the delivery evidence](../evidence.md#owner-revision-final-capture-and-reconciliation--2026-10-04). Earlier capture/document bytes remain recoverable at `263d7bab654fac767987b012dc11b7c21735c3ff`; their runtime source was `6850150e761b6b9eb3fda5f904444f136c2d7e6a`. Historical evidence is not rewritten.

CLI outputs below are actual captures. Every human and agent response is an authored illustration of when those calls could occur, not an autonomous observation, authentic approval or lifecycle event. OPERATE/DIRECT examples do not execute their illustrative project effects. Recovery scenarios 30–32 use explicitly instrumented disposable fixture code to exercise actual partial outcomes; their modified source hashes and fault conditions are retained in JSON. Other captures use the checkpointed sources unchanged. No token, billing, caching, reliability or Human Acceptance claim follows.

The standing entry trigger remains in [AGENTS.md](../../../../AGENTS.md). This document shows each instruction surface once rather than repeating acquisition output in every sequence.

## Consolidated revisions

The complete thirteen-point list and its rationale are in [the owner-approved design](../design.md#consolidated-revisions-and-intent). The intent is readable instructions, compact ordinary continuation and one shared approval rule. User intent determines the mode and target; receiving workflows determine readiness and placement. Establishment now compares and checks approval before replacement, without an automatic clear or branch-driven qualification step.

## Governance family at a glance

| Action | Selected by | Variants | Purpose | Accepted-state effect |
| --- | --- | --- | --- | --- |
| `governance.establish-frame` | Empty retrieval, deliberate reset or `establish` without input | default | Select mode/target/entry; compare and check missing approval | None until submitted |
| `governance.continue-governed` | Healthy GOVERNED | entry; legacy nullable | Continue current workflow; recognize directed changes | None |
| `governance.continue-operate` | Healthy OPERATE | default | Continue explicitly directed/approved accepted-purpose scope | None |
| `governance.continue-direct` | Healthy DIRECT | default | Continue explicitly directed/approved scope; check new implications | None |
| `governance.continue-read-only` | Healthy READ-ONLY | default | Continue standalone effect-free information | None |
| `governance.after-establishment` | Successful complete establishment/replacement | GOVERNED entry; legacy nullable; OPERATE; DIRECT; READ-ONLY; placement addition | Enter initial work or resume actual workflow; check actual scope | Persistence already occurred |
| `governance.recover-result` | Actual failure/partial result | unchanged; cleared; established; uncertain; incompatible | Recover according to the known write outcome | Reports actual prior effect |

Commands perform mechanics; declared actions own instructions. Ordinary retrieval and preparation replace only the note. `establish --state -` requires fresh establishment context and records a complete state under the existing guards. It does not certify user approval. Catalog is pure inspection. Nullable frame variants are readable legacy compatibility; standalone discussion now selects READ-ONLY.

## Unique instruction surfaces, with facts and rules

The manifest declares source files, selected sections, included rules and referenced rules. The original clarification reminder is included above each action body from one shared source. Acquisition/preparation includes complete mode/frame/transition rules and target facts; healthy output carries compact mode meaning and relevant references. A reference does not silently append a full rule body.

### Establish-frame: initial acquisition with all included rules and facts

Exact command: `./osgk governance.confirm-frame`. Capture: `scenarios[id=26].calls[0]`. Stdout: 14,684 UTF-8 bytes.

Source: [governance-establish-state.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-establish-state.md).

Full actual stdout:

````text
No working state is established.

Action: governance.establish-frame

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

**Establish or update the working state**

Use this procedure when starting work or when the user's intended mode, target or entry has changed. If state is already recorded, compare it with the proposed state; do not clear it just to make that comparison.

1. Read the user's latest message in conversation context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the rules below. Ask only for information needed to resolve unclear intent or permission.
3. For GOVERNED, identify the user's intended roadmap, change or improvement. Look for matching existing targets in Facts → `target.catalog`. If none matches, or the user wants a new target, propose a new one and ask them to confirm unless their direction already identifies and authorizes it. Resolve ambiguous names and catalog coverage limits before calling a target new. Read selected records only when needed to identify the target or its compatible entry.
4. Identify the workflow the user has authorized using the Entry routes table. Record the applicable direction in `authority.provenance`, including any additional user approval for the mode, target or entry. The receiving workflow checks its own readiness and placement.
5. Follow [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) below to determine whether approval is needed. Compare with prior mode/target when state exists, or when this procedure follows a deliberate reset. While a decision is pending, stop affected work. Do not repeat approval already supplied by the user.
6. Append any additional user approval to the GOVERNED provenance, then submit the complete state to `./osgk governance.confirm-frame establish --state -`. The command validates and writes that state; it does not verify user approval. For GOVERNED, supply the target, authorized entry and provenance. For other modes, supply only `workingMode`.
7. Read the result and follow the returned after-establishment instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat the submission.

Example semantic input for authorized governed work:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":"osgk-change-initiate","provenance":["User requested: Plan a new change named foo."]}}}
```

For standalone information, use `{"workingMode":"read-only"}`. OPERATE and DIRECT use the same shape with their selected mode. The CLI supplies schema identities.

## Determine the current working mode and governed frame

### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection, including questions about another
target, do not change its mode or target unless the user directs work there.

### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

For protected changes, follow the shared transition-approval rule below.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. This includes discussion of
protected meaning or named targets before workflow authorization. Reuse that
understanding when the user later directs governed work. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

Use establishment to resolve the proposed working mode and, for GOVERNED, the
intended target and authorized entry. Compare with recorded state, or with the
previous mode/target if this follows a deliberate reset.

- Initial establishment or the same mode/target needs no additional transition
  approval. Same-target entry changes need the user's direction for that entry,
  not another target-approval question.
- For a changed mode/target, explicit user direction approving that exact change
  is sufficient. Otherwise explain the proposed mode, target and entry, why the
  change is needed, and ask the user to approve it before submitting state.
- For DIRECT protected work, explain the implications of proceeding outside
  governed planning, review and acceptance, recommend GOVERNED, and confirm the
  user's informed bounded choice unless current direction already supplies it.
  Apply this again only when added scope introduces new protected implications.
- OPERATE and DIRECT require explicit user direction or approval for the actual
  action scope. Use approval already given when it remains sufficient; ask when
  scope or permission is missing or unclear.

While approval or clarification is pending, retain the recorded state and stop
work affected by the unresolved decision. Approval permits only the proposed
step. Rejection forbids that proposal and leaves state unchanged; it does not
restore withdrawn permission. An unclear answer keeps the decision pending.
Apply user stops, limits and revocations immediately, even if storage fails.

Questions, different activities within the same mode and permitted workflow
handoffs do not themselves require state replacement. A new workflow outside
existing authority or action on another governed target does. Workflow readiness
and placement remain with the receiving workflow. Reset is available when state
should deliberately be cleared; it is not required before comparing or approving
a replacement. Follow the shared question rule when the user replies.

## Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

### Governed target

A target can be a new or existing roadmap, change or improvement. Explicit user
meaning outranks branch names. Consider the conversation, branch/worktree and
catalog together; a branch is evidence, not an instruction to select its target.
The establishment procedure supplies the candidate list under Facts →
`target.catalog`, including local active, archived and branch-only targets,
source paths and coverage limits. Inspect that list before a narrow selected-
target read. It does not enumerate unknown remote-only targets.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective covering priorities, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A bounded project modification with a plan and completion criteria. Look under `openspec/changes/<identity>/` and its canonical branch. |
| Improvement | An opportunity to investigate, such as a feature, enhancement or defect. Use the project's packet paths under `improvements/`. |

Check catalog sources and coverage before declaring an identity new. Partial or
unreadable evidence cannot prove absence; use a narrow selected-target read to
resolve it. Do not recreate an existing or archived identity. Archived targets
remain historical unless their owning workflow supplies an applicable route.

#### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Standalone questions or inspection
without workflow authorization use READ-ONLY, including questions about a target.
Clarify ambiguous requests for consequential work. Nullable entry shape remains
readable legacy compatibility, not a recommended second discussion mode.
Receiving workflows independently check readiness, scope and permission.

##### Entry routes

Use this table to identify the requested workflow and compatible target. The
intent descriptions explain what each workflow handles; they do not certify
the target's readiness. The receiving skill checks prerequisites and permitted
work after frame establishment.

| User intent | Compatible target | Authorized workflow |
| --- | --- | --- |
| Develop or revise project strategy, priorities, sequencing or dependencies | New or existing roadmap | [`osgk-roadmap-develop`](../../.agents/skills/osgk-roadmap-develop/SKILL.md) |
| Investigate and record an improvement opportunity, such as a new feature, enhancement or bug fix | New or existing improvement | [`osgk-improvement-capture`](../../.agents/skills/osgk-improvement-capture/SKILL.md) |
| Create or finish the first complete plan for a specific project modification | New or existing active change | [`osgk-change-initiate`](../../.agents/skills/osgk-change-initiate/SKILL.md) |
| Review or provide feedback on a complete plan, including proposed revisions after implementation has started | Existing active change | [`osgk-plan-review`](../../.agents/skills/osgk-plan-review/SKILL.md) |
| Implement or resume a reviewed plan, or address implementation feedback while delivery is incomplete | Existing active change | [`osgk-change-execute`](../../.agents/skills/osgk-change-execute/SKILL.md) |
| Review or provide feedback on completed implementation and its supporting evidence | Existing active change | [`osgk-change-review`](../../.agents/skills/osgk-change-review/SKILL.md) |
| Finalize and archive reviewed, accepted work | Existing active change | [`osgk-change-complete`](../../.agents/skills/osgk-change-complete/SKILL.md) |

Plan Review concerns the plan, whether implementation is unstarted, partial or
complete. An unfinished first plan returns to Change Initiate. Feedback on
unfinished implementation stays with Change Execute; proposed plan revisions
pass through Plan Review before execution resumes. Completed delivery is ready
for Change Review, not necessarily accepted. Feedback alone does not authorize
every suggested modification; explanatory questions need not enter formal review.

##### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep the relevant direction and append any additional user approval used for
the mode, target or entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results, CLI establishment success and stored
state are not user approval.

## Facts

For target selection and compatible entry: compare matching existing targets or propose a new target. Coverage limits cannot prove absence. Branch supports placement, not intent.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-owner-journey-nvj5IF
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-owner-journey-nvj5IF
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

| kind | identity | status | path | source | branch |
| --- | --- | --- | --- | --- | --- |
| "change" | "draft-change" | "active" | "openspec/changes/draft-change/.openspec.yaml" | "current worktree" | "change/draft-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "cli-agent-actions" | "active" | "roadmaps/cli-agent-actions/roadmap.md" | "current worktree" | — |

Default branch: unknown. Default worktree: unknown.

Coverage: complete for inspected local sources. Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected.

| source | status | diagnostic |
| --- | --- | --- |
| "roadmaps" | "inspected" | null |
| "openspec/changes" | "inspected" | null |
| "improvements/features" | "inspected" | null |
| "improvements/bugs" | "absent" | null |
| "roadmaps/archive" | "absent" | null |
| "openspec/changes/archive" | "absent" | null |
| "improvements/archive" | "absent" | null |
| "refs/heads/journey-recovery" | "inspected" | null |
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.
````

Source: [establishment procedure](../../../../.openspec-kit/config/agent-actions/procedures/governance-establish-state.md), Common. Preparation while state exists uses this same source/body; the heading and Facts report the actual retained state/current observations. Its exact complete output is S26/4 in JSON, so the acquisition body is not repeated here.

### Continue GOVERNED: authorized entry

Exact command: `./osgk governance.confirm-frame`. Capture: `scenarios[id=26].calls[5]`. Stdout: 1,534 UTF-8 bytes.

Source: [governance-confirm-governed.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-confirm-governed.md).

Full actual stdout:

````text
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: User requested: Investigate and capture export-format; do not implement.


Action: governance.continue-governed

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

GOVERNED covers authorized work on this target, including its planning, discussion, inspection, review and related operations.

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, changes mode or entry authority, or the frame conflicts with their intent, stop affected work and run `./osgk governance.confirm-frame establish` to resolve the change.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.

Rules: [working modes](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Continue or stop](../../../standards/workflow-rules.md#continue-or-stop).

````

### Continue GOVERNED: readable legacy nullable state

Exact command: `./osgk governance.confirm-frame`. Capture: `scenarios[id=23].calls[2]`. Stdout: 1,099 UTF-8 bytes.

Source: [governance-confirm-governed.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-confirm-governed.md).

Full actual stdout:

````text
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: none — discussion/inspection only
Authority evidence: Historical compatibility fixture, not a recommended new discussion frame.


Action: governance.continue-governed

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

This recorded GOVERNED frame has no authorized workflow entry. It grants no lifecycle permission. For standalone questions or inspection, including discussion of this target, use `./osgk governance.confirm-frame establish` to select READ-ONLY. If the user authorizes governed work, use that procedure to establish the appropriate entry. Apply any stop or withdrawn permission immediately.

Rules: [working modes](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Continue or stop](../../../standards/workflow-rules.md#continue-or-stop).

````

### Continue OPERATE

Exact command: `./osgk governance.confirm-frame`. Capture: `scenarios[id=27].calls[2]`. Stdout: 1,240 UTF-8 bytes.

Source: [governance-confirm-operate.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-confirm-operate.md).

Full actual stdout:

````text
Working mode: OPERATE

Action: governance.continue-operate

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

OPERATE uses established capabilities for their accepted purposes, including related questions, diagnostics and inspection.

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If the request would change capability behavior, its contract or protected meaning, or needs another mode, stop affected work and run `./osgk governance.confirm-frame establish`.

Otherwise ensure the requested operation and scope have explicit user direction or approval. Use sufficient approval already given; ask only if the scope or permission is missing or unclear. Then continue performing the accepted-purpose operation under the applicable project procedures and safeguards.

Rules: [working modes](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Continue or stop](../../../standards/workflow-rules.md#continue-or-stop).

````

### Continue DIRECT

Exact command: `./osgk governance.confirm-frame`. Capture: `scenarios[id=27].calls[5]`. Stdout: 1,463 UTF-8 bytes.

Source: [governance-confirm-direct.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-confirm-direct.md).

Full actual stdout:

````text
Working mode: DIRECT

Action: governance.continue-direct

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

DIRECT changes capabilities or protected meaning through actions explicitly directed or approved by the user, outside governed workflows. Related questions and inspection remain DIRECT.

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If another mode is needed, stop affected work and run `./osgk governance.confirm-frame establish`.

Otherwise ensure the actual action scope has explicit user direction or approval. Use sufficient approval already given; ask only if it is missing or unclear. For added scope with new protected implications, follow [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) before acting. A scope change alone does not require a mode reset.

Continue the approved work under the applicable placement, overlap, security, publication and artifact-owner safeguards. Stored mode grants no permission.

Rules: [working modes](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Continue or stop](../../../standards/workflow-rules.md#continue-or-stop).

````

### Continue READ-ONLY

Exact command: `./osgk governance.confirm-frame`. Capture: `scenarios[id=26].calls[2]`. Stdout: 1,231 UTF-8 bytes.

Source: [governance-confirm-read-only.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-confirm-read-only.md).

Full actual stdout:

````text
Working mode: READ-ONLY

Action: governance.continue-read-only

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

READ-ONLY answers standalone questions or inspects information without mutation or operational effects. It includes discussion of protected meaning or named targets before the user authorizes work on them.

Read the user's latest message in context and obey stops and limits immediately. If the user now directs governed work or another activity requiring effects, run `./osgk governance.confirm-frame establish` before that work. Reuse relevant understanding from the discussion. Questions during already authorized GOVERNED, OPERATE or DIRECT work retain that active mode.

Otherwise continue the answer or inspection using permitted retrieval. A different standalone topic needs no mode change.

Rules: [working modes](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Continue or stop](../../../standards/workflow-rules.md#continue-or-stop).

````

### After establishment: governed entry

Exact command: `./osgk governance.confirm-frame establish --state -`. Capture: `scenarios[id=26].calls[4]`. Stdout: 1,327 UTF-8 bytes.

Source: [governance-after-establishment.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-after-establishment.md).

Exact stdin:

```json
{"workingMode":"governed","frame":{"target":{"kind":"improvement","identity":"export-format"},"authority":{"authorizedEntry":"osgk-improvement-capture","provenance":["User requested: Investigate and capture export-format; do not implement."]}}}
```

Full actual stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: User requested: Investigate and capture export-format; do not implement.
Selected entry skill: .agents/skills/osgk-improvement-capture/SKILL.md


Action: governance.after-establishment

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

The GOVERNED frame is recorded. Apply the user's current limits and permission before continuing.

- For initial work or a new target/entry, read the selected entry skill and follow its admission checks.
- For the same continuing work after replacement or a deliberate reset, continue with the actual current workflow. Do not restart `authorizedEntry` just because it is still recorded.
- If that position is unclear, use workflow records, predecessor results and current user direction to resolve it. Stop affected work if it cannot be resolved safely.

The receiving workflow owns readiness, action scope, placement, approval, records and handoffs. Its permitted progress does not require a frame change.
````

### After establishment: legacy nullable state

Exact command: `./osgk governance.confirm-frame establish --state -`. Capture: `scenarios[id=23].calls[1]`. Stdout: 1,053 UTF-8 bytes.

Source: [governance-after-establishment.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-after-establishment.md).

Exact stdin:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"draft-change"},"authority":{"authorizedEntry":null,"provenance":["Historical compatibility fixture, not a recommended new discussion frame."]}}}
```

Full actual stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: none — discussion/inspection only
Authority evidence: Historical compatibility fixture, not a recommended new discussion frame.


Action: governance.after-establishment

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

No workflow entry is authorized by this legacy nullable frame. Use `./osgk governance.confirm-frame establish` to select READ-ONLY for standalone discussion, or an appropriate GOVERNED entry when the user authorizes work. Stored state grants no permission.

Placement information: current branch main, required change/draft-change.
The receiving workflow must qualify the checkout before lifecycle mutation. Follow its applicable placement or handoff procedure; the frame does not waive that gate.
````

### After establishment: OPERATE

Exact command: `./osgk governance.confirm-frame establish --state -`. Capture: `scenarios[id=27].calls[1]`. Stdout: 728 UTF-8 bytes.

Source: [governance-after-establishment.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-after-establishment.md).

Exact stdin:

```json
{"workingMode":"operate"}
```

Full actual stdout:

````text
Current governance state established.
Working mode: OPERATE

Action: governance.after-establishment

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

The OPERATE mode is recorded. Ensure the requested accepted-purpose operation and its scope have explicit user direction or approval. If that approval is already clear, continue performing the operation without asking again. Otherwise confirm the missing scope or permission with the user first. Follow the applicable project procedures and safeguards.
````

### After establishment: DIRECT

Exact command: `./osgk governance.confirm-frame establish --state -`. Capture: `scenarios[id=27].calls[4]`. Stdout: 879 UTF-8 bytes.

Source: [governance-after-establishment.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-after-establishment.md).

Exact stdin:

```json
{"workingMode":"direct"}
```

Full actual stdout:

````text
Current governance state established.
Working mode: DIRECT

Action: governance.after-establishment

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

The DIRECT mode is recorded. Ensure the actual action scope has explicit user direction or approval. If that approval is already clear, continue the approved work without asking again. Otherwise confirm the missing scope or permission with the user first. Apply [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) for any newly introduced protected implications, and preserve placement, overlap, security, publication and artifact-owner safeguards.
````

### After establishment: READ-ONLY

Exact command: `./osgk governance.confirm-frame establish --state -`. Capture: `scenarios[id=26].calls[1]`. Stdout: 694 UTF-8 bytes.

Source: [governance-after-establishment.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-after-establishment.md).

Exact stdin:

```json
{"workingMode":"read-only"}
```

Full actual stdout:

````text
Current governance state established.
Working mode: READ-ONLY

Action: governance.after-establishment

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

The READ-ONLY mode is recorded. Continue the standalone answer or inspection without mutation or operational effects, including discussion of protected meaning or named targets. Reuse this understanding if the user later authorizes a workflow. Questions within already authorized work retain that work's active mode.
````

### After establishment: placement addition

When actual placement differs, the same governed-entry source adds its Placement section. Exact captured suffix from `scenarios[id=28].calls[4]`:

````text
Placement information: current branch journey-recovery, required change/draft-change.
The receiving workflow must qualify the checkout before lifecycle mutation. Follow its applicable placement or handoff procedure; the frame does not waive that gate.
````

### Recover-result: unchanged

Exact command: `./osgk governance.confirm-frame establish --state -`. Capture: `scenarios[id=25].calls[3]`. Stdout: 0 UTF-8 bytes.

Source: [governance-recover-result.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-recover-result.md).

Exact stdin:

```json
{"workingMode":"direct"}
```

Full actual stderr:

````text
{"status":"failed","code":"establish-observation-required","fix":"Diagnostic: establish-observation-required. The current note is a continuation observation, not establishment context. Known outcome: unchanged.\nRun ./osgk governance.confirm-frame establish to obtain the complete establishment instructions and current target evidence before submitting a replacement.\n\nAction: governance.recover-result\n\nAt any step, ask if the user's intent or permission is unclear. Questions and\nreplies needed to finish this confirmation continue the same procedure; do not\nrerun confirmation unless the message also introduces a new request or changes\ncontext beyond the pending question.\n\nStop work that depends on unresolved state or permission. Obey the user's restrictions and withdrawn permission. Use the actual outcome below; an error does not by itself show whether a write succeeded.\n\nThe command did not change accepted state. Resolve the diagnostic within existing authority. If a fresh observation is needed, run `./osgk governance.confirm-frame`. For a state change, obtain establishment instructions again. Do not clear valid state merely to refresh it.\n"}
````

The exact decoded `fix` field, shown for readability:

````text
Diagnostic: establish-observation-required. The current note is a continuation observation, not establishment context. Known outcome: unchanged.
Run ./osgk governance.confirm-frame establish to obtain the complete establishment instructions and current target evidence before submitting a replacement.

Action: governance.recover-result

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

Stop work that depends on unresolved state or permission. Obey the user's restrictions and withdrawn permission. Use the actual outcome below; an error does not by itself show whether a write succeeded.

The command did not change accepted state. Resolve the diagnostic within existing authority. If a fresh observation is needed, run `./osgk governance.confirm-frame`. For a state change, obtain establishment instructions again. Do not clear valid state merely to refresh it.

````

### Recover-result: cleared

Exact command: `./osgk governance.confirm-frame reset`. Capture: `scenarios[id=30].calls[2]`. Stdout: 0 UTF-8 bytes.

Source: [governance-recover-result.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-recover-result.md).

Full actual stderr:

````text
{"status":"failed","code":"working-state-persisted-context-unavailable","fix":"Diagnostic: working-state-persisted-context-unavailable. Actual current state: null. Continuation context is unavailable (fixture-context-unavailable). Known outcome: cleared.\nAction: governance.recover-result\n\nAt any step, ask if the user's intent or permission is unclear. Questions and\nreplies needed to finish this confirmation continue the same procedure; do not\nrerun confirmation unless the message also introduces a new request or changes\ncontext beyond the pending question.\n\nStop work that depends on unresolved state or permission. Obey the user's restrictions and withdrawn permission. Use the actual outcome below; an error does not by itself show whether a write succeeded.\n\nAccepted state was cleared, but establishment instructions are unavailable. Run `./osgk governance.confirm-frame` to observe the empty state and continue establishment. Do not use the previous frame as permission or claim rollback.\n"}
````

The exact decoded `fix` field, shown for readability:

````text
Diagnostic: working-state-persisted-context-unavailable. Actual current state: null. Continuation context is unavailable (fixture-context-unavailable). Known outcome: cleared.
Action: governance.recover-result

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

Stop work that depends on unresolved state or permission. Obey the user's restrictions and withdrawn permission. Use the actual outcome below; an error does not by itself show whether a write succeeded.

Accepted state was cleared, but establishment instructions are unavailable. Run `./osgk governance.confirm-frame` to observe the empty state and continue establishment. Do not use the previous frame as permission or claim rollback.

````

Fixture condition: Exception in continuation preparation after the accepted write. This is mechanical recovery evidence, not a production incident.

### Recover-result: established

Exact command: `./osgk governance.confirm-frame establish --state -`. Capture: `scenarios[id=31].calls[1]`. Stdout: 0 UTF-8 bytes.

Source: [governance-recover-result.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-recover-result.md).

Exact stdin:

```json
{"workingMode":"operate"}
```

Full actual stderr:

````text
{"status":"failed","code":"working-state-persisted-context-unavailable","fix":"Diagnostic: working-state-persisted-context-unavailable. Actual current state: {\"schema\":\"osgk-working-state/v1\",\"workingMode\":\"operate\"}. Continuation context is unavailable (fixture-context-unavailable). Known outcome: established.\nAction: governance.recover-result\n\nAt any step, ask if the user's intent or permission is unclear. Questions and\nreplies needed to finish this confirmation continue the same procedure; do not\nrerun confirmation unless the message also introduces a new request or changes\ncontext beyond the pending question.\n\nStop work that depends on unresolved state or permission. Obey the user's restrictions and withdrawn permission. Use the actual outcome below; an error does not by itself show whether a write succeeded.\n\nThe submitted state was recorded, but continuation instructions are unavailable. Run `./osgk governance.confirm-frame` to observe it and continue. Do not repeat establishment or undo the successful write. Use workflow evidence to recover the current position if needed; the entry is not a restart instruction.\n"}
````

The exact decoded `fix` field, shown for readability:

````text
Diagnostic: working-state-persisted-context-unavailable. Actual current state: {"schema":"osgk-working-state/v1","workingMode":"operate"}. Continuation context is unavailable (fixture-context-unavailable). Known outcome: established.
Action: governance.recover-result

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

Stop work that depends on unresolved state or permission. Obey the user's restrictions and withdrawn permission. Use the actual outcome below; an error does not by itself show whether a write succeeded.

The submitted state was recorded, but continuation instructions are unavailable. Run `./osgk governance.confirm-frame` to observe it and continue. Do not repeat establishment or undo the successful write. Use workflow evidence to recover the current position if needed; the entry is not a restart instruction.

````

Fixture condition: Exception in continuation preparation after the accepted write. This is mechanical recovery evidence, not a production incident.

### Recover-result: uncertain

Exact command: `./osgk governance.confirm-frame establish --state -`. Capture: `scenarios[id=32].calls[1]`. Stdout: 0 UTF-8 bytes.

Source: [governance-recover-result.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-recover-result.md).

Exact stdin:

```json
{"workingMode":"operate"}
```

Full actual stderr:

````text
{"status":"failed","code":"fixture-write-uncertain","fix":"Diagnostic: fixture-write-uncertain. Known outcome: uncertain.\nAction: governance.recover-result\n\nAt any step, ask if the user's intent or permission is unclear. Questions and\nreplies needed to finish this confirmation continue the same procedure; do not\nrerun confirmation unless the message also introduces a new request or changes\ncontext beyond the pending question.\n\nStop work that depends on unresolved state or permission. Obey the user's restrictions and withdrawn permission. Use the actual outcome below; an error does not by itself show whether a write succeeded.\n\nThe write outcome is unknown. Run `./osgk governance.confirm-frame` before dependent work. Do not repeat reset or establishment based on an assumed outcome.\n"}
````

The exact decoded `fix` field, shown for readability:

````text
Diagnostic: fixture-write-uncertain. Known outcome: uncertain.
Action: governance.recover-result

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

Stop work that depends on unresolved state or permission. Obey the user's restrictions and withdrawn permission. Use the actual outcome below; an error does not by itself show whether a write succeeded.

The write outcome is unknown. Run `./osgk governance.confirm-frame` before dependent work. Do not repeat reset or establishment based on an assumed outcome.

````

Fixture condition: Failure at the accepted-write attempt; outcome conservatively unknown. This is mechanical recovery evidence, not a production incident.

### Recover-result: incompatible

Exact command: `./osgk governance.confirm-frame`. Capture: `scenarios[id=29].calls[2]`. Stdout: 0 UTF-8 bytes.

Source: [governance-recover-result.md](../../../../.openspec-kit/config/agent-actions/procedures/governance-recover-result.md).

Full actual stderr:

````text
{"status":"failed","code":"unsupported-private-schema","fix":"Diagnostic: unsupported-private-schema. The private session record or note is incompatible with this session. Known outcome: incompatible.\nAction: governance.recover-result\n\nAt any step, ask if the user's intent or permission is unclear. Questions and\nreplies needed to finish this confirmation continue the same procedure; do not\nrerun confirmation unless the message also introduces a new request or changes\ncontext beyond the pending question.\n\nStop work that depends on unresolved state or permission. Obey the user's restrictions and withdrawn permission. Use the actual outcome below; an error does not by itself show whether a write succeeded.\n\nLeave the record and note untouched. Stop dependent work and return the supported owner-started fresh-session handoff for the same qualified workspace, with applicable user direction and restrictions. Do not delete, repair, migrate or overwrite private records, or fabricate session identity.\n"}
````

The exact decoded `fix` field, shown for readability:

````text
Diagnostic: unsupported-private-schema. The private session record or note is incompatible with this session. Known outcome: incompatible.
Action: governance.recover-result

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

Stop work that depends on unresolved state or permission. Obey the user's restrictions and withdrawn permission. Use the actual outcome below; an error does not by itself show whether a write succeeded.

Leave the record and note untouched. Stop dependent work and return the supported owner-started fresh-session handoff for the same qualified workspace, with applicable user direction and restrictions. Do not delete, repair, migrate or overwrite private records, or fabricate session identity.

````

Fixture condition: After setup, only the synthetic private record schema is deliberately replaced with an unsupported fixture schema. This is mechanical recovery evidence, not a production incident.

## Current deterministic size comparison

| Healthy mode | Earlier baseline bytes | Current captured bytes | Raw reduction |
| --- | ---: | ---: | ---: |
| GOVERNED, authorized entry | 5792 | 1,534 | 73.5% |
| OPERATE | 4488 | 1,240 | 72.4% |
| DIRECT | 5115 | 1,463 | 71.4% |
| READ-ONLY | 4588 | 1,231 | 73.2% |
| Legacy GOVERNED nullable | No comparable predecessor | 1,099 | — |

Initial acquisition: 14,684 bytes. Preparation with recorded state: 14,747 bytes. Explicit reset returning acquisition: 14,684 bytes. These are raw UTF-8 output bytes, not measured tokens or provider cache/billing savings.

## Scenario transition coverage

All prior scenario IDs remain represented. Their current calls reflect approved behavior; the previous record remains in Git. `prepare` below means `establish` without input, not a new operation. Authored approval, rejection and workflow context are never deterministic proof.

| Scenario | Starting state / situation | Actual command path | State result / deterministic claim | Limitation | Capture |
| --- | --- | --- | --- | --- | --- |
| S1 | No current state → establish GOVERNED | confirm → submit | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=1]` |
| S2 | No current state → establish OPERATE | confirm → submit | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=2]` |
| S3 | No current state → establish DIRECT | confirm → submit | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=3]` |
| S4 | No current state → establish READ-ONLY | confirm → submit | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=4]` |
| S5 | Current READ-ONLY → prepare approved replacement → establish GOVERNED | confirm → prepare → submit | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=5]` |
| S6 | Current READ-ONLY → continue unchanged | confirm | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=6]` |
| S7 | Current OPERATE → prepare approved replacement → establish DIRECT | confirm → prepare → submit | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=7]` |
| S8 | Current OPERATE → continue unchanged | confirm | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=8]` |
| S9 | Current DIRECT → prepare approved replacement → establish GOVERNED | confirm → prepare → submit | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=9]` |
| S10 | Current DIRECT → continue with directly approved added scope | confirm | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=10]` |
| S11 | Current GOVERNED → prepare approved replacement → establish new GOVERNED | confirm → prepare → submit | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=11]` |
| S12 | Current GOVERNED → prepare approved replacement → establish DIRECT | confirm → prepare → submit | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=12]` |
| S13 | Current GOVERNED → continue unchanged | confirm | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=13]` |
| S14 | Current GOVERNED → update authority with provenance on the same target | confirm → prepare → submit | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=14]` |
| S15 | Current OPERATE → different activity in the same mode | confirm | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=15]` |
| S16 | Current DIRECT → different directly approved activity in the same mode | confirm | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=16]` |
| S17 | Current GOVERNED → branch-neutral retrieval, then explicit guarded establishment of GOVERNED | confirm → prepare → submit | Branch-neutral healthy retrieval; explicit later establishment uses fresh guards | No autonomous intent, approval or workflow event observed | `scenarios[id=17]` |
| S18 | Current OPERATE → branch-neutral retrieval, then explicit guarded establishment of OPERATE | confirm → prepare → submit | Branch-neutral healthy retrieval; explicit later establishment uses fresh guards | No autonomous intent, approval or workflow event observed | `scenarios[id=18]` |
| S19 | Current DIRECT → branch-neutral retrieval, then explicit guarded establishment of DIRECT | confirm → prepare → submit | Branch-neutral healthy retrieval; explicit later establishment uses fresh guards | No autonomous intent, approval or workflow event observed | `scenarios[id=19]` |
| S20 | Current READ-ONLY → branch-neutral retrieval, then explicit guarded establishment of READ-ONLY | confirm → prepare → submit | Branch-neutral healthy retrieval; explicit later establishment uses fresh guards | No autonomous intent, approval or workflow event observed | `scenarios[id=20]` |
| S21 | Inferred destination pending; rejection leaves accepted state unchanged | confirm → prepare → confirm | Preparation/rejection illustration leaves accepted bytes unchanged | No autonomous intent, approval or workflow event observed | `scenarios[id=21]` |
| S22 | Same-work restoration after a later workflow handoff | confirm → reset → submit → confirm | Deliberate clear/re-establishment; no workflow cursor | No lifecycle handoff was executed; restoration judgment is authored. Reset here is deliberate, not required for replacement. | `scenarios[id=22]` |
| S23 | Legacy nullable frame is readable; current instructions select READ-ONLY | confirm → submit → confirm → prepare → submit | State/note mechanics and declared source delivery | Legacy nullable shape is tested for compatibility, not endorsed as a second discussion mode. | `scenarios[id=23]` |
| S24 | Pure complete family and action catalog | catalog → catalog | Pure source catalog; no session state | No autonomous intent, approval or workflow event observed | `scenarios[id=24]` |
| S25 | Already-empty reset and unprepared replacement refusal | confirm → reset → submit → submit → confirm | Empty reset no-op; unprepared submission refuses | No autonomous intent, approval or workflow event observed | `scenarios[id=25]` |
| S26 | Representative sequence: standalone protected discussion → governed capture → standalone discussion | confirm → submit → confirm → prepare → submit → confirm → prepare → submit → confirm | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=26]` |
| S27 | Representative sequence: accepted operation → informed DIRECT choice → added approved scope | submit → confirm → prepare → submit → confirm → confirm | State/note mechanics and declared source delivery | No autonomous intent, approval or workflow event observed | `scenarios[id=27]` |
| S28 | Representative sequence: branch fact → same-work preparation → unprepared replacement refusal | confirm → prepare → submit → submit → confirm | State/note mechanics and declared source delivery | Workflow restoration is authored; preparation is explicit and is not triggered by the branch. | `scenarios[id=28]` |
| S29 | Incompatible record recovery preserves private files | confirm | Actual known recovery outcome under declared fixture condition | No autonomous intent, approval or workflow event observed | `scenarios[id=29]` |
| S30 | Actual cleared recovery under bounded fixture fault | reset | Actual known recovery outcome under declared fixture condition | This scenario uses explicitly instrumented disposable fixture code, not an unmodified production invocation. | `scenarios[id=30]` |
| S31 | Actual established recovery under bounded fixture fault | confirm → submit | Actual known recovery outcome under declared fixture condition | This scenario uses explicitly instrumented disposable fixture code, not an unmodified production invocation. | `scenarios[id=31]` |
| S32 | Actual uncertain recovery under bounded fixture fault | confirm → submit | Actual known recovery outcome under declared fixture condition | This scenario uses explicitly instrumented disposable fixture code, not an unmodified production invocation. | `scenarios[id=32]` |

## Representative sequences and ordering

### Standalone explanation → governed capture → standalone discussion

**Human (authored):** What counts as protected project meaning?

- `./osgk governance.confirm-frame` — `scenarios[id=26].calls[0]`; exit 0.
- `./osgk governance.confirm-frame establish --state -` — `scenarios[id=26].calls[1]`; exit 0.

  Exact stdin: `{"workingMode":"read-only"}`

**Agent (authored):** Protected meaning includes agreed requirements, behavior, architecture, policies and workflow rules. This is a standalone explanation, so I can answer in READ-ONLY.

**Human (authored):** Investigate and capture the export-format improvement. Do not implement it.

- `./osgk governance.confirm-frame` — `scenarios[id=26].calls[2]`; exit 0.
- `./osgk governance.confirm-frame establish` — `scenarios[id=26].calls[3]`; exit 0.
**Agent (authored):** Your direction identifies export-format and authorizes improvement capture. I’ll use that target and check the capture workflow’s entry requirements; I don’t need to ask for the same approval again.

- `./osgk governance.confirm-frame establish --state -` — `scenarios[id=26].calls[4]`; exit 0.

  Exact stdin: `{"workingMode":"governed","frame":{"target":{"kind":"improvement","identity":"export-format"},"authority":{"authorizedEntry":"osgk-improvement-capture","provenance":["User requested: Investigate and capture export-format; do not implement."]}}}`

- `./osgk governance.confirm-frame` — `scenarios[id=26].calls[5]`; exit 0.
**Human (authored):** Stop capture work. For now, just discuss the options without recording or implementing anything.

- `./osgk governance.confirm-frame establish` — `scenarios[id=26].calls[6]`; exit 0.
- `./osgk governance.confirm-frame establish --state -` — `scenarios[id=26].calls[7]`; exit 0.

  Exact stdin: `{"workingMode":"read-only"}`

- `./osgk governance.confirm-frame` — `scenarios[id=26].calls[8]`; exit 0.
**Agent (authored):** I’ll stop capture and continue this standalone discussion in READ-ONLY. The previous capture permission does not authorize further recording.

The capture only records Governance mode/frame effects; no improvement workflow was admitted or executed. Prior understanding remains available for later authorized work.

### Accepted operation → informed DIRECT choice → added scope

**Human (authored):** Generate the usual report using the existing formatter.

- `./osgk governance.confirm-frame establish --state -` — `scenarios[id=27].calls[1]`; exit 0.

  Exact stdin: `{"workingMode":"operate"}`

- `./osgk governance.confirm-frame` — `scenarios[id=27].calls[2]`; exit 0.
**Agent (authored):** That is accepted-purpose operation with explicit direction. I’ll use the existing report procedure and its safeguards.

**Human (authored):** Change the formatter to uppercase the headings.

- `./osgk governance.confirm-frame establish` — `scenarios[id=27].calls[3]`; exit 0.
**Agent (authored):** That changes output behavior. I recommend GOVERNED so the change receives planning, review and acceptance. DIRECT would bypass that lifecycle and must stay within your explicit scope. Do you want GOVERNED, or DIRECT limited to uppercase headings with no other edits or publication?

**Human (authored):** I understand. Use DIRECT for uppercase headings only, with no other edits or publication.

- `./osgk governance.confirm-frame establish --state -` — `scenarios[id=27].calls[4]`; exit 0.

  Exact stdin: `{"workingMode":"direct"}`

- `./osgk governance.confirm-frame` — `scenarios[id=27].calls[5]`; exit 0.
**Agent (authored):** That confirms the bounded DIRECT choice. I’ll check placement, overlap and the relevant safeguards before editing; I don’t need to request that same scope approval again.

**Human (authored):** Also trim trailing whitespace in that formatter. I understand this changes output too. Keep DIRECT limited to those two edits, with no publication.

- `./osgk governance.confirm-frame` — `scenarios[id=27].calls[6]`; exit 0.
**Agent (authored):** That supplies explicit direction and the informed choice for the added scope. I can continue after the applicable safeguards; the mode does not need to be reset.

Only Governance commands ran. The report, edits and informed owner choices are authored illustrations.

### Inferred change, same-target authority and later-workflow continuation

S21 models an inferred destination: confirmation and preparation leave the recorded frame unchanged while the agent asks for missing approval. An authored rejection forbids the proposal; ordinary retrieval then returns the original state. No reset, rollback or automatic revival of withdrawn permission occurs. Exact paths: S21/3–5.

**Agent (authored):** This sounds like work on import-format rather than export-format. Should I switch capture to import-format?

**Human (authored):** No. I was only asking how the approaches compare. Continue with export-format.

The question about another target can be answered without retargeting. A genuine instruction to act there would use preparation and approval before replacement.

S14 exercises same-target authority reconciliation through preparation/submission without another target-approval question. The frame remains target plus entry/provenance; it does not acquire workflow progress. Additional Governance approvals are retained as actual authored input in the exact submitted JSON.

S22 deliberately clears and re-establishes the same frame. Its authored predecessor context places current work at Change Review Preflight even though entry remains Execute. The returned instruction says to continue the actual workflow, not restart entry. No real Execute-to-Review handoff is claimed. S17–S20 separately demonstrate that branch facts do not force qualification. Placement remains a receiving-workflow check.

### Explicit clearing, stale context and partial persistence

S25 preserves already-empty reset as a no-op and refuses submission from a healthy note. Source/state/branch changes after an observation are covered by the affected runtime tests. Preparation is required to obtain replacement context; it is not approval.

S30 actually clears before a fixture continuation fault; S31 actually persists before such a fault. Recovery reports cleared or established truthfully. S32 reports unknown outcome at a write attempt; S29 preserves incompatible records. Full exact diagnostics and source-owned recovery appear above. Do not replay a possibly successful submission.

## Catalog inspection

```sh
./osgk governance.confirm-frame catalog
./osgk governance.confirm-frame catalog --action governance.after-establishment
```

S24 retains both complete actual catalog outputs. The catalog exposes source sections, included/referenced rules, routes, effects and handlers on demand; its full size is not ordinary turn context.

## Referenced shared rules, shown once

The all-mode, transition, target, entry and provenance rules are already included in the exact acquisition output above. The remaining decision-bearing references are shown here as exact source reads, not silently claimed as extra CLI output. The reminder itself is already visible above every selected action body.

### Reply outcomes

Exact source-read command: `sed -n 16,32p .openspec-kit/standards/workflow-rules.md`. Capture: `sourceReads[0]`.

````markdown
### Reply outcomes

This applies through subsequent Governance confirmation procedures needed to
resolve that decision.

Approval continues only the proposed step. Rejection leaves recorded state
unchanged and forbids the rejected change; it does not restore withdrawn
permission. An unclear answer keeps the decision pending. Apply stops and
revocations immediately. If state was deliberately cleared, only authorized
clarification or inspection needed for establishment may precede it.

The exception ends when the question is resolved, superseded, confirmation
finishes or control passes to another activity. Answers to independent workflow
questions confirm normally. If the pending question cannot be recovered, confirm
normally. A new invocation replaces the previous confirmation; never resume the
older one.

````

### Continue or stop

Exact source-read command: `sed -n 81,118p .openspec-kit/standards/workflow-rules.md`. Capture: `sourceReads[1]`.

````markdown
## Continue or stop

Once the user authorizes a workflow, continue its authorized work, including
required handoffs, until the work is complete or a boundary requires additional
authority. Do not return control while useful work can proceed safely under
existing authority. A routine checkpoint, completed subtask, unexpected condition
or uncertainty resolvable through authorized inspection is not a stopping point.

Apply an explicit user stop immediately. Otherwise, stop only when a required
decision or permission is missing, or an unmet prerequisite or genuine blocker
cannot be resolved within existing authority. Explain the concrete boundary and
what is needed to proceed. Entry authority does not waive admission requirements.

An automatic mutation-to-review handoff is not a control-return point. After
the mutation owner creates its working commit and frozen scope packet, its
mutation phase ends and the presiding agent immediately enters the owning
review's Preflight in the same turn. No additional owner invocation or prompt
is required. The mutation workflow does not select Stage 1 mode, launch a
reviewer, perform review, or certify the result; the owning review does that
only after its own gate passes.

Return control only when:

- **Complete:** The whole authorized action is finished and no in-scope work
  remains.
- **Approval required:** One named owner permission or material decision is
  the remaining condition, or the user explicitly stopped the work and further
  progress requires renewed direction.
- **Blocked:** A concrete safety, access, external-state, or inseparable
  overlap condition prevents progress and no safe in-scope action can resolve
  it.

Do not expand scope, switch lifecycle owners outside permitted handoffs, begin an
unapproved next action, push, publish, deploy, perform destructive recovery, or
alter unrelated work.
Use the [operations standard](operations-and-handoffs.md) for
overlap, explicit-path checkpoints, durable records, and detailed handoffs.

````

### Workflow progression

Exact source-read command: `sed -n 178,193p .openspec-kit/standards/governed-routing.md`. Capture: `sourceReads[2]`.

````markdown
## Workflow progression

Workflow progression does not itself replace the frame. Each receiving workflow
checks its own prerequisites and permissions using the current user direction
and the predecessor's result. It may narrow or refuse work, never enlarge the
user's permission. A same-turn handoff needs no new confirmation solely because
the receiving workflow differs from the authorized entry.

Planning approval does not authorize execution; delivery review does not grant
acceptance or completion. A restriction for a later workflow boundary travels
in that workflow's existing record or handoff until applied or discharged.

Apply the [shared workflow rules](workflow-rules.md) for declarations, mutation
safeguards, communication and control return. Resolve missing lifecycle facts
with the owning workflow; do not store lifecycle status in the frame.

````

### Preserve lifecycle continuation across frame re-establishment

Exact source-read command: `sed -n 203,210p .openspec-kit/standards/governed-routing.md`. Capture: `sourceReads[3]`.

````markdown
## Preserve lifecycle continuation across frame re-establishment

`authorizedEntry` records the lifecycle entry authorized by the owner. It does not record current workflow, progress, action scope, readiness or acceptance. A permitted handoff may move work to another workflow without changing the target or original entry.

Re-establishment of the same continuing governed work after replacement or a deliberate clear resumes the applicable workflow-owned current position. Do not restart the recorded entry merely because it remains present. Reconstruct uncertain position from workflow records, predecessor results and authentic current direction; stop affected work if it cannot be established safely.

A legacy null entry authorizes no lifecycle admission. Standalone discussion uses READ-ONLY. Same-target entry grants/revocations are reconciled separately from target change.
````

## Evidence boundary and remaining proof

Deterministic evidence supports finite routing/source delivery, state effects, preparation/replacement guards, branch-neutral retrieval, recovery outcomes, legacy shape compatibility, pure catalog and raw output sizes. Authored dialogue does not show that an autonomous agent recognizes those boundaries. Revised semantic observations and later-workflow restoration remain pending, and Human Acceptance remains separate.

The previously prepared B protocol is still prepared-not-authorized-not-dispatched and uses superseded instruction assumptions. It requires source/prompt/claim requalification before any separately authorized dispatch. Historical captures, failures and the owner-edited prepared journey remain untouched.
