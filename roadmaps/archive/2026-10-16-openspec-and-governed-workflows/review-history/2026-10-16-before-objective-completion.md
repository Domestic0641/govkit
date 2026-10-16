# OpenSpec foundation roadmap: status-normalization review

## Authority and scope

The owner-approved HA1 task normalizes legacy Ready/Active item statuses to
Proposed, preserving Done and unrelated strategy. The owner confirmed the exact
preview with “confirm”: change Item 2 from Ready to Proposed, update current
status references, preserve Done, candidate priority, dependencies and unrelated
strategy; record and review each correction in isolated roadmap worktrees;
request publication approval separately. Sequence: Authoring → automatic Review
→ separate publication approval. No implementation or acceptance is authorized.

Base B: published main aeb835bb3114d52631bef63ba413d05ffc116e41.
Destination: roadmap/openspec-and-governed-workflows at the uniquely registered
/home/ubuntu/Dev/osgk-roadmap-openspec-and-governed-workflows worktree, created
clean from B. Source change remains untouched at 15c3301e.
Paseo session: 4f2128f7-8c30-4be9-9680-d3a948dd398e.
Pi session: 01a1411f-25d1-75ce-ae21-99c3c8ff5bc3.
Frozen paths: this collection's roadmap.md, review.md and
review-history/2026-10-15-before-status-normalization.md. No packet effects,
support changes, active change edits or unrelated strategy changes.

## Prior baseline

The [previous review](review-history/2026-10-15-before-status-normalization.md)
is retained byte-for-byte from immutable checkpoint
`aeb835bb3114d52631bef63ba413d05ffc116e41`. Its Item 1/Ready, runtime and
publication statements are historical, not current assertions. The canonical
roadmap already records Item 1 Done and Item 2 as the next candidate.

## Writing reconciliation

Targets: the confirmed owner-facing preview, three current Ready occurrences
in roadmap.md, and this record. Audience: owner and later roadmap readers.
The preview states exact effects and separate publication authority. “Proposed
candidate” was considered for the status line; direct token replacement better
preserves the original predecessor explanation. Existing sentences are retained
around the two other replacements to avoid implying a priority change. This
record separates current terminology from historical claims rather than
silently rewriting the prior baseline.

## Automatic review

Preflight: automatic entry from confirmed Authoring; bounded coverage,
Verification rigor, context-integrated Stage 1. Scope is three directly provable
token replacements plus owning records. Risk and complexity are low; the change
is reversible. No dependency, architecture, permission, proof or acceptance
claim changes. Prior strategy review and its external-author-independence
limitation remain applicable. Future default drift requires a publication
recheck. No conflicting edits were observed. Leaving Ready is a simpler no-op
but retains legacy terminology; changing only the status field would leave two
contradictory current-status references.

Stage 1: compare the complete roadmap diff with B, inspect Done retention,
candidate priority, dependency text, unchanged support and history pointer.
No Active item status exists. Stage 2: no correction findings; stable for this
bounded terminology correction, not source-change acceptance or new runtime
proof. Initial validation expected four Ready occurrences and failed before any
write; inspection established three, and the corrected exact-count check passed.

Validation: roadmap equals B after exactly three Ready-to-Proposed replacements;
Done and all other text unchanged; prior review bytes retained; local history
pointer resolves; git diff --check passes.
Checkpoint action: same-context continuation without intermediate reliance;
one roadmap: commit owns Authoring and automatic review. No amendment or remote
effects. Next: separate owner publication approval for the reviewed tip.
