<!-- draft (agent), 2026-10-22; item status field removed 2026-10-25 (owner, after the planning 5a audit: status is derived, never written). Update entry: rewrites the sequence part of Current; History keeps each version. Written by idea.propose-sequence, only when the work is a sequence (a conditional record). Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Replace each instruction line with the content. Keep each item to a short paragraph per field: enough to understand it, not its full design. 2026-10-26 (templates sitting): Properties: none declared (items carry no status field; status is derived). Item fields as `key: value` lines under the item heading (owner, 2026-10-27). -->

version: <number, each rewrite of this entry>
kind: sequence
record: idea
idea: <slug>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>

## Roadmap objective
Who it is for and what the whole sequence achieves. Its boundaries: what it deliberately leaves out.

## Evidence and constraints
Key facts from research (with references to the research entries), constraints, and approved decisions that shape the sequence.

## Simpler alternative considered
The simplest credible sequence that could still meet the objective, and why this one is recommended instead.

## Items
One block per item, in delivery order; each item's fields are `key: value` lines under its heading, so an item can be read as an observation. Items carry no status: an item is not started until a change's origin entry names it, underway while that change has no completion entry, and delivered once it has one, or, when no origin entry names it, once the change its `change:` line names is archived without a ledger (the `sequence-status` helper shows each item's current status and change). Dropping an item, or changing an item's result or scope, or the order, is a governed update through idea.propose-sequence.

### <number>. <short name>
result: what will exist or be true when this item is done.
scope: what is in, and what is out.
real-use-scenario: how the result will be shown to work in real use.
depends-on: earlier items it really needs, or none. Why it comes here.
key-research-findings: the findings that bear on this item, with references to the research entries. Every item has at least one; if none exist, research is incomplete.
done-items: the intent's done items this item delivers, by number; plan readiness for its change asks only for these. Omit it to require all.
change: only for an item that a change took up before origin entries existed, that change being archived without a ledger: its name. Omit it otherwise.
decisions: the paths chosen for this item and why.
open-questions: remaining planning questions or options still to be settled at this item's propose step, or none.
dropped: only when the owner has dropped the item through a governed update: when, and why. Otherwise omit the line.

## Decisions and rejected paths
Roadmap-level decisions: the decision, its rationale and its consequence.

## Revision triggers
What learning or evidence should cause the sequence to be reconsidered.

## Owner approval
The whole sequence as approved; which item the owner chose to start.

## Self-check
Written after the entry, in three short parts. Checked: the list "A sound sequence" on the card, item by item. Uncertain: what could not be established, or none. Differs from the approval: how the written entry differs from what the owner approved, or no difference. When nothing is uncertain and nothing differs, one line is enough: `clean: <what you checked>`.
