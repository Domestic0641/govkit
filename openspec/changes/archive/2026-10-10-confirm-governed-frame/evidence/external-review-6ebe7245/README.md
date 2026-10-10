# External review at 6ebe7245

This is attributed, noncanonical evidence for the owner-returned comprehensive
Stage 1 review of `confirm-governed-frame`, inspected at
`6ebe7245fa225dc75e2d57bfc0295b54651732a7`. The external producer is identified
only as the owner-operated reviewer; no internal model/profile is inferred.
The owning [findings](../../findings.md#comprehensive-external-review-at-6ebe7245)
and [local evidence](../../evidence.md#comprehensive-external-review-at-6ebe7245)
contain Stage 2 dispositions and supersede readiness claims, not source history.

The two Markdown attachments and `reproduction.zip` are preserved byte for
byte. The source register's original `../reproduction/` locator refers to the
external bundle layout; extract the ZIP here to obtain `reproduction/`.
Its README describes the eight verified source files, ten probes, independent
offline oracle, and boundaries. These are diagnostic sources, not an installed
capability or another maintained test framework.

`local-probes.mjs` and `local-results.json` preserve the additional local
reproduction. The script imports the exact source worktree at its recorded
absolute path and creates disposable Git and private session fixtures below
`/tmp`. It calls the exported public command dispatcher; it does not demonstrate
real owner intent, client placement, or production support. To rerun elsewhere,
change the three source-worktree paths to an exact checkout of the inspected
commit. No fixture output or accepted synthetic state authorizes project work.

## Historical object preservation

`relied-upon-checkpoints.pack` preserves authentic local Git objects that were
not reachable from the inspected delivery: `61b96068c4ff8702ebfc833412f7b8609098e228`,
`5e41147955401f79ade9453a1b46eb2c27b4d3c1`, and
`2a0f4eae22e48bbd4eeeab9ec28d05a5039b7a54`, plus the objects needed beyond
`6ebe7245fa225dc75e2d57bfc0295b54651732a7` to inspect them. It was exported with
`git pack-objects --stdout --revs`, naming those three positive revisions and
excluding the inspected delivery's reachable objects. `git index-pack` verified
pack integrity in temporary storage. No branch, tag, remote, parent, or historic
commit was changed. The pack preserves evidence, not restored ancestry or proof
that a test ran. Recovery needs the inspected repository history; import into a
disposable repository with `git unpack-objects` before inspecting the exact IDs.

These sources retain coverage limitations, rejected alternatives, owner evolution,
and prior findings that would be expensive to reconstruct from a concise local
disposition. They grant no correction, acceptance, publication or restoration
permission. `SHA256SUMS` identifies the retained source bytes.
