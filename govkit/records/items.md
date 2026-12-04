# Wanted item

One file per item, on the records branch: `items/<id>.md`. The wanted items
of a project are one set. An item is one outcome the owner would accept on
its own. It says what is wanted, never how it will be built.

An item's state is derived, never written: it is wanted from its approval,
in progress while an open plan names it, and delivered when a completion
entry names it. Only `dropped` is written, with the owner's words. A
delivered item's file stays, as the record of what was wanted.

## Entry kind: item

```
<header, as `header.md`; `summary` is the outcome in one line; leave
`authority` empty: the command writes the owner's words there from the route>
status: <wanted | dropped>
note: <dropped: the owner's words>

## Outcome
What will be true when it is delivered, in the owner's terms.

## Leaves out
The boundary: what a reader might expect that this item does not do.

## Depends on
"none", or one line for each item that must be delivered first:
- `<id>`: <the reason>

## Capability: <name>
One block for each requirement this item adds, changes or removes in this
capability. Repeat this section for each capability the item touches.

### add · <requirement name>
<one plain sentence: what will be true>

- When <a situation>, then <what happens>.

### change R<n> · <requirement name>
<the requirement as it will read, whole: its sentence and every scenario>

### remove R<n> · <requirement name>
Because <the reason>.

## Follow-ups taken up
Each follow-up this item answers, by id. Or "none".
```

The owner accepts a change against the scenarios of the requirements its
items add or change. A scenario is one line: "When …, then …".
