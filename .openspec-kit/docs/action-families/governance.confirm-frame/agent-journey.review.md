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
| Facts shown | `git.branch`, `git.branch-target`, `worktree.identity` Collected through the shared catalog only if missing. |
| Rule: frame decision rules | [Canonical section](../../../templates/agents-block.md#frame-decision-rules); link delivered, body not inserted. |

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

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Determine the intended working mode/frame.**
   Use the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules).
   - For standalone questions or information requests outside active authorized work, select READ-ONLY.
   - If the owner is answering a previous Governance question, interpret the answer together with that question and applicable current context. Do not repeat a decision the owner has already supplied.
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - If the intended work mode, GOVERNED target or authorized entry/workflow is unclear or only implied, ask a direct question identifying the missing decision and return control without beginning dependent work.

2. **Submit the complete, authorized state.**
   Use `./osgk governance.confirm-frame establish` from the root at the Canonical worktree (`worktree.identity`) path, even when other work happens in a worktree, with the [canonical submission arguments](../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance.
   Follow the returned instructions.

### Facts

#### Git branch (`git.branch`)

Branch:

```
change/example-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

#### Branch target (`git.branch-target`)

No branch target

Source: named openspec/changes/<name>/.openspec.yaml path checks for the current change branch · freshness: `every-confirmation`

Use: Evidence only; it does not select the target.

#### Canonical worktree (`worktree.identity`)

Path:

```
/SAMPLE/worktree
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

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
| Rule: working mode guidance | [Canonical section](../../../templates/agents-block.md#working-mode-guidance); link delivered, body not inserted. |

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
| Facts shown | `git.branch`, `git.branch-target`, `worktree.identity` Collected through the shared catalog only if missing. |
| Rule: frame decision rules | [Canonical section](../../../templates/agents-block.md#frame-decision-rules); link delivered, body not inserted. |
| Rule: working mode guidance | [Canonical section](../../../templates/agents-block.md#working-mode-guidance); link delivered, body not inserted. |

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

Use when a working state is already established. Apply the current instructions supplied by the qualified integration directly. Manual diagnostics and recovery after missing, failed or uncertain delivery remain available; they are not the routine healthy path.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Assess the latest owner response.**
   - If answering a previous Governance question, interpret the answer together with the question, current mode/frame and applicable owner direction. Do not repeat a decision already supplied.
   - If the owner asks a question about the current work or requests different formatting, without new direction, restriction or proposed scope change, retain the qualified frame, skip to step 4 and answer. Do not switch to READ-ONLY merely to explain ongoing governed work.
   - For feedback, factual inputs, directions, approvals, waivers or restrictions, proceed to step 2. A question that also requests broader work is not information-only.

2. **Determine whether the owner intends to continue or change the mode/frame.**
   Use the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules).
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - Assess actual owner direction, new restrictions, proposed scope and any missing approvals.
   - Decide separately whether the owner changed frame authority or gave permission for a workflow action. The workflow handles its approvals, waivers, restrictions and gates. A permitted automatic handoff retains the originating authorized entry, while the receiving workflow independently checks its admission and effects.
   - If the intended mode, GOVERNED target, authorized entry/workflow or materially expanded DIRECT scope is unclear or only implied, ask a direct question identifying the missing decision before beginning dependent work.

3. **Retain or submit the working state.**
   If this procedure determines that the qualified current working mode and any governed frame should remain unchanged, continue the authorized work without invoking the confirmation CLI to retrieve confirmation or resubmit that state. Proceed to step 4 under that unchanged state. For a genuine establishment or change, submit the complete, authorized modified state through `./osgk governance.confirm-frame establish` from the root at the Canonical worktree (`worktree.identity`) path, even when other work happens in a worktree, using the [canonical submission arguments](../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance. The command checks the state against current evidence. Do not submit a guessed state while a necessary decision remains unresolved. An approval, restriction or reaffirmation within the same target and entry is not a reason to resubmit or rewrite provenance.

   When recovery requires a new determination, use the owner’s still-applicable authority, not a later question or formatting request, to establish provenance. If the same recovery command fails again without new evidence, use the existing diagnostic procedure or report the blocker rather than repeating the command.

4. **Start or continue work under the new or existing mode/frame.**
   Apply the [working mode guidance](../../../../AGENTS.md#working-mode-guidance) for the selected mode. Before starting the work, obtain any missing approval for the specific actions and satisfy the selected workflow’s entry requirements.

### Facts

#### Git branch (`git.branch`)

Branch:

```
change/example-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

#### Branch target (`git.branch-target`)

No branch target

Source: named openspec/changes/<name>/.openspec.yaml path checks for the current change branch · freshness: `every-confirmation`

Use: Evidence only; it does not select the target.

#### Canonical worktree (`worktree.identity`)

Path:

```
/SAMPLE/worktree
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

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

The distributed [agents-block template](../../../templates/agents-block.md#frame-decision-rules) maintains the stable rules and working mode guidance. The managed [AGENTS block](../../../../AGENTS.md#frame-decision-rules) is generated as an identical copy. Edit the template, then regenerate this catalog and the root block. Do not edit the generated copy.

The three action views serve procedures and **reference-only rules**. Hosted projects load AGENTS at session initialization and ordinarily keep Governance policy stable during work. Actions refer to that policy instead of repeating it; actual required loaded policy and continuing context must be qualified; no routine reread or new receipt store is introduced. Kit self-development changes need explicit development-time snapshot checks or a fresh test session where necessary, not extra hosted-project machinery. References grant no assessment or effect permission. See the [runtime trial contract](../../agent-action-runtime.md#generated-stable-rules) for the stable-policy baseline, development-time mitigation and independent authority safeguards.

Count the complete request, not just injected text. The predecessor fourteen-request/six-entry 6R-to-14R illustration applied only to shared Frame Decision Rules. Expanded R includes common and all four mode branches; old entries did not each contain every branch. Recompute whole-request exposure rather than claiming that earlier illustration measures the expanded placement. Reference-only action sizes do not establish that the effective host request contains the required policy. Counts are source text, not measured tokens, cache behavior, billing or savings. Actual host observations, full effective parity and all five trial cases remain gated; missing or stale essential context blocks dependent work; source text and cache counters alone do not prove loading. Injection stays suspended; no activation follows generation.
