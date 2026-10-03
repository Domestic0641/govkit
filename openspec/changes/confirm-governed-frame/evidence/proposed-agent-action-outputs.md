# Proposed Governance action outputs — complete wording review

**Draft only.** This document proposes wording; it does not change installed
actions, shared standards, the manifest, runtime, task status or acceptance.
The owner requested review of the entire instruction output, including facts
and relevant rules. Runtime baseline: `887dc929bf11b5424695712fb1895cb11ee66270`.
Wording baseline: the clearer pre-family procedures at `3d3d4adb` and `58c42773`.

The draft preserves all eight actions, bounded variants, compact healthy
continuation, clear-first mode/target reassessment, explicit establishment,
independent workflow checks and truthful recovery. It does not restore the older
approval-before-reset behavior. No live test is performed or implied.

## How to read this draft

The fenced blocks show proposed agent-facing output. Labels and notes outside
them are owner-review annotations, not additional model instructions. Every
action and variant is included. The establishment block includes both shared
rule sections the manifest automatically appends and its complete Facts block.
Other blocks retain the current narrower rule delivery rather than repeating
full definitions on every turn.

Facts and state-label examples are reused verbatim from the existing deterministic
capture, sourced from runtime checkpoint `6850150e`. The synthetic fixture
`/tmp/osgk-family-journey-qvsBun` has been disposed. These values illustrate
output shape; they are not current project facts or actual owner permissions.
The full [capture](current-agent-journeys.capture.json) preserves the originals.
Proposed instruction text is authored, not a captured output of modified code.

Local links in the draft are owner-review navigation to complete shared rules
in this same document. Installed procedure links would retain their canonical
source-file paths and anchors. Links inside verbatim captured facts retain
original bytes and are not owner-review navigation.

## Rule and fact delivery

| Action | Automatically included shared text | Referenced shared rules | Visible facts |
| --- | --- | --- | --- |
| establish-frame | Mode definitions/transition approval; governed frame/target/Entry routes | Mode definitions; Continue or stop | Repository, worktree, branch, full bounded target catalog |
| continue-governed | None | Mode definitions; Continue or stop; qualification locator in procedure | Current state/target/entry labels only |
| continue-operate | None | Mode definitions; Continue or stop; qualification locator | Current mode label only |
| continue-direct | None | Mode definitions; Continue or stop; qualification locator | Current mode label only |
| continue-read-only | None | Mode definitions; Continue or stop; qualification locator | Current mode label only |
| qualify-continuation | None | Modes, transition, questions, branch, restoration, Continue or stop; workflow progression and entry through explicit procedure links | Branch-change comparison label on branch route; none on manual semantic source read |
| after-establishment | None | Mode definitions; Continue or stop | Established state/entry/selected skill; placement warning when reported |
| recover-result | None | Mode definitions; Continue or stop | Factual diagnostic, known write outcome; code-specific declared fix when needed |

All rule references remain declared and anchor-validated. A reference declaration
does not itself append a rule body or generate a link in normal output; the
procedure's explicit locator tells the agent where fuller qualification lives.
The owner can inspect the declared references through catalog. This draft does
not propose an extra generic reference footer on every turn.

Mechanical repository/worktree/branch/session checks still run where declared,
even when no Facts block is shown. Successful retrieval may replace the one
private observation note; it does not write accepted state, frame, provenance
or project files. Catalog is pure inspection. Only guarded reset/establish change
accepted working state. Existing snapshot and reporting behavior remain intact.

<a id="determine-the-current-working-mode-and-governed-frame"></a>
<a id="working-mode-transition-approval"></a>
<a id="owner-authorized-lifecycle-entry"></a>

## 1. Establish current working state

Selected by empty-state retrieval, or successful reset. After reset the factual
heading is `Current working state cleared.` followed by `No working state is
established.`; an already-empty no-op keeps the empty-state heading. The action,
included rules and facts otherwise follow the same composition.

The following is the complete initial output: proposed procedure, retained or
revised shared rules, then the actual captured Facts block.

````markdown
No working state is established.

Action: governance.establish-frame

**Establish the current working state**

Follow this procedure to determine the working mode from the user's request and,
for GOVERNED work, identify its target and authorized workflow.

If you reached this procedure from `reassessment-required` before clearing the
previous state, follow the branch-reassessment procedure first. Return here
only after reset succeeds.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction. Follow any instruction to pause, limit work or
   withdraw permission immediately.
2. Determine the intended mode using the mode definitions below. Governed intent
   can be clear before the target or workflow is known; resolve that information
   rather than choosing another mode. If intent is unclear, ask and stop here.
3. For GOVERNED, identify one roadmap, change or improvement from the user's
   direction and Facts → `target.catalog`. Branch and repository information
   help identify it but do not override the user's intent. Resolve ambiguous
   names or missing coverage before calling a target new. Do not recreate an
   existing or archived target, or revive old permission without current support.
4. Identify the workflow the user has authorized using Entry routes below.
   Record the direction supporting permission. Use `null` only for clear target
   discussion/inspection without workflow-entry authority. If the request calls for action
   but its permission is unclear, ask rather than treating it as discussion.
5. Read selected target records only when needed to understand the intended work.
   Leave readiness and progress checks to the receiving skill. Checked tasks
   alone do not prove acceptance.
6. If this procedure follows a deliberate reset, or a reset required because the
   earlier mode or target needed reconsideration, compare the proposed work with
   that earlier context. Remembering it does not restore its permission. Initial
   establishment or the same mode and target needs no new transition approval.
7. For a changed mode or target, use existing approval of that exact change;
   do not ask again. Otherwise explain the complete proposed mode, target and
   entry, then ask one direct approval question.
8. While clarification or approval is pending, leave state empty. Perform only
   authorized discussion/inspection needed for establishment. Rejection forbids
   the proposal; it does not undo reset. Reconsider the intended work and
   re-establish earlier work only if it still applies and permission remains valid.
9. Before choosing DIRECT for protected changes, explain the implications and
   recommend GOVERNED. Respect an informed choice for a specific, bounded
   DIRECT action. The stored mode does not approve its effect scope.
10. Submit the complete state to `./osgk governance.confirm-frame establish --state -`.
    GOVERNED carries the target, entry and supporting direction; other modes carry
    only `workingMode`. Do not add workflow position, new/existing status,
    placement, progress, acceptance, action scope, restoration state, route flags
    or action IDs. These facts and decisions remain with their proper owners.
11. Read the complete result. On success, follow `governance.after-establishment`
    returned by that command. Do not confirm again just to obtain those instructions.
12. On failure, follow the returned recovery outcome. Do not assume no write,
    repeat a possibly successful establishment, overwrite nonempty state or claim
    that reset was undone.

Send the complete JSON object on standard input. For example:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}
```

```json
{"workingMode":"operate"}
```

The other non-governed values are `direct` and `read-only`. The CLI supplies
schema identity and checks the existing strict input shape.

Use Facts → `target.catalog` for target acquisition and coverage. The shared
rules below define the modes, target and entry. The shared Continue or stop
rule remains applicable; stopping here means stopping dependent work while a
necessary decision is unresolved.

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

If the established mode or governed target genuinely needs reconsideration,
stop dependent work and run guarded reset first. Then use establishment to
identify the complete proposed mode, target and entry.

An explicit instruction approving that exact change already supplies approval;
do not ask again. Otherwise explain the proposal and ask one direct question.
Initial establishment and re-establishing the same mode and target need no
additional transition approval.

If the user rejects the proposal, do not establish it. Rejection does not undo
the reset. Use the answer to reconsider the intended work, and establish only
what still applies and has current, unrevoked permission.

A different activity in the same mode, a related question or a permitted
same-target handoff does not itself change the mode or target. Updating entry
permission and approving additional DIRECT scope are separate decisions.
Follow instructions to pause, limit work or withdraw permission immediately;
the receiving workflow still checks its own prerequisites and permissions.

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

## 2. Continue GOVERNED work

The two variants preserve the distinction between workflow-entry authority and
target discussion only. No additional Facts block or full rule body is appended.
Referenced rules: [Mode definitions](#determine-the-current-working-mode-and-governed-frame) and [Continue or stop](#continue-or-stop). These are references, not appended rule bodies.

### Authorized-entry variant

Factual labels: capture S13/call 3.

````markdown
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: Owner authorized investigation and capture of the export-format improvement.

Action: governance.continue-governed

GOVERNED covers project capability or protected-meaning changes through governed
workflows. Related planning, discussion, inspection, review and supporting
operations remain part of the same target work.

Read the latest message in the context of the whole conversation. Follow any
instruction to pause, limit work or withdraw permission immediately. If the
mode, target or entry permission has changed, information conflicts with the
frame, or you cannot safely determine how work should continue, stop
affected work and follow qualification below.

Otherwise resume the current workflow and step under its own scope and permission
checks. Related questions and permitted handoffs do not themselves change the
target. `authorizedEntry` records entry permission, not progress; do not restart it.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

### Discussion-only variant

Factual labels: capture S23/call 3.

````markdown
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: none — discussion/inspection only
Authority evidence: Authored fixture discussion permission.

Action: governance.continue-governed

This is GOVERNED discussion or inspection of the selected target. Related
questions remain part of that work rather than becoming standalone READ-ONLY.

Read the latest message in context. Follow any instruction to pause, limit work
or withdraw permission immediately. If the user requests another mode, target
or workflow entry, conflicting information affects the frame, or applicability
is materially unclear, follow qualification before affected work.

Otherwise continue only the requested target discussion/inspection. A `null`
entry gives no permission to enter a lifecycle workflow.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 3. Continue OPERATE work

No extra Facts block or shared rule body is appended. Referenced rules: [Mode definitions](#determine-the-current-working-mode-and-governed-frame) and [Continue or stop](#continue-or-stop). These are references, not appended rule bodies.

````markdown
Working mode: OPERATE

Action: governance.continue-operate

OPERATE uses existing capabilities for their accepted purposes, including their
intended operational effects. Related questions, diagnostics and inspection
remain OPERATE. A different supported operation does not itself change the mode.

Read the latest message in context and follow current limits or withdrawn
permission immediately. If the request changes capability behavior, its contract
or protected meaning, requests another mode, or conflicting information or
uncertainty makes continuation unsafe, stop affected work and follow qualification.

Otherwise perform the requested operation using its project procedures,
permissions and safety rules. The stored mode does not approve an effect.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 4. Continue DIRECT work

No extra Facts block or shared rule body is appended. Referenced rules: [Mode definitions](#determine-the-current-working-mode-and-governed-frame) and [Continue or stop](#continue-or-stop). These are references, not appended rule bodies.

````markdown
Working mode: DIRECT

Action: governance.continue-direct

DIRECT changes capabilities or protected meaning through specific user direction
and approval outside governed lifecycle workflows. Related discussion,
inspection and other directly approved activities may remain DIRECT.

Read the latest message in context and follow current limits or withdrawn
permission immediately. If another mode is requested, facts conflict, or you cannot safely determine
whether DIRECT still fits, stop affected work and follow qualification.

Continue only approved scope. Clear, specific direction may already approve
added scope; expansion alone does not reset DIRECT. For new protected
consequences, use qualification before acting: explain them, recommend GOVERNED
and obtain an informed, bounded DIRECT choice unless already supplied.

Placement, overlap, security, publication and artifact-owner rules still apply.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 5. Continue READ-ONLY work

No extra Facts block or shared rule body is appended. Referenced rules: [Mode definitions](#determine-the-current-working-mode-and-governed-frame) and [Continue or stop](#continue-or-stop). These are references, not appended rule bodies.

````markdown
Working mode: READ-ONLY

Action: governance.continue-read-only

READ-ONLY answers standalone questions or inspects information without mutation
or operational effects. Questions about ongoing GOVERNED, OPERATE or DIRECT
work belong to that work's mode. Different standalone topics may remain READ-ONLY.

Read the latest message in context and follow current limits or withdrawn
permission immediately. If effects are needed, the request belongs to ongoing
work, another mode is requested, or conflicting information or uncertainty makes
applicability unsafe, stop affected work and follow qualification.

Otherwise complete the standalone answer or inspection using permitted retrieval.
The stored state gives no additional permission.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

## 6. Qualify continuation

Semantic entry is an explicit read of the qualification source after a compact
action identifies a boundary. It has no invented public `qualify` command.
Branch reassessment selects this same action automatically. Both use the common
procedure; only branch retrieval adds a factual comparison heading. The rules
linked in the procedure are included in the review appendix below, not appended
by the renderer to this action.

### Semantic entry — complete proposed instruction body

````markdown
Action: governance.qualify-continuation

**Determine what needs reconsideration**

Follow instructions to pause, limit work or withdraw permission immediately.
Stop work that depends on an unresolved decision. Continue authorized inspection
that can resolve it; do not ask the user to settle facts you can safely establish.

If the result says `reassessment-required`, the branch changed and previous
state cannot authorize continued work in this checkout. Before deciding the
mode or target, run `./osgk governance.confirm-frame reset`. On success, follow
the returned establishment procedure. On failure, follow recovery and stop
dependent work.

Otherwise read the latest message in the context of the whole conversation.
Identify the decision that needs reconsideration: mode, target, entry
permission, exact action scope, current workflow step or reliability of state.
Read the relevant shared rules linked below when needed to resolve it.

A related question, different activity in the same mode, permitted same-target
handoff or need for additional DIRECT approval does not itself require reset.

- GOVERNED: check whether the mode and target still apply, then reconcile any
  change to entry permission. Related planning, discussion, inspection, review,
  decisions and supporting operations remain part of that work. A pause does
  not automatically revoke entry permission; another receiving workflow does
  not automatically change the target or original entry.
- OPERATE: distinguish accepted-purpose use from changing capability behavior,
  its contract or protected meaning. Related questions and diagnostics remain
  OPERATE. Recommend GOVERNED for protected changes while respecting an informed,
  bounded DIRECT choice.
- DIRECT: check exact approved scope separately from the mode. Clear, specific
  direction may already approve added scope. Explain new protected consequences,
  recommend GOVERNED and obtain an informed, bounded DIRECT choice unless already
  supplied. Preserve placement, overlap, security, publication and artifact-owner
  safeguards. Added scope does not itself require reset.
- READ-ONLY: check whether the request is standalone and free of mutation or
  operational effects. Questions about ongoing work belong to its active mode.
  Permitted retrieval or a different standalone topic does not itself require reset.

If only workflow position or prerequisites are unclear, resolve them from the
owning skill, previous results, current records and direction. Do not infer
progress from `authorizedEntry`, or reset the frame to bypass a workflow check.

If the concern is resolved and the mode and target still apply, continue without
reset or an accepted-state write. If a genuine mode/target reassessment is needed,
run guarded reset before asking for missing approval of the replacement. Then
follow establishment to determine the complete proposal. Earlier context helps
interpret the request but does not restore permission by itself.

If the target stays the same but recorded entry permission must change, use
reset and establishment to reflect it. This does not create another target-
approval question. Withdrawn permission takes effect even if reconciliation fails.

Use recovery for command failures. Resolve concrete conflicts before relying on
affected state. Resume affected work only after the decision is reliable and
the owning workflow's requirements are satisfied.

Shared rules: [mode definitions](#determine-the-current-working-mode-and-governed-frame),
[transition approval](#working-mode-transition-approval),
[questions during confirmation](#questions-during-confirmation),
[branch reassessment](#reassess-changed-branch-context),
[same-work restoration](#preserve-lifecycle-continuation-across-frame-re-establishment),
[workflow progression](#workflow-progression),
[entry permission](#owner-authorized-lifecycle-entry),
and [continue or stop](#continue-or-stop).
````

### Branch entry — complete composition

The actual captured comparison heading (S28/call 3) is shown below. It precedes
exactly the common qualification body shown above, including its links. No
additional Facts block, acquisition catalog or alternate procedure is appended.
This display avoids repeating the identical instruction body, not a hidden
branch-specific instruction.

````markdown
Branch context changed: main → journey-recovery. Recorded state is comparison only.
Working mode: GOVERNED
Target: change / draft-change
Authorized entry: osgk-change-execute
Authority evidence: Authored fixture context: owner authorized Execute inspection.
````

## 7. After establishment

Selected by successful establishment; no extra confirmation is needed to fetch
it. No full shared-rule or Facts block is appended. Referenced rules: [Mode definitions](#determine-the-current-working-mode-and-governed-frame) and [Continue or stop](#continue-or-stop). These are references, not appended rule bodies.

### GOVERNED authorized entry

Factual labels: capture S26/call 5.

````markdown
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: osgk-improvement-capture
Authority evidence: User requested: Investigate and capture the export-format opportunity; do not implement it.
Selected entry skill: .agents/skills/osgk-improvement-capture/SKILL.md

Action: governance.after-establishment

The GOVERNED state is established for this target. Related planning, discussion,
inspection, review and supporting operations remain part of that work. Follow
current user limits and any placement restriction before effects.

Determine whether this starts new work or restores continuing work:

- For first entry into this work, read the selected entry skill and follow its
  admission checks using the current request and confirmed target/entry.
- If the same work was temporarily cleared and re-established, resume its current
  workflow and step. Do not restart the recorded entry.
- If the current step is materially unclear, reconstruct it from workflow
  records, previous results and current direction. Stop dependent effects if it
  cannot be established safely.

The receiving workflow checks readiness, exact scope, permissions, records,
checkpoints and later handoffs. Establishment does not replace those checks.
Reconsider the frame only for a concrete conflict affecting its meaning.
`authorizedEntry` records entry permission, not current workflow position.
````

### GOVERNED discussion only

Factual labels: capture S26/call 8.

````markdown
Current governance state established.
Working mode: GOVERNED
Target: improvement / export-format
Authorized entry: none — discussion/inspection only
Authority evidence: User requested: Stop capture for export-format; discuss the options only.

Action: governance.after-establishment

Continue the requested discussion or inspection of this target. This remains
GOVERNED, but the `null` entry gives no permission to enter a lifecycle workflow
or mutate its artifacts. Follow current user limits.

Qualify a later request for workflow entry separately. Do not infer permission
from the target, branch, an earlier withdrawn grant or this establishment result.
````

### OPERATE

Factual labels: capture S27/call 2.

````markdown
Current governance state established.
Working mode: OPERATE

Action: governance.after-establishment

Perform the requested accepted-purpose operation using the capability's project
procedures, permissions and safety rules. Related questions, diagnostics and
inspection remain OPERATE.

Follow current limits or withdrawn permission immediately. The stored mode does
not approve effects. If the work would change capability behavior, its contract
or protected meaning, follow qualification before those effects. Otherwise
perform the requested accepted operation.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

### DIRECT

Factual labels: capture S27/call 6.

````markdown
Current governance state established.
Working mode: DIRECT

Action: governance.after-establishment

DIRECT changes capabilities or protected meaning through specific user direction
and approval outside governed lifecycle workflows. Related discussion and
inspection may remain DIRECT; the stored mode supplies no action scope.

Carry out only work the user has instructed and approved. Clear, specific
direction can supply approval without another question. Follow current limits
or withdrawn permission immediately. Added scope needs the applicable approval
without automatically resetting DIRECT. Explain new protected consequences,
recommend GOVERNED and obtain an informed, bounded DIRECT choice unless supplied.

Placement, overlap, security, publication and artifact-owner rules still apply.
DIRECT does not establish governed planning, review, acceptance or completion.
Keep action scope and its supporting permission outside the frame.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

### READ-ONLY

Factual labels: capture S26/call 2.

````markdown
Current governance state established.
Working mode: READ-ONLY

Action: governance.after-establishment

Complete the standalone answer or inspection using permitted retrieval, without
mutation or operational effects. Follow current user limits immediately.
Questions about ongoing GOVERNED, OPERATE or DIRECT work belong to that work's mode.

If the request requires effects or belongs to ongoing work, follow qualification
before affected work. The established state supplies no additional permission.

Qualification: .openspec-kit/config/agent-actions/procedures/governance-qualify-continuation.md
````

### Placement addition

When actual placement is restricted, append this source section to the selected
post-establishment variant. `{{placement}}` is the existing runtime factual
input, not a proposed new field or literal output value.

````markdown
Placement restriction: {{placement}}.

Do not perform lifecycle mutation from this checkout. Follow only the applicable,
already-qualified placement or handoff procedure. Establishing the frame does
not remove this restriction.
````

## 8. Recover a failed command

No full shared-rule or Facts block is appended. Referenced rules: [Mode definitions](#determine-the-current-working-mode-and-governed-frame) and [Continue or stop](#continue-or-stop). These are references, not appended rule bodies.

The public CLI retains its existing JSON failure shape with `status`, `code`
and `fix`. The `fix` contains factual diagnostic/outcome text, any applicable
manifest-owned code-specific guidance, and exactly one selected recovery body.
The readable views below expose that complete text for review; they do not
propose changing the JSON interface or replacing actual stderr captures.

### Unchanged

Diagnostic examples retain existing real codes and fixture fault conditions; proposed prose is not a new observation.

````markdown
Diagnostic: establish-requires-empty-state. Known outcome: unchanged.
Do not establish over existing state. If a genuine transition is needed, follow qualification and guarded reset first; otherwise continue the existing work.

Action: governance.recover-result

Stop work that depends on unresolved state or permission. Follow current user
limits and withdrawn permission. An error alone does not tell you whether a
write succeeded or whether retrying is safe.

Follow the reported outcome below. Recovery does not authorize deleting private
files, inventing session identity, migrating records or bypassing workflow checks.

The command did not replace accepted state. Resolve the reported problem within
existing permission. Where supported, run ordinary confirmation to observe
current state and refresh the note before another guarded command. Do not reset
valid state just to refresh it.
````

### Cleared

Diagnostic examples retain existing real codes and fixture fault conditions; proposed prose is not a new observation.

````markdown
Diagnostic: working-state-persisted-context-unavailable. Actual current state: null. Continuation context is unavailable (fixture-reset-render-failure). Known outcome: cleared.
Action: governance.recover-result

Stop work that depends on unresolved state or permission. Follow current user
limits and withdrawn permission. An error alone does not tell you whether a
write succeeded or whether retrying is safe.

Follow the reported outcome below. Recovery does not authorize deleting private
files, inventing session identity, migrating records or bypassing workflow checks.

State was cleared, but the command could not return establishment instructions.
Run ordinary confirmation to obtain them. Do not claim the reset was undone
or use the previous frame as permission.
````

### Established

Diagnostic examples retain existing real codes and fixture fault conditions; proposed prose is not a new observation.

````markdown
Diagnostic: working-state-persisted-context-unavailable. Actual current state: {"workingMode":"operate"}. Continuation context is unavailable (fixture-note-write-failure). Known outcome: established.
Action: governance.recover-result

Stop work that depends on unresolved state or permission. Follow current user
limits and withdrawn permission. An error alone does not tell you whether a
write succeeded or whether retrying is safe.

Follow the reported outcome below. Recovery does not authorize deleting private
files, inventing session identity, migrating records or bypassing workflow checks.

The submitted state was saved, but the command could not return continuation
instructions. Run ordinary confirmation to observe it. Do not repeat establishment,
undo it or reuse the earlier empty-state observation. Reconstruct the current
workflow step when needed; the recorded entry does not mean "start again."
````

### Uncertain

Diagnostic examples retain existing real codes and fixture fault conditions; proposed prose is not a new observation.

````markdown
Diagnostic: fixture-write-return-lost. Known outcome: uncertain.
Action: governance.recover-result

Stop work that depends on unresolved state or permission. Follow current user
limits and withdrawn permission. An error alone does not tell you whether a
write succeeded or whether retrying is safe.

Follow the reported outcome below. Recovery does not authorize deleting private
files, inventing session identity, migrating records or bypassing workflow checks.

The command cannot reliably report the outcome. Run supported ordinary
confirmation before dependent work. Do not repeat reset or establishment blindly,
or assume the expected state was saved.
````

### Incompatible

Diagnostic examples retain existing real codes and fixture fault conditions; proposed prose is not a new observation.

````markdown
Diagnostic: unsupported-private-schema. The private session record or note is incompatible with this session. Known outcome: incompatible.
Action: governance.recover-result

Stop work that depends on unresolved state or permission. Follow current user
limits and withdrawn permission. An error alone does not tell you whether a
write succeeded or whether retrying is safe.

Follow the reported outcome below. Recovery does not authorize deleting private
files, inventing session identity, migrating records or bypassing workflow checks.

Leave the record and note untouched. Stop dependent work and return the supported
handoff for the owner to start a genuinely fresh session in the same qualified
workspace. Carry forward the user's actual task context and restrictions.
Do not delete, repair, migrate or overwrite these records, or invent a session
identity to continue.
````

### Declared code-specific guidance

These proposed lines remain owned by the existing manifest failureFixes table,
not JavaScript. They are used only for the matching code, before the outcome
body. General recovery instructions are not duplicated here.

| Code | Proposed instruction |
| --- | --- |
| observation-note-invalid | Leave the malformed note untouched. Report this blocker; ordinary confirmation cannot safely repair it in this session. Do not delete it or loosen protections. |
| working-context-reassessment-required | Run ordinary confirmation and follow its branch-reassessment reset before snapshot or establishment. |
| establish-requires-empty-state | Do not establish over existing state. If a genuine transition is needed, follow qualification and guarded reset first; otherwise continue the existing work. |
| accepted-frame-unavailable | Snapshot only current GOVERNED state at an authorized workflow checkpoint. |
| route-unsupported | Select an authorized entry from the canonical Entry routes table, then follow fresh confirmation. |
| unsupported-confirm-frame-operation | Use a declared family operation; inspect catalog for the supported commands. |
| stale-working-observation | Current state no longer matches the observation. Run `./osgk governance.confirm-frame` again. |

The existing generic coded/internal-error entries remain available in the
manifest; the selected recovery body supplies normal fallback guidance. If the
declared sources cannot load, keep only the minimal existing bootstrap stating
the diagnostic, actual known effects and the need to stop dependent work.

## Shared rules referenced rather than automatically appended

The establishment block above contains the complete mode definitions, transition
approval, governed-target guidance, Entry routes table and supporting-evidence
rule. They are not repeated here. This appendix supplies the other relevant
shared passages so their wording can be reviewed alongside the actions.
Only the passages changed during the family execution are proposed for stylistic
revision; unchanged rules are reproduced from their current canonical source.

### Proposed clearer questions rule

## Questions during confirmation

If intent or permission is unclear while confirming the frame, ask the smallest
question needed. When the user answers that pending question, continue the same
confirmation. Do not run `governance.confirm-frame` again unless the answer
materially changes their intent or introduces unrelated direction.

Approval permits only the proposed step. Rejection forbids the proposal and
does not restore a state that was cleared. An unclear answer leaves the decision
pending. Follow instructions to pause, limit work or withdraw permission
immediately. While state is empty, perform only authorized clarification or
inspection needed to finish establishment.

This exception ends when the pending question is resolved or superseded,
confirmation completes, or control passes to another activity. Answers to
workflow questions confirm normally. If the pending confirmation cannot be
reconstructed, use ordinary confirmation rather than guessing where to resume.

### Proposed clearer branch rule

## Reassess changed branch context

When the branch changes, the previous state remains recorded, but it cannot
authorize work in the changed checkout. Keep it only to understand what work
was previously underway.

Before deciding the intended mode or target, run
`./osgk governance.confirm-frame reset`. The command checks the current session,
branch and observation before clearing state. On success, follow the returned
establishment procedure immediately.

If the branch changes again, reverses, or the session or observation no longer
matches, the guarded command refuses. Follow its diagnostic and recovery;
do not retry the old decision blindly. Do not establish over nonempty state
or snapshot a frame whose branch change is unresolved.

If establishment restores the same work, continue its current workflow step
rather than restarting its original entry.

### Proposed clearer restoration rule

## Preserve lifecycle continuation across frame re-establishment

`authorizedEntry` records the workflow the user authorized entering. It does
not record the current workflow step, progress, action scope, readiness or
acceptance. A permitted handoff can move work to another workflow while keeping
the same target and original entry.

If the same continuing governed work is re-established after a temporary clear,
resume its current workflow and step. Do not restart the recorded entry just
because it is still present. If the current step is unclear, reconstruct it
from workflow records, previous results and current user direction. Stop
work that depends on that step if it cannot be established safely.

A `null` entry permits target discussion or inspection only, not admission to
a lifecycle workflow. Reconcile a grant or withdrawal of entry permission
separately from changing the target.

### Proposed clearer after-confirmation rule

## Working after confirmation

After confirmation, report the working mode and, for GOVERNED work, the target
and authorized entry as required by the shared reporting rules. Follow the
continuation or post-establishment instructions returned for that action.

For unchanged work, continue from its current workflow step. For newly
established work, follow the returned instructions to enter the selected
workflow, resume continuing work, or continue discussion only. Each receiving
workflow checks its own prerequisites and permissions.

The family manifest identifies which procedure and shared rules belong to each
result. Keep ordinary continuation compact; use the fuller establishment,
qualification or recovery procedure when its decision is needed. Confirmation,
stored state and action selection do not grant permission for effects.

### DIRECT safeguards

Apply existing placement, overlap, security, publication and artifact-owner
rules. Use the qualified actual default branch for DIRECT work. Standalone
documentation follows Manage Documentation. DIRECT does not imply governed
planning, review, acceptance or completion. Keep scope and user decisions in
conversation/action evidence, not a frame or override ledger.

### Workflow progression — retained shared rule

## Workflow progression

Workflow progression does not itself replace the frame. Each receiving workflow
checks its own prerequisites and permissions using the current user direction
and the predecessor's result. It may narrow or refuse work, never enlarge the
user's permission. A same-turn handoff needs no new confirmation solely because
the receiving workflow differs from the authorized entry.

Planning approval does not authorize execution; delivery review does not grant
acceptance or completion. A restriction for a later workflow boundary travels
in that workflow's existing record or handoff until applied or discharged.

Apply the [shared workflow rules](../../../../.openspec-kit/standards/workflow-rules.md) for declarations, mutation
safeguards, communication and control return. Resolve missing lifecycle facts
with the owning workflow; do not store lifecycle status in the frame.

### Continue or stop — retained shared rule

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
Use the [operations standard](../../../../.openspec-kit/standards/operations-and-handoffs.md) for
overlap, explicit-path checkpoints, durable records, and detailed handoffs.

## Source and review boundary

If adopted later, each action remains in its existing procedure source; shared
rules remain in governed-routing.md or workflow-rules.md and are selected by
the existing manifest. This review document is not another canonical rule owner.
All existing source sections/variant selectors, typed factual inputs, state
schemas, command paths and effect contracts remain unchanged.

The mode definitions and governed-target/entry guidance retain their earlier
plain-language wording and current catalog coverage safeguards. Proposed shared
changes are limited to transition ordering, pending questions, branch reset,
same-work restoration and action-owned continuation presentation. Scope,
authority, refusal, independent workflow checks and partial persistence remain
separate; no added approval or automatic restart is proposed.

Review wording and the assembled output before implementation. Historical
captures remain immutable evidence; this proposed output is not presented as a
measured runtime result. No task is completed, approval inferred, live subject
launched, publication performed or excluded prepared journey modified.
