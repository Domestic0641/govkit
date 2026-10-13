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
- **Response class:** plan correction (test-only prerequisite waiver).
- **Disposition:** accept; owner replied "yes" to the exact test-only exception and Change Update → bounded Plan Review → resume Execute within remaining A1 budget. No synthetic remote or lifecycle pass is authorized.

### Proposed owner decision

Approve Change Update → bounded Plan Review → resumed Execute to make the scratch proof executable. The smallest proposed route is an exact duplication-check prerequisite waiver only for creation of `scratch-openspec-smoke` in the disposable candidate proof repositories on Linux and Windows, explicitly recorded as **waived**, not passed. Preserve branch/worktree placement, plan review, implementation admission, validation, review handoff, no publication and all platform safeguards. Record that this proof will not test GitHub duplication coverage. Preserve A1's finite session budget; any additional session beyond it requires explicit approval. This route changes only the proof setup and its recorded limitation, not project runtime behavior or accepted specs.

Separately, task 1.3 needs an authorized local installation of the declared source dependency before its SDK tests can run; no such permission is inferred. Windows evidence needs the owner's qualified connection instructions. Task 4.1 needs the legacy integration route qualified before any fresh-session launch; the old-protocol diagnostic is not a basis to silently upgrade that consumer or replace the promised test.


### Confirmed correction packet and Change Update result

Authority: after the owner selected “finding 2”, Stage 2 explained the proposed result and asked: “Approve this narrowly scoped exception and sequence?” The owner answered “yes”. The confirmed explanation was:

> For Finding 2, I recommend a **test-only exception**: allow creation of `scratch-openspec-smoke` in the disposable Linux and Windows repositories without an owning GitHub repository or GitHub-wide duplication checks.
>
> Those checks would be recorded as **waived, not passed**. Local collision checks, branch/worktree placement, plan review, implementation admission, strict validation and review handoff would still apply. No synthetic remote would be added.
>
> This preserves the intended lifecycle proof, but **does not test GitHub duplication coverage**. Connecting scratch projects to real GitHub repositories would require broader permissions and is unnecessary for this runtime proof.
>
> - **Scope:** Only this change’s disposable `scratch-openspec-smoke` proofs; preserve the immutable candidate and existing results.
> - **Authority:** Requesting your exact approval for that exception and the correction sequence.
> - **Intended mutation surfaces:** Change-local `proposal.md`, `design.md`, `tasks.md`, `findings.md` and `evidence.md`.
> - **Excluded authority:** No production prerequisite changes, additional session budget, SDK installation, publication, host activation or acceptance.
> - **Requested sequence:** Change Update → bounded Plan Review → resume Execute within A1’s remaining session budget.

Target and captured objective remain roadmap `openspec-and-governed-workflows` Item 3 / `adopt-qualified-openspec-upgrade`: qualify the selected 1.14.1 runtime end to end without disrupting older consumers. Before: remote-less smoke creation stops at owning-GitHub/duplication admission. After: only those GitHub prerequisites are waived for the named disposable smoke target; all local placement, collision and lifecycle safeguards remain. A real GitHub fixture is a credible alternative, but expands external permissions without improving runtime proof. A read-only command probe is simpler but cannot establish the required lifecycle journey. The recommended exception retains that complete outcome without broadening production behavior.

Update writes: design owns A2; proposal Automated Evidence 4 discloses its coverage limit; tasks 5.1/5.4 link the prerequisite and session stop before launch. Findings preserves exact Review-owned authority and disposition; evidence records the proof-method correction without marking any lifecycle task passed. These five paths are the combined checkpoint scope. Same agent/branch/worktree continues; no incoming dirt or ownership conflict exists. No accepted or delta specs change; `skip_specs` stays false/absent because the original behavior deltas remain necessary. No roadmap, dependency, runtime, generated workflow, failure/recovery, rollback, documentation-delivery or Human Acceptance contract changes. Existing candidate hashes and all prior successful evidence remain valid; the failed lifecycle admission remains historical evidence, not a pass. No new session has yet been launched.

Writing reconciliation: targets were proposal Evidence 4 (owner/reviewer coverage), design A2 (executor prerequisites and ordered route), tasks 5.1/5.4 (executor actions), this record (authority/review trace), and the evidence correction note (truthful proof status). Replaced broad “make scratch proof executable” language with exact waived prerequisites, preserved safeguards, named target and session stop. Kept identifiers, hashes, quoted approval and historical observations precise. All five targets were simplified or given short local action plus canonical A2 reference; no unresolved meaning remains.

Checkpoint route: automatic Execute plan-input → Plan Review Stage 2 → owner-approved Change Update. Source mutation owner Update, message `update: qualify disposable lifecycle proof exception`. Run base/prior checkpoint `a0e4a677302797f9cab1d011d76fc99f25b30b8f` is preserved as the relied-upon Windows evidence predecessor; immutable candidate source `7fc9a9039491fd21cde34f9fd01d76428db6c48b` is also preserved. Selected action is one new `update:` successor containing exactly the five disclosed paths, before substantive bounded Plan Review. Unrelated `.pi/git/.gitignore` and ignored `.pi/mcp.json` remain excluded and untouched. No push, publication, acceptance or activation is part of this correction.


### Finding 2 bounded Plan Review return

Automatic entry from Change Update at `855559d609afb0449eb227d13152234c82b8cb75`, run base `a0e4a677`, prior plan baseline `dce0a5d8` with its recorded stable return. Fresh 1.14.1 preflight, complete Status and strict validation pass; 20 tracked tasks remain coherent, 16 complete. Changed paths are exactly proposal, design, tasks, findings and evidence. No accepted or delta specification changes; archive applicability and false/absent `skip_specs` remain as previously reviewed.

Coverage is bounded: the proof setup and its direct permission/evidence consequences are fully identified. Rigor is Verification, context-integrated Stage 1. Factors: scope is one named disposable target on two hosts; risk is loss of GitHub duplication coverage, explicitly disclosed; complexity is a prerequisite exception with no code or runtime change; uncertainty remains actual lifecycle performance and session budget, neither claimed resolved; reversal is removal of A2; invalidated claim is only that these journeys would exercise GitHub duplication admission; a real GitHub fixture adds external permissions, while read-only probing cannot supply lifecycle proof; the exception's exact meaning and preservation of all other safeguards are directly comparable with owner approval. Limitation: the presiding context authored the correction; no independent Stage 1 context is claimed.

Stage 1 checked all five changed surfaces against the exact confirmation and all three unchanged deltas, A1, captured Item 3 objective, Documentation Plan, full task ledger and existing evidence. A2 applies only at smoke-target creation, carries into the session as owner authority, and neither edits the installed candidate nor substitutes an unreviewed production route. Local collision, canonical placement, plan review, Execute admission, strict validation and review handoff remain required. Task preconditions and proposal coverage match design; no new defect was found.

Stage 2 resolves Finding 2's plan prerequisite gap and marks the corrected plan stable; the lifecycle proof itself is still open. Acceptance preview: Automated Evidence 1 still needs task 1.3's SDK-dependent tests; Evidence 2 remains supported; Evidence 3 preserves observed upgrade/refusal results but task 4.1 is still unproved; Evidence 4 now has an authorized setup but tasks 5.1/5.4 still need actual output. Human Acceptance 1 remains pending and is not inferred. No current roadmap edit or separate dependency installation is authorized. Resume Execute only within existing authority and remaining A1 budget, as the owner explicitly approved.

Writing reconciliation for this review return: replaced general stability language with the exact resolved prerequisite gap and explicitly open proof; retained required review metadata, evidence labels, approval and stops. This exact Review-owned return is admitted to the same-context Execute successor after overlap qualification; `855559d6` is substantively reviewed and must not be amended. No separate automatic review commit is needed.


## Review Finding 3 — Prepared candidate is not the scratch default base

- **Source:** Linux task 5.1 after the owner-approved A2 correction and stable bounded Plan Review; automatic Execute plan-input handoff to Stage 2. Windows fixture inspection independently confirms the same base mismatch, though its session stopped earlier from an incorrect parent-target selection.
- **Evidence:** The Linux session recognized the GitHub prerequisite waivers, passed bare 1.14.1/bootstrap admission, then refused to create a new lineage from the upgrade branch. Disposable `main` remains at the older-kit baseline. Both hosts have clean prepared candidate worktrees and clean default checkouts; ancestor checks show fast-forward eligibility. See the A2 lifecycle attempt record in `evidence.md` for exact identities and raw-output hashes.
- **Assessment:** Blocking now for lifecycle proof, not evidence of a runtime defect. A2 waived only the owning-GitHub and duplication prerequisites, not fixture integration or default-base placement. Installer documentation explicitly distinguishes preparation from integration. Silently moving the disposable default or omitting the lineage check would exceed the confirmed correction. No real consumer or source default is implicated.
- **Response class:** plan correction (disposable fixture setup).
- **Disposition:** accept; owner replied "approve." to the exact fixture-only correction, test-only local integration without GitHub publication/PR, one existing A1 ordinary-fix retry per host, and Change Update → bounded Plan Review → fixture correction → bounded retries. Finding 2 remains resolved for its exact prerequisite gap; tasks 5.1/5.4 remain unproved until actual evidence exists.

### Proposed setup correction and route

Keep the original Item 3 outcome, immutable candidate and A2 unchanged. Before: sessions start in prepared install/upgrade branches while disposable defaults still carry older or uninstalled kit state. After: with exact approval, fast-forward only the two disposable defaults to their verified prepared candidate commits, without GitHub publication or a pull request; qualify clean local/default/candidate identities immediately before the effect. Create or reuse the exact native `change/scratch-openspec-smoke` branch/worktree from that qualified local default, then start the fresh proof there. Stop on collision, dirt, divergent history or unresolved placement. Do not force refs or manufacture remote/policy evidence. This would be a test-only local integration exception to the documented PR/integration route, not an acceptance or production integration claim.

Exact fixture transitions: Linux `/tmp/osgk-upgrade-proof-Qimx9g/ready` main `3abb592bb773ecf03abeaca400d1bde7e6d7eb67` → prepared `a1f102e59e4c52e934f66c648260208807775c05`; Windows retained MCP-session `candidate-target` main `d5bc8fa1dd8bf6aa010f699e4d6b58ae7e662139` → prepared `f7ce62d5c31f796fb88694d15b80bfdad2e182b8`. These are disposable fixture commits, not source defaults. No payload bytes or candidate archive change. Correct the invocation to explicitly select smoke target/Initiate, not parent target/Execute. Qualify one A1 extra-after-ordinary-fix proof session on each host for this fixture/invocation correction; no new session budget or unrestricted retries are proposed. Missing remaining authority still stops.

A real GitHub integration fixture is a credible alternative but requires external permissions irrelevant to this bounded runtime proof. Creating the smoke branch directly from the preparation branch is simpler but violates the retained default-base rule; read-only probes cannot meet the approved journey. Retain the canonical placement and review gates rather than waive them. No task reduction, production workflow change, dependency installation, publication, acceptance or roadmap effect is proposed. Prior successful evidence remains valid; GitHub duplication and PR/integration coverage would remain excluded from these disposable journeys.

Requested planning surfaces: existing proposal, design, tasks, findings and evidence under this change only. Canonical fixture instructions belong beside A2 in design; proposal discloses the extra proof limitation; tasks 5.1/5.4 invoke setup before session launch; records preserve exact authority and outcomes. Required route after exact approval: Change Update → bounded Plan Review → Execute fixture preparation and the qualified ordinary-fix sessions → actual review handoff if reached. This is a proposed result, not granted authority.


### Finding 3 confirmed correction and Update result

The owner-facing confirmation led with actual Linux/Windows outcomes and proposed correcting disposable fixtures rather than weakening placement. Exact authorization summary confirmed by the owner's “approve.”:

> - **Scope:** Fast-forward only the two scratch defaults to their verified candidate commits, prepare canonical smoke worktrees, and correct the Windows target selection.
> - **Authority:** Requesting test-only local integration without GitHub publication or a PR, then one existing A1 ordinary-fix retry per host.
> - **Intended mutation surfaces:** The five change-local planning/record files and disposable fixture repositories.
> - **Excluded authority:** No real projects, candidate rebuild, production-rule changes, additional session budget, publication or acceptance. GitHub integration coverage remains untested.
> - **Requested sequence:** Change Update → bounded Plan Review → fixture correction → bounded retries.

This confirms the exact transitions and setup realization in the preceding packet. Update adds canonical A3 to design, discloses its proof limitation in proposal Evidence 4, links tasks 5.1/5.4 to setup and finite retry prerequisites, preserves Review-owned disposition/authority here, and records the correction without claiming proof in evidence. No accepted or delta specs change; `skip_specs` remains false/absent because the original behavior deltas remain necessary. Roadmap Item 3 objective, runtime behavior, original Documentation Plan, dependencies, compatibility/rollback safeguards, acceptance and all unaffected tasks remain unchanged. No independent outcome or roadmap edit is introduced.

Writing reconciliation: five targets are design A3 for the executor's ordered preconditions/effects/stops, proposal Evidence 4 for owner/reviewer coverage, tasks 5.1/5.4 for executor pre-action references, this record for authority/handoff, and the evidence note for truthful current status. Rewrote broad “fixture correction” wording into exact local-only fast-forwards, canonical startup placement and one retry per host. Preserved exact hashes, identifiers, approval quote, waiver/pass distinction and safeguards. Proposal/tasks use canonical A3 references instead of duplicating the procedure; records retain the confirmation and time-bound observations. No ambiguity remains.

Checkpoint route: automatic Execute plan-input → Stage 2 → owner-approved Change Update. Run base and relied-upon prior evidence checkpoint `240ae283cdd1df8d9f3d569f930cc4721901624c`; prior reviewed plan `855559d6` and embedded candidate source `7fc9a903` are preserved. Source mutation owner Update; message `update: qualify candidate fixture integration and retry`. Select one new `update:` successor, not amendment, with exactly proposal/design/tasks/findings/evidence under this change. Same-context Review content is this exact disposition/confirmation; no incoming dirt or overlap exists. Exclude unchanged unrelated `.pi/git/.gitignore` and ignored `.pi/mcp.json`. Return the corrected checkpoint automatically to bounded Plan Review before any fixture effect. No acceptance or publication is claimed.
