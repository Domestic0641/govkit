# Mechanical parity: exact received content

Synthetic native fixture execution, not a live agent transcript. No model/provider request. Inputs are deliberately synthetic; no authentic permission or private reasoning is claimed. No redactions. Same native session and ancestry baseline for both transports in each pair. Complete raw structured records are in `after.json`.

## fresh

Baseline leaf: `d60a1f3f`; native session: `01a114af-803f-70eb-ac8d-55ef158e8a5e`.

### Actual manual tool call

```sh
./osgk governance.confirm-frame
```

### Actual manual tool result

````text
## Command result

- **Working mode:** not established
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

## Selected action

governance.establish-frame

## Agent instructions

**Establish or update the working state**

Use this procedure when starting work or when the user's intended mode, target or entry has changed. Keep the prior determination as context while resolving the proposed update.

If the intended mode, target, entry or required permission is unclear, ask the user and pause work that depends on the answer. You may inspect only what is needed to resolve the choice; do not edit or dispatch dependent work in parallel. End a real unfinished Governance question with exactly one unquoted line outside a code block: `Governance clarification: <specific question>?` The marker declares unfinished confirmation, not a lifecycle question or acceptance gate.

The qualified Pi integration reconstructs that exact completed assistant question from native ancestry and visibly consumes it before allowing one owner message to continue without new preparation. The model decides whether the message answers the question or supersedes it. Approval authorizes only the proposed step; rejection grants none. If the answer remains unclear, ask a new explicit question with a new native identity. Failure or interruption without a new completed question cannot revive the old one. Missing, consumed, ended, superseded or unverifiable questions get normal preparation. Apply stops, reduced scope and withdrawn permission immediately, even if session recording is unavailable.

1. Read the user's latest message in conversation context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the rules below. For GOVERNED, continue with steps 3 and 4. For READ-ONLY, OPERATE or DIRECT, skip to step 5.
3. For GOVERNED, identify the user's intended roadmap, change or improvement. Look for matching existing targets in Facts → `target.catalog`. If none matches, or the user wants a new target, propose a new one and ask them to confirm unless their direction already identifies and authorizes it. Resolve ambiguous names. If the supplied target list is incomplete, check the relevant target location before concluding no matching target exists. Read target records only when needed to identify the intended target or its compatible entry.
4. Identify the workflow the user has authorized using the Entry routes table. Record the applicable direction in `authority.provenance`, including any additional user approval for the mode, target or entry. The receiving workflow checks its own readiness and placement.
5. Follow [Working-mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval) below to determine whether approval is needed.
6. Append any additional user approval to the GOVERNED provenance, then submit the complete determination to `./osgk governance.confirm-frame establish --state -`. For GOVERNED, supply the target, authorized entry and provenance. For other modes, supply only `workingMode`.
7. Read the result and follow the returned after-validation instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat the submission.

Example semantic input for authorized governed work:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":"osgk-change-initiate","provenance":["User requested: Plan a new change named foo."]}}}
```

For standalone information, use `{"workingMode":"read-only"}`. OPERATE and DIRECT use the same shape with their selected mode. The CLI supplies schema identities.

For non-governed modes, omit `frame` entirely. These are complete semantic inputs:

```json
{"workingMode":"operate"}
```

```json
{"workingMode":"direct"}
```

```json
{"workingMode":"read-only"}
```


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.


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
`target.catalog`, as identifiers grouped under Changes, Bugs, Features and
Roadmaps. An own-branch label appears only when that target is absent from the
default branch and present on its own branch. Local and already-fetched trees
are inspected without fetching. Titles, full locations and archive conflicts
remain in structured audit evidence, not the ordinary list. Archived rows,
including stale branch copies, are omitted. Inspect the list before a narrow
selected-target read; unknown remote-only targets are not enumerated. Listing
is not admission: named-target archive checks remain enforced. Missing default
presence or incomplete sources cannot establish absence.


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

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

#### Changes

- confirm-governed-frame
- target-a

#### Bugs

None found.

#### Features

- opportunity

#### Roadmaps

- strategy

Coverage: local and fetched branches; no fetch. Archive checks apply when selecting a target. Default-branch presence unavailable; branch labels omitted.

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.
````

### Internal injected context — not an agent reply

````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** not established
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.establish-frame

## Agent instructions

**Establish or update the working state**

Use this procedure when starting work or when the user's intended mode, target or entry has changed. Keep the prior determination as context while resolving the proposed update.

If the intended mode, target, entry or required permission is unclear, ask the user and pause work that depends on the answer. You may inspect only what is needed to resolve the choice; do not edit or dispatch dependent work in parallel. End a real unfinished Governance question with exactly one unquoted line outside a code block: `Governance clarification: <specific question>?` The marker declares unfinished confirmation, not a lifecycle question or acceptance gate.

The qualified Pi integration reconstructs that exact completed assistant question from native ancestry and visibly consumes it before allowing one owner message to continue without new preparation. The model decides whether the message answers the question or supersedes it. Approval authorizes only the proposed step; rejection grants none. If the answer remains unclear, ask a new explicit question with a new native identity. Failure or interruption without a new completed question cannot revive the old one. Missing, consumed, ended, superseded or unverifiable questions get normal preparation. Apply stops, reduced scope and withdrawn permission immediately, even if session recording is unavailable.

1. Read the user's latest message in conversation context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the rules below. For GOVERNED, continue with steps 3 and 4. For READ-ONLY, OPERATE or DIRECT, skip to step 5.
3. For GOVERNED, identify the user's intended roadmap, change or improvement. Look for matching existing targets in Facts → `target.catalog`. If none matches, or the user wants a new target, propose a new one and ask them to confirm unless their direction already identifies and authorizes it. Resolve ambiguous names. If the supplied target list is incomplete, check the relevant target location before concluding no matching target exists. Read target records only when needed to identify the intended target or its compatible entry.
4. Identify the workflow the user has authorized using the Entry routes table. Record the applicable direction in `authority.provenance`, including any additional user approval for the mode, target or entry. The receiving workflow checks its own readiness and placement.
5. Follow [Working-mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval) below to determine whether approval is needed.
6. Append any additional user approval to the GOVERNED provenance, then submit the complete determination to `./osgk governance.confirm-frame establish --state -`. For GOVERNED, supply the target, authorized entry and provenance. For other modes, supply only `workingMode`.
7. Read the result and follow the returned after-validation instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat the submission.

Example semantic input for authorized governed work:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":"osgk-change-initiate","provenance":["User requested: Plan a new change named foo."]}}}
```

For standalone information, use `{"workingMode":"read-only"}`. OPERATE and DIRECT use the same shape with their selected mode. The CLI supplies schema identities.

For non-governed modes, omit `frame` entirely. These are complete semantic inputs:

```json
{"workingMode":"operate"}
```

```json
{"workingMode":"direct"}
```

```json
{"workingMode":"read-only"}
```


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.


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
`target.catalog`, as identifiers grouped under Changes, Bugs, Features and
Roadmaps. An own-branch label appears only when that target is absent from the
default branch and present on its own branch. Local and already-fetched trees
are inspected without fetching. Titles, full locations and archive conflicts
remain in structured audit evidence, not the ordinary list. Archived rows,
including stale branch copies, are omitted. Inspect the list before a narrow
selected-target read; unknown remote-only targets are not enumerated. Listing
is not admission: named-target archive checks remain enforced. Missing default
presence or incomplete sources cannot establish absence.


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

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Governed target candidates (`target.catalog`)

#### Changes

- confirm-governed-frame
- target-a

#### Bugs

None found.

#### Features

- opportunity

#### Roadmaps

- strategy

Coverage: local and fetched branches; no fetch. Archive checks apply when selecting a target. Default-branch presence unavailable; branch labels omitted.

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.
````

### Enumerated transport metadata differences

```json
{
  "recordingLines": [
    "History recorded: true. Entry visible in native memory; Pi may defer disk persistence.",
    "History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability."
  ],
  "nativeOrigin": [
    {
      "sessionId": "01a114af-803f-70eb-ac8d-55ef158e8a5e",
      "toolCallId": "native-fixture-call-2",
      "resultRef": {
        "toolCallId": "native-fixture-call-2"
      }
    },
    {
      "sessionId": "01a114af-803f-70eb-ac8d-55ef158e8a5e",
      "origin": "pre-model",
      "deliveryId": "8690d5da-512c-47ff-98d9-d96c463c514c"
    }
  ],
  "invocationIdentity": "invocationId and creation timestamps",
  "observationTimes": "observedAt differs; definition and value hashes equal",
  "receipt": "injection alone records a bounded request-projection receipt"
}
```

## governed

Baseline leaf: `0e459a58`; native session: `01a114af-81e1-7e4f-afb0-5a3f2db8f73a`.

### Actual manual tool call

```sh
./osgk governance.confirm-frame
```

### Actual manual tool result

````text
## Command result

- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-execute
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

## Selected action

governance.continue-governed

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and resolve the change using the supplied submission contract and transition/entry rules, then submit the complete authorized determination directly.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Internal injected context — not an agent reply

````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** GOVERNED
- **Target:** change / confirm-governed-frame
- **Authorized entry:** osgk-change-execute
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-governed

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and resolve the change using the supplied submission contract and transition/entry rules, then submit the complete authorized determination directly.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Enumerated transport metadata differences

```json
{
  "recordingLines": [
    "History recorded: true. Entry visible in native memory; Pi may defer disk persistence.",
    "History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability."
  ],
  "nativeOrigin": [
    {
      "sessionId": "01a114af-81e1-7e4f-afb0-5a3f2db8f73a",
      "toolCallId": "native-fixture-call-5",
      "resultRef": {
        "toolCallId": "native-fixture-call-5"
      }
    },
    {
      "sessionId": "01a114af-81e1-7e4f-afb0-5a3f2db8f73a",
      "origin": "pre-model",
      "deliveryId": "f0e76e16-07d4-435e-a265-dedc0fe879cb"
    }
  ],
  "invocationIdentity": "invocationId and creation timestamps",
  "observationTimes": "observedAt differs; definition and value hashes equal",
  "receipt": "injection alone records a bounded request-projection receipt"
}
```

## operate

Baseline leaf: `fff4dd46`; native session: `01a114af-83ee-7dae-9682-74bb5e91a881`.

### Actual manual tool call

```sh
./osgk governance.confirm-frame
```

### Actual manual tool result

````text
## Command result

- **Working mode:** OPERATE
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

## Selected action

governance.continue-operate

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If the request would change capability behavior, its contract or protected meaning, or the intended mode is unclear or needs to change, stop affected work and resolve and directly submit the complete authorized determination.

Otherwise ensure the requested operation and scope have explicit user direction or approval. Use sufficient approval already given; ask only if the scope or permission is missing or unclear. Then continue performing the accepted-purpose operation under the applicable project procedures and safeguards.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Internal injected context — not an agent reply

````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** OPERATE
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-operate

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If the request would change capability behavior, its contract or protected meaning, or the intended mode is unclear or needs to change, stop affected work and resolve and directly submit the complete authorized determination.

Otherwise ensure the requested operation and scope have explicit user direction or approval. Use sufficient approval already given; ask only if the scope or permission is missing or unclear. Then continue performing the accepted-purpose operation under the applicable project procedures and safeguards.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Enumerated transport metadata differences

```json
{
  "recordingLines": [
    "History recorded: true. Entry visible in native memory; Pi may defer disk persistence.",
    "History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability."
  ],
  "nativeOrigin": [
    {
      "sessionId": "01a114af-83ee-7dae-9682-74bb5e91a881",
      "toolCallId": "native-fixture-call-8",
      "resultRef": {
        "toolCallId": "native-fixture-call-8"
      }
    },
    {
      "sessionId": "01a114af-83ee-7dae-9682-74bb5e91a881",
      "origin": "pre-model",
      "deliveryId": "57bcf177-0d89-4eb4-ae31-7b34b5e6e79a"
    }
  ],
  "invocationIdentity": "invocationId and creation timestamps",
  "observationTimes": "observedAt differs; definition and value hashes equal",
  "receipt": "injection alone records a bounded request-projection receipt"
}
```

## direct

Baseline leaf: `c38b9b1f`; native session: `01a114af-85b4-7ab1-8373-be67a63fbd54`.

### Actual manual tool call

```sh
./osgk governance.confirm-frame
```

### Actual manual tool result

````text
## Command result

- **Working mode:** DIRECT
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

## Selected action

governance.continue-direct

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If the intended mode is unclear or another mode is needed, stop affected work and resolve and directly submit the complete authorized determination.

Otherwise ensure the actual action scope has explicit user direction or approval. Use sufficient approval already given; ask only if it is missing or unclear. For added scope with new protected implications, follow [Working-mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval) before acting. A scope change alone does not require changing the recorded mode.

Continue the approved work under the applicable placement, overlap, security, publication and artifact-owner safeguards. Stored mode grants no permission.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Internal injected context — not an agent reply

````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** DIRECT
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-direct

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If the intended mode is unclear or another mode is needed, stop affected work and resolve and directly submit the complete authorized determination.

Otherwise ensure the actual action scope has explicit user direction or approval. Use sufficient approval already given; ask only if it is missing or unclear. For added scope with new protected implications, follow [Working-mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval) before acting. A scope change alone does not require changing the recorded mode.

Continue the approved work under the applicable placement, overlap, security, publication and artifact-owner safeguards. Stored mode grants no permission.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Enumerated transport metadata differences

```json
{
  "recordingLines": [
    "History recorded: true. Entry visible in native memory; Pi may defer disk persistence.",
    "History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability."
  ],
  "nativeOrigin": [
    {
      "sessionId": "01a114af-85b4-7ab1-8373-be67a63fbd54",
      "toolCallId": "native-fixture-call-11",
      "resultRef": {
        "toolCallId": "native-fixture-call-11"
      }
    },
    {
      "sessionId": "01a114af-85b4-7ab1-8373-be67a63fbd54",
      "origin": "pre-model",
      "deliveryId": "7f1aedc2-1f3f-4078-a0b8-d40277d986a1"
    }
  ],
  "invocationIdentity": "invocationId and creation timestamps",
  "observationTimes": "observedAt differs; definition and value hashes equal",
  "receipt": "injection alone records a bounded request-projection receipt"
}
```

## read-only

Baseline leaf: `29dd40fb`; native session: `01a114af-877b-7160-b73e-d6c3f46c7ab5`.

### Actual manual tool call

```sh
./osgk governance.confirm-frame
```

### Actual manual tool result

````text
## Command result

- **Working mode:** READ-ONLY
History recorded: true. Entry visible in native memory; Pi may defer disk persistence.

## Selected action

governance.continue-read-only

## Agent instructions

Read the user's latest message in context and obey stops and limits immediately. If the intended mode is unclear, or the user now directs governed work or another activity requiring effects, resolve and directly submit the complete authorized determination before that work. Reuse relevant understanding from the discussion. Questions during already authorized GOVERNED, OPERATE or DIRECT work retain that active mode.

Otherwise continue the answer or inspection using permitted retrieval. A different standalone topic needs no mode change.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Internal injected context — not an agent reply

````text
Automatic pre-model Governance context (not a tool invocation).

## Command result

- **Working mode:** READ-ONLY
History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.

## Selected action

governance.continue-read-only

## Agent instructions

Read the user's latest message in context and obey stops and limits immediately. If the intended mode is unclear, or the user now directs governed work or another activity requiring effects, resolve and directly submit the complete authorized determination before that work. Reuse relevant understanding from the discussion. Questions during already authorized GOVERNED, OPERATE or DIRECT work retain that active mode.

Otherwise continue the answer or inspection using permitted retrieval. A different standalone topic needs no mode change.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


## Confirmation submission contract

Follow this result before dependent work. On a healthy continuation, decide
applicability from the current owner message without retrieving confirmation again.

For a fresh or changed mode, target or entry, submit complete state directly:

```sh
printf '%s' '<complete JSON>' | ./osgk governance.confirm-frame establish --state -
```

`--state` accepts a filename or `-` for stdin, never inline JSON. No retrieval
for syntax is required. Non-governed input is `{"workingMode":"operate|direct|read-only"}`
(choose one mode). GOVERNED input is:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change|roadmap|improvement","identity":"<id>"},"authority":{"authorizedEntry":"<compatible workflow>","provenance":["<authentic owner direction>"]}}}
```

Choose one target kind and a compatible workflow. Check the supplied transition
rules and [entry routes](../../../../standards/governed-routing.md#entry-routes)
for a genuine change; receiving workflow admission stays independent.

If confirmation needs an owner answer, end with exactly one unquoted line:
`Governance clarification: <specific question>?` This declares unfinished
confirmation, not lifecycle readiness. See [the establishment procedure](establish-frame.md) for the exact marker's
completion, consumption and single-use rules.

Referenced rules:
- [determine the current working mode and governed frame](../../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
````

### Enumerated transport metadata differences

```json
{
  "recordingLines": [
    "History recorded: true. Entry visible in native memory; Pi may defer disk persistence.",
    "History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability."
  ],
  "nativeOrigin": [
    {
      "sessionId": "01a114af-877b-7160-b73e-d6c3f46c7ab5",
      "toolCallId": "native-fixture-call-14",
      "resultRef": {
        "toolCallId": "native-fixture-call-14"
      }
    },
    {
      "sessionId": "01a114af-877b-7160-b73e-d6c3f46c7ab5",
      "origin": "pre-model",
      "deliveryId": "aae25a93-2c97-4507-9367-c970705edf53"
    }
  ],
  "invocationIdentity": "invocationId and creation timestamps",
  "observationTimes": "observedAt differs; definition and value hashes equal",
  "receipt": "injection alone records a bounded request-projection receipt"
}
```
