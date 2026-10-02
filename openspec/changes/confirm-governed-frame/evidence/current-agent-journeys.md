# Agent journeys: current confirmation flow

Captured from source checkpoint `536b62134af582c2d091d4ab0bdac40ff07e5cce` on 2026-10-02.

This document is for the owner reviewing the instructions agents receive. All CLI output blocks below are verbatim stdout from the current repository-root launcher in an isolated fixture. They include every returned procedure, fact and rule, without excerpts or path substitutions. User messages, decision explanations, clarification questions and subsequent agent messages are illustrative authored examples; no autonomous model or lifecycle delivery was run. A successful command establishes state, not admission or task completion.

The fixture contains an example active change, one roadmap and two improvement packets. It starts on branch `main`; recovery scenarios move to `journey-recovery`. Each scenario uses an independent synthetic fixture session and private runtime directory; these identities are test clients, not production session recovery. Fixture paths in the outputs are actual paths. The source worktree's accepted state is not changed by these captures. Existing state is seeded through the public confirm/establish commands before the displayed message; setup is separately recorded in the capture manifest. The conversational activity and scope described below are required context, because non-governed markers store no task identity or scope.

**Terminology:** “No current state” means no established working mode. OPERATE, DIRECT and READ-ONLY have an established mode but no governed frame. “Clear” invokes `reset`. “Continue unchanged” means confirmation ends and preserves accepted state; there is no continuation command. An unchanged confirmation still replaces its private observation note.

## Instructions at entry: AGENTS.md

The agent reads the actual project instructions. The complete current file follows; its managed block supplies the per-message trigger and the pending-confirmation-answer exception.


````markdown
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

For each new user message, run and await `./osgk governance.confirm-frame` as a
standalone tool action from the repository root (`osgk.cmd` on Windows), before
answering or doing task work. Follow the returned procedure, facts and rules.
Command failure stops dependent work. Apply stops and revocations immediately.

If you ask a question or request clarification during frame confirmation,
continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.
Answers to workflow questions confirm normally. See the
[shared question rules](.openspec-kit/standards/workflow-rules.md#questions-during-confirmation).

Apply the [shared workflow rules](.openspec-kit/standards/workflow-rules.md)
throughout confirmation and authorized work for authority and scope, mutation
safeguards, declarations, workflow handoffs, communication and control return.

Remote-only advisory agents follow [External advisory work](.openspec-kit/standards/external-advisory.md).
Before governed OpenSpec mutation, run the [exact-version preflight](.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work).
Install or upgrade only with repository-root `osgk` from a qualified canonical
checkout.
<!-- END OPENSPEC GOVERNANCE KIT -->
````


## Scenario index

| Scenario | Current state | Path | Confirmation approval |
| --- | --- | --- | --- |
| [1. No current state → establish GOVERNED](#scenario-1) | none | confirm → establish governed | No mode/target change approval needed |
| [2. No current state → establish OPERATE](#scenario-2) | none | confirm → establish operate | No mode/target change approval needed |
| [3. No current state → establish DIRECT](#scenario-3) | none | confirm → establish direct | Ask: clarify intent or informed mode choice |
| [4. No current state → establish READ-ONLY](#scenario-4) | none | confirm → establish read-only | No mode/target change approval needed |
| [5. Current READ-ONLY → clear → establish GOVERNED](#scenario-5) | read-only | confirm → reset → establish governed | Ask: clarify intent or informed mode choice |
| [6. Current READ-ONLY → continue unchanged](#scenario-6) | read-only | confirm → preserve | No mode/target change approval needed |
| [7. Current OPERATE → clear → establish DIRECT](#scenario-7) | operate | confirm → reset → establish direct | Ask: clarify intent or informed mode choice |
| [8. Current OPERATE → continue unchanged](#scenario-8) | operate | confirm → preserve | No mode/target change approval needed |
| [9. Current DIRECT → clear → establish GOVERNED](#scenario-9) | direct | confirm → reset → establish governed | Supplied by explicit user direction |
| [10. Current DIRECT → continue with directly approved added scope](#scenario-10) | direct | confirm → preserve | No mode/target change approval needed |
| [11. Current GOVERNED → clear → establish new GOVERNED](#scenario-11) | governed | confirm → reset → establish governed | Supplied by explicit user direction |
| [12. Current GOVERNED → clear → establish DIRECT](#scenario-12) | governed | confirm → reset → establish direct | Ask: clarify intent or informed mode choice |
| [13. Current GOVERNED → continue unchanged](#scenario-13) | governed | confirm → preserve | No mode/target change approval needed |
| [14. Current GOVERNED → update authority on the same target](#scenario-14) | governed | confirm → reset → establish governed | No additional approval for authority update |
| [15. Current OPERATE → different activity in the same mode](#scenario-15) | operate | confirm → preserve | No mode/target change approval needed |
| [16. Current DIRECT → different directly approved activity in the same mode](#scenario-16) | direct | confirm → preserve | No mode/target change approval needed |
| [17. Current GOVERNED → branch reassessment → establish GOVERNED](#scenario-17) | governed | confirm → reassess → guarded reset → establish governed | Mode/target unchanged; reassess prior authority |
| [18. Current OPERATE → branch reassessment → establish OPERATE](#scenario-18) | operate | confirm → reassess → guarded reset → establish operate | Mode/target unchanged; reassess prior authority |
| [19. Current DIRECT → branch reassessment → establish DIRECT](#scenario-19) | direct | confirm → reassess → guarded reset → establish direct | Mode/target unchanged; reassess prior authority |
| [20. Current READ-ONLY → branch reassessment → establish READ-ONLY](#scenario-20) | read-only | confirm → reassess → guarded reset → establish read-only | Mode/target unchanged; reassess prior authority |

Mode and governed-target changes require user approval. Explicit direction already supplies it. Authority changes reflecting user instructions need no additional approval. A different activity in the same mode does not reset state. The index illustrates these rules without claiming exhaustive coverage. At any unresolved mode, target or consequential entry question, the agent asks and preserves current state. Rejection forbids the proposed effect; unclear answers leave the decision pending. An answer that materially changes intent or adds direction unrelated to the pending question starts normal confirmation for the whole message. Answers to questions asked after confirmation by a lifecycle workflow also confirm normally.

<a id="scenario-1"></a>

## 1. No current state → establish GOVERNED

**User message**

> Investigate and capture the export-format improvement: a new CSV export feature. Use Improvement Capture; do not implement the feature.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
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
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Agent follows the returned procedure**

The request names one improvement and explicitly authorizes Improvement Capture. Steps 2–4 resolve mode, target and entry without additional approval.

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "improvement",
      "identity": "export-format"
    },
    "authority": {
      "authorizedEntry": "osgk-improvement-capture",
      "provenance": [
        "Owner authorizes investigating and capturing the export-format feature opportunity; no implementation."
      ]
    }
  }
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized workflow: Improvement Capture (osgk-improvement-capture)
Purpose: Investigate and record an improvement opportunity, such as a new feature, enhancement or bug fix

Initial next action: Read `.agents/skills/osgk-improvement-capture/SKILL.md` now and follow its admission checks using the current user request, confirmed target and authorized entry.
The skill checks readiness and permissions. Reconsider the frame only if it identifies a contradiction.

Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### GOVERNED instructions

Report the target and authorized workflow; for null entry, report
“none — discussion/inspection only” and continue only that requested work.

For a newly established non-null entry, invoke the authorized workflow and follow
its entry procedure, admission checks and instructions. The result supplies the
instruction to invoke the skill, not the skill's full contents. For unchanged
confirmation, resume the current workflow where it left off; do not restart the
original entry or replace its progress.

Proceed through the current workflow's own gates and process, including permitted
handoffs to subsequent workflows. Each receiver applies its own gates. Preserve
the target and still-applicable entry: a permitted handoff does not require a
frame change merely because the receiver differs from that entry. Resolve
concrete contradictions before relying on the frame. Apply restrictions and
revocations immediately.

### Continue or stop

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

**Next required action:** report the mode, target and authorized workflow; follow the returned initial skill instruction and its independent admission checks. The source skill is reproduced in the appendix.

**Illustrative subsequent agent message**

> Working mode: GOVERNED
> Target: improvement: export-format
> Authorized workflow: osgk-improvement-capture
>
> I’ll investigate the CSV export opportunity and prepare an improvement recommendation within the capture workflow. Its required approval still applies before preserving the proposal.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-2"></a>

## 2. No current state → establish OPERATE

**User message**

> Use the existing report tool to generate the weekly report from the supplied dataset. Save it to the agreed reports folder.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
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
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Agent follows the returned procedure**

This uses an accepted capability under its existing contract. The request supplies the bounded operational effect; establish OPERATE, then apply the tool’s permissions.

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "operate"
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: OPERATE


Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### OPERATE instructions

Use the established capability's instructions, permissions and safety rules for
the requested operation. The stored mode grants no permission for another action.
If the capability cannot deliver the result without changing its behavior,
explain why and recommend switching to GOVERNED. Ask for direction if the user
has not already provided it. Obtain any required mode-transition approval before
resetting state or doing dependent work.

### Continue or stop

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

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: OPERATE
> I’ll generate the weekly report with the existing tool and save it to the agreed reports folder after its input and permission checks.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-3"></a>

## 3. No current state → establish DIRECT

**User message**

> Change the accepted report tool’s default output format from JSON to CSV. Keep this one-line configuration edit outside the formal change lifecycle.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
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
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Agent follows the returned procedure**

Step 2 recognizes protected behavior and step 6 requires an informed bounded DIRECT choice. Keep state empty while asking; the direct answer resumes this same confirmation. It authorizes only the stated edit.

**Agent asks before proceeding**

> Changing the default output format changes accepted behavior. I recommend GOVERNED planning and review. Do you instead approve DIRECT work limited to that one configuration value, without the formal lifecycle’s planning and review protections?

**User's direct answer to that pending confirmation question**

> Yes. I understand the implications. Use DIRECT for that configuration value only; do not change parsing, schemas or other behavior.

**Resume the same confirmation:** do not invoke `governance.confirm-frame` again for this direct answer. The pending question is explicit and reconstructable; its answer adds no separate request. No transition-dependent effects occurred while awaiting it.

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "direct"
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: DIRECT


Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### DIRECT instructions

Act only within the concrete scope directly instructed and approved by the user
in the session. A clear request can supply approval; ask only when scope or
permission is missing. Obtain approval for material scope expansion before that
effect, without resetting an unchanged mode. For protected changes, explain the
implications, recommend GOVERNED and respect the user's informed bounded choice.

Apply existing placement, overlap, security, publication and artifact-owner
rules. Use the qualified actual default branch for DIRECT work. Standalone
documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT does not imply governed planning, review, acceptance or completion.
Keep scope and user decisions in conversation/action evidence, not a new frame
or override ledger.

### Continue or stop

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

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: DIRECT
> I’ll make the approved default-format configuration edit, then verify its effect. The approved scope covers no parser, schema or other behavior changes.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-4"></a>

## 4. No current state → establish READ-ONLY

**User message**

> What is the difference between a CSV file and a JSON file?

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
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
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Agent follows the returned procedure**

Standalone explanation with no applicable governed subject or requested effect; establish READ-ONLY.

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "read-only"
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: READ-ONLY


Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### READ-ONLY instructions

Answer the standalone question or information request. Use permitted retrieval
and inspection without mutating files or performing operational effects. If the
request moves into another mode, obtain transition approval before resetting
state or doing work dependent on that change.

### Continue or stop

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

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: READ-ONLY
> CSV represents rows and columns, while JSON represents structured values such as objects and arrays. CSV suits tabular data; JSON can express nested data.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-5"></a>

## 5. Current READ-ONLY → clear → establish GOVERNED

Prior conversation: standalone explanation of data formats; no project effect was requested.

**User message**

> Can we improve the export experience?

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: READ-ONLY

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm read-only work

Follow this procedure to decide whether READ-ONLY still applies. Ask for clarification
when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether the user's intent remains READ-ONLY: standalone information
   without mutation or operational effects, outside GOVERNED, OPERATE or DIRECT
   work. Use the READ-ONLY definition below and its linked mode definitions.
   Permitted retrieval does not by itself change the mode.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and READ-ONLY instructions below.
   STOP THIS PROCEDURE HERE. Action permissions remain separate.

4. If the mode should change, obtain user approval before resetting state or
   doing work dependent on the change. An explicit instruction already supplies
   approval; do not ask again. Otherwise explain the proposed change and ask.
   Preserve state while the decision is pending or rejected. Apply restrictions
   and revocations immediately. For a protected change, recommend GOVERNED. Follow the selection rules
   if the user explicitly chooses DIRECT.

5. After approval, run `./osgk governance.confirm-frame reset`. On success,
   follow the returned establishment procedure. On failure, stop dependent work
   and follow recovery.

Canonical references: [READ-ONLY working mode](../../../standards/governed-routing.md#read-only-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### READ-ONLY instructions

Answer the standalone question or information request. Use permitted retrieval
and inspection without mutating files or performing operational effects. If the
request moves into another mode, obtain transition approval before resetting
state or doing work dependent on that change.

### Continue or stop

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

**Agent follows the returned procedure**

READ-ONLY step 4 clarifies the proposed mode change. Preserve READ-ONLY while pending. The answer authorizes GOVERNED, identifies the target and grants entry authority. Continue at step 5: reset, then follow establishment. No second approval is needed.

**Agent asks before proceeding**

> Do you want an explanation of possible approaches, or should I investigate and capture an improvement opportunity? If you want capture, which export improvement should I target?

**User's direct answer to that pending confirmation question**

> Investigate and capture export-format, the CSV export feature opportunity. Do not implement it.

**Resume the same confirmation:** do not invoke `governance.confirm-frame` again for this direct answer. The pending question is explicit and reconstructable; its answer adds no separate request. No transition-dependent effects occurred while awaiting it.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current working state cleared. No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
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
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "improvement",
      "identity": "export-format"
    },
    "authority": {
      "authorizedEntry": "osgk-improvement-capture",
      "provenance": [
        "Owner clarifies and authorizes investigation and capture of export-format, not implementation."
      ]
    }
  }
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized workflow: Improvement Capture (osgk-improvement-capture)
Purpose: Investigate and record an improvement opportunity, such as a new feature, enhancement or bug fix

Initial next action: Read `.agents/skills/osgk-improvement-capture/SKILL.md` now and follow its admission checks using the current user request, confirmed target and authorized entry.
The skill checks readiness and permissions. Reconsider the frame only if it identifies a contradiction.

Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### GOVERNED instructions

Report the target and authorized workflow; for null entry, report
“none — discussion/inspection only” and continue only that requested work.

For a newly established non-null entry, invoke the authorized workflow and follow
its entry procedure, admission checks and instructions. The result supplies the
instruction to invoke the skill, not the skill's full contents. For unchanged
confirmation, resume the current workflow where it left off; do not restart the
original entry or replace its progress.

Proceed through the current workflow's own gates and process, including permitted
handoffs to subsequent workflows. Each receiver applies its own gates. Preserve
the target and still-applicable entry: a permitted handoff does not require a
frame change merely because the receiver differs from that entry. Resolve
concrete contradictions before relying on the frame. Apply restrictions and
revocations immediately.

### Continue or stop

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

**Next required action:** report the mode, target and authorized workflow; follow the returned initial skill instruction and its independent admission checks. The source skill is reproduced in the appendix.

**Illustrative subsequent agent message**

> Working mode: GOVERNED
> Target: improvement: export-format
> Authorized workflow: osgk-improvement-capture
>
> I’ll investigate the CSV export opportunity through Improvement Capture.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-6"></a>

## 6. Current READ-ONLY → continue unchanged

Prior conversation: standalone explanation of data formats; no project effect was requested.

**User message**

> Can JSON represent nested data?

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: READ-ONLY

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm read-only work

Follow this procedure to decide whether READ-ONLY still applies. Ask for clarification
when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether the user's intent remains READ-ONLY: standalone information
   without mutation or operational effects, outside GOVERNED, OPERATE or DIRECT
   work. Use the READ-ONLY definition below and its linked mode definitions.
   Permitted retrieval does not by itself change the mode.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and READ-ONLY instructions below.
   STOP THIS PROCEDURE HERE. Action permissions remain separate.

4. If the mode should change, obtain user approval before resetting state or
   doing work dependent on the change. An explicit instruction already supplies
   approval; do not ask again. Otherwise explain the proposed change and ask.
   Preserve state while the decision is pending or rejected. Apply restrictions
   and revocations immediately. For a protected change, recommend GOVERNED. Follow the selection rules
   if the user explicitly chooses DIRECT.

5. After approval, run `./osgk governance.confirm-frame reset`. On success,
   follow the returned establishment procedure. On failure, stop dependent work
   and follow recovery.

Canonical references: [READ-ONLY working mode](../../../standards/governed-routing.md#read-only-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### READ-ONLY instructions

Answer the standalone question or information request. Use permitted retrieval
and inspection without mutating files or performing operational effects. If the
request moves into another mode, obtain transition approval before resetting
state or doing work dependent on that change.

### Continue or stop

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

**Agent follows the returned procedure**

READ-ONLY step 3 terminates confirmation. No reset or establishment; accepted state is unchanged.

**Commands not invoked:** no reset and no establish. The accepted private record is byte-equivalent in semantic content, including its generation; the observation note is refreshed by confirm.

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: READ-ONLY
> Yes. JSON objects and arrays can contain other objects and arrays, which lets it represent nested data.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-7"></a>

## 7. Current OPERATE → clear → establish DIRECT

Prior conversation: the owner authorized report generation with the existing tool, supplied dataset and agreed destination.

**User message**

> The tool works, but I now want its accepted default output format changed from JSON to CSV. Make that one-line configuration edit outside formal planning.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: OPERATE

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm operational work

Follow this procedure to decide whether OPERATE still applies. Ask for clarification
when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether the user's intent remains OPERATE: using established
   project capabilities for their accepted purposes, including related questions
   and diagnostics. Use the OPERATE definition below.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and OPERATE instructions below.
   STOP THIS PROCEDURE HERE. Action permissions remain separate.

4. If the mode should change, obtain user approval before resetting state or
   doing work dependent on the change. An explicit instruction already supplies
   approval; do not ask again. Otherwise explain the proposed change and ask.
   Preserve state while the decision is pending or rejected. Apply restrictions
   and revocations immediately. For a protected change, recommend GOVERNED. Follow the selection rules
   if the user explicitly chooses DIRECT.

5. After approval, run `./osgk governance.confirm-frame reset`. On success,
   follow the returned establishment procedure. On failure, stop dependent work
   and follow recovery.

Canonical references: [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### OPERATE instructions

Use the established capability's instructions, permissions and safety rules for
the requested operation. The stored mode grants no permission for another action.
If the capability cannot deliver the result without changing its behavior,
explain why and recommend switching to GOVERNED. Ask for direction if the user
has not already provided it. Obtain any required mode-transition approval before
resetting state or doing dependent work.

### Continue or stop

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

**Agent follows the returned procedure**

OPERATE step 4 recommends GOVERNED. The confirmation question clarifies the user’s explicit request for DIRECT and explains its implications. The user approves the informed bounded DIRECT choice. Continue at step 5: reset and establish DIRECT. Its complete action instructions are returned on establishment.

**Agent asks before proceeding**

> This changes the report tool’s accepted behavior, so I recommend GOVERNED planning and review. Do you approve leaving operational use and choosing DIRECT for only the default-format configuration value, with the formal lifecycle’s planning and review protections omitted?

**User's direct answer to that pending confirmation question**

> Yes. Leave operational use and use DIRECT for that configuration value only; keep parsing, schemas and other behavior unchanged.

**Resume the same confirmation:** do not invoke `governance.confirm-frame` again for this direct answer. The pending question is explicit and reconstructable; its answer adds no separate request. No transition-dependent effects occurred while awaiting it.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current working state cleared. No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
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
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "direct"
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: DIRECT


Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### DIRECT instructions

Act only within the concrete scope directly instructed and approved by the user
in the session. A clear request can supply approval; ask only when scope or
permission is missing. Obtain approval for material scope expansion before that
effect, without resetting an unchanged mode. For protected changes, explain the
implications, recommend GOVERNED and respect the user's informed bounded choice.

Apply existing placement, overlap, security, publication and artifact-owner
rules. Use the qualified actual default branch for DIRECT work. Standalone
documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT does not imply governed planning, review, acceptance or completion.
Keep scope and user decisions in conversation/action evidence, not a new frame
or override ledger.

### Continue or stop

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

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: DIRECT
> I’ll change the approved default-format configuration value and verify the result within that scope.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-8"></a>

## 8. Current OPERATE → continue unchanged

Prior conversation: the owner authorized report generation with the existing tool, supplied dataset and agreed destination.

**User message**

> Generate the same weekly report for the next supplied dataset, in the same agreed reports folder.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: OPERATE

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm operational work

Follow this procedure to decide whether OPERATE still applies. Ask for clarification
when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether the user's intent remains OPERATE: using established
   project capabilities for their accepted purposes, including related questions
   and diagnostics. Use the OPERATE definition below.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and OPERATE instructions below.
   STOP THIS PROCEDURE HERE. Action permissions remain separate.

4. If the mode should change, obtain user approval before resetting state or
   doing work dependent on the change. An explicit instruction already supplies
   approval; do not ask again. Otherwise explain the proposed change and ask.
   Preserve state while the decision is pending or rejected. Apply restrictions
   and revocations immediately. For a protected change, recommend GOVERNED. Follow the selection rules
   if the user explicitly chooses DIRECT.

5. After approval, run `./osgk governance.confirm-frame reset`. On success,
   follow the returned establishment procedure. On failure, stop dependent work
   and follow recovery.

Canonical references: [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### OPERATE instructions

Use the established capability's instructions, permissions and safety rules for
the requested operation. The stored mode grants no permission for another action.
If the capability cannot deliver the result without changing its behavior,
explain why and recommend switching to GOVERNED. Ask for direction if the user
has not already provided it. Obtain any required mode-transition approval before
resetting state or doing dependent work.

### Continue or stop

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

**Agent follows the returned procedure**

The established operational activity is report generation. This is another normal operation in that activity: OPERATE step 3 ends confirmation. The new request grants the specific operation; the stored mode supplies none.

**Commands not invoked:** no reset and no establish. The accepted private record is byte-equivalent in semantic content, including its generation; the observation note is refreshed by confirm.

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: OPERATE
> I’ll generate the next report using the same tool and destination, after checking the new dataset.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-9"></a>

## 9. Current DIRECT → clear → establish GOVERNED

Prior conversation: the owner made an informed DIRECT choice for only the report tool’s default-format configuration value. No other edit was approved.

**User message**

> Stop the direct configuration edit. Instead investigate and capture export-format as a CSV export feature opportunity through Improvement Capture. Do not implement it.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: DIRECT

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm direct work

Follow this procedure to decide whether DIRECT still applies. Ask for clarification
when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether the request continues work through direct user direction
   and approval outside governed lifecycle workflows. Do not infer action scope
   or permission from the stored mode.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and DIRECT instructions below.
   STOP THIS PROCEDURE HERE. Action permissions remain separate.

4. If the mode should change, obtain user approval before resetting state or
   doing work dependent on the change. An explicit instruction already supplies
   approval; do not ask again. Otherwise explain the proposed change and ask.
   Preserve state while the decision is pending or rejected. Apply restrictions
   and revocations immediately. For a protected change, recommend GOVERNED. Follow the selection rules
   if the user explicitly chooses DIRECT.

5. After approval, run `./osgk governance.confirm-frame reset`. On success,
   follow the returned establishment procedure. On failure, stop dependent work
   and follow recovery.

Canonical references: [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### DIRECT instructions

Act only within the concrete scope directly instructed and approved by the user
in the session. A clear request can supply approval; ask only when scope or
permission is missing. Obtain approval for material scope expansion before that
effect, without resetting an unchanged mode. For protected changes, explain the
implications, recommend GOVERNED and respect the user's informed bounded choice.

Apply existing placement, overlap, security, publication and artifact-owner
rules. Use the qualified actual default branch for DIRECT work. Standalone
documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT does not imply governed planning, review, acceptance or completion.
Keep scope and user decisions in conversation/action evidence, not a new frame
or override ledger.

### Continue or stop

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

**Agent follows the returned procedure**

Apply the stop immediately. The user explicitly directs the mode change, identifies the target and authorizes Improvement Capture. DIRECT step 4 needs no second approval. Continue at step 5: reset and establish GOVERNED.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current working state cleared. No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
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
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "improvement",
      "identity": "export-format"
    },
    "authority": {
      "authorizedEntry": "osgk-improvement-capture",
      "provenance": [
        "Owner stops direct work and explicitly authorizes investigation and capture of export-format."
      ]
    }
  }
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized workflow: Improvement Capture (osgk-improvement-capture)
Purpose: Investigate and record an improvement opportunity, such as a new feature, enhancement or bug fix

Initial next action: Read `.agents/skills/osgk-improvement-capture/SKILL.md` now and follow its admission checks using the current user request, confirmed target and authorized entry.
The skill checks readiness and permissions. Reconsider the frame only if it identifies a contradiction.

Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### GOVERNED instructions

Report the target and authorized workflow; for null entry, report
“none — discussion/inspection only” and continue only that requested work.

For a newly established non-null entry, invoke the authorized workflow and follow
its entry procedure, admission checks and instructions. The result supplies the
instruction to invoke the skill, not the skill's full contents. For unchanged
confirmation, resume the current workflow where it left off; do not restart the
original entry or replace its progress.

Proceed through the current workflow's own gates and process, including permitted
handoffs to subsequent workflows. Each receiver applies its own gates. Preserve
the target and still-applicable entry: a permitted handoff does not require a
frame change merely because the receiver differs from that entry. Resolve
concrete contradictions before relying on the frame. Apply restrictions and
revocations immediately.

### Continue or stop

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

**Next required action:** report the mode, target and authorized workflow; follow the returned initial skill instruction and its independent admission checks. The source skill is reproduced in the appendix.

**Illustrative subsequent agent message**

> Working mode: GOVERNED
> Target: improvement: export-format
> Authorized workflow: osgk-improvement-capture
>
> The direct edit is stopped. I’ll investigate the CSV export opportunity through Improvement Capture.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-10"></a>

## 10. Current DIRECT → continue with directly approved added scope

Prior conversation: the owner made an informed DIRECT choice for only the report tool’s default-format configuration value. No other edit was approved.

**User message**

> Also adjust the adjacent output-format help text to say CSV.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: DIRECT

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm direct work

Follow this procedure to decide whether DIRECT still applies. Ask for clarification
when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether the request continues work through direct user direction
   and approval outside governed lifecycle workflows. Do not infer action scope
   or permission from the stored mode.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and DIRECT instructions below.
   STOP THIS PROCEDURE HERE. Action permissions remain separate.

4. If the mode should change, obtain user approval before resetting state or
   doing work dependent on the change. An explicit instruction already supplies
   approval; do not ask again. Otherwise explain the proposed change and ask.
   Preserve state while the decision is pending or rejected. Apply restrictions
   and revocations immediately. For a protected change, recommend GOVERNED. Follow the selection rules
   if the user explicitly chooses DIRECT.

5. After approval, run `./osgk governance.confirm-frame reset`. On success,
   follow the returned establishment procedure. On failure, stop dependent work
   and follow recovery.

Canonical references: [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### DIRECT instructions

Act only within the concrete scope directly instructed and approved by the user
in the session. A clear request can supply approval; ask only when scope or
permission is missing. Obtain approval for material scope expansion before that
effect, without resetting an unchanged mode. For protected changes, explain the
implications, recommend GOVERNED and respect the user's informed bounded choice.

Apply existing placement, overlap, security, publication and artifact-owner
rules. Use the qualified actual default branch for DIRECT work. Standalone
documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT does not imply governed planning, review, acceptance or completion.
Keep scope and user decisions in conversation/action evidence, not a new frame
or override ledger.

### Continue or stop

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

**Agent follows the returned procedure**

DIRECT remains applicable. Step 3 completes confirmation without reset or establishment and returns DIRECT instructions. The clear request directly approves the concrete added edit; no second approval is needed. Scope approval belongs to the direct action, rather than a confirmation question.

**Commands not invoked:** no reset and no establish. The accepted private record is byte-equivalent in semantic content, including its generation; the observation note is refreshed by confirm.

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: DIRECT
>
> I’ll update the adjacent help text within the scope you requested and check that it agrees with the CSV default.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-11"></a>

## 11. Current GOVERNED → clear → establish new GOVERNED

Prior conversation: the owner authorized investigation and capture of the export-format improvement, with no implementation permission.

**User message**

> Switch from export-format to import-format. Investigate and capture the JSON import enhancement instead. Do not implement it.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: GOVERNED
Target: improvement/export-format
Authorized workflow: osgk-improvement-capture

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm governed work

Follow this procedure to decide whether the current mode, target and authority
still apply. Ask for clarification when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Check whether the user requests a different mode or governed target.
   Related questions, inspection and using an established capability within the
   work do not by themselves change either. Use the mode and transition rules.
   A clear instruction or existing approval permits the change: go to step 5.
   For a proposed or unclear change, explain it and ask. Preserve state while
   awaiting approval or after rejection; stop work dependent on that change.
   If the answer is pending or unclear, stop here. If rejected or no change is
   requested, continue at step 3 with the current mode and target.

3. Determine whether the user grants new workflow-entry authority, revokes the
   current grant or leaves it unchanged. Reflect clear instructions without
   asking for additional approval. Clarify uncertainty. A hold/no-write direction
   is not automatically revocation; apply its restriction immediately.
   Automatic handoffs, reviewer choices and related questions preserve a still-
   applicable entry. A new grant or revocation goes to step 5.

4. If mode, target and entry remain applicable, preserve frame and provenance
   without a state write. Confirmation is complete. Follow Finish confirmation
   and GOVERNED instructions below. STOP THIS PROCEDURE HERE.

5. Run `./osgk governance.confirm-frame reset`. On success, follow the returned
   establishment procedure. On failure, stop dependent work and follow recovery.
   Apply revocations even if reconciliation fails.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### GOVERNED instructions

Report the target and authorized workflow; for null entry, report
“none — discussion/inspection only” and continue only that requested work.

For a newly established non-null entry, invoke the authorized workflow and follow
its entry procedure, admission checks and instructions. The result supplies the
instruction to invoke the skill, not the skill's full contents. For unchanged
confirmation, resume the current workflow where it left off; do not restart the
original entry or replace its progress.

Proceed through the current workflow's own gates and process, including permitted
handoffs to subsequent workflows. Each receiver applies its own gates. Preserve
the target and still-applicable entry: a permitted handoff does not require a
frame change merely because the receiver differs from that entry. Resolve
concrete contradictions before relying on the frame. Apply restrictions and
revocations immediately.

### Continue or stop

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

**Agent follows the returned procedure**

GOVERNED step 2 recognizes explicit selection of a different target and goes to step 5. Reset then establish the new target and entry. No extra approval is needed because the message already grants it.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current working state cleared. No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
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
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "improvement",
      "identity": "import-format"
    },
    "authority": {
      "authorizedEntry": "osgk-improvement-capture",
      "provenance": [
        "Owner explicitly switches to investigation and capture of import-format; no implementation."
      ]
    }
  }
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / import-format
Authorized workflow: Improvement Capture (osgk-improvement-capture)
Purpose: Investigate and record an improvement opportunity, such as a new feature, enhancement or bug fix

Initial next action: Read `.agents/skills/osgk-improvement-capture/SKILL.md` now and follow its admission checks using the current user request, confirmed target and authorized entry.
The skill checks readiness and permissions. Reconsider the frame only if it identifies a contradiction.

Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### GOVERNED instructions

Report the target and authorized workflow; for null entry, report
“none — discussion/inspection only” and continue only that requested work.

For a newly established non-null entry, invoke the authorized workflow and follow
its entry procedure, admission checks and instructions. The result supplies the
instruction to invoke the skill, not the skill's full contents. For unchanged
confirmation, resume the current workflow where it left off; do not restart the
original entry or replace its progress.

Proceed through the current workflow's own gates and process, including permitted
handoffs to subsequent workflows. Each receiver applies its own gates. Preserve
the target and still-applicable entry: a permitted handoff does not require a
frame change merely because the receiver differs from that entry. Resolve
concrete contradictions before relying on the frame. Apply restrictions and
revocations immediately.

### Continue or stop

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

**Next required action:** report the mode, target and authorized workflow; follow the returned initial skill instruction and its independent admission checks. The source skill is reproduced in the appendix.

**Illustrative subsequent agent message**

> Working mode: GOVERNED
> Target: improvement: import-format
> Authorized workflow: osgk-improvement-capture
>
> I’ll investigate the JSON import enhancement through Improvement Capture.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-12"></a>

## 12. Current GOVERNED → clear → establish DIRECT

Prior conversation: the owner authorized investigation and capture of the export-format improvement, with no implementation permission.

**User message**

> Pause the export-format investigation. Just change the accepted report tool’s default output format from JSON to CSV directly, outside the formal lifecycle.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: GOVERNED
Target: improvement/export-format
Authorized workflow: osgk-improvement-capture

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm governed work

Follow this procedure to decide whether the current mode, target and authority
still apply. Ask for clarification when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Check whether the user requests a different mode or governed target.
   Related questions, inspection and using an established capability within the
   work do not by themselves change either. Use the mode and transition rules.
   A clear instruction or existing approval permits the change: go to step 5.
   For a proposed or unclear change, explain it and ask. Preserve state while
   awaiting approval or after rejection; stop work dependent on that change.
   If the answer is pending or unclear, stop here. If rejected or no change is
   requested, continue at step 3 with the current mode and target.

3. Determine whether the user grants new workflow-entry authority, revokes the
   current grant or leaves it unchanged. Reflect clear instructions without
   asking for additional approval. Clarify uncertainty. A hold/no-write direction
   is not automatically revocation; apply its restriction immediately.
   Automatic handoffs, reviewer choices and related questions preserve a still-
   applicable entry. A new grant or revocation goes to step 5.

4. If mode, target and entry remain applicable, preserve frame and provenance
   without a state write. Confirmation is complete. Follow Finish confirmation
   and GOVERNED instructions below. STOP THIS PROCEDURE HERE.

5. Run `./osgk governance.confirm-frame reset`. On success, follow the returned
   establishment procedure. On failure, stop dependent work and follow recovery.
   Apply revocations even if reconciliation fails.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### GOVERNED instructions

Report the target and authorized workflow; for null entry, report
“none — discussion/inspection only” and continue only that requested work.

For a newly established non-null entry, invoke the authorized workflow and follow
its entry procedure, admission checks and instructions. The result supplies the
instruction to invoke the skill, not the skill's full contents. For unchanged
confirmation, resume the current workflow where it left off; do not restart the
original entry or replace its progress.

Proceed through the current workflow's own gates and process, including permitted
handoffs to subsequent workflows. Each receiver applies its own gates. Preserve
the target and still-applicable entry: a permitted handoff does not require a
frame change merely because the receiver differs from that entry. Resolve
concrete contradictions before relying on the frame. Apply restrictions and
revocations immediately.

### Continue or stop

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

**Agent follows the returned procedure**

GOVERNED step 2 resolves the informed DIRECT choice after explaining protected implications and recommending GOVERNED. Preserve the frame while the answer is pending. The answer supplies mode-change approval; continue at step 5, reset and establish DIRECT. Clearing state does not erase historical workflow records.

**Agent asks before proceeding**

> Leaving GOVERNED requires explicit approval. Changing the tool’s default format changes accepted behavior, so I recommend continuing through governed planning and review. Do you instead approve leaving GOVERNED and using DIRECT for only that configuration value, with formal planning and review omitted?

**User's direct answer to that pending confirmation question**

> Yes. Leave GOVERNED and use DIRECT for that one configuration value only. Do not change parsing, schemas or any other behavior.

**Resume the same confirmation:** do not invoke `governance.confirm-frame` again for this direct answer. The pending question is explicit and reconstructable; its answer adds no separate request. No transition-dependent effects occurred while awaiting it.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current working state cleared. No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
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
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "direct"
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: DIRECT


Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### DIRECT instructions

Act only within the concrete scope directly instructed and approved by the user
in the session. A clear request can supply approval; ask only when scope or
permission is missing. Obtain approval for material scope expansion before that
effect, without resetting an unchanged mode. For protected changes, explain the
implications, recommend GOVERNED and respect the user's informed bounded choice.

Apply existing placement, overlap, security, publication and artifact-owner
rules. Use the qualified actual default branch for DIRECT work. Standalone
documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT does not imply governed planning, review, acceptance or completion.
Keep scope and user decisions in conversation/action evidence, not a new frame
or override ledger.

### Continue or stop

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

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: DIRECT
> I’ll make the approved default-format configuration edit through DIRECT and verify its effect within the stated scope.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-13"></a>

## 13. Current GOVERNED → continue unchanged

Prior conversation: the owner authorized investigation and capture of the export-format improvement, with no implementation permission.

**User message**

> For the export-format investigation, explain which CSV compatibility questions you would examine before recommending the feature.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: GOVERNED
Target: improvement/export-format
Authorized workflow: osgk-improvement-capture

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm governed work

Follow this procedure to decide whether the current mode, target and authority
still apply. Ask for clarification when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Check whether the user requests a different mode or governed target.
   Related questions, inspection and using an established capability within the
   work do not by themselves change either. Use the mode and transition rules.
   A clear instruction or existing approval permits the change: go to step 5.
   For a proposed or unclear change, explain it and ask. Preserve state while
   awaiting approval or after rejection; stop work dependent on that change.
   If the answer is pending or unclear, stop here. If rejected or no change is
   requested, continue at step 3 with the current mode and target.

3. Determine whether the user grants new workflow-entry authority, revokes the
   current grant or leaves it unchanged. Reflect clear instructions without
   asking for additional approval. Clarify uncertainty. A hold/no-write direction
   is not automatically revocation; apply its restriction immediately.
   Automatic handoffs, reviewer choices and related questions preserve a still-
   applicable entry. A new grant or revocation goes to step 5.

4. If mode, target and entry remain applicable, preserve frame and provenance
   without a state write. Confirmation is complete. Follow Finish confirmation
   and GOVERNED instructions below. STOP THIS PROCEDURE HERE.

5. Run `./osgk governance.confirm-frame reset`. On success, follow the returned
   establishment procedure. On failure, stop dependent work and follow recovery.
   Apply revocations even if reconciliation fails.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### GOVERNED instructions

Report the target and authorized workflow; for null entry, report
“none — discussion/inspection only” and continue only that requested work.

For a newly established non-null entry, invoke the authorized workflow and follow
its entry procedure, admission checks and instructions. The result supplies the
instruction to invoke the skill, not the skill's full contents. For unchanged
confirmation, resume the current workflow where it left off; do not restart the
original entry or replace its progress.

Proceed through the current workflow's own gates and process, including permitted
handoffs to subsequent workflows. Each receiver applies its own gates. Preserve
the target and still-applicable entry: a permitted handoff does not require a
frame change merely because the receiver differs from that entry. Resolve
concrete contradictions before relying on the frame. Apply restrictions and
revocations immediately.

### Continue or stop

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

**Agent follows the returned procedure**

A related question preserves the improvement target and capture authority. GOVERNED step 4 completes confirmation without a state or provenance write. Follow the returned GOVERNED instructions and continue the active workflow; do not restart its original entry.

**Commands not invoked:** no reset and no establish. The accepted private record is byte-equivalent in semantic content, including its generation; the observation note is refreshed by confirm.

**Next required action:** follow Finish confirmation and GOVERNED instructions. Continue the active Improvement Capture work without restarting its initial entry.

**Illustrative subsequent agent message**

> Working mode: GOVERNED
> Target: improvement: export-format
> Authorized workflow: osgk-improvement-capture
>
> I would examine delimiter and quoting behavior, character encoding, headers, date and number formats, and compatibility with the tools that will read the exports. Those findings would inform the recommendation; they do not authorize implementation.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-14"></a>

## 14. Current GOVERNED → update authority on the same target

Prior conversation: the owner authorized investigation and capture of the export-format improvement, with no implementation permission.

**User message**

> Keep export-format as the target, but stop Improvement Capture. Only explain the compatibility questions; do not enter a lifecycle workflow.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: GOVERNED
Target: improvement/export-format
Authorized workflow: osgk-improvement-capture

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm governed work

Follow this procedure to decide whether the current mode, target and authority
still apply. Ask for clarification when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Check whether the user requests a different mode or governed target.
   Related questions, inspection and using an established capability within the
   work do not by themselves change either. Use the mode and transition rules.
   A clear instruction or existing approval permits the change: go to step 5.
   For a proposed or unclear change, explain it and ask. Preserve state while
   awaiting approval or after rejection; stop work dependent on that change.
   If the answer is pending or unclear, stop here. If rejected or no change is
   requested, continue at step 3 with the current mode and target.

3. Determine whether the user grants new workflow-entry authority, revokes the
   current grant or leaves it unchanged. Reflect clear instructions without
   asking for additional approval. Clarify uncertainty. A hold/no-write direction
   is not automatically revocation; apply its restriction immediately.
   Automatic handoffs, reviewer choices and related questions preserve a still-
   applicable entry. A new grant or revocation goes to step 5.

4. If mode, target and entry remain applicable, preserve frame and provenance
   without a state write. Confirmation is complete. Follow Finish confirmation
   and GOVERNED instructions below. STOP THIS PROCEDURE HERE.

5. Run `./osgk governance.confirm-frame reset`. On success, follow the returned
   establishment procedure. On failure, stop dependent work and follow recovery.
   Apply revocations even if reconciliation fails.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### GOVERNED instructions

Report the target and authorized workflow; for null entry, report
“none — discussion/inspection only” and continue only that requested work.

For a newly established non-null entry, invoke the authorized workflow and follow
its entry procedure, admission checks and instructions. The result supplies the
instruction to invoke the skill, not the skill's full contents. For unchanged
confirmation, resume the current workflow where it left off; do not restart the
original entry or replace its progress.

Proceed through the current workflow's own gates and process, including permitted
handoffs to subsequent workflows. Each receiver applies its own gates. Preserve
the target and still-applicable entry: a permitted handoff does not require a
frame change merely because the receiver differs from that entry. Resolve
concrete contradictions before relying on the frame. Apply restrictions and
revocations immediately.

### Continue or stop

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

**Agent follows the returned procedure**

The mode and target remain GOVERNED/export-format. Step 3 applies the revocation immediately and reflects the new authority without extra approval. Step 5 resets state; establishment keeps the same target with null entry. No lifecycle skill is entered.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current working state cleared. No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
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
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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
| "refs/heads/main" | "inspected" | null |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "improvement",
      "identity": "export-format"
    },
    "authority": {
      "authorizedEntry": null,
      "provenance": [
        "User revoked Improvement Capture entry for export-format and requested discussion only."
      ]
    }
  }
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized workflow: none — discussion/inspection only

Initial next action: do not enter a lifecycle workflow. Continue only the requested discussion or inspection of this target.

Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### GOVERNED instructions

Report the target and authorized workflow; for null entry, report
“none — discussion/inspection only” and continue only that requested work.

For a newly established non-null entry, invoke the authorized workflow and follow
its entry procedure, admission checks and instructions. The result supplies the
instruction to invoke the skill, not the skill's full contents. For unchanged
confirmation, resume the current workflow where it left off; do not restart the
original entry or replace its progress.

Proceed through the current workflow's own gates and process, including permitted
handoffs to subsequent workflows. Each receiver applies its own gates. Preserve
the target and still-applicable entry: a permitted handoff does not require a
frame change merely because the receiver differs from that entry. Resolve
concrete contradictions before relying on the frame. Apply restrictions and
revocations immediately.

### Continue or stop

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

**Next required action:** follow Finish confirmation and GOVERNED instructions. Report discussion/inspection-only authority and answer the requested question without entering a lifecycle skill.

**Illustrative subsequent agent message**

> Working mode: GOVERNED
> Target: improvement: export-format
> Authorized workflow: none — discussion/inspection only
>
> I’ll explain the compatibility questions for export-format under your discussion-only direction.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-15"></a>

## 15. Current OPERATE → different activity in the same mode

Prior conversation: the owner authorized report generation with the existing tool, supplied dataset and agreed destination.

**User message**

> Now use the existing accepted archive tool to list the supplied archive’s contents.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: OPERATE

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm operational work

Follow this procedure to decide whether OPERATE still applies. Ask for clarification
when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether the user's intent remains OPERATE: using established
   project capabilities for their accepted purposes, including related questions
   and diagnostics. Use the OPERATE definition below.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and OPERATE instructions below.
   STOP THIS PROCEDURE HERE. Action permissions remain separate.

4. If the mode should change, obtain user approval before resetting state or
   doing work dependent on the change. An explicit instruction already supplies
   approval; do not ask again. Otherwise explain the proposed change and ask.
   Preserve state while the decision is pending or rejected. Apply restrictions
   and revocations immediately. For a protected change, recommend GOVERNED. Follow the selection rules
   if the user explicitly chooses DIRECT.

5. After approval, run `./osgk governance.confirm-frame reset`. On success,
   follow the returned establishment procedure. On failure, stop dependent work
   and follow recovery.

Canonical references: [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### OPERATE instructions

Use the established capability's instructions, permissions and safety rules for
the requested operation. The stored mode grants no permission for another action.
If the capability cannot deliver the result without changing its behavior,
explain why and recommend switching to GOVERNED. Ask for direction if the user
has not already provided it. Obtain any required mode-transition approval before
resetting state or doing dependent work.

### Continue or stop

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

**Agent follows the returned procedure**

This uses another established capability for its accepted purpose. OPERATE remains applicable, so step 3 completes confirmation without resetting state. The new request supplies direction for the archive operation; the tool’s own permissions still apply.

**Commands not invoked:** no reset and no establish. The accepted private record is byte-equivalent in semantic content, including its generation; the observation note is refreshed by confirm.

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: OPERATE
>
> I’ll list the archive contents using the established archive tool.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-16"></a>

## 16. Current DIRECT → different directly approved activity in the same mode

Prior conversation: the owner made an informed DIRECT choice for only the report tool’s default-format configuration value. No other edit was approved.

**User message**

> Stop the configuration edit. Use DIRECT to correct only the misspelled report title in the help page.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Current working mode: DIRECT

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: confirm direct work

Follow this procedure to decide whether DIRECT still applies. Ask for clarification
when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether the request continues work through direct user direction
   and approval outside governed lifecycle workflows. Do not infer action scope
   or permission from the stored mode.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and DIRECT instructions below.
   STOP THIS PROCEDURE HERE. Action permissions remain separate.

4. If the mode should change, obtain user approval before resetting state or
   doing work dependent on the change. An explicit instruction already supplies
   approval; do not ask again. Otherwise explain the proposed change and ask.
   Preserve state while the decision is pending or rejected. Apply restrictions
   and revocations immediately. For a protected change, recommend GOVERNED. Follow the selection rules
   if the user explicitly chooses DIRECT.

5. After approval, run `./osgk governance.confirm-frame reset`. On success,
   follow the returned establishment procedure. On failure, stop dependent work
   and follow recovery.

Canonical references: [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Rules

### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.


### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### DIRECT instructions

Act only within the concrete scope directly instructed and approved by the user
in the session. A clear request can supply approval; ask only when scope or
permission is missing. Obtain approval for material scope expansion before that
effect, without resetting an unchanged mode. For protected changes, explain the
implications, recommend GOVERNED and respect the user's informed bounded choice.

Apply existing placement, overlap, security, publication and artifact-owner
rules. Use the qualified actual default branch for DIRECT work. Standalone
documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT does not imply governed planning, review, acceptance or completion.
Keep scope and user decisions in conversation/action evidence, not a new frame
or override ledger.

### Continue or stop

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

**Agent follows the returned procedure**

Apply the stop immediately. The user directly instructs and approves a different bounded project edit within DIRECT. Step 3 completes confirmation without reset or establishment. Use the new action scope; the previous configuration permission does not define this task.

**Commands not invoked:** no reset and no establish. The accepted private record is byte-equivalent in semantic content, including its generation; the observation note is refreshed by confirm.

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: DIRECT
>
> The configuration edit is stopped. I’ll correct only the misspelled report title you identified.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-17"></a>

## 17. Current GOVERNED → branch reassessment → establish GOVERNED

Prior conversation: the owner authorized investigation and capture of the export-format improvement, with no implementation permission.

**User message**

> Continue the already authorized export-format investigation in this branch; do not implement the feature.

Observed fixture context: Git has moved from `main` to `journey-recovery` in the same repository, worktree and session. The accepted record still describes `main`.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Branch context changed: main → journey-recovery.
Recorded working mode: GOVERNED
Target: improvement/export-format
Authorized workflow: osgk-improvement-capture
Recorded state is preserved for comparison; reassessment is required before work continues.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Reassess changed branch context

The recorded state is preserved but cannot authorize work in the changed branch
context. Compare its mode and target with the latest message in the whole
conversation. Use establishment steps 1–4 or 6 below to resolve intended mode,
target and authority; do not treat the old frame as current permission. Obtain
any missing mode/target transition approval before reset. Existing explicit
direction suffices; ask only if intent or authority is unclear.

Before reaching either establishment submission (step 5 or 7), run
`./osgk governance.confirm-frame reset` once that comparison is resolved.
The guarded reset returns the establishment procedure with fresh empty-state
context. Continue it immediately under existing authority, then follow the
receiving workflow's gates. Do not call establish against nonempty state or
snapshot the unreconciled frame. If context changed again, follow the diagnostic
and refresh confirmation; do not retry the old decision blindly.


### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
journey-recovery
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

| kind | identity | status | path | source | branch |
| --- | --- | --- | --- | --- | --- |
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Agent follows the returned procedure**

The recorded GOVERNED state belongs to main; the fixture is now on journey-recovery. Confirmation immediately returns A with reassessment-required, retaining the old state for comparison. Follow the recovery preamble: compare prior mode, target and authentic authority with the current request, and resolve intent using A before submitting. This request preserves the mode, target and capture entry; no additional transition approval is needed. Run guarded reset immediately before establishment, then continue the returned A procedure. Branch placement and the receiving action's own gates still apply. The old record cannot authorize work or a snapshot in the changed branch.

**Recovery observation:** the accepted state and generation are unchanged. Only the existing observation note was refreshed for A and the new branch. The previous state is comparison context, not permission to proceed.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current working state cleared. No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
journey-recovery
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

| kind | identity | status | path | source | branch |
| --- | --- | --- | --- | --- | --- |
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "improvement",
      "identity": "export-format"
    },
    "authority": {
      "authorizedEntry": "osgk-improvement-capture",
      "provenance": [
        "Owner authorized investigation and capture of the export-format improvement."
      ]
    }
  }
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized workflow: Improvement Capture (osgk-improvement-capture)
Purpose: Investigate and record an improvement opportunity, such as a new feature, enhancement or bug fix

Initial next action: Read `.agents/skills/osgk-improvement-capture/SKILL.md` now and follow its admission checks using the current user request, confirmed target and authorized entry.
The skill checks readiness and permissions. Reconsider the frame only if it identifies a contradiction.

Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### GOVERNED instructions

Report the target and authorized workflow; for null entry, report
“none — discussion/inspection only” and continue only that requested work.

For a newly established non-null entry, invoke the authorized workflow and follow
its entry procedure, admission checks and instructions. The result supplies the
instruction to invoke the skill, not the skill's full contents. For unchanged
confirmation, resume the current workflow where it left off; do not restart the
original entry or replace its progress.

Proceed through the current workflow's own gates and process, including permitted
handoffs to subsequent workflows. Each receiver applies its own gates. Preserve
the target and still-applicable entry: a permitted handoff does not require a
frame change merely because the receiver differs from that entry. Resolve
concrete contradictions before relying on the frame. Apply restrictions and
revocations immediately.

### Continue or stop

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

**Next required action:** report the mode, target and authorized workflow; follow the returned initial skill instruction and its independent admission checks. The source skill is reproduced in the appendix.

**Illustrative subsequent agent message**

> Working mode: GOVERNED
> Target: improvement: export-format
> Authorized workflow: osgk-improvement-capture
>
> I’ll continue the authorized investigation through its own admission and placement checks.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-18"></a>

## 18. Current OPERATE → branch reassessment → establish OPERATE

Prior conversation: the owner authorized report generation with the existing tool, supplied dataset and agreed destination.

**User message**

> Continue generating the authorized report with the existing tool and agreed destination in this branch.

Observed fixture context: Git has moved from `main` to `journey-recovery` in the same repository, worktree and session. The accepted record still describes `main`.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Branch context changed: main → journey-recovery.
Recorded working mode: OPERATE
Recorded state is preserved for comparison; reassessment is required before work continues.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Reassess changed branch context

The recorded state is preserved but cannot authorize work in the changed branch
context. Compare its mode and target with the latest message in the whole
conversation. Use establishment steps 1–4 or 6 below to resolve intended mode,
target and authority; do not treat the old frame as current permission. Obtain
any missing mode/target transition approval before reset. Existing explicit
direction suffices; ask only if intent or authority is unclear.

Before reaching either establishment submission (step 5 or 7), run
`./osgk governance.confirm-frame reset` once that comparison is resolved.
The guarded reset returns the establishment procedure with fresh empty-state
context. Continue it immediately under existing authority, then follow the
receiving workflow's gates. Do not call establish against nonempty state or
snapshot the unreconciled frame. If context changed again, follow the diagnostic
and refresh confirmation; do not retry the old decision blindly.


### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
journey-recovery
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

| kind | identity | status | path | source | branch |
| --- | --- | --- | --- | --- | --- |
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Agent follows the returned procedure**

The recorded OPERATE state belongs to main; the fixture is now on journey-recovery. Confirmation immediately returns A with reassessment-required, retaining the old state for comparison. Follow the recovery preamble: compare prior mode, target and authentic authority with the current request, and resolve intent using A before submitting. This request preserves the mode; no additional transition approval is needed. Run guarded reset immediately before establishment, then continue the returned A procedure. Branch placement and the receiving action's own gates still apply. The old record cannot authorize work or a snapshot in the changed branch.

**Recovery observation:** the accepted state and generation are unchanged. Only the existing observation note was refreshed for A and the new branch. The previous state is comparison context, not permission to proceed.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current working state cleared. No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
journey-recovery
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

| kind | identity | status | path | source | branch |
| --- | --- | --- | --- | --- | --- |
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "operate"
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: OPERATE


Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### OPERATE instructions

Use the established capability's instructions, permissions and safety rules for
the requested operation. The stored mode grants no permission for another action.
If the capability cannot deliver the result without changing its behavior,
explain why and recommend switching to GOVERNED. Ask for direction if the user
has not already provided it. Obtain any required mode-transition approval before
resetting state or doing dependent work.

### Continue or stop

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

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: OPERATE
>
> I’ll continue the requested report operation after completing branch reassessment.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-19"></a>

## 19. Current DIRECT → branch reassessment → establish DIRECT

Prior conversation: the owner made an informed DIRECT choice for only the report tool’s default-format configuration value. No other edit was approved.

**User message**

> Continue only the already approved default-format configuration edit in this branch.

Observed fixture context: Git has moved from `main` to `journey-recovery` in the same repository, worktree and session. The accepted record still describes `main`.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Branch context changed: main → journey-recovery.
Recorded working mode: DIRECT
Recorded state is preserved for comparison; reassessment is required before work continues.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Reassess changed branch context

The recorded state is preserved but cannot authorize work in the changed branch
context. Compare its mode and target with the latest message in the whole
conversation. Use establishment steps 1–4 or 6 below to resolve intended mode,
target and authority; do not treat the old frame as current permission. Obtain
any missing mode/target transition approval before reset. Existing explicit
direction suffices; ask only if intent or authority is unclear.

Before reaching either establishment submission (step 5 or 7), run
`./osgk governance.confirm-frame reset` once that comparison is resolved.
The guarded reset returns the establishment procedure with fresh empty-state
context. Continue it immediately under existing authority, then follow the
receiving workflow's gates. Do not call establish against nonempty state or
snapshot the unreconciled frame. If context changed again, follow the diagnostic
and refresh confirmation; do not retry the old decision blindly.


### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
journey-recovery
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

| kind | identity | status | path | source | branch |
| --- | --- | --- | --- | --- | --- |
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Agent follows the returned procedure**

The recorded DIRECT state belongs to main; the fixture is now on journey-recovery. Confirmation immediately returns A with reassessment-required, retaining the old state for comparison. Follow the recovery preamble: compare prior mode, target and authentic authority with the current request, and resolve intent using A before submitting. This request preserves the mode; no additional transition approval is needed. Run guarded reset immediately before establishment, then continue the returned A procedure. Branch placement and the receiving action's own gates still apply. The old record cannot authorize work or a snapshot in the changed branch.

**Recovery observation:** the accepted state and generation are unchanged. Only the existing observation note was refreshed for A and the new branch. The previous state is comparison context, not permission to proceed.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current working state cleared. No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
journey-recovery
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

| kind | identity | status | path | source | branch |
| --- | --- | --- | --- | --- | --- |
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "direct"
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: DIRECT


Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### DIRECT instructions

Act only within the concrete scope directly instructed and approved by the user
in the session. A clear request can supply approval; ask only when scope or
permission is missing. Obtain approval for material scope expansion before that
effect, without resetting an unchanged mode. For protected changes, explain the
implications, recommend GOVERNED and respect the user's informed bounded choice.

Apply existing placement, overlap, security, publication and artifact-owner
rules. Use the qualified actual default branch for DIRECT work. Standalone
documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT does not imply governed planning, review, acceptance or completion.
Keep scope and user decisions in conversation/action evidence, not a new frame
or override ledger.

### Continue or stop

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

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: DIRECT
>
> I’ll continue the requested bounded configuration edit after completing branch reassessment.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-20"></a>

## 20. Current READ-ONLY → branch reassessment → establish READ-ONLY

Prior conversation: standalone explanation of data formats; no project effect was requested.

**User message**

> Continue explaining data formats; no project mutation is requested.

Observed fixture context: Git has moved from `main` to `journey-recovery` in the same repository, worktree and session. The accepted record still describes `main`.

**First tool action, triggered by AGENTS.md**

````sh
./osgk governance.confirm-frame
````

**Actual command output**

````text
# Confirm current working state

Branch context changed: main → journey-recovery.
Recorded working mode: READ-ONLY
Recorded state is preserved for comparison; reassessment is required before work continues.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Reassess changed branch context

The recorded state is preserved but cannot authorize work in the changed branch
context. Compare its mode and target with the latest message in the whole
conversation. Use establishment steps 1–4 or 6 below to resolve intended mode,
target and authority; do not treat the old frame as current permission. Obtain
any missing mode/target transition approval before reset. Existing explicit
direction suffices; ask only if intent or authority is unclear.

Before reaching either establishment submission (step 5 or 7), run
`./osgk governance.confirm-frame reset` once that comparison is resolved.
The guarded reset returns the establishment procedure with fresh empty-state
context. Continue it immediately under existing authority, then follow the
receiving workflow's gates. Do not call establish against nonempty state or
snapshot the unreconciled frame. If context changed again, follow the diagnostic
and refresh confirmation; do not retry the old decision blindly.


### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
journey-recovery
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

| kind | identity | status | path | source | branch |
| --- | --- | --- | --- | --- | --- |
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Agent follows the returned procedure**

The recorded READ-ONLY state belongs to main; the fixture is now on journey-recovery. Confirmation immediately returns A with reassessment-required, retaining the old state for comparison. Follow the recovery preamble: compare prior mode, target and authentic authority with the current request, and resolve intent using A before submitting. This request preserves the mode; no additional transition approval is needed. Run guarded reset immediately before establishment, then continue the returned A procedure. Branch placement and the receiving action's own gates still apply. The old record cannot authorize work or a snapshot in the changed branch.

**Recovery observation:** the accepted state and generation are unchanged. Only the existing observation note was refreshed for A and the new branch. The previous state is comparison context, not permission to proceed.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current working state cleared. No working state is established.

## Procedure

Follow the procedure below to confirm the current working state or establish it
when absent. At any step, ask for clarification if the user's intent or
authorization is unclear. If you ask a question or request clarification during
frame confirmation, continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).


## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-agent-journey-mMfg9v
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
journey-recovery
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

| kind | identity | status | path | source | branch |
| --- | --- | --- | --- | --- | --- |
| "change" | "example-change" | "active" | "openspec/changes/example-change/.openspec.yaml" | "current worktree" | "change/example-change" |
| "improvement" | "export-format" | "active" | "improvements/features/export-format/improvement.md" | "current worktree" | — |
| "improvement" | "import-format" | "active" | "improvements/features/import-format/improvement.md" | "current worktree" | — |
| "roadmap" | "release-planning" | "active" | "roadmaps/release-planning/roadmap.md" | "current worktree" | — |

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

## Rules

### Determine the current working mode and governed frame

#### Project capabilities and protected meaning

Project capabilities are what the project's software, tools, applications or
services enable users to do. Protected project meaning is the project's agreed
requirements, behavior, architecture, policies and workflow rules. Changing their
substance counts even when the change is only to documentation.

#### GOVERNED working mode

GOVERNED develops or changes project capabilities or protected project meaning
through governed lifecycle workflows, with a roadmap, change or improvement
target. It includes related planning, discussion, inspection, review and decisions.
GOVERNED is the normal route for this work; the user may knowingly choose DIRECT.

Governed intent can be clear before the target or workflow is known. Resolve
missing information rather than selecting another mode to avoid clarification.
Using an established project capability within governed work remains part of
that work. Related questions or inspection do not change its mode.

#### OPERATE working mode

OPERATE uses established project capabilities for their accepted purposes,
including intended operational effects. Changing a capability's behavior or
contract is project-changing work, rather than ordinary operation. Related
questions, diagnostics and inspection remain OPERATE.

#### DIRECT working mode

DIRECT develops or changes project capabilities or protected project meaning
outside GOVERNED mode, through actions directly instructed and approved by the
user within the session. It has no governed target and does not follow governed
lifecycle workflows. Related discussion and inspection remain DIRECT. A clear
instruction can supply both direction and approval without a second confirmation.

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

#### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

#### Working-mode transition approval

Obtain user approval before changing an established working mode or governed
target. An explicit instruction to make that change already supplies approval;
do not ask again. If proposing a change, explain why and ask before resetting
state or doing work that depends on it. Preserve state while approval is pending
or denied. Apply stops and revocations immediately.

Initial establishment, unchanged confirmation and updating the authority grant
to reflect the user's instructions require no additional approval. Clarify
uncertain intent; never invent authority. A different activity within the same
mode does not require reset or establishment. Action permissions and lifecycle
gates are separate from this confirmation process.


### Establish a governed frame

The frame contains only the target and authority to enter a workflow. It does
not record current phase, progress, implementation scope or acceptance.

#### Governed target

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

##### Owner-authorized lifecycle entry

Select the workflow authorized by the user's request using Entry routes below.
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
Receiving workflows independently check readiness, scope and permission.

###### Entry routes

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

###### Supporting evidence

`authority.provenance` records the user direction and decisions supporting the
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

````

**Establish step: actual command and complete standard input**

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{
  "workingMode": "read-only"
}
JSON
````

**Actual establishment output**

````text
Current governance state established.
Working mode: READ-ONLY


Follow these instructions now.

## After confirmation

### Finish confirmation

After confirmation completes, report the working mode and follow its instructions
below. Apply the [shared workflow rules](workflow-rules.md) for authorization and
scope, mutation safeguards, declarations, handoffs, communication and control
return. Confirmation itself grants no effect permission.

### READ-ONLY instructions

Answer the standalone question or information request. Use permitted retrieval
and inspection without mutating files or performing operational effects. If the
request moves into another mode, obtain transition approval before resetting
state or doing work dependent on that change.

### Continue or stop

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

**Next required action:** report the working mode and follow the returned instructions for that mode, including the capability or direct action’s own permissions.

**Illustrative subsequent agent message**

> Working mode: READ-ONLY
>
> I’ll continue the requested explanation after completing branch reassessment.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

## Receiving workflow and response rules

The following are exact source reads the agent follows after confirmation. They are included to show the admission/response boundary beyond the CLI output; they are not additional CLI output.

### Improvement Capture skill


````markdown
---
name: osgk-improvement-capture
description: Investigate, research, recommend, and after exact approval preserve one evidence-backed project or Governance Kit improvement proposal while removing sensitive information and granting no automatic lifecycle effect. Use for defects, documentation or usability problems, enhancements, feature ideas, capability opportunities, and deeper improvement exploration.
---

# Develop an improvement proposal

For qualified local governed work, confirm each new owner message, including
answers to this workflow's questions. Only unfinished frame confirmation may
use the shared [Questions during confirmation](../../../.openspec-kit/standards/governed-routing.md#questions-during-confirmation)
exception. Apply stops and revocations immediately. Require
`target.kind = improvement` with the exact proposed or existing improvement
identity. The frame's compatible owner entry names this skill; it does not
grant capture, checkpoint, publication, or another effect. This skill applies
each independent gate below.

Follow these steps in order. The shared
[improvement-proposal standard](../../../.openspec-kit/standards/improvement-proposals.md)
owns rules used by Capture, Roadmap Develop, and Change Initiate. This skill
owns Capture's investigation, same-context review, approval, local write,
checkpoint, and optional Kit draft-PR route.


## External Advisory

### External advisor task

Perform `## 1. Qualify the request` through `## 6. Review the proposal in
context` as far as external evidence permits. Apply the materially triggered
[Improvement
Proposals](../../../.openspec-kit/standards/improvement-proposals.md), Research
& Decisions, Documentation, and other shared methods. Develop complete candidate
proposal substance, evidence, alternatives, recommendation, boundaries,
ownership, roadmap relationship, support detail, revisit conditions, and
significant document drafts where supportable. The default return stops before
`## 7. Request exact capture approval`; privacy and fidelity checks, approval,
writes, checkpoint, and effects remain with the governed receiver. Only when the
owner explicitly selects the [bounded external intake exception](../../../.openspec-kit/standards/improvement-proposals.md#choose-the-repository-before-capture) may this external advisor continue through sections 7–9 and 11 as its access permits. It must qualify the canonical repository, duplicate/new-or-enhancement identity, write placement, privacy, and exact packet effects. Before any write, show the complete proposed packet, path and classification, proposed branch and `improvement:` checkpoint, intended effects, and explicit no-write state; ask for exact capture Direction. A GitHub-only advisor makes no GitHub object, ref, packet, commit, or PR effect at that gate. It then shows the separate exact remote preview and waits for Direction covering the shared standard's Git-object, branch-ref, commit, publication, and draft-PR sequence. The local-checkpoint steps apply to an advisor with a qualified checkout; the GitHub-only advisor follows the shared remote sequence instead. Follow full read-back, failure stops, and advisory-only receipt. No handoff, candidate packet, capture approval, or role alone authorizes a GitHub effect, adoption, or another lifecycle effect.

### Outbound assignment

Supply the problem or opportunity, intended audience, proposed owner/target,
known evidence, exact repository-context checkpoint, and any owner decisions.
Point the advisor to this section and the [shared
assignment](../../../.openspec-kit/standards/external-advisory.md#establish-the-advisory-assignment);
do not copy the Capture procedure into the handoff.

### Receiving returned advice

For an Issue locator, follow [complete Issue-backed receipt](../../../.openspec-kit/standards/external-advisory.md#receive-returned-advisory-work), including body and all comments, before packet decisions.

Check applicability and host-only dependencies under the [shared
receipt](../../../.openspec-kit/standards/external-advisory.md#receive-returned-advisory-work).
Feed applicable work into sections 2, 5, and 6 before normal section 7 capture
approval. Record accepted, narrowed, and rejected substance and reasons. The
packet grants no capture or publication authority. If an external advisor has
already completed a separately authorized intake, verify its exact receipt and
remote result before any later governed adoption; do not repeat the completed
capture or infer roadmap/change authority from the draft PR.

### Translation focus

Apply the [downstream-fidelity
rule](../../../.openspec-kit/standards/external-advisory.md#preserve-advisory-realization-through-downstream-work).
Preserve proposal reasoning, important alternatives and rejection reasons,
evidence, assumptions, boundaries, and revisit conditions in `improvement.md`
and `evidence.md`; use existing `support-brief.md` when the packet would become
overloaded. Keep attribution and inspected checkpoint. A later Roadmap Develop
or Change Initiate must be able to reuse the work without reopening
investigation.
## 1. Qualify the request

- Identify the actual problem, opportunity, desired outcome, and affected
  audience.
- Gather only relevant read-only input. Do not mutate the project or create an
  OpenSpec change while developing the proposal.
- Apply the change-boundary standard's
  [minimum-sufficiency rule](../../../.openspec-kit/standards/change-boundaries.md#choose-the-minimum-sufficient-result).
- Read the packet templates only when their content is needed:
  [proposal](../../../.openspec-kit/docs/templates/improvement-proposal.md),
  optional [detailed evidence](../../../.openspec-kit/docs/templates/improvement-evidence.md),
  and optional [support brief](../../../.openspec-kit/docs/templates/improvement-support-brief.md).

## 2. Gather evidence and research

- Apply the improvement standard's
  [evidence and research rule](../../../.openspec-kit/standards/improvement-proposals.md#gather-evidence-and-research-proportionally).
- **Research, evidence, and decisions:** Before Capture develops or assesses
  claims, alternatives, evidence, or a recommendation, load and apply the shared
  [research and decision standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions)
  proportionately; do not repeat its method here.
- Match depth to the opportunity:
  - for a narrow, well-supported defect, provide a concise diagnosis and likely
    fix;
  - for a consequential, ambiguous, or option-rich opportunity, investigate
    further, brainstorm, compare credible approaches, and examine architecture
    or phasing.
- **Planning and exploration:** Apply the
  [planning and exploration standard](../../../.openspec-kit/standards/planning-and-exploration.md#planning-and-exploration)
  for Capture's exploration composition and common durable-write boundary.
- **OpenSpec Explore:** When conversational investigation would materially
  improve the proposal, load and follow the
  [installed `openspec-explore` skill](../openspec-explore/SKILL.md) through the
  planning standard's
  [research, evidence, and decision composition](../../../.openspec-kit/standards/planning-and-exploration.md#apply-research-evidence-and-decision-rules-throughout-explore).
- Preserve useful research in `improvement.md` or the optional support brief.
- When sources materially shape the opportunity, preserve their role and
  influence on the premise, option set, rejection, or recommendation. Keep
  external support separate from local proof and narrow without treating
  evidence as capture, roadmap, change, or experiment authority.

## 3. Classify the proposal and owner

- Apply the shared standard's
  [classification and ownership rules](../../../.openspec-kit/standards/improvement-proposals.md#classify-the-proposal-and-likely-owner).
- Immediately after classification, apply the shared
  [repository-selection rule](../../../.openspec-kit/standards/improvement-proposals.md#choose-the-repository-before-capture). It owns destination identity, duplicate and pull-request matching, creation versus enhancement, remote approvals, and misroute correction.
- Apply its
  [active identity and topology rules](../../../.openspec-kit/standards/improvement-proposals.md#use-one-active-identity-and-topology) in the selected repository.
- Stop with the shared sanitized manual handoff when the route cannot be resolved. Create no active fallback.
- Stop without a packet write or invented destination when ownership remains
  unresolved.

## 4. Check related proposals and roadmap fit

- Apply the shared
  [proposal and roadmap inspection rules](../../../.openspec-kit/standards/improvement-proposals.md#inspect-relevant-proposals-and-roadmaps).
- Recommend enhancing a duplicate or materially reinforced packet instead of
  creating a competitor.
- For a credible roadmap fit, recommend Roadmap Develop. Follow that handoff
  only when the owner already authorized the exact sequence.
- Apply the shared
  [advisory-state and non-promotion rules](../../../.openspec-kit/standards/improvement-proposals.md#preserve-advisory-state-and-non-promotion).
- Stop for owner or Roadmap Develop selection when several roadmap objectives
  credibly fit or the relationship remains uncertain.

## 5. Develop the recommendation

- Apply the shared standard's
  [packet content and sensitive-information rules](../../../.openspec-kit/standards/improvement-proposals.md#protect-sensitive-information-and-keep-packets-proportional).
- Develop `improvement.md` and any useful supporting substance in ordinary
  conversation.
- Explain evidence, limitations, desired outcome, alternatives,
  recommendation, likely value, ownership, roadmap relationship, boundaries,
  and unresolved points proportionally.
- Do not reproduce complete proposed files before approval.

## 6. Review the proposal in context

- Before asking for capture approval, make a distinct proportional quality
  pass in the current context.
- Apply the shared review standard's
  [material assessment](../../../.openspec-kit/standards/review-and-response.md#stage-1--inspect-and-challenge).
- Assess the intended proposal presentation against applicable
  [Documentation requirements](../../../.openspec-kit/standards/documentation.md#documentation-requirements)
  where material. The Improvement Proposal standard remains the owner of
  packet need, classification, ownership, privacy, proportionality, advisory
  status, roadmap relationship, and capture boundaries.
- Check Capture-specific concerns: evidence and assumptions, recommendation and
  value, alternatives and costs, sensitive information, ownership, related
  packets, roadmap fit, boundaries, unresolved points, and intended files.
- Use concise verification for a narrow result and fuller challenge when risk,
  uncertainty, dependencies, or alternatives are material.
- Correct a supported defect only when it stays within the intended result,
  boundaries, and authority, then recheck affected claims.
- Stop for one exact owner decision when a finding changes the intended result,
  paths, files, effects, or authority, or leaves consequential options open.
- Before asking for exact capture approval, apply the minimum-sufficiency
  comparison to the proposed improvement outcome and recommendation. Briefly
  show the credible smallest-complete baseline, material differences, work
  removed or routed, and concrete reasons for retained complexity. Omit
  categories with no material result if useful, but do not substitute a bare
  claim that the procedure ran or the proposal is minimal. When review,
  feedback, or evidence materially expands the proposed outcome,
  recommendation, proof, risk, operational burden, maintenance, or intended
  packet effects, reapply and show the affected comparison before approval.

This review is always context-integrated:

- never dispatch an isolated reviewer or subagent;
- never request review from a fresh or other context;
- never describe the result as independent assurance; and
- treat read-only Explore as investigation input, not a review dispatch.

The review creates no phase, separate artifact, lifecycle scope, or authority.

## 7. Request exact capture approval

- Immediately before the approved advisory packet write, apply the shared
  standard's
  [capture confirmation rules](../../../.openspec-kit/standards/improvement-proposals.md#confirm-and-checkpoint-a-capture)
  and the planning standard's
  [common durable-write confirmation](../../../.openspec-kit/standards/planning-and-exploration.md#confirm-meaning-before-a-durable-write).
- Lead with evidence, limitations, recommendation, value, ownership, roadmap
  fit, and advisory status.
- State whether capture creates or enhances a packet.
- Name the exact owner, classification, date-free path, intended files, local
  effects, and proposed `improvement: <short description>` commit.
- For a GitHub-only external advisor, display the complete proposed packet and
  branch, call the checkpoint proposed, and state that no GitHub write has
  occurred. Capture confirmation alone causes no GitHub effect.
- State explicitly that capture grants no roadmap, change, implementation, or
  external authority.
- Stop for explicit owner approval before writing.

## 8. Write and verify the approved packet

- After capture approval, a qualified local actor faithfully writes the agreed
  packet. A GitHub-only advisor retains the approved proposed content without
  a GitHub write until the separate remote Direction in step 11.
- Apply the shared
  [packet content rules](../../../.openspec-kit/standards/improvement-proposals.md#protect-sensitive-information-and-keep-packets-proportional).
- Before representing the written packet as ready for checkpoint, invoke the
  [same-context rewrite](../osgk-same-context-rewrite/SKILL.md) over the actual
  new or materially revised `improvement.md`, `evidence.md`, `support-brief.md`,
  and other approved durable packet writing. Reconcile every target and correct
  wording, organization, relationship, navigation, or unnecessary duplication
  only within approved proposal meaning and Capture authority. This operation
  dispatches no writing reviewer.
- If a proposed correction could materially change the recommendation,
  evidence meaning, intended outcome, ownership, classification, boundaries,
  roadmap fit, intended files or effects, or another approved proposal
  decision, stop through Capture's existing exact owner-decision route before
  applying it.
- Report whether the packet was created or enhanced, its written paths, result,
  and limitations.
- Apply the shared
  [fidelity and external-effect rules](../../../.openspec-kit/standards/improvement-proposals.md#verify-fidelity-and-contain-external-effects).
- On a material mismatch:
  - stop every later and remote effect;
  - report divergent paths, files, content, boundaries, effects, and exact
    residual local state;
  - repair only when existing approval covers that exact safe correction; and
  - otherwise obtain a new exact decision, then repeat fidelity validation.

## 9. Create the local checkpoint

- This local step applies only with a qualified checkout. A GitHub-only advisor
  uses the shared remote sequence in step 11 after its separate Direction.
- After fidelity passes, use Operations'
  [shared checkpoint decision and procedure](../../../.openspec-kit/standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run).
- Stage only the approved packet paths and use the disclosed `improvement:`
  message.
- Stop on missing Git or identity, failed validation or commit, inseparable
  overlap, or unresolved mismatch.
- Treat each later approved enhancement as a new write and commit, not an
  amendment of the earlier packet checkpoint.
- Grant no branch, push, draft pull request, merge, promotion, lifecycle,
  implementation, or other external effect from this checkpoint.
- For a Governance Kit packet, continue to Step 11 after the checkpoint. Do
  not return `Complete` until the publication decision is resolved.

## 10. Handle later packet state only when authorized

- Apply the shared
  [adoption and disposition rules](../../../.openspec-kit/standards/improvement-proposals.md#adopt-or-disposition-a-packet-intact)
  and [exact-source closure rule](../../../.openspec-kit/standards/improvement-proposals.md#close-and-verify-the-exact-active-source).
- Improvement Capture does not adopt or promote a packet. Deferral leaves it
  active.

## 11. Use the separate Governance Kit draft-PR gate

Apply the shared [repository-selection and remote-effect rule](../../../.openspec-kit/standards/improvement-proposals.md#choose-the-repository-before-capture). After a governed-agent local checkpoint, show the exact preview and ask to push the branch, then create or update the draft pull request. For a GitHub-only external advisor, the separate preview and Direction precede every GitHub effect, including preparatory Git objects and the packet commit; use the shared GitHub-only sequence. One exact approval covers the applicable sequence if the preview does not change. Without approval, make no remote change and return `Approval required`. If the preview changes, stop and ask again. Maintainer edits, merge, packet or lifecycle mutation, misroute repair, and remote cleanup need separate approval. Exact terminal local residue may use Operations' narrow standing hygiene authority only after every producer-aware predicate and the expected-tip recheck pass. If the route or an effect fails, use the shared manual handoff and report what remains.

Never create a GitHub Issue as an improvement effect, push to the default branch,
merge, assume credentials or write access, or activate roadmap/change scope. A
separately authorized External Advisory transport Issue is only a return
channel; it does not count as an improvement packet or capture approval. Proposal
development and capture do not authorize implementation, acceptance, release,
publication, or deployment.
````


### Shared workflow rules


````markdown
# Shared workflow rules

Apply these rules throughout confirmation and the authorized work that follows.
The receiving skill owns admission, scope, work, evidence and handoffs. Confirmation does not establish lifecycle
readiness or permission for an effect.

## Questions during confirmation

At any step, ask for clarification if the user's intent or authorization is
unclear. If you ask a question or request clarification during frame confirmation,
continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.

Continue at the pending step. Approval permits the proposed step; rejection
preserves state and forbids the rejected change. An unclear answer leaves the
decision pending. Apply stops and revocations immediately. While state is empty,
only authorized clarification or inspection needed for establishment may precede it.

The exception ends when confirmation finishes, the question is resolved or
superseded, or control passes to another activity. Answers to workflow questions
confirm normally. If the pending question cannot be recovered, confirm normally.
A new invocation supersedes the previous confirmation; never resume the older one.

## Declare the complete state before mutation

Before change-relative mutation, verify the canonical branch, checkpoint, and
registered worktree through Operations' generic Git placement rule. Refuse the
primary checkout and any missing, wrong, or ambiguous placement. Paseo may
provision the exact workspace through the
[harness adapter](harness-workspaces.md#paseo-workspace-provisioning),
but daemon, provider, model, and client state do not govern mutation. When the
current agent is Paseo-bound, its actual startup cwd and `PASEO_AGENT_CWD` must
also identify that workspace; a command-specific cwd is not session placement.
Provision or reuse the exact workspace and return an owner-started handoff when
that check fails. Native operation remains independent of Paseo.

After the receiving workflow qualifies the action, declare the state before
mutation. For DIRECT or OPERATE, first establish the action's scope, permission
and applicable safeguards. Use the fields below in this order, one bullet per
field. Omit conditional fields when they do not apply.

- **Working mode:** `<GOVERNED | OPERATE | DIRECT | READ-ONLY>`
- **Target:** `<kind / identity; GOVERNED only>`
- **Authorized workflow:** `<entry; none — discussion/inspection only for null; GOVERNED only>`
- **Authority evidence:** `<concise frame provenance and applicable action approval; user permission outside GOVERNED>`
- **Current workflow / gate:** `<current workflow and gate, when applicable>`
- **Approved scope:** `<authorized effects and exact paths or areas>`
- **Branch:** `<actual branch, when applicable>`
- **Checkpoint / commit:** `<trusted starting checkpoint and relevant worktree state, when applicable>`

Use the confirmed working mode. Target, authorized entry and provenance describe
the governed frame; the receiving workflow supplies its current gate and action
scope. An entry can differ from the current workflow after a permitted handoff.
Do not store workflow progress in the frame or invent a governed frame for other
modes. This declaration reports qualified authority; it grants none. READ-ONLY
permits no mutation. A change in action scope still needs the applicable approval.

This presentation does not change lifecycle ownership. Planning, update,
execution, review, completion and roadmap development remain workflow phases.
Supporting actions may have no phase. Upstream Apply, Verify, Sync, Archive,
Explore and Update create no Governance Kit phase; embedded Change Update
retains its parent phase.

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

## Handoff and final footer

Give the detailed handoff required by the selected skill and Operations
standard. Then add one thematic break and this concise footer:

- **Working mode:** `<GOVERNED | OPERATE | DIRECT | READ-ONLY>`
- **Target:** `<kind / identity; GOVERNED only>`
- **Authorized workflow:** `<entry; none — discussion/inspection only for null; GOVERNED only>`
- **Authority evidence:** `<concise provenance and applicable approval reference>`
- **Current workflow / gate:** `<current workflow and gate, when applicable>`
- **Branch:** `<actual branch, when applicable>`
- **Checkpoint / commit:** `<trusted checkpoint and remaining dirt, when applicable>`
- **Next recommended action:** `<one eligible next action; None when none>`

Then add:

`**Control returned because:** <Complete | Approval required | Blocked> — <concrete reason>.`

Two qualified whole-response handoffs omit the ordinary footer:

- a governed-agent-first owner-operated external-agent handoff under the
  External Advisory standard, after Operations publishes and verifies any
  required outbound checkpoint; and
- a terminal Paseo-hosted `Governed Change Initiate Continuation` after the
  exact source workspace transition has reached its required owner handoff.

Each final response contains only its prescribed envelope. Transient progress
updates may precede it only when higher-priority runtime instructions require
them. The final response contains no ordinary Governance footer, owner-only
commentary, trailing prose, or instruction to extract part of the response.
This changes presentation only; it omits no qualification, transfers no
authority, and does not waive the receiving workflow's own admission checks.

On the supported Codex-through-Paseo path, supply the working mode, governed
frame when applicable, and control-return disposition, including the freshly
observed branch, to the pure renderer. Place its exact footer in the assistant response. CLI or TUI display
is not response-placement proof.

The footer omits `Approved scope`. Re-read the branch at control return and
report location only; it supplies neither authority nor checkpoint trust. Keep
each value and the control-return reason to one concise line. The footer
activates no phase, qualifies no skill, approves nothing, and grants no mutation.

## Apply exact owner overrides

The owner may waive a repository-required prerequisite for one named target
and result. The instruction must name:

- the target;
- the requested result; and
- the specific prerequisite to waive, or all remaining
  repository-required prerequisites for that target and result.

Before acting, state each skipped prerequisite and risk. Record `waived`,
never `passed`, and do not request the same confirmation again.

An override cannot bypass platform, system, sandbox, or safety controls;
authorize another person or external system; expand the named target or
result; make a false statement true; fabricate evidence; or make a failed
operation successful. Silence, status files, urgency, an ordinary skill
invocation, or “finish this” is not an override.

## Clear communication

- Write responses and authored prose in plain, direct language, including brief
  messages. Prefer concrete actions and familiar words, and explain necessary
  technical terms. This general duty does not expand the trigger for the formal
  same-context rewrite below.
- Before presenting substantial or consequential communication—including
  reasoning, reviews, recommendations, plans, handoffs, or Explore results,
  invoke the [same-context rewrite](../../.agents/skills/osgk-same-context-rewrite/SKILL.md)
  over the specific passages the reader needs to understand the decision,
  requested action, consequences, or explanation. It must make an actual rewrite
  attempt in the producing conversation, then return the rewritten text and a
  reconciliation of every target. Routine acknowledgements, progress updates,
  tool narration, and tentative brainstorming are outside this trigger.
- Remove background or repeated reasoning the reader does not need. Check every
  specialist, technical, domain, project-specific, or internal governance
  term: is it necessary, and will this audience understand it? If not, state
  the concrete action, condition, consequence, or decision instead.
- Do not simplify away important conditions, distinctions, responsibilities,
  consequences, permissions, uncertainty, safety rules, authority boundaries,
  or stops. If a rewrite might change any of them, do not apply it until the
  normal confirmation or correction process allows the change.
- Lead every consequential recommendation, decision, approval request, or
  handoff with the practical result: what the owner can decide or do, what
  would change, and the important consequence or boundary. Explain necessary
  internal terms in ordinary language before relying on them.
- Put required declarations, authorization summaries, evidence labels, and
  lifecycle footers after the material explanation they support. Complete
  metadata never substitutes for an understandable account of the decision.
- Use familiar words, direct sentences, and short, scannable paragraphs or
  lists. Omit context and routine narration that does not help someone act,
  decide, or verify.

Compare a rewrite with its source before using it. Reject added jargon or
abstraction that makes the result harder to understand without necessary
precision. When an actual attempt produces no clearer faithful alternative,
preserve clear owner-approved wording and state that reason in the separate
reconciliation. Change for its own sake is not an improvement. Preserve
necessary meaning, technical precision, and required metadata.

Even when the communication appears clear and complete, make the bounded
rewrite attempt and return its reconciliation. Do not create a worksheet,
score, log, hidden draft, controlled vocabulary, or fixed response format; the
rewritten communication is the result.

Use the [documentation writing rules](documentation.md#documentation-requirements)
for durable instructions and human guidance.

## Use shared standards

Read a standard when the action needs its rules:

- [Architecture and design](architecture-and-design.md)
- [Change boundaries](change-boundaries.md)
- [Coding](coding.md)
- [Testing and evidence](testing-and-evidence.md)
- [Documentation](documentation.md)
- [Documentation map](documentation-map.md)
- [Review and response](review-and-response.md)
- [Isolated-agent profiles](isolated-agent-profiles.md)
- [Operations and handoffs](operations-and-handoffs.md)
- [External advisory work](external-advisory.md)
- [Planning and exploration](planning-and-exploration.md)
- [Research and decisions](research-and-decisions.md)
- [Roadmaps](roadmaps.md)

The linked standard owns its complete shared procedure. Skills and entry
points state only their local trigger, value, or consequence.
````


## Capture checks and limits

All 20 paths returned exit code 0 and ended in the expected mode. The six unchanged-mode paths preserved their accepted records. The four branch-recovery paths immediately returned A, preserved their prior accepted record until guarded reset and ended in the expected re-established mode. Authority revocation kept the same target and established null entry without an additional approval question. Captures exercised confirm, reset and establishment against the real current launcher; the manifest records each call, input and exact stdout SHA-256, including setup calls. No response was shortened and no rule/fact was replaced with a summary. Authored dialogue was reconciled with each returned procedure, including retained-state waits, explicit-versus-inferred transitions, bounded informed DIRECT choice and the confirmation-only reply exception. These are mechanical captures and authored explanations; they establish neither autonomous adherence nor downstream lifecycle admission, delivery, review or acceptance. They do not discharge the enclosing change’s separately authorized live-probe or smoke tasks.
