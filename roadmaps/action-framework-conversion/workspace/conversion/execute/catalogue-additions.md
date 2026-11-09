# Catalogue additions: execute

Ids this workflow must redeclare so its rows resolve. The converter (pass 2a, S1 of change `draft-execute-workflow`, 2026-11-09) added only redeclarations of ids that other workflows' additions already declare; it declared no new id. The distiller (pass 2b) owns this file from S2 on. Nothing here is accepted design.

## command:integration-check

Declared in the frame, change and review additions (`conversion/frame/catalogue-additions.md`, `conversion/change/catalogue-additions.md`, `conversion/review/catalogue-additions.md`) with the same definition, and repeated here so the execute rows resolve: the kit's `./osgk integration-check run` helper for the project's declared pre-integration check, run by `change.execute`'s tasks done route command and `change.complete`'s archived route command. It returns one result record whose status is `pass`, `fail`, `invalid-declaration` or `none-declared`, with the checked tree id, the declaration digest, the command, the exit code and a sanitized output tail. `review.delivery` reads the record and compares its tree id with the delivery commit (the ledger itself excluded) without rerunning the check (change mapping KM-11).

**Rows.** R242, R246, R258 (carried from the change ledger's R431, R435, R447); the skill's R90a and the spec's R186 name it in their Notes.
