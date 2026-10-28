# Framework history

The dated paragraphs that stood at the top of `framework.md` until 2026-10-27, moved here verbatim
(owner, 2026-10-27: internal notes and decision dates belong in working records, not in the framework).
They record how the framework reached its shape; several are superseded by later decisions
(the park routes, `review.plan.dispose`, the re-entry start step). The current decisions are in the
`STATUS.md` decision log and `docs/mapping-brief.md`.

The owner's action framework, imported from `action framework.xlsx` (2026-10-20).
Cell text is the owner's, verbatim, except: action ids in the text are made
consistent; the sheet's initiate.plan was split into propose and write
(owner, 2026-10-20); "Next action" and "Re-route if" become routes; "Entry
from" is derived from the routes into each action.

2026-10-20, per docs/infrastructure-requirements.md (3.3, 3.9, 3.10): the
shared ideas stage (`idea.intent`, `idea.research`, `research.worker`,
`change.propose`; parking is an end route, not an action) replaces the Change Initiate actions, and
`initiate.write` became `change.write`. "Required reading" and "Repo
effects" became "Information" on each route: what that route writes (committed at
the transition by the target's command) or passes on, which pick items from the Information catalogue (category: artifact, record or
payload); "Repo prerequisites" and route "Hands" were dropped; the owner's
earlier text for those two fields is kept verbatim in "Earlier text".

2026-10-22 (owner): the ideas stage is the Planning workflow, a repeatable planning process that later actions route back to. Its records (the planning record, renamed from idea record, and the research record) live on the `ideas` branch and never move: when the idea becomes a change, or a roadmap's sequence item becomes a change, the idea records "became: <change>" and the change links back to the idea (owner, 2026-10-22; docs/roadmap-as-idea.md); see docs/infrastructure-requirements.md 3.7. Feedback goes back as far as it reaches: objective to idea.intent, more research to idea.research, meaning to change.propose, plan only to the plan writer.

2026-10-24 (owner): the framework takes the shape of `schema/action-schema.md`: the procedure is the core of an action (observe, judge, act and delegate steps with labels), decisions are judge steps with Options, Records are the action's required output committed by every terminal route, Context and Profile are the action's own settings, and `git log` is the routing log. The routing layer (governance.routing, feedback.routing) is a separate schema and graph and is no longer here; routes to it remain as edges. Every action has a default `blocked` route to the routing layer (schema §6). Converted mechanically by bin/convert-framework.mjs from the decisions shape: step text is the earlier question and criteria; Context "to settle" carries the earlier route Context transition text for the owner to replace.

2026-10-24 (owner): the planning record and research record are split like the change side: `idea` (artifact: intent, meaning, sequence) and `research` (artifact: plan, report) hold protected meaning and products; `idea-ledger` (record) holds findings, reviews, assessments and dispositions. Write mode `tick` marks an artifact whose body is protected and whose completion marks change (tasks, research questions): the one artifact part act steps mutate.

2026-10-24 (owner): related targets, and every step or route about merging, splitting or folding ideas into other targets, are removed from the actions and deferred to the routing layer; the framework now describes the pathway of a single idea. The rule `planning.unique-meaning` stays in the catalogue for that layer.

2026-10-25 (owner, resolving the planning ledger's conflicts; decision log in STATUS.md): every protected entry is developed in conversation, approved at a stop in the proposing action, written by an act step after the stop, and then reviewed as a written artifact against the approval; Stage 2 holds no owner approval. The approved meaning is written whole as the change's proposal and design at `change.propose`, which creates the change folder on the default branch; there is no meaning entry, and `change.write` writes only specs, tasks and drafted documentation. The effect envelope is part of the meaning; execution is approved separately at `review.plan.dispose` (execute now or hold). The intent carries the numbered definition of done and measures of success; the kit's evidence and documentation plan sections dissolve into the intent and the tasks. The sequence relationship is reviewed at every review; completion marks the item and asks the owner's acceptance in its one stop. The publication policy is set at install. Edits below carry this date; agent wording is draft for the owner to replace.

2026-10-25 (owner, after the planning pass 5a audit; decision log in STATUS.md): `idea.propose` is renamed `change.propose` (the name only; every occurrence in this file is renamed). A sequence item's status is derived, never written: not started (no change names the item), underway (a change's origin entry names it and it has no completion entry), delivered (that change has a completion entry), dropped (sequence content, changed only through `idea.propose-sequence`); `change.propose` and `change.complete` write nothing to the sequence entry, and a kit helper (`sequence-status`, docs/infrastructure-requirements.md 3.9) shows each sequence's items with their latest derived status and change, which the dependency check and `review.delivery.dispose`'s `sequence-realized` read. `owner.requests` carries the owner's wording: group every question or decision that can be asked at the same point; ask separately only when an earlier answer could change or reframe a later question, or when the owner asks to go step by step. `idea.propose-sequence`'s single change route writes a idea-ledger entry of a new kind, sequencing decision (no approval), and `idea › sequence` is a conditional record, written only when the work is a sequence. Edits carry this date and "after the 5a audit"; agent wording is draft.

2026-10-25 (owner, answering the planning for-owner sheet's Q1–Q9; decision log in STATUS.md): a planning action has no backward route of its own; a research result that puts the objective in question is recorded in the assessment, surfaces at `change.propose`, and reaches `idea.intent` through `review.meaning.dispose`, which routes every correction as far back as it reaches. `idea.research` gains a park route at its unproductive stop. `change.propose` creates the change folder only on "start now"; on park the disposition carries the approved meaning and nothing is written to a change folder. A terminal route commits the records whose producing step ran (conditional records). The experiment plan is split: meaning in the design, readiness work in the tasks. A report's outcome applies to answered reports only. Dispositions are parked, withdrawn, became, absorbed, realized; resumed is its own entry. Edits carry this date and "Q<n>"; agent wording is draft.

2026-10-25 (owner, escape routes; decision log in STATUS.md): `idea.intent` and `change.propose` each have an escape the owner triggers at the approval stop, before anything is written: route elsewhere (the objective, or the solution, overlaps substantially with an existing idea or target; the routing layer takes it) and, at `change.propose`, withdraw (the objective or its solutions are unwise or unjustified; a withdrawn disposition, no change folder). Review comes after the write and cannot prevent it; the escape can.

2026-10-26 (owner, review as part of every action; docs/review-design.md; decision log in STATUS.md): `Review` is a field on steps whose output is a Record or a mutation: criteria as claims against a named reference, `Isolation` (`none` or `by review.isolation`) and a line in the action's one `review` ledger entry. A terminal route needs every reviewed step logged pass or corrected; a finding is local when its remedy stays within the action's Records and is corrected there within recovery limits; otherwise it stays open and the default `findings` route (stated here once, like `blocked`, and like it targeting review.dispose) takes the action to review.dispose, the one Stage 2. review.worker is the one isolated reviewer. Every command pastes the open items addressed to its action, including inputs changed since its records were written; the agent starts at the step each item reaches (fidelity at the entry's writing step, substance at its first judge step) and confirms the rest. The eight review cards are retired; the realized question joins `change.complete`'s acceptance stop. Later the same day (owner): review is a step type (`review`: Of, Against, Ref, Produces; no Options, no Stop); the two independent gate reviews are their own actions, review.planning (with the execution approval) and review.delivery, each with `Isolation: by review.isolation` at the action level, while the producing actions keep self-check review steps that are never isolated; consecutive review steps run as one batch and an open line stops the procedure at the first non-review step after it, where the findings route leaves. Edits carry this date; agent wording is draft.

2026-10-27 (owner, reviewing the templates; decision log in STATUS.md; propagated by the distiller): no parked state and no resumption: the park routes and the "approve and park" options are gone, an action's terminal route commits its records and the owner returns to the idea when they choose, every action re-reads the idea's records on entry, and an idea's state is derived from its records (an idea with an intent and no change naming it is not started on); the disposition keeps withdrawn, became, absorbed and realized; Q3 of 2026-10-25 is closed as "no home" (no approved meaning is carried outside the change folder). Corrections name their reach with the one layer vocabulary: a correction is a review line and review.dispose's disposition names the layer (objective, research, sequence, meaning, plan, delivery); `re-scope` and `meaning reconfirmed` are not entry kinds. Entries are numbered within their ledger and headed by a front-matter block of `key: value` lines (preamble `record-header`). `planning-ledger` is renamed `idea-ledger` (every occurrence in this file). The intent carries the idea's current `summary`, declared as the fact `idea.summary` and read to find related targets and overlapping work at two layers (objective at idea.intent, solution at change.propose). The research assessment is `idea.research`'s review step, one line per question; the separate entry kind is retired. The change-ledger review's `subject` names the records reviewed. Rigor labels are Verification, Focused, Deep and Adversarial. `review.plan` is renamed `review.planning` and is a series of six judgments across the whole plan; `change.write` keeps the fidelity review. Edits carry this date; agent wording is draft.

## Earlier Notes moved out of `framework.md` (2026-10-27)

Moved verbatim by remediation R1+R5 (owner decision E, audit PA20). They recorded field texts that the schema has since retired (Approval, route Context transition, OpenSpec skill composed, Repo effects) and the agent's first-cut tags of 2026-10-22. Each block is headed by the action whose Notes held it.

**idea.intent**

Earlier Approval text (now owner decisions; approval is derived):
ALWAYS ask for approval to record the objective and following approval, WHETHER they want to continue with research, exploration and planning.

**idea.research**

Earlier Approval text (now owner decisions; approval is derived):
ONLY if the costs, or time commitment are significant

**research.execute**

Earlier Context transition text on the routes into this action: planner decides (D4)

**change.propose**

Earlier Approval text (now owner decisions; approval is derived):
ALWAYS confirm protected meaning, which type of target should be created (recommend either change or roadmap) and its name, and ask the user if they want to PARK the idea or create the new target.
IF planning.unique-meaning rule identifies a new  matching target not previously declined by the owner, then ASK if this idea should be routed to that existing roadmap or change.

OpenSpec skill composed (earlier field): openspec-explore

**change.write**

Earlier text:
Repo effects: Write openspec proposal, design and task ledger

Open questions:
- Repo prerequisites and required reading not yet set.

OpenSpec skill composed (earlier field): OpenSpec CLI: instructions, status, validate

**change.execute**

(Draft by the agent, 2026-10-22: step 1 of the delivery path. Decisions are a first cut; review one action at a time.)

OpenSpec skill composed (earlier field): OpenSpec CLI: instructions apply, status

**execute.worker**

OpenSpec skill composed (earlier field): OpenSpec CLI: instructions apply

Earlier Context transition text on the routes into this action: planner decides (D3)

**change.complete**

(Draft by the agent, 2026-10-22: step 1 of the delivery path. Decisions are a first cut; review one action at a time.)

OpenSpec skill composed (earlier field): OpenSpec CLI: archive
