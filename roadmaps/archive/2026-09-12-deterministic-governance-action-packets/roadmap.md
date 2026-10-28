# Prepare OSGK for the CLI experiment

## Superseded disposition

- **Status:** Superseded and archived on 12 September 2026 through Roadmap Develop; the original objective was not wholly completed.
- **Preserved result:** Items 1–7 retain their recorded delivery, review, acceptance, waiver, and limitation truth. Item 3 remains advisory-only, Item 5C retains its contradicted and inconclusive observations, and Item 7 retains its waived post-integration observation.
- **Transferred unfinished work:** Item 8 was not implemented. Main's Ready Plan Review wrapper and the transition branch's narrower Active Initiate-to-Review plan are replaced as current sequence by the [CLI agent actions roadmap](../2026-10-28-cli-agent-actions/roadmap.md). The existing `mediate-initiate-review-transition` artifacts remain with their OpenSpec owner at checkpoint `477af530e79efefa1b07f892e2811f8b0f2575db`; they are deferred until the successor's frame and Change Initiate action foundations are accepted, then require Change Update and Plan Review before execution.
- **Reason:** Preparation is sufficient to begin useful experiments, but the transition plan assumes frame, storage, and commit mechanics that the newer direction requires the first experiment to settle. Archiving records supersession, not success of the unfinished CLI outcome.
- **Authority:** This disposition creates no implementation, planning, policy, publication, consumer, or transition-execution authority.

## Objective

- **Audience:** Governance Kit owners and maintainers who want the CLI to reduce repeated reconstruction and handoff drift without adding another governance system.
- **Functional outcome:** Correct the few recurring OSGK behaviors that would make the CLI experiment harder to plan, understand, prove, or checkpoint, then run a small CLI experiment around the existing Plan Review workflow.
- **Next usable state:** Initiate Item 8 when authorized, using Item 6's
  accepted proportionate evidence rules and repository cleanup to constrain
  the CLI experiment. Items 5C and 7 retain their Human Acceptance
  limitations.
- **Terminal truth:** The CLI experiment either shows that a small wrapper can start existing Plan Review correctly, preserve its exact result, and support later Execute admission without creating authority, or it is narrowed or removed. It does not automatically authorize workflow decomposition or a general runtime.

Preparation is intentionally bounded. The goal is to reach the CLI experiment quickly with less owner correction, not to perfect OSGK first.

## Completed history and what it established

### 1. Preserve user outcomes through delivery

- **Status:** Done; delivery, review, Human Acceptance, and completion passed.
- **Change:** [`preserve-user-outcomes-through-delivery`](../../../openspec/changes/archive/2026-08-27-preserve-user-outcomes-through-delivery/proposal.md)
- **Outcome:** A successful task, apparatus result, or evidence stage cannot substitute for the owner-confirmed outcome.

### 2. Deliver the Level-1 Plan Review fact substrate

- **Status:** Done; delivery, review, Human Acceptance, and completion passed.
- **Change:** [`deliver-plan-review-preflight-report`](../../../openspec/changes/archive/2026-08-30-deliver-plan-review-preflight-report/proposal.md)
- **Outcome:** Delivered accurate, provenance-bearing structural facts with fail-closed result classes and no lifecycle authority.

### 3. Qualify and disposition generic fact delivery

- **Status:** Done; delivery, review, explicit retain-advisory Human Acceptance, and completion passed.
- **Change:** [`shadow-qualify-plan-review-preflight-report`](../../../openspec/changes/archive/2026-08-30-shadow-qualify-plan-review-preflight-report/proposal.md)
- **Outcome:** Retained the fact substrate as advisory evidence but did not qualify the generic report as an automatic Plan Review interface. One valid blind case missed a semantic coherence defect found without the packet.

### 3A. Prevent proof-system overbuild

- **Status:** Done; delivery, review, Human Acceptance, and completion passed.
- **Change:** [`prevent-proof-system-overbuild`](../../../openspec/changes/archive/2026-08-31-prevent-proof-system-overbuild/proposal.md)
- **Outcome:** Proof machinery stays subordinate to its parent decision. Plans use the least elaborate faithful method, reuse unaffected evidence, and reopen the method when cumulative proof cost stops advancing the decision.

These results remain accepted. The parked Preflight work also remains useful evidence: structurally valid translated inputs did not necessarily contain the semantic facts the translated procedure claimed they supplied. That boundary was unsafe as the first migration target. It does not show that task contracts are inherently invalid.

## Strategic correction

The former ready Item 4 translated `plan-review.preflight` into a shadow task contract, and former Item 5 would have used that candidate in a genuine Plan Review. That direction is replaced, not reinterpreted.

The safer first experiment puts small machinery around the existing working Plan Review procedure. It does not translate Plan Review's internal meaning into a second procedure.

The linked [architecture brief](architecture-brief.md) preserves why the earlier boundary was parked and explains the smaller wrapper hypothesis. It is supporting reasoning; this roadmap remains the sole strategy source.

## Revised sequence

### 4. Make substantial communication simple and keep documentation with its owner

- **Status:** Done; delivery, review, Human Acceptance, and completion passed.
- **Change:** [`make-communication-simple-and-keep-documentation-with-owner`](../../../openspec/changes/archive/2026-09-06-make-communication-simple-and-keep-documentation-with-owner/proposal.md)
- **Outcome:** OSGK producers rewrite substantial reasoning, recommendations, decisions, previews, reviews, plans, and documentation into the simplest form that preserves necessary meaning before presenting them. Reusable rules and explanations have one proper canonical owner and consumers do not copy them unnecessarily.
- **Scope:** This applies both to owner-facing conversation and Explore work,
  and to durable Kit or project records and human- or agent-facing
  documentation produced under OSGK.
- **Why now:** Every later plan, review, correction, and CLI design benefits immediately when the owner does not first need to request a plain-language rewrite.
- **Dependencies and boundaries:** Adopts [`strengthen-writing-evaluation-for-human-usability`](../../../improvements/archive/2026-09-06-strengthen-writing-evaluation-for-human-usability/improvement.md) and [`operational-documentation-architecture`](../../../improvements/archive/2026-09-06-operational-documentation-architecture/improvement.md). Understandability and canonical ownership remain separate acceptance responsibilities. Use the smallest existing Governance, standards, and workflow-owner surfaces. Do not create a readability score, vocabulary, rewriting service, writing judge, mandatory reader, writing lifecycle, or repository-wide rewrite. Retain the conditional Fresh Reader for its current risk-based purpose.
- **Primary real-use proof:** The owner can understand and decide on the next substantial OSGK proposal without asking for the usual simpler rewrite, and directly affected consumers do not duplicate their canonical owner.

### 5. Simplify proposed solutions and preserve the parent objective

- **Status:** Done; delivery, review, Human Acceptance, and completion passed.
- **Change:** [`simplify-proposed-solutions-and-preserve-parent-objective`](../../../openspec/changes/archive/2026-09-08-simplify-proposed-solutions-and-preserve-parent-objective/proposal.md)
- **Outcome:** Before substantial scope, protected meaning, architecture, or a roadmap sequence is presented for approval, the producer tests whether a smaller complete solution reaches the owner's objective. Later prerequisites, split work, advisory machinery, and correction growth remain constrained by that parent objective unless the owner explicitly promotes a separate outcome.
- **Why next:** Testing and CLI work are especially vulnerable to attractive supporting machinery growing beyond the decision it serves.
- **Dependencies and boundaries:** Depends on Item 4. Adopts [`preserve-objective-hierarchy-across-subordinate-work`](../../../improvements/archive/2026-09-06-preserve-objective-hierarchy-across-subordinate-work/improvement.md). Its earlier evidence remains unchanged; the owner's observation that first proposals are often overengineered is new evidence. Use existing Roadmap Develop, Change Initiate, Plan Review, Execute, and Review responsibilities. Do not add an objective database, complexity score, approval phase, universal form, or planning artifact.
- **Primary real-use proof:** The next substantive proposal shows that a credible simpler complete alternative was considered before approval, and later subordinate work keeps the parent objective visible and constraining.

### 5A. Replace writing evaluation with same-context rewrite

- **Status:** Done; delivery, review, Human Acceptance, and completion passed.
- **Outcome:** For substantial consequential communication and materially new or revised durable writing, the producing agent explicitly rewrites the targeted text in simpler, more direct language in the same conversation before presentation or stabilization. The operation preserves necessary meaning and flags ambiguity instead of concluding that the text already passes. Fresh Reader is retired from the normal writing workflow without changing lifecycle Stage 1 review.
- **Why here:** Item 5 supplied direct evidence that producer evaluation and two Fresh Readers could reconstruct a formal model while the owner still could not understand or apply it. The same presiding agent then produced materially simpler faithful wording when directly asked to rewrite it. Correcting that control before Item 6 prevents later plans and the CLI experiment from relying on false confidence.
- **Dependencies and boundaries:** Depends on completed Items 4 and 5 and adopts [`prevent-writing-evaluation-false-passes`](../../../improvements/archive/2026-09-08-prevent-writing-evaluation-false-passes/improvement.md). Preserve both items as completed history and keep Item 5's accepted phrase-level correction separate. Use one small same-context rewrite skill with thin workflow invocations; preserve Documentation's complete quality and ownership responsibilities, protected-meaning confirmation, lifecycle review, Human Acceptance, and isolated Stage 1. Do not add hooks, another agent or model, a writing service, scores, vocabulary controls, transcript storage, a rewrite lifecycle, another approval gate, or a corpus-wide rewrite.
- **Primary real-use proof:** Without a special owner request to rewrite it, one substantial protected-meaning preview and one representative durable multi-document result visibly enter and complete the same-context rewrite operation, preserve their authoritative meaning, and are understandable to the owner. Separate evidence proves Fresh Reader retirement did not break isolated lifecycle Stage 1.

### 5B. Enforce the minimum-sufficiency challenge before and through delivery

- **Status:** Done. The bounded Change Review recheck resolved its sole finding; two genuine later workflow observations support the intended behavior; and the owner accepted Human Acceptance 1 and Human Acceptance 2 before archive completion.
- **Outcome:** Restore Item 5's existing safeguard so OSGK chooses and preserves the smallest complete solution to the governing objective. Change Initiate challenges both the proposed outcome and plan before confirmation; Plan Review independently checks that comparison; Change Execute challenges material implementation overbuild within the reviewed plan; and Change Review rejects unjustified lasting complexity.
- **Why here:** Two observed initiation runs passed the installed Item 5 rule without a credible minimum-complete comparison. Correcting the regression before Item 6 prevents proportional-evidence planning from absorbing work that belongs to another objective or later roadmap item.
- **Dependencies and boundaries:** Depends on completed Item 5 and on Item 5A before activation. Adopts [`enforce-preapproval-simplicity-challenge`](../../../improvements/archive/2026-09-08-enforce-preapproval-simplicity-challenge/improvement.md) as advisory support. Keep Change Boundaries as the canonical owner and use thin lifecycle-specific invocations. Do not add a skill, lifecycle stage, approval, registry, score, worksheet, mandatory form, service, hook, semantic evaluator, or persistent state model unless direct planning evidence proves one identical reusable producer operation cannot remain clear without it. Preserve necessary correctness, safety, permission, recovery, compatibility, migration, documentation, and truthful proof.
- **Primary real-use proof:** A substantive initiation identifies credible minimum-complete outcome and plan baselines, removes or routes unsupported scope without an owner simplicity prompt, and explains necessary complexity; execution avoids plan-unrequired machinery; independent review catches unjustified delivered complexity while accepting complexity that a concrete requirement makes necessary.

### 5C. Make first plans review-ready

- **Status:** Done. Delivery and independent Change Review passed. Human
  Acceptance 1 and 2 were explicitly waived with their observed limitations:
  required-section placement and the delivery-only ledger were supported in
  the first later plan, accepted-owner delta reconciliation was contradicted,
  and reduced review burden remained inconclusive. The change was synchronized
  and archived without converting either waiver into a pass.
- **Change:** [`make-first-plans-review-ready`](../../../openspec/changes/archive/2026-09-09-make-first-plans-review-ready/proposal.md)
- **Outcome:** Before a first plan is frozen or sent to independent review, its actual artifacts contain the required sections in their canonical locations, its specification deltas reconcile with accepted requirement owners and scenarios, and its task ledger describes coherent delivery work without hiding materially independent unfinished work or assigning later lifecycle duties to delivery.
- **Why here:** Recent substantive plans repeatedly needed late correction for section placement, delta operation choice, or delivery-ledger scope. Applying the existing responsibilities at the producer boundary should let independent review concentrate on consequential decisions and reduce avoidable owner and reviewer intervention before the remaining CLI preparation.
- **Dependencies and boundaries:** Depends on completed Item 5B. Adopts [`reconcile-required-plan-sections-before-freeze`](../../../improvements/archive/2026-09-09-reconcile-required-plan-sections-before-freeze/improvement.md), [`reconcile-spec-deltas-with-accepted-owners-before-freeze`](../../../improvements/archive/2026-09-09-reconcile-spec-deltas-with-accepted-owners-before-freeze/improvement.md), and only the delivery-ledger outcome of [`decompose-composite-delivery-tasks`](../../../improvements/archive/2026-09-09-decompose-composite-delivery-tasks/improvement.md). Keep canonical rules with their current owners and add only thin invocations where recurrence warrants them. Use the actual generated artifacts, accepted requirements and scenarios, and parsed delta inventory. Selective existing OpenSpec subtasks may clarify truthful progress. Do not add a skill, schema, checklist artifact, semantic evaluator, automatic delta classifier, task graph, review stage, registry, service, hook, or persistent state.
- **Primary real-use proof:** One genuine governed first plan with material choices reaches independent review with its required sections correctly placed, its intended delta operations reconciled against accepted owners, and a delivery-only ledger whose tracked work can be completed and proved truthfully. Focused conforming and nonconforming cases protect deterministic boundaries without claiming universal agent compliance.

### 6. Make retained testing and evidence proportionate

- **Status:** Done; delivery, review, Human Acceptance, and completion passed.
- **Change:** [`make-retained-testing-and-evidence-proportionate`](../../../openspec/changes/archive/2026-09-10-make-retained-testing-and-evidence-proportionate/proposal.md)
- **Outcome:** Planning and review justify every materially expensive retained test family by the accepted behavior and credible regression it uniquely protects, why it is the cheapest faithful level, when it runs, and when it should be narrowed, consolidated, slowed, or removed. Apply that responsibility across the OSGK repository test suite and deliver justified cleanup wherever retained cost no longer earns distinct regression protection.
- **Why here:** The safeguard must shape the CLI evidence plan before wrapper tests become a second product.
- **Dependencies and boundaries:** Depends on Items 5A, 5B, and 5C so its plan uses the corrected writing, minimum-sufficiency, and first-plan controls. Adopts [`proportional-test-evidence-architecture`](../../../improvements/archive/2026-09-06-proportional-test-evidence-architecture/improvement.md). Preserve the separation between decision investigation, retained automated verification, and Human Acceptance. Use the packet's completed family inventory as evidence, but recheck current source and accepted contracts before changing a family. Repository-wide scope means every OSGK test family receives a proportionate retention decision; it does not require every family to change. Preserve tests whose safety, permission, privacy, migration, recovery, integration, platform, or release value earns their cost. Do not modify Dagster, repeat the completed proof-overbuild investigation, impose universal tiering or deletion, or add quotas, registries, classifiers, or orchestration.
- **Primary real-use proof:** The delivered OSGK suite has a repository-wide family assessment and concrete cleanup, with before-and-after evidence showing what was retained, simplified, consolidated, slowed, or removed and why. A genuine plan or review keeps broad verification only where a named changed assumption or boundary requires it and reuses unaffected evidence elsewhere. Human Acceptance confirms that the cleanup is useful and preserves necessary protection.
- **Completion result:** Four accepted lifecycle specifications now require
  proportionate proposed and retained verification. The repository-wide test
  assessment delivered concrete cleanup while preserving named protections;
  both Human Acceptance checks passed.

### 7. Preserve reviewed checkpoints and trial isolated change work

- **Status:** Done. Delivery and independent Change Review passed. Human
  Acceptance 1 was explicitly waived because ordinary post-integration use
  could not be observed before integration; Human Acceptance 2 passed through
  the owner walkthrough. Completion preserves that limitation without
  converting the waiver into a pass.
- **Change:** [`preserve-reviewed-checkpoints-and-trial-isolated-change-work`](../../../openspec/changes/archive/2026-09-09-preserve-reviewed-checkpoints-and-trial-isolated-change-work/proposal.md)
- **Outcome:** Decide and implement a checkpoint policy under which a governed checkpoint that has become a meaningful review or later-reliance boundary remains inspectable, with coherent corrections in successor commits. Trial one change in an ordinary linked worktree so unrelated active work is not silently included.
- **Why here:** Durable CLI results should bind to stable, understandable reviewed states instead of compensating for a checkpoint convention likely to change.
- **Dependencies and boundaries:** Depends on Items 5A and 5C and may proceed alongside Item 6 when overlap permits. The archived [`governed-change-git-lineage`](../../../improvements/archive/2026-09-15-governed-change-git-lineage/improvement.md) packet supplied supporting evidence and was not adopted in full. Branches reduce workspace interference but do not remove semantic conflicts. The user works with a change rather than managing routine Git mechanics. A bounded ordinary-Git pilot is enough; full branch creation, integration, cleanup, recovery, publication, and policy automation are not CLI prerequisites. Until a governed change is accepted, current amendment policy remains in force.
- **Recheck boundary:** A successor correction commit does not by itself
  require complete re-review or broad verification. Repeat only the checks
  that the correction invalidates.
- **Primary real-use proof:** A reviewed checkpoint remains inspectable after a coherent correction batch; a later agent can identify what was reviewed; commands run in the intended checkout; and unrelated active work is absent.

### 8. Wrap the existing Plan Review workflow in the first CLI experiment

- **Status:** Ready.
- **Outcome:** A small start operation helps an agent enter the existing Plan Review with the current governed work, workflow, authority limits, exact target and checkpoint, relevant predecessor evidence, canonical instructions, verified facts, required result, and completion instructions. Completion retains the exact result, validates only mechanical properties, and binds it to the exact target/checkpoint and existing review record.
- **Why last:** Items 4–7 directly constrain the experiment's communication, scope, proof, and checkpoint design. Other desirable improvements do not block it.
- **Dependencies and boundaries:** Depends on Items 4–7, including Items 5A–5C, only to the extent their accepted results affect this experiment. The existing written Plan Review remains authoritative and may require inspection beyond supplied facts. Typed fields do not turn semantic judgments into machine truth. A later Execute pilot may treat an applicable completed review plus current owner execution authority as a candidate for its normal gate; review or repository evidence alone never grants execution authority. Preserve exact results with the smallest repository-local or invocation-local mechanism. Do not build a lifecycle database, workflow engine, orchestration service, task registry, DSL, rule database, result broker, or universal receipt system.
- **Primary real-use proof:** Verify correct task and target binding, exact result identity, malformed and wrong-target rejection, stale predecessor rejection, repeat completion, current-authority separation, and one mixed case where supplied mechanical facts omit an important semantic issue. If those mechanics are safe enough, run one genuine authorized installed-consumer Plan Review. Reuse existing evidence for unchanged Plan Review semantics.

## Concurrency and dependency order

Items 4, 5, 5A, 5B, 5C, 6, and 7 are complete. Item 5C completed with both Human
Acceptance decisions waived and preserved limitations; its accepted-owner
delta-reconciliation failure remains advisory input to a separate improvement.
Item 7 completed with Human Acceptance 1 waived and Human Acceptance 2 passed.
Item 6 completed with both Human Acceptance checks passed. Item 8 is the one
Ready successor and follows the accepted preparation that materially affects
it.

This roadmap is not a repository lock. Overlapping changes remain sequenced through ordinary overlap checks. Separate work does not gain independent value merely because it has its own change.

The implemented external owner-operated advisory process is a current method,
not a roadmap item. Use it through its canonical external-advisory procedure.

## CLI experiment limits and stop conditions

The wrapper may deliver existing canonical instructions and relevant deterministic resources, but those resources are not the complete evidence universe. Exact result transport must not use an LLM paraphrase.

Stop, narrow, or remove the experiment if it:

- translates substantial Plan Review meaning into a competing procedure;
- makes semantic conclusions mechanically or treats evidence as authority;
- narrows independent review to supplied facts;
- depends on temporary state that later work cannot reconstruct;
- needs a generic workflow engine before one useful boundary works;
- grows a test system larger than the product question; or
- gives owners or agents more administrative work than before.

Success does not authorize Plan Review decomposition, Preflight activation, Stage 1 or Stage 2 conversion, workflow graphs, automatic transitions, generic suspension or resume, a common runtime, task-to-rule compilation, widespread receipts, or mandatory harness hooks. Each later extension needs an observed burden in actual use and separate governed authority.

## Portfolio boundaries

`force-compatible-openspec-workflow-generation` is the highest-priority
independent consumer repair, but it is not a CLI prerequisite unless a
selected consumer cannot perform the required generated workflow correctly.
`restore-composed-roadmap-transition-guards` and
`require-external-advisory-preservation-decision` remain narrow independent
corrections. Their existing canonical duties apply now without making their
residual repairs part of this sequence.

`complete-capture-with-draft-pr-approval` remains active and outside this roadmap. Current source addresses its principal wording concerns; reconcile the accepted contract, focused proof, and later real use before proposing closure or narrower residual work.

`governed-change-git-lineage` supports only Item 7's bounded checkpoint and
ordinary linked-worktree trial. Its broader branch, lifecycle, integration,
cleanup, publication, recovery, and portability topology remains unadopted.
`evaluate-luna-change-execution` remains an optional, explicitly owner-selected
experiment on naturally occurring low-risk work, never a CLI prerequisite or
default-model decision. `durable-agent-session-provenance` remains outside
this sequence.

`variant-upgrades` remains active and outside this roadmap unless a chosen CLI pilot consumer cannot participate through a currently supported installation path.

Item 5A's deferred inherited Pi aggregate-web-time finding `CR-S1-008` and
Item 5B's two recorded unrelated broad-suite failures remain separate
unresolved evidence. They are not newly reproduced defects, grounds to reopen
completed changes, or automatic CLI prerequisites. The previously rejected
`bounded-adaptive-experiment-authority` proposal remains rejected.

The attributed [2026-09-08 external portfolio advisory](references/2026-09-08-cli-optimization-portfolio-external-advisory.md)
is retained as checkpoint-bound noncanonical support because its alternatives,
eleven-packet dispositions, limitations, residual defects, and sequencing
rationale would be expensive to reconstruct. This roadmap and later qualified
decisions remain canonical; the reference creates no hidden requirement or
lifecycle authority.

No other improvement becomes a CLI prerequisite through this correction.

## Review record

Roadmap Review evidence is preserved in the [dedicated review record](review.md).

## Next governed action

This collection has no active next action. The successor roadmap owns current
strategy and its exact next-action pointer. The preserved transition plan must
not execute under this archived sequence.
