## 1. Rebased-equivalent v2 recognition

- [x] 1.1 Refactor v2 checkpoint selection into disjoint fully bound exact-parent and strict-descendant candidate sets; prefer exactly one exact candidate and otherwise accept exactly one rebased-equivalent candidate.
- [x] 1.2 Require applied-from and candidate on one bounded first-parent chain, reject merge gaps, inspect every intervening edge for managed-path changes including change-then-restore, and preserve every malformed, ambiguous, dirty, plan, source, identity, and unsupported refusal without reading product contents or rewriting state.

## 2. Focused evidence

- [x] 2.1 Extend the existing Toolkit Sync test family with compact cases for linear content-preserving rebase success, exact precedence, multiple equivalents, merge rejection, missing/out-of-bound lineage, intervening managed change followed by restoration, and one wrong bound identity/source; reuse existing post-checkpoint drift and apply coverage.
- [x] 2.2 Run the affected Toolkit Sync checks, focused documentation checks, strict OpenSpec validation, inventory validation, syntax checks, and `git diff --check`; run no acquisition, release, or integration family unless its named boundary changes.

## 3. Guidance and delivery

- [x] 3.1 Update `docs/toolkit-setup.md` and `.openspec-kit/docs/getting-started.md` to state that latest clean `HEAD` after a linear content-preserving checkpoint rebase remains upgradeable while merge gaps or managed drift refuse; extend existing semantic documentation assertions.
- [x] 3.2 Create findings/evidence records, apply the in-context writing evaluation, reconcile the modified requirement against every accepted scenario, checkpoint delivery, and hand it to Change Review.
- [x] 3.3 Preserve the successful real Dagster rebase acceptance, record the contradicted same-invocation Pi handoff under its surviving Pi owner, and perform no further publication, Dagster mutation, or obsolete checkpoint work.
