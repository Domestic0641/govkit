<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Agent instruction journey

[Overview](README.md) · [Command routes](command.review.md)

This is a realistic source-derived walkthrough, not a live-agent transcript. Every stage shows: agent invocation → command observations → selected route → assembled procedure/facts/rules → received instructions → next agent step. Example values are explicitly hypothetical; the actual runtime uses the same output formatter. Other modes have their own [action pages](README.md#action-pages).

## Scenario

An owner wants an agent to Execute an already reviewed change called example-change. The worktree is on change/example-change. First we start with no usable confirmation history, then submit a resolved determination, then continue on a later turn. This example does not grant permission or prove that an agent actually followed the instructions.

Managed AGENTS requires confirmation before answers or dependent work. An answer needed to finish an unresolved confirmation question continues that confirmation under the shared exception; an ordinary workflow answer confirms normally. A fresh retrieve already supplies establishment instructions, so the agent need not prepare again merely to obtain the same instructions.

## 1. The agent starts confirmation

A new user turn asks for work on an example change. No usable prior determination exists.

### Agent invokes

```sh
./osgk governance.confirm-frame
```

### Command observes and checks

The command reads repository/worktree/branch and checks the Pi session context. There is no reusable determination. After selection, establishment additionally requests current target candidates.

Command-owned observations: `repository.identity`, `worktree.identity`, `git.branch`. These precede action selection and are not internal action facts.

### Command routes

**Condition:** No reusable current determination; establish fresh.

**Selected route:** `fresh` → **action:** [establish-frame](establish-frame.review.md). The projection reads the same route entry that execution uses.

### Instructions are assembled

| Ingredient | Source / delivery |
| --- | --- |
| Mode/frame summary | Current validated or reused state; the command supplies this before the action text. |
| Procedure | [establish-frame.md](../../../config/agent-actions/governance/procedures/establish-frame.md) |
| Facts shown | `git.branch`, `target.catalog` Collected through the shared catalog only if missing. |
| Additional unprinted action facts | None requested by this action. |
| Rule: clarification reminder | [Canonical section](../../../standards/workflow-rules.md#clarification-reminder); body inserted. |
| Rule: continue or stop | [Canonical section](../../../standards/workflow-rules.md#continue-or-stop); link delivered, body not inserted. |
| Rule: determine the current working mode and governed frame | [Canonical section](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame); body inserted. |
| Rule: establish a governed frame | [Canonical section](../../../standards/governed-routing.md#establish-a-governed-frame); body inserted. |
| Rule: work during confirmation | [Canonical section](../../../standards/workflow-rules.md#work-during-confirmation); link delivered, body not inserted. |

### What the agent receives

Complete CLI instructions are below, including sample frame/facts and pre-append status. On the Pi path the adapter subsequently adds the actual append outcome; this source preview cannot claim a performed write.

<details>
<summary>Read the complete rendered instructions for this step</summary>

No applicable prior determination is available.

Action: governance.establish-frame

**Establish or update the working state**

Use this procedure when starting work or when the user's intended mode, target or entry has changed. Keep the prior determination as context while resolving the proposed update.

At any step, ask if the user's intent or permission is unclear. Questions and
replies needed to finish this confirmation continue the same procedure; do not
rerun confirmation unless the message also introduces a new request or changes
context beyond the pending question.

1. Read the user's latest message in conversation context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the rules below. For GOVERNED, continue with steps 3 and 4. For READ-ONLY, OPERATE or DIRECT, skip to step 5.
3. For GOVERNED, identify the user's intended roadmap, change or improvement. Look for matching existing targets in Facts → `target.catalog`. If none matches, or the user wants a new target, propose a new one and ask them to confirm unless their direction already identifies and authorizes it. Resolve ambiguous names. If the supplied target list is incomplete, check the relevant target location before concluding no matching target exists. Read target records only when needed to identify the intended target or its compatible entry.
4. Identify the workflow the user has authorized using the Entry routes table. Record the applicable direction in `authority.provenance`, including any additional user approval for the mode, target or entry. The receiving workflow checks its own readiness and placement.
5. Follow [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) below to determine whether approval is needed.
6. Append any additional user approval to the GOVERNED provenance, then submit the complete determination to `./osgk governance.confirm-frame establish --state -`. For GOVERNED, supply the target, authorized entry and provenance. For other modes, supply only `workingMode`.
7. Read the result and follow the returned after-validation instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat the submission.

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
intended target and authorized entry. Compare the proposed mode and target with any recorded state.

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
Clarify ambiguous requests for consequential work. GOVERNED requires a compatible non-null entry. Null or obsolete state is rejected;
standalone discussion uses READ-ONLY.
Receiving workflows independently check readiness, scope and permission.

##### Entry routes

Use this table to identify the requested workflow and compatible target. The
intent descriptions explain what each workflow handles; they do not certify
the target's readiness. The receiving skill checks prerequisites and permitted
work after frame establishment.

| User intent | Compatible target | Authorized workflow |
| --- | --- | --- |
| Develop or revise project strategy, priorities, sequencing or dependencies | New or existing roadmap | [`osgk-roadmap-develop`](../../../../.agents/skills/osgk-roadmap-develop/SKILL.md) |
| Investigate and record an improvement opportunity, such as a new feature, enhancement or bug fix | New or existing improvement | [`osgk-improvement-capture`](../../../../.agents/skills/osgk-improvement-capture/SKILL.md) |
| Create or finish the first complete plan for a specific project modification | New or existing active change | [`osgk-change-initiate`](../../../../.agents/skills/osgk-change-initiate/SKILL.md) |
| Review or provide feedback on a complete plan, including proposed revisions after implementation has started | Existing active change | [`osgk-plan-review`](../../../../.agents/skills/osgk-plan-review/SKILL.md) |
| Implement or resume a reviewed plan, or address implementation feedback while delivery is incomplete | Existing active change | [`osgk-change-execute`](../../../../.agents/skills/osgk-change-execute/SKILL.md) |
| Review or provide feedback on completed implementation and its supporting evidence | Existing active change | [`osgk-change-review`](../../../../.agents/skills/osgk-change-review/SKILL.md) |
| Finalize and archive reviewed, accepted work | Existing active change | [`osgk-change-complete`](../../../../.agents/skills/osgk-change-complete/SKILL.md) |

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

Referenced rules:
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)
- [work during confirmation](../../../standards/workflow-rules.md#work-during-confirmation)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/example-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

| kind | identity | status | path | source |
| --- | --- | --- | --- | --- |
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "SAMPLE worktree" |

Default branch: main. Default worktree: /SAMPLE/worktree.

Coverage: complete for inspected local sources. SAMPLE catalog for the preview; no real target scan performed.

`[]`

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.
History context: SAMPLE: no usable prior history.. Recording: unknown; SAMPLE: native append pending; actual result supplied by the Pi adapter.

</details>

### What the agent does next

The agent reads the instructions, determines mode/target/entry from actual owner direction, and resolves any necessary question. It does not start dependent work while confirmation is unfinished.

## 2. The agent submits its determination

The agent has resolved that the owner authorized GOVERNED Execute on example-change. The JSON below illustrates what it submits on stdin; it is not actual permission.

### Agent invokes

```sh
./osgk governance.confirm-frame establish --state -
```

Illustrative stdin JSON:

```json
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "change",
      "identity": "example-change"
    },
    "authority": {
      "authorizedEntry": "osgk-change-execute",
      "provenance": [
        "SAMPLE owner direction: execute example-change; illustrative only, not actual authorization."
      ]
    }
  }
}
```

### Command observes and checks

The command checks input structure, current source identity, target/entry compatibility and placement. It compares selected-target evidence and checks repository/worktree/branch again before accepting the submission.

Command-owned observations: `repository.identity`, `worktree.identity`, `git.branch`. These precede action selection and are not internal action facts.

### Command routes

**Condition:** Submitted GOVERNED determination passed current checks.

**Selected route:** `validated-governed` → **action:** [after-validation-governed](after-validation-governed.review.md). The projection reads the same route entry that execution uses.

### Instructions are assembled

| Ingredient | Source / delivery |
| --- | --- |
| Mode/frame summary | Current validated or reused state; the command supplies this before the action text. |
| Procedure | [after-validation-governed.md](../../../config/agent-actions/governance/procedures/after-validation-governed.md) |
| Facts shown | None requested by this action. Collected through the shared catalog only if missing. |
| Additional unprinted action facts | None requested by this action. |
| Rule: determine the current working mode and governed frame | [Canonical section](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame); link delivered, body not inserted. |
| Rule: continue or stop | [Canonical section](../../../standards/workflow-rules.md#continue-or-stop); link delivered, body not inserted. |
| Rule: working mode transition approval | [Canonical section](../../../standards/governed-routing.md#working-mode-transition-approval); link delivered, body not inserted. |

The command also supplies its placement-check string. The renderer replaces `{{placement}}` before delivery; the agent never fills this placeholder itself.

### What the agent receives

Complete CLI instructions are below, including sample frame/facts and pre-append status. On the Pi path the adapter subsequently adds the actual append outcome; this source preview cannot claim a performed write.

<details>
<summary>Read the complete rendered instructions for this step</summary>

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized workflow:** osgk-change-execute
Authority evidence: SAMPLE owner direction: execute example-change; illustrative only, not actual authorization.
Selected entry skill: .agents/skills/osgk-change-execute/SKILL.md

Action: governance.after-validation-governed

The GOVERNED determination is semantically validated. Session-history recording is reported separately. Apply the user's current limits and permission before continuing.

- For initial work or a new target/entry, read the selected entry skill and follow its admission checks.
- For the same continuing work, continue with the actual current workflow. Do not restart `authorizedEntry` just because it is still recorded.
- If that position is unclear, use workflow records, predecessor results and current user direction to resolve it. Stop affected work if it cannot be resolved safely.

The receiving workflow owns readiness, action scope, placement, approval, records and handoffs. Its permitted progress does not require a frame change.

Placement information: SAMPLE: matched; current and required branch change/example-change. This is not a current placement check..
The receiving workflow must qualify the checkout before lifecycle mutation. Follow its applicable placement or handoff procedure; the frame does not waive that gate.


Referenced rules:
- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval)

History context: SAMPLE: no usable prior history.. Recording: unknown; SAMPLE: native append pending; actual result supplied by the Pi adapter.

</details>

### What the agent does next

The agent follows the selected workflow’s independent admission and action-scope checks. It continues existing workflow progress rather than restarting the recorded entry.

## 3. The agent confirms the next turn

The owner sends another related message. Matching usable Pi history contains the earlier GOVERNED determination.

### Agent invokes

```sh
./osgk governance.confirm-frame
```

### Command observes and checks

The command reads its location observations and qualifies matching session/worktree/conversation-branch/source history and visible terminal results. It can reuse the determination as context. It does not interpret the new message.

Command-owned observations: `repository.identity`, `worktree.identity`, `git.branch`. These precede action selection and are not internal action facts.

### Command routes

**Condition:** Reusable GOVERNED determination is available as context.

**Selected route:** `continue-governed` → **action:** [continue-governed](continue-governed.review.md). The projection reads the same route entry that execution uses.

### Instructions are assembled

| Ingredient | Source / delivery |
| --- | --- |
| Mode/frame summary | Current validated or reused state; the command supplies this before the action text. |
| Procedure | [continue-governed.md](../../../config/agent-actions/governance/procedures/continue-governed.md) |
| Facts shown | None requested by this action. Collected through the shared catalog only if missing. |
| Additional unprinted action facts | None requested by this action. |
| Rule: determine the current working mode and governed frame | [Canonical section](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame); link delivered, body not inserted. |
| Rule: continue or stop | [Canonical section](../../../standards/workflow-rules.md#continue-or-stop); link delivered, body not inserted. |
| Rule: working mode transition approval | [Canonical section](../../../standards/governed-routing.md#working-mode-transition-approval); link delivered, body not inserted. |

### What the agent receives

Complete CLI instructions are below, including sample frame/facts and pre-append status. On the Pi path the adapter subsequently adds the actual append outcome; this source preview cannot claim a performed write.

<details>
<summary>Read the complete rendered instructions for this step</summary>

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized workflow:** osgk-change-execute
Authority evidence: SAMPLE owner direction: execute example-change; illustrative only, not actual authorization.
Selected entry skill: resolve through the current workflow

Action: governance.continue-governed

GOVERNED covers authorized work on this target, including its planning, discussion, inspection, review and related operations.

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` to resolve the change.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.


Referenced rules:
- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval)

History context: available. Recording: unknown; SAMPLE: native append pending; actual result supplied by the Pi adapter.

</details>

### What the agent does next

The agent checks the latest owner message for stops, restrictions, changed mode/target/entry or unclear authority. If unchanged, it continues the actual workflow; if changed, it obeys the stop/limit and establishes the new determination.

## When the path changes

Changed owner direction can cause the agent to call explicit establishment, preserving prior context for comparison. New/fork/tree/mismatched or unusable history selects establishment instead of continuation. Failed input/checks return a diagnostic and fix, not a recovery action; dependent work stops. Related discussion does not itself change the target or mode.

## Auditing real received output

These examples show current-source CLI assembly, not an actual model's behavior. Candidate evidence separately contains a captured SDK journey showing full stdout and post-append status. That non-model evidence proves mechanical serving within its conditions, not authentic permission or actual ordinary Pi/Paseo compliance. Owner comprehension and live qualification remain separate gates.
