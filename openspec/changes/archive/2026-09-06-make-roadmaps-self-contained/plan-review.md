# Plan Review

## Preflight

- **Entry:** Automatic from Change Initiate.
- **Target:** Complete standalone plan for `make-roadmaps-self-contained`.
- **Immutable initiation base:** `86d1965`.
- **Initial plan checkpoint:** `dd9c660326894fc6b6deb010185140fc1e8044e5`.
- **Roadmap relationship:** None. The owner explicitly selected a standalone change after receiving the active-roadmap alternative and its lifecycle consequence; this plan changes no roadmap item or pointer.
- **OpenSpec state:** Version 1.8.0 reported `spec-driven`, every schema-reported planning artifact complete, and the repository-local action context valid. Strict validation passed before Stage 1.
- **Overlap:** Untracked `dist/` is unrelated and excluded. No active tracked work overlaps the plan paths.
- **Coverage:** `new`. This plan had no prior Plan Review baseline.
- **Rigor:** Focused. The architecture is deliberately small and reversible, but historical ownership classification, repository-wide link repair, and two lifecycle archive routes warranted independent challenge.
- **Mode:** One isolated read-only Stage 1, selected under the automatic new-plan rule.
- **Reviewer configuration:** The owner selected `gpt-5.6-sol`, reasoning `medium`, in the current Direction. The harness was asked for that pair; actual model and reasoning were not independently available.

## Stage 1

The isolated reviewer assessed the frozen plan at `dd9c660`. It made no repository changes and returned four material findings.

### Review Finding 1: The delta changed unrelated accepted behavior

- **Evidence:** The roadmap-development delta removed the accepted future-ideas template obligation and replaced its project-owned future-ideas route with Improvement Capture, although this change concerns roadmap folders only.
- **Affected surface:** `specs/roadmap-development/spec.md` and archive applicability.
- **Suggested remedy:** Restore the complete accepted future-ideas behavior.
- **Limitation:** Current roadmap guidance may already diverge from that accepted requirement, but this plan has no authority to reconcile the separate issue.

### Review Finding 2: Evidence obligations lacked stable IDs

- **Evidence:** The proposal used unnumbered Automated Evidence and Human Acceptance labels, which would not give execution and completion stable terminal-result identities.
- **Affected surface:** `proposal.md`, task-to-evidence mapping, and completion guards.
- **Suggested remedy:** Use the required numbered label form and carry those IDs into delivery evidence.

### Review Finding 3: Documentation evaluation was absent

- **Evidence:** The plan materially changes route- and permission-heavy agent guidance but required only structural, distribution, and link checks.
- **Affected surface:** The Documentation Plan, task ledger, and evidence obligations.
- **Suggested remedy:** Require the in-context writing evaluation and the conditional Fresh Reader decision after documentation stabilizes.

### Review Finding 4: Workflow behavior lacked faithful real-use proof

- **Evidence:** Static contract checks and final-folder inspection could not establish that the ordinary governed workflow qualifies ownership, paths, links, and safe stops or performs an intact move.
- **Affected surface:** Evidence and Acceptance Plan and task ledger.
- **Suggested remedy:** Add a bounded ordinary-entry observation covering qualification, one safe stop, and an intact move, using the closest safe representative only when another live move would be unsafe or add no confidence.

## Stage 2 dispositions

All four findings are **accepted as blocking plan corrections**. Each corrects completeness or preserves existing behavior inside the owner-approved standalone outcome. None adds a shared artifact rule, changes OpenSpec or improvement lifecycle behavior, links the work to roadmap Item 4, or authorizes implementation.

- **Review Finding 1 — accept; plan correction:** Restore the accepted future-ideas template and routing language verbatim in substance. The pre-existing guidance/spec divergence remains outside this change.
- **Review Finding 2 — accept; plan correction:** Replace the informal labels with `Automated Evidence 1–6` and `Human Acceptance 1–2`, and make the final verification task name the automated IDs.
- **Review Finding 3 — accept; plan correction:** Add Automated Evidence 6, Documentation Plan proof, and Task 4.5 for in-context evaluation plus a conditional Fresh Reader run or justified skip.
- **Review Finding 4 — accept; plan correction:** Add Automated Evidence 5, Human Acceptance 2, and Task 4.4 for an ordinary-entry representative that exercises qualification, a collision-or-ambiguity stop, and one intact move with explicit representative limitations.

- **Correction class:** Bounded Change Update; no roadmap change.
- **Authority:** The owner's approved outcome covers required corrections within the planning artifacts and directly related proof. No new consequence or owner choice is introduced.
- **Authorized route:** Change Update -> bounded Plan Review recheck.

## Bounded correction recheck

The corrected plan restores every accepted future-ideas scenario and keeps the folder change limited to roadmap-owned behavior. It gives every evidence and acceptance obligation a stable ID, adds the mandatory documentation-quality decision, and adds a workflow-level representative without requiring another destructive live migration.

The objective remains the minimum complete standalone result. A roadmap-only standard plus thin lifecycle consumers is simpler than a shared artifact abstraction and still supplies one complete source for topology and archive safety. A documentation-only convention would be smaller in files but incomplete because it would not change or prove Roadmap Develop and Change Complete behavior. A migration-only edit would leave future projects exposed to the same stale-support failure.

The corrected artifacts remain owner-readable: they state the folder result, ownership boundary, intact-move behavior, migration limit, proof, and exclusions directly. The in-context writing evaluation found no observable comprehension defect. A Fresh Reader was not selected for the planning artifacts because the owner participated in the exact architecture decision and no unresolved route, permission, or stop comprehension risk remained after correction; delivery still requires the conditional Fresh Reader decision for the implemented agent guidance.

## Delta archive applicability

OpenSpec 1.8.0 reported five `MODIFIED` requirements across `roadmap-development` and `change-completion`. Direct comparison with the accepted specifications confirms:

- `Owner-approved project-owned artifacts` preserves every prior scenario, including the unrelated future-ideas behavior, while changing only roadmap topology and support placement;
- `Real bootstrap acceptance` preserves its four scenarios while relocating the original reference with its owning archive;
- `Roadmap objective archival` preserves realization, abandonment, and supersession and adds collision and residual-state stops;
- `Active roadmap review context remains usable and history remains locatable` preserves both scenarios while changing the history destination from a shared archive to the owning roadmap folder; and
- `Roadmap completion and objective archive` preserves all five prior scenarios and adds one recoverable intact-move failure scenario.

No accepted scenario is silently dropped or replaced through omission.

## Validation and acceptance preview

- `openspec status --change make-roadmaps-self-contained --json`: planning complete.
- `openspec validate make-roadmaps-self-contained --strict --json`: passed after correction.
- `openspec show make-roadmaps-self-contained --json --deltas-only`: five modified requirements inspected directly against accepted counterparts.
- `git diff --check` on the change paths: passed after correction.
- **Automated Evidence 1–6:** Planned and traceable to Tasks 4.1–4.6; no delivery result is claimed during planning.
- **Human Acceptance 1–2:** Clearly previewed and remain pending until reviewed delivery exists.
- **Limitations:** Stage 1 actual runtime identity was unavailable. No implementation, migration, live archive, acceptance, completion, push, or publication was performed.

## Result

The corrected plan is stable and Apply-ready. Execution remains separately authorized and has not begun.

## Post-delivery acceptance-evidence correction

Change Review later established that Human Acceptance 2 duplicated Automated
Evidence 5: the owner could not directly observe the governed agent's
temporary filesystem operation, while the system could reliably record the
collision stop, intact hashes, source absence, link repair, and unrelated
folder preservation. The owner authorized counting that lifecycle observation
as automated evidence.

This is a bounded correction to the evidence and acceptance plan. It preserves
the required lifecycle behavior, Automated Evidence 5, its limitations, Human
Acceptance 1, every delta requirement and scenario, and the standalone change
boundary. It removes only the duplicative and non-observable human gate.

The corrected proposal is internally coherent, strict OpenSpec validation
passes, and `git diff --check` passes. Coverage is bounded and the correction
is directly provable, so the automatic Plan Review recheck is context-
integrated Verification. No isolated Stage 1 is required. The corrected plan
is stable and returns through Change Execute to the originating Change Review.
