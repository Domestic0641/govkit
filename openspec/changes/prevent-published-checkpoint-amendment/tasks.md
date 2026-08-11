## 1. Strengthen checkpoint ownership and evidence

- [ ] 1.1 Update the Operations checkpoint decision and procedure so every
  amendment captures the predecessor and intended tree, discovers and refreshes
  relevant publishing remotes, records safe publication evidence, and fails
  closed on positive, unavailable, ambiguous, or stale evidence.
- [ ] 1.2 Add the immediate post-amendment predecessor check and exact local
  recovery route that preserves a newly published predecessor and intended
  final tree in one fast-forward successor without merging, rewriting a remote,
  or creating one commit per correction.
- [ ] 1.3 Reconcile only direct lifecycle skill consumers that need a thin
  clarification, preserving Operations as the sole decision owner and the
  normal one-durable-commit behavior for provably unpublished work.

## 2. Add user-controlled Sync protection

- [ ] 2.1 Update the getting-started guidance and smallest necessary summary or
  link to recommend repository-local fast-forward-only pull, explain the
  visible divergence stop, and state that the Kit neither changes Git
  configuration nor replaces amendment checks.

## 3. Prove the safety behavior

- [ ] 3.1 Implement and run `Automated Evidence 1` with disposable repositories
  and bare remotes for local-only unpublished, already-published, and
  unavailable or ambiguous publication-state cases.
- [ ] 3.2 Implement and run `Automated Evidence 2` for publication during the
  check/amendment window, verifying identical intended tree, fast-forward
  ancestry, one successor, no recovery merge, and unchanged remote ref.
- [ ] 3.3 Implement and run `Automated Evidence 3` for ordinary unpublished
  one-commit convergence and thin lifecycle consumers without a duplicate
  checkpoint ladder.
- [ ] 3.4 Run `Automated Evidence 4`: focused tests, the supported source suite,
  strict OpenSpec validation, documentation link and structure checks, and
  `git diff --check`; record commands, results, and limitations in
  `evidence.md`.
- [ ] 3.5 Run a documentation fresh-reader check over the unsafe-amendment and
  fast-forward-only guidance and record its configuration, findings,
  dispositions, result, and limitations under `Automated Evidence 4`.
- [ ] 3.6 Prepare `Human Acceptance 1` as pending for the owner's post-review
  confirmation that refusal and race recovery are understandable, actionable,
  and preserve one-commit convergence when safe.
