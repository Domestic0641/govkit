# Roadmap model (draft)

> Superseded by `docs/roadmap-as-idea.md` (2026-10-22). Kept for its reasoning.

Status: draft (agent), 2026-10-22, from the owner's direction in conversation.
For review before any change to `framework.md`. Basis for upcoming task D9.

## 1. The shape

A roadmap is a thin layer over ideas.

- **Every roadmap item is an idea.** Its objective, research and meaning live
  in its own planning record, like any other target.
- **The roadmap is itself a target** (an idea id) that holds only what belongs
  to the bundle as a whole:
  - its objective: why these items belong together, and what the bundle
    achieves;
  - the item ids, in sequence, with dependencies and the reason for each;
  - strategy and constraints that cross items, which every item must respect;
  - research about the whole (ordering, shared risks). Research about one
    item lives in that item's record.
- **Status is derived, never written in the roadmap.** Whether an item is
  planned, in a change or done comes from the item's record and its line in
  the ideas catalogue. "Reconcile completion once" becomes a check, not a
  write.

## 2. Who owns what

| Fact | Owner | Read by |
|---|---|---|
| An item's objective, research, meaning, plan | the item's records | the roadmap (summary only, derived) |
| Membership, order, dependencies | the roadmap | routing, the item (its relationship) |
| Strategy and cross-item constraints | the roadmap | each item's planning, as a constraint |
| Where each target lives and its state | the ideas catalogue | routing |
| An item's *proposed* relationship ("should join `x`") | the item's intent entry (D2) | the roadmap's next planning |

Membership has one owner, the roadmap. An idea never declares itself a
member; it can only propose joining.

## 3. Targets stay stable

- A target's identity is its idea id. Idea, change or roadmap is its kind;
  parked, held, in a change, done or archived is its state. Neither changes
  the id.
- The ideas catalogue lists every target with its current destination and,
  for roadmap items, "item of `<roadmap>`". A roadmap's line lists its item
  ids.
- An OpenSpec change and a roadmap are named by their idea id.
- A split creates new targets. So does seeding (section 4). An action may
  create other targets; it may not work on them outside its frame (section 5).

## 4. Creating the items: seeding

When the roadmap's meaning is approved (the item list with a one-line outcome
each, the order and dependencies, the strategy), the roadmap's route runs a
helper that, for each item:

- creates the idea id and its line in the ideas catalogue;
- writes a seeded entry in its planning record: the one-line outcome,
  "item n of `<roadmap>`", its dependencies, and the roadmap approval it
  came from;

and writes the roadmap entry: the ordered ids, dependencies and strategy.

The seed is not an approved objective. Each item's objective is confirmed by
`idea.intent`, either in its own chain or in a roadmap session (section 5).

## 5. The roadmap frame

A session framed on a roadmap target may work on the roadmap's member items,
one after another, at planning level.

- **Scope:** the roadmap plus the items it lists when the session starts.
  Anything else (a new idea, another roadmap's item) needs
  `governance.routing`.
- **Allowed:** planning actions only: define or revise an item's objective
  (`idea.intent`), research, meaning (`change.propose`), the plan of a change
  not yet executed (`change.write`), and the roadmap's own order,
  dependencies and strategy.
- **Not allowed:** executing, reviewing and completing a change. These run in
  the item's own chain, one target per session.
- **How each item is worked:** the roadmap session decides per item, as the
  research planner does: in the same context for small steps (e.g. confirming
  seeded objectives one after another), or in a fresh session framed on that
  item, which returns its drafts.
- **Writes:** every entry goes into the item's own record, attributed to the
  action, with the roadmap session in its header.
- **Owner approval:** may be batched ("approve all four objectives, or change
  any"). Each item's entry cites the same approval message, so each record
  stands alone.
- **Enforcement:** the transition command refuses a command for a target that
  is not a member, or an action that is not planning-level.

Because routing reads each item's own records, an item updated from a roadmap
session resumes correctly in its own chain later.

## 6. Walkthrough

Big idea: "make the donor app multi-tenant".

1. **Routing.** No matching target. New target `multi-tenant`; fresh session,
   frame governed + `multi-tenant` + `idea.intent`.
2. **Objective** (`idea.intent`). The owner approves the objective and what
   counts as done. Roadmap relationship: none.
3. **Research** (`idea.research`, `research.execute`). Current storage,
   sign-in, hosting options. The assessment shows it is too big for one change.
4. **Meaning** (`change.propose`). The planner recommends a roadmap: its
   objective and strategy ("separate data first; nothing user-facing until
   isolation is tested"), and the items in order with dependencies:
   1. `tenant-data-model`: every record belongs to an organisation.
   2. `tenant-isolation`: queries cannot cross organisations; tests prove it.
      Needs 1.
   3. `tenant-signin`: users sign in to their organisation. Needs 2.
   4. `tenant-admin`: organisations are created and managed. Needs 3.

   The owner reorders or merges as needed and approves once.
5. **Roadmap** (`roadmap.write`). `multi-tenant` becomes a roadmap (same id).
   Its planning record moves into the roadmap; the catalogue points to it.
   Seeding creates the four ideas. Still in this roadmap session, the agent
   presents the four seeded objectives together; the owner approves them in
   one message, and each item gets its intent entry.
6. **First item.** Routing for `multi-tenant` (or "next on multi-tenant")
   finds item 1 eligible. Fresh session: governed + `tenant-data-model` +
   `idea.research` (its objective is already approved). Its own chain runs
   through research (often "no research"), meaning, plan, review, execution,
   change review and completion.
7. **Item 1 done.** Its change is archived; its catalogue line says done. The
   roadmap derives "item 2 eligible". Nothing is written to the roadmap.
8. **Next items**, just in time. Item 2's planning uses what item 1 actually
   built.
9. **Strategy change.** Item 2's research shows separate databases are
   needed. Item 2 cannot change the roadmap; it stops and tells the owner.
   A roadmap session on `multi-tenant` revises the strategy and, in the same
   session, updates the objectives and meanings of the affected items not yet
   executed (2, 3, 4). Item 2's own chain then resumes from its updated
   records.

Owner touchpoints: one objective approval and one meaning approval for the
roadmap; one batched approval of the item objectives; then per item, its plan
approval and its change review.

## 7. Joining and leaving a roadmap

- **An existing idea should join a roadmap**, or changes its strategy: the
  idea's D2 records the proposed relationship. The idea is not moved into the
  roadmap's chain (the target would change). It continues, or waits, by the
  owner's choice:
  - if it can proceed independently, it continues; its change waits only if
    the roadmap later makes it depend on another item;
  - if it cannot, it ends with "held for roadmap": a disposition entry naming
    the roadmap, and the catalogue shows it as held.

  The agent offers the roadmap work as a separate chain. A roadmap session
  then adds the idea to the sequence (or declines it, and the idea is parked
  or withdrawn with the reason). Once listed, routing for the idea sees it as
  "item of" and resumes it from its evidence.
- **This idea is itself a new roadmap**: same target, so it stays in its
  chain through `change.propose`'s "new roadmap" route (section 6, steps 4-5).
- **An item leaves a roadmap**: a roadmap session removes it from the
  sequence and records why; the idea continues on its own or is parked.

## 8. What would change

| Where | Change |
|---|---|
| `framework.md`, rules | Rewrite `roadmap.relationship` (membership owned by the roadmap; an idea only proposes joining; the D2 criteria from conversation; held-for-roadmap) and `roadmap.sequencing` (dependencies gate an item's change; status derived; strategy changes list affected items). Both stay `draft`. |
| `framework.md`, `idea.intent` | D2 options: item of `<roadmap>` / should join `<roadmap>` / changes `<roadmap>`'s strategy / none; Criteria "apply `roadmap.relationship`". New end route "held for roadmap". Start from a seeded entry when one exists. |
| `framework.md`, roadmap actions | `roadmap.write`: write the roadmap entry and seed the items. A roadmap session action (name to choose) for planning across member items, per section 5. |
| `framework.md`, information | Planning record: seeded entry. Roadmap: objective, sequence and dependencies, strategy; no item detail and no status. Ideas catalogue line: destination, state, "item of". |
| Templates | `planning-record/seeded.md`; intent template D2 options; disposition "held for `<roadmap>`"; roadmap entry template. |
| Helpers | Seeding (creates ideas and catalogue lines). Move helper (D10) names changes and roadmaps by idea id. |
| Transition command | Roadmap frame scope check (members, planning actions only). |
| Routing draft | A roadmap item is eligible when its dependencies are done; a held idea is admitted again once a roadmap lists it; "next on `<roadmap>`" picks the first eligible item. |
| Provenance | Re-check the rows from the kit's `roadmaps.md` against this model (the kit's roadmap carries item detail; this one does not). |

## 9. Open questions

1. Name of the roadmap session action, and whether it is one action or the
   existing planning actions run under a roadmap frame.
2. Can a roadmap session start an item's chain itself (hand off to a fresh
   session at `idea.research` or later), or does the owner always start items
   through routing?
3. Nested roadmaps: can an item be a roadmap? Suggest no until needed.
4. Parallel items: two items with no dependency between them could run at the
   same time; does `planning.unique-meaning`'s overlap check need anything
   more for siblings?
