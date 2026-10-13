# Findings — adopt-qualified-openspec-upgrade

## Review Finding 1 — The upgrade-guard delta fails strict 1.14.1 validation

- **Source:** Execute task 1.5, real shared `@fission-ai/openspec@1.14.1` validation of the unchanged plan delta from reviewed checkpoint `5128d1bb271349bb4273fed6c5ed014895b21a4e`. Automatic plan-input handoff to Plan Review Stage 2; no manufactured Stage 1 contribution.
- **Preflight:** Fresh exact-version preflight passed; Status reports the complete `spec-driven` plan. Correct branch, registered non-primary worktree and matching Paseo session cwd. Partial execution owns the runtime config, descriptor, ten generated skills, completed task checkboxes and `evidence.md`; the owner approved excluding unrelated `.pi/git/.gitignore`. No conflicting plan edit exists.
- **Evidence:** `./osgk runtime exec -- validate adopt-qualified-openspec-upgrade --strict --json` reports `valid: false`, one failed change, and one WARNING at `toolkit-installation/spec.md`: `ADDED "Upgrade refuses targets whose specs fail the incoming runtime": Requirement text is very long (>500 characters). Move examples and edge cases into scenarios, or split it into separate requirements that each state one behavior.` Repeated during Stage 2 qualification. All 23 accepted specs pass; see [Automated Evidence 1](evidence.md#automated-evidence-1-source-contract-and-runtime-agree).
- **Assessment:** Blocking now: the reviewed delta contradicts task 1.5's required strict-1.14.1 pass. Earlier strict-1.8.0 validation did not certify this newer-validator constraint. Runtime preparation, preflight and generation evidence remain valid. This does not justify weakening strict validation or dropping guard behavior.
- **Response class:** plan correction.
- **Disposition:** accept; the owner replied "yes" to shortening only the named delta while retaining all safeguards, followed by Change Update → bounded Plan Review → resume Execute.

### Proposed correction packet

Target remains roadmap `openspec-and-governed-workflows` Item 3, change `adopt-qualified-openspec-upgrade`. Edit only this change's `specs/toolkit-installation/spec.md`, with Review-owned disposition updates in this findings record. Do not change accepted specs, tasks, proposal, design, runtime pin, guard architecture, A1 effects, documentation scope, evidence obligations, Human Acceptance, roadmap state or non-goals.

Before: a >500-character requirement body combines validation timing, refusal reporting and unchanged-target safeguards. After: state the guard's core behavior in a shorter body and carry the complete failure/retention safeguards in scenarios. Proposed body:

> When the incoming kit requires a different OpenSpec version than the installed kit, the updater SHALL strictly validate the target's accepted specifications with the incoming runtime in its isolated upgrade worktree before writing incoming files. It SHALL refuse on failure, report the failing specifications and required preparation, preserve the target checkout, and SHALL NOT edit target specifications.

Retain all four scenario names and their existing meaning. In the failing-spec scenario, retain the complete unchanged branch/files/installed state/selected runtime and retained-worktree/branch report; explicitly add that HEAD is unchanged and that the updater does not edit target specifications. In the unreadable-output scenario, retain fail-closed refusal and explicitly preserve the same unchanged-target, no-spec-edit and retained-worktree/branch safeguards. Passing-spec and unchanged-version scenarios remain unchanged. These additions make existing design Decision 4 safeguards explicit; they do not add a new operating capability.

This single-delta restructuring is smaller than splitting the guard into several requirements. Merely suppressing the warning or omitting safeguards would not satisfy the accepted plan. No requirement or scenario is retired, renamed or omitted.

Required sequence after exact approval: Change Update qualifies incoming Review-owned content and partial-delivery overlap; changes only the named delta; invokes same-context rewrite; compares all preserved behavior; strictly validates the change under 1.14.1 and checks archive applicability; checkpoints the corrected plan with exact partial-delivery ownership preserved; returns to bounded Plan Review. Execute resumes only after plan stability is restored and its original execution authority remains applicable. Repeat task 1.5; retain unaffected runtime and regeneration evidence. Independent review and acceptance remain pending.

### Checkpoint and writing reconciliation

The Stage 2 assessment and owner briefing were rewritten in the producing context for the owner deciding the correction route. The draft's broad "shorten the spec" wording was replaced with the exact body, scenario safeguards, preserved scope and required sequence above. Commands, warning, versions and immutable checkpoint were retained for traceability. No ambiguity was resolved by inventing protected meaning.

Entry route: automatic Execute plan-input assessment. Source mutation owner: Execute; reviewed plan prefix: `update:`. Plan checkpoint `5128d1bb` is substantively reviewed and must remain unchanged. No execution working commit exists. Selected action: stop without staging or committing because strict change validation fails and correction authority is pending. Partial delivery and this Review-owned record remain visible in the current worktree; no publication or transfer occurred. On approval, the correcting workflow must qualify the combined ownership and checkpoint route before Git effects; this record does not authorize including unrelated dirt.

### Change Update result

Applied the owner-approved body and scenario restructuring only to `specs/toolkit-installation/spec.md`. Rewrote and reconciled that exact planning target in the producing context: retained the approved 404-character body for precision; moved detailed unchanged-target safeguards into the two refusal scenarios; retained all four scenario names and passing/unchanged-version text. Proposal, design, task meaning, documentation and acceptance plans remain coherent and unchanged. `skip_specs` remains false/absent because behavior changes still have deltas.

OpenSpec 1.14.1 Show and direct accepted-spec comparison confirmed every MODIFIED requirement name and preserved every accepted scenario in the three deltas; the guard is ADDED without an accepted-name collision. Strict change validation passes with no issues; `git diff --check` passes. Runtime and regeneration observations remain valid; only the failed task-1.5 result needs replacement after review.

Checkpoint action: new `update:` successor to reviewed `5128d1bb`, containing only the corrected delta and this exact incoming Review-owned record plus Update result. No amendment of the reviewed predecessor. Partial Execute-owned paths remain unstaged and excluded; `.pi/git/.gitignore` remains untouched. Exact checkpoint is discoverable from Git history. Automatic return to bounded Plan Review is required before Execute resumes.

### Bounded Plan Review return

Automatic entry from Change Update at `dce0a5d8`; coverage bounded to the corrected guard delta and its direct effects, Verification rigor, context-integrated Stage 1. Limitation: the presiding context authored the correction. Reviewed every changed body/scenario against the approved packet and design Decision 4; all validation timing, unchanged-target, no-spec-edit, per-spec issues, fail-closed and retained-worktree obligations remain. Proposal/design/tasks remain complete and coherent; archive applicability is independently confirmed from accepted names/scenario sets. Fresh exact-version preflight and strict validation pass; no new defects. Stage 2 marks Review Finding 1 resolved and the plan stable. Original execution authority plus the owner's approved resume sequence remains applicable.

The reviewed correction identity is relied upon and will not be amended. This exact Review-owned return may travel in the next Execute checkpoint after overlap qualification; no separate review commit is needed in the same context.

## Review Finding 2 — Remote-less scratch lifecycle cannot pass target creation admission

- **Source:** Execute task 5.1; actual fresh Pi session in the candidate-prepared worktree, automatically handed to Plan Review Stage 2. No separate Stage 1 contribution is claimed.
- **Evidence:** Bare OpenSpec selected 1.14.1 and bootstrap preflight passed. The session stopped before scaffolding because Operations requires a qualified owning GitHub repository and duplication coverage for a new target, while design A1 item 4 requires remote-less scratch repositories. No smoke artifacts, implementation or review handoff exist.
- **Assessment:** Blocking for tasks 5.1 and 5.4. This is a proof-method/authority prerequisite gap, not an observed runtime or generated-workflow defect. Repeating the same session cannot resolve it. Preserved proof: focused tests, strict source validation, candidate identities, real upgrade preparation/refusal, fresh Pi runtime selection and Codex discovery. Full Pi lifecycle proof remains unverified.
- **Response class:** bounded plan correction or exact owner prerequisite waiver; neither is authorized by a generic continuation request.
- **Disposition:** pending owner decision. Do not edit the reviewed design/tasks meaning, add a synthetic remote, waive duplication checks, or claim a passing lifecycle journey.

### Proposed owner decision

Approve Change Update → bounded Plan Review → resumed Execute to make the scratch proof executable. The smallest proposed route is an exact duplication-check prerequisite waiver only for creation of `scratch-openspec-smoke` in the disposable candidate proof repositories on Linux and Windows, explicitly recorded as **waived**, not passed. Preserve branch/worktree placement, plan review, implementation admission, validation, review handoff, no publication and all platform safeguards. Record that this proof will not test GitHub duplication coverage. Preserve A1's finite session budget; any additional session beyond it requires explicit approval. This route changes only the proof setup and its recorded limitation, not project runtime behavior or accepted specs.

Separately, task 1.3 needs an authorized local installation of the declared source dependency before its SDK tests can run; no such permission is inferred. Windows evidence needs the owner's qualified connection instructions. Task 4.1 needs the legacy integration route qualified before any fresh-session launch; the old-protocol diagnostic is not a basis to silently upgrade that consumer or replace the promised test.
