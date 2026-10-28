# Routing table: admission evidence (draft for the owner's review)

Draft by the agent, 2026-10-21; revised the same day after the owner's
direction: no state categories. Revised 2026-10-22 for the owner's entry list:
`idea.propose-sequence`, roadmaps as ideas, records that never move, the
validity rule and confirmation before work. For each action, list the repository evidence
that admits it; routing enters the **latest admitted action** in the target's
workflow. Nothing here is in `framework.md` yet.

Sources: the kit's Frame Decision Rules and Entry routes
(`openspec-governance-kit/.openspec-kit/templates/agents-block.md` and
`review-and-response.md#Enter the owning review`, at `25154c6b`), the routes
in `framework.md`, and `docs/infrastructure-requirements.md` (3.2, 3.9, 3.10).

## How routing works

1. **Working mode** (judgment, `routing.working-mode`). Only GOVERNED goes on.
2. **Target** (judgment over a mechanical inventory, `routing.target` and
   `planning.unique-meaning`): a new idea, or an existing idea, change or
   roadmap. An idea whose disposition is `became` or `absorbed` routes as the
   target it links to.
3. **Entry action** (mechanical): evaluate every action of that target's
   workflow against the evidence below and find the **latest one admitted**.
   The owner may ask for any other admitted action instead (for example,
   revising the objective). An action that is not admitted can't be entered;
   say which evidence is missing.
4. **Confirm before work** (owner, 2026-10-22): state the next action and its
   scope ("continue the research for idea X's objective?") and wait for the
   owner, unless the request explicitly named that action and target ("begin
   research for the objective of idea X").

Repository state alone never starts work (kit): routing runs only on an owner
request, and the evidence only decides where that request enters.

"Latest" follows workflow order, top to bottom in each table. Evidence is
read from what the records already hold: Current fields, entries in History
order, OpenSpec Status and Git. Nothing extra is stored.

### Validity rule

An entry counts as **valid** when it is approved (where it needs approval)
and newer than every entry it depends on:

| Entry | Depends on |
|---|---|
| research assessment `complete` (or "no research needed") | latest intent entry |
| single-or-sequence decision, and sequence entry | latest intent and research assessment |
| item meaning | latest sequence entry's version of that item (and intent, research) |
| single-change meaning | latest single-or-sequence decision |
| plan review | current plan commit and latest meaning |
| change review | current delivery commit |

A stale entry admits nothing; routing enters the action that rewrites it. This
one rule covers revised objectives, revised sequences and corrections routed
back from review without a separate row for each.

## Planning workflow (`ideas` branch, `ideas/<slug>/`; records never move)

| Order | Action | Admitted when (repository evidence) |
|---|---|---|
| 1 | `idea.intent` | New idea (creation check `clear`), **or** an open idea with no valid approved intent entry |
| 2 | `idea.research` | Valid intent, **and** no valid research assessment `complete` or "no research needed" (covers research not started and research planned but unfinished) |
| — | `research.execute` | Not an entry action: reached only from `idea.research`. Its drafts are uncommitted, so an interrupted round resumes at `idea.research` |
| 3 | `idea.propose-sequence` | Valid research, **and** no valid single-or-sequence decision |
| 4 | `change.propose` | **Single change:** valid "single change" decision and no valid meaning. **Sequence item:** an approved sequence with an item `not started` or `proposed`, whose dependencies are delivered, and no valid meaning for it. Also a parked idea (reconfirms the meaning) |
| — | (sequence waiting) | Approved sequence, no item admitted because dependencies are not met: nothing admitted; routing tells the owner which item waits for what |
| — | (roadmap done) | Every item `delivered` or `dropped`: nothing admitted |

Owner decisions folded in (2026-10-21, 2026-10-22):

- **Parked** ideas admit `change.propose`, which writes a resumed entry and
  reconfirms the meaning; its `revise objective` and `more research` routes
  go back as needed.
- **Withdrawn** ideas admit nothing. New work starts a new idea, which can
  cite the withdrawn one in its related targets entry.
- **Became** (a single change) admits nothing on the idea; route as the
  linked change. A roadmap idea stays open while items remain.
- **Several items admitted:** offer the earliest in sequence order; the owner
  may pick another admitted one.
- **Routed back from review:** handled by the validity rule. A correction
  that revises the intent, research or meaning makes the later entries stale.

## Change workflow (default branch, `openspec/changes/<name>/`)

"Plan commit" is the latest commit that changed the change's artifacts other
than `ledger.md`. "Delivery commit" is the latest commit on the change branch.

| Order | Action | Admitted when (repository evidence) |
|---|---|---|
| 1 | `change.write` | A valid meaning (single change, or a sequence item) whose disposition or sequence entry names this change, **and** the change does not exist yet or OpenSpec Status reports `isPlanningComplete: false`; **or** a plan-review finding routed to the plan writer with no later plan commit |
| 2 | `plan.review.stage1` | `isPlanningComplete: true` **and** no plan-review ledger entry names the current plan commit (so a plan changed after review is reviewed again) |
| 3 | `plan.review.stage2` | `isPlanningComplete: true` **and** Stage 1 finding entries name the current plan commit with no plan-review entry for it yet; **or** the owner gives feedback on the complete plan |
| 4 | `change.execute` | The latest plan-review entry names the current plan commit with Result `passed`, **and** `tasks.md` has open tasks (not started or part done) or a change-review finding routed to execute has no later fix |
| 5 | `change.review.stage1/2` | The latest plan review passed, all tasks are checked, and no change-review entry names the current delivery commit; **or** the owner gives feedback on completed delivery |
| 6 | `change.complete` | A change-review entry names the current delivery commit with Result `passed`, **and** every Human Acceptance label has an acceptance entry |
| — | (archived) | Nothing admitted: new work is a new idea |

The execute, review and complete actions were added as drafts on 2026-10-22;
their evidence may change as they are reviewed. Plan corrections go back to
`change.write`, which revises the plan in place, so there is no separate
change update action yet. The change review result is the ledger's
`change-review` entry.

## Roadmaps

There is no separate roadmap workflow (owner, 2026-10-22). A roadmap is an
idea with a sequence entry, so it routes through the planning workflow above;
each item becomes a change through `change.propose`. `roadmap.write` and roadmap
reviews are dropped.

## How to mechanize it

1. **One Admission field per action.** It lists the evidence as named facts
   with the value required, for example
   `idea.status = open` and `research.valid = yes`. This is
   schema because code reads it. The tool flags unknown fact names, generates
   the tables above from the fields, and shows the admitted actions on each
   workflow diagram. The kit's separate Entry routes table goes away.
2. **A small fixed set of facts**, each computed from the records:

   | Fact | Computed from |
   |---|---|
   | `idea.exists`, `idea.status` | planning record Current |
   | `idea.intent-valid` | planning record History |
   | `research.valid` | research assessment or "no research needed" after the latest intent entry |
   | `idea.scope-decision` | single change / sequence / none, and whether it is valid |
   | `sequence.items` | each item's status and dependencies, from the sequence entry |
   | `meaning.valid` | per single change or item: meaning entry newer than what it depends on |
   | `change.exists`, `change.planning-complete` | OpenSpec Status |
   | `change.plan-commit`, `change.delivery-commit` | Git log of the change |
   | `ledger.plan-review`, `ledger.stage1-findings`, `ledger.change-review` | ledger entries naming the current commit, and their Result |
   | `change.tasks-open` | `tasks.md` |
   | `change.acceptance-complete` | acceptance entries against Human Acceptance labels (H10) |

3. **One read-only helper, `osgk targets`** (replaces H4, H6 and H7; builds on
   `./osgk actions facts --fact target.catalog`):
   - `osgk targets list`: every active idea, change and sequence item with
     title and summary, for target choice and overlap.
   - `osgk targets show <id>`: the facts, the admitted actions, and the
     latest one.
4. **The same check guards entry.** Each action's procedure starts by running
   `osgk targets show` and refuses to start if it is not admitted, so routing
   and admission can't disagree. governance.routing D3 becomes a lookup, followed by the owner confirmation in step 4.

Build order: agree the evidence above, add the Admission field and generated
view to the tool, then build `osgk targets`.
