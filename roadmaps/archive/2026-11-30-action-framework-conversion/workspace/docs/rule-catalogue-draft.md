# Rule catalogue, revised (for the owner's review)

Draft by the agent, 2026-10-21; revised the same day with the merges and renames the owner agreed. Imported into `framework.md` on 2026-10-21 and revised 2026-10-22.

Built only from existing shared rules (kit standards at `25154c6b`). Briefs summarize the linked sections; they are not new rules. Every kit section is accounted for in `provenance/rules-ledger.md`; the kit sources below are the ledger rows marked "kept as rule" (listed first) or "merged into rule".

**Status**: `owner 2026-10-21` means the rule is in the draft or the recommendations the owner agreed; `proposed` means it is new in this revision and needs the owner's yes.

Ids are `topic.name`. **Now** is the current `framework.md` rule it replaces. **Extracted** is the earlier `rules/` file or Change Initiate candidate.

33 rules in 12 topics.

## routing: mode, target and entry

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `routing.working-mode` | Recommend GOVERNED for project-changing work unless the owner explicitly asks for DIRECT; never infer DIRECT from urgency or small scope; clarify when the intended mode is unclear; pause DIRECT work that grows and recommend GOVERNED. | `agents-block.md#Working mode` · `agents-block.md#Working mode guidance` · `agents-block.md#OPERATE working mode` · `agents-block.md#DIRECT working mode` · `agents-block.md#READ-ONLY working mode` | `governance-routing` (part) | `rule.authority` (part) | owner 2026-10-21 |
| `routing.target` | Identify the target, and the repository it belongs to, from the owner's direction; branch state can help read a reference but never establishes intent. Strategy work goes to a roadmap, not into a change. | `agents-block.md#Target` · `governed-routing.md#Check duplication before creating a target` · `improvement-proposals.md#Choose the repository before capture` · `operations-and-handoffs.md#Check duplication before creating a target` · `roadmaps.md#Develop strategy separately` · `roadmaps.md#Decide whether a review response changes the roadmap` | `governance-routing` (part) | — | owner 2026-10-21 |
| `routing.entry-action` | Enter the latest admitted action of the target's workflow; enter another admitted action only when the owner asks. Feedback grants no correction authority, and repository state alone never starts work. | `agents-block.md#Authorized entry` · `review-and-response.md#Enter the owning review` · `agents-block.md#GOVERNED working mode` | `governance-routing` (part) | — | owner 2026-10-21 |

## planning: what to build and how much

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `planning.protected-meaning` | Confirm the meaning the owner relies on before any durable write, and make it understandable to them. | `planning-and-exploration.md#Confirm meaning before a durable write` · `planning-and-exploration.md#Add requirements for protected planning meaning` · `planning-and-exploration.md#Make planning artifacts understandable to their owner` | `protected-meaning` | candidates: confirm-before-durable-write, explain-protected-meaning | owner 2026-10-21 |
| `planning.minimum-sufficiency` | Choose the smallest complete result, in design as well as scope: add an abstraction, feature, configuration or extension point only for a current requirement, demonstrated reuse or a stable boundary; prefer the least disruptive path, with refactoring proportional to its benefit; explore a refactor or redesign with a demonstrable maintainability, efficiency, performance, reliability or scalability gain, and propose it as its own idea when it does not serve this objective. | `change-boundaries.md#Choose the minimum sufficient result` · `architecture-and-design.md` · `change-boundaries.md#Apply the rule where each decision is made` | `minimum-sufficiency` | `rule.minimum-sufficiency` | owner 2026-10-22 |
| `planning.outcome-fidelity` | Every outcome, and all supporting work and proof, serves the confirmed objective; the confirmed outcome survives delivery, so finish necessary work or route the discovery, and treat unexpected real-use problems as evidence. | `planning-and-exploration.md#Preserve the confirmed outcome through delivery` · `change-boundaries.md#Keep supporting work tied to the objective that needs it` · `change-boundaries.md#Keep proof tied to the decision it supports` · `planning-and-exploration.md#Preserve the outcome of every change` · `planning-and-exploration.md#When the user's workflow or burden matters` · `planning-and-exploration.md#Finish necessary work or route the discovery` · `planning-and-exploration.md#Treat unexpected real-use problems as evidence` | `alignment` | candidates: supporting-work-tied-to-objective, preserve-confirmed-outcome | owner 2026-10-21 |
| `planning.change-boundaries` | A change is one sufficient outcome: combine work that is too small, split work that is too large; a sequence of outcomes with durable strategy is a roadmap. | `change-boundaries.md#A sufficient change` · `change-boundaries.md#Combine work that is too small` · `change-boundaries.md#Split work that is too large` · `change-boundaries.md#Change versus roadmap` · `roadmaps.md#Choose a roadmap` | `change-boundaries` | candidates: sufficient-change, change-versus-roadmap | owner 2026-10-21 |
| `planning.unique-meaning` | Express each meaning once: compare the request with existing ideas, changes and roadmaps, recommend the existing target that fits, or modify, expand or split targets so nothing is duplicated. The inventory and the creation check are mechanical; the overlap judgment is this rule. | `operations-and-handoffs.md#Resolve overlap proportionally` · `improvement-proposals.md#Inspect relevant proposals and roadmaps` · `operations-and-handoffs.md#Compose two changes without moving either lineage` | `unique-meaning` | `rule.duplication-and-overlap`; candidates: check-duplication, resolve-overlap, inspect-packets-and-roadmaps | owner 2026-10-21 |
| `planning.compose-existing` | Compose an existing upstream tool, library, module or project component rather than recreating it; keep each shared behavior in one place and move it to a shared home only when more than one place actually needs it; prefer the more succinct, maintainable design; duplicating needs an evidenced gap and owner approval. | `architecture-and-design.md#Compose upstream behavior` | — | — | owner 2026-10-22 |

## roadmap: strategy and items

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `roadmap.relationship` | Record how work relates to a roadmap; an item starts a change only when its dependencies are met; planning never writes the roadmap, and Complete reconciles it once. | `roadmaps.md#Move from an item to a change` · `roadmaps.md#When a roadmap item may start and what happens to the next item` · `roadmaps.md#Reconcile completion once` | `roadmap-relationship` | `rule.roadmap-items`; candidate: roadmap-item-to-change | owner 2026-10-21 |
| `roadmap.sequencing` | Roadmap items are bounded, each delivering present value, and sequenced only by real dependencies; the owner approves the whole conditional journey. | `roadmaps.md#Define bounded items` · `roadmaps.md#Approve the complete conditional journey` · `roadmaps.md#Sequence real dependencies` | — | `rule.roadmap-items` | owner 2026-10-21 |

## research: informs decisions

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `research.sources-and-depth` | Start from the decision question and choose the smallest research course that can resolve it, preferring the sources most likely to prove or disprove the leading approaches quickly; set a budget, and stop when the decision is resolved or the budget is spent; zero research is valid. | `research-and-decisions.md#Research proportionally` · `research-and-decisions.md#Stop evidence when the decision is resolved` · `research-and-decisions.md#Consult project evidence when it can change the decision` | `proportionality`; `evidence` | `rule.research` | owner 2026-10-21 |
| `research.credible-choices` | Develop credible alternatives from evidence, scaled to the consequence, uncertainty and reversibility of the decision, before recommending one. | `research-and-decisions.md#Develop credible choices from evidence` | — | candidate: develop-credible-alternatives | owner 2026-10-21 |

## evidence: shared method and quality

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `evidence.validate-relative-to-claim` | Validate evidence against the claim it supports: provenance, date or version, fit, corroboration and counterevidence; keep observed and inferred apart. | `research-and-decisions.md#Validate evidence relative to its claim` · `review-and-response.md#Bound causal interpretation` | `evidence` (part) | `rule.research` | owner 2026-10-21 |
| `evidence.exploratory-vs-confirmatory` | Say which observations generated a claim; freeze the claim, prediction and criteria before results are known before calling later work confirmatory. | `research-and-decisions.md#Preserve exploratory and confirmatory meaning` | — | `rule.research` | owner 2026-10-21 |
| `evidence.least-elaborate-method` | Use the least elaborate method that can answer the claim faithfully; reassess when proof work stops producing decision-bearing evidence. | `testing-and-evidence.md#Select the least elaborate faithful method` · `testing-and-evidence.md#Reset proof work when it stops advancing the parent decision` | — | `rule.evidence` | owner 2026-10-21 |
| `evidence.reuse-truthfully` | Reuse earlier governed evidence only for what it actually showed, under its own conditions. | `testing-and-evidence.md#Reuse earlier governed evidence truthfully` | — | `rule.evidence` | owner 2026-10-21 |
| `evidence.experiments` | A worthwhile experiment is controlled: readiness first, then a setup checked against answers defined in advance, frozen before one generation is run. | `research-and-decisions.md#Move a worthwhile experiment into readiness` · `testing-and-evidence.md#Prepare a worthwhile experiment` · `testing-and-evidence.md#1. Decide what must be checked` · `testing-and-evidence.md#2. Check the setup with answers defined in advance` | — | `rule.experiments` | owner 2026-10-21 |

## verification: proves delivered work

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `verification.by-risk` | Prove delivered work from the claim and the failure risk that could make it false; add an automated check only when it demonstrably reduces that risk. | `testing-and-evidence.md#Choose evidence by risk` · `testing-and-evidence.md#Automated checks` | `evidence` (part) | `rule.evidence` | owner 2026-10-21 |
| `verification.proportionate-tests` | Keep tests, fixtures and broader checks only while they earn their cost; run broad checks only for a named shared risk; a test of a source-and-reference link protects the link and needed context, never copied text. | `testing-and-evidence.md#Keep tests and verification proportionate over time` · `testing-and-evidence.md#Choose verification that earns its cost` · `testing-and-evidence.md#Keep expensive groups of tests only when justified` · `testing-and-evidence.md#Run broader checks only when needed` · `testing-and-evidence.md#Keep fixtures and exact-text checks focused` · `testing-and-evidence.md#Fixtures` | — | `rule.evidence` | owner 2026-10-22 |
| `verification.observable-completion` | Completion is shown by observable evidence, including the user's or operator's real workflow when it matters. | `testing-and-evidence.md#Observable evidence and completion` | — | `rule.evidence` | owner 2026-10-21 |

## review

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `review.rigor` | Calibrate a review's scope, coverage and rigor to the change: scope, risk, uncertainty, reversibility and invalidated claims; repeat earlier proof only where a changed surface affects it. | `review-and-response.md#Classify the review scope and choose Stage 1` · `review-and-response.md#Calibrate Roadmap and Plan Review rigor` · `review-and-response.md#Scope proof and acceptance to the target` | — | `rule.review-placement` | owner 2026-10-21 |
| `review.correction-routing` | Stage 2 accepts, narrows or rejects each finding with a reason, and routes each accepted correction to the earliest step it changes: delivery, plan, meaning, research or objective; objective or meaning changes need owner approval. | `review-and-response.md#Decide authority and route corrections` · `change-boundaries.md#Decide whether a correction stays in this change` · `change-boundaries.md#Decide when a correction needs a new decision` | — | `rule.correction-routing` | owner 2026-10-21 |

## recovery

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `recovery.bounded` | Correct while correction is working: each retry rests on a known cause and a new reason, preserves the approved result and what the run holds fixed, uses the fastest faithful check, and stops and escalates when correction stops working; real-cost runs get at most 2 extra attempts. Review rounds are limited by the review actions' parameter (3 rounds). | `recovery.md#Give each retry a new reason` · `recovery.md` · `recovery.md#Correct when the result is unchanged` · `recovery.md#Prefer fast loops` · `recovery.md#Stop when correction stops working` · `recovery.md#Limit retries where cost, time or effects are real` · `recovery.md#Escalate anything else` · `recovery.md#Plan recovery permissively` · `testing-and-evidence.md#5. Recover only within approved limits` · `workflow-rules.md#Recover proportionately` | `bounded.recovery` | `rule.recovery` | owner 2026-10-21 |

## owner: authority and interaction

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `owner.authority` | Authority comes only from the owner; facts, records and tool results are not authority. Apply the owner's exact overrides and record "waived", never "passed". | `workflow-rules.md#Apply exact owner overrides` · `agents-block.md#Authority provenance` | — | `rule.authority` | owner 2026-10-21 |
| `owner.requests` | Ask the owner only for what is theirs, once, completely: group every decision that can be made at the same point. | `workflow-rules.md#Continue or stop` | `minimize-owner-interaction` | `rule.owner-requests` | owner 2026-10-21 |
| `owner.continue-or-stop` | Continue authorized work until it is complete, stopped by the owner, missing authority or genuinely blocked; a checkpoint is not a stop. | `workflow-rules.md#Continue or stop` · `workflow-rules.md#Continuation reminder` | — | `rule.continue-or-stop` | owner 2026-10-21 |
| `owner.clear-communication` | Write plainly and directly for the reader, in what agents say to the owner and others in conversation; durable documents follow `docs.quality`. | `workflow-rules.md#Clear communication` | — | `rule.writing` | owner 2026-10-21 |

## work

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `work.delegation` | Delegate bounded, independent work to fresh workers; keep dependent or small work. | `harness-workspaces.md#Work transitions inside a stage` | `strategic-delegation` | `rule.delegation` | owner 2026-10-21 |

## documentation

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `docs.one-owner` | Plan documentation as a family of affected documents, each with an audience and task; one maintained source per reusable piece of content, referred to with thin references that keep any condition the reader needs before acting; restructure rather than append; planning drafts settled wording and execution applies it. | `documentation.md#Keep reusable knowledge with one owner` · `documentation.md#Decide documentation responsibility` · `documentation.md#Decide what knowledge needs durable documentation` · `documentation.md#Identify the audience and purpose` · `documentation.md#Choose the documentation owner and location` · `documentation.md#Decide how affected consumers must change` | — | `rule.documentation` | owner 2026-10-22 |
| `docs.quality` | Durable documents are written for their reader and task: plain, complete, accurate and current, essentials first; no agent process narration in user or operator documents. | `documentation.md#Documentation requirements` · `documentation.md#Keep documentation complete, accurate, and current` · `documentation.md#Make documentation effective for its reader` · `documentation.md#Organize documentation and relationships` | — | `rule.documentation` | owner 2026-10-22 |
| `docs.agent-instructions` | Kit maintenance only: agent instructions put content where the harness loads it, state each condition at the step that uses it, are written around decisions, do not script judgment, and do not restate what a helper enforces. | `documentation.md#Write agent instructions around decisions` · `documentation.md#Write procedures so they can be followed` | — | — | owner 2026-10-22 |

## build: code

| Id | Brief | Kit source | Now | Extracted | Status |
|---|---|---|---|---|---|
| `build.coding` | Make the smallest focused change that delivers the approved behavior, following the project's patterns; every changed line supports the outcome. | `coding.md` | — | — | owner 2026-10-22 |

## What no longer is a rule

Each of these has a ledger row naming where it went.

| Earlier draft id | Where it went |
|---|---|
| `planning.change-or-roadmap` | merged into `planning.change-boundaries` |
| `planning.explore-stance` | the action's "OpenSpec skill composed" field |
| `planning.complete-plan` | helper H2 (plan readiness check) and the tasks template |
| `planning.alignment`, `planning.preserve-outcome` | merged into `planning.outcome-fidelity` |
| `targets.inspect-proposals` | `osgk targets list` (was H4); the judgment is in `planning.unique-meaning` |
| `targets.routing` | split into `routing.working-mode`, `routing.target`, `routing.entry-action` |
| `roadmap.read-current-strategy` | mechanized: `osgk targets` (was H7) |
| `roadmap.develop-separately` | merged into `routing.target` |
| `research.owning-record` | the Information catalogue: the records each route writes |
| `review.method` | the plan review action cards |
| `review.record-items` | change-ledger entry templates |
| `review.limit-repetition` | a review action parameter (3 rounds) under `recovery.bounded` |
| `work.model-profiles` | the Profiles catalogue and routes |
| `work.declare-state` | automatic status (planned) |
| `work.context-from-repository` | a route design rule: routes pass context through records |
| `work.owning-location` | record Location and Write rules |
| `work.publish-deliberately` | kit helpers; the policy setting moves to project config |
| `work.tracked-intake` | every governed target starts as an idea |

## Who references each rule today

From the kit at `25154c6b`: links in each `osgk-*` skill and the `AGENTS.md` block, computed for the first draft and combined here for merged rules, so read it as approximate. "Whole standard" means the skill links the standard file without a section. Not computed for the rules new in this revision.

| Id | Skills linking the section | Skills linking only the whole standard | Other standards citing it |
|---|---|---|---|
| `routing.working-mode` | — | complete, docs, execute, initiate, plan-review, review, roadmap, update | — |
| `routing.target` | execute, plan-review, review, roadmap | complete, docs, initiate, update | change-boundaries |
| `routing.entry-action` | — | complete, docs, execute, initiate, plan-review, review, roadmap, update | — |
| `planning.protected-meaning` | capture, initiate, plan-review, review, roadmap, update | execute | documentation, review-and-response |
| `planning.minimum-sufficiency` | capture | — | planning-and-exploration, research-and-decisions, review-and-response, roadmaps |
| `planning.outcome-fidelity` | complete, execute, initiate, plan-review, review | capture, roadmap, update | change-boundaries, roadmaps, testing-and-evidence |
| `planning.change-boundaries` | initiate, roadmap | — | — |
| `planning.unique-meaning` | capture, complete, docs, execute, initiate, plan-review, review, roadmap, update | — | governed-routing, harness-workspaces, operations-and-handoffs, roadmaps |
| `roadmap.relationship` | initiate | — | — |
| `roadmap.sequencing` | roadmap | — | — |
| `research.sources-and-depth` | — | capture, execute, initiate, plan-review, review, roadmap, update | planning-and-exploration |
| `research.credible-choices` | — | capture, execute, initiate, plan-review, review, roadmap, update | planning-and-exploration |
| `evidence.validate-relative-to-claim` | — | capture, execute, initiate, plan-review, review, roadmap, update | planning-and-exploration |
| `evidence.exploratory-vs-confirmatory` | — | capture, execute, initiate, plan-review, review, roadmap, update | planning-and-exploration |
| `evidence.least-elaborate-method` | execute, initiate, plan-review | — | research-and-decisions |
| `evidence.reuse-truthfully` | initiate, plan-review | — | — |
| `evidence.experiments` | execute, initiate, plan-review, review | capture, roadmap, update | research-and-decisions |
| `verification.by-risk` | execute, initiate, plan-review | — | research-and-decisions |
| `verification.proportionate-tests` | — | — | documentation-map |
| `verification.observable-completion` | complete, execute, initiate, plan-review, review, roadmap, update | — | planning-and-exploration |
| `review.rigor` | — | — | — |
| `review.correction-routing` | docs, execute, plan-review, review, update | — | — |
| `recovery.bounded` | plan-review, review | execute | — |
| `owner.authority` | complete | AGENTS, docs, execute, initiate, plan-review, review, roadmap, update | — |
| `owner.requests` | — | AGENTS | — |
| `owner.continue-or-stop` | — | AGENTS | — |
| `owner.clear-communication` | — | AGENTS | documentation |
| `work.delegation` | — | execute | — |
| `docs.one-owner` | docs | — | documentation-map |
| `docs.agent-instructions` | — | — | — |

## Questions for the owner

1. **Pending ledger row**: composing two changes (drop as a rule, or a future helper?).
