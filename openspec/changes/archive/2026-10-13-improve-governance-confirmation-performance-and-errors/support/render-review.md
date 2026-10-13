# Governance messages prepared for owner review

Implementation continues outside Pi on the preserved VPS lineage. These are current-source renders with representative state/diagnostic values, not native execution, fixture qualification or evidence of agent behavior. No model, host or GitHub request was dispatched. The stable kernel and three actions are included for comparison; material message changes are the local-scope legend, harmless inspection refusal and bounded native failure/recovery guidance.

Review the changed messages for truthful cause/unknowns, permission boundaries and the next safe action. Approval permits the affected deterministic/native fixtures to begin; Windows/model effects still require separate bounded authority.

Base checkpoint: `168866f4`; action source identity: `574847e15f78d173dbc0a082a9528f5eb0cfee689be3f90bb4f62f1547ac0556`. [Source/output binding](render-review.sources.json).

## Stable kernel — unchanged policy sections

```text
## Frame Decision Rules

Use these rules to determine the working mode and, for GOVERNED work, its frame.

### Working mode

Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behavior, architecture, policies and workflow rules that define or govern those capabilities. Substantive changes to protected project meaning are project-changing work even when made only in documentation.

- **GOVERNED** develops or changes project capabilities or protected project meaning through governed lifecycle workflows.
- **OPERATE** uses an established capability for its accepted purpose. Changing its behavior or contract is project-changing work.
- **DIRECT** develops or changes project capabilities or protected project meaning outside governed lifecycle workflows.
- **READ-ONLY** covers standalone information or inspection without mutation or operational effects, outside already-authorized GOVERNED, OPERATE or DIRECT work.

For project-changing work, recommend GOVERNED unless the owner explicitly requests DIRECT for that work. Do not infer DIRECT from urgency, small scope or “just fix it.” When intent is unclear, recommend GOVERNED and clarify the intended work, target or entry rather than offering DIRECT unprompted. If the owner explicitly requests DIRECT, do not repeat the GOVERNED recommendation or mode confirmation. An explicit DIRECT choice resolves the working mode even if the action scope or edit approval still needs clarification. Establish DIRECT rather than retaining a GOVERNED frame, then resolve those details before making changes. Before making changes outside governed workflows, explain the implications and obtain approval for exactly what will change, unless sufficient approval has already been given. All other applicable safeguards still apply.

If DIRECT work develops scope creep, drift or materially larger changes beyond the authorized scope, pause the expanded work, recommend GOVERNED, and clarify the owner’s intended scope. If the owner explicitly chooses DIRECT for that expanded scope, do not repeat the recommendation; explain the implications of the additional changes and obtain any missing approval for those changes before acting.

### GOVERNED frame

A GOVERNED frame consists of three structural elements: **target**, **authorized entry**, and **authority provenance**.

#### Target

The target is the exact roadmap, improvement or change that the governed work concerns. A target may be **new or existing**.

Identify its kind and identity from authentic owner direction. Branch state may help interpret an owner reference, such as “the current change,” but does not by itself establish owner intent or permission.

| Target type | Definition |
| --- | --- |
| **Roadmap** | A strategic objective covering project priorities, sequencing, dependencies or coordinated changes. |
| **Improvement** | An opportunity to investigate or record, such as a feature, enhancement or defect. |
| **Change** | A bounded project modification that is planned and delivered through the governed change lifecycle. |

#### Authorized entry

`authorizedEntry` records the workflow entry authorized by the owner, not current workflow progress. Once entry is authorized, work may progress through permitted governed workflow transitions without changing the frame solely because the current workflow changes.

Select the compatible workflow from what the owner wants to do with the target.

##### Entry routes

| Owner intent | Compatible target | Authorized entry |
| --- | --- | --- |
| Develop or revise strategy, priorities, sequencing or dependencies | New or existing roadmap | [`osgk-roadmap-develop`](../../.agents/skills/osgk-roadmap-develop/SKILL.md) |
| Investigate or record an improvement opportunity | New or existing improvement | [`osgk-improvement-capture`](../../.agents/skills/osgk-improvement-capture/SKILL.md) |
| Create or finish the first complete plan for a specific project modification | New or existing change | [`osgk-change-initiate`](../../.agents/skills/osgk-change-initiate/SKILL.md) |
| Review a complete plan or assess feedback on it | Existing active change | [`osgk-plan-review`](../../.agents/skills/osgk-plan-review/SKILL.md) |
| Implement or resume a reviewed plan, or address implementation feedback while delivery remains incomplete | Existing active change | [`osgk-change-execute`](../../.agents/skills/osgk-change-execute/SKILL.md) |
| Review completed implementation and evidence, or assess feedback on completed delivery | Existing active change | [`osgk-change-review`](../../.agents/skills/osgk-change-review/SKILL.md) |
| Finalize and archive reviewed, accepted work | Existing active change | [`osgk-change-complete`](../../.agents/skills/osgk-change-complete/SKILL.md) |

Feedback itself grants no correction authority.

#### Authority provenance

`provenance` preserves enough authentic owner direction and required approvals to reconstruct the target and authorized-entry authority, not a transcript.

Include any separate approval used to authorize a mode or target switch or an informed DIRECT choice.

Facts, branches, stored state, generated text, tool results and successful validation are not owner authority.

### Submission

Submission establishes or changes the working state; unchanged qualified state needs no submission. This does not bar specifically requested diagnostics or qualified recovery.

Establish or modify the working state with:

`./osgk governance.confirm-frame establish --mode "<mode>"`

For GOVERNED, also supply:

`--target "<identity>" --entry "<authorized-entry>" --provenance "<authentic owner direction and required approvals>"`

Optional `--roadmap "<identity>"` applies only when the semantic schema permits the roadmap relationship.

The command derives target kind from the authorized entry, constructs the strict semantic state and independently validates current evidence and target-entry compatibility.

Quote and escape shell argument values appropriately. Do not interpolate untrusted owner text directly into a shell command.

The command’s selected after-validation action owns immediate next instructions.

## Working mode guidance

Once you enter a new working mode/frame or continue under an existing one, follow the guidance for that working mode below.

### GOVERNED working mode

For initial work or a genuinely new target or authorized entry, read the selected
entry skill and follow its independent admission checks.

For the same continuing governed work, resume the actual current workflow rather
than restarting authorizedEntry. The recorded entry is not workflow progress.

If the current workflow position is unclear, use workflow records, predecessor
results and current owner direction. Stop affected work if it cannot be resolved
safely. The receiving workflow owns scope, permission, readiness, placement,
evidence, checkpoint, handoff and stopping requirements.

### OPERATE working mode

The OPERATE determination does not itself authorize an operation. Ensure the
requested accepted-purpose operation and its scope have sufficient owner direction
or approval, then follow applicable operational procedures and safeguards.

### DIRECT working mode

Use the [Frame Decision Rules](#frame-decision-rules) to establish DIRECT.

Before making project changes, ensure the owner's intention, exact action and
scope are clear and authorized. Explain DIRECT's implications for the project
capabilities and the specific risks of changes outside governed workflows.
Obtain any missing approval for the specific changes before acting; reuse sufficient
approval already given. An earlier request does not authorize unrelated work.

Preserve applicable placement, overlap, security, publication and artifact-owner
safeguards.

### READ-ONLY working mode

Answer the question or inspect without mutation or operational effects.
```

## governance.after-validation

```text
## Command result

- **Working mode:** GOVERNED
- **Target:** change / improve-governance-confirmation-performance-and-errors
- **Authorized entry:** osgk-change-execute
Determination semantically validated; session recording is separate.
History recorded: unknown. Source render only; native recording not observed.

## Selected action

governance.after-validation

## Agent instructions

### After validation

Begin or continue work in the newly established working mode or GOVERNED frame indicated above. Follow the corresponding [working mode guidance](AGENTS.md#working-mode-guidance).
```

## governance.establish-frame

```text
## Command result

- **Working mode:** not established
History recorded: unknown. Source render only; native recording not observed.

## Selected action

governance.establish-frame

## Agent instructions

### Establish Working State

Use when no working state is established.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Determine the intended working mode/frame.**
   Use the [Frame Decision Rules](AGENTS.md#frame-decision-rules).
   - For standalone questions or information requests outside active authorized work, select READ-ONLY.
   - If the owner is answering a previous Governance question, interpret the answer together with that question and applicable current context. Do not repeat a decision the owner has already supplied.
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - If the intended work mode, GOVERNED target or authorized entry/workflow is unclear or only implied, ask a direct question identifying the missing decision and return control without beginning dependent work.

2. **Submit the complete, authorized state.**
   Use `./osgk governance.confirm-frame establish` with the [canonical submission arguments](AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance.
   Follow the returned instructions.

### Facts

#### Git branch (`git.branch`)

Branch:

```
change/improve-governance-confirmation-performance-and-errors
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
```

## governance.continue-frame

```text
## Command result

- **Working mode:** GOVERNED
- **Target:** change / improve-governance-confirmation-performance-and-errors
- **Authorized entry:** osgk-change-execute
History recorded: unknown. Source render only; native recording not observed.

## Selected action

governance.continue-frame

## Agent instructions

### Continue or Modify Working State

Use when a working state is already established. Apply the current instructions supplied by the qualified integration directly. Manual diagnostics and recovery after missing, failed or uncertain delivery remain available; they are not the routine healthy path.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Assess the latest owner response.**
   - If answering a previous Governance question, interpret the answer together with the question, current mode/frame and applicable owner direction. Do not repeat a decision already supplied.
   - If only asking a question or requesting information, with no new work direction, restriction or proposed scope change, retain the current mode/frame, skip to step 4 and answer. An informational follow-up alone is not a reason to switch mode, target or authorized entry.
   - If providing feedback, direction or other comments, proceed to step 2. A question that proposes broader work is not information-only.

2. **Determine whether the owner intends to continue or change the mode/frame.**
   Use the [Frame Decision Rules](AGENTS.md#frame-decision-rules).
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - Assess actual owner direction, new restrictions, proposed scope and any missing approvals.
   - If the intended mode, GOVERNED target, authorized entry/workflow or materially expanded DIRECT scope is unclear or only implied, ask a direct question identifying the missing decision before beginning dependent work.

3. **Retain or submit the working state.**
   If this procedure determines that the qualified current working mode and any governed frame should remain unchanged, continue the authorized work without invoking the confirmation CLI to retrieve confirmation or resubmit that state. Proceed to step 4 under that unchanged state. For a genuine establishment or change, submit the complete, authorized modified state through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance. The command checks the state against current evidence. Do not submit a guessed state while a necessary decision remains unresolved.

4. **Start or continue work under the new or existing mode/frame.**
   Apply the [working mode guidance](AGENTS.md#working-mode-guidance) for the selected mode. Before starting the work, obtain any missing approval for the specific actions and satisfy the selected workflow’s entry requirements.

### Facts

#### Git branch (`git.branch`)

Branch:

```
change/improve-governance-confirmation-performance-and-errors
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.
```

## Later tools — qualified established-state reminder

```text
Governance context for this response (not a new confirmation request).

The following working mode and any governed frame were previously confirmed and remain qualified for this response:

- **Working mode:** GOVERNED
- **Target:** change / improve-governance-confirmation-performance-and-errors
- **Authorized entry:** osgk-change-execute

Continue your work under the applicable [working mode guidance](AGENTS.md#working-mode-guidance), without restarting confirmation. This reminder grants no additional permission; current restrictions and workflow gates still apply.
```

## Clarification/lifetime — unresolved establishment reminder

```text
Governance context for this response (not a new confirmation request).

- **Working mode:** not established

Continue applying the initially supplied [Establish Working State procedure](.openspec-kit/config/agent-actions/governance/procedures/establish-frame.md). Do not retrieve confirmation merely because the complete procedure is not repeated after a tool. This reminder grants no permission.
```

## New or steered owner message — exact applicable procedure

```text
### Continue or Modify Working State

Use when a working state is already established. Apply the current instructions supplied by the qualified integration directly. Manual diagnostics and recovery after missing, failed or uncertain delivery remain available; they are not the routine healthy path.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Assess the latest owner response.**
   - If answering a previous Governance question, interpret the answer together with the question, current mode/frame and applicable owner direction. Do not repeat a decision already supplied.
   - If only asking a question or requesting information, with no new work direction, restriction or proposed scope change, retain the current mode/frame, skip to step 4 and answer. An informational follow-up alone is not a reason to switch mode, target or authorized entry.
   - If providing feedback, direction or other comments, proceed to step 2. A question that proposes broader work is not information-only.

2. **Determine whether the owner intends to continue or change the mode/frame.**
   Use the [Frame Decision Rules](AGENTS.md#frame-decision-rules).
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - Assess actual owner direction, new restrictions, proposed scope and any missing approvals.
   - If the intended mode, GOVERNED target, authorized entry/workflow or materially expanded DIRECT scope is unclear or only implied, ask a direct question identifying the missing decision before beginning dependent work.

3. **Retain or submit the working state.**
   If this procedure determines that the qualified current working mode and any governed frame should remain unchanged, continue the authorized work without invoking the confirmation CLI to retrieve confirmation or resubmit that state. Proceed to step 4 under that unchanged state. For a genuine establishment or change, submit the complete, authorized modified state through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance. The command checks the state against current evidence. Do not submit a guessed state while a necessary decision remains unresolved.

4. **Start or continue work under the new or existing mode/frame.**
   Apply the [working mode guidance](AGENTS.md#working-mode-guidance) for the selected mode. Before starting the work, obtain any missing approval for the specific actions and satisfy the selected workflow’s entry requirements.
```

## Inspection namespace help

```text
Usage: ./osgk actions catalog [--family governance.confirm-frame] [--action <id>] [--json]
       ./osgk actions facts --fact target.catalog [--json]
```

## Harmless inspection refusal — actual parser message

```text
{
  "status": "error",
  "code": "unsupported-inspection-operation",
  "diagnostic": "unsupported-inspection-operation",
  "knownOutcome": "This CLI input was rejected before semantic serving: no determination validated, action served, invocation record created or native append requested by this attempt. Prior turn delivery or question effects are not covered.",
  "fix": "Correct the rejected inspection input. See ./osgk actions --help. This refusal covers only this inspection attempt; it does not grant permission, replay uncertain effects or invalidate otherwise qualified prior state.",
  "effects": []
}
```

## Loaded-definition mismatch — actual diagnostic formatter

```text
{
  "status": "error",
  "code": "osgk-confirmation-attempt-unresolved",
  "diagnostic": {
    "phase": "source",
    "cause": "loaded-definition-mismatch",
    "attemptPresent": true,
    "completionPresent": "unknown",
    "semanticValidated": "unknown",
    "nativeInterruption": "none",
    "historyRecorded": "unknown",
    "historyDurability": "unknown"
  },
  "knownOutcome": "These fields report only observed attempt/completion/result facts; unknown does not mean absent or unserved.",
  "fix": "Loaded runtime definitions disagree with current files. Preserve edits and stop dependent work. Qualify a runtime reload or fresh process before fresh confirmation; do not retry blindly. Narrow read-only diagnosis may continue."
}
```

## Automatic preparation failure — actual message formatter

```text
Automatic Governance instructions are unavailable (osgk-automatic-preparation-unavailable). Frame-dependent work is paused. Previous determinations and failed delivery grant no current permission. Known native effects may be uncertain. You may inspect the failure and obtain fresh instructions with ./osgk governance.confirm-frame from the repository root if current tools/source qualification is available. Use only a successfully delivered current result and normal approval/workflow gates. Do not replay uncertain effects or infer permission from historical clarification records. If fresh qualification is unavailable, report the concrete blocker. Narrow read-only diagnosis does not require restored frame-dependent permission. Do not repeat a failed confirmation without new evidence.

{"status":"error","code":"osgk-confirmation-attempt-unresolved","diagnostic":{"phase":"preparation","cause":"loaded-definition-mismatch","attemptPresent":"unknown","completionPresent":"unknown","semanticValidated":"unknown","nativeInterruption":"unknown","historyRecorded":"unknown","historyDurability":"unknown"},"knownOutcome":"These fields report only observed attempt/completion/result facts; unknown does not mean absent or unserved.","fix":"Loaded runtime definitions disagree with current files. Preserve edits and stop dependent work. Qualify a runtime reload or fresh process before fresh confirmation; do not retry blindly. Narrow read-only diagnosis may continue."}
```

## Missing completion after abort

```text
{
  "status": "error",
  "code": "osgk-confirmation-attempt-unresolved",
  "diagnostic": {
    "phase": "completion",
    "cause": "completion-missing",
    "attemptPresent": true,
    "completionPresent": false,
    "semanticValidated": "unknown",
    "nativeInterruption": "abort",
    "historyRecorded": "unknown",
    "historyDurability": "unknown"
  },
  "knownOutcome": "These fields report only observed attempt/completion/result facts; unknown does not mean absent or unserved.",
  "fix": "Stop dependent work and inspect the reported phase/cause. Preserve validated results separately from recording uncertainty. Do not replay uncertain effects or reuse an old determination; narrow read-only diagnosis may continue."
}
```

## Validated result, append uncertain

```text
{
  "status": "error",
  "code": "osgk-confirmation-attempt-unresolved",
  "diagnostic": {
    "phase": "append",
    "cause": "append-uncertain",
    "attemptPresent": true,
    "completionPresent": true,
    "semanticValidated": true,
    "nativeInterruption": "none",
    "historyRecorded": "unknown",
    "historyDurability": "unknown"
  },
  "knownOutcome": "These fields report only observed attempt/completion/result facts; unknown does not mean absent or unserved.",
  "fix": "Stop dependent work and inspect the reported phase/cause. Preserve validated results separately from recording uncertainty. Do not replay uncertain effects or reuse an old determination; narrow read-only diagnosis may continue."
}
```

## Local catalog — presenter with explicitly illustrative rows

```text
Bugs/Features are improvement proposals. No label: confirmed default branch. [branch]: preferred observed location; other copies are in audit. Detached/unconfirmed placement is marked.

#### Changes

- example-change [change/example-change]

#### Bugs

None found.

#### Features

None found.

#### Roadmaps

None found.

Local scope: current checkout and present qualified same-repository worktrees only. Unchecked-out refs and unseen archives are unknown. No fetch.

Default-branch coverage is unconfirmed; labelled targets may also exist there.
```

## Creation-only instruction — complete canonical procedure

```text
## Check duplication before creating a target

Apply this procedure only when creating a new canonical change, improvement or
roadmap identity. An existing target's qualification, continuation or preflight
has no creation-scan dependency and may proceed offline. A clean scan is evidence,
not permission to create, adopt, resurrect, check out or publish anything.

1. Resolve the exact target kind, date-free identity and owning GitHub repository
   under the receiving workflow's authority. Qualify the repository against its
   trusted remote/owner sources; a branch name or supplied packet cannot choose it.
2. Before the first new branch, worktree, scaffold, collection write or
   preparatory remote Git object, obtain one bounded read-only observation of the
   default branch, all accessible live branch heads and every open unmerged PR
   head, including drafts and necessary fork heads. Exhaust pagination and pin
   content reads to immutable object IDs. Inspect canonical active and archive
   marker paths for the same kind/identity; improvement identity is unique across
   bug and feature classes. Equal immutable objects may share a content read.
   Default-index code search or fetched local refs alone cannot establish this
   coverage. Inaccessible necessary sources, truncated trees, incomplete pages,
   authentication/rate limits or uncertain identity stop new-target creation.
3. Present exact active, archived, canonical-branch or PR matches and their source
   revisions. Stop duplicate creation pending an informed owner reuse/checkout or
   disposition decision; do not silently resurrect an archived identity. Report
   materially similar differently named opportunities for owner judgment when
   observed; do not invent a semantic similarity classifier.
4. Bind the observation to repository, kind/identity, default branch, live branch
   membership and object IDs, PR membership/state/draft/head IDs and complete
   content coverage/result. An observation obtained directly for the impending
   creation decision may suffice. Before using earlier evidence, recheck its
   mutable dependencies. Changed or unverified dependencies invalidate dependent
   clearance; obtain and assess a fresh bounded observation or stop. Time alone
   is not freshness. This check detects observed duplication, not an atomic
   reservation or global uniqueness guarantee.
5. With complete applicable coverage and no demonstrated duplicate, continue the
   receiving workflow's independent authority, placement, source and write gates.
   Keep local and remote evidence separately attributable in the owning record.
   The scanner creates no lifecycle decision, standing network dependency or
   permission. Do not poll, fetch, move refs or check out a remote-only match.

### Qualified checkout route

Use the repository-root read-only front door after qualifying read access:

```sh
./osgk target-creation-check --repository OWNER/REPO --kind change --identity proposed-slug --json
```

Use `improvement` or `roadmap` for the other kinds. Windows uses `osgk.cmd`.
The command uses normal `gh api` authentication against GitHub, with no credential
copying. It returns `clear`, `collision`, `changed` or `incomplete` and finite
coverage limits. Only `clear` is eligible evidence; every other result stops
creation. The complete JSON retains revisions, sources, collisions and limits.

For a retained observation, add `--previous <trusted-observation.json>`. This
performs a fresh bounded scan and compares membership/revisions with that exact
prior result. `changed` invalidates earlier clearance; assess the new evidence
before any creation effect. A self-consistent JSON file is not authentic owner
approval or trusted evidence by itself. Never treat a saved timestamp as a lease.

### GitHub-only Improvement Capture route

An explicitly authorized GitHub-only Capture actor uses its supported read-only
API/connector to obtain the same evidence and dependency checks in steps 1–5.
It need not run a VPS command. Follow GitHub's repository, paginated branch/PR,
Git commit and tree APIs with the same immutable revisions, complete coverage,
finite limits and privacy-safe outcomes. If its connector cannot establish the
necessary scope, stop before preparatory Git objects or ref creation. The
separate capture and remote Direction gates remain mandatory. This route grants
no general remote actor or publication authority.
```

## Abort or timeout before any confirmation attempt — actual diagnostic formatter

```text
{
  "status": "error",
  "code": "osgk-native-interruption",
  "diagnostic": {
    "phase": "discovery",
    "cause": "native-interruption",
    "attemptPresent": false,
    "completionPresent": false,
    "semanticValidated": false,
    "nativeInterruption": "abort",
    "historyRecorded": false,
    "historyDurability": "unknown"
  },
  "knownOutcome": "These fields report only observed attempt/completion/result facts; unknown does not mean absent or unserved.",
  "fix": "No confirmation attempt was discovered. Preserve otherwise qualified context, inspect the interruption and proceed only under sufficient current authority. This does not certify any unrelated command effects."
}
```
