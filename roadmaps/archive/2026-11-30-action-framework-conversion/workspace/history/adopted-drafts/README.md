# Adopted drafts

Every conversion draft and its mapping file, as it stood when it was
adopted into
[`openspec-kit2/framework.md`](../../../../../../openspec-kit2/framework.md):
the planning, frame, change and rules drafts by roadmap item A4a (change
`adopt-planning-frame-change-drafts`), and the others by roadmap item A4b
(change `adopt-remaining-drafts`; see "Adopted by A4b" below).
`framework.md` is the design text now; these files are history. Each mapping file traces its draft's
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

## Adopted by A4b

Change `adopt-remaining-drafts` (roadmap item A4b, 2026-11) adopted the
rest of the drafts and moved them here from `drafts/`: the review,
execute, complete, routing and sessions drafts, the mapping files
`review`, `execute`, `complete`, `routing`, `sessions` and `mechanics`,
and the `templates/` folder.

These files are the drafts after the operations on the drafts. The
operations are in
[`conversion/adoption/ops/`](../../conversion/adoption/ops/). Some wording
was changed afterwards by operations on `openspec-kit2/framework.md`, so
these files keep the earlier wording there:

- six passages: `routing.owner-messages` › "No authority from form"
  (OP-W4), `routing.feedback` › "Reopening a decision" (OP-W9),
  `routing.working-mode` › "Safeguards remain" (OP-W12),
  `routing.entry-action` › "Latest admitted action" (OP-W20),
  `routing.focus` › "No guard" (OP-W32), and `session-label` ›
  Definition › "Where it is kept" (OP-W33);
- the paragraph "What carries it." in eight always-on rules, which moved
  from the Statement to Kit source (OP-W34 to OP-W49);
- every operation that applies the owner's answers (OP-A1 to OP-A28, in
  `ops/40-answers.md`).

The two adapter documents under `openspec-kit2/docs/`,
`cutover-adapter.md` and `harness-adapters.md`, were reworded after
adoption by OP-C1 to OP-C8 (`conversion/adoption/ops/60-corrections.md`),
and the retired drafts keep the sections as drafted.

`framework.md` is the design text. A later correction changes
`framework.md`, not these files.
