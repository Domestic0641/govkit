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

## Automated Evidence 2: Publication check occurs once before amendment

- **Command:** `node --test tests/first-usable-release.test.mjs`.
- **Observation:** Structural proof requires step 8 to contain only the linked
  fresh publication-evidence action, step 9 to perform final verification, and
  step 10 to amend. It rejects any immediate post-amendment observation,
  second no-refresh check, or `stop-after-amend` decision path.
- **Result:** `passed`.
- **Limitation:** Another process can publish after the fresh check; the
  procedure states this interval and does not claim to close it.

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

- **Result:** `passed`.
- **Owner decision:** `complete` after the final plain-language explanation of
  the checkpoint decision table and numbered procedure relationship.
- **Required decision:** After Change Review, the owner confirms that published
  stops, the remaining concurrency limitation, fast-forward-only guidance, safe
  one-commit convergence, and local improvement checkpoints are understandable
  and keep remote and lifecycle effects separate.

## Change Review

- **Entry:** automatic from Change Execute at `ebd1996` with `new` coverage and
  isolated read-only Stage 1.
- **Findings:** Review Findings 1–2 identified incomplete real-Git topology and
  improvement-stop proof. Both were accepted, corrected in one bounded Execute
  return, and passed context-integrated bounded recheck.
- **Result:** `passed`; delivery is stable and acceptance-ready.
- **Acceptance status:** `passed`; the owner explicitly instructed `complete`
  after the final bounded review and explanation.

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

### Delivery recheck after owner correction

- **Automated Evidence 3:** `passed`. Structural checks confirm one shared
  Operations checkpoint table/procedure and no separate approved-improvement
  section; Improvement Capture supplies only its exact inputs and stops.
- **Automated Evidence 4:** `passed`. Focused 25-test and complete source suites,
  strict change/repository validation, documentation checks, and
  `git diff --check` pass. A `fresh-reader` (`gpt-5.6-terra`, low) reconstructed
  the shared route, thin consumer, new enhancement commit, and no-remote rules;
  it confirmed onboarding and README omit internal amendment mechanics and
  returned no finding.
- **Automated Evidence 5:** `passed`. Existing successful and failure fixtures
  remain valid because only checkpoint ownership and documentation placement
  changed; exact packet commits, distinct enhancement commits, zero-commit
  stops, and remote absence are preserved.
- **Human Acceptance 1:** remains `pending`; no acceptance is inferred.
- **Originating Change Review:** bounded recheck `passed` at delivery
  `969ead2`; Feedback Item 1 is resolved and the corrected delivery is
  acceptance-ready.
- **Feedback Item 2:** Step 8 now explicitly invokes the separately explained
  publication-evidence procedure immediately before amendment. Focused
  structural proof covers the link and ordering; Human Acceptance remains
  pending.

## Owner correction after Feedback Item 2

- **Source:** Feedback Item 3 at reviewed checkpoint `4f7638f`.
- **Correction:** Remove the post-amendment publication recheck and make the
  linked fresh publication-evidence procedure a standalone numbered action
  immediately before final verification and amendment.
- **Invalidated evidence:** Automated Evidence 2–4 and Human Acceptance 1 are
  reopened. Automated Evidence 1 and 5 remain applicable because topology and
  Improvement Capture behavior do not change.
- **Bounded Plan Review:** `passed` at update checkpoint `cd17471`. The revised
  delta preserves the complete requirement and scenarios, makes the pre-check
  ordering explicit, removes the post-commit observation and its evidence
  promise, and leaves Automated Evidence 2–4 pending delivery recheck.

### Delivery recheck after Feedback Item 3

- **Automated Evidence 2:** `passed`. The focused suite proves the distinct
  step-8 link, step-9 verification, step-10 amendment, and absence of any
  post-amendment publication observation or decision branch.
- **Automated Evidence 3:** `passed`. One-commit convergence and the shared
  checkpoint owner remain unchanged.
- **Automated Evidence 4:** `passed`. The focused 24-test suite, complete
  68-test source suite, strict change and repository validation, and
  `git diff --check` all pass. A restricted `fresh-reader` check reconstructed
  the distinct step 8 check, step 9 verification, no post-commit recheck, the
  concurrency interval, and fast-forward-only defense in depth with no material
  ambiguity.
- **Human Acceptance 1:** remains `pending`; no acceptance is inferred.
- **Originating Change Review:** bounded recheck `passed` at working delivery
  `5e6334d`; Feedback Item 3 is resolved and the corrected delivery is
  acceptance-ready.

## Owner correction after Feedback Item 3

- **Source:** Feedback Item 4 at reviewed checkpoint `4043998`.
- **Correction:** Make the complete ordinary-Git procedure a sibling section of
  the publication-evidence explanation while preserving the step-8 link.
- **Invalidated evidence:** Automated Evidence 4 and Human Acceptance 1 are
  reopened; behavioral evidence remains applicable.
- **Bounded Plan Review:** `passed` at update checkpoint `d67977a`; the sibling
  heading is the minimum sufficient correction and behavioral evidence remains
  unchanged.

### Delivery recheck after Feedback Item 4

- **Structure:** `passed`. Operations now has sibling `### Establish current
  publication evidence before amendment` and `### Use the ordinary,
  inspectable Git procedure` headings. Step 8 retains the link to the former.
- **Validation:** `passed`. The focused 24-test suite, complete 73-test source
  suite, strict change and repository validation, and `git diff --check` pass.
- **Human Acceptance 1:** remains `pending`; no acceptance is inferred.
- **Originating Change Review:** bounded recheck `passed` at working delivery
  `ab30248`; Feedback Item 4 is resolved and the corrected delivery is
  acceptance-ready.

## Completion

- **Human Acceptance:** `passed`; the owner instructed `complete` after the
  final reviewed delivery and plain-language checkpoint-procedure explanation.
- **Archive transaction:** `passed`; OpenSpec archived the change as
  `2026-08-11-prevent-published-checkpoint-amendment`, adding one requirement
  and modifying one requirement in `governed-review`, with no removal or rename.
- **Accepted specification:** `passed`; the merged specification contains the
  complete checkpoint requirement, sibling procedure scenario, and approved
  Improvement Capture checkpoint requirement.
- **Roadmap effect:** `not applicable`; this is a standalone change with no
  active roadmap relationship or successor effect.
- **Link effect:** `not applicable`; the active change contained no Markdown
  link or image destinations requiring relocation rewrites.
- **Validation:** strict repository OpenSpec validation and the focused 24-test
  suite passed after archive; `git diff --check` passed after normalizing the
  archive transaction's trailing blank line.
- **Limitation:** completion creates only a local checkpoint; it grants no push,
  publication, deployment, or release authority.
