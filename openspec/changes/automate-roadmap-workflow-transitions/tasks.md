# Tasks

## 1. Restore roadmap placement from any workspace

- [ ] 1.1 Apply design.md D1 to `.openspec-kit/standards/workflow-rules.md` (placement paragraph), `.openspec-kit/standards/harness-workspaces.md` ("Classify target placement" and "Isolated roadmap workspace") and `.agents/skills/osgk-roadmap-develop/SKILL.md` ("Placement and separate publication"). Scope the startup-cwd/`PASEO_AGENT_CWD` rule to change lifecycle mutation, state that the current session operates in the qualified roadmap worktree by command cwd, and restrict the session-cwd requirement to the step-5 owner-started fallback. Replace "actual session admission" and "command-cwd substitution" in Roadmap Develop as D1 specifies. Keep destination qualification, scope isolation, review, publication approval, merge verification and "never qualifies change mutation" intact. Return to planning if any of those would weaken. Proof: the Automated Evidence 2 search shows no remaining roadmap-lane session-cwd requirement.
- [ ] 1.2 Apply design.md D2 in `.openspec-kit/lib/agent-action-runtime/targets.mjs` `classifyPlacement`: roadmap targets return `{status:'roadmap-isolated-workspace', currentBranch, requiredBranch:null}`. Leave `qualifyTarget`/`qualifySelectedTarget` and the change/improvement branches unchanged. Add one focused test to `tests/agent-action-runtime.test.mjs` covering a roadmap target on a change branch, and assert that an existing change target still reports `mismatch` off its branch. Proof: Automated Evidence 1; `./osgk-test` passes.

## 2. Completion marks the item Done and routes strategy automatically

- [ ] 2.1 Apply design.md D3 and D4 to `.agents/skills/osgk-change-complete/SKILL.md`:
  - Edit the Required-context roadmap bullet (currently "no roadmap writes"), the approved-scope template ("no roadmap writes"), procedure step 2 ("no roadmap phase write … in C"), step 7 ("no roadmap write is a completion effect") and step 8.
  - Step 8 gains the four-case origin-item rule, the exact Status line form, the no-op cases and the same-run Roadmap Develop continuation for material consequences, with pending reporting when it cannot proceed.
  - Do not add other roadmap fields, successor writes or objective archive.
- [ ] 2.2 Apply design.md D3 to `.openspec-kit/standards/operations-and-handoffs.md` "Protect historical roadmap content in change integration": admit exactly the origin item's computed Done Status line and record it, while every other roadmap difference still stops. Apply D3–D4 to `.openspec-kit/standards/roadmaps.md` "Move from an item to a change" (Complete's status write), "When a roadmap item may start…" and "Reconcile completion once" (Done status not material; automatic Roadmap Develop continuation).

## 3. Reduce roadmap status vocabulary

- [ ] 3.1 Apply design.md D5:
  - `.openspec-kit/templates/roadmap.md`: Status line becomes `Proposed` or `Done`.
  - `.openspec-kit/standards/roadmaps.md` "Define bounded items" and "Move from an item to a change": two values; independent items are expressed through Dependencies; legacy labels are informational.
  - `.agents/skills/osgk-change-initiate/SKILL.md`: the "Informational Proposed/Ready/Active snapshots" sentence.
  - `.agents/skills/osgk-roadmap-develop/SKILL.md`: any status vocabulary.
  - Do not edit `roadmaps/**`.

## 4. Evidence and handoff

- [ ] 4.1 Run the Automated Evidence 2 search over `.openspec-kit/`, `.agents/skills/osgk-*` and this change's deltas. Disposition every hit in `evidence.md`. Apply same-context rewrite to each materially revised section. Run `openspec validate automate-roadmap-workflow-transitions --strict`, focused link checks on edited Markdown, `./osgk-test` and `git diff --check`. Record results and the delivered file list in `evidence.md`, with Human Acceptance 1 and 2 recorded as pending (proposal Evidence and Acceptance Plan). Confirm the diff touches no `roadmaps/**` path.

## Workflow follow-up

- Change Review assesses delivery. The owner supplies Human Acceptance 1 (a real roadmap request from a Paseo change workspace) and Human Acceptance 2 (a real roadmap-origin completion), or explicitly waives them. Before integration, Change Complete must resolve the inherited `report-execute-ledger-progress` commits per the proposal's dependency.
