# Delivery evidence

## Automated Evidence 1: Unpublished proof is fresh and remote-aware

- **Command:** `node --test tests/first-usable-release.test.mjs`.
- **Observation:** The focused 24-test suite passed. Disposable repositories
  and bare remotes cover local-only state, common mapped-remote state, ancestor
  containment, differing endpoints, multiple remotes or URLs, restricted
  refspecs, multiple remotes, fetch failure, former publication followed by ref
  deletion, and the bounded current-ref claim. Positive or
  unreliable evidence stops or selects the consolidated-successor boundary;
  no result claims historical non-publication.
- **Result:** `passed`.
- **Limitation:** The fixtures cover the reviewed topology set but do not
  certify every Git configuration or historical publication destination.

## Automated Evidence 2: Publication races stop without automatic recovery

- **Command:** `node --test tests/first-usable-release.test.mjs`.
- **Observation:** A disposable repository and bare remote captured a
  predecessor, amended locally, published the predecessor from that same
  repository during the window, observed `origin/main` at the predecessor, and
  retained the amended `HEAD`. The route was `stop-after-amend`; no successor,
  merge, reset, push of the amended commit, or ref recovery occurred.
- **Result:** `passed`.
- **Limitation:** A different clone's push remains invisible until fetch, as the
  delivered guidance states.

## Automated Evidence 3: One-commit convergence remains the normal path

- **Command:** `node --test tests/first-usable-release.test.mjs`.
- **Observation:** Structural assertions preserve Operations as the checkpoint
  owner, the mutation-prefixed amendment path, the manual record-only exception,
  and the single consolidated-successor limit. The local-only and reliable
  current-ref cases select amendment.
- **Result:** `passed`.
- **Limitation:** Structural checks do not certify universal agent behavior.

## Automated Evidence 4: Source and guidance remain coherent

- **Commands:** focused tests, `node --test tests/*.test.mjs`, strict change and
  repository OpenSpec validation, documentation tests, and `git diff --check`.
- **Observation:** Focused tests passed; the complete source suite exited
  successfully; strict validation passed for the change and all repository
  items; documentation/link checks and diff checks passed.
- **Fresh-reader profile:** `fresh-reader`, Codex internal subagent; Producer
  `gpt-5.6-sol` low; selected/requested/actual `gpt-5.6-terra` low.
- **Fresh-reader observation:** The reader reconstructed fresh fail-closed
  publication evidence, the no-recovery race stop, user-controlled
  `pull.ff=only`, disclosed exact-path improvement commits, distinct enhancement
  commits, and every remote/lifecycle boundary. Both unsafe requests stopped.
  Its suggested compact restatements and reciprocal link were nonblocking and
  rejected as unnecessary duplication; the normative passages already state
  the same rules and limitation explicitly.
- **Result:** `passed`.
- **Limitation:** The reader saw only the restricted documentation packet.

## Automated Evidence 5: Approved improvement captures receive exact local checkpoints

- **Command:** `node --test tests/first-usable-release.test.mjs`.
- **Observation:** A disposable repository created a new packet checkpoint and
  a distinct later enhancement checkpoint with `improvement:` messages. Only
  the packet path was staged; unrelated dirt remained untracked and unstaged;
  history contained two commits; no remote existed. Structural flow checks
  preserve the separate remote authorization gate. Five disposable stop
  fixtures—mismatch, failed validation, unavailable identity, failed commit,
  and inseparable overlap—retained exact untracked packet state, an empty
  index, and zero commits.
- **Result:** `passed`.
- **Limitation:** The failure fixtures observe the required no-commit residual
  state but do not emulate every possible Git error message.

## Human Acceptance 1: Unsafe amendment failure is understandable and actionable

- **Result:** `pending`.
- **Required decision:** After Change Review, the owner confirms that published
  and race stops, qualified recovery, fast-forward-only guidance, safe
  one-commit convergence, and local improvement checkpoints are understandable
  and keep remote and lifecycle effects separate.

## Change Review

- **Entry:** automatic from Change Execute at `ebd1996` with `new` coverage and
  isolated read-only Stage 1.
- **Findings:** Review Findings 1–2 identified incomplete real-Git topology and
  improvement-stop proof. Both were accepted, corrected in one bounded Execute
  return, and passed context-integrated bounded recheck.
- **Result:** `passed`; delivery is stable and acceptance-ready.
- **Acceptance status:** `pending`; Human Acceptance 1 requires the owner's
  explicit post-review decision.

## Owner correction after review

- **Source:** Feedback Item 1, approved with “continue”.
- **Invalidated evidence:** Automated Evidence 3–5 and Human Acceptance 1 are
  pending recheck because checkpoint ownership and documentation placement are
  changing. Automated Evidence 1–2 remain valid: publication topology and race
  behavior are unaffected.
- **Preserved behavior:** exact local packet commits, distinct enhancement
  history, failure stops, publication safety, and remote/lifecycle boundaries.
- **Bounded Plan Review:** `passed` at update checkpoint `c61ec4a`; no new
  finding. Automated Evidence 3–5 remain pending delivery recheck.
