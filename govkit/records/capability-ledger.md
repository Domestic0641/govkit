# Capability ledger

One ledger beside each capability record, on the records branch. It holds
the owner's approvals of the purpose and the wanted items, and any review
of them the owner asked for. Every entry begins with the header in `header.md`, which the command writes.
An entry is added and never edited.

## Entry kind: approval

```
<header, as `header.md`; leave `authority` empty: the command
writes the owner's words there from the route>
approved: <purpose | wanted items | merge or closure>

## Approved text
The text as shown to the owner, which is the text now in the capability
record.

## Research relied on
Each research entry the recommendation rests on, by number, with the one
thing in it that shaped the recommendation or ruled something out. Or "none
needed", with the reason.

## Existing capabilities checked
Each one, and why this does or does not belong to it.

## Overlaps
Each overlap with another capability's purpose or wanted items, or with an
open plan, from the lists the command printed: taken in, kept apart (name
the boundary and where it is written), or sent on as a follow-up. Or "none
found".

## Why not fewer items
For wanted items only: why each item is needed, and why no two can be one.

## Moved, dropped or closed
For a wanted item that is dropped, or a capability that is merged or
closed: the reason in the owner's words, and where each Delivered line,
wanted item and open follow-up now lives. Otherwise "nothing".

## Follow-ups read
Each open follow-up for this capability: taken up, left or not applicable.
```

## Entry kind: review

```
<header, as `header.md`>
reviewer: <independent> · <model>
of: <purpose | wanted items>

## What was reviewed
The text, the research it cites and the approval entry.

## Research sufficient
As in the plan review: is there enough research and evidence to support
this purpose or these items?

## Sound and minimal
Does it serve the owner's request? Could fewer items deliver it? Does it
overlap another capability?

## Findings
Lines in the form the findings rule gives, or "none".
```
