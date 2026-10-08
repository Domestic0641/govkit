<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Agent instruction journey

[Overview](README.md) · [Command routes](command.review.md)

This is a realistic source-derived walkthrough, not a live-agent transcript. Every stage shows automatic delivery or an actual submission → observations → selected route → assembled procedure/facts/rules → received instructions → next agent step. Automatic pre-model context is not a model-issued tool call. Example values are explicitly hypothetical; the actual runtime uses the same output formatter. Other modes have their own [action pages](README.md#action-pages).

## Scenario

An owner wants an agent to Execute an already reviewed change called example-change. The worktree is on change/example-change. First we start with no usable confirmation history, then submit a resolved determination, then continue on a later turn. This example does not grant permission or prove that an agent actually followed the instructions.

Managed AGENTS directs the agent to follow current Governance instructions supplied before answers or dependent work. The qualified Pi integration assembles Establish or the matching continuation before the first model request for each human message. An answer needed to finish an unresolved confirmation question continues that confirmation under the shared exception; an ordinary workflow answer confirms normally. Fresh automatic context supplies Establish; healthy unchanged continuation requires no retrieval or re-establishment. Clear complete authorized states may submit directly; uncertainty requires owner clarification or pure on-demand target evidence.

## 1. Governance instructions arrive automatically

A new user turn asks for work on an example change. No usable prior determination exists.

### Integration delivers before the model request

The qualified Pi before_agent_start/context hooks assemble and project these instructions. No agent-issued retrieval occurs. Native custom-entry and delivery receipts remain separate from semantic validation, provider acceptance and disk durability.

### Command observes and checks

The command reads repository/worktree/branch and checks the Pi session context. There is no reusable determination. Establish requests branch only; native GOVERNED submission independently qualifies current target evidence.

Command-owned observations: `repository.identity`, `worktree.identity`, `git.branch`. These precede action selection and are not internal action facts.

### Command routes

**Condition:** No reusable current determination; establish fresh.

**Selected route:** `fresh` → **action:** [establish-frame](establish-frame.review.md). The projection reads the same route entry that execution uses.

### Instructions are assembled

| Ingredient | Source / delivery |
| --- | --- |
| Mode/frame summary | No usable prior determination; the command reports this rather than inventing a frame. |
| Procedure | [establish-frame.md](../../../config/agent-actions/governance/procedures/establish-frame.md) |
| Facts shown | `git.branch` Collected through the shared catalog only if missing. |
| Rule: frame decision rules | [Canonical section](../../../standards/governed-routing.md#frame-decision-rules); body inserted. |

### What the agent receives

The selected instruction body is below, using the shared formatter with sample frame/facts and hypothetical recording status. For automatic stages this illustrates pre-model delivery, not a real tool call. On the Pi path the adapter subsequently adds the actual append outcome; this source preview cannot claim a performed write.

<details>
<summary>Read the complete rendered instructions for this step</summary>

## Command result

- **Working mode:** not established
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.establish-frame

## Agent instructions

### Establish Working State

Use this procedure when there is **no established working state**.

Establishment requires authentic owner direction sufficient for the determination. Obtain any missing owner decision before submitting or relying on it. Do not perform work that depends on unresolved confirmation; narrow inspection needed to resolve it may continue.

1. Apply the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules) to the latest owner direction and conversation context. Obey stops, reduced scope and withdrawn permission immediately. Determine the working mode and, for GOVERNED, target, authorized entry and provenance.

2. If DIRECT is proposed for project-changing work, recommend GOVERNED, explain the implications of proceeding outside governed planning, review and acceptance, and obtain the owner's informed bounded DIRECT choice unless already clearly supplied.

3. If there is not enough clarity or information to determine the working mode or GOVERNED frame, use any applicable escalation:

   - **Owner clarification:** ask the specific missing decision or approval. End the response with exactly:

     `Governance clarification: <specific question>?`

     Approval authorizes only the proposed step. Rejection grants none. If the answer remains unclear, ask a new explicit question.

   - **Target evidence:** retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish relevant candidates.

     Treat the result as evidence only. If archive conflict or detailed source coverage materially affects the determination, inspect the structured `--json` result. If ambiguity remains, ask the owner.

4. Submit the complete authorized state through `./osgk governance.confirm-frame establish`, supplying `--mode` and, for GOVERNED, `--target`, `--entry` and `--provenance` as described in the [canonical Submission section](../../../../AGENTS.md#submission). Supply `--roadmap` only where applicable. The command constructs and validates the strict semantic state.

5. Follow the selected post-validation instructions. On failure, follow the reported recovery outcome and do not blindly retry.


### Frame Decision Rules

Use these rules to determine the working mode and, for GOVERNED work, its frame.

#### Working mode

Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behavior, architecture, policies and workflow rules that define or govern those capabilities. Substantive changes to protected project meaning are project-changing work even when made only in documentation.

- **GOVERNED** develops or changes project capabilities or protected project meaning through governed lifecycle workflows.
- **OPERATE** uses an established capability for its accepted purpose. Changing its behavior or contract is project-changing work.
- **DIRECT** develops or changes project capabilities or protected project meaning outside governed lifecycle workflows.
- **READ-ONLY** covers standalone information or inspection without mutation or operational effects, outside already-authorized GOVERNED, OPERATE or DIRECT work.

Questions and inspection related to active GOVERNED, OPERATE or DIRECT work retain that mode unless authentic owner direction changes it. Do not select another mode merely because a GOVERNED frame is unresolved.

#### GOVERNED frame

A GOVERNED frame consists of three structural elements: **target**, **authorized entry**, and **authority provenance**.

##### Target

The target is the exact roadmap, improvement or change that the governed work concerns. A target may be **new or existing**.

Identify its kind and identity from authentic owner direction. Branch state may help interpret an owner reference, such as “the current change,” but does not by itself establish owner intent or permission.

If target identity or kind cannot be determined from current context, or repository evidence is needed to resolve the owner's intended target, retrieve target evidence or ask the owner.

| Target type | Definition |
| --- | --- |
| **Roadmap** | A strategic objective covering project priorities, sequencing, dependencies or coordinated changes. |
| **Improvement** | An opportunity to investigate or record, such as a feature, enhancement or defect. |
| **Change** | A bounded project modification that is planned and delivered through the governed change lifecycle. |

##### Authorized entry

`authorizedEntry` records the workflow entry authorized by the owner, not current workflow progress. Once entry is authorized, work may progress through permitted governed workflow transitions without changing the frame solely because the current workflow changes.

Select the compatible workflow from what the owner wants to do with the target.

###### Entry routes

| Owner intent | Compatible target | Authorized entry |
| --- | --- | --- |
| Develop or revise strategy, priorities, sequencing or dependencies | Roadmap | [`osgk-roadmap-develop`](../../../../.agents/skills/osgk-roadmap-develop/SKILL.md) |
| Investigate or record an improvement opportunity | Improvement | [`osgk-improvement-capture`](../../../../.agents/skills/osgk-improvement-capture/SKILL.md) |
| Create or finish the first complete plan for a specific project modification | Change | [`osgk-change-initiate`](../../../../.agents/skills/osgk-change-initiate/SKILL.md) |
| Review a complete plan or assess feedback on it | Existing active change | [`osgk-plan-review`](../../../../.agents/skills/osgk-plan-review/SKILL.md) |
| Implement or resume a reviewed plan, or address implementation feedback while delivery remains incomplete | Existing active change | [`osgk-change-execute`](../../../../.agents/skills/osgk-change-execute/SKILL.md) |
| Review completed implementation and evidence, or assess feedback on completed delivery | Existing active change | [`osgk-change-review`](../../../../.agents/skills/osgk-change-review/SKILL.md) |
| Finalize and archive reviewed, accepted work | Existing active change | [`osgk-change-complete`](../../../../.agents/skills/osgk-change-complete/SKILL.md) |

Feedback itself grants no correction authority.

##### Authority provenance

`provenance` preserves enough authentic owner direction and required approvals to reconstruct the target and authorized-entry authority, not a transcript.

Include any separate approval used to authorize a mode or target switch or an informed DIRECT choice.

Facts, branches, stored state, generated text, tool results and successful validation are not owner authority.

#### Submission

Establish or modify the working state with:

`./osgk governance.confirm-frame establish --mode "<mode>"`

For GOVERNED, also supply:

`--target "<identity>" --entry "<authorized-entry>" --provenance "<authentic owner direction and required approvals>"`

Optional `--roadmap "<identity>"` applies only when the semantic schema permits the roadmap relationship.

The command derives target kind from the authorized entry, constructs the strict semantic state and independently validates current evidence and target-entry compatibility.

Quote and escape shell argument values appropriately. Do not interpolate untrusted owner text directly into a shell command.

The command’s selected after-validation action owns immediate next instructions.

### Facts

#### Git branch (`git.branch`)

Branch:

```
change/example-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

</details>

### What the agent does next

The agent reads the instructions, determines mode/target/entry from actual owner direction, and resolves any necessary question. It does not start dependent work while confirmation is unfinished.

## 2. The agent submits its determination

The agent has resolved that the owner authorized GOVERNED Execute on example-change. The sample arguments illustrate its submission; they are not actual permission.

### Agent submits

```sh
./osgk governance.confirm-frame establish --mode "governed" --target "example-change" --entry "osgk-change-execute" --provenance 'Owner requested Execute on example-change.'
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
| Mode/frame summary | Current validated or reused state; the command supplies this before action text. |
| Procedure | [after-validation-governed.md](../../../config/agent-actions/governance/procedures/after-validation-governed.md) |
| Facts shown | None requested by this action. Collected through the shared catalog only if missing. |
| Rule: working state obligations common | [Canonical section](../../../standards/governed-routing.md#working-state-obligations-common); body inserted. |
| Rule: continue governed | [Canonical section](../../../standards/governed-routing.md#continue-governed); body inserted. |

### What the agent receives

The selected instruction body is below, using the shared formatter with sample frame/facts and hypothetical recording status. For automatic stages this illustrates pre-model delivery, not a real tool call. On the Pi path the adapter subsequently adds the actual append outcome; this source preview cannot claim a performed write.

<details>
<summary>Read the complete rendered instructions for this step</summary>

## Command result

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized entry:** osgk-change-execute
Determination semantically validated; session recording is separate.
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.after-validation-governed

## Agent instructions

### After validation — GOVERNED

Use the validated GOVERNED state in Command result. Apply the
[common obligations](../../../../AGENTS.md#working-state-obligations-common) and
[GOVERNED obligations](../../../../AGENTS.md#continue-governed).
Validation grants neither effect permission nor native persistence.


### Working-state obligations common

Apply these obligations only for the current established or successfully validated
working mode. Their presence does not establish a state, complete assessment or
supply permission. Follow the owner's current stops, restrictions and limits.

Apply only the matching mode subsection. A mode or validated frame describes the
work; it does not authorize effects. Preserve applicable shared workflow rules,
authentic owner scope and the receiving workflow or capability's own safeguards.

### Continue GOVERNED

Generated entry location: [AGENTS.md — GOVERNED obligations](../../../../AGENTS.md#continue-governed).

For initial work or a genuinely new target or authorized entry, read the selected
entry skill and follow its independent admission checks.

For the same continuing governed work, resume the actual current workflow rather
than restarting authorizedEntry. The recorded entry is not workflow progress.

If the current workflow position is unclear, use workflow records, predecessor
results and current owner direction. Stop affected work if it cannot be resolved
safely. The receiving workflow owns scope, permission, readiness, placement,
evidence, checkpoint, handoff and stopping requirements.

</details>

### What the agent does next

The agent follows the selected workflow’s independent admission and action-scope checks. It continues existing workflow progress rather than restarting the recorded entry.

## 3. Continuation instructions arrive automatically

The owner sends another related message. Matching usable Pi history contains the earlier GOVERNED determination.

### Integration delivers before the model request

The qualified Pi before_agent_start/context hooks assemble and project these instructions. No agent-issued retrieval occurs. Native custom-entry and delivery receipts remain separate from semantic validation, provider acceptance and disk durability.

### Command observes and checks

The command reads its location observations and qualifies matching session/worktree/conversation-branch/source history and visible terminal results. It can reuse the determination as context. It does not interpret the new message.

Command-owned observations: `repository.identity`, `worktree.identity`, `git.branch`. These precede action selection and are not internal action facts.

### Command routes

**Condition:** Reusable GOVERNED determination is available as context.

**Selected route:** `continue-governed` → **action:** [continue-governed](continue-governed.review.md). The projection reads the same route entry that execution uses.

### Instructions are assembled

| Ingredient | Source / delivery |
| --- | --- |
| Mode/frame summary | Current validated or reused state; the command supplies this before action text. |
| Procedure | [continue-or-modify-frame.md](../../../config/agent-actions/governance/procedures/continue-or-modify-frame.md) |
| Facts shown | `git.branch` Collected through the shared catalog only if missing. |
| Rule: frame decision rules | [Canonical section](../../../standards/governed-routing.md#frame-decision-rules); body inserted. |
| Rule: working state obligations common | [Canonical section](../../../standards/governed-routing.md#working-state-obligations-common); body inserted. |
| Rule: continue governed | [Canonical section](../../../standards/governed-routing.md#continue-governed); body inserted. |

### What the agent receives

The selected instruction body is below, using the shared formatter with sample frame/facts and hypothetical recording status. For automatic stages this illustrates pre-model delivery, not a real tool call. On the Pi path the adapter subsequently adds the actual append outcome; this source preview cannot claim a performed write.

<details>
<summary>Read the complete rendered instructions for this step</summary>

## Command result

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized entry:** osgk-change-execute
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.continue-governed

## Agent instructions

### Continue or Modify Working State

Use this procedure when a working state is already established.

Any modification requires authentic owner direction sufficient for the modified determination. Obtain any missing owner decision before submitting or relying on it. Do not perform work that depends on unresolved confirmation; narrow inspection needed to resolve it may continue.

1. Apply the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules) to the latest owner direction, conversation context and current working state. Obey stops, reduced scope and withdrawn permission immediately.

2. Determine whether the established state remains applicable. Questions, feedback and inspection do not themselves change it.

3. If a modification is proposed, obtain any additional required approval:

   - **Mode or target switch:** if the working mode or GOVERNED target would change, obtain explicit owner approval to switch from the current mode or target before submission. Merely naming the proposed destination is not sufficient.

     Clear direction for another compatible authorized entry on the **existing GOVERNED target** requires no additional mode/target switch approval.

   - **DIRECT:** if DIRECT is proposed for project-changing work, recommend GOVERNED, explain the implications of proceeding outside governed planning, review and acceptance, and obtain the informed bounded DIRECT choice.

     One explicit owner answer may satisfy both the switch approval and DIRECT approval when it clearly covers both.

4. If there is not enough clarity or information to determine the modified working mode or GOVERNED frame, use any applicable escalation:

   - **Owner clarification:** ask the specific missing decision or approval and end with the exact `Governance clarification:` marker.

   - **Target evidence:** retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish relevant candidates.

     Treat the result as evidence only. Use `--json` when archive conflict or detailed source coverage materially affects the determination. Ask the owner if ambiguity remains.

5. If a modified state is complete and authorized, submit it through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../AGENTS.md#submission). Follow the returned post-validation action. Do not continue under the previous state’s instructions.

6. If no modification is required, apply the [common working-state obligations](../../../../AGENTS.md#working-state-obligations-common) and the matching mode obligations referenced with this action.


### Frame Decision Rules

Use these rules to determine the working mode and, for GOVERNED work, its frame.

#### Working mode

Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behavior, architecture, policies and workflow rules that define or govern those capabilities. Substantive changes to protected project meaning are project-changing work even when made only in documentation.

- **GOVERNED** develops or changes project capabilities or protected project meaning through governed lifecycle workflows.
- **OPERATE** uses an established capability for its accepted purpose. Changing its behavior or contract is project-changing work.
- **DIRECT** develops or changes project capabilities or protected project meaning outside governed lifecycle workflows.
- **READ-ONLY** covers standalone information or inspection without mutation or operational effects, outside already-authorized GOVERNED, OPERATE or DIRECT work.

Questions and inspection related to active GOVERNED, OPERATE or DIRECT work retain that mode unless authentic owner direction changes it. Do not select another mode merely because a GOVERNED frame is unresolved.

#### GOVERNED frame

A GOVERNED frame consists of three structural elements: **target**, **authorized entry**, and **authority provenance**.

##### Target

The target is the exact roadmap, improvement or change that the governed work concerns. A target may be **new or existing**.

Identify its kind and identity from authentic owner direction. Branch state may help interpret an owner reference, such as “the current change,” but does not by itself establish owner intent or permission.

If target identity or kind cannot be determined from current context, or repository evidence is needed to resolve the owner's intended target, retrieve target evidence or ask the owner.

| Target type | Definition |
| --- | --- |
| **Roadmap** | A strategic objective covering project priorities, sequencing, dependencies or coordinated changes. |
| **Improvement** | An opportunity to investigate or record, such as a feature, enhancement or defect. |
| **Change** | A bounded project modification that is planned and delivered through the governed change lifecycle. |

##### Authorized entry

`authorizedEntry` records the workflow entry authorized by the owner, not current workflow progress. Once entry is authorized, work may progress through permitted governed workflow transitions without changing the frame solely because the current workflow changes.

Select the compatible workflow from what the owner wants to do with the target.

###### Entry routes

| Owner intent | Compatible target | Authorized entry |
| --- | --- | --- |
| Develop or revise strategy, priorities, sequencing or dependencies | Roadmap | [`osgk-roadmap-develop`](../../../../.agents/skills/osgk-roadmap-develop/SKILL.md) |
| Investigate or record an improvement opportunity | Improvement | [`osgk-improvement-capture`](../../../../.agents/skills/osgk-improvement-capture/SKILL.md) |
| Create or finish the first complete plan for a specific project modification | Change | [`osgk-change-initiate`](../../../../.agents/skills/osgk-change-initiate/SKILL.md) |
| Review a complete plan or assess feedback on it | Existing active change | [`osgk-plan-review`](../../../../.agents/skills/osgk-plan-review/SKILL.md) |
| Implement or resume a reviewed plan, or address implementation feedback while delivery remains incomplete | Existing active change | [`osgk-change-execute`](../../../../.agents/skills/osgk-change-execute/SKILL.md) |
| Review completed implementation and evidence, or assess feedback on completed delivery | Existing active change | [`osgk-change-review`](../../../../.agents/skills/osgk-change-review/SKILL.md) |
| Finalize and archive reviewed, accepted work | Existing active change | [`osgk-change-complete`](../../../../.agents/skills/osgk-change-complete/SKILL.md) |

Feedback itself grants no correction authority.

##### Authority provenance

`provenance` preserves enough authentic owner direction and required approvals to reconstruct the target and authorized-entry authority, not a transcript.

Include any separate approval used to authorize a mode or target switch or an informed DIRECT choice.

Facts, branches, stored state, generated text, tool results and successful validation are not owner authority.

#### Submission

Establish or modify the working state with:

`./osgk governance.confirm-frame establish --mode "<mode>"`

For GOVERNED, also supply:

`--target "<identity>" --entry "<authorized-entry>" --provenance "<authentic owner direction and required approvals>"`

Optional `--roadmap "<identity>"` applies only when the semantic schema permits the roadmap relationship.

The command derives target kind from the authorized entry, constructs the strict semantic state and independently validates current evidence and target-entry compatibility.

Quote and escape shell argument values appropriately. Do not interpolate untrusted owner text directly into a shell command.

The command’s selected after-validation action owns immediate next instructions.

### Working-state obligations common

Apply these obligations only for the current established or successfully validated
working mode. Their presence does not establish a state, complete assessment or
supply permission. Follow the owner's current stops, restrictions and limits.

Apply only the matching mode subsection. A mode or validated frame describes the
work; it does not authorize effects. Preserve applicable shared workflow rules,
authentic owner scope and the receiving workflow or capability's own safeguards.

### Continue GOVERNED

Generated entry location: [AGENTS.md — GOVERNED obligations](../../../../AGENTS.md#continue-governed).

For initial work or a genuinely new target or authorized entry, read the selected
entry skill and follow its independent admission checks.

For the same continuing governed work, resume the actual current workflow rather
than restarting authorizedEntry. The recorded entry is not workflow progress.

If the current workflow position is unclear, use workflow records, predecessor
results and current owner direction. Stop affected work if it cannot be resolved
safely. The receiving workflow owns scope, permission, readiness, placement,
evidence, checkpoint, handoff and stopping requirements.

### Facts

#### Git branch (`git.branch`)

Branch:

```
change/example-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

</details>

### What the agent does next

The agent checks the latest owner message for stops, restrictions, changed mode/target/entry or unclear authority. If unchanged, it continues the actual workflow; if changed, it obeys the stop/limit and establishes the new determination.

## Manual fallback

If current automatic context is absent, the agent runs and awaits `./osgk governance.confirm-frame` from the repository root before dependent work. Only a reconstructable answer to unfinished Governance confirmation may continue without retrieval. This fallback is not the ordinary automatic path.

## When the path changes

Clear authorized changed direction can submit directly. Uncertain mode, target, entry, permission or applicability uses direct owner clarification and, where needed, pure target facts. Mode/target switches require explicit approval from the prior state. New/fork/tree/mismatched or unusable history selects establishment instead of continuation. Failed input/checks return a diagnostic and fix, not a recovery action; dependent work stops. Proven pre-serving CLI input rejection permits only a corrected sufficiently authorized submission; partial or uncertain outcomes require narrow diagnosis without replay. Related discussion does not itself change the target or mode.

## Auditing real received output

These examples show source-derived automatic delivery and typed CLI submission, not an actual model's behavior. Candidate evidence separately contains a captured SDK journey showing full stdout and post-append status. That non-model evidence proves mechanical serving within its conditions, not authentic permission or actual ordinary Pi/Paseo compliance. Owner comprehension and live qualification remain separate gates.
## Delivered input and internal continuation — candidate source preview

Ordinary before_agent_start preparation is bound once to finalized native user input at context. Direct queued steering/follow-up may bypass that hook; context recognizes new active-branch native user IDs even after previous delivery retirement. Distinct identical inputs and ordered batches retain every restriction. Queue acceptance is not delivery, permission or retrospective control of in-flight tools. Native Pi follow-up does not establish Paseo-facing availability.

Internal tool/model cycles do not assemble another entry. A finalized successful native assistant response, also present in outgoing context, permits entry-to-work presentation only; it proves neither completed assessment nor permission. Unchanged continuation needs no semantic submission or acknowledgement. Source/session/worktree/ancestry and receipt checks remain, including after body retirement.

A queued Governance answer needs its exact predecessor and full-current-branch consumption/failure/supersession checks. Failed automatic delivery pauses dependent effects while permitting bounded qualified manual recovery. Only the exact successful finalized native and outgoing current manual result can supersede failure guidance; lost/modified/stale results cannot. Failure history and recording uncertainty remain.

This walkthrough has no observed occurrence, assembly, receipt or request-inclusion counts. Those are distinct later proof obligations, not inferred from this preview. Changed-render owner review precedes fixtures; live correctness and comparison each require separate authorization. Injection remains suspended.

## Generated stable rules — trial placement

The managed [AGENTS block](../../../../AGENTS.md#frame-decision-rules) and distributed [template](../../../templates/agents-block.md#frame-decision-rules) contain stable rules and working-state obligations generated from one [canonical governed-routing source](../../../standards/governed-routing.md#working-state-obligations). Edit the canonical source, then regenerate this catalog and both managed copies. Do not edit generated rules separately.

The nine views above still serve complete instructions, including rules. **This candidate does not omit dynamic duplicates.** Post-validation procedure sources now use short fixed prompts and every action references relevant AGENTS sections; full serving includes common/matching obligations until actual loading is qualified. Actual matching host loading remains unqualified; these previews and disk files do not prove it. See the [runtime trial contract](../../agent-action-runtime.md#generated-stable-rules--trial-placement) for future loaded-plus-dynamic composition, missing/stale fallback and independent authority safeguards.

Count the complete request, not just injected text. The predecessor fourteen-request/six-entry 6R-to-14R illustration applied only to shared Frame Decision Rules. Expanded R includes common and all four mode branches; old entries did not each contain every branch. Recompute whole-request exposure rather than claiming that earlier illustration measures the expanded placement. The current self-contained fallback may repeat the host-loaded body. Counts are source text, not measured tokens, cache behavior, billing or savings. Host loading, full effective parity and all five trial cases remain gated. Injection stays suspended; no activation follows generation.
