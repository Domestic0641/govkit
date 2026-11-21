# Example D: the pattern for work handed on

This example fixes how the pattern is written into the rules and the cards. It is applied as it stands in group G4, for research. Group G6 applies it to execution, to the tasks of an execution and to the delivery review, by "The other pairs" below. The schema text of the pattern is in [`../schema-changes.md`](../schema-changes.md), section 5.

**F** is `openspec-kit2/framework.md`. Sentence numbers are those of `trace.mjs split <id>` at the base.

## The pattern

The owner set it on 2026-11-20 (`roadmaps/action-framework/owner-direction.md`, "The next phase"; roadmap item M3, "One pattern for work handed on"):

1. The calling action plans the work.
2. It hands the work to the action that does it, in the same context or in separate ones.
3. That action returns.
4. The caller assesses the result.

Nothing of it can be run in this change: its hand-ons are built by roadmap items Sb (research) and C5 (execution, tasks, the delivery review). So this change writes text that those items build from, and it must leave the four built actions running as they run today.

## Three readings this plan makes

Each is the planner's reading of the owner's direction. Plan Review checks them.

1. **"Leaves by a committed route."** The roadmap says that in every form each action "leaves by a committed route". An action with a `return` route commits nothing itself: a route of its caller commits its drafts (schema §1, the one commit invariant). This plan keeps that in both forms. What the separate form commits, the same-context form commits too, which is what item Sb's proof asks: "the same records and route commits as the separate form".
2. **The exception to "a worker never talks to the owner".** In the same context the session that does the work is the session the owner works in, so the sentence cannot hold as written. The reading: the session still talks with the owner as its planner, but the doing action gains no stop. A decision that only the owner can make goes back with the action's result, and the caller asks it at its own stop or takes the blocked route (schema §4, "Where a step may stop"). The owner's stops do not change.
3. **"A simple change."** A review in the same context is allowed only for a simple change. The reading: a change is simple when `review.isolation` gives it no isolated review, which is rigor Verification. A change above that rigor is executed apart from its planner session, so that the session that presides over its delivery review did not do the work. So the owner's decision of 2026-11-09 that execution never runs in the planner session is narrowed to the changes that are not simple, and it is not withdrawn. The owner's "same context" for execution is the worker doing the tasks in the executor's session, which holds for every change.

## The new rule

In the Rules catalogue of F, before `work.delegation`. `work.delegation` is the owner's own wording (`Status: owner`) and is not changed here.

```markdown
## work.handed-on · Work handed on

**Status:**
draft

**Applies:**
pasted

**Summary:**
Hand work to the action that does it and assess what comes back; run that action here or in fresh sessions, by the size of the work. Whichever you choose, the action starts through its command, writes its records and leaves by its route. Only a simple change is executed in its planner's session.

**Statement:**
**One pattern.** Work that one action hands to another follows one pattern, for research, for execution, for the tasks of an execution and for a review: the calling action plans the work; it hands the work to the action that does it; that action returns; and the caller assesses the result.

**Here or apart.** The action that does the work runs here, in the session that hands it on, or apart, in one or more fresh sessions. Here, it does all of the handed work. Apart, the caller may hand the whole, single units or groups to as many workers as it finds efficient. Choose by the size of the work (`work.delegation`): here when the work is small or the next steps depend on it; apart when its output would crowd this session's context, when a cheaper model is named for it, or when independent units can run at once. The execution of a change is the one exception: it runs in the planner's session only for a simple change, as the last paragraph says.

**The same in both.** In both forms the action starts through its command, writes its records and leaves by its route, and no owner stop changes. The command that hands the work on records the choice with its reason.

**A simple change in one session.** For a simple change the whole chain may run in one session: the reviewed plan, execution, its tasks and the delivery review. A change is simple when `review.isolation` gives it no isolated review. The review of a delivery by the session that executed it is not independent, and its entry says so. For any other change, execution runs in a session of its own and never in the target's planner session, so that the session that presides over the delivery review did not do the work.

**Kit source:**
Owner, 2026-11-20 (`roadmaps/action-framework/owner-direction.md`, "The next phase": one pattern for work that is handed on; a simple change in one session). Roadmap `action-framework`, item M3, "One pattern for work handed on". Written by change `adopt-outcome-cards`; schema §3 (`delegate`) and §6a (`either`). Untested when written: roadmap items Sb and C5 build the hand-ons and run them first. The reading of "a simple change" is this change's (design D7).
```

**Who cites it.** The step of a calling action that chooses where the work runs: `next-tasks` of `change.execute`, and `execute-now-or-hold` of `review.planning`, whose route `plan passed` leads to `change.execute`. `plan-questions` of `idea.research` does not cite it yet (below).

## The rules that change

### `sessions.context`

Paragraph 9, "Two contexts are fixed", becomes two paragraphs:

> **Handed-on work.** Where an action whose Context is `either` first runs is chosen when the work is handed on (`work.handed-on`). That choice is not a reset and needs none of the reasons above. When work comes back to such an action, the session that did it is resumed like any other.
>
> **Two contexts are fixed.** The execution of a change that is not simple (`work.handed-on`, "A simple change in one session") runs in a session of its own and never in the planner session. An isolated review is always fresh. Do not choose otherwise for either.

Rows, in `trace/table/rules.md`, section `sessions.context`:

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 9.1 | rule · shortened | "Runs in a session of its own and never in the planner session" stays for a change that is not simple. For a simple change the owner lets execution run in the planner's session. "When work comes back to it, that session is resumed like any other" is now in "Handed-on work", for every such action. | owner 2026-11-20 (`owner-direction.md`, "The next phase": a simple change in one session), which narrows the owner's decision of 2026-11-09 (`history/adopted-drafts/execute.mapping.md`, Q7, point 1) |
| 9.2–9.3 | rule · kept | | |

New text of the section: the first two sentences of "Handed-on work", and the words "of a change that is not simple (`work.handed-on`, "A simple change in one session")" (source: owner, 2026-11-20; design D7).

### `sessions.owner-questions`

One paragraph is added after "A worker's question becomes its caller's":

> **In the planner's own session.** When an action that does handed-on work runs in the target's planner session (`work.handed-on`, "Here or apart"), that session still talks with the owner as the planner. The action gains no stop: a decision that only the owner can make goes back with its result, and the calling action asks it at its own stop or takes the blocked route.

No base sentence of the rule changes. The paragraph is new text (source: owner, 2026-11-20; reading 2 above).

### Profile `worker`

Profiles are not shown on a card, but they must not contradict the pattern. The first sentence of the Definition, "Runs in a fresh session on one delegated packet, such as a research question; returns results to the planner and never talks with the owner.", becomes:

> Does work that another action hands on, such as a research question: in a fresh session on one packet, or in the session that hands the work on (`work.handed-on`). It returns its result to the action that handed the work on. In a session of its own it never talks with the owner.

Profiles have no table section. The change is listed under "Other text changed with the pattern" in `trace/table/rules.md`, with its source.

## The card: `research.execute`

The whole action as it goes into F. The Notes keep their first paragraph and gain the line that points to the original (task 11.2).

```markdown
## research.execute · Conduct research

**Workflow:**
Planning

**Purpose:**
Answer the research questions that `idea.research` hands over, each within its budget and stop condition, and draft a report entry for each, saying whether it was answered, stopped at the budget or blocked. Then return to `idea.research`, which assesses the reports and commits them. This action changes nothing and reframes nothing, and it has no stop: a decision that only the owner can make goes back with the report, as a blocked question.

**Context:**
either

**Profile:**
worker

**Procedure:**
1. observe `investigate` · Answer each question in the packet, within its budget and stop condition.
   - **An experiment.** Run an experiment only when the plan passed it through the gate and readiness, and only within the packet's limits. Before you run one, print `./osgk rule evidence.experiments`.
   - Ref: rules `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`, `evidence.least-elaborate-method`
   - Produces: `research` › report
   - Blocked if: the packet is missing, truncated or inconsistent (never reconstruct the question from context)
2. judge `what-is-established` · What is established, and how confidently?
   - **One report entry for each question.** Draft it under the report template, with its outcome: answered, stopped at the budget, or blocked.
   - **Beyond this session's permission.** When validating a claim would need access, people, data, systems, collection or effects outside this session's permission, stop at the external basis that can be established, report the question as blocked (what was tried, what is needed) with the local limitation unresolved, and never obtain the permission yourself.
   - **What to record.** Record what the planner needs to decide, not every search or note, sanitized.
   - Ref: rules `evidence.validate-relative-to-claim`; steps `investigate`
   - Produces: `research` › report

**Records:**

**Routes:**
- **return** → caller
  - Kind: return
  - Decided by:
    - `what-is-established`
  - Information:
    - drafts `research`: report entries with basis answered, one per question, each with its outcome: answered, stopped at the budget, or blocked (what was tried, what is needed)
    - drafts `follow-ups`: one follow-up for each thing noticed that belongs to another target, with its one-line summary, the primary target it suggests and the analysis note under the nine headings, with "not checked" where it cannot see the list; idea.research adds them with `osgk follow-up add`, as unconfirmed
```

The paragraph "**Session context.**" of the Notes becomes:

> **Session context.** `either`: `idea.research` chooses when it hands the questions over. Here, when the questions are small or the next steps depend on their answers. Apart, in fresh workers, when search output would crowd the planner's context or independent questions can run at once. A follow-up on the same question resumes the worker that did it, when its session is still open. A worker whose result was off track is replaced by a fresh one.

### The rows

In `trace/table/actions.md`, section `research.execute`.

**Head of the section.** Element trace: `history/adopted-drafts/planning.mapping.md`, section `research.execute`. Structural changes:

| Field | Change | Why | Source |
|---|---|---|---|
| Context | `fresh` becomes `either` | The pattern: the caller chooses where the action runs | owner 2026-11-20; schema §6a |
| `investigate`, Ref | `evidence.experiments` leaves | The rule is `fetched`; the step's line names it | design D3 |
| `what-is-established`, Ref | `owner.authority` leaves | The step states the one boundary of that rule which a research worker meets, and `research.sources-and-depth`, "Inputs, not authority", states the rest | placement model, question 4 |
| `what-is-established`, Ref | `sessions.owner-questions` leaves | The Purpose states the boundary for this action; the rest of the rule is for the session that brings a question to the owner | placement model, question 4; design D7 |
| Routes, `Blocked if`, `Produces` | none | | |

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| purpose 1 | card · shortened | "the research plan, or the part of it handed to this session" becomes "the research questions that `idea.research` hands over": in the same context no other session exists. | owner 2026-11-20 (`owner-direction.md`, "The next phase") |
| purpose 2 | card · shortened | "the planner, who commits the reports and judges whether the plan is answered" becomes "`idea.research`, which assesses the reports and commits them": the caller is an action, in either form. | The same |
| purpose 3 | card · shortened | "changes nothing and reframes nothing" stays. "Never talks to the owner" becomes "it has no stop: a decision that only the owner can make goes back with the report, as a blocked question", which holds in both forms. | The same; planning R1185, R1168 |
| investigate 1 | card · shortened | The opening line of the step. The list of what to inspect, when to use external research and when to stop is cut: `research.sources-and-depth`, "Inspect the real project first", "External research" and "Budget and stop", says it, and this card pastes that rule. | planning R1183 |
| investigate 2 | removed · repeats | `evidence.validate-relative-to-claim`, "Validate against the claim" and "External basis apart from local proof"; `evidence.exploratory-vs-confirmatory`, "Otherwise it is exploratory". The step cites both. | planning R1183 |
| investigate 3 | card · kept | | |
| what-is-established 1 | card · kept | | |
| what-is-established 2 | template | The parts of a report entry are the report template's heading "Answers", which this card now shows (schema §2, "Templates on a returning action's card"). The outcome values stay in the step. | planning R421b |
| what-is-established 3–4 | card · kept | | |

New text of the section: "Before you run one, print `./osgk rule evidence.experiments`." (the line that names the fetched rule; design D3).

## The built caller: `idea.research`

`idea.research` is built and must run as it does today, and `research.execute` has no command yet. So its card does not send the agent to that command.

- **The steps stay as group G1 leaves them.** `plan-questions` keeps its item "Where each question is answered", which already chooses by size. `conduct-here` and `delegate-research` stay.
- **`conduct-here` is marked.** Its row gains: `Mark: research.execute (Sb): the hand-on to research.execute in the same context replaces this step, which repeats that action's method.`
- **`plan-questions` is marked.** Its row for the item "Where each question is answered" gains: `Mark: research.execute (Sb): when the hand-on is built, this step cites work.handed-on and the item names the command.`
- **The Notes** gain one sentence in "Session context": "Under the pattern for work handed on, the research runs in `research.execute` in either form; until roadmap item Sb builds the hand-on in the same context, `conduct-here` is that form."

## The other pairs

Group G6 writes these by the same pattern. Each is a rule for the executor, not final text.

| Element | What changes |
|---|---|
| `change.execute`, Context | `same` becomes `either`: here only for a simple change, apart for any other. Its profile stays `executor` |
| `change.execute`, `next-tasks` | Cites `work.handed-on`. Its Options stay. The agent that hands work on decides whether and when; the plan's marks for a level of executor stay as text until item C5 tests the owner's open question ("Who decides delegation in execution") |
| `change.execute`, `do-here` | Stays, marked `Mark: execute.worker (C5)`: it repeats the worker's method |
| `execute.worker`, Context | `fresh` becomes `either` |
| `execute.worker`, Purpose and steps | Reworded as `research.execute` is: "this session" where it means a separate session, "never talks to the owner" and "returns to the orchestrator" are made to hold in both forms. "Never calls the CLI, never ticks a task" stays: the caller ticks, in either form |
| `review.planning`, `execute-now-or-hold` | Cites `work.handed-on`: the route `plan passed` runs `change.execute` here only for a simple change. For any other change it starts an executor apart |
| `review.delivery`, Context | Stays `same`. When the planner's session ran the execution, the route `tasks done` continues there |
| `review.delivery`, the review entry | The template `change-ledger/review.md`, heading "Isolation", gains the question whether the presiding session executed the delivery under review; if so, the entry says that the review was not independent |
| `review.isolation` | Gains one paragraph, "In the same context as the work": the review of a delivery by the session that executed it is allowed only where this rule gives no isolated review; where it gives one, the review steps run in `review.worker` as always |
| `review.worker` | Context stays `fresh`. Nothing of the pattern changes it |
| Profile `executor` | "In a session of its own, apart from the target's planner session" and "Its session is never the target's planner session" stay for a change that is not simple. For a simple change the Definition says that the planner's session may run the execution (owner, 2026-11-20) |
| The "Session context" paragraphs of the Notes | Rewritten for each action above, as for `research.execute` |

Each boundary sentence that the pattern changes gets a `shortened` row whose Trace names the owner's direction of 2026-11-20 and the earlier decision it changes, as the row for `sessions.context` 9.1 does.

## What the check confirms for this case

- The parser reads `Context: either`, and invariant 7 accepts `research.execute` as the action a `delegate` step invokes.
- The card of `research.execute` shows the report template, pastes the four rules its steps cite, and pastes neither `owner.authority` nor `sessions.owner-questions`.
- Every structural change of the action is listed in the head of its section; the check fails on one that is not.
- `check-actions` passes: the four built commands run as before, and the card of `idea.research` names no command that is not built.

## Permitted changes to this example at execution

Punctuation that the parser or the checker needs, and the position of the new rule in the catalogue. A change to the three readings, to the words of `work.handed-on`, to when execution may run in the planner's session, to what `research.execute` may do, or to which Refs leave its card returns to planning.
