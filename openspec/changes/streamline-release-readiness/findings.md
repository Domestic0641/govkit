# Change Review findings: streamline release readiness

## Preflight

- **Entry provenance:** automatic from Change Execute checkpoint `662e69a`,
  tree `2ef8fc2`, with reviewed-plan base `02dfcb3`.
- **Coverage:** `new`; first delivery with no earlier delivery-review baseline.
- **Rigor:** Focused. The implementation coordinates irreversible tag
  publication, while all publication tests remain confined to disposable
  repositories.
- **Stage 1:** isolated read-only reviewer. Producer Codex `gpt-5.6-sol` low;
  selected/requested reviewer `gpt-5.6-sol` medium. Actual reviewer model and
  reasoning were not exposed; no fallback or follow-up occurred.
- **Scope:** all nine delivered paths, two additive requirements/eight
  scenarios, exact identity/authority/ref effects, failure and recovery,
  documentation, tests, evidence, and archive applicability.

## Review Finding 1: Publication can differ from disclosed identity

- **Severity/claim:** high. `publishCandidate` used a previously captured tag
  object across the confirmation boundary and pushed the live tag ref. A
  disposable reproduction retagged during confirmation; the remote received a
  different object from the one disclosed, and the mismatch was detected only
  after the irreversible effect without immutable-publication diagnostics.
- **Stage 2 assessment:** verified. This violates exact revalidation,
  publication authority, and partial-success recovery.
- **Disposition:** accept; local correction. Reinspect after confirmation,
  require every disclosed fact unchanged, push the verified object ID to the
  exact tag ref, and classify every post-attempt remote state.
- **Roadmap effect:** none; standalone delivery correction preserves the plan.

## Review Finding 2: Nonzero push can hide an immutable remote effect

- **Severity/claim:** high. A transport can return nonzero after the receiver
  accepts the ref. Current control flow throws before rereading the remote and
  could falsely report that no canonical effect occurred.
- **Stage 2 assessment:** verified from control flow; a live network ambiguity
  was not induced.
- **Disposition:** accept; local correction. Query the exact canonical ref
  after every push attempt and classify no effect, exact publication, or
  unexpected effect with immutable partial-success diagnostics.
- **Roadmap effect:** none.

## Review Finding 3: Preparation does not qualify the tagged candidate clone

- **Severity/claim:** high. Checks run in the working checkout before tag
  creation; only post-publication verification uses a fresh clone. The
  accepted prepublication candidate requirement and task 3.2 require a normal
  full clone detached at the unpublished tag with identity/setup proof.
- **Stage 2 assessment:** verified structural omission. Existing evidence
  proves the working commit, not the tag-selected clone journey.
- **Disposition:** accept; local correction. After tagging, clone locally with
  normal full-clone semantics, detach at the tag, verify object/commit/tree,
  complete history and cleanliness, run the full release checks, and prove
  cleanup before stopping for review.
- **Roadmap effect:** none.

## Review Finding 4: Negative-path and cleanup proof is overstated

- **Severity/claim:** medium. Focused tests lack shallow/partial source cases,
  and timeout coverage does not observe process-group termination although
  tasks/evidence claim incomplete-source and cleanup proof.
- **Stage 2 assessment:** verified evidence-completion defect.
- **Disposition:** accept; local correction. Add shallow/promisor refusals and
  observable process-group cleanup; update evidence to actual results.
- **Roadmap effect:** none.

## Stage 2 route

All four findings preserve the reviewed plan, are confined to the approved
implementation/test/evidence paths, add no permission or external effect, and
leave no consequential choice. The original owner invocation supplied exact
execution authority for these requirements. Route one consolidated correction
to Change Execute, then return automatically for bounded Change Review.

## Consolidated remediation return

- **Review Finding 1:** corrected. Publication reinspects source, tag object,
  commit/tree, endpoint, and canonical absence immediately after confirmation,
  refuses any drift, and pushes the verified object ID rather than a live ref.
- **Review Finding 2:** corrected. Every push attempt is followed by canonical
  ref reconciliation. Nonzero/exact publication and unqueryable outcomes carry
  immutable-effect diagnostics; no-effect failure remains distinct.
- **Review Finding 3:** corrected. Preparation creates the candidate in a
  disposable `--no-local` normal full clone, detaches and verifies identity,
  history and cleanliness, runs the unique complete check inventory there,
  transfers the exact verified tag object only after success, and cleans up.
- **Review Finding 4:** corrected. Focused tests now cover shallow and promisor
  refusal and require observed process-group exit after prompt timeout.
- **Changed paths:** `scripts/release.mjs`, `tests/release-command.test.mjs`,
  `tests/pty-interaction.mjs`, `docs/release-readiness.md`, this findings record,
  and `evidence.md`. Protected plan meaning and roadmap state remain unchanged.
- **Return:** automatic bounded Change Review.

## Bounded Change Review result

- Review Findings 1–4 are verified corrected by focused tests and direct code,
  documentation, and evidence inspection. No new release-owned defect is
  identified.
- Archive applicability remains exact: the two additive requirements preserve
  the accepted release-readiness scenarios. Strict accepted-spec and
  all-change validation pass; focused release/documentation/distribution tests
  and `git diff --check` pass.
- Acceptance readiness is not yet stable because dependent concurrent commits
  `6981e4f` and `5efa8f2` make the required complete-suite phase fail 2 of 115
  unrelated improvement-organization cases. Since the release command is
  correctly fail-closed, a final one-command candidate cannot prepare on the
  current repository state.
- **Disposition:** concrete inseparable evidence-dependency blocker. Preserve
  the release correction and return control without changing the concurrent
  change. Resume bounded Change Review after its owner restores the complete
  suite, repeating only the full-suite and one-command preparation evidence.
