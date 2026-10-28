# Template proposals: frame (pass 4b, for the owner to apply)

Moved out of `for-owner.md` in pass 5b to keep that sheet to a page; the wording is unchanged. `templates/` is not edited by this work. Pass 5b changed one word: the batch rule is schema §3 "Batches and interruption", not invariant 14 (audit AU9).

- **`templates/change-ledger/review.md`.** No new property: the properties stay subject, coverage, rigor, result, execution-approved (the round number is body text, A7; no command reads the selection chain or the decision from the entry, `reviewer-dispatch` writes them). Replace the "Coverage and rigor" section's instruction line with two sections:

  ```
  ## Coverage and rigor
  The reviewed commit and the baseline. Why this coverage and rigor (rule review.rigor), with the evidence for scope, risk, complexity, uncertainty, reversibility, invalidated claims, credible alternatives and direct provability. The round number within the current count: round 1 opens a count, each later round in the count follows one correction, and owner direction starts a new count at 1.

  ## Isolation
  Whether this action's review steps ran isolated in review.worker (the action's Isolation field, rule review.isolation; only review.plan and review.delivery carry it, and a self-check entry says none). When they did: the selection source (an owner-named pair, or the role and tier through model-roles); the selected pair after validation; the requested pair sent to the harness; the actual pair the harness independently reported or observed, or "unknown" when no independent source exposes it (neither the selection nor matching selected and requested values establish it); any override, frozen-condition conflict, unsupported choice or request mismatch; the validation report reviewer-dispatch returned; for a flagged result, the decision (usable, with the format problems as limitations; or unusable, with the reason); the containment limits disclosed with the result.
  ```

  Source: G52 (R316–R321, R1724, R1843, R1865), G45 (R309, R311–R313, R1844, R1851). Checked in pass 4c against the review entry `framework.md` gives the gate actions and the batch rule (schema §3, "Batches and interruption"): the Lines section already holds one line per reviewed step in step order, so a gate action's batch (`review-chain` and `review-plan`) needs no new section; the `execution-approved` property is set by `review.plan › execute-now-or-hold`; only the Isolation section's first sentence changed, from "any check" to the action's review steps, since isolation is the action's field, not a step's.
- **`templates/change-ledger/completion.md`.** No property: the item's delivered status is derived from the entry's existence (`sequence-status`, M4), and no fact reads its body. Remove the section "## Roadmap reconciliation" and its line "The outcome." (M4: the sequence relationship is reviewed at every review and the item's status is derived). Replace the body with:

  ```
  ## Binding and checkpoints
  The initial binding (repository, change, branch, tip at entry) and the checkpoints the result relied on.

  ## Archive
  The archive location and the synchronization outcome.

  ## Integration

  ## Publication

  ## Cleanup

  ## Recovery
  Only after an abnormal stop. For dirty, untracked, failed, unmerged, occupied, missing or ambiguous state: repository, worktree, branch, tip, cleanliness, publication, the failed operation and the recovery owner.
  ```

  Source: G53 (R536); the Archive section's content detail (which specs were synchronized and what changed in them) is the complete workflow's (G5).
- **`templates/change-ledger/evidence.md`.** Replace the section "## Label" with:

  ```
  ## Number
  The stable number this evidence proves: the task's number in the tasks entry, or the intent's done item number for an item the owner observes. It never changes from its first record through review, acceptance, completion and archive.
  ```

  No property is needed for the catalogue as drafted. Optional: a `task` property (the task number) if the owner wants the tool to match evidence entries to tasks mechanically for `review.delivery`'s "every task's proof independently verified"; the number in the body suffices for the agent. Source: G53 (R1891, R1994), departure D3.

