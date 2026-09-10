# Change Findings

## Feedback Item 1: Human Acceptance was placed in the delivery ledger

- Source: owner feedback during active execution against plan checkpoint
  `f18c4ef6c17a8a88af9abeb1af11bf1732e8a40b`.
- Evidence: task 4.3 required execution to present prompts and record the Human
  Acceptance result even though the shared complete-plan rule keeps Human
  Acceptance out of the delivery ledger.
- Assessment and disposition: blocking plan defect; accepted as a plan
  correction.
- Authority and route: the owner approved the exact Change Update -> Plan
  Review -> Change Execute -> Change Review sequence.
- Resolution: the corrected plan permits execution to prepare the acceptance
  packet, reserves its presentation and the owner's result for Change Review,
  and adds this observed failure to the bounded readiness evidence used by
  Change Initiate and Plan Review Preflight.
- Preserved meaning and limitations: the standalone outcome and Human
  Acceptance 1 claim remain unchanged. The correction adds no roadmap,
  publication, completion, or acceptance authority and its planned evidence
  remains bounded to the three observed artifact failures.
- Plan Review return: bounded Preflight inspected the schema-reported proposal,
  design, five delta paths, and complete task ledger. The corrected task is a
  delivery-only preparation unit, the Change Initiate and Plan Review deltas
  express the same rejection condition, strict OpenSpec validation and
  `git diff --check` pass, and no new choice or blocking finding remains. The
  corrected plan is stable for resumed execution; Human Acceptance remains
  pending in Change Review.

## Change Review configuration

- Entry provenance: automatic handoff from Change Execute.
- Coverage and rigor: new delivery, Focused.
- Stage 1 mode: isolated, fresh-context, read-only.
- Owner selection source: current owner Direction, `Sol low`.
- Selected and requested configuration: `gpt-5.6-sol`, reasoning `low`.
- Actual runtime identity: unavailable; the harness exposed no independent
  runtime model or reasoning identity.
- Reviewed checkpoint: `3e329b6180697e99daf3312c2d0cb0ee0b125442`.

## Review Finding 1: Cleanup follows terminal merge-message finalization

- Evidence: Change Complete step 12 finalizes the merge message with a verified
  cleanup result, while step 13 performs cleanup. The design, governed-work
  delta, and canonical Operations procedure require cleanup to finish first.
- Assessment and disposition: blocking correctness defect; accepted as an
  implementation-only correction.
- Route: one bounded Change Execute correction, then return to this Change
  Review.
- Required resolution: perform successful cleanup before finalizing the still-
  unpublished, dependency-free merge message; reverify its tree and parents;
  add a focused ordering assertion.

## Review Finding 2: Human Acceptance packet is incomplete

- Evidence: task 4.3 and Human Acceptance 1 require concrete prompts from the
  focused fixtures. The delivered evidence has outcome summaries but omits the
  full requested observation, expected result, supporting observation, and
  safe alternatives for publication, correction, acceptance continuation, and
  recovery.
- Assessment and disposition: blocking evidence defect; accepted as an
  implementation-only evidence correction.
- Route: include it in the same bounded Change Execute correction and return to
  this Change Review.
- Required resolution: complete the durable acceptance packet while leaving
  presentation, response collection, inference, and acceptance recording in
  Change Review.

## Review Finding 3: Validation evidence is not reproducible enough

- Evidence: the evidence record reports aggregate results but omits the exact
  commands, reviewed checkpoint, and fixture-level observations needed to
  reproduce the claims.
- Assessment and disposition: evidence warning; accepted into the same bounded
  correction because it directly supports acceptance readiness.
- Route: Change Execute, then return to this Change Review.
- Required resolution: record exact focused and full-suite commands, OpenSpec
  validation and version, checkpoint, relevant observations, and the precise
  environment limitation. The full-suite failure remains a limitation unless
  independently resolved.

## Bounded correction review

Correction checkpoint: `c1602a05ec3ec695e6ff902731bf20fb7ef60ce3`.

- Review Finding 1 resolved: Change Complete now performs cleanup before
  terminal merge-message finalization, and the focused test asserts that order.
- Review Finding 2 resolved: Human Acceptance 1 now contains four concrete
  prompts with their fixture observation, requested owner observation,
  expected result, and safe alternative. Presentation and response recording
  remain with Change Review.
- Review Finding 3 resolved: the evidence record now contains exact commands,
  checkpoint identities, fixture observations, OpenSpec 1.8.0 identity, and the
  initial environment limitation. The dependency-correct full-suite rerun
  passed 235 of 235 tests.
- Revalidation: 23 of 23 affected focused tests passed; structured OpenSpec
  preflight, strict validation, and `git diff --check` passed. The full suite
  passed 235 of 235 tests with the linked worktree using the repository's
  installed dependencies through a temporary symlink removed after the run.
- Stage 2 disposition: all findings resolved. Automated Evidence 1–4 are
  supported within their recorded conditions. No blocking delivery, plan,
  roadmap, proof, or acceptance-readiness finding remains. Human Acceptance 1
  is ready for explicit owner assessment and remains pending.

## Final bounded correction review

Correction checkpoint: `08d3c0769b8947a7f81d177d1816236082d6dd2a`.

The repeated Plan Review gate sentence was removed. The retained sentence still
blocks stability, acceptance preview, rigor selection, reviewer configuration,
packet freeze, and dispatch when the shared readiness result fails. The focused
readiness and plan-obligation suite passed 8 of 8 tests; strict OpenSpec
validation and `git diff --check` passed. This wording-only correction changes
none of the four Human Acceptance prompts, their evidence, their consequences,
or the owner's explicit acceptance recorded at `324a871`; that acceptance
remains valid. No new finding or acceptance-readiness issue remains.

## Exact-inventory correction review

Correction checkpoint: `64ab85b7e0345898e547faa40a00256f84b2e6d2`.

Automatic Preflight classified the correction as `bounded` against reviewed
plan checkpoint `76cd131`. The four changed paths and their direct effects are
fully known, the task ledger is complete at 31 of 31, and the change remains a
standalone result with no roadmap effect. Context-integrated Stage 1 verified
that the shared readiness owner now requires exact inventories and
content-preserving transformation results to be derived from actual source
artifacts before a later lifecycle operation applies them.

The focused case applies the reviewed normalization to the actual Plan Review
delta. It rejects the stale 12-title declaration by identifying `Preflight
fails before reviewer selection` and `Isolated reviewer exposes a missed
eligibility defect`, removes only the later occurrences of the four reviewed
duplicate scenarios, and preserves the first occurrences, scenario order,
intervening requirement paragraphs, and all 14 unique titles. This is the
smallest implementation that closes the approved defect; it adds no helper,
runtime state, generalized semantic analyzer, user burden, or new acceptance
decision.

The affected focused suite passed 24 of 24 tests, the full repository suite
passed 236 of 236, and OpenSpec 1.8.0 preflight, strict validation, and `git
diff --check` passed. Automated Evidence 4 is supported within its recorded
bounded conditions. The correction changes none of the four Human Acceptance
prompts, their practical consequences, or the owner's explicit acceptance
recorded at `324a871`; that acceptance remains applicable. Stage 2 has no new
item to disposition, and no blocking delivery, plan, roadmap, proof, or
acceptance-readiness issue remains.

## Review Finding 4: Exact-inventory correction exceeded Item 5C and overstated proof

- Evidence: the shared rule at delivery checkpoint `0623e69` covered any
  content-preserving transformation, although Item 5C is bounded to actual
  planning artifacts, accepted requirements and scenarios, and parsed delta
  operations. The focused test used a multiline end anchor that removed only
  the duplicate heading and `WHEN` line while leaving the duplicate `THEN`
  text, so its title assertions did not prove complete-block normalization.
- Assessment and disposition: blocking plan-and-proof defect; accepted as a
  bounded plan correction by the owner's “Approve.”
- Route: Change Update -> Plan Review -> Change Execute -> this Change Review.
- Required resolution: scope readiness to a plan's stated specification result
  against accepted requirements, complete scenarios, and proposed delta
  operations; exclude implementation- or runtime-dependent prediction; repair
  the fixture to remove and compare complete blocks and detect leftover removed
  text; supersede the overstated evidence claim and rerun affected proof.
- Preserved meaning: Completion still owns the reviewed four-block
  normalization, the final inventory remains 14 titles, Item 5C's canonical
  owners and thin consumers remain intact, and the existing Human Acceptance
  result and standalone roadmap relationship do not change.

### Review Finding 4 bounded return

Correction checkpoint: `c0d211cd034f397dc3db4f6973f245e6f62decf5`.

- Plan scope resolved: the shared rule now covers only a plan's stated
  specification result and compares it with accepted requirements, their
  complete scenarios, and proposed delta operations. It includes the reviewed
  duplicate removal and explicitly excludes implementation- or runtime-
  dependent prediction.
- Proof resolved: the fixture matches complete `WHEN`/`THEN` scenario blocks,
  removes each second block by its exact position, verifies one complete first
  block remains, compares all non-scenario requirement text byte for byte, and
  rejects wording unique to a removed later block.
- Evidence: 31 of 31 affected tests and 236 of 236 repository tests passed;
  OpenSpec 1.8.0 preflight, strict validation, and `git diff --check` passed.
  The temporary worktree dependency link was removed after the full suite.
- Stage 2 disposition: Review Finding 4 is resolved. The delivery matches the
  stable corrected plan and Item 5C's original boundary. No new implementation,
  plan, roadmap, proof, or acceptance finding remains.
- Acceptance: the correction does not alter the four owner-facing prompts or
  their consequences, so the explicit Human Acceptance recorded at `324a871`
  remains applicable. Completion remains authorized by the owner's existing
  instruction.
