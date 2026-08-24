# Delivery evidence

## Automated Evidence 1: The experiment is worthwhile and ready before scoring

- **Result:** valid pre-score stop. No qualification canary, pilot, or scored
  call ran; the live-call ledger remains `0 / 14` overall and `0 / 6` for
  qualification.
- **Decision horizon:** 2,000 future qualifying local create checkpoints. The
  pre-authoring history count was 385 governed lifecycle checkpoints dated
  2026-08-01 through 2026-08-23. It is local incidence, not a claim about
  other repositories or future adoption.
- **Counterevidence:** the two removed checkpoint experiments and the archived
  invalid OpenSpec-preflight positive control provide no admissible comparison
  or reusable implementation/protocol identity. The inadmissible predecessor
  observations only suggested a possible zero-to-one fewer interaction and
  roughly six seconds of elapsed saving; they establish no effect.
- **Cost gate:** build through review, apparatus, qualification, analysis, and
  review are capped at three maintainer-hours. Retained tests and one year of
  maintenance have a separate one-hour allowance. The all-in ceiling is four
  hours and fourteen live calls; qualification may use at most six calls.
- **Break-even calculation:** for an estimated all-in effort `E` seconds, the
  required lower-bound whole-task saving is `E / 2,000` seconds per qualifying
  use. At the four-hour ceiling it is `14,400 / 2,000 = 7.2` seconds per use;
  the three-hour work cap contributes at most `10,800 / 2,000 = 5.4` seconds
  and the retained-test/maintenance allowance contributes `3,600 / 2,000 =
  1.8` seconds. The roughly six-second inadmissible predecessor observation
  cannot repay the 7.2-second maximum-ceiling requirement and proves no lower
  bound. More importantly, execution did not durably freeze a smaller credible
  numeric estimate before implementation began. That missed pre-build gate
  cannot be repaired after observing implementation work, so the experiment
  stops before any live qualification or scored dispatch.
- **Frozen identities:** apparatus `git-checkpoint-readiness-v1`; runner
  `git-checkpoint-readiness-runner-v1`; sanitizer
  `git-checkpoint-readiness-sanitizer-v1`; parser
  `git-checkpoint-readiness-parser-v1`; scorer
  `git-checkpoint-readiness-scorer-v1`; summary lock
  `git-checkpoint-readiness-summary-lock-v1`; initial setup `setup-v1`;
  permitted pre-score successor `setup-v2`; corpus
  `git-checkpoint-create-corpus-v1`; protocol
  `git-checkpoint-create-protocol-v1`; scored generation
  `git-checkpoint-create-generation-v1`.
- **Model setting:** requested experimental worker model is `gpt-5.6-terra`
  with `medium` reasoning. The requested orchestrator setting was
  `gpt-5.6-sol` with `low` reasoning. Both are selected/requested only: current
  configuration discovery returned `missing_codex_home`, and the host exposed
  no independently verifiable actual model, reasoning, executable/version, or
  runtime identity. The frozen protocol requires that identity before
  qualification, providing a second independent stop before live calls.
- **Containment:** every future call must use the frozen change-local runner,
  mounted disposable repository identity, bounded diagnostics, final redaction,
  no shell, and no unapproved external effect. No live model call is authorized
  by this record.
- **Terminal consequence:** prepare Change Update to withdraw the complete
  delta, set `skip_specs: true`, replace the remaining ledger with terminal
  removal and evidence tasks, and preserve this apparatus plus sanitized
  deterministic evidence. No scored generation terminal state or comparison
  exists.

## Automated Evidence 2: The CLI is exact and read-only

- **Result:** narrower deterministic implementation evidence passed, without
  establishing experiment value. `node --test
  tests/git-checkpoint-create-preview.test.mjs` passed 5 tests covering a real
  exact preview, closed input and resource bounds, byte-exact staged paths and
  caller order, stale/unknown/detached/unborn states, hostile configuration,
  bounded output, and protected-state preservation. Repository-wide
  `node --test tests/*.test.mjs`, strict OpenSpec validation, JSON parsing,
  syntax checks, inventory validation, and `git diff --check` also passed.
  The experimental command and focused test are removal candidates, not a
  retained capability.

## Automated Evidence 3: One scored generation reaches an honest result

- **Result:** no generation started and no comparison exists. `experiment/`
  freezes the corpus, assignments, packets,
  response schema, terminal precedence, containment, redaction, and
  summary-admission mechanics before dispatch. It records no attempts and no
  comparison. Its known-answer state-machine suite passed 7 tests. The valid
  pre-score stop makes all eight recorded assignments permanently undispatched
  for this setup.
- **Recovery limit:** only one pre-score successor (`setup-v2`) is permitted
  for a named runner, telemetry, parser, diagnostic, or summary-lock defect;
  it repeats affected qualification checks and remains inside the six-call
  qualification ceiling. No scored successor, repair, resume, replacement, or
  rerun is allowed.

## Automated Evidence 4: The terminal repository matches the result

- **Result:** terminal removal is required but not yet authorized through
  Change Update. No inventory entry, installed/distributed surface, accepted
  capability, or scored result exists. The exact correction packet is: remove
  `scripts/git-checkpoint-create-preview.mjs` and
  `tests/git-checkpoint-create-preview.test.mjs`; preserve change-local
  apparatus and evidence; withdraw the complete delta; set `skip_specs: true`;
  replace pending build/comparison/retention tasks with removal, absence,
  validation, review-evidence, and Human Acceptance preparation tasks.

## Human Acceptance 1: The owner decides whether the CLI earns retention

- **Result:** pending after independent Change Review. No acceptance decision
  is requested or implied by apparatus preparation.

## Terminal-removal plan review

- **Result:** passed. Automatic bounded Plan Review verified the corrected
  removal plan against the stable `ee113ded` baseline and its predeclared
  terminal route.
- **OpenSpec:** Version 1.8.0 reports a complete nine-task plan, two completed
  stop-preservation tasks, `skip_specs: true`, zero delta requirements, and
  strict validation success.
- **Preserved evidence:** The live-call ledger remains zero; the generation
  never started; no comparison or retention result exists; deterministic CLI
  and apparatus checks remain narrower technical evidence only.
- **Acceptance preview:** Automated Evidence 1–3 remain pending for removal
  delivery. Human Acceptance 1 remains pending until independent Change Review
  verifies the removed terminal state.
- **Limitation:** The prototype CLI, focused test, and change-local apparatus
  remain untracked execution state at this review checkpoint. Plan Review does
  not delete, retain, accept, or checkpoint those implementation paths.
