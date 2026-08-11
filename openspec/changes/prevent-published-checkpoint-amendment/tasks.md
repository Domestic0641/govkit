## 1. Strengthen checkpoint ownership and evidence

- [x] 1.1 Update the Operations checkpoint decision and procedure so every
  amendment captures the predecessor and intended tree, resolves one publishing
  remote by explicit precedence, permits only the unambiguous common topology,
  performs one refresh, checks ancestor containment, records the bounded
  current-ref claim, and fails closed on positive or unreliable evidence.
- [x] 1.2 Make the fresh publication-evidence procedure its own numbered action
  immediately before final safety verification and amendment; remove the
  post-amendment publication recheck and retain the concurrency limitation.
- [x] 1.3 Reconcile only direct lifecycle skill consumers that need a thin
  clarification, preserving Operations as the sole decision owner and the
  normal one-durable-commit behavior for current-ref-safe work.
- [ ] 1.4 Place the complete numbered ordinary-Git procedure in its own sibling
  section while retaining the step-8 link to publication-evidence detail.

## 2. Add user-controlled Sync protection

- [x] 2.1 Remove the delivered fast-forward-only amendment-safety material from
  `.openspec-kit/docs/getting-started.md` and `.openspec-kit/README.md`; retain
  only a concise defense-in-depth limitation in canonical Operations mechanics.

## 3. Checkpoint approved improvement captures

- [x] 3.1 Fold approved improvement writes into the same shared Operations
  checkpoint framework used by other workflows, and keep
  `osgk-improvement-capture` a thin consumer so each verified
  owner-approved new or enhanced packet stages only its exact paths, validates
  them, and creates one local `improvement: <short description>` commit before
  reporting durable capture; require the pre-write confirmation to disclose
  the local commit effect and proposed message.
- [x] 3.2 Preserve the post-write fidelity and overlap stops: leave unresolved
  or inseparable state uncommitted and report it exactly; also stop on an
  unavailable Git repository or identity or failed commit, and keep separable
  unrelated dirt unstaged.
- [x] 3.3 Update improvement-proposal guidance to explain that each later
  approved enhancement creates a new checkpoint and that local commit authority
  grants no branch, push, draft-PR, promotion, or lifecycle effect.

## 4. Prove the safety behavior

- [x] 4.1 Implement and run `Automated Evidence 1` with disposable repositories
  and bare remotes for local-only state, the supported common topology,
  already-published ancestor containment, differing fetch/push endpoints,
  restricted refspecs, multiple remotes, unavailable state, and a
  published-then-moved ref limitation.
- [x] 4.2 Implement and run `Automated Evidence 2`, proving one distinct
  pre-amendment publication action and absence of a post-amendment recheck.
- [x] 4.3 Implement and run `Automated Evidence 3` for ordinary unpublished
  one-commit convergence and thin lifecycle consumers without a duplicate
  checkpoint ladder.
- [x] 4.4 Run `Automated Evidence 4`: focused tests, the supported source suite,
  strict OpenSpec validation, documentation link and structure checks, and
  `git diff --check`; record commands, results, and limitations in
  `evidence.md`.
- [x] 4.5 Run a documentation fresh-reader check over canonical amendment
  mechanics and the thin Improvement Capture consumer; confirm onboarding and
  README no longer carry the internal feature. Record the result under
  Automated Evidence 4.
- [ ] 4.8 Prove the publication-evidence and complete procedure headings are
  siblings and rerun focused, strict, and diff validation.
- [x] 4.6 Implement and run `Automated Evidence 5` for new and enhanced packet
  capture, exact-path staging with unrelated dirt, mismatch and overlap stops,
  distinct enhancement commits, and absence of remote or lifecycle effects.
- [x] 4.7 Prepare `Human Acceptance 1` as pending for the owner's post-review
  confirmation that refusal and the concurrency limitation are understandable, actionable, and
  preserve one-commit convergence when safe.
