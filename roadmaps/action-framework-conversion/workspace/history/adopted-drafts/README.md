# Adopted drafts

The planning, frame, change and rules drafts and their mapping files, as
they stood when roadmap item A4a adopted them into
[`openspec-kit2/framework.md`](../../../../../openspec-kit2/framework.md)
(change `adopt-planning-frame-change-drafts`). `framework.md` is the design
text now; these files are history. Each mapping file traces its draft's
elements to the distillation groups and ledger rows, so it still traces the
adopted items of the same id.

The mapping checker (`bin/check-mapping.mjs`) reads `framework.md` when
`drafts/<workflow>.md` is absent. Its checks that need a draft (strict
resolution of steps and routes, step and route tracing to ledger rows, and
the cross-ledger citation warnings) then do not run. The last run with
these files in `drafts/` is the traceability proof of the adopted text; it
is in the change's evidence.
