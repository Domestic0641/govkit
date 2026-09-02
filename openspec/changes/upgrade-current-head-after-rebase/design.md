## Context

V2 recognition currently searches current ancestry for exactly one commit whose direct parent equals `state.appliedFrom`, whose diff path set equals `state.operationPaths`, and which contains the current installation-state blob. This proves the original checkpoint precisely, but an ordinary rebase recreates the same managed change on top of later project commits. The new commit has a different parent and identity, so recognition fails even when all managed bytes are identical.

Live Dagster evidence provides the representative case: original checkpoint `634d389` had recorded parent `e410def`; rebase produced `23c96c1` on a later product commit; the two checkpoints have no managed-path difference; current state and public plan remain coherent; recognition returns `v2-checkpoint-missing`.

## Goals / Non-Goals

**Goals:**

- Upgrade the latest clean commit after a content-preserving rebase of a valid v2 checkpoint.
- Retain exact source, public-plan, state, managed-identity, and path-set verification.
- Refuse ambiguity or any intervening/current managed drift.
- Keep the implementation and proof inside existing v2 recognition and Toolkit Sync tests.

**Non-Goals:**

- Repair arbitrary damaged or hand-edited installations.
- Rewrite Git history, synthesize merge commits, or mutate installation records during assessment.
- Infer ownership from product contents or search unbounded history.
- Change installation/apply behavior, approval, recovery, source acquisition, release publication, or Pi package behavior.

## Decisions

### Extend the existing bounded candidate search

Keep the existing maximum 10,000-commit first-parent ancestry walk and require the recorded applied-from commit to occur inside it. Reject a merge commit anywhere from the applied-from baseline through a proposed rebased candidate's parent. A checkpoint candidate enters a qualifying set only after it:

- contain the exact current installation-state blob;
- change exactly the recorded operation path set relative to its actual parent;
- contains every recorded managed identity and the exact public-plan digest and fields;
- be an ancestor of current `HEAD`;
- pass existing predecessor-source and current managed-surface verification.

Build two disjoint ordered sets. First fully validate candidates whose actual parent equals `state.appliedFrom`; fail if more than one and accept exactly one without evaluating fallback candidates. Only when there are zero exact candidates, fully validate strict-descendant rebased candidates; fail on zero or more than one. Bind the candidate commit and actual parent before counting it.

### Prove the rebase gap contains only project work

A rebased-equivalent candidate qualifies only when:

- `state.appliedFrom` is an ancestor of the candidate's actual parent;
- `state.appliedFrom` and every edge through the candidate parent lie within the same bounded first-parent chain with no merge; and
- each intervening parent edge changes none of the recorded managed paths, so change-then-restore cannot pass; and
- exactly one ancestry candidate satisfies all checkpoint bytes and path identities.

This permits ordinary linear product commits before the replayed checkpoint without reading product contents. Merge-history recovery is outside this correction because the observed ordinary rebase needs no universal DAG proof. It does not trust endpoint equality, commit-message similarity, timestamp, author, patch-ID alone, or the state file alone.

### Keep the recorded plan immutable

The public plan continues to record the original applied-from baseline. Recognition returns the actual qualifying checkpoint as the predecessor result but does not rewrite the plan or state. A later successful upgrade creates a new normal checkpoint and v2 state from current `HEAD`.

### Evidence stays proportional

Extend the existing Toolkit Sync test family with a compact matrix or focused cases for linear rebased success, exact precedence, multiple equivalents, merge rejection, missing/out-of-bound applied-from lineage, intervening managed change followed by restoration, and one wrong bound state/managed identity/source. Reuse existing post-checkpoint drift, malformed plan, apply replay, and checkpoint tests. Run the affected Toolkit Sync family and focused documentation checks; do not add a test file or run acquisition/release/integration families unless implementation crosses those boundaries.

## Risks / Trade-offs

- **False recognition after history rewriting:** bounded by exact state blob, exact operation paths, every managed identity, source verification, unique candidate, and no intervening managed changes.
- **Broad history archaeology:** avoided by the existing bounded ancestry list and Git path/object metadata only.
- **Hiding damaged state:** avoided because any managed mismatch, multiple candidate, missing applied-from ancestor, dirty target, or malformed plan still refuses.
- **Test growth repeats the prior proof failure mode:** prevented by adding two cases to the existing owning fixture rather than building a new rebase harness or repeating complete source-free journeys.

## Migration Plan

No repository migration is required. After reviewed publication, rerun Dagster's existing installed launcher from its latest clean commit. Successful upgrade creates a fresh ordinary checkpoint. If the proof cannot uniquely establish equivalent managed state, the target remains unsupported.

## Documentation Plan

- **Canonical operator:** Update `docs/toolkit-setup.md` in the recognized-upgrade/recovery explanation to say a latest clean commit remains eligible after a linear content-preserving checkpoint rebase, while merge gaps or managed changes still refuse. This page owns trust and recovery detail.
- **Installed project owner:** Update `.openspec-kit/docs/getting-started.md` beside the repository-bound launcher instructions with the same concise usability rule and a link to canonical troubleshooting; do not add repair commands.
- **Entry points and mirrors:** Root `README.md`, installed `.openspec-kit/README.md`, and bootstrap commands remain unchanged because their existing upgrade links already route to these owners.
- **Proof:** Extend existing semantic documentation assertions only for the two new claims. Apply the in-context writing evaluation; no Fresh Reader is planned because the route and command remain unchanged.

## Open Questions

None.
