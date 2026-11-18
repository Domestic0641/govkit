# Corrections after Change Review (design D8)

Change Review round 1, Review Finding 3 (`findings.md` of change `adopt-remaining-drafts`): the two adapter documents kept sentences that only made sense inside the draft. Each operation changes orientation wording only.

## OP-C1 · `docs/cutover-adapter.md`: a title that says what the document is, and where its items live
- target: `openspec-kit2/docs/cutover-adapter.md`
- kind: replace
- source: Change Review round 1, Review Finding 3
~~~~~~old
# Adapter

What replaces each part of today's Governance routing at cutover.
~~~~~~
~~~~~~new
# Cutover adapter

This document belongs to the design text `../framework.md`: the rules, commands and helpers it names are items of that file.

What replaces each part of today's Governance routing at cutover.
~~~~~~

## OP-C2 · `docs/cutover-adapter.md`: the items name adopted text, not draft text
- target: `openspec-kit2/docs/cutover-adapter.md`
- kind: replace
- source: Change Review round 1, Review Finding 3
~~~~~~old
Each item names the draft text that carries it.
~~~~~~
~~~~~~new
Each item names the rule, command or helper of `framework.md` that carries it.
~~~~~~

## OP-C3 · `docs/cutover-adapter.md` A3: both names are in `framework.md`
- target: `openspec-kit2/docs/cutover-adapter.md`
- kind: replace
- source: Change Review round 1, Review Finding 3
~~~~~~old
The adopted text of `framework.md` calls this `feedback.routing`.
~~~~~~
~~~~~~new
`framework.md` also names this destination `feedback.routing`.
~~~~~~

## OP-C4 · `docs/harness-adapters.md`: where the operations are
- target: `openspec-kit2/docs/harness-adapters.md`
- kind: replace
- source: Change Review round 1, Review Finding 3
~~~~~~old
# Harness adapters

An adapter is the part of `osgk session` that speaks to one harness. The operations above are the same for every harness
~~~~~~
~~~~~~new
# Harness adapters

This document belongs to the design text `../framework.md`: the operations are those of its command `session`, and the rules it names are items of that file.

An adapter is the part of `osgk session` that speaks to one harness. The operations of command `session` are the same for every harness
~~~~~~

## OP-C5 · `docs/harness-adapters.md`: "this design", first
- target: `openspec-kit2/docs/harness-adapters.md`
- kind: replace
- source: Change Review round 1, Review Finding 3
~~~~~~old
nothing was run for this design.
~~~~~~
~~~~~~new
nothing was run when these tables were written.
~~~~~~

## OP-C6 · `docs/harness-adapters.md`: "this design", second
- target: `openspec-kit2/docs/harness-adapters.md`
- kind: replace
- source: Change Review round 1, Review Finding 3
~~~~~~old
comes back to this design as a correction
~~~~~~
~~~~~~new
comes back to this document as a correction
~~~~~~

## OP-C7 · `docs/harness-adapters.md`: "this design", third
- target: `openspec-kit2/docs/harness-adapters.md`
- kind: replace
- source: Change Review round 1, Review Finding 3
~~~~~~old
is part of this design or of the runtime's work
~~~~~~
~~~~~~new
is part of the design text or of the runtime's work
~~~~~~

## OP-C8 · `docs/harness-adapters.md`: "this design", fourth
- target: `openspec-kit2/docs/harness-adapters.md`
- kind: replace
- source: Change Review round 1, Review Finding 3
~~~~~~old
Under this design the planner session works
~~~~~~
~~~~~~new
Under the action framework the planner session works
~~~~~~
