# Change Review

## Preflight

- **Entry:** Automatic from Change Execute.
- **Target:** First complete delivery of standalone change `make-roadmaps-self-contained`.
- **Reviewed-plan base:** `0eab8d7`.
- **Delivery checkpoint:** `b05d7b4` (`execute: make roadmaps self-contained`).
- **Roadmap relationship:** None; the delivery makes no roadmap lifecycle mutation.
- **Overlap:** The pre-existing untracked `dist/` directory is unrelated and excluded.
- **Coverage:** `new`; there is no prior independently reviewed delivery baseline.
- **Rigor:** Focused. The rule is small and reversible, while ownership-sensitive migration, link repair, and two lifecycle consumers require independent challenge.
- **Mode:** One isolated, read-only Stage 1 under the automatic new-delivery rule.
- **Reviewer configuration:** The owner selected `gpt-5.6-sol`, reasoning `medium`, in the current Direction. The harness was asked for that pair; actual runtime model and reasoning were not independently available.

## Stage 1 findings

### Review Finding 1: Automated evidence was not sufficiently reconstructable

- **Severity:** Critical.
- **Evidence:** The initial delivery record omitted the delivery checkpoint and summarized Automated Evidence 1–3, 5, and 6 without enough command, observation, source, and result detail to reconstruct each claim. The representative archive record did not preserve its collision observation or command sequence.
- **Disposition:** Accepted as a blocking, bounded evidence correction. Expand `evidence.md` and rerun the representative archive observation because its original collision trace was not reconstructable.

### Review Finding 2: The topology test did not reject arbitrary loose files

- **Severity:** Warning.
- **Evidence:** The first delivery filtered top-level entries to directories before comparison, so an arbitrary loose roadmap-owned file under `roadmaps/` could pass despite Task 4.1.
- **Disposition:** Accepted as a bounded implementation correction. Assert that every non-archive top-level entry is a directory before validating the collection contract.

### Review Finding 3: One active task ledger retained the removed shared path

- **Severity:** Warning.
- **Evidence:** `openspec/changes/support-external-governed-advisory-work/tasks.md` still named `roadmaps/references/`, although the retained packet moved into the active deterministic-governance roadmap's `references/` directory.
- **Disposition:** Accepted as a bounded documentation correction. Repair only that path literal while preserving the completed task's historical meaning.

No suggestions were reported. Stage 1 otherwise found the implementation faithful and coherent, all five modified requirements represented, all 25 delta scenarios preserved, and no shared artifact abstraction or out-of-scope roadmap/lifecycle change.

## Stage 2 route

All findings are within the reviewed plan's test, link-repair, and evidence scope. They require no protected-plan or roadmap change. The original execution authority covers the bounded correction route through Change Execute and return to this Change Review. Human Acceptance 1 and 2 remain pending and cannot be inferred.

## Bounded correction recheck

- **Review Finding 1:** Resolved. `evidence.md` now records the delivery checkpoint, actors and sources, exact commands or command classes, observations, terminal results, and limitations for Automated Evidence 1–6. The representative archive observation was rerun at `/tmp/osgk-roadmap-review.YgzzHA`, including a reconstructable collision refusal.
- **Review Finding 2:** Resolved. The topology test now rejects every loose top-level entry under `roadmaps/` other than the `archive/` directory before it checks active collection identity and canonical files.
- **Review Finding 3:** Resolved. The active support-external-governed-advisory-work task ledger now names the collection-local reference path.

The focused and directly affected suite passes 16/16, strict OpenSpec validation passes, and `git diff --check` passes. The full suite passes 178/179; the one failure is the unchanged, unrelated Pi temporary-fixture dependency limitation. Delta archive applicability remains valid with all five modified requirements and their accepted scenarios preserved. No blocking finding remains.

The delivery is technically stable and acceptance-ready. Human Acceptance 1 and 2 remain the only completion gates; accepted-spec synchronization, change archival, and roadmap effects have not occurred.

## Human Acceptance 1 feedback

During owner inspection, the collection-local review history appeared to
belong to older, separate roadmaps because the folder itself was introduced on
2026-09-06. Repository history and the records' target declarations establish
that `roadmap.md` continues the canonical roadmap created on 2026-08-27 and
that the differently titled episodes reviewed successive revisions or topics
within it. The owner authorized a bounded usability correction: the local
review-history index now states that inherited lineage explicitly. No record
was reassigned and no roadmap meaning changed.

## Human Acceptance 2 correction

The owner could not directly observe the temporary filesystem lifecycle used
for the former Human Acceptance 2 and authorized counting it as automated
evidence. Stage 2 accepts this as a protected-plan correction: Automated
Evidence 5 already owns the exact collision, intact-move, source-absence,
link-repair, and unrelated-preservation observations. The proposal now states
that system-observable role explicitly and removes the duplicative human gate.
Human Acceptance 1 remains unchanged.

The bounded Plan Review recheck at `19d8dda` found the corrected evidence and
acceptance plan stable. Change Execute required no implementation mutation;
the existing automated observation was revalidated and returned to this
Change Review. The former Human Acceptance 2 is resolved by Automated Evidence
5 and is no longer a completion gate.

## Acceptance result

After the collection-local lineage clarification and the approved removal of
the duplicative Human Acceptance 2 gate, the owner explicitly accepted Human
Acceptance 1. All planned automated evidence is supported within its recorded
conditions, no review finding remains open, and no unresolved human acceptance
label remains. The reviewed delivery is acceptance-ready for separately
authorized Change Complete.
