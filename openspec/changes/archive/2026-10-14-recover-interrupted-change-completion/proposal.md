## Why

Change Complete archives an accepted change first and runs some decisive checks afterwards. When one of those checks fails, the change is already archived. Governance then refuses the archived target (`archived-target-requires-owning-route`), so no governed route can finish the completion. This happened twice: on 2026-10-10 the archive left extra blank lines at the end of synced specs, and on 2026-10-13 the merge with `main` conflicted in three accepted specs. Both completions had to be finished by hand outside the workflow.

The source evidence is in the adopted [bug packet](../../../../improvements/archive/2026-10-14-recover-completion-after-archive-whitespace-failure/improvement.md). Its [disposition](../../../../improvements/archive/2026-10-14-recover-completion-after-archive-whitespace-failure/disposition.md) records what this change replaces.

## What Changes

- Change Complete runs a **practice archive** before the real one. It uses a temporary copy of `openspec/` that leaves out every other change, and it runs the same pinned OpenSpec 1.14.1 archive command there.
- Every check that could fail after an archive now runs on the practice result, before the real archive:
  - a blocked archive or an archive with warnings;
  - whitespace, using real `git diff --check` against `HEAD`;
  - the merge with the qualified integration target **T**, using the specs as they will look after sync.
- The before-archive half of the incoming-link and executable-dependency step moves ahead of the practice run.
- A failed check stops completion **before** the real archive, while the change is still active. The ordinary active-change routes then handle the fix.
- A small kit helper runs the practice archive and the checks, so the procedure and its tests share one deterministic implementation. It writes nothing to the real repository.

**Not changing:** archived targets stay refused for every entry, including Change Complete. Nothing reruns or undoes an archive, and nothing changes the A/C/T/M integration lineage, the OpenSpec version or any roadmap.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-completion`: one ADDED requirement. It requires the practice archive and its checks to pass before the real archive.

## Impact

- `.agents/skills/osgk-change-complete/SKILL.md`: the procedure is reordered, and the practice-run step is added.
- New `.openspec-kit/bin/openspec-archive-rehearsal.mjs` and its test `tests/openspec-archive-rehearsal.test.mjs`. The helper is distributed automatically because `.openspec-kit/distribution.txt` includes `.openspec-kit/`.
- `scripts/test-inventory.mjs` and `docs/testing.md`: the new test is registered.
- `openspec/specs/change-completion/spec.md`: changes through the delta when this change is completed.
- Unchanged: `.openspec-kit/lib/agent-action-runtime/targets.mjs` and Governance admission.

## Confirmed planning authority

On 2026-10-14 the owner:

- confirmed this is a **standalone** change, with no roadmap relationship;
- asked whether Change Complete could be reordered so that the archive happens only after the checks, and whether the whitespace bug was included;
- accepted the practice-archive design after a cost explanation (seconds of machine time, a minimal copy and no extra prompts);
- replied "Approve".
- on 2026-10-14, after Plan Review Stage 2, approved the corrections recorded in `plan-review.md`, including removing the comparison after the real archive and the regression and race tests.

This planning authority does not authorize implementation.

**Alternatives considered:**

- *Admit archived targets for Change Complete and add recovery steps.* This was the packet's recommendation and the first preview. It was replaced because it weakens archive protection, while reordering avoids the stranded state altogether.
- *Archive for real, check, and `git restore` on failure.* Rejected because it means undoing an archive.
- *Merge **T** into the change branch before archiving.* Not adopted. Running the merge check on the practice tree finds the same conflicts without adding a commit to A..C.
- *Compare the real archive with the practice result afterwards.* Removed in Plan Review: a mismatch found then would still strand the change.

**Overlap:** `offer-paseo-session-handoffs` modifies a different `change-completion` requirement, and `retain-qualified-frames-within-workflows` edits `governed-work`. Neither touches the archive order. Whichever change integrates later may need an additive spec merge.

## Evidence and Acceptance Plan

### Automated Evidence 1: Practice archive catches failures before the real archive

`tests/openspec-archive-rehearsal.test.mjs` (tasks 2.1–2.4) builds small local repositories and runs the pinned runtime. It shows that:

- a clean change passes and leaves the real specs, change folder, refs, index and object set unchanged;
- a delta that conflicts with a newer **T** is reported as `merge-conflict`;
- a spec ending in an extra blank line is reported as `whitespace-failed`;
- a scenario-loss delta is reported as `archive-blocked`, and a changed-Purpose delta as `archive-warning`.

In every failing case, the real repository's specs and the active change folder stay byte-identical.

### Automated Evidence 2: Existing suites and validation

`node --test tests/` passes, and `openspec validate --strict` passes for this change and for every accepted spec. Archived-target refusal is unchanged: the existing Governance target tests pass without being edited, and `targets.mjs` is unchanged from the trusted base.

### Human Acceptance 1

The owner reads the reordered Change Complete procedure and confirms that every failing check now happens before the real archive, and that the remaining race (**T** moving after the archive) is disclosed with its stop.

### Proof Method Gate

The smallest faithful method is local fixture tests against the pinned runtime. No paid agent session, live remote merge or scored experiment is needed.

## Documentation Plan

- **`.agents/skills/osgk-change-complete/SKILL.md` (executor):** reorder the procedure steps as `design.md` Decision 2 describes. Add the practice-run step before the archive step and move step 9's before-archive half ahead of it. Keep every existing guard.
- **The helper's `--help` text (executor and maintainer):** usage, statuses and exit codes.
- **`docs/testing.md` (maintainer):** add the `openspec-archive-rehearsal` group row given in task 4.1.
- No other durable documentation changes.
