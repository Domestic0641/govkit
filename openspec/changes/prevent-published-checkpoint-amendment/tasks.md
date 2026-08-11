## 1. Strengthen checkpoint ownership and evidence

- [ ] 1.1 Update the Operations checkpoint decision and procedure so every
  amendment captures the predecessor and intended tree, resolves one publishing
  remote by explicit precedence, permits only the unambiguous common topology,
  performs one refresh, checks ancestor containment, records the bounded
  current-ref claim, and fails closed on positive or unreliable evidence.
- [ ] 1.2 Add the immediate cheap post-amendment predecessor observation and
  exact stop report for a same-repository publication race, with no automatic
  successor, ref move, merge, reset, push, or history rewrite.
- [ ] 1.3 Reconcile only direct lifecycle skill consumers that need a thin
  clarification, preserving Operations as the sole decision owner and the
  normal one-durable-commit behavior for current-ref-safe work.

## 2. Add user-controlled Sync protection

- [ ] 2.1 Update the getting-started guidance and smallest necessary summary or
  link to recommend repository-local fast-forward-only pull, explain the
  visible divergence stop, and state that the Kit neither changes Git
  configuration nor replaces amendment checks.

## 3. Prove the safety behavior

- [ ] 3.1 Implement and run `Automated Evidence 1` with disposable repositories
  and bare remotes for local-only state, the supported common topology,
  already-published ancestor containment, differing fetch/push endpoints,
  restricted refspecs, multiple remotes, unavailable state, and a
  published-then-moved ref limitation.
- [ ] 3.2 Implement and run `Automated Evidence 2` for publication during the
  check/amendment window from the same repository, verifying detection and an
  exact stop report with no automatic successor, ref move, merge, or remote
  mutation.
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
  confirmation that refusal and race stops are understandable, actionable, and
  preserve one-commit convergence when safe.
