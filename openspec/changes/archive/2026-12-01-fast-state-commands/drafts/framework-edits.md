# Drafts: framework and template edits

Supporting drafts for tasks 2.1 and 2.2 (design decision 4, which amends existing text in place and adds no rule). Each edit is a section replacement of one sentence or one inserted field line; the text inside the quotes or the fence is exact.

## Edit 1 · Sequence template (`.openspec-kit/templates/idea/sequence.md`)

(a) Insert after the `done-items:` field line of the `## Items` section, as its own line:

```
change: only for an item that a change took up before origin entries existed, that change being archived without a ledger: its name. Omit it otherwise.
```

(b) In the `## Items` paragraph, replace

"and delivered once it has one (the `sequence-status` helper shows each item's current status and change)."

with

"and delivered once it has one, or, when no origin entry names it, once the change its `change:` line names is archived without a ledger (the `sequence-status` helper shows each item's current status and change)."

## Edit 2 · Rule `roadmap.relationship` (`.openspec-kit/framework.md`, the paragraph "**Status is derived, never written.**")

Replace

"the origin entry alone makes an item underway, and the completion entry alone makes it delivered."

with

"the origin entry alone makes an item underway, and the completion entry alone makes it delivered, except that an item no origin entry names is delivered once the change its `change:` line names is archived without a ledger, as a change governed before origin entries existed is."

and replace the paragraph's next sentence

"Write no sequence status, command or link in any planning or change route."

with

"Write no sequence status, command or link in any planning or change route, except an item's `change:` line, which only a governed sequence update writes, and only for a change archived without a ledger."

## Edit 3 · Record description, sequence entry (`.openspec-kit/framework.md`, the paragraph that starts "Sequence entry. Written only when the work is a sequence")

Replace the sentence

"Items carry no status field: an item's status is derived from the changes that name it (not started, underway, delivered) and shown by the `sequence-status` helper; dropped is content, written only through a governed update."

with

"Items carry no status field: an item's status is derived from the changes that name it (not started, underway, delivered) and shown by the `sequence-status` helper; an item that a change took up before origin entries existed names it in a `change:` line, and is delivered once that change is archived without a ledger; dropped is content, written only through a governed update."

## Edit 4 · Fact `sequence.item-status` (`.openspec-kit/framework.md`, its **Definition:** paragraph)

Replace

"Each sequence's items with their derived status and the change behind each: not started (no change names the item), underway (a change's origin entry names it and that change has no completion entry), delivered (it has one); dropped is read from the sequence entry itself."

with

"Each sequence's items with their derived status and the change behind each: not started (no change names the item), underway (a change's origin entry names it and that change has no completion entry), delivered (it has one, or no origin entry names the item and the change its `change:` line names is archived without a ledger); dropped is read from the sequence entry itself."
