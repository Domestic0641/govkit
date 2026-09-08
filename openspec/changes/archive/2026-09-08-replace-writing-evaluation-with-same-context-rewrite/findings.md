# Change Review findings

## Review entry and scope

- **Entry provenance:** Automatic first-delivery handoff from Change Execute,
  supplemented by an owner-operated external Stage 1 packet supplied on
  2026-09-08.
- **Reviewed delivery:** `2e851ccd15bbb2aacbd505d325d2ce65291d38ab`
  (`execute: replace writing evaluation with same-context rewrite`).
- **Current repository check:** `0fa60b527431c7323dca71600358aa40a00dc153`.
  The intervening committed changes affect only `.gitignore` and an unrelated
  improvement packet, so they do not invalidate this delivery assessment.
- **Coverage:** `new`; the whole first delivery and its dependent proof were in
  scope. The supplied external Stage 1 work is admitted as human-entry,
  context-integrated advisory work and was not redispatched.
- **Limitations:** The external reviewer did not run the local Node/OpenSpec
  suite or inspect the uncommitted release archive. The presiding review ran
  exact OpenSpec admission and direct local checks of the material findings.
  The owner-supplied reviewer-selection observation has no retained raw Pi
  transcript.
- **Roadmap:** Item 5A remains the governing outcome. The accepted corrections
  below complete that same outcome and require no roadmap-layer change.

## Stage 2 dispositions

### CR-S1-001 — Pi compatibility names an incompatible historical release

- **Disposition:** `accept`; High; blocking now; `plan correction`.
- **Verified concern:** The delivered v2 protocol and adapter bind to
  `v1.9.5`, but the immutable `v1.9.5` tag contains the v1 protocol, reports kit
  version `1.9.4`, and retains both `stage-1-reviewer` and `fresh-reader`.
  Current release history has advanced beyond that tag, while the binding test
  still proves only the historical `v1.9.4` to `v1.9.5` transition.
- **Consequence:** The documented compatibility remedy can install a package
  that cannot satisfy the delivered v2 contract and can restore the retired
  Fresh Reader profile.
- **Required correction:** Use the existing release rules at correction time
  to select the current unallocated candidate. Bind the protocol, adapter,
  install specification, tests, and guidance to that candidate; do not assume
  a fixed tag in advance.

### CR-S1-002 — active Fresh Reader requirements remain in changed deltas

- **Disposition:** `accept`; High; blocking now; `plan correction`.
- **Verified concern:** Complete `MODIFIED` blocks in `change-execution`,
  `documentation-management`, `change-review`, and `governed-work` retain
  active Fresh Reader requirements or scenarios. These defects existed at the
  reviewed-plan base, but Execute task 6.3 and Automated Evidence 7 incorrectly
  recorded direct applicability as passing.
- **Consequence:** Archive could preserve contradictory accepted behavior even
  though runtime and current guidance retire Fresh Reader.
- **Required correction:** Correct only the affected complete delta blocks,
  preserve still-valid non-reader behavior and scenario identities, and repeat
  the direct accepted-scenario comparison before corrected execution.

### CR-S1-003 — fixture structure was reported as transformation evidence

- **Disposition:** `accept`; Medium; blocking now; `plan correction`.
- **Verified concern:** `tests/same-context-rewrite.test.mjs` reads declared
  classifications and expected fixture data; it never invokes an agent rewrite
  or transforms the four inputs. Automated Evidence 2 therefore overstates
  what the test proves.
- **Consequence:** A required behavioral evidence claim is unsupported.
- **Required correction:** Reclassify the fixture as structural proof and
  preserve actual same-context outputs, reconciliation, retained elements, and
  the unresolved case as the transformation observation. No generic writing
  engine or scorer is required.

### CR-S1-004 — two claimed real-path invocations lack their workflow boundary

- **Disposition:** `accept`; Medium; blocking now; `plan correction`.
- **Verified concern:** The recorded protected example is an execution summary,
  not a protected-planning explanation immediately before the existing owner
  confirmation. The labelled Explore sentence does not establish an actual
  normal Explore invocation. The durable multi-document observation remains
  useful.
- **Consequence:** Automated Evidence 1 does not establish invocation at two
  required workflow boundaries.
- **Required correction:** Use the genuine protected-plan correction briefing
  in the correction cycle as the protected-preview observation. Use one
  legitimate substantive Explore result, or reconstruct trustworthy existing
  evidence if available; do not manufacture a pseudo-Explore exercise.

### CR-S1-005 — isolated reviewer selection bypassed the owner choice

- **Disposition:** `accept`; High process finding; blocking reliance on the
  affected internal Stage 1 result; `local correction` to review records.
- **Verified concern:** The approved plan contains no `Isolated Stage 1
  reviewer` choice. The profile standard therefore required an exact current
  owner choice before dispatch. Automatic entry into Review was correct, but
  model and reasoning selection were not implied by the producer or defaults.
- **Consequence:** Any internal Stage 1 result dispatched through that
  unauthorized selection is not valid governed Stage 1 evidence.
- **Response:** Do not rely on that result. This admitted owner-operated
  external packet supplies the substantive Stage 1 assessment under the
  existing external-advisory route. No new review mechanism is introduced.

### CR-S1-OBS-001 — duplicate numbered Change Review step

- **Disposition:** `accept`; nonblocking; `plan correction` bundled with the
  required correction.
- **Response:** Restore unambiguous numbering without changing procedure.

### CR-S1-OBS-002 — provisional and final delivery identities differ

- **Disposition:** `accept`; nonblocking; `local correction` to evidence.
- **Response:** Preserve `af8ec32` as the provisional evidence identity and
  `2e851ccd15bbb2aacbd505d325d2ce65291d38ab` as the externally reviewed final
  delivery checkpoint. No evidence-bearing implementation changed between
  them.

## Evidence and acceptance disposition

- **Automated Evidence 1:** `inconclusive`; the durable case is supported, but
  protected-preview and Explore invocation are not established.
- **Automated Evidence 2:** `contradicted`; the cited fixture test is
  structural and does not perform a transformation.
- **Automated Evidence 3:** `inconclusive`; source inspection supports much of
  the preservation claim, but delta and invocation defects remain.
- **Automated Evidence 4:** `supported within tested conditions`.
- **Automated Evidence 5:** `contradicted`; active delta requirements retain
  Fresh Reader behavior.
- **Automated Evidence 6:** `inconclusive`; retained Stage 1 mechanics are
  supported, but release binding is incompatible and the observed live
  reviewer selection was unauthorized.
- **Automated Evidence 7:** `contradicted`; release binding and direct archive
  applicability were incorrectly certified.
- **Human Acceptance 1 and 2:** Not ready to open. Human Acceptance remains
  separate and cannot be inferred from automated checks.

## Stage 2 result and correction route

The core same-context architecture remains the approved outcome and should be
preserved. The five accepted blockers fit the same change and Roadmap Item 5A,
but several corrections change the complete plan's proof and compatibility
meaning. Review therefore stops before Human Acceptance and recommends the
existing route: Change Update -> Plan Review -> Change Execute -> this
originating Change Review.

That route is not yet authorized by the supplied feedback. Before Change
Update, the owner must confirm the correction package described above. The
review record grants no implementation, release, acceptance, completion,
publication, or roadmap mutation authority.

## Correction status — 2026-09-08

- **CR-S1-001:** Resolved in delivery. Pi compatibility is bound to the current
  `v1.10.0` predecessor and `v1.10.1` candidate; focused and full tests pass.
- **CR-S1-002:** Resolved in plan and delivery. The four complete delta blocks
  preserve accepted scenario identities and no longer require active Fresh
  Reader behavior; strict validation and direct applicability pass.
- **CR-S1-003:** Resolved. The fixture is structural evidence and the four
  actual same-context results and reconciliation are recorded.
- **CR-S1-004:** Partially resolved. The correction confirmation supplies a
  genuine protected-preview observation and the durable case remains valid,
  but no legitimate substantive Explore invocation has occurred. Automated
  Evidence 1 remains inconclusive and task 9.4 remains incomplete.
- **CR-S1-005:** Resolved for review reliance. The unauthorized result is
  rejected and the admitted external Stage 1 packet remains the substantive
  source.
- **CR-S1-OBS-001 / 002:** Resolved. Numbering and checkpoint identities are
  corrected.

All separable implementation and validation work is complete. The originating
Change Review cannot begin its bounded return while OpenSpec reports task 9.4
incomplete. A future genuine substantive Explore result may satisfy the
remaining observation if it is affected by this capability; no pseudo-Explore
should be created solely for evidence.

## Final bounded review — owner comprehension correction

The later owner feedback exposed and authorized one related correction batch.
All five points are resolved: target-first reader/purpose mapping, conditional
Documentation ownership, direct language, separate content and reconciliation,
and independent review without producer-rewrite substitution. The genuine
Explore exchange resolves CR-S1-004. No blocking finding remains.

## Additional external Stage 1 assessment — 2026-09-08

The owner returned an additional owner-operated external Change Review packet
for exact checkpoint `423899dd9a5690d99387cc11138a17ec4870b967`. The packet
was admitted as human-entry advisory work. It performed no mutation, lifecycle
decision, acceptance, checkpoint, or publication action. The presiding review
reproduced the material source and runtime claims locally under OpenSpec
`1.8.0`; unrelated working-tree dirt remains limited to
`dist/osgk-release.tar.gz`.

### CR-S1-006 — intended delta operations are not all parsed

- **Disposition:** `accept`; High; blocking now; `plan correction`.
- **Verified concern:** The `governed-work` and `change-review` delta files
  begin their ADDED headings with a leading space, so the OpenSpec parser omits
  those additions. `documentation-management` contains two MODIFIED headings;
  the parser retains the later section and omits the earlier `Effective
  documentation system` replacement.
- **Consequence:** Archive applicability is contradicted. The accepted
  documentation requirement could retain producer evaluation and Fresh Reader,
  and two intended requirements would not be added. Automated Evidence 7 and
  the accepted-specification portion of Automated Evidence 5 are invalidated.
- **Required correction:** Normalize the two ADDED headings, consolidate the
  documentation MODIFIED section, preserve the complete intended blocks and
  accepted scenario identities, and compare every named intended requirement
  with the parsed operations and resulting specification before repeating
  strict validation.

### CR-S1-007 — dense rewrite drops the pre-admission condition

- **Disposition:** `accept`; Medium; blocking now; `plan correction`.
- **Verified concern:** The source fixture requires action before mutation
  admission, while the recorded rewrite requires it only before writing. The
  reconciliation incorrectly states that mutation timing was retained.
- **Consequence:** The dense case contradicts its fidelity claim and
  invalidates that part of Automated Evidence 2 plus the corresponding timing
  support in Automated Evidence 3. The other three recorded cases remain
  unaffected.
- **Required correction:** Preserve the pre-admission timing explicitly in the
  fixture expectation and actual output, correct the reconciliation, and
  repeat only the affected evidence.

### CR-S1-008 — Pi lacks the inherited aggregate web-time control

- **Disposition:** `defer`; Medium; separate outcome.
- **Verified concern:** The accepted profile specifies an eight-call,
  180-second aggregate web budget. The adapter enforces call counts and a
  60-second per-call timeout but contains no cumulative elapsed-time control.
  The gap predates this delivery.
- **Consequence:** Automated Evidence 6 cannot support full compliance with
  every retained resource limit. Its narrower evidence for selection,
  read-only containment, identity, cleanup, call limits, per-call timeout, and
  release binding remains available.
- **Response:** Narrow the current evidence claim to the controls actually
  observed. Any implementation of the inherited aggregate timer is a separate
  outcome and receives no scope from this review.

## Stage 2 result and convergence stop

CR-S1-006 and CR-S1-007 preserve Item 5A's outcome and require no roadmap-layer
change, but both alter the complete plan's delta and fidelity evidence. The
eligible correction route would be Change Update -> Plan Review -> Change
Execute -> the originating Change Review. The run has already used its initial
consolidated correction and its one follow-up correction for a newly exposed
defect. A third correction cycle is prohibited. Human Acceptance is no longer
ready, and review stops for one owner decision or Governance requalification;
the returned packet supplies no correction authority.

## Owner-authorized third correction result

The owner waived the convergence limit only for CR-S1-006 and CR-S1-007 and
authorized Change Update -> Plan Review -> Change Execute -> this originating
Change Review. No new finding or further correction cycle is admitted by that
waiver.

- **CR-S1-006:** Resolved. All 21 intended operations are parser-visible.
  Temporary-copy archive rehearsal applies nine additions, eleven
  modifications, and one removal; the resulting accepted specifications
  contain both formerly omitted additions and the corrected `Effective
  documentation system` requirement without the retired conditional Fresh
  Reader rule.
- **CR-S1-007:** Resolved. The dense fixture, actual output, and reconciliation
  all retain the exact pre-mutation-admission timing. The other three cases are
  unchanged.
- **CR-S1-008:** Remains deferred as a separate inherited outcome. Automated
  Evidence 6 stays limited to the controls actually observed.

The bounded correction introduces no roadmap-layer effect, implementation
complexity, or new evidence mechanism. No blocking finding remains. Human
Acceptance 1 and 2 are ready to present again but remain explicit owner
decisions.
