# Item 4 — preserve the developed planning work and align it after upgrade

**Status:** full rationale and drafting transition, not an applied patch. The original V5 archive and all 24 expanded members are preserved in [originals](../originals/READ-ME.md). Candidate post-upgrade replacement sections are in [the draft](../drafts/item-4-instruction-replacements.md). Source IDs: G04–G09, G18, R11/R13, U01/U04/U05/U09 and the V5 originals.

## 1. Preserve substance, not only a recommendation

The owner explicitly does not want the developed planning work lost. The retained material includes original full documents, proposed full documents, unified patches, V4-to-V5 patches, Word/PDF redlines, the V5 README and the explanation of why the edits evolved. Keeping only “improve planning” or a pointer to the conversation would fail the fresh-executor test.

The archive preserves the original bytes. A later accepted repository support location should preserve the usable drafts and substantive reasoning before tasks are finalized. Full old-document patches are historical: use the exact current source and reviewed post-upgrade delta, not a blind `git apply`. The original source checkpoint recorded in the V5 README is `e1dd8392ddf6c9d4097fcd691a1320675e4e9153`; the current preparation context is `917d9bff…`. Item 4 will use the later accepted Item 3 baseline.

## 2. The independent result

OSGK should help the owner turn an ambition into a meaningful complete first change with observable success, a clear end point and explicit deferrals. Its task plan should make progress independently closable, group work into useful increments, include proportionate verification and permit cheap iteration. Foreseeable sensitive/operational effects should be visible for later bounded authorization.

This is not a promise that prompts guarantee good decomposition. The actual generated plan must demonstrate it. Nor is it a new minimum-sufficiency method: the existing OBJECTIVE → BASELINE → CHALLENGE → RECONCILE process and independent Plan Review remain. The instruction changes improve the conversation and authoring points where those principles need to be applied.

## 3. What V5 changed and why

| Surface | Developed change | Why it matters | Post-upgrade treatment |
|---|---|---|---|
| Change Boundaries OBJECTIVE step | Identify underlying need, first useful complete outcome, value demonstration and what done means; ask only consequential questions | Stops an ambitious proposed system from becoming the unquestioned change boundary | Retain its substance; rebase only that step, not the full standard |
| Planning — Structure delivery tasks | Replace original overlapping paragraph with coherent group/task/lifecycle guidance | Small independently verifiable checkboxes and meaningful groups, without added acceptance gates | Retain OSGK-specific semantics and reference native format/mechanics instead of duplicating them |
| Planning — fast feedback/effects | Short build–check–fix cycles; early material-risk checks; flexible incidental methods; anticipated scoped permissions | Reduces repeated costly debugging and unexpected authorization stops | Retain with minimal editorial consolidation; do not implement Execute authority in a planning paragraph |
| Change Initiate | One prompt at outcome development and one direct invocation when authoring tasks | Makes canonical rules visible when they can change agent behaviour | Keep thin point-of-use instructions, not a copied planning checklist |
| `openspec/config.yaml` | Three native `rules.tasks` instructions for hierarchy, group tests/docs and verification | Gives the old generator direct artifact-authoring guidance | Preserve original; after upgrade narrow overlapping text, potentially to one canonical-owner pointer |

The first attempt omitted the config file and direct Change Initiate changes; the owner correctly raised both. The final developed V5 package includes them. Do not repeat the omission, and do not silently decide “no config change” without recording how the native generation point now receives the needed OSGK-specific guidance.

## 4. Task concepts to preserve

**One checkbox:** one independently completable responsibility, with an output, faithful check and expected result or exact local evidence reference. It need not be a fixed-duration unit; it should normally fit one focused execution context. Do not split every file or command mechanically. A task can include the focused proof needed to show its own implementation works.

**One group:** a coherent, inspectable working increment or necessary prerequisite. Prefer meaningful result headings over only engineering activities. Numbered headings and selective indentation use native OpenSpec conventions. Each group supplies the tests/docs its own work requires. Add a separate combined verification task only when individual checks do not establish the working result.

**Hierarchy:** use it to expose materially distinct work, not to manufacture parent checkboxes. A parent has genuine integration or closure work; it is not automatically complete when children are checked. The parser tracks checkboxes, not a semantic hierarchy, execution-context assignment or group acceptance lifecycle.

**Delegation:** a coherent group is a possible future handoff unit. It should have enough local context to be portable, but need not be completed by one agent or one context. No delegated executor, scheduler, context field or group registry is introduced now.

**Proof:** an existing test, delivered artifact, direct inspection or shared evidence may be sufficient. Do not require a new automated test per task, a fixed command, new fixtures or full-suite repetition after every change. Grouped completion does not prove final change acceptance.

## 5. Where native OpenSpec now supplies the rule

The compared 1.14.1 schema already requires numbered groups, small tasks ordered by dependency, verification in the checkbox description and each group’s needed tests/docs. The new Apply location/progress mechanics are upstream execution behaviour. OSGK should consume them, not create a task schema, JSON metadata format or second parser.

The remaining OSGK contribution is meaningful first-outcome selection; material rather than cosmetic decomposition; functional group cohesion; exact approved design/evidence references; expected proof strength; fast-feedback ordering; authority awareness; and exclusion of independent lifecycle decisions from the delivery ledger.

`rules.tasks` is prompt guidance, not a machine-enforced validator or automatic file loader. A rule pointing to a local OSGK section asks the agent to read/apply it; the CLI does not magically merge Markdown into a new schema. Qualify that the composed planning workflow actually does so. `operations.apply.guidance` is additive and cannot solve a conflicting Apply stop rule by itself.

## 6. Proposed post-upgrade writing intervention

The candidate draft retains four potential surfaces while reducing duplication:

1. Replace the existing OBJECTIVE step in Change Boundaries.
2. Replace the task paragraph as one coherent Planning section and add the fast-feedback/effects section without repeating the same acceptance sentence twice.
3. Add short Change Initiate invocations at outcome discussion and task authoring. Keep its current admission, source and review steps untouched.
4. Replace the historic three-rule bridge, if actually present, with one short task-generation pointer to the canonical OSGK sections; if absent, add only the agreed residual native rule. Preserve unrelated project config. A no-config-change outcome is possible only if the qualification demonstrates equivalent generation behaviour and the owner accepts that narrowed edit.

This archive supplies candidate section text and a one-rule YAML fragment, not a full current-repository patch. The receiving Item 4 planner must show exact before/after changes against the Item 3 baseline and preserve all unchanged material. If full-document redlines are needed for owner review, generate them from that current baseline with the candidate text visible in context. Never replace the original V5 review record with newly generated redlines.

## 7. Documentation ownership and placement

Change Boundaries owns the minimum-sufficient outcome conversation. Planning owns delivery-unit semantics, sequencing and anticipated effects. Native OpenSpec owns task syntax/tracking and its built-in generation guidance. Change Initiate invokes those owners where it develops meaning and authors the ledger. Plan Review already checks sufficiency, evidence and readiness; do not copy another checklist into it by default. Testing and Evidence remains the canonical proof-method owner. Change Execute’s behaviour is Item 5.

The `openspec/config.yaml` file is project-owned and is not currently distributed into every consumer by installing OSGK. Document that scope. Do not expand Item 4 into general configuration synchronization or overwrite Dagster’s application/project rules. Distributed standards and wrapper invocations are reusable; an installed consumer may separately add the qualified thin native task rule.

The new Governance procedures are the writing model, not targets to alter: short title, ordered decisions, necessary facts/rules once, precise references, and no copied procedure in YAML or renderer code. Existing static skills need only the minimum point-of-use edits, not a wholesale format migration.

## 8. What success should look like

Use the original telemetry ambition as a planning example: the agent identifies the goal of learning where agent effort is spent, proposes useful ordinary telemetry as a first complete outcome when safe, and explains why Git/governed-outcome correlation can wait. It must not simply call every broad requested commitment mandatory and optimise the implementation of an oversized first release.

Use a Dagster-like launcher problem for sequencing: establish a small faithful entry path, expose basic path/type or handoff defects through cheap checks, and reserve long live/operational qualification for the integration point that requires it. A mock that bypasses the real entry cannot establish the operator claim; a production run is not required for every small bug.

Inspect the actual task ledger: each checkbox has one responsibility and proof, groups are useful working results, dependencies are meaningful, tests/docs are placed with their work, and approved effect boundaries are visible. A new reader should not need to decompose the plan again or ask the owner what “done” means. Include a routine small change that remains simple; the guidance must not add mandatory hierarchy, interviews or permission paperwork when there is no meaningful need.

These are evidence claims under the existing planning/review process. No permanent benchmark platform, task-size validator, repeated model competition or extra planning gate is warranted.

## 9. Exact preservation obligations

Retain the original archive/hash, the source README/checkpoints, all proposed full text and redlines, the present rationale, the original-to-new alignment decisions, and any later accepted deviations. Tasks must point to the accepted local draft section and target file. Record material changes to wording, scope or proof through the existing local plan/review record. Do not silently omit task hierarchy, group verification, config guidance or the purpose/definition-of-done conversation.

The owner has approved these as drafting directions and approved preparing this package. They are not yet the repository’s canonical instructions. Final protected meaning and writing effects still require the normal receiving workflow.
