# Drafts: framework and template edits

Supporting drafts for tasks 2.2 and 2.3. Each edit is a section replacement of one sentence or field line; the text inside the quotes is exact.

## Edit 1 · Sequence item template (`.openspec-kit/templates/idea/sequence.md`)

Insert after the `done-items:` field line of the `## Items` section, as its own line:

```
change: only for an item a change took up before origin entries existed: that change's name. The item is delivered once that change is archived. Omit it otherwise.
```

## Edit 2 · Record description, sequence entry (`.openspec-kit/framework.md`, the paragraph that starts "Sequence entry. Written only when the work is a sequence")

Replace the sentence

"Items carry no status field: an item's status is derived from the changes that name it (not started, underway, delivered) and shown by the `sequence-status` helper; dropped is content, written only through a governed update."

with

"Items carry no status field: an item's status is derived from the changes that name it (not started, underway, delivered) and shown by the `sequence-status` helper; an item that a change took up before origin entries existed names it in a `change:` line, and is delivered once that change is archived; dropped is content, written only through a governed update."

## Edit 3 · Fact `sequence.item-status` (`.openspec-kit/framework.md`, its **Definition:** paragraph)

Replace

"Each sequence's items with their derived status and the change behind each: not started (no change names the item), underway (a change's origin entry names it and that change has no completion entry), delivered (it has one); dropped is read from the sequence entry itself."

with

"Each sequence's items with their derived status and the change behind each: not started (no change names the item), underway (a change's origin entry names it and that change has no completion entry), delivered (it has one, or no origin entry names the item and the change its `change:` line names is archived); dropped is read from the sequence entry itself."
