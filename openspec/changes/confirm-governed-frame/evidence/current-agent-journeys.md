# Agent journeys: current confirmation flow

Captured from source checkpoint `9240067ae6b41a08c7788a6358f57bf5c7fe8771` on 2026-10-02.

This document is for the owner reviewing the instructions agents receive. All CLI output blocks below are verbatim stdout from the current repository-root launcher in an isolated fixture. They include every returned procedure, fact and rule, without excerpts or path substitutions. User messages, decision explanations, clarification questions and subsequent agent messages are illustrative authored examples; no autonomous model or lifecycle delivery was run. A successful command establishes state, not admission or task completion.

The fixture has branch `main`, an example active change, one roadmap and two improvement packets. Each scenario uses an independent synthetic fixture session and private runtime directory; these identities are test clients, not production session recovery. Fixture paths in the outputs are actual paths. The source worktree's accepted state is not changed by these captures. Existing state is seeded through the public confirm/establish commands before the displayed message; setup is separately recorded in the capture manifest. The conversational activity and scope described below are required context, because non-governed markers store no task identity or scope.

**Terminology:** “no current frame” here means no current working state; non-governed modes also have no governed frame. “Clear” invokes `reset`. “Inherit” means the procedure terminates and preserves accepted state; there is no inherit command. An unchanged confirmation still replaces its private observation note.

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

Only a direct answer within a reconstructable question from unfinished frame
confirmation resumes that same procedure under [Questions during confirmation](.openspec-kit/standards/governed-routing.md#questions-during-confirmation).
New or mixed requests and answers to workflow questions confirm normally.

For GOVERNED work, show Target and Authorized workflow before
substantive content; the receiving skill owns admission, scope and work.
After confirmation, apply the [shared workflow rules](.openspec-kit/standards/workflow-rules.md)
for mutation safeguards, declarations, clear communication and control return.

Remote-only advisory agents follow [External advisory work](.openspec-kit/standards/external-advisory.md).
Before governed OpenSpec mutation, run the [exact-version preflight](.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work).
Install or upgrade only with repository-root `osgk` from a qualified canonical
checkout.
<!-- END OPENSPEC GOVERNANCE KIT -->
````


## Scenario index

| Scenario | Current state | Path | Additional decision shown |
| --- | --- | --- | --- |
| [1. No current state → establish GOVERNED](#scenario-1) | none | confirm → establish governed | No: current message is sufficient |
| [2. No current state → establish OPERATE](#scenario-2) | none | confirm → establish operate | No: current message is sufficient |
| [3. No current state → establish DIRECT](#scenario-3) | none | confirm → establish direct | Yes: clarification or informed transition approval |
| [4. No current state → establish READ-ONLY](#scenario-4) | none | confirm → establish read-only | No: current message is sufficient |
| [5. Current READ-ONLY → clear → establish GOVERNED](#scenario-5) | read-only | confirm → reset → establish governed | Yes: clarification or informed transition approval |
| [6. Current READ-ONLY → inherit](#scenario-6) | read-only | confirm → preserve | No: current message is sufficient |
| [7. Current OPERATE → clear → establish DIRECT](#scenario-7) | operate | confirm → reset → establish direct | Yes: clarification or informed transition approval |
| [8. Current OPERATE → inherit](#scenario-8) | operate | confirm → preserve | No: current message is sufficient |
| [9. Current DIRECT → clear → establish GOVERNED](#scenario-9) | direct | confirm → reset → establish governed | No: current message is sufficient |
| [10. Current DIRECT → inherit](#scenario-10) | direct | confirm → preserve | Yes: same-task scope approval |
| [11. Current GOVERNED → clear → establish new GOVERNED](#scenario-11) | governed | confirm → reset → establish governed | No: current message is sufficient |
| [12. Current GOVERNED → clear → establish DIRECT](#scenario-12) | governed | confirm → reset → establish direct | Yes: clarification or informed transition approval |
| [13. Current GOVERNED → inherit](#scenario-13) | governed | confirm → preserve | No: current message is sufficient |

The index is illustrative coverage, not an exhaustive decision tree. At any unresolved mode, target or consequential entry question, the agent asks and preserves current state. Rejection forbids the proposed effect; unclear answers leave the decision pending. A new or mixed request in an answer starts normal confirmation for the whole message. Answers to questions asked after confirmation by a lifecycle workflow also confirm normally.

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

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: establish current working state

Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, confirmation is complete: follow
   the returned next action. On failure, follow its recovery instruction;
   do not claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"example-change","status":"active","path":"openspec/changes/example-change/.openspec.yaml","source":"current worktree","branch":"change/example-change"},{"kind":"improvement","identity":"export-format","status":"active","path":"improvements/features/export-format/improvement.md","source":"current worktree"},{"kind":"improvement","identity":"import-format","status":"active","path":"improvements/features/import-format/improvement.md","source":"current worktree"},{"kind":"roadmap","identity":"release-planning","status":"active","path":"roadmaps/release-planning/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"inspected","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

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
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

**Next required action:** read `.agents/skills/osgk-improvement-capture/SKILL.md` as the selected workflow requires, then apply its own admission, evidence and approval requirements. Establishment did not perform those checks. For inherited work, continue that already-owning workflow. The source skill is reproduced in the appendix.

**Illustrative subsequent agent message**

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

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: establish current working state

Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, confirmation is complete: follow
   the returned next action. On failure, follow its recovery instruction;
   do not claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"example-change","status":"active","path":"openspec/changes/example-change/.openspec.yaml","source":"current worktree","branch":"change/example-change"},{"kind":"improvement","identity":"export-format","status":"active","path":"improvements/features/export-format/improvement.md","source":"current worktree"},{"kind":"improvement","identity":"import-format","status":"active","path":"improvements/features/import-format/improvement.md","source":"current worktree"},{"kind":"roadmap","identity":"release-planning","status":"active","path":"roadmaps/release-planning/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"inspected","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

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
Governed frame: none.
This mode records continuity context, not permission for an operation.
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

**Next required action:** continue the requested explanation, capability or bounded direct action under its applicable permission and safety checks. The mode alone authorizes no effect.

**Illustrative subsequent agent message**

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

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: establish current working state

Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, confirmation is complete: follow
   the returned next action. On failure, follow its recovery instruction;
   do not claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"example-change","status":"active","path":"openspec/changes/example-change/.openspec.yaml","source":"current worktree","branch":"change/example-change"},{"kind":"improvement","identity":"export-format","status":"active","path":"improvements/features/export-format/improvement.md","source":"current worktree"},{"kind":"improvement","identity":"import-format","status":"active","path":"improvements/features/import-format/improvement.md","source":"current worktree"},{"kind":"roadmap","identity":"release-planning","status":"active","path":"roadmaps/release-planning/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"inspected","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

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
Governed frame: none.
This mode records continuity context, not permission for an additional direct effect.
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

**Next required action:** continue the requested explanation, capability or bounded direct action under its applicable permission and safety checks. The mode alone authorizes no effect.

**Illustrative subsequent agent message**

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

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: establish current working state

Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, confirmation is complete: follow
   the returned next action. On failure, follow its recovery instruction;
   do not claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"example-change","status":"active","path":"openspec/changes/example-change/.openspec.yaml","source":"current worktree","branch":"change/example-change"},{"kind":"improvement","identity":"export-format","status":"active","path":"improvements/features/export-format/improvement.md","source":"current worktree"},{"kind":"improvement","identity":"import-format","status":"active","path":"improvements/features/import-format/improvement.md","source":"current worktree"},{"kind":"roadmap","identity":"release-planning","status":"active","path":"roadmaps/release-planning/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"inspected","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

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
Governed frame: none.
This mode records continuity context, not permission for effects beyond read-only retrieval.
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

**Next required action:** continue the requested explanation, capability or bounded direct action under its applicable permission and safety checks. The mode alone authorizes no effect.

**Illustrative subsequent agent message**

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

Current stored state: READ-ONLY. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: confirm read-only work

1. Read the latest user message in context.

2. Check whether it identifies/continues a governed concern, requests an
   accepted operational effect, asks for project mutation, or otherwise
   goes beyond standalone information. Use the referenced semantic rule.
   Permitted information retrieval is not by itself a mode departure.

3. If it remains standalone information with no applicable governed concern,
   make no state write and TERMINATE THIS CONFIRMATION PROCEDURE HERE.
   An unrelated informational topic does not require reset.

4. If a different activity/mode is explicit or already approved, go to step 6.
   If the agent only infers consequential action, go to step 5.

5. Recommend or clarify the transition before its consequential effects.
   Preserve READ-ONLY while awaiting the answer. Follow the clarification rule above.

6. Run `./osgk governance.confirm-frame reset` and follow the returned
   Governance establishment procedure.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [READ-ONLY working mode](../../../standards/governed-routing.md#read-only-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.


### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.


### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.


### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

````

**Agent follows the returned procedure**

READ-ONLY step 5 clarifies an ambiguous request before consequential routing. Retain READ-ONLY while pending. The answer resolves departure, target and entry; resume at step 6, reset, then follow establishment.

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

Current governance state cleared.
Current working mode: none.
Current governed frame: none.
Historical snapshots and workflow records were not changed.

Follow the Governance establishment procedure below from step 1.

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; accepted current state written. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: establish current working state

Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, confirmation is complete: follow
   the returned next action. On failure, follow its recovery instruction;
   do not claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"example-change","status":"active","path":"openspec/changes/example-change/.openspec.yaml","source":"current worktree","branch":"change/example-change"},{"kind":"improvement","identity":"export-format","status":"active","path":"improvements/features/export-format/improvement.md","source":"current worktree"},{"kind":"improvement","identity":"import-format","status":"active","path":"improvements/features/import-format/improvement.md","source":"current worktree"},{"kind":"roadmap","identity":"release-planning","status":"active","path":"roadmaps/release-planning/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"inspected","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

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
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

**Next required action:** read `.agents/skills/osgk-improvement-capture/SKILL.md` as the selected workflow requires, then apply its own admission, evidence and approval requirements. Establishment did not perform those checks. For inherited work, continue that already-owning workflow. The source skill is reproduced in the appendix.

**Illustrative subsequent agent message**

> Target: improvement: export-format
> Authorized workflow: osgk-improvement-capture
>
> I’ll investigate the CSV export opportunity through Improvement Capture.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-6"></a>

## 6. Current READ-ONLY → inherit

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

Current stored state: READ-ONLY. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: confirm read-only work

1. Read the latest user message in context.

2. Check whether it identifies/continues a governed concern, requests an
   accepted operational effect, asks for project mutation, or otherwise
   goes beyond standalone information. Use the referenced semantic rule.
   Permitted information retrieval is not by itself a mode departure.

3. If it remains standalone information with no applicable governed concern,
   make no state write and TERMINATE THIS CONFIRMATION PROCEDURE HERE.
   An unrelated informational topic does not require reset.

4. If a different activity/mode is explicit or already approved, go to step 6.
   If the agent only infers consequential action, go to step 5.

5. Recommend or clarify the transition before its consequential effects.
   Preserve READ-ONLY while awaiting the answer. Follow the clarification rule above.

6. Run `./osgk governance.confirm-frame reset` and follow the returned
   Governance establishment procedure.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [READ-ONLY working mode](../../../standards/governed-routing.md#read-only-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.


### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.


### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.


### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

````

**Agent follows the returned procedure**

READ-ONLY step 3 terminates confirmation. No reset or establishment; accepted state is unchanged.

**Commands not invoked:** no reset and no establish. The accepted private record is unchanged, including its generation; the observation note is refreshed by confirm.

**Next required action:** continue the requested explanation, capability or bounded direct action under its applicable permission and safety checks. The mode alone authorizes no effect.

**Illustrative subsequent agent message**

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

Current stored state: OPERATE. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: confirm operational work

1. Read the latest user message in the context of the operational activity
   immediately preceding it. The mode record contains no capability/task scope.

2. Check for departure from that activity using the referenced semantic rule.
   Indicators include a governed subject, a request to change accepted
   capability behavior rather than use it, unrelated requested work, or a
   substantial shift in operational focus. A related question, diagnostic,
   or another normal operation in the same activity is not a departure.

3. If the current activity remains OPERATE, make no state write and
   TERMINATE THIS CONFIRMATION PROCEDURE HERE. Apply the capability's own
   permissions to the next operation; inheritance is not approval.

4. If the owner explicitly directed or already approved the departure,
   go to step 6. If it is inferred, go to step 5.

5. Recommend the mode transition and explain why. Recommend GOVERNED when
   accepted behavior/protected meaning would change. The owner may approve
   it or knowingly choose bounded DIRECT work. Before offering DIRECT, explain
   the protected implications and concrete proposed scope. Preserve OPERATE
   and stop dependent effects until the decision is resolved. Approval proceeds
   to step 6; follow the clarification rule above for other replies.

6. Run `./osgk governance.confirm-frame reset` and follow the returned
   Governance establishment procedure. A different operational activity may
   establish OPERATE again.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.


### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.


### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

````

**Agent follows the returned procedure**

OPERATE step 5 explains protected implications and recommends GOVERNED before offering DIRECT. Preserve OPERATE until the bounded informed choice is approved. Resume the same confirmation at step 6; reset then establish DIRECT.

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

Current governance state cleared.
Current working mode: none.
Current governed frame: none.
Historical snapshots and workflow records were not changed.

Follow the Governance establishment procedure below from step 1.

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; accepted current state written. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: establish current working state

Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, confirmation is complete: follow
   the returned next action. On failure, follow its recovery instruction;
   do not claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"example-change","status":"active","path":"openspec/changes/example-change/.openspec.yaml","source":"current worktree","branch":"change/example-change"},{"kind":"improvement","identity":"export-format","status":"active","path":"improvements/features/export-format/improvement.md","source":"current worktree"},{"kind":"improvement","identity":"import-format","status":"active","path":"improvements/features/import-format/improvement.md","source":"current worktree"},{"kind":"roadmap","identity":"release-planning","status":"active","path":"roadmaps/release-planning/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"inspected","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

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
Governed frame: none.
This mode records continuity context, not permission for an additional direct effect.
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

**Next required action:** continue the requested explanation, capability or bounded direct action under its applicable permission and safety checks. The mode alone authorizes no effect.

**Illustrative subsequent agent message**

> I’ll change the approved default-format configuration value and verify the result within that scope.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-8"></a>

## 8. Current OPERATE → inherit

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

Current stored state: OPERATE. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: confirm operational work

1. Read the latest user message in the context of the operational activity
   immediately preceding it. The mode record contains no capability/task scope.

2. Check for departure from that activity using the referenced semantic rule.
   Indicators include a governed subject, a request to change accepted
   capability behavior rather than use it, unrelated requested work, or a
   substantial shift in operational focus. A related question, diagnostic,
   or another normal operation in the same activity is not a departure.

3. If the current activity remains OPERATE, make no state write and
   TERMINATE THIS CONFIRMATION PROCEDURE HERE. Apply the capability's own
   permissions to the next operation; inheritance is not approval.

4. If the owner explicitly directed or already approved the departure,
   go to step 6. If it is inferred, go to step 5.

5. Recommend the mode transition and explain why. Recommend GOVERNED when
   accepted behavior/protected meaning would change. The owner may approve
   it or knowingly choose bounded DIRECT work. Before offering DIRECT, explain
   the protected implications and concrete proposed scope. Preserve OPERATE
   and stop dependent effects until the decision is resolved. Approval proceeds
   to step 6; follow the clarification rule above for other replies.

6. Run `./osgk governance.confirm-frame reset` and follow the returned
   Governance establishment procedure. A different operational activity may
   establish OPERATE again.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.


### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.


### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

````

**Agent follows the returned procedure**

The established operational activity is report generation. This is another normal operation in that activity: OPERATE step 3 ends confirmation. The new request grants the specific operation; the stored mode supplies none.

**Commands not invoked:** no reset and no establish. The accepted private record is byte-equivalent in semantic content, including its generation; the observation note is refreshed by confirm.

**Next required action:** continue the requested explanation, capability or bounded direct action under its applicable permission and safety checks. The mode alone authorizes no effect.

**Illustrative subsequent agent message**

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

Current stored state: DIRECT. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: confirm direct work

1. Read the latest user message against the direct activity and scope
   approved in the conversation. Do not infer scope from the stored label.

2. Check for departure using the referenced semantic rule. Indicators include
   a governed subject, protected-behavior implications,
   a switch to operational use, unrelated work/questions, or a substantial
   change of focus. Related explanation or refinement may remain DIRECT,
   but every material new effect still needs owner-approved scope.

3. Additional scope in the same task does not require reset. State its concrete added effect and obtain approval here: yes permits only that scope; no forbids it and retains DIRECT; unclear answers stay pending.

   If DIRECT remains applicable and the current request covers the bounded
   work, make no state write and TERMINATE THIS CONFIRMATION PROCEDURE HERE.
   If only scope approval is missing, obtain that approval within the direct
   procedure; do not manufacture a mode change merely to ask for permission.

4. If the owner explicitly directed or already approved a different activity
   or mode, go to step 6. Otherwise go to step 5.

5. Explain the proposed transition and its reason. Advise about protected
   implications and recommend GOVERNED when appropriate. The owner may
   choose it or approve a bounded informed DIRECT exception. Preserve the
   current state while awaiting the decision; perform no expanded effect.
   Follow the clarification rule above.

6. Run `./osgk governance.confirm-frame reset` and follow the returned
   Governance establishment procedure. A materially different approved direct activity
   may result in DIRECT again; no task identity is persisted for it.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.


### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.


### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

````

**Agent follows the returned procedure**

Apply the stop immediately. The owner explicitly selects another activity, mode, target and entry, so DIRECT step 4 goes to step 6 without another approval request.

**Clear step: actual command**

````sh
./osgk governance.confirm-frame reset
````

**Actual reset output, including the complete establishment procedure and all its facts/rules**

````text
# Confirm current working state

Current governance state cleared.
Current working mode: none.
Current governed frame: none.
Historical snapshots and workflow records were not changed.

Follow the Governance establishment procedure below from step 1.

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; accepted current state written. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: establish current working state

Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, confirmation is complete: follow
   the returned next action. On failure, follow its recovery instruction;
   do not claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"example-change","status":"active","path":"openspec/changes/example-change/.openspec.yaml","source":"current worktree","branch":"change/example-change"},{"kind":"improvement","identity":"export-format","status":"active","path":"improvements/features/export-format/improvement.md","source":"current worktree"},{"kind":"improvement","identity":"import-format","status":"active","path":"improvements/features/import-format/improvement.md","source":"current worktree"},{"kind":"roadmap","identity":"release-planning","status":"active","path":"roadmaps/release-planning/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"inspected","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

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
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

**Next required action:** read `.agents/skills/osgk-improvement-capture/SKILL.md` as the selected workflow requires, then apply its own admission, evidence and approval requirements. Establishment did not perform those checks. For inherited work, continue that already-owning workflow. The source skill is reproduced in the appendix.

**Illustrative subsequent agent message**

> Target: improvement: export-format
> Authorized workflow: osgk-improvement-capture
>
> The direct edit is stopped. I’ll investigate the CSV export opportunity through Improvement Capture.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-10"></a>

## 10. Current DIRECT → inherit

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

Current stored state: DIRECT. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: confirm direct work

1. Read the latest user message against the direct activity and scope
   approved in the conversation. Do not infer scope from the stored label.

2. Check for departure using the referenced semantic rule. Indicators include
   a governed subject, protected-behavior implications,
   a switch to operational use, unrelated work/questions, or a substantial
   change of focus. Related explanation or refinement may remain DIRECT,
   but every material new effect still needs owner-approved scope.

3. Additional scope in the same task does not require reset. State its concrete added effect and obtain approval here: yes permits only that scope; no forbids it and retains DIRECT; unclear answers stay pending.

   If DIRECT remains applicable and the current request covers the bounded
   work, make no state write and TERMINATE THIS CONFIRMATION PROCEDURE HERE.
   If only scope approval is missing, obtain that approval within the direct
   procedure; do not manufacture a mode change merely to ask for permission.

4. If the owner explicitly directed or already approved a different activity
   or mode, go to step 6. Otherwise go to step 5.

5. Explain the proposed transition and its reason. Advise about protected
   implications and recommend GOVERNED when appropriate. The owner may
   choose it or approve a bounded informed DIRECT exception. Preserve the
   current state while awaiting the decision; perform no expanded effect.
   Follow the clarification rule above.

6. Run `./osgk governance.confirm-frame reset` and follow the returned
   Governance establishment procedure. A materially different approved direct activity
   may result in DIRECT again; no task identity is persisted for it.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.


### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.


### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

````

**Agent follows the returned procedure**

DIRECT step 3 obtains approval for added scope in the same task. The direct answer resumes that procedure; no reset or establishment is needed. Rejecting the addition would preserve DIRECT and forbid that edit.

**Agent asks before proceeding**

> That adds a second edit to the same task. Do you approve updating only the adjacent help text, in addition to the already-approved default-format value?

**User's direct answer to that pending confirmation question**

> Yes, update that help text only.

**Resume the same confirmation:** do not invoke `governance.confirm-frame` again for this direct answer. The pending question is explicit and reconstructable; its answer adds no separate request. No transition-dependent effects occurred while awaiting it.

**Commands not invoked:** no reset and no establish. The accepted private record is byte-equivalent in semantic content, including its generation; the observation note is refreshed by confirm.

**Next required action:** continue the requested explanation, capability or bounded direct action under its applicable permission and safety checks. The mode alone authorizes no effect.

**Illustrative subsequent agent message**

> I’ll update the adjacent help text within the newly approved scope and check that it agrees with the CSV default.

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

Current stored state: GOVERNED. Applicability must be judged against the current message.
Target: improvement/export-format
Authorized workflow: osgk-improvement-capture
Provenance: Owner authorized investigation and capture of the export-format improvement.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: confirm governed work

1. Read the latest user message in the context of the current governed work.

2. Determine whether the latest message selects a different governed target
   or directs a departure from GOVERNED mode.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Current frame and branch context.
   Related questions, inspection, constraints, and discussion are not by
   themselves departures. An explicit or already-approved selection or departure
   goes to step 5. An inferred selection or departure goes to step 4.
   Otherwise go to step 3.

3. Determine whether the latest response grants authority for a new lifecycle
   entry, revokes the existing entry, or leaves it unchanged.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Current authorized entry.
   Automatic handoffs, reviewer choices, and routine continuation do not
   change entry. A hold/no-write instruction is not automatically revocation.
   If new entry authority is clearly granted or existing authority revoked,
   go to step 5.
   If the meaning is uncertain, go to step 4.
   If target and entry are unchanged, preserve frame and provenance,
   make no state write, and TERMINATE THIS CONFIRMATION PROCEDURE HERE.

4. Name the proposed target, mode or entry authority and explain why, or ask
   for the missing clarification.
   Obtain any required transition approval, including approval to leave
   GOVERNED. Preserve stored state while awaiting the answer; perform no
   effects dependent on the proposed transition. Follow the clarification rule
   above. If the user approves the target, mode or entry authority, go to step 5.

5. Reset using:

     ./osgk governance.confirm-frame reset

   On success, follow the Governance establishment procedure returned by reset.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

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

Current governance state cleared.
Current working mode: none.
Current governed frame: none.
Historical snapshots and workflow records were not changed.

Follow the Governance establishment procedure below from step 1.

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; accepted current state written. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: establish current working state

Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, confirmation is complete: follow
   the returned next action. On failure, follow its recovery instruction;
   do not claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"example-change","status":"active","path":"openspec/changes/example-change/.openspec.yaml","source":"current worktree","branch":"change/example-change"},{"kind":"improvement","identity":"export-format","status":"active","path":"improvements/features/export-format/improvement.md","source":"current worktree"},{"kind":"improvement","identity":"import-format","status":"active","path":"improvements/features/import-format/improvement.md","source":"current worktree"},{"kind":"roadmap","identity":"release-planning","status":"active","path":"roadmaps/release-planning/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"inspected","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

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
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

**Next required action:** read `.agents/skills/osgk-improvement-capture/SKILL.md` as the selected workflow requires, then apply its own admission, evidence and approval requirements. Establishment did not perform those checks. For inherited work, continue that already-owning workflow. The source skill is reproduced in the appendix.

**Illustrative subsequent agent message**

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

Current stored state: GOVERNED. Applicability must be judged against the current message.
Target: improvement/export-format
Authorized workflow: osgk-improvement-capture
Provenance: Owner authorized investigation and capture of the export-format improvement.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: confirm governed work

1. Read the latest user message in the context of the current governed work.

2. Determine whether the latest message selects a different governed target
   or directs a departure from GOVERNED mode.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Current frame and branch context.
   Related questions, inspection, constraints, and discussion are not by
   themselves departures. An explicit or already-approved selection or departure
   goes to step 5. An inferred selection or departure goes to step 4.
   Otherwise go to step 3.

3. Determine whether the latest response grants authority for a new lifecycle
   entry, revokes the existing entry, or leaves it unchanged.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Current authorized entry.
   Automatic handoffs, reviewer choices, and routine continuation do not
   change entry. A hold/no-write instruction is not automatically revocation.
   If new entry authority is clearly granted or existing authority revoked,
   go to step 5.
   If the meaning is uncertain, go to step 4.
   If target and entry are unchanged, preserve frame and provenance,
   make no state write, and TERMINATE THIS CONFIRMATION PROCEDURE HERE.

4. Name the proposed target, mode or entry authority and explain why, or ask
   for the missing clarification.
   Obtain any required transition approval, including approval to leave
   GOVERNED. Preserve stored state while awaiting the answer; perform no
   effects dependent on the proposed transition. Follow the clarification rule
   above. If the user approves the target, mode or entry authority, go to step 5.

5. Reset using:

     ./osgk governance.confirm-frame reset

   On success, follow the Governance establishment procedure returned by reset.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

````

**Agent follows the returned procedure**

GOVERNED step 4 resolves the departure and informed DIRECT boundary. Preserve the current governed frame while pending. The approved direct answer resumes at step 5; reset then establish DIRECT. Clearing state does not erase historical workflow records.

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

Current governance state cleared.
Current working mode: none.
Current governed frame: none.
Historical snapshots and workflow records were not changed.

Follow the Governance establishment procedure below from step 1.

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; accepted current state written. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: establish current working state

Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, confirmation is complete: follow
   the returned next action. On failure, follow its recovery instruction;
   do not claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"example-change","status":"active","path":"openspec/changes/example-change/.openspec.yaml","source":"current worktree","branch":"change/example-change"},{"kind":"improvement","identity":"export-format","status":"active","path":"improvements/features/export-format/improvement.md","source":"current worktree"},{"kind":"improvement","identity":"import-format","status":"active","path":"improvements/features/import-format/improvement.md","source":"current worktree"},{"kind":"roadmap","identity":"release-planning","status":"active","path":"roadmaps/release-planning/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"inspected","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

Standalone documentation follows [Manage Documentation](../../.agents/skills/osgk-manage-documentation/SKILL.md).
DIRECT work uses the qualified actual default branch, subject to placement and
overlap rules. Documentation within a governed target stays with its workflow.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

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
Governed frame: none.
This mode records continuity context, not permission for an additional direct effect.
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

**Next required action:** continue the requested explanation, capability or bounded direct action under its applicable permission and safety checks. The mode alone authorizes no effect.

**Illustrative subsequent agent message**

> I’ll make the approved default-format configuration edit through DIRECT and verify its effect within the stated scope.

This is a possible continuation message, not a claim that downstream work has been completed. A terminal response after work uses the shared workflow rules’ declaration/footer where applicable.

<a id="scenario-13"></a>

## 13. Current GOVERNED → inherit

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

Current stored state: GOVERNED. Applicability must be judged against the current message.
Target: improvement/export-format
Authorized workflow: osgk-improvement-capture
Provenance: Owner authorized investigation and capture of the export-format improvement.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

### Questions during confirmation

Ask the user when clarification or direction is needed to finish this procedure.
When their reply answers that pending question, resume here without invoking
confirmation again. If it introduces a separate request or changes the context
beyond that question, run confirmation for the whole message. Apply stops and
revocations immediately.

Approval continues the proposed step through its required checks. Rejection
preserves current state and forbids the rejected action. An unclear answer keeps
the decision pending; ask what is missing and perform no dependent effects.
While state is empty, only authorized clarification or inspection may precede
establishment.

Once confirmation finishes or passes control to a workflow or other activity,
subsequent user messages follow the normal invocation rule. If the pending
question is unknown, already answered or superseded, confirm normally.
Keep one confirmation active per session: a new invocation replaces the previous
decision; never resume it using the new invocation's context.


### Governance: confirm governed work

1. Read the latest user message in the context of the current governed work.

2. Determine whether the latest message selects a different governed target
   or directs a departure from GOVERNED mode.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Current frame and branch context.
   Related questions, inspection, constraints, and discussion are not by
   themselves departures. An explicit or already-approved selection or departure
   goes to step 5. An inferred selection or departure goes to step 4.
   Otherwise go to step 3.

3. Determine whether the latest response grants authority for a new lifecycle
   entry, revokes the existing entry, or leaves it unchanged.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Current authorized entry.
   Automatic handoffs, reviewer choices, and routine continuation do not
   change entry. A hold/no-write instruction is not automatically revocation.
   If new entry authority is clearly granted or existing authority revoked,
   go to step 5.
   If the meaning is uncertain, go to step 4.
   If target and entry are unchanged, preserve frame and provenance,
   make no state write, and TERMINATE THIS CONFIRMATION PROCEDURE HERE.

4. Name the proposed target, mode or entry authority and explain why, or ask
   for the missing clarification.
   Obtain any required transition approval, including approval to leave
   GOVERNED. Preserve stored state while awaiting the answer; perform no
   effects dependent on the proposed transition. Follow the clarification rule
   above. If the user approves the target, mode or entry authority, go to step 5.

5. Reset using:

     ./osgk governance.confirm-frame reset

   On success, follow the Governance establishment procedure returned by reset.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-agent-journey-mB69O3
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

The governed frame contains only the target and authority to enter a workflow.
It does not record the current phase, task progress, implementation scope or
acceptance. Preserve it across related work while its target and authority
remain applicable; resolve a material contradiction before relying on it.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

`target.kind` identifies roadmap, change or improvement; `target.identity`
names it. Optional `target.roadmap` records an already-qualified roadmap
relationship. Its absence does not prove that no relationship exists; resolve
that question when it affects the work. New/existing status comes from current
repository evidence and is not stored in the frame.

| Kind | Meaning and evidence |
| --- | --- |
| Roadmap | A strategic objective owned by Roadmap Develop: strategy, sequence, dependencies or coordinated changes. Look under `roadmaps/<identity>/`. |
| Change | A named, bounded project modification, such as adding a capability, fixing a defect or revising a workflow. Its plan defines scope, implementation tasks and completion criteria. Look under `openspec/changes/<identity>/` and inspect its canonical branch evidence. |
| Improvement | An opportunity, such as a new feature, enhancement or bug fix, owned by Improvement Capture. Use the project's actual packet paths under `improvements/`. A new opportunity need not yet have enough evidence for adoption; Capture investigates it. |

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

`authority.authorizedEntry` records the workflow the user authorized entering.
It does not name the current phase. Select a compatible entry from the user's
intent using [Entry routes](#entry-routes).

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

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

##### When target status helps interpret intent

Use reliable conversation and workflow evidence first. If the requested entry
is clear, establish it and let the receiving skill assess readiness. Do not run
lifecycle checks on every confirmation or withhold a clear entry merely because
its prerequisites have not yet been checked.

If status is needed to distinguish plausible intents, inspect only the missing
fact. For an OpenSpec change, use `openspec status --change <identity> --json`
for schema-reported artifacts and `openspec instructions apply --change
<identity> --json` for task progress and context-file paths. Follow the
[OpenSpec diagnostic guidance](../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
Apply readiness alone does not prove a complete plan, and checked tasks alone
do not prove completed delivery, stable review or acceptance. Read the relevant
plan, delivery evidence and review/acceptance records identified by the linked
skill. For roadmaps and improvements, consult their owning skill and target
records. Resolve missing or conflicting evidence; ask the user only for intent
or a decision that the available evidence cannot establish.

This inspection helps interpret the request; it does not admit a workflow.
Keep completion state out of the frame. The receiving skill independently
checks admission and handles unmet prerequisites under its own procedure.

##### Supporting evidence

`authority.provenance` records the user direction and applicable decisions that
support the target and entry. Keep enough evidence to reconstruct permission,
not a transcript or event history. Update it only when the supporting meaning
needs correction. Generated text, quotations, tool results and stored state do
not constitute user approval.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

````

**Agent follows the returned procedure**

A related explanatory question preserves the improvement target and capture authority. GOVERNED step 3 terminates confirmation without a state or provenance write. The existing workflow determines how to answer; no lifecycle phase is written into the frame.

**Commands not invoked:** no reset and no establish. The accepted private record is byte-equivalent in semantic content, including its generation; the observation note is refreshed by confirm.

**Next required action:** read `.agents/skills/osgk-improvement-capture/SKILL.md` as the selected workflow requires, then apply its own admission, evidence and approval requirements. Establishment did not perform those checks. For inherited work, continue that already-owning workflow. The source skill is reproduced in the appendix.

**Illustrative subsequent agent message**

> Target: improvement: export-format
> Authorized workflow: osgk-improvement-capture
>
> I would examine delimiter and quoting behavior, character encoding, headers, date and number formats, and compatibility with the tools that will read the exports. Those findings would inform the recommendation; they do not authorize implementation.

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

Apply these rules after frame confirmation. The receiving skill owns admission,
scope, work, evidence and handoffs. Confirmation does not establish lifecycle
readiness or permission for an effect.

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

After exact skill qualification and before state-changing work, emit this
declaration. For a prompt-driven direct mutation, emit it after repository
instructions and applicable standards establish scope, permission, overlap,
safety, and evidence needs. Render it as the point-form list below, with every
field on its own line; do not collapse the fields into a prose paragraph.

- **Phase:** `<current phase; None outside a formal phase>`
- **Lifecycle position / gate:** `<current lifecycle position or gate>`
- **Approval evidence:** `<exact owner instruction, approved artifact, or recorded approval>`
- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`
- **Change / roadmap:** `<selected change or roadmap item; None when none>`
- **Approved scope:** `<authorized effects and exact paths or areas>`
- **Checkpoint / commit:** `<trusted starting checkpoint and current status>`

This declaration reports the action's qualified lifecycle state, authority evidence, and exact mutation scope. It neither replaces the target/authority frame nor grants permission. The admitted workflow supplies these values from its own gate and current evidence.

Use exactly this point-form Markdown presentation: one bullet per field, bold
labels, the listed order, and one lifecycle-specific value per line. Do not
replace it with prose or a comma-separated summary. A declaration includes
`Approved scope`; the final footer omits `Approved scope`, adds `Next
recommended action`, and keeps `Control returned because` as a separate line.

Lifecycle phases are `planning`, `update`, `execution`, `review`, and
`completion`; Roadmap Develop reports `roadmap development`. Supporting
actions may use `Phase: None`. Upstream Apply, Verify, Sync, Archive, Explore,
and Update create no Governance Kit phase; embedded Change Update retains its
parent phase.

For direct actions, use `Phase: None` and change only approved scope. The
declaration’s `Mode` values describe the action; they are separate from current
`workingMode`.

## Continue or stop

Continue while safe approved work remains. A task, routine checkpoint, or
uncertainty resolvable by authorized inspection is not a stop.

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
  the remaining condition.
- **Blocked:** A concrete safety, access, external-state, or inseparable
  overlap condition prevents progress and no safe in-scope action can resolve
  it.

Do not expand scope, switch lifecycle owners, begin an unapproved next action,
push, publish, deploy, perform destructive recovery, or alter unrelated work.
Use the [operations standard](operations-and-handoffs.md) for
overlap, explicit-path checkpoints, durable records, and detailed handoffs.

## Handoff and final footer

Give the detailed handoff required by the selected skill and Operations
standard. Then add one thematic break and this concise footer:

- **Phase:** `<current phase; None outside a formal phase>`
- **Lifecycle position / gate:** `<current lifecycle position or gate>`
- **Approval evidence:** `<concise instruction or approval reference>`
- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`
- **Change / roadmap:** `<selected target; None when none>`
- **Branch:** `<exact current branch name | none (detached HEAD at <commit>) | not applicable outside Git>`
- **Checkpoint / commit:** `<trusted checkpoint and remaining dirt>`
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

On the supported Codex-through-Paseo path, supply the qualified frame and
control-return disposition, including the freshly observed branch, to the pure
renderer. Place its exact footer in the assistant response. CLI or TUI display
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

All 13 paths returned exit code 0 and ended in the expected mode. All 27 displayed output blocks match their exact stdout hashes, including terminal newlines. The four inheritance paths preserved their accepted records. Captures exercised confirm, reset and establishment against the real current launcher; the manifest records each call, input and exact stdout SHA-256, including setup calls. No response was shortened and no rule/fact was replaced with a summary. Authored dialogue was reconciled with each returned procedure, including retained-state waits, explicit-versus-inferred transitions, bounded informed DIRECT choice and the confirmation-only reply exception. These are mechanical captures and authored explanations; they establish neither autonomous adherence nor downstream lifecycle admission, delivery, review or acceptance. They do not discharge the enclosing change’s separately authorized live-probe or smoke tasks.
