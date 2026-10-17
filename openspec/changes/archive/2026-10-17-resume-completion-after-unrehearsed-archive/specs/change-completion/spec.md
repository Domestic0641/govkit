## MODIFIED Requirements

### Requirement: Ordered specification and change archive
After guards pass, completion SHALL invoke the transactional archive through
the pinned runtime entry `node .openspec-kit/bin/openspec-native.mjs archive`
with an explicit change name, `--json`, and `--yes`. A valid `skip_specs: true`
change SHALL archive without delta files; an explicit archive-without-spec-update
decision SHALL add `--skip-specs`. `--no-validate` SHALL require an exact owner
override that names that prerequisite and risk.

#### Scenario: Ordinary transactional archive succeeds
- **WHEN** all completion guards pass and the exact-version-preflighted archive command reports success
- **THEN** accepted specs reflect every approved delta, the active change exists only in the verified archive, and completion proceeds to its precomputed change-local link, evidence, and checkpoint effects and separate roadmap reconciliation

#### Scenario: Planning capabilities are migrated
- **WHEN** this change synchronizes the split planning delta
- **THEN** `change-initiation` and `change-update` contain every preserved planning requirement and the empty `change-planning-actions` capability is removed

#### Scenario: Change archive succeeds
- **WHEN** synchronization, migration verification, archive, final validation, and checkpoint review pass
- **THEN** accepted specs reflect the delivered behavior and the active change exists only in the verified archive

#### Scenario: Scenario loss is detected before mutation
- **WHEN** a `MODIFIED` requirement omits an accepted scenario
- **THEN** strict validation blocks archive and completion routes the plan defect without changing specs or moving the change

#### Scenario: Archive warns about lost notes
- **WHEN** the prepared merge reports that requirement notes would be lost
- **THEN** completion stops until the notes are preserved or the exact loss is knowingly dispositioned under applicable authority

#### Scenario: Capability is deliberately retired
- **WHEN** an accepted change removes a capability's final requirement and every retirement guard matches valid `retire_capabilities: true` metadata
- **THEN** upstream archive deletes the obsolete main spec and completion records the retired path, lost sections, recovery information, and verified successor state

#### Scenario: Retirement is undeclared or unsafe
- **WHEN** a merge would empty a capability without valid retirement authorization or would discard unaccounted content
- **THEN** archive and completion fail closed without inferring deletion

#### Scenario: Noninteractive archive needs another flag
- **WHEN** the archive command reports a structured blocked result with an exact rerun command
- **THEN** completion records the reason and requests any missing authority instead of parsing a prompt or retrying with broader options

#### Scenario: Archive transaction partially fails
- **WHEN** upstream archive reports a failed mutation or rollback
- **THEN** completion preserves and reports the exact active, archived, and accepted-spec state and does not begin roadmap or link mutation until recovery is qualified

#### Scenario: Ambient OpenSpec differs from the pinned runtime
- **WHEN** the `openspec` found on `PATH` is a different version from the project-selected runtime
- **THEN** the real archive still runs through the pinned entry, never through an `openspec` executable resolved from `PATH`, and uses the same runtime as the rehearsal

### Requirement: Completion rehearses the archive before the real archive
Before real archive, Completion SHALL rehearse the pinned transaction and strictly validate projected specs. It SHALL check the full prospective integration tree against T under the bounded whitespace policy and retain raw diagnostics. An unresolved rehearsal failure SHALL stop before archive, leaving the change active with its evidence result.

#### Scenario: Rehearsal passes
- **WHEN** the rehearsed archive succeeds without warnings and the strict validation, whitespace and merge checks pass
- **THEN** Change Complete records the result and proceeds to the real archive

#### Scenario: Rehearsed specs fail strict validation
- **WHEN** strict validation of the rehearsed specifications reports any warning or error
- **THEN** Change Complete reports the failing specifications and requirements, stops before archive, and routes the defect to Change Update

#### Scenario: Rehearsed specs conflict with T
- **WHEN** the rehearsed tree conflicts with **T**
- **THEN** Change Complete classifies each conflicting path; when every path is mechanical it merges **T** into the change branch, resolves each path by its class, verifies the result and reruns the rehearsal, and otherwise it reports a judged stop with its judgment and recommendation, leaving the real tree unchanged

#### Scenario: Rehearsed specs fail whitespace
- **WHEN** `git diff --check` between `HEAD` and the rehearsed tree reports an error in an accepted specification
- **THEN** Change Complete retains Git's path, line and message, applies only a qualified bounded correction and reruns the check, or stops before archive if the finding remains blocking

#### Scenario: Rehearsal is blocked, warns or cannot run
- **WHEN** the rehearsed archive is blocked or reports warnings, or the temporary copy cannot be created
- **THEN** Change Complete reports the exact result and stops before archive without waiving the check

#### Scenario: Target moves after the rehearsal
- **WHEN** **T** changes after the rehearsal and the integration recheck finds a conflict
- **THEN** Change Complete records the residual race and classifies the conflict; a mechanical conflict is merged and verified within Completion, and otherwise Completion commits a recovery checkpoint and reports a judged stop, after which only the narrow resumption route may continue the archived change

#### Scenario: Archived targets stay refused
- **WHEN** any workflow entry selects an archived change after this rehearsal requirement applies
- **THEN** Governance refuses the archived target unless the entry is Change Complete and every archived marker is on the change's own unintegrated branch, and that exception permits only the narrow resumption route

### Requirement: Completion rechecks current facts immediately before integration
Immediately before integration Change Complete SHALL recheck current facts
against qualified target **T** and verify **A**, **C**, the authorized
**A..C** completion effects, the proposed result, applicable repository merge
and publication policies, changed-base semantic and evidence effects,
cleanliness, recovery artifacts, active workspaces, and Git operation state.

#### Scenario: Changed base can affect accepted truth
- **WHEN** the latest default branch changes a genuine change-owned prerequisite, accepted requirement, source/API compatibility, approved effect, evidence premise or owner-visible accepted result
- **THEN** Change Complete preserves A and the unfinished lineage, retains the branch and worktree, and requalifies only affected accepted meaning and proof through existing lifecycle owners before integration; an unrelated or later roadmap-only status, pointer, item-link or strategic revision is not by itself a completion stop, and a change whose only conflicts are mechanical is merged within Completion

#### Scenario: Completion effects descend from acceptance
- **WHEN** specification synchronization, archive, change-local link, validation, evidence, mechanically verified merge of **T**, or checkpoint work is authorized after acceptance
- **THEN** Change Complete records those exact **A..C** effects, keeps **C** on the governed branch, and never treats **A** and **C** as interchangeable

## ADDED Requirements

### Requirement: Completion resolves mechanical problems and reports judged stops
Change Complete SHALL resolve a completion problem itself only when a script
verifies it as mechanical. Every other problem SHALL be a judged stop with a
judgment of protected-meaning impact and a recommended resolution. Every stop
after the real archive SHALL first commit a recovery checkpoint.

#### Scenario: Whitespace-only problem is fixed
- **WHEN** a completion check fails only on trailing whitespace, blank lines at end of file or a missing final newline, and the content is otherwise identical
- **THEN** Change Complete normalizes the whitespace, verifies that the whitespace-insensitive difference is empty and the whitespace check is clean, records it, and continues

#### Scenario: Generated output conflicts
- **WHEN** the only conflict with **T** is in a generated documentation path
- **THEN** Change Complete merges **T**, regenerates the output with its generator, requires the generator check to pass, records the merge as an **A..C** effect, and continues

#### Scenario: Conflict needs semantic judgment
- **WHEN** a conflict or failure involves an accepted spec, design, skill or code path that is not whitespace-only, or any unclassified path
- **THEN** Change Complete makes no merge or edit for it, commits a recovery checkpoint if already archived, and stops with the paths, the differences, its judgment of protected-meaning impact and seriousness, and a recommended resolution

#### Scenario: Owner approves a judged-stop recommendation
- **WHEN** Completion judges that a recommended resolution does not affect protected meaning, meaning the project's approved capabilities and functions, and the owner approves it
- **THEN** Change Complete applies exactly that resolution under the owner's recorded grant, which is not a review pass and leaves **A** and Human Acceptance unchanged, verifies it, and continues without re-entering Change Execute or Change Review

#### Scenario: Resolution needs a serious protected-meaning change
- **WHEN** the only acceptable resolution affects protected meaning: accepted requirements, behavior, design, policies or workflow rules that define the approved capabilities and functions
- **THEN** Change Complete stops and routes the correction to the existing Execute, Update and Review owners


### Requirement: Completion detects archive divergence from the rehearsal
The rehearsal SHALL record SHA-256 digests of the synchronized specs before any
correction. Immediately after a successful real archive, before any other
effect, Change Complete SHALL compare the real spec bytes with those digests
and report any mismatch as `archive-divergence`, not as a whitespace failure.

#### Scenario: Real archive matches the rehearsal
- **WHEN** every synchronized spec digest after the real archive equals the rehearsal digest
- **THEN** the comparison passes and Completion continues with the prequalified correction, link and evidence steps

#### Scenario: Real archive diverges from the rehearsal
- **WHEN** a synchronized spec after the real archive differs from, is missing from, or is absent in the rehearsal digests
- **THEN** Completion reports `archive-divergence` with each path and its expected and actual digests, records it in the archived evidence, commits a recovery checkpoint descending from **A**, restores the expected bytes from a pinned rehearsal of the pre-archive source (**A**, or the verified step 5 merge commit when one exists) and continues when they match both that rehearsal and the rehearsal saved before the real archive, and otherwise stops and names the narrow resumption route as the governed next step

### Requirement: Completion resumes an archived unintegrated change narrowly
For a Governance-qualified archived-unintegrated resumption, Change Complete
SHALL verify recorded acceptance of **A**, a committed recovery checkpoint
descending from **A**, one archive destination, and a tip not yet in **T**. It SHALL permit only meaning-preserving corrections, owner-approved judged-stop
resolutions, and the existing link, evidence, integration, cleanup and strategy
steps, skipping effects already applied.

#### Scenario: Resumption never repeats lifecycle transitions
- **WHEN** a qualified resumption runs
- **THEN** Change Complete does not re-archive, unarchive, reopen acceptance, change protected meaning, apply a judged resolution without the owner's grant, or re-enter Change Execute or Change Review

#### Scenario: Divergent archive is corrected and integrated
- **WHEN** an accepted archived change stopped on `archive-divergence` with a recovery checkpoint descending from **A**, and a pinned rehearsal of the pre-archive source commit regenerates spec bytes that match the rehearsal saved before the real archive
- **THEN** Change Complete restores those bytes, verifies them against that rehearsal's digests, records the correction, reruns the final validation and whitespace checks, and integrates under the existing rules

#### Scenario: Divergence after a pre-archive mechanical merge keeps the target's spec changes
- **WHEN** a mechanical merge of **T** preceded the real archive, **T** changed an accepted spec that the archive also writes, and the real archive diverges from the saved rehearsal
- **THEN** Change Complete regenerates from the merge commit, not from **A**, so the restored spec keeps **T**'s change and matches the saved rehearsal; a regeneration that does not match the saved rehearsal is a judged stop

#### Scenario: Resumption skips effects already applied
- **WHEN** the archived evidence records link rewrites, evidence sections or completion checkpoint **C** as already applied
- **THEN** Change Complete skips those effects, preserves the existing **C** as an ancestor of any later **C**, and continues from the first unapplied step

#### Scenario: Resumption needs more than a meaning-preserving correction
- **WHEN** the remaining defect would require a new archive, a change to protected meaning, or new review or acceptance
- **THEN** Change Complete stops with the exact archived state and the decision the owner must make, and performs no effect

#### Scenario: Archived state is uncommitted
- **WHEN** the change branch holds uncommitted archive results without a recovery checkpoint
- **THEN** Change Complete refuses resumption, reports the exact repository, worktree, branch and dirty state, and the owner decides the recovery

#### Scenario: Change is already integrated or acceptance is missing
- **WHEN** the branch tip is already in **T**, or no recorded acceptance of **A** exists
- **THEN** Change Complete refuses resumption and makes no change
