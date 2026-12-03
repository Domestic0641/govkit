# Capability ledger

One ledger beside each capability record, on the records branch. It holds
the owner's approvals of the purpose and the wanted items. Every entry begins with the header in `header.md`, which the command writes.
An entry is added and never edited.

## Entry kind: approval

```
<header, as `header.md`; `authority` holds the owner's words>
approved: <purpose | wanted items>

## Approved text
The text as shown to the owner, which is the text now in the capability
record.

## Research relied on
Each research entry the recommendation rests on, by number, with the one
thing in it that shaped the recommendation or ruled something out. Or "none
needed", with the reason.

## Existing capabilities checked
Each one, and why this does or does not belong to it.

## Why not fewer items
For wanted items only: why each item is needed, and why no two can be one.

## Follow-ups read
Each open follow-up for this capability: taken up, left or not applicable.
```
