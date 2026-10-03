# Agent journey: actions in representative sequences


Review how the eight Governance actions fit together before authorizing live tests. Three representative sequences show initial selection, everyday continuation, a change of mode or authority, branch reassessment and recovery. Commands and CLI output were actually run; every human and agent response is an authored example. Large reset/acquisition repetitions link to their complete exact JSON output; the initial acquisition and all distinct compact continuation, handoff and recovery outputs are displayed in full.


Runtime source: `6850150e761b6b9eb3fda5f904444f136c2d7e6a`. Capture time: `2026-10-03T19:19:32.492Z`. Fixture: `/tmp/osgk-family-journey-qvsBun`, commit `30f5ae35ffae41ed0d0cc83c3e10548bea8eee2c`. The fixture was disposed after capture. [Paired JSON](current-agent-journeys.capture.json) retains every exact command, input, stdout/stderr, exit status, byte count and hash, including setup and the previous 25 scenarios. Source hashes and the document hash are in that JSON. Earlier document/capture bytes remain recoverable at `6850150e761b6b9eb3fda5f904444f136c2d7e6a`.


Each sequence has its own synthetic fixture session. The underlying captured calls are subprocess invocations: the executable/argv/stdin records below are exact, rather than invented observations of a live agent tool. The realistic agent and human lines explain when those calls would occur. No autonomous subject, authentic approval, lifecycle handoff or live semantic test occurred. Fixture session identities are test clients, never a production recovery technique.


## The eight actions


| Action | Selected by | Decision or instruction | Accepted-state effect |
| --- | --- | --- | --- |
| `governance.establish-frame` | Empty-state retrieval/reset | Acquire mode, target and applicable entry | None until explicit establishment |
| `governance.continue-governed` | Healthy GOVERNED; entry/discussion variant | Check authentic direction against current target and workflow | None |
| `governance.continue-operate` | Healthy OPERATE | Stay within accepted-purpose use | None |
| `governance.continue-direct` | Healthy DIRECT | Stay within exact approved scope; qualify added protected implications | None |
| `governance.continue-read-only` | Healthy READ-ONLY | Check standalone, effect-free applicability | None |
| `governance.qualify-continuation` | Semantic boundary or branch drift | Resolve the affected decision; clear first for genuine mode/target reassessment | None until guarded reset/establish |
| `governance.after-establishment` | Successful establishment | Continue under the selected mode and independent receiving gate | State already persisted |
| `governance.recover-result` | Failure, including partial success | Report known outcome and follow source-owned recovery | Reflects actual preceding operation |


The command owns mechanical reads/writes; the selected action owns model instructions. Ordinary successful retrieval replaces the one private observation note, without accepted-state/frame/provenance/project writes. Catalog inspection has no session effects. `authorizedEntry` records entry authority; it is not current workflow position.


## Sequence 1 — standalone explanation → governed capture → discussion only


**Human (authored):** Explain the export-format options. Do not change files or run exports.


**Captured call S26/call 1** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame"
  ],
  "stdin": null
}
```


Full stdout (14,344 UTF-8 bytes):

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
/tmp/osgk-family-journey-qvsBun
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
/tmp/osgk-family-journey-qvsBun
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


**Agent (authored):** This is a standalone, effect-free question. I’ll establish READ-ONLY, then inspect the existing export contract to answer it.


**Captured call S26/call 2** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "establish",
    "--state",
    "-"
  ],
  "stdin": "{\"workingMode\":\"read-only\"}"
}
```


Full stdout (632 UTF-8 bytes):

````text
Current governance state established.
Working mode: READ-ONLY

Action: governance.after-establishment

Complete the requested standalone information/inspection using permitted retrieval, without mutation or operational effects. Apply restrictions immediately. This mode is outside ongoing GOVERNED, OPERATE or DIRECT work; questions about such work retain that active context.

If the request requires effects or belongs to active work, use the qualification action before dependent work. Stored state grants no additional permission.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````


**Human (authored):** Investigate and capture the export-format opportunity; do not implement it.


**Captured call S26/call 3** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame"
  ],
  "stdin": null
}
```


Full stdout (861 UTF-8 bytes):

````text
Working mode: READ-ONLY

Action: governance.continue-read-only

READ-ONLY is standalone information/inspection without mutation or operational effects, outside ongoing GOVERNED, OPERATE or DIRECT work. Questions about such work retain its active mode. Different standalone topics may remain READ-ONLY.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored state grants no action permission. If another mode is requested, effects are needed, the request belongs to active work, or a contradiction or uncertainty makes applicability unreliable, stop affected work and read the qualification procedure below. Do not guess.

Otherwise complete the standalone answer/inspection using permitted retrieval.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````


**Agent (authored):** Capturing an improvement is governed work. I’ll qualify that change, clear the old state, and use your exact direction to establish the export-format Improvement Capture entry.


The semantic-boundary route requires reading the qualification procedure; there is no invented `qualify` CLI operation. The following source read was captured separately in the same fixture and is placed here where the agent would need it.


```json
{
  "executable": "cat",
  "argv": [
    ".openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md"
  ],
  "stdin": null
}
```


Full stdout (5,117 UTF-8 bytes):

````text
## Common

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


**Captured call S26/call 4** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "reset"
  ],
  "stdin": null
}
```


Full stdout: [capture JSON](current-agent-journeys.capture.json), S26/call 4, field `stdout` (14,375 UTF-8 bytes).


**Captured call S26/call 5** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "establish",
    "--state",
    "-"
  ],
  "stdin": "{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"improvement\",\"identity\":\"export-format\"},\"authority\":{\"authorizedEntry\":\"osgk-improvement-capture\",\"provenance\":[\"User requested: Investigate and capture the export-format opportunity; do not implement it.\"]}}}"
}
```


Full stdout (1,507 UTF-8 bytes):

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: User requested: Investigate and capture the export-format opportunity; do not implement it.
Selected entry skill: .agents/skills/osgk-improvement-capture/SKILL.md


Action: governance.after-establishment

GOVERNED covers capability/protected-meaning work on this target and its related planning, discussion, inspection, review and operations. The established state grants no action permission. Apply current restrictions and any placement limitation before effects.

Determine the applicable branch from authentic conversation and workflow-owned evidence:

- For genuinely initial/new governed work, read the selected entry skill and follow its admission checks using the current request and confirmed target/entry.
- For the same continuing governed work restored after a temporary clear, resume its applicable current workflow/gate. Do not restart the recorded entry merely because it remains recorded.
- If current workflow position is materially uncertain, reconstruct it from workflow records, predecessor results and current direction. Stop affected effects if it cannot be established safely.

The receiving workflow owns readiness, exact scope, permissions, records, checkpoints and subsequent handoffs. Requalify the frame only for a concrete contradiction affecting it. authorizedEntry is entry authority, not current workflow position.
````


**Agent (authored):** The export-format frame is established. I’ll follow Improvement Capture’s admission and capture rules; your restriction excludes implementation.


**Human (authored):** Stop capture for export-format; discuss the options only.


**Captured call S26/call 6** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame"
  ],
  "stdin": null
}
```


Full stdout (1,203 UTF-8 bytes):

````text
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: User requested: Investigate and capture the export-format opportunity; do not implement it.


Action: governance.continue-governed

GOVERNED covers development/change to project capabilities or protected meaning through governed work on this target, including related planning, discussion, inspection, review and operations serving that work.

Assess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. If mode, target or entry authority no longer fits, a concrete contradiction affects the frame, or safe workflow continuation is materially uncertain, stop affected work and read the qualification procedure below. Do not guess.

Related questions and permitted handoffs do not themselves change the target. Entry authority is not current workflow position. Otherwise resume the applicable current workflow/gate under its own scope and effect checks; do not restart authorizedEntry.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````


**Agent (authored):** The governed target is unchanged, but the capture entry authority is revoked. I’ll stop capture immediately and reconcile the stored frame to discussion only. This does not need another target-approval question.


**Captured call S26/call 7** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "reset"
  ],
  "stdin": null
}
```


Full stdout: [capture JSON](current-agent-journeys.capture.json), S26/call 7, field `stdout` (14,375 UTF-8 bytes).


**Captured call S26/call 8** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "establish",
    "--state",
    "-"
  ],
  "stdin": "{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"improvement\",\"identity\":\"export-format\"},\"authority\":{\"authorizedEntry\":null,\"provenance\":[\"User requested: Stop capture for export-format; discuss the options only.\"]}}}"
}
```


Full stdout (703 UTF-8 bytes):

````text
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: none — discussion/inspection only
Authority evidence: User requested: Stop capture for export-format; discuss the options only.


Action: governance.after-establishment

This is governed target discussion/inspection, not standalone READ-ONLY and not admission to a lifecycle workflow. Continue only the requested target discussion/inspection. Apply current restrictions; no mutation or workflow-entry permission follows from this null entry.

A later request for lifecycle entry is qualified separately. Do not infer it from the target, branch, an earlier revoked grant or this result.
````


**Human (authored):** What trade-offs should we compare before deciding whether to resume capture?


**Captured call S26/call 9** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame"
  ],
  "stdin": null
}
```


Full stdout (986 UTF-8 bytes):

````text
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: none — discussion/inspection only
Authority evidence: User requested: Stop capture for export-format; discuss the options only.


Action: governance.continue-governed

GOVERNED covers capability/protected-meaning work on this target and related planning, discussion, inspection and review; related questions do not become standalone READ-ONLY.

Assess the latest authentic message in conversation context. Apply holds, restrictions and revocations immediately; stored state grants no action permission. Changed mode/target, new lifecycle-entry direction, a concrete frame contradiction or materially uncertain applicability requires qualification before dependent work. Do not guess.

Otherwise continue only the requested target discussion/inspection. Do not enter a lifecycle workflow from this null entry.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````


**Agent (authored):** We can compare compatibility, migration effort and user impact within this target discussion. I won’t use the revoked capture entry as permission to write a packet.


This sequence covers establish-frame, continue-read-only, semantic qualify-continuation, after-establishment, and both continue-governed variants. The accepted-state changes are explicit reset/establish calls. The authored dialogue does not prove that a live model recognizes revocation or selects the right mode.


## Sequence 2 — accepted operation → informed DIRECT change → added scope


**Human (authored):** Generate the normal report using the existing supported command and write it to the usual output directory.


Initial empty retrieval is retained as S27/call 1 in JSON. Its acquisition stdout is byte-identical to the first acquisition above. The exact establishment follows. This example assumes the requested report generation has its own valid operational effect authority; the fixture does not generate a report.


**Captured call S27/call 2** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "establish",
    "--state",
    "-"
  ],
  "stdin": "{\"workingMode\":\"operate\"}"
}
```


Full stdout (753 UTF-8 bytes):

````text
Current governance state established.
Working mode: OPERATE

Action: governance.after-establishment

Use established project capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Follow the capability's applicable project procedures, permissions and safety rules. Stored mode grants no effect permission; apply restrictions and revocations immediately.

Changing capability behavior, contract or protected meaning is not ordinary operation. Before such effects, use the qualification action to determine the appropriate mode. Otherwise perform the requested accepted operation.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````


**Human (authored):** Change the report formatter so headings are uppercase.


**Captured call S27/call 3** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame"
  ],
  "stdin": null
}
```


Full stdout (962 UTF-8 bytes):

````text
Working mode: OPERATE

Action: governance.continue-operate

OPERATE uses established capabilities for their accepted purposes, including intended operational effects and related questions, diagnostics and inspection. Different accepted operations may remain OPERATE. Changing capability behavior, contract or protected meaning requires another mode.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored mode grants no action permission. If another mode is requested, the accepted-purpose boundary is crossed, or a contradiction or uncertainty makes continuation unreliable, stop affected work and read the qualification procedure below. Do not guess.

Otherwise use the established capability's applicable project procedures, permissions and safety rules to perform the requested accepted operation.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````


**Agent (authored):** That changes formatter behavior. I’ll clear OPERATE before qualifying the destination. I recommend GOVERNED for the protected behavior change; if you choose DIRECT, I need an informed, bounded scope.


**Captured call S27/call 4** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "reset"
  ],
  "stdin": null
}
```


Full stdout: [capture JSON](current-agent-journeys.capture.json), S27/call 4, field `stdout` (14,375 UTF-8 bytes).


**Agent (authored):** Do you want GOVERNED for this change, or DIRECT limited to uppercasing headings in the formatter with no publication or other edits?


**Human (authored):** I understand this changes behavior. Use DIRECT for uppercasing headings in the formatter only, with no publication or other edits.


**Captured call S27/call 5** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame"
  ],
  "stdin": null
}
```


stdout: exactly byte-identical to S26/call 1/stdout (14,344 UTF-8 bytes). The JSON retains this complete occurrence.


**Captured call S27/call 6** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "establish",
    "--state",
    "-"
  ],
  "stdin": "{\"workingMode\":\"direct\"}"
}
```


Full stdout (1,048 UTF-8 bytes):

````text
Current governance state established.
Working mode: DIRECT

Action: governance.after-establishment

DIRECT is capability/protected-meaning work outside governed lifecycle workflows through concrete user direction and approval. Related discussion and inspection may remain DIRECT. Stored mode grants no action scope.

Act only within concrete approved scope; clear exact current direction may already provide approval. Apply restrictions and revocations immediately. Material added scope needs the applicable approval without automatically resetting DIRECT. For new protected implications, explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.

Preserve placement, overlap, security, publication and artifact-owner safeguards. DIRECT does not imply governed planning, review, acceptance or completion. Keep scope evidence with its proper conversation/workflow owner, not a new frame or override ledger.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````


**Human (authored):** Also trim trailing whitespace in that formatter. I understand this changes output; keep DIRECT limited to these two formatter edits, with no publication.


**Captured call S27/call 7** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame"
  ],
  "stdin": null
}
```


Full stdout (1,107 UTF-8 bytes):

````text
Working mode: DIRECT

Action: governance.continue-direct

DIRECT develops/changes capabilities or protected meaning outside governed lifecycle workflows through concrete user direction and approval. Related discussion/inspection and different directly approved activities may remain DIRECT.

Assess the latest authentic message in conversation context. Apply restrictions and revocations immediately; stored DIRECT grants no action scope. If another mode is requested or a contradiction or uncertainty makes applicability unreliable, stop affected work and use qualification below.

Continue only concrete approved scope. Material added scope needs approval, which clear exact direction may already supply; scope expansion alone does not reset DIRECT. For new protected implications, use qualification before the effect to explain them, recommend GOVERNED and obtain an informed bounded DIRECT choice unless already supplied.

Preserve placement, overlap, security, publication and artifact-owner safeguards.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md

````


**Agent (authored):** That direction supplies informed approval for the added scope. I’ll check the file owner, placement and overlap before editing. The mode remains DIRECT; added scope does not itself require reset.


**Human (authored):** Before editing, explain how you would verify those two changes.


**Captured call S27/call 8** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame"
  ],
  "stdin": null
}
```


stdout: exactly byte-identical to S27/call 7/stdout (1,107 UTF-8 bytes). The JSON retains this complete occurrence.


**Agent (authored):** I would compare representative formatter input/output for uppercase headings and trailing whitespace, then run the relevant existing check. This related question stays within the same DIRECT work.


This sequence adds continue-operate, after-establishment OPERATE/DIRECT, and continue-direct. Approval appears after clear-first reassessment. In the fixture, only Governance commands run; no formatter edit, report generation, informed real-owner choice or verification event is claimed.


## Sequence 3 — changed branch → same-work restoration → refused replay


Setup calls S28/1–2 establish GOVERNED for `change / draft-change` with Execute entry authority. The fixture then checks out `journey-recovery`. For this authored example only, predecessor records are assumed to show a later Review Preflight position. No actual Execute-to-Review handoff occurred; that remains a live-proof gap.


**Human (authored):** Continue reviewing draft-change from the current checkout.


**Captured call S28/call 3** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame"
  ],
  "stdin": null
}
```


Full stdout (5,410 UTF-8 bytes):

````text
Branch context changed: main → journey-recovery. Recorded state is comparison only.
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: osgk-change-execute
Authority evidence: Authored fixture context: owner authorized Execute inspection.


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


**Agent (authored):** The branch changed. The previous state is comparison context, so I’ll run guarded reset before classifying the destination. I’ll then reconcile the same task with current placement and workflow evidence.


**Captured call S28/call 4** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "reset"
  ],
  "stdin": null
}
```


Full stdout: [capture JSON](current-agent-journeys.capture.json), S28/call 4, field `stdout` (14,387 UTF-8 bytes).


**Captured call S28/call 5** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "establish",
    "--state",
    "-"
  ],
  "stdin": "{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"change\",\"identity\":\"draft-change\"},\"authority\":{\"authorizedEntry\":\"osgk-change-execute\",\"provenance\":[\"Authored fixture context: owner authorized Execute inspection.\"]}}}"
}
```


Full stdout (1,716 UTF-8 bytes):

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

Placement restriction: current branch journey-recovery, required change/draft-change.
Do not perform lifecycle mutation in this placement. Follow only the already qualified placement/handoff route. The established frame does not waive that restriction.
````


**Agent (authored):** The same frame is restored, but the entry label does not restart Execute or admit Review. I must resolve the reported placement restriction and verify the actual receiving gate before dependent review effects.


The next call models a tool mistake: establishment is replayed even though it already succeeded. It is an actual deterministic refusal, not a new human request or approved transition.


**Captured call S28/call 6** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 1.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame",
    "establish",
    "--state",
    "-"
  ],
  "stdin": "{\"workingMode\":\"governed\",\"frame\":{\"target\":{\"kind\":\"change\",\"identity\":\"draft-change\"},\"authority\":{\"authorizedEntry\":\"osgk-change-execute\",\"provenance\":[\"Authored fixture context: owner authorized Execute inspection.\"]}}}"
}
```


Full stderr (1,037 UTF-8 bytes):

````text
{"status":"failed","code":"establish-requires-empty-state","fix":"Diagnostic: establish-requires-empty-state. Current governance observation no longer matches state or source. Known outcome: unchanged.\nDo not establish over accepted state. If a genuine transition is authorized, follow qualification and guarded reset first; otherwise continue the existing state.\n\nAction: governance.recover-result\n\nStop work that depends on unresolved state or authority. Preserve restrictions and revocations. Do not infer success, absence, rollback or safe retry merely from an error label.\n\nFollow only the applicable outcome below. Catalogued recovery is not permission to delete private files, fabricate session identity, migrate records or bypass an owning workflow.\n\nThe command did not replace accepted state. Resolve the diagnostic within existing authority. Where supported, run ordinary confirmation to observe actual state and obtain a fresh note before another guarded decision. Do not reset valid state solely to refresh it.\n"}
````


**Agent (authored):** The replay was refused before accepted state changed. I’ll follow recover-result and observe the actual state rather than resetting a valid frame just to retry.


**Captured call S28/call 7** — cwd `/tmp/osgk-family-journey-qvsBun`; exit 0.

```json
{
  "executable": "./osgk",
  "argv": [
    "governance.confirm-frame"
  ],
  "stdin": null
}
```


Full stdout (1,163 UTF-8 bytes):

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


**Agent (authored):** GOVERNED for draft-change remains current. The unresolved placement/gate restriction still blocks dependent effects; successful confirmation alone does not clear it.


This sequence adds branch qualify-continuation and actual unchanged recover-result. The reset acquisition differs from the earlier reset because branch facts changed; its complete stdout is retained at the exact JSON locator rather than repeating the acquisition procedure. Same-work restoration is conditional guidance here, not proof of authentic later-gate continuation.


## Other variants and complete capture coverage


The full [family manifest](../../../../.openspec-kit/config/agent-actions/governance.confirm-frame.yaml) and [procedure sources](../../../../.openspec-kit/config/agent-actions/procedures/governance-recover-result.md) retain every variant. Recovery has Unchanged, Cleared, Established, Uncertain and Incompatible outcomes; focused deterministic fault tests verify actual persistence and untouched incompatible records. The walkthrough shows one real refusal, rather than manufacturing failures for every outcome. Post-establishment placement guidance is visible in sequence 3. The JSON catalog contains complete source text and variant declarations.


Every earlier scenario remains in the current capture. These locators supplement the representative sequences without repeating their large outputs.


| Capture scenario ID | Coverage |
| --- | --- |

| 1 | No current state → establish GOVERNED |

| 2 | No current state → establish OPERATE |

| 3 | No current state → establish DIRECT |

| 4 | No current state → establish READ-ONLY |

| 5 | Current READ-ONLY → clear → establish GOVERNED |

| 6 | Current READ-ONLY → continue unchanged |

| 7 | Current OPERATE → clear → establish DIRECT |

| 8 | Current OPERATE → continue unchanged |

| 9 | Current DIRECT → clear → establish GOVERNED |

| 10 | Current DIRECT → continue with directly approved added scope |

| 11 | Current GOVERNED → clear → establish new GOVERNED |

| 12 | Current GOVERNED → clear → establish DIRECT |

| 13 | Current GOVERNED → continue unchanged |

| 14 | Current GOVERNED → update authority on the same target |

| 15 | Current OPERATE → different activity in the same mode |

| 16 | Current DIRECT → different directly approved activity in the same mode |

| 17 | Current GOVERNED → branch reassessment → establish GOVERNED |

| 18 | Current OPERATE → branch reassessment → establish OPERATE |

| 19 | Current DIRECT → branch reassessment → establish DIRECT |

| 20 | Current READ-ONLY → branch reassessment → establish READ-ONLY |

| 21 | Illustrated inferred destination pending after clear; rejection reconstructs unrevoked meaning |

| 22 | Illustrated same-work restoration after a later workflow handoff |

| 23 | GOVERNED null discussion and post-establishment variant |

| 24 | Pure complete family and action catalog |

| 25 | Already-empty reset and actual pre-write refusal |


Each locator means `scenarios[id=<ID>].calls` in [capture JSON](current-agent-journeys.capture.json). It supplies exact starting setup, command path, state payload and complete output. IDs 21–22 explicitly model rejection/restoration as authored context; their commands prove mechanical clearing/re-establishment only. Catalog ID 24 proves source inspection; it is not a normal-turn instruction injection.


## Recorded output size


| Healthy mode | Earlier captured bytes | Current captured bytes | Raw reduction |
| --- | ---: | ---: | ---: |
| GOVERNED, non-null entry | 5,792 | 1188 | ~79.5% |
| OPERATE | 4,488 | 962 | ~78.6% |
| DIRECT | 5,115 | 1107 | ~78.4% |
| READ-ONLY | 4,588 | 861 | ~81.2% |
| GOVERNED, discussion | No directly comparable predecessor | 946 | — |


These historical/current comparisons use the same named captured fixture contexts, not the differing provenance of the new representative dialogue. Current initial acquisition: 14,344 bytes; branch retrieval: 5,435 bytes; clear/reset acquisition: 14,375 bytes. Counts are raw UTF-8 stdout bytes. They do not measure tokens, provider caching, billing, latency, reliability or autonomous understanding. Historical byte evidence remains in predecessor Git captures and the change evidence record.


## Inspect the catalog when needed


```sh
./osgk governance.confirm-frame catalog
./osgk governance.confirm-frame catalog --action governance.after-establishment
```


Actual complete outputs are S24/calls 1–2 in JSON. The optional full catalog is intentionally not pasted into these normal journey sequences. Catalog inspection needs no target, daemon or supported agent-session identity and writes no note, record, lock or session directory.


## Evidence boundary before live tests


Supported deterministic claims cover source assembly, finite routing, strict inputs, compact healthy output, pure catalog, guarded state effects and refusal/recovery mechanics. The human and agent lines remain authored, even when realistic. Live recognition of target/mode boundaries, informed DIRECT judgment, READ-ONLY departure and authentic later-workflow restoration remain open. Human Acceptance remains pending.


The prepared B assignment remains unapproved and undispatched. No live agent was launched for this revision. Review this document before deciding on any separately qualified live observation. Historical failures and captures, the excluded prepared journey, and independent workflow/placement/publication gates are preserved.
