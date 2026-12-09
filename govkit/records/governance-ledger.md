# Governance ledger

One ledger for the project, on the records branch (`ledger.md`). It holds
every approval of what is wanted: the capability purposes and the wanted
items an intent conversation wrote, and what the owner chose to do next.
Every entry begins with the header in `header.md`, which the command writes.
An entry is added and never edited.

A section that carries `> When: simple` is due only for work on the simple
path, and one that carries `> When: beyond` only for work beyond it
(`govkit rule ratings`); the command leaves the others out of the draft.

## Entry kind: approval

```
<header, as `header.md`; `authority` is written by the command from the
route>
concerns: <the capabilities and items this approval covers, by name and id> (written by the command)
checked: <time of the check> (written by the command)
recorded: <time the route recorded the entry> (written by the command)

## Approved
> (written by the command)
> Each purpose and each item drafted, by name or id, new or changed. The text
> approved is the text of those files at this commit; it is not repeated here.
> The command fills it from the drafts.

## Shown to the owner
> (written by the command)
> Written by the command from the items and purposes and the "What comes
> next" section: the first-look ratings in one line, each item as a block, a
> new capability explained once, and "If you say yes". It ends with the way
> the work will go, for the item to begin on, and when the owner is next
> asked or told: done in place by this session, simple work, or work beyond
> simple that is asked on its plan before the review (a design choice) or
> after it (none). For simple work and work done in place it is the one ask
> the work gets: the item to begin on is shown whole, with each known action
> that needs a yes, and no plan and no tasks. Leave it as the template gives
> it; whatever is written here is replaced. The owner is shown this text, and
> the check fingerprints its inputs.

## Actions that need a yes
> Optional. Each action that always needs the owner's yes (the always-on
> rules, rule 1) that the work is already known to need, one bullet each:
> what it is and where. Leave it empty when none is known: the command then
> writes "none known" and nothing is asked here. The ask prints each one
> listed; for simple work and work done in place its yes covers only these.

## What it serves
> When: simple
> The capability the item serves, in one line. Then each open follow-up for
> that capability, read: taken up by the item, left or not applicable; or
> "none open".

## How it was worked out
> When: beyond
> The request in the owner's words, and the points the conversation settled:
> what was proposed and changed, and what the owner ruled out.

## Research relied on
> When: beyond
> Each research entry the intent rests on, by number, with the one thing in
> it that shaped the intent or ruled something out. Or "none needed: <why>".

## Capabilities and overlaps
> When: beyond
> Why each requirement belongs to the capability it is in. Only the
> capabilities the request needs: an existing one when its purpose fits, a new
> one only when none fits, with one line each on what it covers and leaves
> out, and which is existing and which is new. Each overlap with another item
> or an open plan: taken in, kept apart (name the boundary), or sent on as a
> follow-up. Or "none found". Judge it by the rule `capabilities`
> (`govkit rule capabilities`).

## Why these items
> When: beyond
> Why each item is needed, and why no two can be one. The fewest items that
> deliver what the owner wants, each one outcome the owner would accept on
> its own.

## What comes next
> When: beyond
> The recommendation, which is printed last in the text the owner is shown:
> the item or items to work on next, and why. Also what each item depends
> on, or that nothing depends on anything, and what the owner said matters
> most.

## Follow-ups read
> When: beyond
> Each open follow-up for these capabilities, read: taken up (by which item),
> left or not applicable. The command writes "none open" when none is open;
> answer it when some is.
```

## Entry kind: review

```
<header, as `header.md`>
reviewer: <independent> · <model>
concerns: <the capabilities and items reviewed>

## What was reviewed
> The purposes and items, the research they cite and the approval entry.
> Any section may be answered "not applicable: <why>".

## Research sufficient
> Is there enough research and evidence to support this intent?

## Sound and minimal
> Does it serve the owner's request? Could fewer items deliver it? Is each
> requirement in the right capability, and are its scenarios complete?

## Findings
> One line each, or "none": `- [open] <the claim> · evidence: <where> · touches:
> <purpose | wanted items | meaning | tasks | delivery>`. A line that does not
> touch the meaning and is harmless if left to the executor is a note:
> `- [note] <the claim> · evidence: <where>`.
```

## Entry kind: withdrawn

```
<header, as `header.md`; the command writes the whole entry when the owner
withdraws an open plan: `authority` holds the owner's words, `summary` the
plan and whether its branch was removed>
concerns: <the items the plan was for>

## What was withdrawn
> (written by the command)
> Any section may be answered "not applicable: <why>".
> The plan and its items. With nothing committed on the change's branch, the
> command removes the branch, its worktree, its drafts and its workspaces; a
> branch that holds commits is kept. Written by the command.
```
