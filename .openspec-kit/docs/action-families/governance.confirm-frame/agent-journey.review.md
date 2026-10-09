<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Agent instruction journey

[Overview](README.md) · [Command routes](command.review.md)

This is a realistic source-derived walkthrough, not a live-agent transcript. Every stage shows automatic delivery or an actual submission → observations → selected route → assembled procedure/facts/rules → received instructions → next agent step. Automatic pre-model context is not a model-issued tool call. Example values are explicitly hypothetical; the actual runtime uses the same output formatter. All four modes use the same continuation and post-validation [action pages](README.md#action-pages); the displayed mode determines which AGENTS obligations apply.

## Scenario

An owner wants an agent to Execute an already reviewed change called example-change. The worktree is on change/example-change. First we start with no usable confirmation history, then submit a resolved determination, then continue on a later turn. This example does not grant permission or prove that an agent actually followed the instructions.

Managed AGENTS directs the agent to follow current Governance instructions supplied before answers or dependent work. The qualified Pi integration assembles Establish or the matching continuation before the first model request for each human message. A clarification answer is ordinary new human input, interpreted with its preceding question; no marker or consumption bypass is required. Fresh automatic context supplies Establish; healthy unchanged continuation requires no retrieval or re-establishment. Clear complete authorized states may submit directly; uncertainty requires owner clarification or pure on-demand target evidence.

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
| Rule: frame decision rules | [Canonical section](../../../standards/governed-routing.md#frame-decision-rules); link delivered, body not inserted. |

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
Use when no working state is established.
Complete the necessary mode/frame assessment before responding or starting dependent work. Interpret the latest human message in its conversational context, including any answer to a previous Governance question.
While required confirmation or permission is unresolved, pause dependent work. Narrow inspection needed to resolve the question may continue. Obey stops, restrictions and withdrawn permission immediately.
If confirmation fails, pause dependent work and follow the reported recovery instructions; do not retry blindly.
1. **Determine the intended working mode/frame.**
   Use the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules).
   - For a standalone question or information request outside active authorized work, select READ-ONLY.
   - If the owner is answering a previous Governance question, interpret the answer together with that question and applicable current context. Do not repeat a decision the owner has already supplied.
   - Retrieve `./osgk actions facts --fact target.catalog` only when repository evidence is needed to identify or distinguish candidate targets. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - If the intended mode, GOVERNED target or authorized entry/workflow remains unclear or implied, ask one direct question identifying the missing decision. No special question marker is required. Return control without beginning dependent work.
2. **Submit the complete authorized state.**
   Use `./osgk governance.confirm-frame establish` with the [canonical submission arguments](../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance.
   Apply the returned post-validation instructions and the applicable [working mode guidance](../../../../AGENTS.md#working-mode-guidance). Semantic validation does not itself grant permission for effects.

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

**Selected route:** `validated-governed` → **action:** [after-validation](after-validation.review.md). The projection reads the same route entry that execution uses.

### Instructions are assembled

| Ingredient | Source / delivery |
| --- | --- |
| Mode/frame summary | Current validated or reused state; the command supplies this before action text. |
| Procedure | [after-validation.md](../../../config/agent-actions/governance/procedures/after-validation.md) |
| Facts shown | None requested by this action. Collected through the shared catalog only if missing. |
| Rule: working mode guidance | [Canonical section](../../../standards/governed-routing.md#working-mode-guidance); link delivered, body not inserted. |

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

governance.after-validation

## Agent instructions

### After validation

Begin or continue work in the newly established working mode or GOVERNED frame indicated above. Follow the corresponding [working mode guidance](../../../../AGENTS.md#working-mode-guidance).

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

**Selected route:** `continue-governed` → **action:** [continue-frame](continue-frame.review.md). The projection reads the same route entry that execution uses.

### Instructions are assembled

| Ingredient | Source / delivery |
| --- | --- |
| Mode/frame summary | Current validated or reused state; the command supplies this before action text. |
| Procedure | [continue-or-modify-frame.md](../../../config/agent-actions/governance/procedures/continue-or-modify-frame.md) |
| Facts shown | `git.branch` Collected through the shared catalog only if missing. |
| Rule: frame decision rules | [Canonical section](../../../standards/governed-routing.md#frame-decision-rules); link delivered, body not inserted. |
| Rule: working mode guidance | [Canonical section](../../../standards/governed-routing.md#working-mode-guidance); link delivered, body not inserted. |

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

governance.continue-frame

## Agent instructions

### Continue or Modify Working State
Use when a working state is already established.
Assess each new human message in the relevant conversation before responding or starting dependent work. Internal tool and model continuations do not themselves initiate another Governance assessment.
While the current mode/frame, required decision or action permission is unresolved, pause dependent work. Narrow inspection needed to resolve the question may continue. Obey stops, restrictions and withdrawn permission immediately.
If confirmation fails, pause dependent work and follow the reported recovery instructions; do not retry blindly.
1. **Assess the latest human message.**
   - If answering a previous Governance question, interpret the answer together with the question, current mode/frame and applicable owner direction. Continue the unresolved decision without repeating an answered question.
   - If only requesting information, with no new direction, restriction or proposed scope change, skip to step 4 and answer under the existing mode/frame.
   - Otherwise proceed to step 2. A message that proposes broader work while asking about its implications is not information-only.
2. **Determine whether the mode/frame should continue or change.**
   Use the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules).
   - Assess actual owner direction, the current frame, new restrictions, proposed scope and any missing approvals.
   - Retrieve `./osgk actions facts --fact target.catalog` only when repository evidence is needed to distinguish the intended target. Use `--json` for material archive or source-coverage questions. Facts grant no authority.
   - If the intended mode, GOVERNED target, authorized entry/workflow or materially expanded DIRECT scope remains unclear, ask one direct question identifying the missing owner decision. No special question marker is required.
   - For project-changing work without explicit DIRECT selection, recommend GOVERNED. Do not infer DIRECT from urgency, small scope or “just fix it.” For explicit DIRECT, do not repeat the recommendation; qualify informed bounded action approval before effects.
3. **Retain or submit the working state.**
   - If the existing mode/frame remains applicable, retain it without semantic resubmission.
   - If the owner clearly authorizes a changed state, submit the complete state through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../AGENTS.md#submission), with faithful authority provenance and current native validation.
   - If the decision remains unresolved, pause dependent work and return the required question rather than submitting a guessed state.
4. **Continue under the applicable working mode.**
   Apply the [working mode guidance](../../../../AGENTS.md#working-mode-guidance).
   - GOVERNED resumes the actual admitted workflow/gate, not the original entry as a progress cursor.
   - OPERATE remains limited to an accepted purpose with sufficient scope and permission.
   - DIRECT remains within its informed bounded authorization and applicable safety requirements.
   - READ-ONLY performs no mutation or operational effects.
   Continue safe authorized work until completion, required handoff, a genuine blocker or a missing owner decision.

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

If current automatic context is absent, the agent runs and awaits `./osgk governance.confirm-frame` from the repository root before dependent work. An ordinary answer uses its conversational context; unresolved meaning still blocks dependent work. This fallback is not the ordinary automatic path.

## When the path changes

Clear authorized changed direction can submit directly. Uncertain mode, target, entry, permission or applicability uses direct owner clarification and, where needed, pure target facts. Mode/target switches require the approvals specified by the shared procedure, including its READ-ONLY and same-target entry-only exceptions. New/fork/tree/mismatched or unusable history selects establishment instead of continuation. Failed input/checks return a diagnostic and fix, not a recovery action; dependent work stops. Proven pre-serving CLI input rejection permits only a corrected sufficiently authorized submission; partial or uncertain outcomes require narrow diagnosis without replay. Related discussion does not itself change the target or mode.

## Auditing real received output

These examples show source-derived automatic delivery and typed CLI submission, not an actual model's behavior. Candidate evidence separately contains a captured SDK journey showing full stdout and post-append status. That non-model evidence proves mechanical serving within its conditions, not authentic permission or actual ordinary Pi/Paseo compliance. Owner comprehension and live qualification remain separate gates.
## Delivered input and internal continuation — candidate source preview

Ordinary before_agent_start preparation is bound once to finalized native user input at context. Direct queued steering/follow-up may bypass that hook; context recognizes new active-branch native user IDs even after previous delivery retirement. Distinct identical inputs and ordered batches retain every restriction. Queue acceptance is not delivery, permission or retrospective control of in-flight tools. Native Pi follow-up does not establish Paseo-facing availability.

Internal tool/model cycles do not prepare or project another Governance body. For example, the agent may read a file, inspect Git status and read a workflow instruction: all later requests use the loaded kernel, actual conversation/tool results and necessary workflow instructions, with no second dynamic CGF body. Missing/stale essential context blocks effects or uses existing qualified manual recovery. An assistant response or receipt proves neither completed assessment nor permission.

If the agent asks “Which change should I execute?”, it returns the applicable footer. The owner's answer is a new eligible input; ordinary assessment links it to that question, uses the supplied decision without repetition and retains unchanged state without submission or validates an authorized changed state. No terminal marker or new question-consumption record is created.

Delivered steering gets its own initial preparation/projection, including identical-text occurrences and ordered batches. Undelivered or canceled queue entries get none. Tool results are not owner inputs. Failed first projection is distinct from healthy later no-projection. Only positively qualified actual visible manual results supersede failure guidance; lost/stale output and recording uncertainty remain conservative.

### Ordinary clarification — illustrative response

Which change should I execute?

---

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized entry:** osgk-change-execute
- **Authority evidence:** SAMPLE: previously approved example work; new target unresolved.
- **Current workflow / gate:** Execute / target clarification pending.
- **Branch:** change/example-change
- **Checkpoint / commit:** SAMPLE only; no actual mutation or checkpoint.
- **Next recommended action:** Identify the intended change.

**Control returned because:** Approval required — the new target is unresolved.

The owner's “Continue example-change” reply is ordinary new input. Its actual authority and prior question determine applicability; this sample grants no effects.

This walkthrough has no observed occurrence, assembly, receipt or request-inclusion counts. Those are distinct later proof obligations, not inferred from this preview. Changed-render owner review precedes fixtures; live correctness and comparison each require separate authorization. Injection remains suspended.

## Generated stable rules

The managed [AGENTS block](../../../../AGENTS.md#frame-decision-rules) and distributed [template](../../../templates/agents-block.md#frame-decision-rules) contain stable rules and working mode guidance generated from one [canonical governed-routing source](../../../standards/governed-routing.md#working-mode-guidance). Edit the canonical source, then regenerate this catalog and both managed copies. Do not edit generated rules separately.

The three action views serve procedures and **reference-only rules**. Hosted projects load AGENTS at session initialization and ordinarily keep Governance policy stable during work. Actions refer to that policy instead of repeating it; actual required loaded policy and continuing context must be qualified; no routine reread or new receipt store is introduced. Kit self-development changes need explicit development-time snapshot checks or a fresh test session where necessary, not extra hosted-project machinery. References grant no assessment or effect permission. See the [runtime trial contract](../../agent-action-runtime.md#generated-stable-rules) for the stable-policy baseline, development-time mitigation and independent authority safeguards.

Count the complete request, not just injected text. The predecessor fourteen-request/six-entry 6R-to-14R illustration applied only to shared Frame Decision Rules. Expanded R includes common and all four mode branches; old entries did not each contain every branch. Recompute whole-request exposure rather than claiming that earlier illustration measures the expanded placement. Reference-only action sizes do not establish that the effective host request contains the required policy. Counts are source text, not measured tokens, cache behavior, billing or savings. Actual host observations, full effective parity and all five trial cases remain gated; missing or stale essential context blocks dependent work; source text and cache counters alone do not prove loading. Injection stays suspended; no activation follows generation.
