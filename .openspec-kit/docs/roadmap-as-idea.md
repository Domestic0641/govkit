# Roadmap as one idea (draft)

Status: draft (agent), 2026-10-22, from the owner's direction in conversation.
For review before any change to `framework.md`. Supersedes
`../../roadmaps/archive/2026-11-30-action-framework-conversion/workspace/docs/planning-lead.md` and `docs/roadmap-model.md`; basis for D9.

## 1. In one paragraph

A roadmap is one idea record, planned as a whole through the normal idea
workflow (objective, research, meaning). Its protected meaning recommends
how to deliver it: **one change**, or **a sequence of changes** in a stated
order. Each change points back to the same idea and names its slice. There
is no planning lead or orchestrator: the "what relates to what" and "what
next" decisions are made once, during planning, and recorded in the
approved meaning.

## 2. Chart

```mermaid
flowchart TD
  I["Idea record (the roadmap)<br/>objective · research · meaning"]
  P{"Protected meaning:<br/>delivery recommendation"}
  S["Single change"]
  A["Change A<br/>idea X, step 1 of 3"]
  B["Change B<br/>idea X, step 2 of 3"]
  C["Change C<br/>idea X, step 3 of 3"]
  I --> P
  P -- one --> S
  P -- sequence --> A --> B --> C
```

## 3. Rules

1. **One idea, many changes.** A change records the idea it draws from and
   its slice ("step 2 of 3: ..."). Several changes may draw from one idea.
2. **Order lives in the meaning.** The approved meaning states the sequence.
   The next change is the next unfinished step; nothing re-decides it.
3. **Changing the plan.** If a change shows the sequence is wrong, update the
   idea's protected meaning through the normal governed update path.
4. **Done.** The idea closes when every step is delivered or explicitly
   dropped (recorded in the meaning).
5. **Overlaps.** Related items are planned together inside one idea, so
   overlap checks between ideas stay as they are today; no new routing.
6. **Big steps.** If a step turns out to need its own planning, make it a
   new idea at that point. Not designed further now.

## 4. Default path

```
idea.intent → idea.research → idea.propose-sequence ─┬─ single change ───────────────→ change.propose
                                                     └─ sequence (owner approves) → change.propose (one item)
```

`idea.propose-sequence` always runs after research. It evaluates the
objective and research and decides:

- **Single change:** route straight to `change.propose`, with no owner stop
  there. No sequence is recorded.
- **Sequence:** give the full proposal of the roadmap: its intent and
  boundaries, and every item with its result, scope, key research findings,
  decisions and open questions. Owner stop: approve the sequence, then pick
  the item to start. `change.propose` then runs for that item only.

Starting a later roadmap item routes straight to `change.propose` for that
item, reusing the roadmap's intent and research. It loops back to
`idea.research` only if the item needs new facts.

### Relationship check at every planning step

Each planning step (`idea.intent`, `idea.research`, `idea.propose-sequence`,
`change.propose`) checks how this idea relates to other ideas, roadmaps and
changes, because they may have changed since the last step. This extends the
existing related-targets check in `idea.intent` to every step.

- **What it looks at:** the related-targets list, plus anything new or
  changed since this idea's last check.
- **What it can find:** a match or overlap, something to absorb, a conflict,
  or a dependency (for example, another change has already delivered part
  of this).
- **What it does:** it recommends edits as owner decisions, either to this
  idea (scope, sequence, meaning) or a suggestion to absorb. It never edits
  another idea's record; a change to another idea goes through that idea's
  own governed path.
- **Nothing found:** it records "checked, no change" and carries on, with no
  owner stop.

## 5. Two levels of meaning

- **Roadmap level (approved at propose-sequence):** the overall intent and
  boundaries, plus the sequence with one or two lines per item (what it
  delivers and what it doesn't).
- **Item level (approved at propose, when that item starts):** the full
  protected meaning for that one item, checked against the roadmap level.
  The idea record holds one protected meaning entry per sequence item, each
  written when its item is proposed.
  Later items are proposed with what earlier items taught.

The sequence list in the roadmap's meaning is the tracker:

```
Sequence
1. Login page      – delivered (change 0012)
2. Password reset  – underway (change 0015)
3. SSO             – not started
```

Status edits (started, delivered, dropped) are bookkeeping. Changing what an
item is, or the order, is a governed update.

## 6. Absorbing existing ideas (deferred, see section 8)

1. The agent spots the alignment, at any stage, and suggests it. The owner
   agrees or declines.
2. A new roadmap idea is created. Its research cites the existing ideas'
   research and meanings as inputs. Nothing is copied or lost.
3. At propose-sequence and propose, conflicts between the old meanings are
   shown to the owner as decisions, not settled silently.
4. Once approved, the old ideas close as "absorbed into idea X". Their
   records stay unchanged.
5. A change already underway from an old idea continues as an item in the
   new sequence.

## 7. What this removes

- The planning lead role, its D1–D3 decisions and lead notes
  (`../../roadmaps/archive/2026-11-30-action-framework-conversion/workspace/docs/planning-lead.md`).
- The "every roadmap item is its own idea" layer (`docs/roadmap-model.md`).

## 8. Pencilled in, not built yet (owner, 2026-10-22)

The basic idea system includes roadmaps (sections 1-5) and the relationship
check at each step. These are deferred, as agreed directions only:

- **Absorbing existing ideas** (section 6) and **supersedes** (with a
  rationale), for merges and genuine replacements. It's stated at the top of
  the new objective and takes effect when that objective is approved; the
  old ideas are then marked "superseded by".
- **Split from:** narrow the original idea and start the new one in a fresh
  session; both records note the split.
- **Planning sequence entry:** add only if the agent's own tracking proves
  insufficient.

Until then, the relationship check can still report a match or overlap; the
owner decides by hand what to do about it.
