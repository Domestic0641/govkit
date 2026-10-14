## Why

Change Complete archives an accepted change first and runs some decisive checks afterwards. When one of those checks fails, the change is already archived. Governance then refuses the archived target (`archived-target-requires-owning-route`), so no governed route can finish the completion. This happened twice: on 2026-10-10 the archive left extra blank lines at the end of synced specs, and on 2026-10-13 the merge with `main` conflicted in three accepted specs. Both completions had to be finished by hand outside the workflow.

The source evidence is in the adopted [bug packet](../../../improvements/archive/2026-10-14-recover-completion-after-archive-whitespace-failure/improvement.md). Its [disposition](../../../improvements/archive/2026-10-14-recover-completion-after-archive-whitespace-failure/disposition.md) records what this change replaces.

## What Changes

- Change Complete runs a **practice archive** before the real one. It uses a minimal temporary copy holding the accepted specs, the one change folder and the OpenSpec config, and it runs the same pinned OpenSpec 1.14.1 archive command there.
- Every check that could fail after an archive now runs on the practice result, before the real archive:
  - strict validation;
  - whitespace (`git diff --check` semantics);
  - the merge check against the current default branch, using the specs as they will look after sync.
- A failed check stops completion **before** any real mutation, while the change is still active. The ordinary active-change routes then handle the fix.
- After the practice run passes, Change Complete archives for real and verifies that the synced specs match the practice result byte for byte. A mismatch stops completion before the link rewrites, checkpoint or integration.
- A small kit helper runs the practice archive and the comparison. It lets the procedure and its tests use one deterministic implementation.
- A regression test protects against extra blank lines at the end of synced specs. OpenSpec 1.14.1 does not produce them today.

**Not changing:** archived targets stay refused for every entry, including Change Complete. Nothing reruns or undoes an archive, and nothing changes the A/C/T/M integration lineage, the OpenSpec version or any roadmap.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-completion`: two ADDED requirements. The first requires the practice archive and its checks to pass before the real archive. The second requires the real archive to match the practice result before any later completion effect.

## Impact

- `.agents/skills/osgk-change-complete/SKILL.md`: the procedure is reordered, and the practice-run and comparison steps are added.
- New `.openspec-kit/bin/openspec-archive-rehearsal.mjs` and its test `tests/openspec-archive-rehearsal.test.mjs`. The helper is added to `.openspec-kit/distribution.txt` if that file enumerates kit binaries.
- `openspec/specs/change-completion/spec.md`: changes through the delta when this change is completed.
- Unchanged: `.openspec-kit/lib/agent-action-runtime/targets.mjs` and Governance admission.

## Confirmed planning authority

On 2026-10-14 the owner:

- confirmed this is a **standalone** change, with no roadmap relationship;
- asked whether Change Complete could be reordered so that the archive happens only after the checks, and whether the whitespace bug was included;
- accepted the practice-archive design after a cost explanation (seconds of machine time, a minimal copy and no extra prompts);
- replied "Approve".

This planning authority does not authorize implementation.

**Alternatives considered:**

- *Admit archived targets for Change Complete and add recovery steps.* This was the packet's recommendation and the first preview. It was replaced because it weakens archive protection, while reordering avoids the stranded state altogether.
- *Archive for real, check, and `git restore` on failure.* Rejected because it means undoing an archive.
- *Merge `main` into the change branch before archiving.* Not adopted. Running the merge check on the practice tree finds the same conflicts without adding a commit to A..C.

**Overlap:** `offer-paseo-session-handoffs` modifies a different `change-completion` requirement, and `retain-qualified-frames-within-workflows` edits `governed-work`. Neither touches the archive order. Whichever change integrates later may need an additive spec merge.

## Evidence and Acceptance Plan

### Automated Evidence 1: Practice archive catches failures before mutation

`tests/openspec-archive-rehearsal.test.mjs` builds small local repositories and runs the pinned runtime. It shows that:

- a clean change passes;
- a delta that conflicts with a newer default-branch spec is reported as a merge conflict;
- synced specs that end in extra blank lines are reported as a whitespace failure;
- a strict-validation failure is reported.

In every failing case, the real repository's specs and the active change folder stay byte-identical.

### Automated Evidence 2: Real archive matches the practice run

The same test archives for real after a passing practice run and confirms that the comparison passes. Next, it edits one synced spec and confirms the comparison reports that exact file. Finally, it moves the default branch after the practice run and confirms that the merge recheck before integration reports the conflict.

### Automated Evidence 3: Whitespace regression on 1.14.1

A delta whose spec ends in extra blank lines archives through 1.14.1 without leaving extra blank lines at the end of the accepted spec. This matches the 2026-10-14 probe. If a future runtime changes this behavior, this test fails and Automated Evidence 1 still stops completion.

### Automated Evidence 4: Existing suites and validation

`node --test tests/` passes, and `openspec validate --strict` passes for this change and for every accepted spec. Archived-target refusal is unchanged: the existing Governance target tests pass without being edited.

### Human Acceptance 1

The owner reads the reordered Change Complete procedure and confirms that every failing check now happens before the real archive, and that the remaining race (`main` moving after the archive) is disclosed with its stop.

### Proof Method Gate

The smallest faithful method is local fixture tests against the pinned runtime. No paid agent session, live remote merge or scored experiment is needed.

## Documentation Plan

- **`.agents/skills/osgk-change-complete/SKILL.md` (executor):** reorder the procedure steps as `design.md` describes. Add the practice-run step before archive step 5 and the comparison after verification step 6. Keep every existing guard.
- **The helper's `--help` text (executor and maintainer):** usage, outputs and exit codes.
- **`docs/testing.md` (maintainer):** add one line naming the new test only if the guide lists test groups by purpose.
- No other durable documentation changes.
