# Tasks

## 1. Restore roadmap placement from any workspace

- [x] 1.1 Apply design.md D1 to every placement surface in the Documentation Plan:
  - `.openspec-kit/standards/workflow-rules.md` placement paragraph;
  - `.openspec-kit/standards/harness-workspaces.md`: "Classify target placement", "Isolated roadmap workspace" and the "At every lifecycle mutation boundary…" paragraph;
  - `.openspec-kit/docs/governed-git-lineage.md` and `.openspec-kit/docs/openspec-integration.md` (the named sentences);
  - `.agents/skills/osgk-roadmap-develop/SKILL.md` "Placement and separate publication".

  Scope the startup-cwd/`PASEO_AGENT_CWD` rule to change lifecycle mutation. State that the current session operates in the qualified roadmap worktree by command cwd. Restrict the session-cwd requirement to the step-5 owner-started fallback. Keep destination qualification, scope isolation, review, publication approval, merge verification and "never qualifies change mutation" intact; return to planning if any of those would weaken. Proof: the Automated Evidence 2 search.
- [x] 1.2 Apply design.md D2 in `.openspec-kit/lib/agent-action-runtime/targets.mjs` `classifyPlacement`: roadmap targets return `{status:'roadmap-isolated-workspace', currentBranch, requiredBranch:null}`. Leave `qualifyTarget`/`qualifySelectedTarget` and the change/improvement branches unchanged. Add one focused test to `tests/agent-action-runtime.test.mjs` for a roadmap target on a change branch, also asserting that an existing change target still reports `mismatch` off its branch. Proof: Automated Evidence 1; `./osgk-test` passes.

## 2. Completion marks the item Done and routes strategy automatically

- [x] 2.1 Apply design.md D3 and D4 to `.agents/skills/osgk-change-complete/SKILL.md`:
  - Edit the Required-context roadmap bullet, the approved-scope template ("no roadmap writes"), step 2 ("no roadmap phase write … in C"), step 7 ("no roadmap write is a completion effect") and step 8.
  - Add the D3 preparation before the step 5 practice archive: edit unit, the read-at-T rule, the no-op and no-write cases, and the conflict fallback that restores the branch file and reruns the rehearsal.
  - In step 8, reuse the prepared result and add the D4 same-session continuation: the exact `confirm-frame establish` frame change with its provenance, Roadmap Develop's own approvals, and pending reporting when it cannot proceed.
  - Do not add other roadmap fields, successor writes or objective archive.
- [x] 2.2 Apply design.md D3 and D4 to the standards:
  - `.openspec-kit/standards/operations-and-handoffs.md` "Protect historical roadmap content in change integration": admit exactly the origin item's computed Done Status entry and record it; every other roadmap difference still stops. Clarify that "Roadmap and improvement handoffs stay manual" covers only new-session launches.
  - `.openspec-kit/standards/workflow-rules.md`: name the Complete→Roadmap Develop continuation as a permitted handoff.
  - `.openspec-kit/standards/roadmaps.md` "Move from an item to a change", "When a roadmap item may start…" and "Reconcile completion once": the Done status is not material, and Roadmap Develop entry is automatic.
  - `.agents/skills/osgk-roadmap-develop/SKILL.md`: the "supplies accepted evidence or pending input" sentence.

- [x] 2.3 Implement design.md D3 “Practice-archive input (B1 correction)” in the existing `.openspec-kit/bin/openspec-archive-rehearsal.mjs` and `tests/openspec-archive-rehearsal.test.mjs`. Add the optional single `--roadmap-file` and matching exported-function input; admit only the tracked regular contained roadmap path, reject symlinks/invalid input, and overlay only that selected working file in the quarantined tree. Update `.agents/skills/osgk-change-complete/SKILL.md` step 5 to select the prepared file only when an edit exists and omit the option on the restored-file fallback. Update helper help with the bounded input and unchanged isolation. Proof: Automated Evidence 2’s focused suite and public CLI checks demonstrate selected-edit participation, roadmap conflict, unrelated dirt exclusion, no-option compatibility and invalid-input refusal while snapshot checks prove no real repository effects. Preserve archive ownership, strict checks and other conflict stops; no new helper or early C commit.

- [x] 2.4 Address Review Finding 1 and 2 using design.md D3's exact preparation-state restoration and HEAD-or-T source rules. In `.agents/skills/osgk-change-complete/SKILL.md` step 5, preserve preparation-entry bytes/absence and restore them on every failed rehearsal before fallback or stop; preserve unrelated dirt and stop truthfully on restoration uncertainty. In `.openspec-kit/bin/openspec-archive-rehearsal.mjs`, admit a selected regular source at HEAD or, only if absent there, at qualified T; use its regular mode and add it only to the quarantined index. Retain path/symlink/isolation and non-roadmap failure guards. Update help and `tests/openspec-archive-rehearsal.test.mjs` with the T-only roadmap case through function and CLI, actual merge result and unchanged snapshots. Proof: Automated Evidence 2 focused suite plus direct recovery-procedure comparison; live acceptance remains pending. Do not add a no-write waiver, generic cleanup or helper.

## 3. Reduce roadmap status vocabulary

- [x] 3.1 Apply design.md D5:
  - `.openspec-kit/templates/roadmap.md`: the Status line becomes `Proposed` or `Done`.
  - `.openspec-kit/standards/roadmaps.md` "Define bounded items" and "Move from an item to a change": two values; independent items are expressed through Dependencies; legacy labels are informational.
  - `.agents/skills/osgk-change-initiate/SKILL.md`: the "Informational Proposed/Ready/Active snapshots" sentence.
  - `.agents/skills/osgk-roadmap-develop/SKILL.md`: any status vocabulary.
  - Do not edit `roadmaps/**`.

## 4. Evidence

- [x] 4.1 Run Automated Evidence 2 (proposal) over `.openspec-kit/`, `.agents/skills/osgk-*`, `openspec/specs/` and the deltas, and disposition every hit in `evidence.md`. Apply same-context rewrite to each materially revised section. Run strict validation, the practice archive against the default ref, the focused rehearsal suite required by Automated Evidence 2, focused link checks, `./osgk-test` and `git diff --check`. Record the results and the delivered file list in `evidence.md`, and confirm the diff touches no `roadmaps/**` path.
- [x] 4.2 Prepare Human Acceptance 2 (proposal): write a setup script under this change's directory (`ha2-setup.sh`) that creates the disposable `/tmp` repository with a local bare `origin`, this branch's kit, a three-item roadmap and the scenario changes, plus a reset per scenario. Verify that the script runs and produces the expected starting state. Record the exact owner run steps in `evidence.md`. Do not run the Change Complete scenarios as ledger work, and do not infer acceptance. Human Acceptance 1 and 2 stay pending for the owner.
- [ ] 4.3 Apply the simplified Human Acceptance 2 (proposal): rewrite `ha2-setup.sh` to take no arguments and build the single final-item fixture (items 1–2 Done; item 3 Status wrapped over two lines; other roadmap text changed and pushed on `main` after the change branch is cut). Run it, verify the starting state, and record the sandbox and owner launch steps (Paseo agent with cwd at the change worktree) in `evidence.md`. Do not run the fixture's review, acceptance or completion as ledger work.
- [ ] 4.4 Record in `evidence.md` the HA1 schema fix (commit `81f71e6e`) as covered by Automated Evidence 1, and confirm `./osgk-test`, `node --test tests/openspec-archive-rehearsal.test.mjs`, `openspec validate automate-roadmap-workflow-transitions --strict` and `git diff --check` pass.

## Workflow follow-up

- Change Review assesses delivery. The owner runs Human Acceptance 1 (a live roadmap update from this change's worktree in the real repository) and Human Acceptance 2 (one live final-item completion in the disposable repository). Each observation and the owner's decision are recorded before completion. Change Complete must resolve the inherited `report-execute-ledger-progress` commits per the proposal's dependency.
