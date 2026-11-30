# Planning lead and idea orchestration (draft)

> Superseded by `docs/roadmap-as-idea.md` (2026-10-22). Kept for its reasoning.

Status: draft (agent), 2026-10-22, from the owner's direction in conversation.
For review before any change to `framework.md`. Replaces the roadmap frame in
`docs/roadmap-model.md`; basis for D9 and D12.

## 1. In one paragraph

Planning is a conversation that can branch: one request may become one idea,
two ideas, or a big idea with parts in sequence. A **planning lead** holds
that conversation. It analyses how ideas relate (match, overlap, merge,
split, combine under a parent, fold into an existing idea, distinct),
recommends a sequence of planning steps, and, once the owner agrees, guides
the owner through them by starting the **idea workflow** for each idea in
turn. It reassesses the relationships every time an idea's objective or
meaning is approved. Only approved planning decisions are recorded; the
lead's working state is kept in its own notes in the Pi session.

## 2. Chart

Rendered: [planning-lead-chart.png](planning-lead-chart.png). Solid arrows
are the normal path; dashed arrows are corrections; the dotted link is the
lead's private notes.

```mermaid
flowchart TD
  R["governance.routing<br/>mode · underway change or planning?"]
  M(["other modes"])
  L["planning.lead<br/>D1 how do the ideas relate?<br/>D2 sequence and next step<br/>D3 update parent now, or continue?"]
  N[("lead notes<br/>Pi session · working state, not evidence")]
  F(["fresh planning.lead session<br/>(distinct idea)"])
  X(["parked / stop"])

  subgraph IW["Idea workflow · one idea at a time"]
    direction TB
    I["idea.intent<br/>objective"]
    RS["idea.research ⇄ research.execute"]
    P["change.propose<br/>meaning · one change or several ideas?"]
    I ~~~ RS
    RS -- "research complete" --> P
    P -. "more research" .-> RS
    P -. "revise objective" .-> I
  end

  subgraph DL["Delivery · one idea per session"]
    direction TB
    W["change.write"]
    D["plan review → execute →<br/>change review → complete"]
    W -- "plan written (fresh)" --> D
  end

  R -- "direct / operating / read-only" --> M
  R -- planning --> L
  R -- "underway change" --> D
  L <-.-> N
  L -- "next step: work on idea<br/>(at the action its records admit)" --> IW
  IW -- "objective approved ·<br/>meaning approved<br/>(reassess)" --> L
  L -- "graduate: one change" --> W
  DL -. "implications for parent" .-> L
  L -- "restructure: merge · split ·<br/>parent plan (owner approves)" --> L
  L -- "separate idea" --> F
  L -- "park / stop" --> X
```

## 3. Who does what

| Layer | Action | Work |
|---|---|---|
| Entry | `governance.routing` | Mode. For governed work: a change already underway goes to the action its records admit; anything at planning stage goes to the lead |
| Orchestration | `planning.lead` (new) | Relationships between ideas, the sequence of planning steps, guiding the owner through it, reassessing as ideas develop, the owner's choice when a change affects its parent |
| Idea workflow | `idea.intent`, `idea.research` / `research.execute`, `change.propose` | One idea's objective, research and meaning. No longer judge overlaps or roadmap relationships |
| Delivery | `change.write` … `change.complete` | One idea's change, one idea per session |

## 4. `planning.lead`

**Workflow:** Planning. **Profile:** planner (model and permissions: may
create and edit ideas; no code, no delivery).

**Purpose (draft):** Hold the planning conversation. Analyse how the request
and the ideas in play relate to each other and to existing ideas; recommend
a sequence of planning steps; once the owner agrees, guide them through it,
one step at a time. Each time an idea returns with an approved objective or
meaning, reassess the relationships and propose any new planning effect
(merge, split, new parent, changed order) before continuing. Keep your
working notes current; record decisions in the idea records, never only in
the notes.

**Entered from:** `governance.routing` (planning); `idea.intent` (objective
approved); `change.propose` (meaning approved); `change.write` and the Stage 2
reviews (implications for parent).

**Decisions:**

- **D1 How do the ideas relate?**
  - Options: match an existing idea / overlap one / merge / split /
    combine under a parent (new or existing) / fold into an existing idea /
    standalone / distinct (separate session).
  - Informed by: `planning.unique-meaning`, `routing.target`, and a new rule
    for grouping and sequencing ideas (replacing `roadmap.relationship` and
    `roadmap.sequencing`).
  - Owner stop: approve any change of structure.
  - Records, only when approved: the parent's plan; new or merged ideas;
    related targets.
- **D2 What sequence of planning steps, and what next?**
  - Recommend or update the sequence (e.g. "merge A into B; create parent P
    over B and C; refine C's objective"); once agreed, take the next step.
  - Owner stop: agree the sequence.
  - Records: nothing (kept in the lead's notes), except a disposition when an
    idea is parked or graduates.
- **D3 Update the parent and siblings now, or continue with the current
  idea?** Only when entered with implications. Owner stop: choose, no
  default.

**Routes:** work on idea → `idea.intent` / `idea.research` / `change.propose`
(whichever the idea's records admit), or back to the current change after D3
"continue"; graduate → `change.write`; restructure → itself; separate idea →
`planning.lead`, fresh, passing that part of the request; park / stop → end.

**Why reassessment is reliable:** the instruction alone would fade in a long
conversation, so it is tied to fixed points. `idea.intent` and `change.propose`
route back to the lead when the objective or meaning is approved, and each
return prints the lead's brief afresh, with its notes.

**Not split into review and recommend:** both run together, in one session,
with the same profile and reading. If scanning existing ideas becomes heavy,
a returning subtask can list candidate matches for the lead to judge.

## 5. The lead's notes

- Working state for the lead itself: the agreed sequence and the current
  step, connections it is watching, why it recommended what it did, what the
  owner rejected, the owner's preferences, open questions.
- Kept in the **Pi session record**: a small extension tool (`lead_notes`)
  replaces the notes, stored with `pi.appendEntry()` (durable, not sent to
  the model). The transition command attaches the latest notes on the current
  branch to every lead brief, so they survive compaction.
- **Not evidence.** Routing and other actions never read them. A decision
  counts only once it is in the idea records; if notes and records disagree,
  the records win.
- Resuming the session keeps the notes. A new session starts the lead from
  the records (parent plan, related ideas), which hold every decision.

## 6. Parent ideas instead of roadmaps

- A parent is an ordinary idea whose meaning is several ideas. Its meaning
  entry gains a **plan** section, written when the owner approves the
  structure: the child ideas, their order and why, and the strategy,
  principles and boundaries that apply across them.
- From nine roadmaps (osgk, dagster-etl), the content unique to a bundle is:
  a collective objective and done condition (not the last item's outcome);
  cross-item principles and rules; boundaries for the whole; shared baseline
  evidence; sequencing rationale, including soft dependencies and owner
  priority; rejected paths; revision triggers; open strategic decisions. Item
  detail and status snapshots do not belong there.
- The parent lives on the `ideas` branch and never moves. Each child names
  its parent in its intent entry. Status is derived from the children.
- Each child's planning brief includes its parent's plan, so the parent's
  principles and boundaries bind it.
- Two unrelated ideas need no parent: the lead proposes a separate session.

## 7. Implications for the parent during a change

The owner can always work on the one idea or change they choose.

1. A correction to a child's meaning or plan (`change.write`, Stage 2
   reviews) that affects its parent records a **parent implications** section
   in the child's correction entry, and goes to the lead, same session.
2. The lead asks (D3): update the parent and siblings now, or continue with
   the current idea? No default.
3. Continue: back to the child. Update now: the lead revises the parent's
   plan (naming the implications it absorbs), then back to the child.
4. Implications not yet absorbed by a revised parent plan appear when the
   lead next reads the parent, and in the planning brief of any sibling they
   name.

Children only write to their own records; the parent's plan changes only
through the lead, with the owner's approval.

## 8. What changes for today's overlap and roadmap decisions

| Today | Where | After |
|---|---|---|
| D2 Target? (overlaps) | `governance.routing` | Moves to the lead (D1). Routing keeps "underway change or planning?" |
| D3 Entry action? | `governance.routing` | Kept for underway changes; the lead applies the same rule for ideas |
| D2 Roadmap relationship? | `idea.intent` | Moves to the lead (D1) |
| D3 overlap check, and its re-route to routing | `idea.intent` | Removed; "pursue now" and "park" become one route, **objective approved** → lead |
| D4 Pursue now or park? | `idea.intent` | Moves to the lead (D2) |
| D3 Change or roadmap? | `change.propose` | Kept, reworded: **one change, or several ideas?** |
| D5 Roadmap relationship?, D6 fold into an existing target?, D8 create now or park? | `change.propose` | Move to the lead (D1, D2). "New change", "new roadmap", "park" and "existing target" become one route, **meaning approved** → lead |
| `roadmap.write` | (not yet an action) | Dropped |

## 9. Walkthrough

1. "Make the donor app multi-tenant." Routing → lead.
2. Lead D1: standalone, new idea `multi-tenant`. D2: objective first →
   `idea.intent`.
3. Objective approved → lead reassesses: still standalone. D2: research →
   meaning.
4. `change.propose`: several ideas. Meaning approved → lead.
5. Lead D1: becomes a parent of four ideas; the owner approves the plan.
   D2: sequence "confirm the four objectives, then plan `tenant-data-model`".
   The owner agrees; the lead guides each step, then graduates
   `tenant-data-model` to `change.write`; delivery runs in its own session.
6. Next child, and so on. While refining `tenant-signin`'s objective, the
   lead notices it overlaps an older idea `sso-login`; it proposes folding
   `sso-login` in. The owner agrees.
7. During `tenant-isolation`'s plan review, separate databases turn out to be
   needed: parent implications recorded → lead D3 → the owner continues. The
   lead picks it up when it next reads `multi-tenant`.

## 10. Changes to make later (not yet applied)

| Where | Change |
|---|---|
| `governance.routing` | D2/D3 reduce to "underway change or planning?"; route "planning" → `planning.lead` |
| `planning.lead` | new action, section 4 |
| `idea.intent` | drop D2, D3, D4 and the re-route; one route "objective approved" → lead |
| `change.propose` | D3 reworded; drop D5, D6, D8; one route "meaning approved" → lead; "more research" and "revise objective" stay |
| `change.write`, Stage 2 reviews | route "implications for parent" → lead |
| Templates | meaning: plan section; correction entries: parent implications section |
| Rules | new draft rule for grouping and sequencing ideas; retire `roadmap.relationship` and `roadmap.sequencing` into it |
| Pi extension | `lead_notes` tool; the transition command attaches notes to the lead's brief |
| Routing draft, §3.10, D9, D12 | match this note |

## 11. Open questions

1. Should the lead also be consulted after research, or only after objective
   and meaning?
2. Should "implications for parent" bring the lead into a fresh delivery
   session, or should delivery only record them for the next planning
   session?
3. Name and wording of the grouping and sequencing rule, from the kit's
   `roadmaps.md`.
