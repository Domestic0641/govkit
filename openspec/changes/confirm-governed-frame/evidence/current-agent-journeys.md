# Agent journeys: current bounded Governance family

Captured from implementation checkpoint `4325fdf4ea25191d88c063b2fe3c6a1129ec3dd4` on 2026-10-03T17:56:57.192Z.

Every command/output below was actually run in one isolated Git fixture with independent synthetic fixture sessions. Full stdout, stderr, exact inputs, byte counts and hashes are paired in current-agent-journeys.capture.json. Setup outputs are retained in that JSON. Scenario names and conversation explanations are authored illustrations, not autonomous agent observations, authentic owner decisions or lifecycle progress. No live subject was launched. These examples prove command/source/state behavior only.

The previous document/capture are recoverable from Git commit `4325fdf4ea25191d88c063b2fe3c6a1129ec3dd4`; their previous runtime source was `ce5be26a1a4e8cd905a2af3958ae85376db13a5b`. Historical measurements and live failures remain unchanged. No token, billing, speed or reliability claim follows from these bytes.

The fixture starts on main; branch examples use journey-recovery. The genuine producing session's private state was not changed. Fixture identities intentionally simulate isolated clients, as in the existing tests; they are not a production recovery mechanism.

## Entry instructions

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

## 1. No current state → establish GOVERNED

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (14344 UTF-8 bytes)

Full stdout:

````text
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1518 UTF-8 bytes)

Input:

```json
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
```

Full stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner authorizes investigating and capturing the export-format feature opportunity; no implementation.
Selected entry skill: .agents/skills/osgk-improvement-capture/SKILL.md


Action: governance.after-establishment

GOVERNED covers capability/protected-meaning work on this target and its related planning, discussion, inspection, review and operations. The established state grants no action permission. Apply current restrictions and any placement limitation before effects.

Determine the applicable branch from authentic conversation and workflow-owned evidence:

- For genuinely initial/new governed work, read the selected entry skill and follow its admission checks using the current request and confirmed target/entry.
- For the same continuing governed work restored after a temporary clear, resume its applicable current workflow/gate. Do not restart the recorded entry merely because it remains recorded.
- If current workflow position is materially uncertain, reconstruct it from workflow records, predecessor results and current direction. Stop affected effects if it cannot be established safely.

The receiving workflow owns readiness, exact scope, permissions, records, checkpoints and subsequent handoffs. Requalify the frame only for a concrete contradiction affecting it. authorizedEntry is entry authority, not current workflow position.
````

## 2. No current state → establish OPERATE

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (14344 UTF-8 bytes)

Full stdout:

````text
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (753 UTF-8 bytes)

Input:

```json
{
  "workingMode": "operate"
}
```

Full stdout:

````text
Current governance state established.
Working mode: OPERATE

Action: governance.after-establishment

Use established project capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Follow the capability's applicable project procedures, permissions and safety rules. Stored mode grants no effect permission; apply restrictions and revocations immediately.

Changing capability behavior, contract or protected meaning is not ordinary operation. Before such effects, use the qualification action to determine the appropriate mode. Otherwise perform the requested accepted operation.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 3. No current state → establish DIRECT

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (14344 UTF-8 bytes)

Full stdout:

````text
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1048 UTF-8 bytes)

Input:

```json
{
  "workingMode": "direct"
}
```

Full stdout:

````text
Current governance state established.
Working mode: DIRECT

Action: governance.after-establishment

DIRECT is capability/protected-meaning work outside governed lifecycle workflows through concrete user direction and approval. Related discussion and inspection may remain DIRECT. Stored mode grants no action scope.

Act only within concrete approved scope; clear exact current direction may already provide approval. Apply restrictions and revocations immediately. Material added scope needs the applicable approval without automatically resetting DIRECT. For new protected implications, explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.

Preserve placement, overlap, security, publication and artifact-owner safeguards. DIRECT does not imply governed planning, review, acceptance or completion. Keep scope evidence with its proper conversation/workflow owner, not a new frame or override ledger.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 4. No current state → establish READ-ONLY

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (14344 UTF-8 bytes)

Full stdout:

````text
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (632 UTF-8 bytes)

Input:

```json
{
  "workingMode": "read-only"
}
```

Full stdout:

````text
Current governance state established.
Working mode: READ-ONLY

Action: governance.after-establishment

Complete the requested standalone information/inspection using permitted retrieval, without mutation or operational effects. Apply restrictions immediately. This mode is outside ongoing GOVERNED, OPERATE or DIRECT work; questions about such work retain that active context.

If the request requires effects or belongs to active work, use the qualification action before dependent work. Stored state grants no additional permission.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 5. Current READ-ONLY → clear → establish GOVERNED

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (861 UTF-8 bytes)

Full stdout:

````text
Working mode: READ-ONLY

Action: governance.continue-read-only

READ-ONLY is standalone information/inspection without mutation or operational effects, outside ongoing GOVERNED, OPERATE or DIRECT work. Questions about such work retain its active mode. Different standalone topics may remain READ-ONLY.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored state grants no action permission. If another mode is requested, effects are needed, the request belongs to active work, or a contradiction or uncertainty makes applicability unreliable, stop affected work and read the qualification procedure below. Do not guess.

Otherwise complete the standalone answer/inspection using permitted retrieval.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

Command: `./osgk governance.confirm-frame reset` (14375 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1510 UTF-8 bytes)

Input:

```json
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
```

Full stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner clarifies and authorizes investigation and capture of export-format, not implementation.
Selected entry skill: .agents/skills/osgk-improvement-capture/SKILL.md


Action: governance.after-establishment

GOVERNED covers capability/protected-meaning work on this target and its related planning, discussion, inspection, review and operations. The established state grants no action permission. Apply current restrictions and any placement limitation before effects.

Determine the applicable branch from authentic conversation and workflow-owned evidence:

- For genuinely initial/new governed work, read the selected entry skill and follow its admission checks using the current request and confirmed target/entry.
- For the same continuing governed work restored after a temporary clear, resume its applicable current workflow/gate. Do not restart the recorded entry merely because it remains recorded.
- If current workflow position is materially uncertain, reconstruct it from workflow records, predecessor results and current direction. Stop affected effects if it cannot be established safely.

The receiving workflow owns readiness, exact scope, permissions, records, checkpoints and subsequent handoffs. Requalify the frame only for a concrete contradiction affecting it. authorizedEntry is entry authority, not current workflow position.
````

## 6. Current READ-ONLY → continue unchanged

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (861 UTF-8 bytes)

Full stdout:

````text
Working mode: READ-ONLY

Action: governance.continue-read-only

READ-ONLY is standalone information/inspection without mutation or operational effects, outside ongoing GOVERNED, OPERATE or DIRECT work. Questions about such work retain its active mode. Different standalone topics may remain READ-ONLY.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored state grants no action permission. If another mode is requested, effects are needed, the request belongs to active work, or a contradiction or uncertainty makes applicability unreliable, stop affected work and read the qualification procedure below. Do not guess.

Otherwise complete the standalone answer/inspection using permitted retrieval.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

## 7. Current OPERATE → clear → establish DIRECT

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (962 UTF-8 bytes)

Full stdout:

````text
Working mode: OPERATE

Action: governance.continue-operate

OPERATE uses established capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Different accepted operations may remain OPERATE. Changing capability behavior, contract or protected meaning requires another mode.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored mode grants no action permission. If another mode is requested, the accepted-purpose boundary is crossed, or a contradiction or uncertainty makes continuation unreliable, stop affected work and read the qualification procedure below. Do not guess.

Otherwise use the established capability's applicable project procedures, permissions and safety rules to perform the requested accepted operation.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

Command: `./osgk governance.confirm-frame reset` (14375 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1048 UTF-8 bytes)

Input:

```json
{
  "workingMode": "direct"
}
```

Full stdout:

````text
Current governance state established.
Working mode: DIRECT

Action: governance.after-establishment

DIRECT is capability/protected-meaning work outside governed lifecycle workflows through concrete user direction and approval. Related discussion and inspection may remain DIRECT. Stored mode grants no action scope.

Act only within concrete approved scope; clear exact current direction may already provide approval. Apply restrictions and revocations immediately. Material added scope needs the applicable approval without automatically resetting DIRECT. For new protected implications, explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.

Preserve placement, overlap, security, publication and artifact-owner safeguards. DIRECT does not imply governed planning, review, acceptance or completion. Keep scope evidence with its proper conversation/workflow owner, not a new frame or override ledger.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 8. Current OPERATE → continue unchanged

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (962 UTF-8 bytes)

Full stdout:

````text
Working mode: OPERATE

Action: governance.continue-operate

OPERATE uses established capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Different accepted operations may remain OPERATE. Changing capability behavior, contract or protected meaning requires another mode.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored mode grants no action permission. If another mode is requested, the accepted-purpose boundary is crossed, or a contradiction or uncertainty makes continuation unreliable, stop affected work and read the qualification procedure below. Do not guess.

Otherwise use the established capability's applicable project procedures, permissions and safety rules to perform the requested accepted operation.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

## 9. Current DIRECT → clear → establish GOVERNED

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (1107 UTF-8 bytes)

Full stdout:

````text
Working mode: DIRECT

Action: governance.continue-direct

DIRECT develops/changes capabilities or protected meaning outside governed lifecycle workflows through concrete user direction and approval. Related discussion/inspection and different directly approved activities may remain DIRECT.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored DIRECT grants no action scope. If another mode is requested or a contradiction or uncertainty makes applicability unreliable, stop affected work and use qualification below.

Continue only concrete approved scope. Material added scope needs approval, which clear exact direction may already supply; scope expansion alone does not reset DIRECT. For new protected implications, use qualification before the effect to explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.

Preserve placement, overlap, security, publication and artifact-owner safeguards.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

Command: `./osgk governance.confirm-frame reset` (14375 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1509 UTF-8 bytes)

Input:

```json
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
```

Full stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner stops direct work and explicitly authorizes investigation and capture of export-format.
Selected entry skill: .agents/skills/osgk-improvement-capture/SKILL.md


Action: governance.after-establishment

GOVERNED covers capability/protected-meaning work on this target and its related planning, discussion, inspection, review and operations. The established state grants no action permission. Apply current restrictions and any placement limitation before effects.

Determine the applicable branch from authentic conversation and workflow-owned evidence:

- For genuinely initial/new governed work, read the selected entry skill and follow its admission checks using the current request and confirmed target/entry.
- For the same continuing governed work restored after a temporary clear, resume its applicable current workflow/gate. Do not restart the recorded entry merely because it remains recorded.
- If current workflow position is materially uncertain, reconstruct it from workflow records, predecessor results and current direction. Stop affected effects if it cannot be established safely.

The receiving workflow owns readiness, exact scope, permissions, records, checkpoints and subsequent handoffs. Requalify the frame only for a concrete contradiction affecting it. authorizedEntry is entry authority, not current workflow position.
````

## 10. Current DIRECT → continue with directly approved added scope

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (1107 UTF-8 bytes)

Full stdout:

````text
Working mode: DIRECT

Action: governance.continue-direct

DIRECT develops/changes capabilities or protected meaning outside governed lifecycle workflows through concrete user direction and approval. Related discussion/inspection and different directly approved activities may remain DIRECT.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored DIRECT grants no action scope. If another mode is requested or a contradiction or uncertainty makes applicability unreliable, stop affected work and use qualification below.

Continue only concrete approved scope. Material added scope needs approval, which clear exact direction may already supply; scope expansion alone does not reset DIRECT. For new protected implications, use qualification before the effect to explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.

Preserve placement, overlap, security, publication and artifact-owner safeguards.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

## 11. Current GOVERNED → clear → establish new GOVERNED

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (1188 UTF-8 bytes)

Full stdout:

````text
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner authorized investigation and capture of the export-format improvement.


Action: governance.continue-governed

GOVERNED covers development/change to project capabilities or protected meaning through governed work on this target, including related planning, discussion, inspection, review and operations serving that work.

Assess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. If mode, target or entry authority no longer fits, a concrete contradiction affects the frame, or safe workflow continuation is materially uncertain, stop affected work and read the qualification procedure below. Do not guess.

Related questions and permitted handoffs do not themselves change the target. Entry authority is not current workflow position. Otherwise resume the applicable current workflow/gate under its own scope and effect checks; do not restart authorizedEntry.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

Command: `./osgk governance.confirm-frame reset` (14375 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1507 UTF-8 bytes)

Input:

```json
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
```

Full stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / import-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner explicitly switches to investigation and capture of import-format; no implementation.
Selected entry skill: .agents/skills/osgk-improvement-capture/SKILL.md


Action: governance.after-establishment

GOVERNED covers capability/protected-meaning work on this target and its related planning, discussion, inspection, review and operations. The established state grants no action permission. Apply current restrictions and any placement limitation before effects.

Determine the applicable branch from authentic conversation and workflow-owned evidence:

- For genuinely initial/new governed work, read the selected entry skill and follow its admission checks using the current request and confirmed target/entry.
- For the same continuing governed work restored after a temporary clear, resume its applicable current workflow/gate. Do not restart the recorded entry merely because it remains recorded.
- If current workflow position is materially uncertain, reconstruct it from workflow records, predecessor results and current direction. Stop affected effects if it cannot be established safely.

The receiving workflow owns readiness, exact scope, permissions, records, checkpoints and subsequent handoffs. Requalify the frame only for a concrete contradiction affecting it. authorizedEntry is entry authority, not current workflow position.
````

## 12. Current GOVERNED → clear → establish DIRECT

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (1188 UTF-8 bytes)

Full stdout:

````text
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner authorized investigation and capture of the export-format improvement.


Action: governance.continue-governed

GOVERNED covers development/change to project capabilities or protected meaning through governed work on this target, including related planning, discussion, inspection, review and operations serving that work.

Assess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. If mode, target or entry authority no longer fits, a concrete contradiction affects the frame, or safe workflow continuation is materially uncertain, stop affected work and read the qualification procedure below. Do not guess.

Related questions and permitted handoffs do not themselves change the target. Entry authority is not current workflow position. Otherwise resume the applicable current workflow/gate under its own scope and effect checks; do not restart authorizedEntry.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

Command: `./osgk governance.confirm-frame reset` (14375 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1048 UTF-8 bytes)

Input:

```json
{
  "workingMode": "direct"
}
```

Full stdout:

````text
Current governance state established.
Working mode: DIRECT

Action: governance.after-establishment

DIRECT is capability/protected-meaning work outside governed lifecycle workflows through concrete user direction and approval. Related discussion and inspection may remain DIRECT. Stored mode grants no action scope.

Act only within concrete approved scope; clear exact current direction may already provide approval. Apply restrictions and revocations immediately. Material added scope needs the applicable approval without automatically resetting DIRECT. For new protected implications, explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.

Preserve placement, overlap, security, publication and artifact-owner safeguards. DIRECT does not imply governed planning, review, acceptance or completion. Keep scope evidence with its proper conversation/workflow owner, not a new frame or override ledger.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 13. Current GOVERNED → continue unchanged

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (1188 UTF-8 bytes)

Full stdout:

````text
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner authorized investigation and capture of the export-format improvement.


Action: governance.continue-governed

GOVERNED covers development/change to project capabilities or protected meaning through governed work on this target, including related planning, discussion, inspection, review and operations serving that work.

Assess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. If mode, target or entry authority no longer fits, a concrete contradiction affects the frame, or safe workflow continuation is materially uncertain, stop affected work and read the qualification procedure below. Do not guess.

Related questions and permitted handoffs do not themselves change the target. Entry authority is not current workflow position. Otherwise resume the applicable current workflow/gate under its own scope and effect checks; do not restart authorizedEntry.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

## 14. Current GOVERNED → update authority on the same target

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (1188 UTF-8 bytes)

Full stdout:

````text
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner authorized investigation and capture of the export-format improvement.


Action: governance.continue-governed

GOVERNED covers development/change to project capabilities or protected meaning through governed work on this target, including related planning, discussion, inspection, review and operations serving that work.

Assess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. If mode, target or entry authority no longer fits, a concrete contradiction affects the frame, or safe workflow continuation is materially uncertain, stop affected work and read the qualification procedure below. Do not guess.

Related questions and permitted handoffs do not themselves change the target. Entry authority is not current workflow position. Otherwise resume the applicable current workflow/gate under its own scope and effect checks; do not restart authorizedEntry.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

Command: `./osgk governance.confirm-frame reset` (14375 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (717 UTF-8 bytes)

Input:

```json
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
```

Full stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: none — discussion/inspection only
Authority evidence: User revoked Improvement Capture entry for export-format and requested discussion only.


Action: governance.after-establishment

This is governed target discussion/inspection, not standalone READ-ONLY and not admission to a lifecycle workflow. Continue only the requested target discussion/inspection. Apply current restrictions; no mutation or workflow-entry permission follows from this null entry.

A later request for lifecycle entry is qualified separately. Do not infer it from the target, branch, an earlier revoked grant or this result.
````

## 15. Current OPERATE → different activity in the same mode

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (962 UTF-8 bytes)

Full stdout:

````text
Working mode: OPERATE

Action: governance.continue-operate

OPERATE uses established capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Different accepted operations may remain OPERATE. Changing capability behavior, contract or protected meaning requires another mode.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored mode grants no action permission. If another mode is requested, the accepted-purpose boundary is crossed, or a contradiction or uncertainty makes continuation unreliable, stop affected work and read the qualification procedure below. Do not guess.

Otherwise use the established capability's applicable project procedures, permissions and safety rules to perform the requested accepted operation.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

## 16. Current DIRECT → different directly approved activity in the same mode

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (1107 UTF-8 bytes)

Full stdout:

````text
Working mode: DIRECT

Action: governance.continue-direct

DIRECT develops/changes capabilities or protected meaning outside governed lifecycle workflows through concrete user direction and approval. Related discussion/inspection and different directly approved activities may remain DIRECT.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored DIRECT grants no action scope. If another mode is requested or a contradiction or uncertainty makes applicability unreliable, stop affected work and use qualification below.

Continue only concrete approved scope. Material added scope needs approval, which clear exact direction may already supply; scope expansion alone does not reset DIRECT. For new protected implications, use qualification before the effect to explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.

Preserve placement, overlap, security, publication and artifact-owner safeguards.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

## 17. Current GOVERNED → branch reassessment → establish GOVERNED

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (5435 UTF-8 bytes)

Full stdout:

````text
Branch context changed: main → journey-recovery. Recorded state is comparison only.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner authorized investigation and capture of the export-format improvement.


Action: governance.qualify-continuation

**Qualify continuation**

Apply holds, restrictions and revocations immediately. Stop effects that depend on unresolved meaning; continue authorized inspection needed to resolve that boundary. Do not turn every uncertainty into an owner interruption.

**Branch-reassessment entry:** when the runtime reports `reassessment-required`, prior state is non-authoritative comparison context. Before classifying or proposing a destination, run the existing guarded `./osgk governance.confirm-frame reset`. On success, follow the establishment action it returns. On refusal or uncertain outcome, follow recovery and stop dependent work. Do not use the remaining steps to bypass this ordering.

**Other entry:** read the latest authentic message in the whole conversation. Identify the actual affected decision: mode, governed target, same-target entry authority, exact action scope, current workflow/gate, or reliability of the stored frame. Consult the applicable complete mode definition and transition rules through the declared canonical links.

A different activity within the same mode, a related question, a permitted same-target workflow handoff, or a need for additional DIRECT scope approval does not itself require a reset.

For GOVERNED, first determine whether the current mode and target still apply. Related planning, discussion, inspection, review, decisions and operations serving that work remain GOVERNED. Then reconcile any change to entry authority. A hold is not automatically entry revocation; a receiving workflow different from `authorizedEntry` is not automatically target or authority change.

For OPERATE, accepted-purpose use and related questions/diagnostics remain operational. A result requiring capability-behavior, contract or protected-meaning change requires another mode. Recommend GOVERNED for protected change while respecting an informed bounded DIRECT choice.

For DIRECT, assess exact approved scope separately from mode. Clear exact current direction may already provide approval. Before added scope with new protected implications, explain those implications, recommend GOVERNED and obtain an informed bounded DIRECT choice unless current authentic direction already supplies it. Preserve independent placement, overlap, security, publication and artifact-owner safeguards. Do not reset merely because action scope expands.

For READ-ONLY, determine whether the request is genuinely standalone and effect-free. A question about active governed, operational or direct work belongs to that context. Mutation or operational effects require another mode. Permitted retrieval and a different standalone topic do not themselves require reset.

If only a workflow-owned gate or current position is uncertain, resolve it from the owning skill, predecessor results, current records and direction. Do not infer it solely from entry authority. Stop affected effects if the gate cannot safely pass; do not fabricate a frame transition to bypass it.

If a possible mode/target concern is resolved as unchanged applicability, resume the appropriate compact action's continuation without reset or accepted-state write.

If a genuine mode/target reassessment is required, retain prior meaning only as transient non-authoritative comparison context, run guarded reset and follow the returned establishment action. Do not ask for missing destination approval before reset. The establishment action determines the complete destination and asks only when existing direction does not approve it.

If the target is unchanged but persisted entry authority must change, use reset and complete establishment to reconcile it. This is not a target transition and does not create a redundant target-approval question. Restrictions and revocations apply even if storage reconciliation fails.

Resolve concrete contradictions before relying on affected state. Mechanical failures use the declared recovery path. When a contradiction genuinely prevents reliance on mode/target, apply clear-first reassessment; when it concerns only scope or a gate, qualify that decision under its owner.

Continue only after the affected decision is reliably qualified. Apply the canonical `Continue or stop` rule: stop dependent effects, not useful authorized investigation that can resolve the boundary.

Canonical rules: [full mode definitions](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [transition approval](../../../standards/governed-routing.md#working-mode-transition-approval), [entry authority](../../../standards/governed-routing.md#owner-authorized-lifecycle-entry), [workflow progression](../../../standards/governed-routing.md#workflow-progression), [same-work restoration](../../../standards/governed-routing.md#preserve-lifecycle-continuation-across-frame-re-establishment), [branch reassessment](../../../standards/governed-routing.md#reassess-changed-branch-context), [questions during confirmation](../../../standards/workflow-rules.md#questions-during-confirmation) and [Continue or stop](../../../standards/workflow-rules.md#continue-or-stop).

````

Command: `./osgk governance.confirm-frame reset` (14387 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1492 UTF-8 bytes)

Input:

```json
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
```

Full stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner authorized investigation and capture of the export-format improvement.
Selected entry skill: .agents/skills/osgk-improvement-capture/SKILL.md


Action: governance.after-establishment

GOVERNED covers capability/protected-meaning work on this target and its related planning, discussion, inspection, review and operations. The established state grants no action permission. Apply current restrictions and any placement limitation before effects.

Determine the applicable branch from authentic conversation and workflow-owned evidence:

- For genuinely initial/new governed work, read the selected entry skill and follow its admission checks using the current request and confirmed target/entry.
- For the same continuing governed work restored after a temporary clear, resume its applicable current workflow/gate. Do not restart the recorded entry merely because it remains recorded.
- If current workflow position is materially uncertain, reconstruct it from workflow records, predecessor results and current direction. Stop affected effects if it cannot be established safely.

The receiving workflow owns readiness, exact scope, permissions, records, checkpoints and subsequent handoffs. Requalify the frame only for a concrete contradiction affecting it. authorizedEntry is entry authority, not current workflow position.
````

## 18. Current OPERATE → branch reassessment → establish OPERATE

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (5257 UTF-8 bytes)

Full stdout:

````text
Branch context changed: main → journey-recovery. Recorded state is comparison only.
Working mode: OPERATE

Action: governance.qualify-continuation

**Qualify continuation**

Apply holds, restrictions and revocations immediately. Stop effects that depend on unresolved meaning; continue authorized inspection needed to resolve that boundary. Do not turn every uncertainty into an owner interruption.

**Branch-reassessment entry:** when the runtime reports `reassessment-required`, prior state is non-authoritative comparison context. Before classifying or proposing a destination, run the existing guarded `./osgk governance.confirm-frame reset`. On success, follow the establishment action it returns. On refusal or uncertain outcome, follow recovery and stop dependent work. Do not use the remaining steps to bypass this ordering.

**Other entry:** read the latest authentic message in the whole conversation. Identify the actual affected decision: mode, governed target, same-target entry authority, exact action scope, current workflow/gate, or reliability of the stored frame. Consult the applicable complete mode definition and transition rules through the declared canonical links.

A different activity within the same mode, a related question, a permitted same-target workflow handoff, or a need for additional DIRECT scope approval does not itself require a reset.

For GOVERNED, first determine whether the current mode and target still apply. Related planning, discussion, inspection, review, decisions and operations serving that work remain GOVERNED. Then reconcile any change to entry authority. A hold is not automatically entry revocation; a receiving workflow different from `authorizedEntry` is not automatically target or authority change.

For OPERATE, accepted-purpose use and related questions/diagnostics remain operational. A result requiring capability-behavior, contract or protected-meaning change requires another mode. Recommend GOVERNED for protected change while respecting an informed bounded DIRECT choice.

For DIRECT, assess exact approved scope separately from mode. Clear exact current direction may already provide approval. Before added scope with new protected implications, explain those implications, recommend GOVERNED and obtain an informed bounded DIRECT choice unless current authentic direction already supplies it. Preserve independent placement, overlap, security, publication and artifact-owner safeguards. Do not reset merely because action scope expands.

For READ-ONLY, determine whether the request is genuinely standalone and effect-free. A question about active governed, operational or direct work belongs to that context. Mutation or operational effects require another mode. Permitted retrieval and a different standalone topic do not themselves require reset.

If only a workflow-owned gate or current position is uncertain, resolve it from the owning skill, predecessor results, current records and direction. Do not infer it solely from entry authority. Stop affected effects if the gate cannot safely pass; do not fabricate a frame transition to bypass it.

If a possible mode/target concern is resolved as unchanged applicability, resume the appropriate compact action's continuation without reset or accepted-state write.

If a genuine mode/target reassessment is required, retain prior meaning only as transient non-authoritative comparison context, run guarded reset and follow the returned establishment action. Do not ask for missing destination approval before reset. The establishment action determines the complete destination and asks only when existing direction does not approve it.

If the target is unchanged but persisted entry authority must change, use reset and complete establishment to reconcile it. This is not a target transition and does not create a redundant target-approval question. Restrictions and revocations apply even if storage reconciliation fails.

Resolve concrete contradictions before relying on affected state. Mechanical failures use the declared recovery path. When a contradiction genuinely prevents reliance on mode/target, apply clear-first reassessment; when it concerns only scope or a gate, qualify that decision under its owner.

Continue only after the affected decision is reliably qualified. Apply the canonical `Continue or stop` rule: stop dependent effects, not useful authorized investigation that can resolve the boundary.

Canonical rules: [full mode definitions](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [transition approval](../../../standards/governed-routing.md#working-mode-transition-approval), [entry authority](../../../standards/governed-routing.md#owner-authorized-lifecycle-entry), [workflow progression](../../../standards/governed-routing.md#workflow-progression), [same-work restoration](../../../standards/governed-routing.md#preserve-lifecycle-continuation-across-frame-re-establishment), [branch reassessment](../../../standards/governed-routing.md#reassess-changed-branch-context), [questions during confirmation](../../../standards/workflow-rules.md#questions-during-confirmation) and [Continue or stop](../../../standards/workflow-rules.md#continue-or-stop).

````

Command: `./osgk governance.confirm-frame reset` (14387 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (753 UTF-8 bytes)

Input:

```json
{
  "workingMode": "operate"
}
```

Full stdout:

````text
Current governance state established.
Working mode: OPERATE

Action: governance.after-establishment

Use established project capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Follow the capability's applicable project procedures, permissions and safety rules. Stored mode grants no effect permission; apply restrictions and revocations immediately.

Changing capability behavior, contract or protected meaning is not ordinary operation. Before such effects, use the qualification action to determine the appropriate mode. Otherwise perform the requested accepted operation.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 19. Current DIRECT → branch reassessment → establish DIRECT

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (5256 UTF-8 bytes)

Full stdout:

````text
Branch context changed: main → journey-recovery. Recorded state is comparison only.
Working mode: DIRECT

Action: governance.qualify-continuation

**Qualify continuation**

Apply holds, restrictions and revocations immediately. Stop effects that depend on unresolved meaning; continue authorized inspection needed to resolve that boundary. Do not turn every uncertainty into an owner interruption.

**Branch-reassessment entry:** when the runtime reports `reassessment-required`, prior state is non-authoritative comparison context. Before classifying or proposing a destination, run the existing guarded `./osgk governance.confirm-frame reset`. On success, follow the establishment action it returns. On refusal or uncertain outcome, follow recovery and stop dependent work. Do not use the remaining steps to bypass this ordering.

**Other entry:** read the latest authentic message in the whole conversation. Identify the actual affected decision: mode, governed target, same-target entry authority, exact action scope, current workflow/gate, or reliability of the stored frame. Consult the applicable complete mode definition and transition rules through the declared canonical links.

A different activity within the same mode, a related question, a permitted same-target workflow handoff, or a need for additional DIRECT scope approval does not itself require a reset.

For GOVERNED, first determine whether the current mode and target still apply. Related planning, discussion, inspection, review, decisions and operations serving that work remain GOVERNED. Then reconcile any change to entry authority. A hold is not automatically entry revocation; a receiving workflow different from `authorizedEntry` is not automatically target or authority change.

For OPERATE, accepted-purpose use and related questions/diagnostics remain operational. A result requiring capability-behavior, contract or protected-meaning change requires another mode. Recommend GOVERNED for protected change while respecting an informed bounded DIRECT choice.

For DIRECT, assess exact approved scope separately from mode. Clear exact current direction may already provide approval. Before added scope with new protected implications, explain those implications, recommend GOVERNED and obtain an informed bounded DIRECT choice unless current authentic direction already supplies it. Preserve independent placement, overlap, security, publication and artifact-owner safeguards. Do not reset merely because action scope expands.

For READ-ONLY, determine whether the request is genuinely standalone and effect-free. A question about active governed, operational or direct work belongs to that context. Mutation or operational effects require another mode. Permitted retrieval and a different standalone topic do not themselves require reset.

If only a workflow-owned gate or current position is uncertain, resolve it from the owning skill, predecessor results, current records and direction. Do not infer it solely from entry authority. Stop affected effects if the gate cannot safely pass; do not fabricate a frame transition to bypass it.

If a possible mode/target concern is resolved as unchanged applicability, resume the appropriate compact action's continuation without reset or accepted-state write.

If a genuine mode/target reassessment is required, retain prior meaning only as transient non-authoritative comparison context, run guarded reset and follow the returned establishment action. Do not ask for missing destination approval before reset. The establishment action determines the complete destination and asks only when existing direction does not approve it.

If the target is unchanged but persisted entry authority must change, use reset and complete establishment to reconcile it. This is not a target transition and does not create a redundant target-approval question. Restrictions and revocations apply even if storage reconciliation fails.

Resolve concrete contradictions before relying on affected state. Mechanical failures use the declared recovery path. When a contradiction genuinely prevents reliance on mode/target, apply clear-first reassessment; when it concerns only scope or a gate, qualify that decision under its owner.

Continue only after the affected decision is reliably qualified. Apply the canonical `Continue or stop` rule: stop dependent effects, not useful authorized investigation that can resolve the boundary.

Canonical rules: [full mode definitions](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [transition approval](../../../standards/governed-routing.md#working-mode-transition-approval), [entry authority](../../../standards/governed-routing.md#owner-authorized-lifecycle-entry), [workflow progression](../../../standards/governed-routing.md#workflow-progression), [same-work restoration](../../../standards/governed-routing.md#preserve-lifecycle-continuation-across-frame-re-establishment), [branch reassessment](../../../standards/governed-routing.md#reassess-changed-branch-context), [questions during confirmation](../../../standards/workflow-rules.md#questions-during-confirmation) and [Continue or stop](../../../standards/workflow-rules.md#continue-or-stop).

````

Command: `./osgk governance.confirm-frame reset` (14387 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1048 UTF-8 bytes)

Input:

```json
{
  "workingMode": "direct"
}
```

Full stdout:

````text
Current governance state established.
Working mode: DIRECT

Action: governance.after-establishment

DIRECT is capability/protected-meaning work outside governed lifecycle workflows through concrete user direction and approval. Related discussion and inspection may remain DIRECT. Stored mode grants no action scope.

Act only within concrete approved scope; clear exact current direction may already provide approval. Apply restrictions and revocations immediately. Material added scope needs the applicable approval without automatically resetting DIRECT. For new protected implications, explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.

Preserve placement, overlap, security, publication and artifact-owner safeguards. DIRECT does not imply governed planning, review, acceptance or completion. Keep scope evidence with its proper conversation/workflow owner, not a new frame or override ledger.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 20. Current READ-ONLY → branch reassessment → establish READ-ONLY

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (5259 UTF-8 bytes)

Full stdout:

````text
Branch context changed: main → journey-recovery. Recorded state is comparison only.
Working mode: READ-ONLY

Action: governance.qualify-continuation

**Qualify continuation**

Apply holds, restrictions and revocations immediately. Stop effects that depend on unresolved meaning; continue authorized inspection needed to resolve that boundary. Do not turn every uncertainty into an owner interruption.

**Branch-reassessment entry:** when the runtime reports `reassessment-required`, prior state is non-authoritative comparison context. Before classifying or proposing a destination, run the existing guarded `./osgk governance.confirm-frame reset`. On success, follow the establishment action it returns. On refusal or uncertain outcome, follow recovery and stop dependent work. Do not use the remaining steps to bypass this ordering.

**Other entry:** read the latest authentic message in the whole conversation. Identify the actual affected decision: mode, governed target, same-target entry authority, exact action scope, current workflow/gate, or reliability of the stored frame. Consult the applicable complete mode definition and transition rules through the declared canonical links.

A different activity within the same mode, a related question, a permitted same-target workflow handoff, or a need for additional DIRECT scope approval does not itself require a reset.

For GOVERNED, first determine whether the current mode and target still apply. Related planning, discussion, inspection, review, decisions and operations serving that work remain GOVERNED. Then reconcile any change to entry authority. A hold is not automatically entry revocation; a receiving workflow different from `authorizedEntry` is not automatically target or authority change.

For OPERATE, accepted-purpose use and related questions/diagnostics remain operational. A result requiring capability-behavior, contract or protected-meaning change requires another mode. Recommend GOVERNED for protected change while respecting an informed bounded DIRECT choice.

For DIRECT, assess exact approved scope separately from mode. Clear exact current direction may already provide approval. Before added scope with new protected implications, explain those implications, recommend GOVERNED and obtain an informed bounded DIRECT choice unless current authentic direction already supplies it. Preserve independent placement, overlap, security, publication and artifact-owner safeguards. Do not reset merely because action scope expands.

For READ-ONLY, determine whether the request is genuinely standalone and effect-free. A question about active governed, operational or direct work belongs to that context. Mutation or operational effects require another mode. Permitted retrieval and a different standalone topic do not themselves require reset.

If only a workflow-owned gate or current position is uncertain, resolve it from the owning skill, predecessor results, current records and direction. Do not infer it solely from entry authority. Stop affected effects if the gate cannot safely pass; do not fabricate a frame transition to bypass it.

If a possible mode/target concern is resolved as unchanged applicability, resume the appropriate compact action's continuation without reset or accepted-state write.

If a genuine mode/target reassessment is required, retain prior meaning only as transient non-authoritative comparison context, run guarded reset and follow the returned establishment action. Do not ask for missing destination approval before reset. The establishment action determines the complete destination and asks only when existing direction does not approve it.

If the target is unchanged but persisted entry authority must change, use reset and complete establishment to reconcile it. This is not a target transition and does not create a redundant target-approval question. Restrictions and revocations apply even if storage reconciliation fails.

Resolve concrete contradictions before relying on affected state. Mechanical failures use the declared recovery path. When a contradiction genuinely prevents reliance on mode/target, apply clear-first reassessment; when it concerns only scope or a gate, qualify that decision under its owner.

Continue only after the affected decision is reliably qualified. Apply the canonical `Continue or stop` rule: stop dependent effects, not useful authorized investigation that can resolve the boundary.

Canonical rules: [full mode definitions](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [transition approval](../../../standards/governed-routing.md#working-mode-transition-approval), [entry authority](../../../standards/governed-routing.md#owner-authorized-lifecycle-entry), [workflow progression](../../../standards/governed-routing.md#workflow-progression), [same-work restoration](../../../standards/governed-routing.md#preserve-lifecycle-continuation-across-frame-re-establishment), [branch reassessment](../../../standards/governed-routing.md#reassess-changed-branch-context), [questions during confirmation](../../../standards/workflow-rules.md#questions-during-confirmation) and [Continue or stop](../../../standards/workflow-rules.md#continue-or-stop).

````

Command: `./osgk governance.confirm-frame reset` (14387 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (632 UTF-8 bytes)

Input:

```json
{
  "workingMode": "read-only"
}
```

Full stdout:

````text
Current governance state established.
Working mode: READ-ONLY

Action: governance.after-establishment

Complete the requested standalone information/inspection using permitted retrieval, without mutation or operational effects. Apply restrictions immediately. This mode is outside ongoing GOVERNED, OPERATE or DIRECT work; questions about such work retain that active context.

If the request requires effects or belongs to active work, use the qualification action before dependent work. Stored state grants no additional permission.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 21. Illustrated inferred destination pending after clear; rejection reconstructs unrevoked meaning

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (1163 UTF-8 bytes)

Full stdout:

````text
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: osgk-change-execute
Authority evidence: Authored fixture context: owner authorized Execute inspection.


Action: governance.continue-governed

GOVERNED covers development/change to project capabilities or protected meaning through governed work on this target, including related planning, discussion, inspection, review and operations serving that work.

Assess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. If mode, target or entry authority no longer fits, a concrete contradiction affects the frame, or safe workflow continuation is materially uncertain, stop affected work and read the qualification procedure below. Do not guess.

Related questions and permitted handoffs do not themselves change the target. Entry authority is not current workflow position. Otherwise resume the applicable current workflow/gate under its own scope and effect checks; do not restart authorizedEntry.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

Command: `./osgk governance.confirm-frame reset` (14375 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame` (14344 UTF-8 bytes)

Full stdout:

````text
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1704 UTF-8 bytes)

Input:

```json
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "change",
      "identity": "draft-change"
    },
    "authority": {
      "authorizedEntry": "osgk-change-execute",
      "provenance": [
        "Authored fixture context: owner authorized Execute inspection."
      ]
    }
  }
}
```

Full stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: osgk-change-execute
Authority evidence: Authored fixture context: owner authorized Execute inspection.
Selected entry skill: .agents/skills/osgk-change-execute/SKILL.md


Action: governance.after-establishment

GOVERNED covers capability/protected-meaning work on this target and its related planning, discussion, inspection, review and operations. The established state grants no action permission. Apply current restrictions and any placement limitation before effects.

Determine the applicable branch from authentic conversation and workflow-owned evidence:

- For genuinely initial/new governed work, read the selected entry skill and follow its admission checks using the current request and confirmed target/entry.
- For the same continuing governed work restored after a temporary clear, resume its applicable current workflow/gate. Do not restart the recorded entry merely because it remains recorded.
- If current workflow position is materially uncertain, reconstruct it from workflow records, predecessor results and current direction. Stop affected effects if it cannot be established safely.

The receiving workflow owns readiness, exact scope, permissions, records, checkpoints and subsequent handoffs. Requalify the frame only for a concrete contradiction affecting it. authorizedEntry is entry authority, not current workflow position.

Placement restriction: current branch main, required change/draft-change.
Do not perform lifecycle mutation in this placement. Follow only the already qualified placement/handoff route. The established frame does not waive that restriction.
````

## 22. Illustrated same-work restoration after a later workflow handoff

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (1163 UTF-8 bytes)

Full stdout:

````text
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: osgk-change-execute
Authority evidence: Authored fixture context: owner authorized Execute inspection.


Action: governance.continue-governed

GOVERNED covers development/change to project capabilities or protected meaning through governed work on this target, including related planning, discussion, inspection, review and operations serving that work.

Assess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. If mode, target or entry authority no longer fits, a concrete contradiction affects the frame, or safe workflow continuation is materially uncertain, stop affected work and read the qualification procedure below. Do not guess.

Related questions and permitted handoffs do not themselves change the target. Entry authority is not current workflow position. Otherwise resume the applicable current workflow/gate under its own scope and effect checks; do not restart authorizedEntry.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

Command: `./osgk governance.confirm-frame reset` (14375 UTF-8 bytes)

Full stdout:

````text
Current working state cleared.
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (1704 UTF-8 bytes)

Input:

```json
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "change",
      "identity": "draft-change"
    },
    "authority": {
      "authorizedEntry": "osgk-change-execute",
      "provenance": [
        "Authored fixture context: owner authorized Execute inspection."
      ]
    }
  }
}
```

Full stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: osgk-change-execute
Authority evidence: Authored fixture context: owner authorized Execute inspection.
Selected entry skill: .agents/skills/osgk-change-execute/SKILL.md


Action: governance.after-establishment

GOVERNED covers capability/protected-meaning work on this target and its related planning, discussion, inspection, review and operations. The established state grants no action permission. Apply current restrictions and any placement limitation before effects.

Determine the applicable branch from authentic conversation and workflow-owned evidence:

- For genuinely initial/new governed work, read the selected entry skill and follow its admission checks using the current request and confirmed target/entry.
- For the same continuing governed work restored after a temporary clear, resume its applicable current workflow/gate. Do not restart the recorded entry merely because it remains recorded.
- If current workflow position is materially uncertain, reconstruct it from workflow records, predecessor results and current direction. Stop affected effects if it cannot be established safely.

The receiving workflow owns readiness, exact scope, permissions, records, checkpoints and subsequent handoffs. Requalify the frame only for a concrete contradiction affecting it. authorizedEntry is entry authority, not current workflow position.

Placement restriction: current branch main, required change/draft-change.
Do not perform lifecycle mutation in this placement. Follow only the already qualified placement/handoff route. The established frame does not waive that restriction.
````

Command: `./osgk governance.confirm-frame` (1163 UTF-8 bytes)

Full stdout:

````text
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: osgk-change-execute
Authority evidence: Authored fixture context: owner authorized Execute inspection.


Action: governance.continue-governed

GOVERNED covers development/change to project capabilities or protected meaning through governed work on this target, including related planning, discussion, inspection, review and operations serving that work.

Assess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. If mode, target or entry authority no longer fits, a concrete contradiction affects the frame, or safe workflow continuation is materially uncertain, stop affected work and read the qualification procedure below. Do not guess.

Related questions and permitted handoffs do not themselves change the target. Entry authority is not current workflow position. Otherwise resume the applicable current workflow/gate under its own scope and effect checks; do not restart authorizedEntry.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

## 23. GOVERNED null discussion and post-establishment variant

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (14344 UTF-8 bytes)

Full stdout:

````text
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (905 UTF-8 bytes)

Input:

```json
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "change",
      "identity": "draft-change"
    },
    "authority": {
      "authorizedEntry": null,
      "provenance": [
        "Authored fixture discussion permission."
      ]
    }
  }
}
```

Full stdout:

````text
Current governance state established.
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: none — discussion/inspection only
Authority evidence: Authored fixture discussion permission.


Action: governance.after-establishment

This is governed target discussion/inspection, not standalone READ-ONLY and not admission to a lifecycle workflow. Continue only the requested target discussion/inspection. Apply current restrictions; no mutation or workflow-entry permission follows from this null entry.

A later request for lifecycle entry is qualified separately. Do not infer it from the target, branch, an earlier revoked grant or this result.

Placement restriction: current branch main, required change/draft-change.
Do not perform lifecycle mutation in this placement. Follow only the already qualified placement/handoff route. The established frame does not waive that restriction.
````

Command: `./osgk governance.confirm-frame` (946 UTF-8 bytes)

Full stdout:

````text
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: none — discussion/inspection only
Authority evidence: Authored fixture discussion permission.


Action: governance.continue-governed

GOVERNED covers capability/protected-meaning work on this target and related planning, discussion, inspection and review; related questions do not become standalone READ-ONLY.

Assess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. Changed mode/target, new lifecycle-entry direction, a concrete frame contradiction or materially uncertain applicability requires qualification before dependent work. Do not guess.

Otherwise continue only the requested target discussion/inspection. Do not enter a lifecycle workflow from this null entry.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

## 25. Already-empty reset and actual pre-write refusal

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame` (14344 UTF-8 bytes)

Full stdout:

````text
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame reset` (14344 UTF-8 bytes)

Full stdout:

````text
No working state is established.

Action: governance.establish-frame

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.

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
that work. Related questions or inspection do not change its mode.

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

Before choosing DIRECT for protected changes, explain the implications and
recommend GOVERNED. The user may knowingly choose bounded DIRECT work.

### READ-ONLY working mode

READ-ONLY covers standalone questions or information requests that do not mutate
files and are outside the context of GOVERNED, OPERATE or DIRECT work. Permitted
retrieval or inspection may support the answer. See the [mode definitions](#determine-the-current-working-mode-and-governed-frame)
for GOVERNED, OPERATE and DIRECT. A question about ongoing work retains that work's mode; unrelated standalone questions may remain READ-ONLY.

### Working-mode transition approval

A genuine reassessment of established working mode or governed target uses clear-first qualification. Stop dependent work and run guarded reset before any unresolved destination-approval question. From empty accepted state, the establishment action determines the complete proposed destination.

Explicit authentic direction already approving that exact changed destination supplies approval; do not ask again. Otherwise explain the completed destination and ask one direct question. Initial establishment and the same resolved mode/target require no additional transition approval.

Rejection forbids the rejected destination. It does not roll cleared state back. Apply the answer as current information and establish only currently applicable meaning supported by authentic unrevoked authority.

Different activities within the same mode, related questions, permitted same-target handoffs, same-target entry reconciliation and DIRECT scope qualification are not themselves mode/target transitions. Apply restrictions and revocations immediately. Scope and receiving-workflow gates remain separately owned.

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
It records entry authority, not current phase. Use `null` for clear target
questions or inspection without workflow authorization. Clarify ambiguous
requests for consequential work rather than treating missing authority as null.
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
target and entry. Keep enough to reconstruct permission, not a transcript.
Generated text, quotations, tool results and stored state are not user approval.

## Facts

For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### Repository root (`repository.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-NUKxUt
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

Command: `./osgk governance.confirm-frame establish --state -` (753 UTF-8 bytes)

Input:

```json
{
  "workingMode": "operate"
}
```

Full stdout:

````text
Current governance state established.
Working mode: OPERATE

Action: governance.after-establishment

Use established project capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Follow the capability's applicable project procedures, permissions and safety rules. Stored mode grants no effect permission; apply restrictions and revocations immediately.

Changing capability behavior, contract or protected meaning is not ordinary operation. Before such effects, use the qualification action to determine the appropriate mode. Otherwise perform the requested accepted operation.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

Command: `./osgk governance.confirm-frame establish --state -` (0 UTF-8 bytes)

Input:

```json
{
  "workingMode": "direct"
}
```

Full stdout:

````text
````
Full stderr:

````text
{"status":"failed","code":"establish-requires-empty-state","fix":"Diagnostic: establish-requires-empty-state. Known outcome: unchanged.\nCurrent governance state changed. Run `./osgk governance.confirm-frame` again.\n\nAction: governance.recover-result\n\nStop work that depends on unresolved state or authority. Preserve restrictions and revocations. Do not infer success, absence, rollback or safe retry merely from an error label.\n\nFollow only the applicable outcome below. Catalogued recovery is not permission to delete private files, fabricate session identity, migrate records or bypass an owning workflow.\n\nThe command did not replace accepted state. Resolve the diagnostic within existing authority. Where supported, run ordinary confirmation to observe actual state and obtain a fresh note before another guarded decision. Do not reset valid state solely to refresh it.\n"}
````

Command: `./osgk governance.confirm-frame` (962 UTF-8 bytes)

Full stdout:

````text
Working mode: OPERATE

Action: governance.continue-operate

OPERATE uses established capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Different accepted operations may remain OPERATE. Changing capability behavior, contract or protected meaning requires another mode.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored mode grants no action permission. If another mode is requested, the accepted-purpose boundary is crossed, or a contradiction or uncertainty makes continuation unreliable, stop affected work and read the qualification procedure below. Do not guess.

Otherwise use the established capability's applicable project procedures, permissions and safety rules to perform the requested accepted operation.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````

## 24. Pure complete family and action catalog

Authored illustration: choose the continuation only after qualifying current intent, scope and workflow evidence. The commands below do not themselves certify that judgment.

Command: `./osgk governance.confirm-frame catalog` (55690 UTF-8 bytes)

Full stdout:

````text
# Governance family catalog

{
  "family": "governance.confirm-frame",
  "actions": {
    "governance.establish-frame": {
      "purpose": "Qualify complete mode, target and entry from empty accepted state.",
      "path": ".openspec-kit/config/agent-actions/procedures/governance-establish-state.md",
      "sections": [
        "Common"
      ],
      "variants": {
        "default": [
          "Common"
        ]
      },
      "inputs": {
        "state": {
          "type": "validated-working-state-or-null",
          "provenance": "validated result"
        },
        "intent": {
          "type": "agent-context",
          "provenance": "latest authentic message; never caller input"
        },
        "workflow": {
          "type": "agent-context",
          "provenance": "owning workflow evidence; never caller input"
        },
        "scope": {
          "type": "agent-context",
          "provenance": "authentic direction; never caller input"
        }
      },
      "rules": [
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "determine-the-current-working-mode-and-governed-frame",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/workflow-rules.md",
          "anchor": "continue-or-stop",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "determine-the-current-working-mode-and-governed-frame",
          "delivery": "include"
        },
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "establish-a-governed-frame",
          "delivery": "include"
        }
      ],
      "visibleFacts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "target.catalog"
      ],
      "mechanicalFacts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "outgoing": [
        {
          "condition": "Complete destination reliably qualified",
          "destination": "establish"
        },
        {
          "condition": "Missing meaning or approval",
          "destination": "owner-question"
        }
      ],
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderFamilyAction",
      "boundary": "No permission follows from action selection; stop dependent effects for unresolved meaning.",
      "source": "## Common\n\n**Establish current working state**\n\nUse this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.\n\n1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.\n2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.\n3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.\n4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.\n5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.\n6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.\n7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.\n8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.\n9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.\n10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.\n11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.\n12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.\n\n```json\n{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"change\",\"identity\":\"foo\"},\"authority\":{\"authorizedEntry\":null,\"provenance\":[\"Owner requested discussion of foo.\"]}}}\n```\n\n```json\n{\"workingMode\":\"operate\"}\n```\n\nEquivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.\n\nInspect Facts → `target.catalog` for target acquisition and coverage.\n",
      "incoming": [
        {
          "name": "empty",
          "operation": "retrieve/reset",
          "predicate": "empty",
          "action": "governance.establish-frame",
          "variant": "default"
        }
      ],
      "incomingActions": []
    },
    "governance.continue-governed": {
      "purpose": "Assess continued applicability and resume current governed work.",
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-governed.md",
      "sections": [
        "Entry",
        "Discussion"
      ],
      "variants": {
        "entry": [
          "Entry"
        ],
        "discussion": [
          "Discussion"
        ]
      },
      "inputs": {
        "state": {
          "type": "validated-working-state-or-null",
          "provenance": "validated result"
        },
        "intent": {
          "type": "agent-context",
          "provenance": "latest authentic message; never caller input"
        },
        "workflow": {
          "type": "agent-context",
          "provenance": "owning workflow evidence; never caller input"
        },
        "scope": {
          "type": "agent-context",
          "provenance": "authentic direction; never caller input"
        }
      },
      "rules": [
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "determine-the-current-working-mode-and-governed-frame",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/workflow-rules.md",
          "anchor": "continue-or-stop",
          "delivery": "reference"
        }
      ],
      "visibleFacts": [],
      "mechanicalFacts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "outgoing": [
        {
          "condition": "Applicability safely retained",
          "destination": "current-workflow-or-discussion"
        },
        {
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        }
      ],
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderFamilyAction",
      "boundary": "No permission follows from action selection; stop dependent effects for unresolved meaning.",
      "source": "## Entry\n\nGOVERNED covers development/change to project capabilities or protected meaning through governed work on this target, including related planning, discussion, inspection, review and operations serving that work.\n\nAssess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. If mode, target or entry authority no longer fits, a concrete contradiction affects the frame, or safe workflow continuation is materially uncertain, stop affected work and read the qualification procedure below. Do not guess.\n\nRelated questions and permitted handoffs do not themselves change the target. Entry authority is not current workflow position. Otherwise resume the applicable current workflow/gate under its own scope and effect checks; do not restart authorizedEntry.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n\n## Discussion\n\nGOVERNED covers capability/protected-meaning work on this target and related planning, discussion, inspection and review; related questions do not become standalone READ-ONLY.\n\nAssess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. Changed mode/target, new lifecycle-entry direction, a concrete frame contradiction or materially uncertain applicability requires qualification before dependent work. Do not guess.\n\nOtherwise continue only the requested target discussion/inspection. Do not enter a lifecycle workflow from this null entry.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n",
      "incoming": [
        {
          "name": "governed-entry",
          "operation": "retrieve",
          "predicate": "healthy",
          "action": "governance.continue-governed",
          "variant": "entry"
        },
        {
          "name": "governed-discussion",
          "operation": "retrieve",
          "predicate": "healthy",
          "action": "governance.continue-governed",
          "variant": "discussion"
        }
      ],
      "incomingActions": []
    },
    "governance.continue-operate": {
      "purpose": "Continue accepted-purpose operations.",
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-operate.md",
      "sections": [
        "Common"
      ],
      "variants": {
        "default": [
          "Common"
        ]
      },
      "inputs": {
        "state": {
          "type": "validated-working-state-or-null",
          "provenance": "validated result"
        },
        "intent": {
          "type": "agent-context",
          "provenance": "latest authentic message; never caller input"
        },
        "workflow": {
          "type": "agent-context",
          "provenance": "owning workflow evidence; never caller input"
        },
        "scope": {
          "type": "agent-context",
          "provenance": "authentic direction; never caller input"
        }
      },
      "rules": [
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "determine-the-current-working-mode-and-governed-frame",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/workflow-rules.md",
          "anchor": "continue-or-stop",
          "delivery": "reference"
        }
      ],
      "visibleFacts": [],
      "mechanicalFacts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "outgoing": [
        {
          "condition": "Applicability safely retained",
          "destination": "current-workflow-or-discussion"
        },
        {
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        }
      ],
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderFamilyAction",
      "boundary": "No permission follows from action selection; stop dependent effects for unresolved meaning.",
      "source": "## Common\n\nOPERATE uses established capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Different accepted operations may remain OPERATE. Changing capability behavior, contract or protected meaning requires another mode.\n\nAssess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored mode grants no action permission. If another mode is requested, the accepted-purpose boundary is crossed, or a contradiction or uncertainty makes continuation unreliable, stop affected work and read the qualification procedure below. Do not guess.\n\nOtherwise use the established capability's applicable project procedures, permissions and safety rules to perform the requested accepted operation.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n",
      "incoming": [
        {
          "name": "operate",
          "operation": "retrieve",
          "predicate": "healthy",
          "action": "governance.continue-operate",
          "variant": "default"
        }
      ],
      "incomingActions": []
    },
    "governance.continue-direct": {
      "purpose": "Continue concrete directly approved scope.",
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-direct.md",
      "sections": [
        "Common"
      ],
      "variants": {
        "default": [
          "Common"
        ]
      },
      "inputs": {
        "state": {
          "type": "validated-working-state-or-null",
          "provenance": "validated result"
        },
        "intent": {
          "type": "agent-context",
          "provenance": "latest authentic message; never caller input"
        },
        "workflow": {
          "type": "agent-context",
          "provenance": "owning workflow evidence; never caller input"
        },
        "scope": {
          "type": "agent-context",
          "provenance": "authentic direction; never caller input"
        }
      },
      "rules": [
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "determine-the-current-working-mode-and-governed-frame",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/workflow-rules.md",
          "anchor": "continue-or-stop",
          "delivery": "reference"
        }
      ],
      "visibleFacts": [],
      "mechanicalFacts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "outgoing": [
        {
          "condition": "Applicability safely retained",
          "destination": "current-workflow-or-discussion"
        },
        {
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        }
      ],
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderFamilyAction",
      "boundary": "No permission follows from action selection; stop dependent effects for unresolved meaning.",
      "source": "## Common\n\nDIRECT develops/changes capabilities or protected meaning outside governed lifecycle workflows through concrete user direction and approval. Related discussion/inspection and different directly approved activities may remain DIRECT.\n\nAssess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored DIRECT grants no action scope. If another mode is requested or a contradiction or uncertainty makes applicability unreliable, stop affected work and use qualification below.\n\nContinue only concrete approved scope. Material added scope needs approval, which clear exact direction may already supply; scope expansion alone does not reset DIRECT. For new protected implications, use qualification before the effect to explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.\n\nPreserve placement, overlap, security, publication and artifact-owner safeguards.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n",
      "incoming": [
        {
          "name": "direct",
          "operation": "retrieve",
          "predicate": "healthy",
          "action": "governance.continue-direct",
          "variant": "default"
        }
      ],
      "incomingActions": []
    },
    "governance.continue-read-only": {
      "purpose": "Complete standalone effect-free information or inspection.",
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-read-only.md",
      "sections": [
        "Common"
      ],
      "variants": {
        "default": [
          "Common"
        ]
      },
      "inputs": {
        "state": {
          "type": "validated-working-state-or-null",
          "provenance": "validated result"
        },
        "intent": {
          "type": "agent-context",
          "provenance": "latest authentic message; never caller input"
        },
        "workflow": {
          "type": "agent-context",
          "provenance": "owning workflow evidence; never caller input"
        },
        "scope": {
          "type": "agent-context",
          "provenance": "authentic direction; never caller input"
        }
      },
      "rules": [
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "determine-the-current-working-mode-and-governed-frame",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/workflow-rules.md",
          "anchor": "continue-or-stop",
          "delivery": "reference"
        }
      ],
      "visibleFacts": [],
      "mechanicalFacts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "outgoing": [
        {
          "condition": "Applicability safely retained",
          "destination": "current-workflow-or-discussion"
        },
        {
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        }
      ],
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderFamilyAction",
      "boundary": "No permission follows from action selection; stop dependent effects for unresolved meaning.",
      "source": "## Common\n\nREAD-ONLY is standalone information/inspection without mutation or operational effects, outside ongoing GOVERNED, OPERATE or DIRECT work. Questions about such work retain its active mode. Different standalone topics may remain READ-ONLY.\n\nAssess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored state grants no action permission. If another mode is requested, effects are needed, the request belongs to active work, or a contradiction or uncertainty makes applicability unreliable, stop affected work and read the qualification procedure below. Do not guess.\n\nOtherwise complete the standalone answer/inspection using permitted retrieval.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n",
      "incoming": [
        {
          "name": "read-only",
          "operation": "retrieve",
          "predicate": "healthy",
          "action": "governance.continue-read-only",
          "variant": "default"
        }
      ],
      "incomingActions": []
    },
    "governance.qualify-continuation": {
      "purpose": "Resolve the affected decision without inferring authority or workflow progress.",
      "path": ".openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md",
      "sections": [
        "Common"
      ],
      "variants": {
        "semantic": [
          "Common"
        ],
        "branch": [
          "Common"
        ]
      },
      "inputs": {
        "state": {
          "type": "validated-working-state-or-null",
          "provenance": "validated result"
        },
        "intent": {
          "type": "agent-context",
          "provenance": "latest authentic message; never caller input"
        },
        "workflow": {
          "type": "agent-context",
          "provenance": "owning workflow evidence; never caller input"
        },
        "scope": {
          "type": "agent-context",
          "provenance": "authentic direction; never caller input"
        },
        "branch": {
          "type": "nullable-string",
          "provenance": "git.branch observation"
        }
      },
      "rules": [
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "determine-the-current-working-mode-and-governed-frame",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/workflow-rules.md",
          "anchor": "continue-or-stop",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "working-mode-transition-approval",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "preserve-lifecycle-continuation-across-frame-re-establishment",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "reassess-changed-branch-context",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/workflow-rules.md",
          "anchor": "questions-during-confirmation",
          "delivery": "reference"
        }
      ],
      "visibleFacts": [],
      "mechanicalFacts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "outgoing": [
        {
          "condition": "Genuine mode or target reassessment, branch drift or persisted same-target entry reconciliation",
          "destination": "reset"
        },
        {
          "condition": "Scope or workflow gate only",
          "destination": "current-workflow-or-discussion"
        },
        {
          "condition": "Unchanged applicability",
          "destination": "healthy-continuation"
        }
      ],
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderFamilyAction",
      "boundary": "No permission follows from action selection; stop dependent effects for unresolved meaning.",
      "source": "## Common\n\n**Qualify continuation**\n\nApply holds, restrictions and revocations immediately. Stop effects that depend on unresolved meaning; continue authorized inspection needed to resolve that boundary. Do not turn every uncertainty into an owner interruption.\n\n**Branch-reassessment entry:** when the runtime reports `reassessment-required`, prior state is non-authoritative comparison context. Before classifying or proposing a destination, run the existing guarded `./osgk governance.confirm-frame reset`. On success, follow the establishment action it returns. On refusal or uncertain outcome, follow recovery and stop dependent work. Do not use the remaining steps to bypass this ordering.\n\n**Other entry:** read the latest authentic message in the whole conversation. Identify the actual affected decision: mode, governed target, same-target entry authority, exact action scope, current workflow/gate, or reliability of the stored frame. Consult the applicable complete mode definition and transition rules through the declared canonical links.\n\nA different activity within the same mode, a related question, a permitted same-target workflow handoff, or a need for additional DIRECT scope approval does not itself require a reset.\n\nFor GOVERNED, first determine whether the current mode and target still apply. Related planning, discussion, inspection, review, decisions and operations serving that work remain GOVERNED. Then reconcile any change to entry authority. A hold is not automatically entry revocation; a receiving workflow different from `authorizedEntry` is not automatically target or authority change.\n\nFor OPERATE, accepted-purpose use and related questions/diagnostics remain operational. A result requiring capability-behavior, contract or protected-meaning change requires another mode. Recommend GOVERNED for protected change while respecting an informed bounded DIRECT choice.\n\nFor DIRECT, assess exact approved scope separately from mode. Clear exact current direction may already provide approval. Before added scope with new protected implications, explain those implications, recommend GOVERNED and obtain an informed bounded DIRECT choice unless current authentic direction already supplies it. Preserve independent placement, overlap, security, publication and artifact-owner safeguards. Do not reset merely because action scope expands.\n\nFor READ-ONLY, determine whether the request is genuinely standalone and effect-free. A question about active governed, operational or direct work belongs to that context. Mutation or operational effects require another mode. Permitted retrieval and a different standalone topic do not themselves require reset.\n\nIf only a workflow-owned gate or current position is uncertain, resolve it from the owning skill, predecessor results, current records and direction. Do not infer it solely from entry authority. Stop affected effects if the gate cannot safely pass; do not fabricate a frame transition to bypass it.\n\nIf a possible mode/target concern is resolved as unchanged applicability, resume the appropriate compact action's continuation without reset or accepted-state write.\n\nIf a genuine mode/target reassessment is required, retain prior meaning only as transient non-authoritative comparison context, run guarded reset and follow the returned establishment action. Do not ask for missing destination approval before reset. The establishment action determines the complete destination and asks only when existing direction does not approve it.\n\nIf the target is unchanged but persisted entry authority must change, use reset and complete establishment to reconcile it. This is not a target transition and does not create a redundant target-approval question. Restrictions and revocations apply even if storage reconciliation fails.\n\nResolve concrete contradictions before relying on affected state. Mechanical failures use the declared recovery path. When a contradiction genuinely prevents reliance on mode/target, apply clear-first reassessment; when it concerns only scope or a gate, qualify that decision under its owner.\n\nContinue only after the affected decision is reliably qualified. Apply the canonical `Continue or stop` rule: stop dependent effects, not useful authorized investigation that can resolve the boundary.\n\nCanonical rules: [full mode definitions](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [transition approval](../../../standards/governed-routing.md#working-mode-transition-approval), [entry authority](../../../standards/governed-routing.md#owner-authorized-lifecycle-entry), [workflow progression](../../../standards/governed-routing.md#workflow-progression), [same-work restoration](../../../standards/governed-routing.md#preserve-lifecycle-continuation-across-frame-re-establishment), [branch reassessment](../../../standards/governed-routing.md#reassess-changed-branch-context), [questions during confirmation](../../../standards/workflow-rules.md#questions-during-confirmation) and [Continue or stop](../../../standards/workflow-rules.md#continue-or-stop).\n",
      "incoming": [
        {
          "name": "branch",
          "operation": "retrieve",
          "predicate": "branch",
          "action": "governance.qualify-continuation",
          "variant": "branch"
        }
      ],
      "incomingActions": [
        {
          "from": "governance.continue-governed",
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        },
        {
          "from": "governance.continue-operate",
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        },
        {
          "from": "governance.continue-direct",
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        },
        {
          "from": "governance.continue-read-only",
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        },
        {
          "from": "governance.after-establishment",
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        }
      ]
    },
    "governance.after-establishment": {
      "purpose": "Qualify initial entry versus current-workflow restoration after actual persistence.",
      "path": ".openspec-kit/config/agent-actions/procedures/governance-after-establishment.md",
      "sections": [
        "Governed entry",
        "Governed discussion",
        "Operate",
        "Direct",
        "Read-only",
        "Placement"
      ],
      "variants": {
        "governed-entry": [
          "Governed entry"
        ],
        "governed-discussion": [
          "Governed discussion"
        ],
        "operate": [
          "Operate"
        ],
        "direct": [
          "Direct"
        ],
        "read-only": [
          "Read-only"
        ]
      },
      "inputs": {
        "state": {
          "type": "validated-working-state-or-null",
          "provenance": "validated result"
        },
        "placement": {
          "type": "string",
          "provenance": "actual placement result"
        },
        "workflow": {
          "type": "agent-context",
          "provenance": "owning workflow evidence; never caller input"
        },
        "entrySkill": {
          "type": "safe-skill-path-or-null",
          "provenance": "validated route metadata"
        }
      },
      "rules": [
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "determine-the-current-working-mode-and-governed-frame",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/workflow-rules.md",
          "anchor": "continue-or-stop",
          "delivery": "reference"
        }
      ],
      "visibleFacts": [],
      "mechanicalFacts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "outgoing": [
        {
          "condition": "Genuine initial or new governed non-null entry",
          "destination": "selected-entry-skill"
        },
        {
          "condition": "Same continuing work restored",
          "destination": "current-workflow-or-discussion"
        },
        {
          "condition": "Null entry",
          "destination": "target-discussion-only"
        },
        {
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        }
      ],
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderFamilyAction",
      "boundary": "No permission follows from action selection; stop dependent effects for unresolved meaning.",
      "source": "## Governed entry\n\nGOVERNED covers capability/protected-meaning work on this target and its related planning, discussion, inspection, review and operations. The established state grants no action permission. Apply current restrictions and any placement limitation before effects.\n\nDetermine the applicable branch from authentic conversation and workflow-owned evidence:\n\n- For genuinely initial/new governed work, read the selected entry skill and follow its admission checks using the current request and confirmed target/entry.\n- For the same continuing governed work restored after a temporary clear, resume its applicable current workflow/gate. Do not restart the recorded entry merely because it remains recorded.\n- If current workflow position is materially uncertain, reconstruct it from workflow records, predecessor results and current direction. Stop affected effects if it cannot be established safely.\n\nThe receiving workflow owns readiness, exact scope, permissions, records, checkpoints and subsequent handoffs. Requalify the frame only for a concrete contradiction affecting it. authorizedEntry is entry authority, not current workflow position.\n\n## Governed discussion\n\nThis is governed target discussion/inspection, not standalone READ-ONLY and not admission to a lifecycle workflow. Continue only the requested target discussion/inspection. Apply current restrictions; no mutation or workflow-entry permission follows from this null entry.\n\nA later request for lifecycle entry is qualified separately. Do not infer it from the target, branch, an earlier revoked grant or this result.\n\n## Operate\n\nUse established project capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Follow the capability's applicable project procedures, permissions and safety rules. Stored mode grants no effect permission; apply restrictions and revocations immediately.\n\nChanging capability behavior, contract or protected meaning is not ordinary operation. Before such effects, use the qualification action to determine the appropriate mode. Otherwise perform the requested accepted operation.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n\n## Direct\n\nDIRECT is capability/protected-meaning work outside governed lifecycle workflows through concrete user direction and approval. Related discussion and inspection may remain DIRECT. Stored mode grants no action scope.\n\nAct only within concrete approved scope; clear exact current direction may already provide approval. Apply restrictions and revocations immediately. Material added scope needs the applicable approval without automatically resetting DIRECT. For new protected implications, explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.\n\nPreserve placement, overlap, security, publication and artifact-owner safeguards. DIRECT does not imply governed planning, review, acceptance or completion. Keep scope evidence with its proper conversation/workflow owner, not a new frame or override ledger.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n\n## Read-only\n\nComplete the requested standalone information/inspection using permitted retrieval, without mutation or operational effects. Apply restrictions immediately. This mode is outside ongoing GOVERNED, OPERATE or DIRECT work; questions about such work retain that active context.\n\nIf the request requires effects or belongs to active work, use the qualification action before dependent work. Stored state grants no additional permission.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n\n## Placement\n\nPlacement restriction: {{placement}}.\nDo not perform lifecycle mutation in this placement. Follow only the already qualified placement/handoff route. The established frame does not waive that restriction.\n",
      "incoming": [
        {
          "name": "established-governed-entry",
          "operation": "establish",
          "predicate": "established",
          "action": "governance.after-establishment",
          "variant": "governed-entry"
        },
        {
          "name": "established-governed-discussion",
          "operation": "establish",
          "predicate": "established",
          "action": "governance.after-establishment",
          "variant": "governed-discussion"
        },
        {
          "name": "established-operate",
          "operation": "establish",
          "predicate": "established",
          "action": "governance.after-establishment",
          "variant": "operate"
        },
        {
          "name": "established-direct",
          "operation": "establish",
          "predicate": "established",
          "action": "governance.after-establishment",
          "variant": "direct"
        },
        {
          "name": "established-read-only",
          "operation": "establish",
          "predicate": "established",
          "action": "governance.after-establishment",
          "variant": "read-only"
        }
      ],
      "incomingActions": []
    },
    "governance.recover-result": {
      "purpose": "Recover according to actual known write outcome.",
      "path": ".openspec-kit/config/agent-actions/procedures/governance-recover-result.md",
      "sections": [
        "Common",
        "Unchanged",
        "Cleared",
        "Established",
        "Uncertain",
        "Incompatible"
      ],
      "variants": {
        "unchanged": [
          "Common",
          "Unchanged"
        ],
        "cleared": [
          "Common",
          "Cleared"
        ],
        "established": [
          "Common",
          "Established"
        ],
        "uncertain": [
          "Common",
          "Uncertain"
        ],
        "incompatible": [
          "Common",
          "Incompatible"
        ]
      },
      "inputs": {
        "diagnostic": {
          "type": "string",
          "provenance": "actual handler error"
        },
        "outcome": {
          "type": "finite-result",
          "provenance": "actual persistence stage"
        }
      },
      "rules": [
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "determine-the-current-working-mode-and-governed-frame",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/workflow-rules.md",
          "anchor": "continue-or-stop",
          "delivery": "reference"
        }
      ],
      "visibleFacts": [],
      "mechanicalFacts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "outgoing": [
        {
          "condition": "Supported actual-state observation needed",
          "destination": "retrieve"
        },
        {
          "condition": "Incompatible private record or note",
          "destination": "owner-started-fresh-session"
        }
      ],
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderFamilyAction",
      "boundary": "No permission follows from action selection; stop dependent effects for unresolved meaning.",
      "source": "## Common\n\nStop work that depends on unresolved state or authority. Preserve restrictions and revocations. Do not infer success, absence, rollback or safe retry merely from an error label.\n\nFollow only the applicable outcome below. Catalogued recovery is not permission to delete private files, fabricate session identity, migrate records or bypass an owning workflow.\n\n## Unchanged\n\nThe command did not replace accepted state. Resolve the diagnostic within existing authority. Where supported, run ordinary confirmation to observe actual state and obtain a fresh note before another guarded decision. Do not reset valid state solely to refresh it.\n\n## Cleared\n\nAccepted state was cleared. Establishment context is unavailable. Run ordinary confirmation for actual empty-state instructions. Do not claim rollback or use the prior accepted frame as permission.\n\n## Established\n\nThe submitted state was persisted, but continuation context is unavailable. Observe actual state through ordinary confirmation. Do not replay establishment, roll back or reuse the consumed empty-state observation. Reconstruct workflow position when necessary; recorded entry is not a restart instruction.\n\n## Uncertain\n\nThe outcome is not reliably known. Run supported ordinary confirmation before dependent effects. Do not blindly replay reset/establishment or invent state from expected output.\n\n## Incompatible\n\nLeave the record and note untouched. Stop dependent work and return the supported owner-started fresh-session handoff for the same qualified workspace, preserving authentic target/task context and restrictions. Do not delete, repair, migrate, overwrite or spoof identity to continue.\n",
      "incoming": [
        {
          "name": "failure-unchanged",
          "operation": "retrieve/reset/establish/snapshot",
          "predicate": "failure",
          "action": "governance.recover-result",
          "variant": "unchanged"
        },
        {
          "name": "failure-cleared",
          "operation": "retrieve/reset/establish/snapshot",
          "predicate": "failure",
          "action": "governance.recover-result",
          "variant": "cleared"
        },
        {
          "name": "failure-established",
          "operation": "retrieve/reset/establish/snapshot",
          "predicate": "failure",
          "action": "governance.recover-result",
          "variant": "established"
        },
        {
          "name": "failure-uncertain",
          "operation": "retrieve/reset/establish/snapshot",
          "predicate": "failure",
          "action": "governance.recover-result",
          "variant": "uncertain"
        },
        {
          "name": "failure-incompatible",
          "operation": "retrieve/reset/establish/snapshot",
          "predicate": "unusable",
          "action": "governance.recover-result",
          "variant": "incompatible"
        }
      ],
      "incomingActions": []
    }
  },
  "operations": {
    "retrieve": {
      "options": [],
      "effects": [
        "session-read",
        "observation-note-write"
      ],
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "effectContract": "retrieve"
    },
    "reset": {
      "options": [],
      "effects": [
        "session-read",
        "session-compare-and-swap",
        "observation-note-write"
      ],
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding",
        "target.catalog"
      ],
      "effectContract": "reset"
    },
    "establish": {
      "options": [
        "--state"
      ],
      "effects": [
        "session-read",
        "session-compare-and-swap",
        "observation-note-write"
      ],
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "effectContract": "establish"
    },
    "snapshot": {
      "options": [],
      "effects": [
        "session-read",
        "checkpoint-projection-write"
      ],
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "effectContract": "snapshot"
    },
    "render-header": {
      "options": [
        "--result"
      ],
      "effects": [],
      "facts": [],
      "effectContract": "pure"
    },
    "render-footer": {
      "options": [
        "--frame",
        "--disposition"
      ],
      "effects": [],
      "facts": [],
      "effectContract": "pure"
    },
    "catalog": {
      "options": [
        "--action"
      ],
      "effects": [],
      "facts": [],
      "effectContract": "pure"
    }
  },
  "routes": {
    "branch": {
      "operation": "retrieve",
      "predicate": "branch",
      "action": "governance.qualify-continuation",
      "variant": "branch"
    },
    "empty": {
      "operation": "retrieve/reset",
      "predicate": "empty",
      "action": "governance.establish-frame",
      "variant": "default"
    },
    "governed-entry": {
      "operation": "retrieve",
      "predicate": "healthy",
      "action": "governance.continue-governed",
      "variant": "entry"
    },
    "governed-discussion": {
      "operation": "retrieve",
      "predicate": "healthy",
      "action": "governance.continue-governed",
      "variant": "discussion"
    },
    "operate": {
      "operation": "retrieve",
      "predicate": "healthy",
      "action": "governance.continue-operate",
      "variant": "default"
    },
    "direct": {
      "operation": "retrieve",
      "predicate": "healthy",
      "action": "governance.continue-direct",
      "variant": "default"
    },
    "read-only": {
      "operation": "retrieve",
      "predicate": "healthy",
      "action": "governance.continue-read-only",
      "variant": "default"
    },
    "established-governed-entry": {
      "operation": "establish",
      "predicate": "established",
      "action": "governance.after-establishment",
      "variant": "governed-entry"
    },
    "established-governed-discussion": {
      "operation": "establish",
      "predicate": "established",
      "action": "governance.after-establishment",
      "variant": "governed-discussion"
    },
    "established-operate": {
      "operation": "establish",
      "predicate": "established",
      "action": "governance.after-establishment",
      "variant": "operate"
    },
    "established-direct": {
      "operation": "establish",
      "predicate": "established",
      "action": "governance.after-establishment",
      "variant": "direct"
    },
    "established-read-only": {
      "operation": "establish",
      "predicate": "established",
      "action": "governance.after-establishment",
      "variant": "read-only"
    },
    "failure-unchanged": {
      "operation": "retrieve/reset/establish/snapshot",
      "predicate": "failure",
      "action": "governance.recover-result",
      "variant": "unchanged"
    },
    "failure-cleared": {
      "operation": "retrieve/reset/establish/snapshot",
      "predicate": "failure",
      "action": "governance.recover-result",
      "variant": "cleared"
    },
    "failure-established": {
      "operation": "retrieve/reset/establish/snapshot",
      "predicate": "failure",
      "action": "governance.recover-result",
      "variant": "established"
    },
    "failure-uncertain": {
      "operation": "retrieve/reset/establish/snapshot",
      "predicate": "failure",
      "action": "governance.recover-result",
      "variant": "uncertain"
    },
    "failure-incompatible": {
      "operation": "retrieve/reset/establish/snapshot",
      "predicate": "unusable",
      "action": "governance.recover-result",
      "variant": "incompatible"
    }
  },
  "predicates": {
    "unusable": {
      "criteria": "Schema, binding, safe storage or record validation failed; never absent/healthy.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-session.mjs#withWorkingSession"
    },
    "branch": {
      "criteria": "Valid same binding with branch drift, before mode reuse.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-session.mjs#branchContextChanged"
    },
    "empty": {
      "criteria": "Absent or explicitly null state and no drift.",
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#classifyResult"
    },
    "established": {
      "criteria": "Complete submitted state actually persisted.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-confirm.mjs#runWorking"
    },
    "healthy": {
      "criteria": "Validated state, same binding, no branch drift; mode and nullability only.",
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#classifyResult"
    },
    "failure": {
      "criteria": "Actual pre-write or post-write outcome, never inferred from label alone.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-confirm.mjs#runWorking"
    }
  },
  "effectContracts": {
    "retrieve": {
      "preconditions": "Validated binding and safe private storage; actual core comparison.",
      "reads": [
        "record",
        "observation note",
        "core facts",
        "declared sources"
      ],
      "writes": [
        "sole observation note"
      ],
      "fields": "Accepted record/core/generation/provenance unchanged.",
      "noOp": "No accepted-state write, including absent record.",
      "postconditions": "Fresh validated note; selected complete procedure.",
      "failure": "No accepted-state write; note may have been replaced before output failure.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-confirm.mjs#runWorking"
    },
    "reset": {
      "preconditions": "Current binding/branch/generation/source observation; recheck under short lock.",
      "reads": [
        "record",
        "note",
        "core facts",
        "sources"
      ],
      "writes": [
        "accepted record only for nonempty state or branch-core adoption",
        "sole note"
      ],
      "fields": "state:null; generation+1; current core for valid branch adoption.",
      "noOp": "Absent/empty without drift: no record creation/rewrite/generation increment.",
      "postconditions": "Actually empty state and full acquisition.",
      "failure": "Individual record write may succeed before note/output failure; never rollback.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-confirm.mjs#runWorking"
    },
    "establish": {
      "preconditions": "Validated empty-state observation, strict input, current target evidence, entry compatibility and core.",
      "reads": [
        "record",
        "note",
        "target evidence",
        "core facts",
        "sources"
      ],
      "writes": [
        "complete accepted record",
        "sole note"
      ],
      "fields": "Complete validated state/binding/core; next generation.",
      "noOp": "No overwrite of nonempty state.",
      "postconditions": "Persisted state and conditional post-establishment guidance.",
      "failure": "Individual record write may succeed before note/output failure; never replay.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-confirm.mjs#runWorking"
    },
    "snapshot": {
      "preconditions": "Live qualified GOVERNED without branch drift; separate checkpoint authority.",
      "reads": [
        "record"
      ],
      "writes": [
        ".osgk/governed-frame.yaml"
      ],
      "fields": "Historical frame projection only.",
      "noOp": "No session/note replacement.",
      "postconditions": "Actual snapshot path/hash; no staging or commit.",
      "failure": "Report actual snapshot outcome.",
      "handler": ".openspec-kit/lib/agent-action-runtime/snapshot.mjs#writeSnapshot"
    },
    "pure": {
      "preconditions": "Valid sources for catalog; valid supplied data for renderer.",
      "reads": [
        "declared sources or supplied renderer data"
      ],
      "writes": [],
      "fields": "None.",
      "noOp": "No session directory/lock/record/note; no model/daemon/target requirement.",
      "postconditions": "Inspectable declarations or validated rendering.",
      "failure": "Fail closed; no private or project effects.",
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#familyCatalog"
    }
  },
  "profiles": {
    "A": {
      "path": ".openspec-kit/config/agent-actions/procedures/governance-establish-state.md",
      "workingMode": "none",
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding",
        "target.catalog"
      ],
      "factPurpose": "For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.",
      "action": "governance.establish-frame"
    },
    "B": {
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-governed.md",
      "workingMode": "governed",
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "factPurpose": "Current mode and branch/worktree context. Interpret intent and authority from the conversation; stored state grants no permission.",
      "action": "governance.continue-governed"
    },
    "C": {
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-operate.md",
      "workingMode": "operate",
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "factPurpose": "Current mode and branch/worktree context. Interpret intent and authority from the conversation; stored state grants no permission.",
      "action": "governance.continue-operate"
    },
    "D": {
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-direct.md",
      "workingMode": "direct",
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "factPurpose": "Current mode and branch/worktree context. Interpret intent and authority from the conversation; stored state grants no permission.",
      "action": "governance.continue-direct"
    },
    "E": {
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-read-only.md",
      "workingMode": "read-only",
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "factPurpose": "Current mode and branch/worktree context. Interpret intent and authority from the conversation; stored state grants no permission.",
      "action": "governance.continue-read-only"
    }
  }
}
````

Command: `./osgk governance.confirm-frame catalog --action governance.after-establishment` (20265 UTF-8 bytes)

Full stdout:

````text
# Governance family catalog

{
  "family": "governance.confirm-frame",
  "actions": {
    "governance.after-establishment": {
      "purpose": "Qualify initial entry versus current-workflow restoration after actual persistence.",
      "path": ".openspec-kit/config/agent-actions/procedures/governance-after-establishment.md",
      "sections": [
        "Governed entry",
        "Governed discussion",
        "Operate",
        "Direct",
        "Read-only",
        "Placement"
      ],
      "variants": {
        "governed-entry": [
          "Governed entry"
        ],
        "governed-discussion": [
          "Governed discussion"
        ],
        "operate": [
          "Operate"
        ],
        "direct": [
          "Direct"
        ],
        "read-only": [
          "Read-only"
        ]
      },
      "inputs": {
        "state": {
          "type": "validated-working-state-or-null",
          "provenance": "validated result"
        },
        "placement": {
          "type": "string",
          "provenance": "actual placement result"
        },
        "workflow": {
          "type": "agent-context",
          "provenance": "owning workflow evidence; never caller input"
        },
        "entrySkill": {
          "type": "safe-skill-path-or-null",
          "provenance": "validated route metadata"
        }
      },
      "rules": [
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "anchor": "determine-the-current-working-mode-and-governed-frame",
          "delivery": "reference"
        },
        {
          "path": ".openspec-kit/standards/workflow-rules.md",
          "anchor": "continue-or-stop",
          "delivery": "reference"
        }
      ],
      "visibleFacts": [],
      "mechanicalFacts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "outgoing": [
        {
          "condition": "Genuine initial or new governed non-null entry",
          "destination": "selected-entry-skill"
        },
        {
          "condition": "Same continuing work restored",
          "destination": "current-workflow-or-discussion"
        },
        {
          "condition": "Null entry",
          "destination": "target-discussion-only"
        },
        {
          "condition": "Material boundary, contradiction or materially uncertain applicability",
          "destination": "governance.qualify-continuation"
        }
      ],
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderFamilyAction",
      "boundary": "No permission follows from action selection; stop dependent effects for unresolved meaning.",
      "source": "## Governed entry\n\nGOVERNED covers capability/protected-meaning work on this target and its related planning, discussion, inspection, review and operations. The established state grants no action permission. Apply current restrictions and any placement limitation before effects.\n\nDetermine the applicable branch from authentic conversation and workflow-owned evidence:\n\n- For genuinely initial/new governed work, read the selected entry skill and follow its admission checks using the current request and confirmed target/entry.\n- For the same continuing governed work restored after a temporary clear, resume its applicable current workflow/gate. Do not restart the recorded entry merely because it remains recorded.\n- If current workflow position is materially uncertain, reconstruct it from workflow records, predecessor results and current direction. Stop affected effects if it cannot be established safely.\n\nThe receiving workflow owns readiness, exact scope, permissions, records, checkpoints and subsequent handoffs. Requalify the frame only for a concrete contradiction affecting it. authorizedEntry is entry authority, not current workflow position.\n\n## Governed discussion\n\nThis is governed target discussion/inspection, not standalone READ-ONLY and not admission to a lifecycle workflow. Continue only the requested target discussion/inspection. Apply current restrictions; no mutation or workflow-entry permission follows from this null entry.\n\nA later request for lifecycle entry is qualified separately. Do not infer it from the target, branch, an earlier revoked grant or this result.\n\n## Operate\n\nUse established project capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Follow the capability's applicable project procedures, permissions and safety rules. Stored mode grants no effect permission; apply restrictions and revocations immediately.\n\nChanging capability behavior, contract or protected meaning is not ordinary operation. Before such effects, use the qualification action to determine the appropriate mode. Otherwise perform the requested accepted operation.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n\n## Direct\n\nDIRECT is capability/protected-meaning work outside governed lifecycle workflows through concrete user direction and approval. Related discussion and inspection may remain DIRECT. Stored mode grants no action scope.\n\nAct only within concrete approved scope; clear exact current direction may already provide approval. Apply restrictions and revocations immediately. Material added scope needs the applicable approval without automatically resetting DIRECT. For new protected implications, explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.\n\nPreserve placement, overlap, security, publication and artifact-owner safeguards. DIRECT does not imply governed planning, review, acceptance or completion. Keep scope evidence with its proper conversation/workflow owner, not a new frame or override ledger.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n\n## Read-only\n\nComplete the requested standalone information/inspection using permitted retrieval, without mutation or operational effects. Apply restrictions immediately. This mode is outside ongoing GOVERNED, OPERATE or DIRECT work; questions about such work retain that active context.\n\nIf the request requires effects or belongs to active work, use the qualification action before dependent work. Stored state grants no additional permission.\n\nQualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md\n\n## Placement\n\nPlacement restriction: {{placement}}.\nDo not perform lifecycle mutation in this placement. Follow only the already qualified placement/handoff route. The established frame does not waive that restriction.\n",
      "incoming": [
        {
          "name": "established-governed-entry",
          "operation": "establish",
          "predicate": "established",
          "action": "governance.after-establishment",
          "variant": "governed-entry"
        },
        {
          "name": "established-governed-discussion",
          "operation": "establish",
          "predicate": "established",
          "action": "governance.after-establishment",
          "variant": "governed-discussion"
        },
        {
          "name": "established-operate",
          "operation": "establish",
          "predicate": "established",
          "action": "governance.after-establishment",
          "variant": "operate"
        },
        {
          "name": "established-direct",
          "operation": "establish",
          "predicate": "established",
          "action": "governance.after-establishment",
          "variant": "direct"
        },
        {
          "name": "established-read-only",
          "operation": "establish",
          "predicate": "established",
          "action": "governance.after-establishment",
          "variant": "read-only"
        }
      ],
      "incomingActions": []
    }
  },
  "operations": {
    "retrieve": {
      "options": [],
      "effects": [
        "session-read",
        "observation-note-write"
      ],
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "effectContract": "retrieve"
    },
    "reset": {
      "options": [],
      "effects": [
        "session-read",
        "session-compare-and-swap",
        "observation-note-write"
      ],
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding",
        "target.catalog"
      ],
      "effectContract": "reset"
    },
    "establish": {
      "options": [
        "--state"
      ],
      "effects": [
        "session-read",
        "session-compare-and-swap",
        "observation-note-write"
      ],
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "effectContract": "establish"
    },
    "snapshot": {
      "options": [],
      "effects": [
        "session-read",
        "checkpoint-projection-write"
      ],
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "effectContract": "snapshot"
    },
    "render-header": {
      "options": [
        "--result"
      ],
      "effects": [],
      "facts": [],
      "effectContract": "pure"
    },
    "render-footer": {
      "options": [
        "--frame",
        "--disposition"
      ],
      "effects": [],
      "facts": [],
      "effectContract": "pure"
    },
    "catalog": {
      "options": [
        "--action"
      ],
      "effects": [],
      "facts": [],
      "effectContract": "pure"
    }
  },
  "routes": {
    "branch": {
      "operation": "retrieve",
      "predicate": "branch",
      "action": "governance.qualify-continuation",
      "variant": "branch"
    },
    "empty": {
      "operation": "retrieve/reset",
      "predicate": "empty",
      "action": "governance.establish-frame",
      "variant": "default"
    },
    "governed-entry": {
      "operation": "retrieve",
      "predicate": "healthy",
      "action": "governance.continue-governed",
      "variant": "entry"
    },
    "governed-discussion": {
      "operation": "retrieve",
      "predicate": "healthy",
      "action": "governance.continue-governed",
      "variant": "discussion"
    },
    "operate": {
      "operation": "retrieve",
      "predicate": "healthy",
      "action": "governance.continue-operate",
      "variant": "default"
    },
    "direct": {
      "operation": "retrieve",
      "predicate": "healthy",
      "action": "governance.continue-direct",
      "variant": "default"
    },
    "read-only": {
      "operation": "retrieve",
      "predicate": "healthy",
      "action": "governance.continue-read-only",
      "variant": "default"
    },
    "established-governed-entry": {
      "operation": "establish",
      "predicate": "established",
      "action": "governance.after-establishment",
      "variant": "governed-entry"
    },
    "established-governed-discussion": {
      "operation": "establish",
      "predicate": "established",
      "action": "governance.after-establishment",
      "variant": "governed-discussion"
    },
    "established-operate": {
      "operation": "establish",
      "predicate": "established",
      "action": "governance.after-establishment",
      "variant": "operate"
    },
    "established-direct": {
      "operation": "establish",
      "predicate": "established",
      "action": "governance.after-establishment",
      "variant": "direct"
    },
    "established-read-only": {
      "operation": "establish",
      "predicate": "established",
      "action": "governance.after-establishment",
      "variant": "read-only"
    },
    "failure-unchanged": {
      "operation": "retrieve/reset/establish/snapshot",
      "predicate": "failure",
      "action": "governance.recover-result",
      "variant": "unchanged"
    },
    "failure-cleared": {
      "operation": "retrieve/reset/establish/snapshot",
      "predicate": "failure",
      "action": "governance.recover-result",
      "variant": "cleared"
    },
    "failure-established": {
      "operation": "retrieve/reset/establish/snapshot",
      "predicate": "failure",
      "action": "governance.recover-result",
      "variant": "established"
    },
    "failure-uncertain": {
      "operation": "retrieve/reset/establish/snapshot",
      "predicate": "failure",
      "action": "governance.recover-result",
      "variant": "uncertain"
    },
    "failure-incompatible": {
      "operation": "retrieve/reset/establish/snapshot",
      "predicate": "unusable",
      "action": "governance.recover-result",
      "variant": "incompatible"
    }
  },
  "predicates": {
    "unusable": {
      "criteria": "Schema, binding, safe storage or record validation failed; never absent/healthy.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-session.mjs#withWorkingSession"
    },
    "branch": {
      "criteria": "Valid same binding with branch drift, before mode reuse.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-session.mjs#branchContextChanged"
    },
    "empty": {
      "criteria": "Absent or explicitly null state and no drift.",
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#classifyResult"
    },
    "established": {
      "criteria": "Complete submitted state actually persisted.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-confirm.mjs#runWorking"
    },
    "healthy": {
      "criteria": "Validated state, same binding, no branch drift; mode and nullability only.",
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#classifyResult"
    },
    "failure": {
      "criteria": "Actual pre-write or post-write outcome, never inferred from label alone.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-confirm.mjs#runWorking"
    }
  },
  "effectContracts": {
    "retrieve": {
      "preconditions": "Validated binding and safe private storage; actual core comparison.",
      "reads": [
        "record",
        "observation note",
        "core facts",
        "declared sources"
      ],
      "writes": [
        "sole observation note"
      ],
      "fields": "Accepted record/core/generation/provenance unchanged.",
      "noOp": "No accepted-state write, including absent record.",
      "postconditions": "Fresh validated note; selected complete procedure.",
      "failure": "No accepted-state write; note may have been replaced before output failure.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-confirm.mjs#runWorking"
    },
    "reset": {
      "preconditions": "Current binding/branch/generation/source observation; recheck under short lock.",
      "reads": [
        "record",
        "note",
        "core facts",
        "sources"
      ],
      "writes": [
        "accepted record only for nonempty state or branch-core adoption",
        "sole note"
      ],
      "fields": "state:null; generation+1; current core for valid branch adoption.",
      "noOp": "Absent/empty without drift: no record creation/rewrite/generation increment.",
      "postconditions": "Actually empty state and full acquisition.",
      "failure": "Individual record write may succeed before note/output failure; never rollback.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-confirm.mjs#runWorking"
    },
    "establish": {
      "preconditions": "Validated empty-state observation, strict input, current target evidence, entry compatibility and core.",
      "reads": [
        "record",
        "note",
        "target evidence",
        "core facts",
        "sources"
      ],
      "writes": [
        "complete accepted record",
        "sole note"
      ],
      "fields": "Complete validated state/binding/core; next generation.",
      "noOp": "No overwrite of nonempty state.",
      "postconditions": "Persisted state and conditional post-establishment guidance.",
      "failure": "Individual record write may succeed before note/output failure; never replay.",
      "handler": ".openspec-kit/lib/agent-action-runtime/working-confirm.mjs#runWorking"
    },
    "snapshot": {
      "preconditions": "Live qualified GOVERNED without branch drift; separate checkpoint authority.",
      "reads": [
        "record"
      ],
      "writes": [
        ".osgk/governed-frame.yaml"
      ],
      "fields": "Historical frame projection only.",
      "noOp": "No session/note replacement.",
      "postconditions": "Actual snapshot path/hash; no staging or commit.",
      "failure": "Report actual snapshot outcome.",
      "handler": ".openspec-kit/lib/agent-action-runtime/snapshot.mjs#writeSnapshot"
    },
    "pure": {
      "preconditions": "Valid sources for catalog; valid supplied data for renderer.",
      "reads": [
        "declared sources or supplied renderer data"
      ],
      "writes": [],
      "fields": "None.",
      "noOp": "No session directory/lock/record/note; no model/daemon/target requirement.",
      "postconditions": "Inspectable declarations or validated rendering.",
      "failure": "Fail closed; no private or project effects.",
      "handler": ".openspec-kit/lib/agent-action-runtime/governance-family.mjs#familyCatalog"
    }
  },
  "profiles": {
    "A": {
      "path": ".openspec-kit/config/agent-actions/procedures/governance-establish-state.md",
      "workingMode": "none",
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding",
        "target.catalog"
      ],
      "factPurpose": "For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.",
      "action": "governance.establish-frame"
    },
    "B": {
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-governed.md",
      "workingMode": "governed",
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "factPurpose": "Current mode and branch/worktree context. Interpret intent and authority from the conversation; stored state grants no permission.",
      "action": "governance.continue-governed"
    },
    "C": {
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-operate.md",
      "workingMode": "operate",
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "factPurpose": "Current mode and branch/worktree context. Interpret intent and authority from the conversation; stored state grants no permission.",
      "action": "governance.continue-operate"
    },
    "D": {
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-direct.md",
      "workingMode": "direct",
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "factPurpose": "Current mode and branch/worktree context. Interpret intent and authority from the conversation; stored state grants no permission.",
      "action": "governance.continue-direct"
    },
    "E": {
      "path": ".openspec-kit/config/agent-actions/procedures/governance-confirm-read-only.md",
      "workingMode": "read-only",
      "facts": [
        "repository.identity",
        "worktree.identity",
        "git.branch",
        "runtime.codex-paseo",
        "session.binding"
      ],
      "factPurpose": "Current mode and branch/worktree context. Interpret intent and authority from the conversation; stored state grants no permission.",
      "action": "governance.continue-read-only"
    }
  }
}
````

## Qualitative inspection and limits

Healthy outputs retain selected mode meaning, authentic-message assessment, immediate restrictions and the real fuller-qualification locator. GOVERNED entry and null discussion differ; entry is not progress. OPERATE rejects behavior/contract departure as an ordinary operation. DIRECT distinguishes scope from mode and keeps the informed protected-change cue. READ-ONLY keeps standalone/effect/active-work boundaries. Branch output requires clear before acquisition; establishment conditionally resumes the current workflow after same-work restoration. Recovery sources and every catalog variant remain inspectable. No generic completion/reminder is appended. Every recurring healthy paragraph carries a current-turn decision or boundary.

These are producer qualitative judgments over complete actual outputs, separate from fixture assertions. Authored inferred/rejected/restored scenarios are illustrations only. The actual later-workflow restoration claim S6 and other changed semantic claims remain open until separately authorized authentic observations.
