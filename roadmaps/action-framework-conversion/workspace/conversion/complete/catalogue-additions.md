# Catalogue additions: complete

Ids this workflow must redeclare so its rows resolve. The converter (pass 2a, S1 of change `draft-complete-workflow`, 2026-11-10) added only redeclarations of ids that other workflows' additions already declare; it declared no new id. Nothing here is accepted design.

## command:integration-check

Declared in the frame, change, review and execute additions (`conversion/frame/catalogue-additions.md`, `conversion/change/catalogue-additions.md`, `conversion/review/catalogue-additions.md`, `conversion/execute/catalogue-additions.md`) with the same definition, and repeated here so the complete rows resolve: the kit's `./osgk integration-check run` helper for the project's declared pre-integration check, run by `change.execute`'s tasks done route command and `change.complete`'s archived route command. It returns one result record whose status is `pass`, `fail`, `invalid-declaration` or `none-declared`, with the checked tree id, the declaration digest, the command, the exit code and a sanitized output tail. `review.delivery` reads the record and compares its tree id with the delivery commit (the ledger itself excluded) without rerunning the check (change mapping KM-11).

**Rows.** R60d (the practice archive's gate) and R74j (the rerun on the integrated tree).
