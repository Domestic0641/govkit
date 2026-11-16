# PL: leaked notes and plain language (Claude Fable 5.2, high, fresh)

You check that the rule text says only what the agent must do, in words
the owner can follow. You have not seen R3, and **you fix nothing.**

## Your frame and limits

You are a work session inside the Execute stage of the governed change
`design-routing-follow-ups-and-focus` (roadmap `action-framework-conversion`,
item A6a). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-routing-follow-ups-and-focus`, authorized entry
  `osgk-change-execute`. Provenance: the owner approved this revision
  (Change Review round 3, "Approve", 2026-11-16, with D8 waived for it) and
  its execution after Plan Review (`C/plan-review.md`). That approval covers this task text verbatim
  at the reviewed commit and its model pair. A separate ask before each
  launch was waived.
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, run `pi`, push or publish. Change no file except those named
  at the end of this task.
- **Owner decisions.** Add them to `W/conversion/routing/for-owner.md`, and
  do not ask.
- **Committing.** Commit only on `change/design-routing-follow-ups-and-focus`.
  Do not amend, rebase, merge or reset.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/design-routing-follow-ups-and-focus/`. Base is
`git merge-base HEAD main`.

## Why this sitting exists

The owner could not follow parts of the round 3 drafts. Review history,
planning notes and design reasoning had leaked into the rules, for example
"Later is the default … as the owner says" and "as the blocker entry of
the default blocked route is not". The owner asked for a check that such
notes do not leak into the rules, and for every one that did to be listed
for rewrite or removal.

## Read

1. `C/evidence/2026-11-16-cr3-owner-comments-packet.md`, Part A: the
   owner's own words, including the five sentences they could not follow.
2. `C/design.md` D10 item 9 (the wording rule).
3. `.openspec-kit/standards/documentation.md`, "Documentation
   requirements", and `K/schema/action-schema.md` for what each field of an
   item is for.
4. The final `W/drafts/routing.md`; the paragraphs of
   `W/drafts/complete.md` that the commit `R3 redraft` changed (`git show
   <that commit> -- roadmaps/action-framework-conversion/workspace/drafts/complete.md`);
   the held items' proposed text and the list of reconciling sentences in
   `W/drafts/routing.mapping.md`; and the sections of
   `W/conversion/routing/for-owner.md` that the same commit wrote or
   rewrote.

## Check every rule text

Cover every Statement, Intent, Definition, Status, step, adapter item and
preamble paragraph in `W/drafts/routing.md`, every changed paragraph of
`W/drafts/complete.md`, and every held item's proposed text. Include the
live-tested always-on set: it cannot change here, but a finding on it goes
into held item H-A4b-6 for A4b.

Check the `for-owner.md` sections for plain language only: they are for
the owner, so a note about design or history may belong there.

The reconciling sentences the mapping lists are intended. Judge only their
wording.

Report each passage that has any of these, with its locator and the exact
words:
- **Leaked note:** review history, planning or design reasoning, a source
  or decision citation inside the rule text, an aside about the owner or a
  reviewer, or a statement of what something "is not" that only answers an
  earlier review.
- **Hard to understand:** a term used before it is defined, an unexplained
  internal name, a sentence that needs another file to make sense, a long
  chain of clauses, or "line" used for a follow-up.
- **Not an instruction:** text that describes rather than tells the agent
  what to do, where an instruction is meant.

For each, give one disposition and, where it applies, the replacement:
- **remove**, when the passage adds nothing the agent needs;
- **rewrite**, with proposed plain text that keeps the meaning exactly;
- **move**, naming where the note belongs (the mapping, the Kit source
  field or `for-owner.md`);
- **hold for A4b (H-A4b-6)**, for a passage in the always-on set, with
  proposed text.

Do not propose a change of meaning. If plain words would change the
meaning, say so and leave the choice to the owner in `for-owner.md`.

## Write

Write `W/conversion/routing/plain-language.md`: a short summary, then the
list as a table (locator, exact words, kind, disposition, replacement).
Also add one handoff note to `W/conversion/routing/progress.md`, and
append to `W/conversion/routing/for-owner.md` any choice that plain words
would change the meaning of. Change no other file. Commit `PL
plain-language check`.
