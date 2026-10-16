## Why

On 2026-10-16 Change Complete stopped after the real OpenSpec archive of `report-governance-reset-on-kit-source-change`. The real archive's synchronized specs differed from the archive rehearsal. Step 6 of the Completion skill runs bare `openspec archive`. In that session, bare `openspec` resolved to a global 1.8.0 install, while the rehearsal used the pinned 1.14.1 runtime. Governance then refused the archived change (`archived-target-requires-owning-route`), so no governed route could finish completion. The owner had to approve DIRECT recovery (commit `3d0cd918`, merged as `7400df17`).

The earlier change [`recover-interrupted-change-completion`](../archive/2026-10-14-recover-interrupted-change-completion/proposal.md) kept that refusal and moved every check that can fail ahead of the real archive. That design assumes the rehearsal predicts the real archive exactly. This incident shows that the assumption can fail.

## What Changes

1. **Same pinned entry for the real archive.** Change Complete runs the real archive through `node .openspec-kit/bin/openspec-native.mjs archive <change> --json --yes`, the same pinned runtime the rehearsal resolves, instead of bare `openspec archive`.
2. **Archive divergence is detected and named.** The rehearsal reports a SHA-256 digest of every synchronized spec the archive produces, before any spec-EOF correction. Change Complete keeps that result outside the repository. Immediately after the real archive, the rehearsal helper's new compare mode checks the real `openspec/specs/` bytes against those digests. A mismatch is reported as `archive-divergence` with per-path expected and actual digests, not as a whitespace failure. Completion stops and records the result.
3. **Narrow governed resumption.** Governance admits exactly one archived-target case: entry `osgk-change-complete` for a change whose only local markers are archived and observed only on its own `change/<name>` branch. Every other archived target, entry and active/archive conflict is still refused. Change Complete gains a **Resume after the real archive** procedure. It independently verifies Change Review's recorded acceptance of **A**, the archived destination and that **C** is not yet integrated into **T**. It then permits only meaning-preserving corrections (the prequalified spec-output correction, or bytes proven equal to the pinned rehearsal) and the existing integration and cleanup steps. It never reopens acceptance, re-archives, unarchives or re-enters Execute or Review. Any other defect stops with the exact state.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-completion`: the archive command requirement names the pinned entry; the rehearsal requirement replaces the scenario "Archived targets stay refused" with a narrow resumption scenario; an ADDED requirement covers divergence detection; an ADDED requirement covers the resumption route.
- `agent-action-runtime`: the local archive restriction requirement gains the single Change Complete resumption exception and keeps every other refusal.

## Impact

- `.agents/skills/osgk-change-complete/SKILL.md`: step 5 keeps the rehearsal JSON, step 6 uses the pinned entry, a new post-archive comparison step, and a new resumption section.
- `.openspec-kit/bin/openspec-archive-rehearsal.mjs`: digest output and a `--compare-synced <rehearsal-json>` mode.
- `.openspec-kit/lib/agent-action-runtime/targets.mjs`: `qualifySelectedTarget` and `qualifyTarget` admit the single case.
- Tests: `tests/agent-action-runtime.test.mjs` (admitted and still-refused cases) and `tests/openspec-archive-rehearsal.test.mjs` (forced-divergence fixture). `docs/testing.md` row updated.
- Unchanged: OpenSpec version, global OpenSpec, Codex runtime routing, generated `openspec-*` skills, roadmaps, the A/C/T/M lineage.

## Origin

- Adopted packet: [`resume-completion-after-unrehearsed-archive`](../../../improvements/archive/2026-10-16-resume-completion-after-unrehearsed-archive/improvement.md), with its [disposition](../../../improvements/archive/2026-10-16-resume-completion-after-unrehearsed-archive/disposition.md). All three recommendations are adopted.
- Packet scan (2026-10-16, base `7b83bbb`): the sibling bug packets `harden-release-command`, `preserve-working-state-after-refused-confirmation` and `untrusted-worktree-correlation-diagnostics` are being planned in parallel sessions. They are related only by history and stay unchanged. Other active packets are unrelated and stay unchanged.

## Confirmed planning authority

- Roadmap relationship: **standalone**, chosen by the owner after disclosure. It overlaps item 5 of `direct-integration-and-clean-branches` only as text in the Change Complete skill. That is a text merge, not a dependency. No roadmap write.
- Owner reply in source session `01a1464d` (2026-10-16): "standalone. let's do a full version. approve." That reply confirms the full outcome above.
- Launch approval for this session: "approve.", under owner direction "Please launch them as parallel sessions." (session `4f08663`).
- This planning authority does not authorize implementation.

**Baselines and alternatives:**

- *Smallest baseline (items 1 and 2 only).* Rejected by the owner. Any other post-archive divergence, for example a future upstream change, would still strand an archived change and force DIRECT recovery.
- *Admit every archived change for Change Complete.* Rejected: it weakens archive protection for integrated or foreign archives, where resumption has no meaning.
- *Re-archive or unarchive on divergence.* Rejected: it undoes an archive and loses the evidence of what diverged.
- *The comparison that the earlier change removed.* Plan Review of `recover-interrupted-change-completion` removed a post-archive comparison because a mismatch would still strand the change. Item 3 removes that reason, so the comparison now has a governed follow-up.

Retained complexity: digests rather than full byte copies keep the rehearsal result small; the Governance exception is a predicate over evidence that already exists, so no new catalog or index is needed.

## Evidence and Acceptance Plan

### Automated Evidence 1: Governance exception

`tests/agent-action-runtime.test.mjs` shows that `qualifySelectedTarget` and `qualifyTarget` admit an archive-only change observed only on `change/<name>` for `osgk-change-complete` and return `requiredBranch: change/<name>` and `resumption: 'archived-unintegrated'`. They still throw `archived-target-requires-owning-route` for: every other entry; an archive observed on the default branch or any other branch; an active/archive conflict; and archived roadmaps or improvements. The existing refusal tests stay unedited and pass.

### Automated Evidence 2: Forced divergence

`tests/openspec-archive-rehearsal.test.mjs` adds a disposable fixture. It runs the rehearsal, performs the real pinned archive in the fixture, then alters one synchronized spec byte (standing in for a different runtime). `--compare-synced` reports `archive-divergence` with that path and both digests. An unaltered archive reports `passed`. The rehearsal JSON includes `syncedSpecs` digests taken before any EOF correction.

### Automated Evidence 3: Validation

`node --test tests/` passes; `openspec validate resume-completion-after-unrehearsed-archive --strict` and `openspec validate --specs --strict` pass; focused link checks pass for changed Markdown; `git diff --check` is clean.

### Human Acceptance 1

The owner reads the revised Change Complete steps 5–7 and the resumption section. The owner confirms that the real archive uses the pinned entry, that a divergence is named, and that resumption permits only meaning-preserving corrections and integration.

### Proof Method Gate

Ordinary unit and fixture tests faithfully cover the risk. No experiment is needed.

## Documentation Plan

- `.agents/skills/osgk-change-complete/SKILL.md`: procedure (tasks 3.x).
- `docs/testing.md`: update the `openspec-archive-rehearsal` row to mention divergence comparison (task 4.2).
- No new durable documents. Accepted specs change through the deltas at completion.
