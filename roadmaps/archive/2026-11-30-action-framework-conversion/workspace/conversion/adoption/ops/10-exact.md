# P1: the exact operations

This file holds the operations that work session P1 wrote for every register entry whose text and place are exact. The ids run from OP-E1 to OP-E106.

**Operations by kind (106).**

| Kind | Count | Operations |
|---|---|---|
| splice | 19 | OP-E1 to OP-E19 |
| copy-file | 16 | OP-E20 to OP-E35 |
| copy-section | 2 | OP-E36, OP-E37 |
| replace | 50 | in OP-E38 to OP-E106 |
| insert-after | 16 | in OP-E38 to OP-E106 |
| insert-before | 2 | OP-E103, OP-E105 |
| delete | 1 | OP-E106 |

**Register entries (282: 98 exact, 184 needs placing).**

- Handled by an operation: 80 entries.
  - 19 whole items, spliced: AD1 to AD4, AD7, AD32 to AD34, AD53 to AD56, AD58, AD59, AD75, AD78, AD80 to AD82.
  - 16 drafted templates and examples, copied: AD8 to AD17, AD35, AD38, AD60 to AD63.
  - 35 exact held items: AD18 to AD22, AD39 to AD41, AD46, AD47, AD64, AD72, AD73, AD108, AD109, AD148, AD149, AD164, AD166 to AD174, AD176, AD190, AD243, AD244, AD254, AD257, AD259, AD269.
  - 10 entries in the two sections that design D4 places as whole files: AD93 to AD99 (OP-E36) and AD139 to AD141 (OP-E37). The register marks them `needs placing`; D4 gives their place.
- Exact, and needing no operation: 1 entry. AD51: the spliced `change.execute` (OP-E6) already carries it.
- Exact, with `Adoption: none`: 3 entries, AD144, AD160 and AD161.
- Exact, left for S2: 24 entries. `N/progress.md`, "P1", lists each with its reason.
- Partial items, not spliced: 4 entries, AD76, AD77, AD89 and AD100. `N/decisions.md` has a line for each.
- Needs placing, left for S2: the other 170 entries.

**Two counts that are not 1.** OP-E64 and OP-E68 add a Kit source sentence that names `drafts/sessions.mapping.md`. The build rewrites that pointer to `history/adopted-drafts/`, so the new text as written is in the result 0 times (`occurs: 0`). The new text of OP-E85 is also the new text of OP-E86, so it is in the result twice (`occurs: 2`).

# Splices

## OP-E1 · splice `review.planning` from `drafts/review.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- item: `review.planning`
- section: Actions
- place: replace
- source: AD1; draft item `drafts/review.md` › Actions › `review.planning`

## OP-E2 · splice `review.delivery` from `drafts/review.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- item: `review.delivery`
- section: Actions
- place: replace
- source: AD2; draft item `drafts/review.md` › Actions › `review.delivery`

## OP-E3 · splice `review.worker` from `drafts/review.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- item: `review.worker`
- section: Actions
- place: replace
- source: AD3; draft item `drafts/review.md` › Actions › `review.worker`

## OP-E4 · splice `review.dispose` from `drafts/review.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- item: `review.dispose`
- section: Actions
- place: replace
- source: AD4; draft item `drafts/review.md` › Actions › `review.dispose`

## OP-E5 · splice `change.execute` from `drafts/execute.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- item: `change.execute`
- section: Actions
- place: replace
- source: AD32; draft item `drafts/execute.md` › Actions › `change.execute`

## OP-E6 · splice `execute.worker` from `drafts/execute.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- item: `execute.worker`
- section: Actions
- place: replace
- source: AD33; draft item `drafts/execute.md` › Actions › `execute.worker`

## OP-E7 · splice `change.complete` from `drafts/complete.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- item: `change.complete`
- section: Actions
- place: replace
- source: AD53; draft item `drafts/complete.md` › Actions › `change.complete`

## OP-E8 · splice `routing.owner-messages` from `drafts/routing.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `routing.owner-messages`
- section: Rules
- place: replace
- source: AD78; draft item `drafts/routing.md` › Rules › `routing.owner-messages`

## OP-E9 · splice `routing.working-mode` from `drafts/routing.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `routing.working-mode`
- section: Rules
- place: replace
- source: AD80; draft item `drafts/routing.md` › Rules › `routing.working-mode`

## OP-E10 · splice `routing.target` from `drafts/routing.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `routing.target`
- section: Rules
- place: replace
- source: AD81; draft item `drafts/routing.md` › Rules › `routing.target`

## OP-E11 · splice `routing.entry-action` from `drafts/routing.md` (replaces the adopted item)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `routing.entry-action`
- section: Rules
- place: replace
- source: AD82; draft item `drafts/routing.md` › Rules › `routing.entry-action`

## OP-E12 · splice `evidence.live-behaviour-check` from `drafts/execute.md` (new item, after evidence.experiments)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- item: `evidence.live-behaviour-check`
- section: Rules
- place: after:evidence.experiments
- source: AD34; draft item `drafts/execute.md` › Rules › `evidence.live-behaviour-check`

## OP-E13 · splice `recovery.mechanical-resolution` from `drafts/complete.md` (new item, after recovery.bounded)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- item: `recovery.mechanical-resolution`
- section: Rules
- place: after:recovery.bounded
- source: AD54; draft item `drafts/complete.md` › Rules › `recovery.mechanical-resolution`

## OP-E14 · splice `recovery.spec-restoration` from `drafts/complete.md` (new item, after recovery.mechanical-resolution)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- item: `recovery.spec-restoration`
- section: Rules
- place: after:recovery.mechanical-resolution
- source: AD55; draft item `drafts/complete.md` › Rules › `recovery.spec-restoration`

## OP-E15 · splice `recovery.archived-change` from `drafts/complete.md` (new item, after recovery.spec-restoration)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- item: `recovery.archived-change`
- section: Rules
- place: after:recovery.spec-restoration
- source: AD56; draft item `drafts/complete.md` › Rules › `recovery.archived-change`

## OP-E16 · splice `execution-stop` from `drafts/review.md` (new item, after change.write)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- item: `execution-stop`
- section: Commands
- place: after:change.write
- source: AD7; draft item `drafts/review.md` › Commands › `execution-stop`

## OP-E17 · splice `integration-check` from `drafts/complete.md` (new item, after integrate-paths)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- item: `integration-check`
- section: Commands
- place: after:integrate-paths
- source: AD58; draft item `drafts/complete.md` › Commands › `integration-check`

## OP-E18 · splice `openspec-archive` from `drafts/complete.md` (new item, after openspec-apply-instructions)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- item: `openspec-archive`
- section: Commands
- place: after:openspec-apply-instructions
- source: AD59; draft item `drafts/complete.md` › Commands › `openspec-archive`

## OP-E19 · splice `follow-ups` from `drafts/routing.md` (new preamble topic, last)
- target: `openspec-kit2/framework.md`
- kind: splice
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- item: `follow-ups`
- section: Action framework
- draft-section: Preamble
- place: last
- source: AD75; draft item `drafts/routing.md` › Preamble › `follow-ups`

# Templates, examples and the adapter sections

## OP-E20 · copy the drafted `change-ledger/review.md` to `K/templates/change-ledger/review.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/review.md`
- to: `openspec-kit2/templates/change-ledger/review.md`
- source: AD8; review H-T1

## OP-E21 · copy the drafted `idea-ledger/review.md` to `K/templates/idea-ledger/review.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/idea-ledger/review.md`
- to: `openspec-kit2/templates/idea-ledger/review.md`
- source: AD9; review H-T2

## OP-E22 · copy the drafted `change-ledger/review-disposition.md` to `K/templates/change-ledger/review-disposition.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/review-disposition.md`
- to: `openspec-kit2/templates/change-ledger/review-disposition.md`
- source: AD10; review H-T3

## OP-E23 · copy the drafted `idea-ledger/review-disposition.md` to `K/templates/idea-ledger/review-disposition.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/idea-ledger/review-disposition.md`
- to: `openspec-kit2/templates/idea-ledger/review-disposition.md`
- source: AD11; review H-T4

## OP-E24 · copy the drafted `examples/change-ledger/review.md` to `K/templates/examples/change-ledger/review.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/review.md`
- to: `openspec-kit2/templates/examples/change-ledger/review.md`
- source: AD12; review H-T5

## OP-E25 · copy the drafted `examples/idea-ledger/review.md` to `K/templates/examples/idea-ledger/review.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/idea-ledger/review.md`
- to: `openspec-kit2/templates/examples/idea-ledger/review.md`
- source: AD13; review H-T5

## OP-E26 · copy the drafted `examples/change-ledger-run.md` to `K/templates/examples/change-ledger-run.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- to: `openspec-kit2/templates/examples/change-ledger-run.md`
- source: AD14; review H-T5; execute H-T4; complete H-T5

## OP-E27 · copy the drafted `examples/idea-ledger-run.md` to `K/templates/examples/idea-ledger-run.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/idea-ledger-run.md`
- to: `openspec-kit2/templates/examples/idea-ledger-run.md`
- source: AD15; review H-T5

## OP-E28 · copy the drafted `examples/timeline.md` to `K/templates/examples/timeline.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/timeline.md`
- to: `openspec-kit2/templates/examples/timeline.md`
- source: AD16; review H-T5; execute H-T6; complete H-T6

## OP-E29 · copy the drafted `examples/change-ledger/review-disposition.md` to `K/templates/examples/change-ledger/review-disposition.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/review-disposition.md`
- to: `openspec-kit2/templates/examples/change-ledger/review-disposition.md`
- source: AD17; review H-T6

## OP-E30 · copy the drafted `change-ledger/evidence.md` to `K/templates/change-ledger/evidence.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/evidence.md`
- to: `openspec-kit2/templates/change-ledger/evidence.md`
- source: AD35; execute H-T1–H-T6

## OP-E31 · copy the drafted `examples/change-ledger/evidence.md` to `K/templates/examples/change-ledger/evidence.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/evidence.md`
- to: `openspec-kit2/templates/examples/change-ledger/evidence.md`
- source: AD38; execute H-T5

## OP-E32 · copy the drafted `change-ledger/acceptance.md` to `K/templates/change-ledger/acceptance.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/acceptance.md`
- to: `openspec-kit2/templates/change-ledger/acceptance.md`
- source: AD60; complete H-T1

## OP-E33 · copy the drafted `change-ledger/completion.md` to `K/templates/change-ledger/completion.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/change-ledger/completion.md`
- to: `openspec-kit2/templates/change-ledger/completion.md`
- source: AD61; complete H-T2

## OP-E34 · copy the drafted `examples/change-ledger/acceptance.md` to `K/templates/examples/change-ledger/acceptance.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/acceptance.md`
- to: `openspec-kit2/templates/examples/change-ledger/acceptance.md`
- source: AD62; complete H-T3

## OP-E35 · copy the drafted `examples/change-ledger/completion.md` to `K/templates/examples/change-ledger/completion.md`
- kind: copy-file
- from: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/completion.md`
- to: `openspec-kit2/templates/examples/change-ledger/completion.md`
- source: AD63; complete H-T4

## OP-E36 · copy the drafted routing Adapter section to `K/docs/cutover-adapter.md`
- kind: copy-section
- draft: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- section: Adapter
- to: `openspec-kit2/docs/cutover-adapter.md`
- source: AD93, AD94, AD95, AD96, AD97, AD98, AD99 (adapter items A1 to A7); place given by design D4

## OP-E37 · copy the drafted Harness adapters section to `K/docs/harness-adapters.md`
- kind: copy-section
- draft: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- section: Harness adapters
- to: `openspec-kit2/docs/harness-adapters.md`
- source: AD139, AD140, AD141 (harness adapters Pi, Claude Code, Paseo); place given by design D4

# Held items

## OP-E38 · `review.correction-routing`: the round count across baselines
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## review.correction-routing ·`
- sep: space
- source: AD18; review H-R1
~~~~~~old
a routine status message or unrelated approval resets nothing.
~~~~~~
~~~~~~new
The count runs across new baselines and new sessions until it resets, and the reset applies to every review entry of the change, in both ledgers. Only an owner decision whose sole effect is to let the agent continue its own correction rounds past the limit continues the same count; any other owner direction on the review starts a new one. The first review of a complete delivery starts a new count at round 1; a plan review entered for a delivery finding carries that delivery count and is one correction round of that delivery, not a count of its own.
~~~~~~

## OP-E39 · `review.rigor`: "What coverage means"
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## review.rigor ·`
- sep: paragraph
- source: AD19; review H-R2
~~~~~~old
File count, capability count, document length, task count, first-result identity or context independence never substitute for that assessment, and the review consumes the recorded classification rather than reclassifying.
~~~~~~
~~~~~~new
**What coverage means.** The review baseline is the last independently reviewed commit and the claims that review covered. New: the target has no baseline. Bounded: every changed surface and direct effect is known, protected meaning is stable, and earlier review and proof are rechecked only where their evidence or assumptions changed. Effectively new: replacement-level reframing, extensive interacting changes or cumulative effects make the target equivalent to a first review. Unbounded: scope, authority, effects or evidence dependencies cannot be established reliably, a blocked cause. A review in context is still complete and proportionate: bounded names what is rechecked, never a smaller scope or rigor. A helper's refusal, limitation or usage text never changes coverage, and `revision` is not a coverage value. Where documentation is material, two sources exist, the documentation decision and the actual surfaces; review them separately, neither proving the other.
~~~~~~

## OP-E40 · `planning.minimum-sufficiency`: in review
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## planning.minimum-sufficiency ·`
- sep: space
- source: AD20; review H-R3
~~~~~~old
**In review.** Identify complexity that can be removed without losing required behaviour.
~~~~~~
~~~~~~new
A review inspects the producer's comparison and its evidence rather than repeating the producer's step: a bare conclusion that the result is already minimal, alternatives that are all obviously incomparable, a comparison without consequences, or later-item or optional work absorbed without it is a finding; so is objective drift. Complexity needed for correctness, security, permissions, recovery, compatibility, migration, documentation or truthful proof is kept while its concrete reason holds, and nothing is removed merely to reduce a count. When `review.dispose` accepts a correction that materially changes protected meaning, the affected comparison (objective to outcome, or outcome to plan) is made again before the correction is routed; an immaterial wording repair or a restoration of already-reviewed meaning triggers no comparison, and a bare assertion that the corrected plan is still minimal satisfies none.
~~~~~~

## OP-E41 · `evidence.reuse-truthfully`: a shared counterexample
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## evidence.reuse-truthfully ·`
- sep: space
- source: AD21; review H-R5
~~~~~~old
Acceptance evidence from before a revision stays valid when the accepted claim, behaviour, evidence and owner-visible consequence are unchanged.
~~~~~~
~~~~~~new
A material counterexample to an assumption that several accepted obligations share invalidates the broad claim until replacement proof covers the materially affected set; repairing the named example alone restores nothing, and the evidence the counterexample does not touch stays usable and is named.
~~~~~~

## OP-E42 · `verification.proportionate-tests`: a repository-wide cleanup
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## verification.proportionate-tests ·`
- sep: space
- source: AD22; review H-R7
~~~~~~old
otherwise reuse evidence whose basis, assumptions and claims still apply and record why.
~~~~~~
~~~~~~new
For an approved repository-wide cleanup, the rule and the project's testing guide are usable before any assessment, every in-scope group of tests has one current evidence-backed decision, the cleanup is delivered and the burden before and after recorded; an inventory or recommendations without delivered cleanup is not completion, and automated proof stays distinct from the owner's acceptance decision.
~~~~~~

## OP-E43 · `owner.authority`: the envelope is the grant
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## owner.authority ·`
- sep: paragraph
- source: AD39; execute H-R1
~~~~~~old
infer no authority from generated proposals, invocation, repository state or an unfinished phase, and never treat remediation as independent review.
~~~~~~
~~~~~~new
**The envelope is the grant.** The design's effect envelope, approved with the meaning or a later meaning correction, is execution's grant: every effect inside it, including the environment-readiness work it lists, needs no further approval. A design whose envelope says local delivery only grants nothing beyond editing, building, testing and recording inside the approved paths. A passed check, a confirmed frame or plan prose outside the envelope is not a grant.
~~~~~~

## OP-E44 · `evidence.validate-relative-to-claim`: an experiment's claims
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## evidence.validate-relative-to-claim ·`
- sep: paragraph
- source: AD40; execute H-R2
~~~~~~old
permission only enables the observation.
~~~~~~
~~~~~~new
**An experiment's claims, one by one.** An experiment's evidence reports each claim separately: that the chosen evidence could answer the practical question; that the important components worked against known answers; that the complete route was checked; that the generation ran correctly; that privacy and containment held; and that a complete generation supports the planned comparison within its limits. Proof of an earlier item does not prove a later one.
~~~~~~

## OP-E45 · `verification.observable-completion`: no owner work the system can do
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## verification.observable-completion ·`
- sep: space
- source: AD41; execute H-R3
~~~~~~old
Authority-blocked, unsafe, intrinsically incompatible and genuinely irrelevant prerequisites keep their existing routes.
~~~~~~
~~~~~~new
Execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself.
~~~~~~

## OP-E46 · `plan.progress`: nested checkboxes
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## plan.progress ·`
- sep: space
- source: AD46; execute H-F1
~~~~~~old
which paste it with the action.
~~~~~~
~~~~~~new
The counts include every nested checkbox, as the CLI reports them; the agent never parses a top-level task file itself.
~~~~~~

## OP-E47 · `change` › tasks entry: a repository-wide cleanup's task order
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## change ·`
- sep: paragraph
- source: AD47; execute H-I4
~~~~~~old
For each task that runs on another host or environment, an earlier task inside the effect envelope checks or prepares what the host needs (interpreter, dependencies, release files, staging folders, credentials or login) with the fastest faithful check, placed before the first task that depends on it.
~~~~~~
~~~~~~new
An approved repository-wide verification cleanup's tasks first make the shared rule and its thin lifecycle invocations usable, then reconcile every in-scope family with current source and accepted behaviour; each family's reconciliation is a task whose proof records the before-and-after result, the affected evidence and the limitations, applying the approved retention criteria and keeping risk-justified coverage; not every family need change.
~~~~~~

## OP-E48 · `plan.progress`: `change.complete` as a reader (first phrase)
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## plan.progress ·`
- source: AD64; complete H-F1
~~~~~~old
`review.delivery` and, on re-entry,
~~~~~~
~~~~~~new
`review.delivery`, `change.complete` and, on re-entry,
~~~~~~

## OP-E49 · `plan.progress`: `change.complete` as a reader (second phrase)
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## plan.progress ·`
- source: AD64; complete H-F1
~~~~~~old
`read-delivery` and by `change.write`'s
~~~~~~
~~~~~~new
`read-delivery`, by `change.complete`'s `ready-to-archive` and by `change.write`'s
~~~~~~

## OP-E50 · `openspec-apply-instructions`: `change.complete` as a caller
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## openspec-apply-instructions ·`
- source: AD64; complete H-F1
~~~~~~old
of `change.execute` and `review.delivery`, which
~~~~~~
~~~~~~new
of `change.execute`, `review.delivery` and `change.complete`, which
~~~~~~

## OP-E51 · `change.execute` › `are-the-tasks-done`: the blocker entry after the archive
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute ·`
- source: AD72; complete H-E1
~~~~~~old
archived ledger's evidence entry
~~~~~~
~~~~~~new
archived ledger's blocker entry
~~~~~~

## OP-E52 · `change.execute` Notes: the archived correction kept
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/execute.md`
- within: `## change.execute ·`
- source: AD73; complete H-E2
~~~~~~old
pending A1c (departure D4)
~~~~~~
~~~~~~new
kept by A1c: the archived-change recovery remains (departure D4)
~~~~~~

## OP-E53 · `review.dispose` › `verify-each-finding`: a separate outcome becomes a follow-up
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.dispose ·`
- source: AD108; routing H-R10
~~~~~~old
and becomes a new idea through the owner;
~~~~~~
~~~~~~new
and noted as a follow-up for a new or an existing idea (preamble `follow-ups`);
~~~~~~

## OP-E54 · `review.dispose` › `correction-reach`: the other target's side is a follow-up
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.dispose ·`
- source: AD108; routing H-R10
~~~~~~old
own side here and leave the other target to its own path.
~~~~~~
~~~~~~new
own side here, and note what the other target needs as a follow-up for it; the other target changes only through its own action.
~~~~~~

## OP-E55 · `build.coding`: unrelated cleanup is a follow-up
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## build.coding ·`
- source: AD109; routing H-R10
~~~~~~old
unrelated pre-existing cleanup is follow-up unless in scope
~~~~~~
~~~~~~new
unrelated pre-existing cleanup is noted as a follow-up (preamble `follow-ups`) unless in scope
~~~~~~

## OP-E56 · `worktree`: the Definition
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## worktree ·`
- source: AD148; sessions H-S7
~~~~~~old
Run by the action command of `change.execute` at entry, and by every command before a change-relative mutation. Before any change-relative mutation it verifies from Git that the process is in the one registered non-primary worktree for the canonical `change/<change-name>` branch at the required checkpoint, and refuses the primary checkout and any missing, wrong, duplicate, detached or ambiguous placement; ordinary authorized dirt is neutral to placement. At execution entry it resolves or creates the change's branch and worktree, once: reuse exactly one matching workspace; an absent branch is created with branch-off from the qualified default at the authorized checkpoint; an existing unoccupied branch is checked out with its exact history and a disclosed comparison limitation; an occupied foreign checkout is never attached, duplicated, deleted or recreated. One branch per change, reused across sessions and corrections; no second branch or nested worktree. Transfer precedes mutation for a Paseo-bound session outside the canonical workspace: the helper provisions or reuses, verifies id, title, path, branch and checkpoint, returns one complete copyable continuation and stops; it launches nothing (that is `session-launch`). The destination verifies its own placement. Immediately before a runnable handoff the recipient's exact local access is verified read-only (the qualified repository, a registered accessible worktree on the named branch, the exact checkpoint present), requalifying and reporting the actual checkpoint if state moved and refusing while an active Git operation, divergence or occupancy conflict makes access unreliable. When automation is unavailable or one attempt stays unresolved after read-only reconciliation, it returns one exact manual command for one owner-run attempt after a fresh precheck, never fabricated. Git and OpenSpec are the live sources of operational state, rediscovered at entry, resumption, handoff, completion and cleanup; later actions rediscover the live branch, tip, worktree, cleanliness and OpenSpec state rather than reading a copied label, and handoffs carry only refreshed facts. No registry or disposition machine.
~~~~~~
~~~~~~new
Run by the action command of `change.execute` at entry, and by every command before a change-relative mutation. Before any change-relative mutation it verifies from Git that the command itself runs in the one registered non-primary worktree for the canonical `change/<change-name>` branch at the required checkpoint, and refuses the primary checkout and any missing, wrong, duplicate, detached or ambiguous placement; ordinary authorized dirt is neutral to placement. It checks where the write lands, not where the session that runs the command was started: the target's planner session works from the primary checkout for the change's whole life, and runs each change-relative command inside the worktree (`sessions.planner-session`). At execution entry it resolves or creates the change's branch and worktree, once: reuse exactly one matching worktree; an absent branch is created with branch-off from the qualified default at the authorized checkpoint; an existing unoccupied branch is checked out with its exact history and a disclosed comparison limitation; an occupied foreign checkout is never attached, duplicated, deleted or recreated. One branch per change, reused across sessions and corrections; no second branch or nested worktree. Transfer precedes mutation for a session outside the change's worktree: the helper creates or reuses the worktree, verifies path, branch and checkpoint, and stops; it starts no session and moves none (that is `session-launch`, through `osgk session`), and where no session can be started it returns one complete copyable continuation. The destination verifies its own placement. Immediately before a runnable handoff the recipient's exact local access is verified read-only (the qualified repository, a registered accessible worktree on the named branch, the exact checkpoint present), requalifying and reporting the actual checkpoint if state moved and refusing while an active Git operation, divergence or occupancy conflict makes access unreliable. When automation is unavailable or one attempt stays unresolved after read-only reconciliation, it returns one exact manual command for one owner-run attempt after a fresh precheck, never fabricated. Git and OpenSpec are the live sources of operational state, rediscovered at entry, resumption, handoff, completion and cleanup; later actions rediscover the live branch, tip, worktree, cleanliness and OpenSpec state rather than reading a copied label, and handoffs carry only refreshed facts. No registry or disposition machine. A caller outside the governed actions may name another branch prefix for a branch of its own (`<prefix>/<name>`); the actions never do, and `change/` stays the default.
~~~~~~

## OP-E57 · `worktree`: the Effects
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## worktree ·`
- source: AD149; sessions H-S8
~~~~~~old
At execution entry, creates or reuses the change's one branch and worktree (for a Paseo-bound session, provisions or reuses its workspace). Otherwise refuses a wrong placement before any change-relative mutation.
~~~~~~
~~~~~~new
At execution entry, creates or reuses the change's one branch and worktree. Otherwise refuses a wrong placement before any change-relative mutation.
~~~~~~

## OP-E58 · `change.propose` › `approve-meaning`: what the approval of the meaning does
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## change.propose ·`
- source: AD164; sessions H-S23 (a)
~~~~~~old
State what approval does: the change folder is created and the proposal and design written, review follows, and execution is approved separately once the plan passes; approval authorizes no implementation and no effect outside the envelope.
~~~~~~
~~~~~~new
State what approval does: the change folder is created and the proposal and design written, review follows, and execution starts by itself once the plan passes review, inside the effect envelope, when every review finding was fixed inside the approved meaning; the owner may say "plan only" with the approval, which holds the reviewed plan until the owner starts it; a finding that needs a change of meaning comes back to the owner; approval authorizes no implementation before the plan has passed review and no effect outside the envelope.
~~~~~~

## OP-E59 · `change.propose` › route "meaning written": the owner's "plan only"
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## change.propose ·`
- source: AD164; sessions H-S23 (b)
~~~~~~old
and any planning-only exception, or none
~~~~~~
~~~~~~new
and any planning-only exception or the owner's "plan only", or none
~~~~~~

## OP-E60 · `review.planning` (drafted) › Purpose: no second approval
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.planning ·`
- source: AD166; sessions H-S25 (a)
~~~~~~old
Report findings and decide nothing about them; when nothing is open, ask the owner once per approved meaning to execute now or hold.
~~~~~~
~~~~~~new
Report findings and decide nothing about them; when nothing is open, settle from the approval of the meaning whether execution starts now or the plan is held, and present the acceptance preview; the owner is not asked again.
~~~~~~

## OP-E61 · `review.planning` (drafted) › `execute-now-or-hold`: no second approval, the preview stays
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.planning ·`
- source: AD166; sessions H-S25 (b). Changed by S2: the new step's `Ref:` also cites the pasted rule `sessions.context` (AD271), because this step decides the route to `change.execute`
~~~~~~old
8. judge `execute-now-or-hold` · Execute now, or hold?
   Only when no line is open. Present the acceptance preview with the ask: what execution must prove automatically (each task's proof) and what the owner will later observe or decide (the items marked for them), why each owner item remains necessary, and the task shape the plan takes, inviting feedback or a request for more detail; nothing here is recorded as acceptance. Then ask the owner, once per approved meaning, to approve execution within the effects the approved design names, or to hold the plan. Plan stability alone supplies no execution authority, and the approval is recorded apart from it; the approval persists through fidelity and bounded plan corrections, and a meaning correction clears it.
   - Options: execute now / hold
   - Ref: rules `owner.authority`, `owner.clear-communication`
   - Stop: only if no execution approval is recorded for this meaning
   - Ask: approve execution of the reviewed plan within the approved effects now, or hold it; the acceptance preview is presented with the ask
   - Produces: `change-ledger` › review
~~~~~~
~~~~~~new
8. judge `execute-now-or-hold` · Execute now, or hold?
   Only when no line is open. Do not ask the owner: execution follows the approval of the meaning. Answer execute now when the owner approved the meaning that this plan carries and every finding of the reviews was fixed inside that meaning; execution then stays within the effects the approved design names. Answer hold when the owner said "plan only" at that approval and has not since said to start the plan, or when a recorded dependency is unmet. Plan stability alone supplies no execution authority: the authority is the approval of the meaning, and the answer is recorded with the approval it rests on. The answer persists through fidelity and bounded plan corrections; a meaning correction goes back to the owner at `change.propose`, and the approval of the corrected meaning covers execution again. Present the acceptance preview in the reply that reports the result: what execution must prove automatically (each task's proof) and what the owner will later observe or decide (the items marked for them), why each owner item remains necessary, and the task shape the plan takes, inviting feedback or a request for more detail; nothing here is recorded as acceptance, and the preview asks nothing.
   - Options: execute now / hold
   - Ref: rules `owner.authority`, `owner.clear-communication`, `sessions.context`
   - Produces: `change-ledger` › review
~~~~~~

## OP-E62 · `owner.continue-or-stop`: permission to continue
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## owner.continue-or-stop ·`
- source: AD167; sessions H-S26 (a)
~~~~~~old
**Permission to act is not permission to continue.** Permission to act is recorded separately from permission to continue immediately in the same session; a plan that has passed review stops before execution when continuation was not explicitly authorized, even if execution permission remains available for a later invocation.
~~~~~~
~~~~~~new
**Permission to act is not permission to continue.** Permission to act is recorded separately from permission to continue immediately in the same session. A plan that has passed review continues into execution under the approval of its meaning, which also approves execution inside the approved effects. It stops before execution only when the owner said "plan only" at that approval, even though the owner may start it at a later invocation, or when a finding needs a change of meaning, which goes back to the owner.
~~~~~~

## OP-E63 · `owner.continue-or-stop` › Intent: the last clause
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## owner.continue-or-stop ·`
- source: AD167; sessions H-S26 (b)
~~~~~~old
or execution started on a passed plan without explicit permission to continue.
~~~~~~
~~~~~~new
or execution started on a passed plan that the owner held as "plan only".
~~~~~~

## OP-E64 · `owner.continue-or-stop` › Kit source: the A6b rewording
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## owner.continue-or-stop ·`
- sep: space
- occurs: 0
- source: AD167; sessions H-S26 (c)
~~~~~~old
"Why control returns" reconciled with schema §4, where a step may stop (A4a, 2026-11).
~~~~~~
~~~~~~new
The permission-to-continue paragraph and the Intent's last clause were reworded by roadmap item A6b on the owner's direction of 2026-11-16: execution follows the approval of the meaning, as in today's kit (`.openspec-kit/standards/planning-and-exploration.md#Add requirements for protected planning meaning`); the clause table is in `drafts/sessions.mapping.md` (H-S26).
~~~~~~

## OP-E65 · `owner.requests`: one request for a spanning correction
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## owner.requests ·`
- source: AD168; sessions H-S27
~~~~~~old
**One request for a spanning correction.** A correction that spans a meaning change and its remediation gets one consolidated request: the meaning is re-approved at `change.propose` and execution at `review.planning`'s execution approval, and the owner is never made to invoke internal workflows by hand.
~~~~~~
~~~~~~new
**One request for a spanning correction.** A correction that spans a meaning change and its remediation gets one consolidated request: the meaning is re-approved at `change.propose`, that approval again covers execution once the corrected plan has passed review, and the owner is never made to invoke internal workflows by hand.
~~~~~~

## OP-E66 · `owner.authority` › "What an approval reaches": the last clause
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## owner.authority ·`
- source: AD169; sessions H-S28 (a)
~~~~~~old
; the execution approval is asked once per approved meaning.
~~~~~~
~~~~~~new
; execution follows the approval of the meaning and is not asked again.
~~~~~~

## OP-E67 · `owner.authority` › "What an approval does not reach": the first sentence
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## owner.authority ·`
- source: AD169; sessions H-S28 (b)
~~~~~~old
Approving an intent creates no change and authorizes no implementation; approving a meaning authorizes no acceptance, completion, archive or later phase and no effect outside the envelope; planning authority never authorizes implementation.
~~~~~~
~~~~~~new
Approving an intent creates no change and authorizes no implementation; approving a meaning authorizes the execution of its plan once the plan has passed review, inside the envelope and unless the owner said "plan only", and authorizes no acceptance, completion, archive or later unnamed phase and no effect outside the envelope; a request to plan and a planning-only approval never authorize implementation.
~~~~~~

## OP-E68 · `owner.authority` › Kit source: the A6b rewording
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## owner.authority ·`
- sep: space
- occurs: 0
- source: AD169; sessions H-S28 (c)
~~~~~~old
Merged 2026-10-26 (rules merge).
~~~~~~
~~~~~~new
The clause "the execution approval is asked once per approved meaning" (C2, R1885) and the first sentence of "What an approval does not reach" were reworded by roadmap item A6b on the owner's direction of 2026-11-16: execution follows the approval of the meaning (`drafts/sessions.mapping.md`, H-S28).
~~~~~~

## OP-E69 · schema §3 "Two kinds of review step": `review.planning` settles whether execution starts
- kind: replace
- target: `openspec-kit2/schema/action-schema.md`
- source: AD170; sessions H-S29 row 1
~~~~~~old
`review.planning` (the whole chain from objective to tasks, then the execution approval)
~~~~~~
~~~~~~new
`review.planning` (the whole chain from objective to tasks, then whether execution starts or the plan is held)
~~~~~~

## OP-E70 · schema §4 "Approve, write, review": execution follows the approval of the meaning
- kind: replace
- target: `openspec-kit2/schema/action-schema.md`
- source: AD170; sessions H-S29 row 2
~~~~~~old
The execution approval is `review.planning`'s, asked after the plan
passes;
~~~~~~
~~~~~~new
Execution follows the approval of the meaning: when the plan passes, `review.planning` settles from that approval whether execution starts or the plan is held, and asks nothing more (owner, 2026-11-16);
~~~~~~

## OP-E71 · schema §6a "Isolation": the plan review settles whether execution starts
- kind: replace
- target: `openspec-kit2/schema/action-schema.md`
- source: AD170; sessions H-S29 row 3
~~~~~~old
records findings and, for the plan, asks the execution approval;
~~~~~~
~~~~~~new
records findings and, for the plan, settles whether execution starts or the plan is held;
~~~~~~

## OP-E72 · `change-ledger` › Review entry in `drafts/review.md`: `execution-approved`
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## change-ledger ·`
- source: AD171; sessions H-S29 row 4
~~~~~~old
`execution-approved` yes or held, set by `review.planning`'s execution approval only.
~~~~~~
~~~~~~new
`execution-approved` yes or held, set by `review.planning`'s `execute-now-or-hold` step only: yes when execution follows the approval of the meaning, held when the owner said "plan only" or a recorded dependency is unmet.
~~~~~~

## OP-E73 · `change-ledger` › Review entry in `drafts/complete.md`: `execution-approved`
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/complete.md`
- within: `## change-ledger ·`
- source: AD171; sessions H-S29 row 4
~~~~~~old
`execution-approved` yes or held, set by `review.planning`'s execution approval only.
~~~~~~
~~~~~~new
`execution-approved` yes or held, set by `review.planning`'s `execute-now-or-hold` step only: yes when execution follows the approval of the meaning, held when the owner said "plan only" or a recorded dependency is unmet.
~~~~~~

## OP-E74 · `change-ledger` › Review entry in `framework.md`: `execution-approved`
- kind: replace
- target: `openspec-kit2/framework.md`
- within: `## change-ledger ·`
- source: AD171; sessions H-S29 row 4
~~~~~~old
`execution-approved` yes or held, set by `review.planning`'s execution approval only.
~~~~~~
~~~~~~new
`execution-approved` yes or held, set by `review.planning`'s `execute-now-or-hold` step only: yes when execution follows the approval of the meaning, held when the owner said "plan only" or a recorded dependency is unmet.
~~~~~~

## OP-E75 · `routing.entry-action` › "Direction that is also an approval": a held plan's start
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.entry-action ·`
- source: AD172; sessions H-S29 row 5
~~~~~~old
Asking to execute a reviewed plan is the execution approval once `review.planning` has passed it.
~~~~~~
~~~~~~new
Asking to execute a reviewed plan that is held as "plan only" is the owner's word to start it. `review.planning` is entered again, and the review entry that it commits records the owner's words as its authority. When the plan is unchanged since it passed, repeat no check: the recorded results of the review steps stand, and the last step answers execute now.
~~~~~~

## OP-E76 · `review.dispose` › `correction-reach`: the delivery route needs a passed plan
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.dispose ·`
- source: AD173; sessions H-S29 row 6
~~~~~~old
the delivery route needs the recorded execution approval of the plan it corrects, and without it the correction reaches the plan.
~~~~~~
~~~~~~new
the delivery route needs the plan it corrects to have passed review with `execution-approved: yes`, and without that the correction reaches the plan.
~~~~~~

## OP-E77 · `review.dispose` › Notes: "Rework needs" a passed plan
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.dispose ·`
- source: AD173; sessions H-S29 row 6
~~~~~~old
Rework needs the recorded execution approval of the plan it corrects;
~~~~~~
~~~~~~new
Rework needs the plan it corrects to have passed review with `execution-approved: yes`;
~~~~~~

## OP-E78 · review mapping: the row of step `execute-now-or-hold`
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.mapping.md`
- source: AD174; sessions H-S29 row 7
~~~~~~old
The acceptance preview presented with the ask (departure D3); Ref adds `owner.clear-communication` (the preview's presentation, G52); Stop and Ask as the card, Ask naming the preview
~~~~~~
~~~~~~new
The acceptance preview, presented in the reply that reports the result (departure D3); Ref adds `owner.clear-communication` (the preview's presentation, G52); no Stop and no Ask: execution follows the approval of the meaning (owner, 2026-11-16; `drafts/sessions.mapping.md`, H-S25)
~~~~~~

## OP-E79 · review mapping: the row of route `rework` → change.execute
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.mapping.md`
- source: AD174; sessions H-S29 row 8
~~~~~~old
Under the recorded execution approval; no command
~~~~~~
~~~~~~new
Under the approval of the meaning, recorded as `execution-approved: yes`; no command
~~~~~~

## OP-E80 · example `change-ledger-run.md`: the opening comment
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# Change ledger ·`
- source: AD176; sessions H-S29 row 14
~~~~~~old
with the execution approval
~~~~~~
~~~~~~new
with the start of execution
~~~~~~

## OP-E81 · example `change-ledger-run.md`: the `review.planning` entry's purpose
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# 3 · review · review.planning`
- source: AD176; sessions H-S29 row 14
~~~~~~old
purpose: the independent review of the plan before execution, then the one execution approval
~~~~~~
~~~~~~new
purpose: the independent review of the plan before execution, then the start of execution under the approval of the meaning
~~~~~~

## OP-E82 · example `change-ledger-run.md`: the `review.planning` entry's authority
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# 3 · review · review.planning`
- source: AD176; sessions H-S29 row 14
~~~~~~old
authority: owner, 2026-12-02, "Execute now, local only as approved."

~~~~~~
~~~~~~new
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution)

~~~~~~

## OP-E83 · example `change-ledger-run.md`: the `review.planning` entry's summary
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# 3 · review · review.planning`
- source: AD176; sessions H-S29 row 14
~~~~~~old
summary: pass; execution approved
~~~~~~
~~~~~~new
summary: pass; execution starts under the approval of the meaning
~~~~~~

## OP-E84 · example `change-ledger-run.md`: the line of step `execute-now-or-hold`
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- source: AD176; sessions H-S29 row 14
~~~~~~old
### execute-now-or-hold · the execution approval
No line was open. The owner was asked once for this meaning to approve execution within the approved effects or to hold. Answer: "Execute now, local only as approved." Recorded as `execution-approved: yes`.
~~~~~~
~~~~~~new
### execute-now-or-hold · execution follows the approval of the meaning
No line was open. The owner approved the meaning on 2026-12-02 and did not say "plan only", and no finding needed a change of meaning. The owner was not asked again. Recorded as `execution-approved: yes`.
~~~~~~

## OP-E85 · example `change-ledger/review.md`: the opening comment
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/review.md`
- within: `# 3 · review · review.planning`
- occurs: 2
- source: AD176; sessions H-S29 row 16
~~~~~~old
then the execution approval
~~~~~~
~~~~~~new
then the start of execution under the approval of the meaning
~~~~~~

## OP-E86 · example `change-ledger/review.md`: the `review.planning` entry's purpose
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/review.md`
- within: `# 3 · review · review.planning`
- source: AD176; sessions H-S29 row 16
~~~~~~old
purpose: the independent review of the plan before execution, then the one execution approval
~~~~~~
~~~~~~new
purpose: the independent review of the plan before execution, then the start of execution under the approval of the meaning
~~~~~~

## OP-E87 · example `change-ledger/review.md`: the `review.planning` entry's authority
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/review.md`
- within: `# 3 · review · review.planning`
- source: AD176; sessions H-S29 row 16
~~~~~~old
authority: owner, 2026-12-02, "Execute now, local only as approved."

~~~~~~
~~~~~~new
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution)

~~~~~~

## OP-E88 · example `change-ledger/review.md`: the `review.planning` entry's summary
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/review.md`
- within: `# 3 · review · review.planning`
- source: AD176; sessions H-S29 row 16
~~~~~~old
summary: pass; execution approved
~~~~~~
~~~~~~new
summary: pass; execution starts under the approval of the meaning
~~~~~~

## OP-E89 · example `change-ledger/review.md`: the line of step `execute-now-or-hold`
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/review.md`
- source: AD176; sessions H-S29 row 16
~~~~~~old
### execute-now-or-hold · the execution approval
No line was open. The owner was asked once for this meaning to approve execution within the approved effects or to hold. Answer: "Execute now, local only as approved." Recorded as `execution-approved: yes`.
~~~~~~
~~~~~~new
### execute-now-or-hold · execution follows the approval of the meaning
No line was open. The owner approved the meaning on 2026-12-02 and did not say "plan only", and no finding needed a change of meaning. The owner was not asked again. Recorded as `execution-approved: yes`.
~~~~~~

## OP-E90 · example `change-ledger-run.md`: the authority of entry 4
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# 4 ·`
- source: AD176; sessions H-S29 row 15
~~~~~~old
"Execute now, local only as approved." (the execution approval recorded on the review entry of 2026-12-02)
~~~~~~
~~~~~~new
"Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)
~~~~~~

## OP-E91 · example `change-ledger-run.md`: the authority of entry 5
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# 5 ·`
- source: AD176; sessions H-S29 row 15
~~~~~~old
"Execute now, local only as approved." (the execution approval recorded on the review entry of 2026-12-02)
~~~~~~
~~~~~~new
"Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)
~~~~~~

## OP-E92 · example `change-ledger-run.md`: the authority of entry 6
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# 6 ·`
- source: AD176; sessions H-S29 row 15
~~~~~~old
"Execute now, local only as approved." (the execution approval recorded on the review entry of 2026-12-02)
~~~~~~
~~~~~~new
"Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)
~~~~~~

## OP-E93 · example `change-ledger-run.md`: the authority of entry 7
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# 7 ·`
- source: AD176; sessions H-S29 row 15
~~~~~~old
"Execute now, local only as approved." (the execution approval recorded on the review entry of 2026-12-02)
~~~~~~
~~~~~~new
"Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)
~~~~~~

## OP-E94 · example `change-ledger-run.md`: the authority of entry 8
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger-run.md`
- within: `# 8 ·`
- source: AD176; sessions H-S29 row 15
~~~~~~old
"Execute now, local only as approved." (the execution approval; the delivery review needs none of its own)
~~~~~~
~~~~~~new
"Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; the delivery review needs none of its own)
~~~~~~

## OP-E95 · example `change-ledger/evidence.md`: the authority
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/evidence.md`
- source: AD176; sessions H-S29 row 16
~~~~~~old
"Execute now, local only as approved." (the execution approval recorded on the review entry of 2026-12-02)
~~~~~~
~~~~~~new
"Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)
~~~~~~

## OP-E96 · example `timeline.md`: item 10
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/timeline.md`
- source: AD176; sessions H-S29 row 17
~~~~~~old
`execution-approved: yes` from the owner's one answer
~~~~~~
~~~~~~new
`execution-approved: yes` from the approval of the meaning
~~~~~~

## OP-E97 · example `timeline.md`: the last list
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/timeline.md`
- source: AD176; sessions H-S29 row 17
~~~~~~old
and the execution approval is read from the planning review's entry
~~~~~~
~~~~~~new
and whether execution may start is read from the planning review's entry (`execution-approved`)
~~~~~~

## OP-E98 · example `change-ledger/review-disposition.md`: the authority
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/review-disposition.md`
- source: AD176; sessions H-S29 row 18
~~~~~~old
the execution approval of 2026-12-02 stands for the corrected plan)
~~~~~~
~~~~~~new
the approval of the meaning of 2026-12-02 stands for the corrected plan and covers its execution)
~~~~~~

## OP-E99 · example `change-ledger/review-disposition.md`: affected surfaces and authority
- kind: replace
- target: `roadmaps/action-framework-conversion/workspace/drafts/templates/examples/change-ledger/review-disposition.md`
- source: AD176; sessions H-S29 row 18
~~~~~~old
within the approved meaning and the recorded execution approval, so no owner question.
~~~~~~
~~~~~~new
within the approved meaning, whose approval covers execution (`execution-approved: yes`), so no owner question.
~~~~~~

## OP-E100 · `review.worker` › `read-product`: Ref names the dispatch helper
- kind: insert-after
- target: `roadmaps/action-framework-conversion/workspace/drafts/review.md`
- within: `## review.worker ·`
- sep: newline
- source: AD190; mechanics H-M12
~~~~~~old
as a failed result the dispatch handles.
~~~~~~
~~~~~~new
   - Ref: helpers `reviewer-dispatch`
~~~~~~

## OP-E101 · fact `idea.summary`: what observes it
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## idea.summary ·`
- sep: space
- source: AD243; mechanics H-M65. Rewritten by S2: the held text is a sentence for the field "Observed by", and the framework check accepts only a helper id or an entry property there. The field keeps `idea` › intent.summary, and the sentence joins the Definition.
~~~~~~old
The judgment is the agent's.
~~~~~~
~~~~~~new
The action command reads the latest intent entry of each active idea on the `ideas` branch and pastes its summary line; the agent does not recall it.
~~~~~~

## OP-E102 · fact `sequence.item-status`: the command derives it
- kind: insert-after
- target: `openspec-kit2/framework.md`
- within: `## sequence.item-status ·`
- sep: space
- source: AD244; mechanics H-M66. Rewritten by S2, for the same reason as OP-E101: the field keeps the helper id `sequence-status`, and the sentence joins the Definition.
~~~~~~old
Never written by an action.
~~~~~~
~~~~~~new
`osgk sequence-status` derives each item's status from the sequence entry and the origin and completion entries at the commit it reads, and prints the commit; the status is never recalled.
~~~~~~

## OP-E103 · the opening text: recovery classes of a command's failure
- kind: insert-before
- target: `openspec-kit2/framework.md`
- source: AD254; mechanics H-M76. Rewritten by S2: the parser keeps no text between `# Commands` and its first item, so the framework check failed ("round trip keeps every word"). The statement joins the opening text, which describes the catalogues. Its second and third sentences ("Today only the Pi extension's own failures carry a recovery class. Returning one with every `osgk` refusal is new in v2.") are history and stay in the held item.
~~~~~~old
What belongs in Decisions: a judge step is a *deciding* step
~~~~~~
~~~~~~new
Commands: every `osgk` command that refuses returns its code and one recovery class, `retry-safe`, `re-establish`, `new-session`, `owner-action` or `stop`, with its fix text.
~~~~~~

## OP-E104 · Pi adapter: the compatibility check
- kind: insert-after
- target: `roadmaps/action-framework-conversion/workspace/drafts/sessions.md`
- within: `## Pi`
- sep: newline
- source: AD257; mechanics H-M79
~~~~~~old
Where Pi alone is the harness, `osgk session find` is the owner's list by target |
~~~~~~
~~~~~~new
| The adapter's compatibility check | Before the kit extension loads, and after the kit is installed or upgraded: check that Pi is a stable version at or above 0.84.4 and that the extension loaded is the kit's own bundled, unchanged source; report the project trust that Pi has saved; list settings that still select the kit's earlier package | `pi --version`; the extension's loaded path; the saved trust decisions in `<agent-dir>/trust.json` and the `defaultProjectTrust` setting; the package and extension selections in `<agent-dir>/settings.json` and `.pi/settings.json` | `cli.md` › "Prompts and process" (`--version`); `security.md` › "How Pi chooses a trust decision"; `configuration.md` › "Agent directory", "Project `.pi` directory" | The adapter's own; proven by today's kit (`bin/pi-compatibility-preflight.mjs`, which the kit's updater also runs) |
~~~~~~

## OP-E105 · new helper `kit-update` · Kit update, between `integrate-paths` and `model-roles`
- kind: insert-before
- target: `openspec-kit2/framework.md`
- source: AD259; mechanics H-M81
~~~~~~old
## model-roles · Model roles
~~~~~~
~~~~~~new
## kit-update · Kit update

**Kind:**
helper

**Status:**
draft

**Definition:**
Installs or upgrades the kit, outside any action, from a published release or a verified candidate archive. Refuses a release that is a draft, a prerelease or not immutable, an archive whose digest or paths fail the checks, a change in the checkout outside the approved paths, and a base that differs from the approved one. Writes only the managed files, the managed block of `AGENTS.md` and the install state, then runs the Pi adapter's compatibility check on the result.

**Effects:**
Writes and commits in a temporary worktree on its own branch, and integrates that commit into the default branch through `integrate`; with `--prepare` it stops before integration. Creates the host's model-roles file only when none exists.

**Kit source:**
`bin/osgk-updater.mjs`, `bin/osgk.mjs` and `bin/osgk-upgrade.mjs` (today's `osgk install` and `osgk upgrade`); `sh/profiles.mjs` for the host's model-roles file.
~~~~~~

## OP-E106 · `routing.target` › "Target kinds": the sentence that names roadmap and improvement removed
- kind: delete
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.target ·`
- source: AD269; owner answer to Q14; routing O16
~~~~~~old
 An idea with a sequence is what today's kit calls a roadmap; an idea left at its intent is what it calls an improvement.
~~~~~~
