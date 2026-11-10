# Catalogue additions: complete

Ids this workflow declares or redeclares so its rows resolve. The converter (pass 2a, S1 of change `draft-complete-workflow`, 2026-11-10) added only redeclarations of ids that other workflows' additions already declare. The distiller (pass 2b, S2, 2026-11-10) declared one new id, `command:openspec-archive`. The restructure R3 (distiller, work session, 2026-11-10, on the owner's feedback of that day) declared two rule ids, `rule:recovery.mechanical-resolution` and `rule:recovery.spec-restoration`. Nothing here is accepted design.

## command:integration-check

Declared in the frame, change, review and execute additions (`conversion/frame/catalogue-additions.md`, `conversion/change/catalogue-additions.md`, `conversion/review/catalogue-additions.md`, `conversion/execute/catalogue-additions.md`) with the same definition, and repeated here so the complete rows resolve: the kit's `./osgk integration-check run` helper for the project's declared pre-integration check, run by `change.execute`'s tasks done route command and `change.complete`'s archived route command. It returns one result record whose status is `pass`, `fail`, `invalid-declaration` or `none-declared`, with the checked tree id, the declaration digest, the command, the exit code and a sanitized output tail. `review.delivery` reads the record and compares its tree id with the delivery commit (the ledger itself excluded) without rerunning the check (change mapping KM-11).

**Rows.** R60d (the practice archive's gate) and R74j (the rerun on the integrated tree).

**Pass 3 (distiller).** At `change.complete` the draft calls the helper from steps, not from the route's command: through the practice archive's gate in `ready-to-archive`, and on the integrated tree in `links-and-integration-check` (the change's ledger excluded: owner 2026-11-10, for-owner Q8), since the kit runs the rerun "before choosing the route" (R74j). `drafts/complete.md` drafts the item whole with that wording (distillation G29, departure D1). Rows also R210a, R211a, R214, R216.

## command:openspec-archive

New (distiller, pass 2b). A helper the agent calls from `change.complete`'s `archive-change` step: the pinned OpenSpec archive transaction for one named change, run through the kit's exact-version runtime entry, non-interactive and with structured output. It merges the change's deltas into the accepted specs, retires a capability only under valid retirement metadata, validates the rebuilt specs, moves the change folder to its dated archive location and rolls back on failure; a valid skipped-specs change archives without delta files. The transaction's own behaviour is OpenSpec's; the kit pins the version and the entry. No catalogue names it: the frame's `openspec-archive-rehearsal` is the practice run in a temporary copy, and the adopted `integrate` command starts after the archive. The kit runs it with `node .openspec-kit/bin/openspec-native.mjs archive <change> --json --yes`.

**Rows.** R146 (the requirement). The step's own conditions on the call (once, after every guard and the gate; the two flags only on an exact decision or override) are R67b and R67c, on `archive-change`; the transaction's internals are `left-to:openspec` (R17b, R25, R67d, R166).

## rule:recovery.mechanical-resolution

New (distiller, restructure R3, 2026-11-10). A rule `change.complete` cites from `resolve-before-archive` and, for the verification of the one default update after the archive, from `links-and-integration-check`: the text on resolving a problem without the owner because a script proves it mechanical. It was step text of `archive-change` and is moved word for word; nothing is added. `Applies: pasted`, so the card shows it in full where it is cited. One action applies it, which departs from the brief's "two actions make a rule" on the owner's direction (mapping departure D7). `drafts/complete.md` drafts the item.

**Rows.** Distillation G4: R65, R92, R200 (the surplus terminal blank-line trim and the script-proved classes); R66d, R96, R213 (the mechanical merge conflict, its default update by merge, never rebase, and the verification); R66k (no other merge is added).

## rule:recovery.spec-restoration

New (distiller, restructure R3, 2026-11-10). A rule `change.complete` cites from `archive-change`: the text on a divergence between the real specs after the archive and the practice archive's saved result. It was step text of `archive-change` and is moved word for word; nothing is added. `Applies: pasted`. One action applies it (mapping departure D7). `drafts/complete.md` drafts the item.

**Rows.** Distillation G4: R68b (the record, the restoration in the run, never a formatting failure); R95, R114, R115, R116 (the regeneration, the replacement, restoration and removal limits, and the two comparisons that must pass).

## rule:recovery.archived-change

New (orchestrator, correction FB1-CR1 of the restructure R3, 2026-11-10, on the owner's decision of that day). A rule `change.complete` cites from `resolve-before-archive`, `archive-change` and `links-and-integration-check`: the paragraph "For an archived change: …" that closed `archive-change` before the restructure, moved whole and word for word, with "the above" rewritten as "the citing step's work". Nothing is added. `Applies: pasted`. One action applies it (mapping departure D7). `drafts/complete.md` drafts the item.

**Rows.** Distillation G4: R105c, R113 (only what remains, or the owner's exact resolution, recorded with the owner's words); R118, R217b (never archive again or unarchive, never implement the correction, never edit acceptance or review records).
