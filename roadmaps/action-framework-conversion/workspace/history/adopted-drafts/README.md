# Adopted drafts

The planning, frame, change and rules drafts and their mapping files, as
they stood when roadmap item A4a adopted them into
[`openspec-kit2/framework.md`](../../../../../openspec-kit2/framework.md)
(change `adopt-planning-frame-change-drafts`). `framework.md` is the design
text now; these files are history. Each mapping file traces its draft's
elements to the distillation groups and ledger rows, so it still traces the
adopted items of the same id.

The mapping checker (`bin/check-mapping.mjs`) resolves the adopted items'
current text in `framework.md` when `drafts/<workflow>.md` is absent: it reads
the action and catalogue ids from the workflow's file here and checks
`framework.md` restricted to those ids. Its strict, tracing and citation
checks (strict resolution of steps and routes, step and route tracing to
ledger rows, and the cross-ledger citation warnings) therefore run against the
adopted actions' current purpose, steps, routes and records, and a later edit
to one of them is traced again. Catalogue items and preamble topics are
resolved but not traced, and `frame` adopts no action, so its tracing has
nothing to check. The
traceability proof of the text as adopted is the last run with these files in
`drafts/`, in the change's evidence.

After adoption, the same change corrected three passages in the adopted
text (its Change Review round 1): the rule `owner.continue-or-stop`, the
origin-entry line of `change.propose`'s `meaning written` route, and the
schema's §4 paragraph on where a step may stop. These files keep the
wording as it was adopted.

A second correction followed the owner's direction at the same review:
an owner need at a step that cannot stop is a blocker on the `blocked`
route. It changed the `blocked-route` and `findings-route` topics,
`owner.continue-or-stop`, and the schema's §4 and §6.
