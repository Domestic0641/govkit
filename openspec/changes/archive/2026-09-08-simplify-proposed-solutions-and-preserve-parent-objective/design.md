## Context

See `proposal.md` for the problem and accepted outcome. The admitted baseline is Git `7e61e21817f1a9405bef0bcef4be76e6bf5e1e29`, whose relevant tree matches the externally inspected merge checkpoint `28da553c9b084736a0731b4d30eff36e91632a47`. The active roadmap keeps Item 5 `Ready`, records Item 4 as complete, and adopts the archived `preserve-objective-hierarchy-across-subordinate-work` packet as advisory evidence.

Current OSGK already has rules for keeping work no larger than necessary, choosing from evidence, approving plans, routing review findings, organizing documentation, and selecting proportionate evidence. The remaining problem is where and when those rules are used: supporting work can lose the objective that made it necessary, a series of fixes can collectively change an approved plan, and overlapping standards can make the right action difficult to find. The implementation therefore changes existing owners and consumers rather than adding another governance mechanism.

The branch also contains an unrelated accepted improvement packet and an uncommitted generated release archive. Those paths are separable from planning and implementation scope and must remain untouched.

## Goals / Non-Goals

**Goals:**

- Put the complete rule for choosing the simplest complete result in Change Boundaries and use it before plan approval, during independent review, and when a series of fixes would change the approved plan.
- Preserve the original objective and discovery reason across roadmap items, changes, separately scheduled prerequisites, and internal support until the owner explicitly approves that work as its own outcome based on value it provides now.
- Give each affected standard one clear reader task and make lifecycle skills thin, executable consumers.
- Preserve all unaffected decision, authority, safety, lifecycle, evidence, and navigation meaning during reorganization.
- Prove the two core Item 5 claims independently of the documentation layout.

**Non-Goals:**

- No objective database, provenance registry, ledger, complexity score, quota, alternative count, semantic AI judge, generic documentation checker, dependency graph, service, lifecycle stage, approval gate, planning form, reviewer type, or mandatory Fresh Reader.
- No Item 6 testing-proportionality, Item 7 Git-lineage/worktree, Item 8 CLI, unrelated standards cleanup, or historical-record rewriting.
- No presumption that large or permanent architecture is wrong, that every prerequisite must stay in its parent change, or that safety and truthful proof can be simplified away.

## Decisions

### 1. Keep the complete decision in one existing standard

`change-boundaries.md` will answer one practical question: “What is the simplest complete result that achieves the objective?” Its reader path will cover, in order: choosing that result; keeping support tied to the objective that needs it; deciding whether support should be delivered together or separately; deciding whether it has become its own outcome; reconsidering a series of fixes that would change the plan; and routing work as one change, several changes, or a roadmap. Proof remains a specialist example linked to Testing and Evidence.

This is preferred to a new simplicity framework because the existing standard already decides how much work a change needs and whether work belongs together. A separate framework would create competing terminology, invocation rules, and authority implications.

### 2. Separate evidence method from planning authority

`research-and-decisions.md` will own the evidence method: framing the question, finding credible alternatives, using project and external evidence, checking whether evidence supports a claim, distinguishing exploration from confirmation, comparing trade-offs, stopping research, selecting experiments, and preserving useful reasoning. It will link to Change Boundaries when evidence is ready and the workflow must decide how much work is justified.

`planning-and-exploration.md` will own how upstream Explore composes with a governed lifecycle, how proposed meaning returns to its owner, ordinary and protected durable-write confirmation, owner-readable plans, complete-plan composition, and outcome preservation. It will invoke Research and Decisions rather than repeat that method.

Research grants no lifecycle, artifact, confirmation, mutation, or execution authority. Planning does not keep a second evidence-selection method. This restores the previously accepted architecture while retaining unique Explore and authority content.

### 3. Keep Roadmaps and Review as focused consumers

`roadmaps.md` will retain only roadmap-specific decisions: one functional objective, items that each deliver a useful and complete outcome, their sequence, their relationship to the objective, change-layer ownership, and strategy-change routing. Creating an item does not by itself show that the work is useful on its own.

`review-and-response.md` will add only the shared checks needed to notice when work no longer serves its original objective, separately scheduled support is treated as its own outcome without owner approval, optional support becomes mandatory without reviewed need, several fixes together change the approved plan, or no credible simpler complete approach was considered. Review challenges and routes; it does not create scope or authority. Directly affected organization may be corrected where general review or roadmap procedure is currently nested beneath a documentation-specific subsection, without reopening the accepted target-sensitive Documentation method.

### 4. Keep lifecycle skills thin and preserve their distinct consequences

All six consumers will be assessed, but changed only when a demonstrated gap remains:

- Roadmap Develop compares its proposed item sequence with a simpler sequence that can still achieve the objective before asking for approval.
- Change Initiate compares the proposed outcome with the objective and the proposed plan with that outcome before asking for approval; it records why support must be delivered separately and keeps it tied to the original objective.
- Change Update consumes a confirmed correction without independently reopening research or briefing and returns missing consequential meaning to review.
- Plan Review independently checks both comparisons and any decision to make supporting work its own outcome.
- Change Execute selects the simplest implementation that satisfies the approved plan and stops when a series of fixes would materially change that plan.
- Change Review checks whether delivery or its corrections added features, responsibilities, mandatory dependencies, or lasting complexity that the objective and plan did not justify.

Each changed skill will keep only its trigger, local action, canonical reference, consequence, route, and stop. A consumer receives `NONE` when current wording already provides that exact behavior.

### 5. Reorganize documentation to produce one comprehensible mental model

The behavior correction and bounded reorganization remain one change because the reorganization has no independent outcome or acceptance path. The smallest complete documentation surface is the smallest one the owner and agents can absorb as a coherent mental model, not the fewest files or lines. Reorganize the directly affected canonical standards as far as necessary to give each owner one understandable reader task and make their composition followable. A documentation mutation is permitted only when it establishes that canonical model, removes directly conflicting or duplicated explanation, places meaning with its proper owner, repairs a directly affected consumer or locator, makes a required reader journey followable, or supplies required proof.

Stop when the complete mental model is coherent. Do not continue into unrelated cleanup, cosmetic normalization, or a second explanatory framework. Prefer exposing the model through the canonical standards' introductions, order, relationships, and cross-links; add no general Item 5 overview unless delivery proves those owners cannot reasonably carry the necessary orientation. The implementation order is canonical owner first, then direct consumers and navigation. Documentation and `osgk-manage-documentation` remain the existing method; this change adds no documentation framework. Conditional Fresh Reader occurs only after producer correction and technical stabilization.

### 6. Distinguish separate delivery from a separate objective

A supporting piece of work may need its own OpenSpec change when combining it with the rest would create a material problem involving authority, safety, permission, rollback, recovery, coherent delivery, risk, or proof.

That separate change must deliver a coherent and safe result that can be implemented, reviewed, and proved honestly. Having its own change does not make it a separate objective. The original objective, reason the work was discovered, relevant requirements, and stopping conditions still control it.

Making the supporting work its own objective is a different decision. It requires useful value now—such as current users or immediate risk reduction—and explicit owner approval.

Existing planning artifacts carry this information. The proposal records the original objective, why the supporting work was discovered, and whether it still serves that objective or has been approved as its own outcome. The design records why separate delivery is necessary and which requirements from the original objective still apply. Tasks implement that decision. No objective registry, lineage database, new planning artifact, or parallel task system is introduced.

Work that is not useful on its own normally stays in the change that needs it.
The material delivery reasons above permit a separate change even when the
support has no value on its own. That change must still deliver one coherent
and safe result that can be reviewed and proved honestly, without claiming the
original objective is complete. Only an owner-approved decision to make the
support its own outcome removes the original objective's constraints.

### 7. Use behavior fixtures plus ordinary full regression

Focused checks will inspect the actual canonical owner and lifecycle consumers
for the nine representative cases from the protected plan: overbroad roadmap
   sequence; overbroad outcome or plan; separately scheduled support;
   support that legitimately becomes its own outcome; optional support made
   mandatory; a series of fixes that changes the plan; required complex solution; Change Update preservation; and
Execute minimum implementation.

These checks prove the instruction contract, owners, links, anchors, thin
consumers, synchronization, distribution inventory, delta presence, and
absence of prohibited machinery. They must not duplicate the policy in a
test-local decision function or claim universal agent behavior. Exact prose is
asserted only when wording is contractual. Independent Change Review and Human
Acceptance 2 assess the applied journey. The full source suite and current
generation/distribution checks remain the broad regression mechanism; no
generic semantic validator, scorer, or agent experiment will be introduced.

### 8. Freeze unchanged behavioral invariants

Implementation and review must preserve these invariants unless a new protected-plan decision and applicable delta explicitly authorize a change:

- Governance remains the authority owner; Questions and Feedback grant no mutation authority.
- Owner approval remains required before the plan changes protected meaning; evidence alone grants no lifecycle authority.
- Roadmap Develop proposes the item sequence for an objective; Change Initiate proposes a change outcome for that objective and a plan for that outcome; Plan Review independently checks those decisions.
- Change Update consumes confirmed corrections and does not become another research or review phase.
- Execute cannot silently rescope a stable plan; review findings remain advisory until dispositioned.
- Automatic review architecture, coverage and rigor, conditional Fresh Reader separation, explicit Human Acceptance, and roadmap transition ownership remain intact.
- External advisory agents gain no lifecycle or mutation authority.
- Correctness, security, permission, recovery, compatibility, migration, documentation, and truthful evidence remain part of completeness.

### 9. Preserve accepted specifications by direct applicability

Seven delta capability paths capture actual behavior changes: `governed-work`, `roadmap-development`, `change-initiation`, `plan-review`, `change-execution`, `change-review`, and `governed-review`. The proposed `change-update` behavior is already accepted, and the Research/Planning ownership correction does not change the accepted `evidence-driven-exploration` behavior, so those deltas are removed. Documentation relocation alone does not create another delta. Before implementation, execution will inventory the complete accepted requirements and scenarios for the seven capabilities and compare each delta directly with the accepted set. Before completion, it will build a temporary archive candidate when useful and verify the resulting accepted requirements, scenarios, and supported operations against strict validation. A semantic mismatch blocks even if the validator passes.

## Baseline-to-Target Semantic Preservation Plan

The following map is the required pre-edit disposition plan. Execution must refine each row to concrete old and new anchors and record the actual result in `evidence.md` before claiming no loss.

| Baseline owner and decision-bearing portion | Planned disposition | Protected meaning and consumer consequence |
| --- | --- | --- |
| Change Boundaries: `Choose the minimum sufficient result` | Consolidate into the opening result-decision path | Preserve the objective, the complete result it needs, a credible simpler complete alternative, necessary work and safeguards, and exclusion of speculative extras; Roadmaps, Initiate, and Review link here. |
| Change Boundaries: keeping proof tied to its purpose | Retain as a specialist example; move the general rule about supporting work to the main path | Preserve the rule that proof work must serve the decision that needs it, plus its reset triggers, safeguards, and Testing and Evidence link. |
| Change Boundaries: `A sufficient change` | Retain after the decision about supporting work | Preserve useful value now, all work needed for the result to succeed, honest proof, coherent risk, one execution, and safe delivery. |
| Change Boundaries: combine and split rules | Retain and consolidate repeated wording about separate outcomes | Preserve useful value now, safe decomposition, acceptance, risk, rollback, and no numeric quota. |
| Change Boundaries: correction stays/new decision | Retain and extend with a check on the combined effect of fixes | Preserve Change Update, owner-decision, separate-change, and Roadmap Develop routes. |
| Change Boundaries: change versus roadmap | Retain | Preserve the multi-change strategy boundary and link to Roadmaps. |
| Roadmaps: choose/define/sequence | Focused update | Preserve one functional objective, items that each deliver a useful complete outcome, sequence, safeguards, and improvement routing; use the complete rule in Change Boundaries. |
| Roadmaps: support, ownership, archive, lifecycle transitions, review taxonomy | Retain in place except necessary links | No Item 5 behavior change to ownership, archives, mechanical transitions, or review taxonomy. |
| Planning and Exploration: research/evidence method summary | Consolidate to invocation, local consequence, and canonical Research link | Preserve proportional use while removing a competing complete method. |
| Planning and Exploration: upstream Explore and review composition | Retain | Preserve read-only boundaries, lifecycle ownership, Stage 1 composition, and artifact prohibition. |
| Planning and Exploration: durable-write confirmation | Retain and reorganize as the general write sequence | Preserve explanation, paths, effects, alternatives, exact confirmation, and no extra authority. |
| Planning and Exploration: protected-planning extension | Retain; add pre-confirmation smaller-complete invocation at recommendation development | Preserve all confirmation fields, stops, source preservation, and excluded later authority. |
| Planning and Exploration: owner-readable plan and complete-plan checks | Retain | Preserve Documentation producer evaluation, schema-reported completion, required Documentation and Evidence plans, and optional qualification report. |
| Planning and Exploration: outcome preservation | Retain | Preserve confirmed outcomes, user burden, prerequisite completion, correction route, and real-use evidence. |
| Research and Decisions: opening and proportional research | Consolidate around the decision path | Preserve source roles, alternatives, project/external evidence selection, permissions, and proportionality. |
| Research and Decisions: credible choices and claim validation | Retain; link the decision about how much work is justified to Change Boundaries | Preserve facts, assumptions, recommendations, applicability, uncertainty, and trade-offs without granting approval or mutation authority. |
| Research and Decisions: exploratory/confirmatory meaning | Retain | Preserve evidence limits and non-substitution of exploration for confirmation. |
| Research and Decisions: evidence stopping and experiment selection | Retain with only organization needed for one path | Preserve cheapest faithful next evidence, stopping, proof-method gate ownership, and no experiment-by-apparatus. |
| Research and Decisions: durable preservation and project evidence | Retain | Preserve lifecycle-owned records, source trace, reuse limits, and project-evidence consultation. |
| Review and Response: entry, Preflight, rigor, packet, Stage 1 | Retain; add Item 5 challenges only at shared assessment owner | Preserve automatic entry, isolation decisions, review independence, and coverage. |
| Review and Response: Documentation assessment | Retain target-sensitive method; correct only directly misleading nesting | Preserve producer/reviewer distinction and conditional Fresh Reader. |
| Review and Response: Stage 2, correction authority, proof/acceptance, history, convergence | Retain; connect Item 5 defects to existing routes | Preserve advisory findings, disposition authority, response classes, Human Acceptance, and correction limits. |

For every actual move or consolidation, `evidence.md` must record the old owner and location, new owner and location, preserved meaning, affected consumers, repaired links or navigation, and relevant behavioral proof. Intentional behavior changes must map to one of this change's delta requirements. A deletion passes only when the final owner and its necessary consumers preserve every required rule, authority limit, safety condition, procedure, link, and decision.

## Documentation Plan

| Scope element | Audience and need | Canonical owner / location | Consumer treatment and required action | Proof |
| --- | --- | --- | --- | --- |
| Choosing the result and handling supporting work | Agents choosing a result, deciding whether support is delivered together or separately, deciding whether support becomes its own outcome, assessing corrections, or choosing between a change and roadmap | `.openspec-kit/standards/change-boundaries.md` — `UPDATE` | Reorganize the complete reader path; explain the separate-delivery versus separate-outcome distinction once in ordinary language; keep proof specialist; repair direct links | Semantic crosswalk; support, separate-outcome, objective, and correction fixtures; anchor and consumer checks |
| Roadmap decomposition | Agents decomposing one objective into sequenced candidates | `.openspec-kit/standards/roadmaps.md` — `ASSESS`, likely thin `UPDATE` | State objective constraint and no independence-by-item-creation; keep full method with Change Boundaries | Overbroad and legitimate-item controls; thin-reference checks |
| Planning and Explore composition | Agents moving from exploration to an owner-approved plan | `.openspec-kit/standards/planning-and-exploration.md` — `UPDATE` | Create a clear Explore → Research/Decision → recommendation → owner approval → plan → preservation path; remove duplicate evidence method only | Reader journey; approval behavior; links; semantic crosswalk |
| Evidence and consequential decisions | Agents developing evidence-backed recommendations | `.openspec-kit/standards/research-and-decisions.md` — `UPDATE` | Organize one decision method; reference Change Boundaries; exclude confirmation and lifecycle authority | Alternative/source cases; no-authority checks; duplicate-method check |
| Shared review | Presiding and Stage 1 reviewers | `.openspec-kit/standards/review-and-response.md` — bounded `UPDATE` | Add Item 5 assessment and route through existing response classes; repair only directly affected nesting | Review fixtures; routing and review-regression checks |
| Lifecycle consumers | Roadmap Develop, Initiate, Update, Plan Review, Execute, Change Review agents | Six `.agents/skills/osgk-*/SKILL.md` files — `ASSESS ALL`, update demonstrated gaps only | Retain local trigger/action/consequence/route/stop and canonical links; otherwise `NONE` with evidence | Behavioral fixtures; no-copy/reference checks |
| Documentation and Manage Documentation | Documentation producers and assessors | Existing standard and skill — `NONE` unless implementation exposes a direct defect | Use current method; add no second method | Producer evaluation and unchanged-contract checks |
| Human guides, indexes, maps, locators | Maintainers and installed users navigating changed owners | `.openspec-kit/README.md`, `.openspec-kit/docs/documentation-management.md`, `docs/README.md`, both documentation maps, governance-qualification rules and generated outputs — `ASSESS` | Change only stale moved anchors, owners, routes, or entry points | Link/fragment, generation, synchronization, and distribution checks |
| Managed kernel and distribution | Installed projects consuming Kit behavior | Managed `AGENTS.md` block, distributable source/generated payloads, `.openspec-kit/distribution.txt` — `ASSESS` | Synchronize only when changed canonical content requires it; no new authority | Managed-source equality and distribution-boundary checks |
| Accepted specifications | Maintainers relying on archived behavior contracts | Seven schema-reported delta paths — `UPDATE`; `change-update` and `evidence-driven-exploration` — `NONE` | Archive only actual behavior changes; relocation and already accepted Update behavior are not deltas | Direct applicability, temporary archive comparison where useful, strict validation |
| Historical records and unrelated docs | Historical readers and unrelated workflows | Existing archives and unrelated documentation — `NONE` | Preserve unless a live navigation dependency must be repaired | Scoped diff and link checks |

Every non-`NONE` action above maps to an implementation task. Producer evaluation covers each materially revised artifact in its actual reader journey. The likely route-heavy rewrite qualifies for a bounded conditional Fresh Reader after stabilization, but reader dispatch is not an Item 5 gate or behavioral proof.

## Regression and Acceptance Approach

Execution first records the exact pre-change commands and results for all focused tests named by affected standards and skills, the complete source suite, strict validation, generated/synchronized outputs, links/fragments, and distribution. Historical counts are not accepted as the baseline.

After implementation, each new failure is compared with that frozen result and its protected contract. The implementation is fixed when behavior regressed. A test may change only after its original behavioral claim is identified and preserved elsewhere or the accepted Item 5 plan and delta intentionally change it. Unrelated pre-existing failures require baseline proof; unexplained new failures block.

The core outcome is proved separately from organization with two stable claims:

1. Before asking for approval, a substantial proposal shows a credible simpler approach when that approach can still deliver the complete outcome with all necessary work and safeguards.
2. Supporting work remains tied to the roadmap or standalone objective that requires it, even when scheduled as another item or change. It becomes its own outcome only when it provides useful value now and the owner approves that decision. A series of fixes returns through the existing review route when their combined effect would change the approved plan.

After Change Review establishes technical stability, the owner receives one consolidated walkthrough. It begins with the three ordinary-language rules above, then shows which standard owns each rule, where each lifecycle skill applies it, what moved and why, the semantic crosswalk, and regression results and limitations. The owner must not have to translate internal terminology to understand or decide the result. The walkthrough requests Human Acceptance 1 and Human Acceptance 2 together but records them separately and infers neither.

## Risks / Trade-offs

- **Standards reorganization can silently lose meaning** → Freeze the admitted semantic map, require concrete move/consolidation records, direct accepted-spec applicability, and block semantic orphans.
- **The plan can become a new anti-complexity framework** → Keep the complete rule in Change Boundaries, use existing lifecycle routes and ordinary fixtures, and add none of the prohibited machinery; Plan Review applies the simpler-complete check to this plan too.
- **Short lifecycle instructions can become too vague to execute** → Preserve each instruction's trigger, action, consequence, route, and stop; apply producer evaluation and conditional Fresh Reader to the complete journey.
- **Broad tests can encode old prose instead of behavior** → Identify each failing test's protected claim before editing assertions and prefer relationship or behavior checks over exact text.
- **Delta breadth may mirror documentation breadth** → Keep only the seven requirements that change observable workflow behavior, narrow them to their new obligations, and verify archive applicability directly; use no delta for relocation or already accepted behavior.
- **Current unrelated branch state can contaminate evidence or commits** → Stage and commit only the change directory and the selected roadmap file; preserve `dist/osgk-release.tar.gz` and unrelated improvement paths.

## Migration Plan

1. Freeze pre-change behavior, accepted requirements/scenarios, affected anchors, and the semantic disposition map.
2. Revise Change Boundaries first, then Planning and Exploration plus Research and Decisions, then Roadmaps and Review, then demonstrated lifecycle consumers and navigation.
3. Update focused behavior fixtures and exact accepted deltas alongside the behavior they protect.
4. Run semantic, focused, full-suite, generation, synchronization, link, distribution, and strict OpenSpec checks; apply producer evaluation and the conditional Fresh Reader decision.
5. Record actual delivery and proof in `evidence.md` for Change Review.

Before acceptance, rollback is ordinary Git restoration to the stable reviewed-plan base. After acceptance and archive, correction requires a new governed change.
