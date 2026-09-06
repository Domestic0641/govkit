# Change Review

## Preflight

- **Entry:** Automatic handoff from Change Execute.
- **Target:** First complete delivery of roadmap-linked change
  `make-communication-simple-and-keep-documentation-with-owner`.
- **Reviewed-plan checkpoint:** `90a8e2d`.
- **Delivery checkpoint:** `cc4a944` (`execute: make communication simple and
  keep documentation owned`), with parent `5498ff3` and tree `9a0bd8e`.
- **Roadmap relationship:** Deterministic governance action packets, Item 4.
  The delivery leaves Item 4 Active and advances only its canonical pointer to
  Change Review.
- **Overlap:** Two later authorized completion workflows settled before packet
  freeze at `3a2ca2b`. They do not change this delivery's implementation
  surfaces. Their accepted-spec updates were included in the independent delta
  applicability check. Untracked `dist/` is unrelated and excluded.
- **Coverage:** `new`; this is the first review of the complete delivery.
- **Rigor:** Focused. The delivery is reversible and uses existing owners, but
  changes cross-cutting communication, documentation, and roadmap-authoring
  contracts.
- **Stage 1 mode:** One isolated read-only reviewer, selected by the owner as
  `gpt-5.6-sol` with medium reasoning.
- **Runtime truth:** Selected and requested values were `gpt-5.6-sol`, medium.
  The harness did not independently expose actual model or reasoning identity.
- **OpenSpec:** Exact version 1.8.0 reported 18/18 tasks complete, four `ADDED`
  requirements across three capability paths, and strict validation success.

## Stage 1 findings

### Review Finding 1: Fresh Reader evidence is not reconstructable enough

- **Severity:** High; acceptance-readiness evidence gap.
- **Evidence:** The delivery record summarized the stable passages, restricted
  packet, requested Terra-low profile, result, and limitations, but omitted the
  exact audience and task, passages and links, questions, scope constraints,
  harness, and stable-packet identity required by Documentation's evidence
  contract.
- **Affected surface:** Automated Evidence 4 and 6 and `evidence.md`.
- **Suggested remedy:** Preserve the exact reconstructable packet and runtime
  facts. If they cannot be recovered reliably, mark the claim inconclusive and
  repeat it only through the existing conditional mechanism.

### Review Finding 2: Automated Evidence 2 omits its planned fixtures

- **Severity:** Medium; planned-proof completeness gap.
- **Evidence:** The proposal promises representative plan and documentation
  fixtures for owner selection, affected-consumer disposition, non-`NONE` task
  flow, lightweight local edits, and absence of ceremonial tasks. The added
  test asserts policy phrases but does not exercise representative plan-to-task
  cases.
- **Affected surface:** Automated Evidence 2, Tasks 5.2 and 6.2,
  `tests/simple-communication-ownership.test.mjs`, and `evidence.md`.
- **Suggested remedy:** Add representative positive and negative cases and
  record their exact command and result.

Stage 1 reported no other material finding. It found all four added
requirements and their scenarios implemented coherently, no collision with the
now-accepted self-contained-roadmaps baseline, synchronized managed content at
exactly 450 words, and preserved Item 4 alignment. It reproduced the focused
50/50 pass and full-suite 182/183 result. The Pi dependency and test surfaces
are byte-identical between the delivery parent and delivery, so the sole
`jiti.mjs` failure remains a verified pre-existing limitation.

## Stage 2 dispositions

Both findings are accepted as blocking, bounded evidence corrections. They
change no requirement, behavior, architecture, authority, documentation owner,
roadmap meaning, Human Acceptance obligation, or accepted-spec applicability.
The original execution authority and reviewed tasks explicitly cover focused
fixtures, Fresh Reader evidence, and correction of proof gaps.

- **Review Finding 1 — accept; implementation-only evidence correction:** The
  Fresh Reader packet is reconstructable from the preserved dispatch. Record
  its exact inputs, requested configuration, returned result, and limitations;
  no rerun is needed because the passages and reader task have not changed.
- **Review Finding 2 — accept; implementation-only test correction:** Add the
  promised representative owner/consumer cases and deterministic task-flow
  assertions, then rerun affected proof.
- **Roadmap effect:** None. Item 4's objective, identity, sequence, dependency,
  scope, status, and Change Review pointer remain accurate.
- **Route:** Bounded Change Execute correction, then automatic bounded Change
  Review recheck. Repeat only evidence affected by these two corrections.

## Bounded correction recheck

- **Review Finding 1:** Resolved. The evidence record now contains the complete
  reconstructable Fresh Reader packet and runtime record. The correction
  changes only traceability, so the earlier reader result remains applicable.
- **Review Finding 2:** Resolved. Three small fixtures now exercise distinct
  affected-consumer treatments, justified synchronized retention, non-`NONE`
  task flow, and the proportional unrelated-local-edit case.

The affected suite passes 17/17, strict OpenSpec validation passes, and
`git diff --check` passes. No new finding is exposed. All four added
requirements and their scenarios remain implemented, the accepted
self-contained-roadmaps baseline remains compatible, and the roadmap requires
no correction. Automated Evidence 1–6 are sufficient within their recorded
conditions and limitations.

The delivery is technically stable and ready for the two separate Human
Acceptance observations. Accepted-spec synchronization, change archival, and
roadmap completion remain pending.

## Owner Feedback 1: Apply the new rule to this delivery

- **Source:** Owner Feedback and correction Direction during Human Acceptance.
- **Observation:** The Governance additions can be shorter, the sentence about
  translating the producer's mental model is confusing, and the Documentation
  owner/consumer passage is dense. The owner asked for the same self-reflective
  check across every writing change made by this delivery.
- **Assessment:** Accepted as an implementation-only writing correction. The
  passages are accurate but several lead with abstract categories or long
  lists instead of the reader's action. The correction preserves every
  requirement, safeguard, owner, consumer treatment, authority boundary,
  review duty, and roadmap consequence.
- **Affected surfaces:** Governance's communication additions,
  Documentation's planning, review, producer, Fresh Reader, and counterevidence
  additions, the owner guide, Roadmap Develop's local invocation, directly
  affected tests, and this review evidence. The already-concise managed kernel
  needs no wording change.
- **Response class:** Local implementation correction under the existing plan.
- **Roadmap effect:** None.
- **Route:** Change Execute, then bounded Change Review recheck. Repeat only
  writing and structural evidence affected by the rewrites.

## Owner Feedback 1 correction recheck

- **Result:** Resolved. Governance now gives the plain-language action in three
  short rules. Documentation expresses shared-content planning as a short
  decision sequence and refers to Governance instead of repeating its test.
  The management guide now leads with its two usable routes, and Roadmap
  Develop keeps only its local action and stop.
- **Independent reading:** The first reread exposed remaining density and
  repetition; the corrected reread passed every supplied surface and found no
  material comprehension failure.
- **Automated proof:** The affected suite passes 51/51, strict OpenSpec
  validation passes, and `git diff --check` passes.
- **Disposition:** The delivery is again technically stable. Human Acceptance
  1 and 2 remain separate owner decisions.

## Owner Feedback 2 correction recheck

- **Observation:** The independent-reader routing prompt remained abstract,
  its use of Governance's rule was easy to miss, and the management-guide
  example was too specific to internal Governance Kit planning.
- **Result:** Resolved with the owner's approved wording. The procedure now
  names Governance first and asks concrete proceed, path, and stop questions.
  The guide now uses a project-neutral file-change example.
- **Proof:** A final isolated reread passed both passages with no blocker, and
  the affected focused suite passes 51/51.
- **Disposition:** No requirement, authority, workflow, roadmap meaning, or
  remaining Human Acceptance obligation changed.

## External Change Review Stage 1 at `2e0737e`

### Provenance and local Preflight

The owner returned an External Governed Work Packet for read-only Change Review
Stage 1. The advisory agent inspected repository
`https://github.com/Domestic0641/openspec-governance-kit.git`, exact checkpoint
`2e0737e72ae78fd76e86b592498098d47692ac94`, comparison parent `3a2ca2b`, the
complete change, accepted-spec baseline, roadmap Item 4, implementation,
tests, and recorded evidence. It claimed no mutation, acceptance, publication,
or lifecycle authority and did not reproduce local commands.

Local Preflight confirmed that `HEAD` and `origin/main` still equal the exact
inspected checkpoint, all 18 tasks remain complete, strict OpenSpec validation
passes, and unrelated untracked `dist/` remains outside the target. The packet
is applicable as external Stage 1 advice. The current review retains Stage 2,
records, correction authority, acceptance, and checkpoint duties.

### Review Finding 3: Governance no longer covers all substantial communication

- **Severity:** High; requirement and acceptance-readiness defect.
- **Evidence:** The governed-work delta applies the direct simpler-language
  question before substantial reasoning, recommendations, decisions, reviews,
  previews, handoffs, Explore conclusions, and other consequential
  communication. Governance now begins only, “Before sending guidance that
  affects an action or decision.” Substantial explanation, reasoning, review,
  or Explore output need not be guidance or immediately affect a decision.
  The managed kernel's broader trigger does not repair the canonical owner's
  narrower rule. Focused proof checks the question and the kernel trigger but
  not the canonical rule's complete semantic scope.
- **Stage 2 disposition:** Accepted as blocking and implementation-only.
  Restore the approved breadth in concise wording and add focused semantic
  coverage at the canonical owner. This changes no plan or roadmap meaning.

### Review Finding 4: The final independent-reader result is not reconstructable

- **Severity:** High; acceptance-readiness evidence gap.
- **Evidence:** The final durable record says only that an isolated reread
  passed two passages with no blocker. It does not preserve the final stable
  packet identity, complete audience and task, questions, profile and harness,
  runtime facts, dispositions, overlap, and limitations required by
  Documentation. Earlier detailed reader evidence applies to superseded text.
- **Stage 2 disposition:** Accepted as blocking and implementation-only. After
  the final correction stabilizes, apply the conditional-reader decision and
  record any actual observation reconstructably. Do not add an evidence layer.

### Owner Feedback 3: Consolidate Documentation and its consumers

- **Source:** Owner Feedback preserved separately from Stage 1 findings.
- **Observation:** The quantity and overlap of rules make Documentation hard to
  understand collectively; the owner asked whether overlapping rules in the
  standard and Manage Documentation can be consolidated.
- **Stage 1 support:** The ownership rule is substantively repeated in planning,
  review, ordinary writing, producer evaluation, and repetition sections, with
  varying local-retention lists. Proportionality and anti-mechanization rules
  also recur. Manage Documentation repeats parts of neighborhood inspection,
  the three lenses, independent-reader behavior, evidence, and rerun handling.
- **Stage 2 disposition:** Accepted as material comprehension evidence and a
  bounded implementation correction, not as a line-count target. Keep one
  Documentation standard. Give reusable-content ownership and proportional
  writing one complete statement each; make planning, review, evaluation, and
  workflow consumers invoke those statements with only their local action and
  consequence. Thin Manage Documentation and the human guide only where they
  repeat generic method. Preserve their distinct authority, standalone route,
  stable-packet timing, comment disposition, evidence location, validation,
  checkpoint, and stops. Do not create another standard, registry, checklist,
  schema, or generated rule map.
- **Roadmap effect:** None. This directly improves the existing Item 4 outcome.

### Stage 2 result

The two Stage 1 findings and Owner Feedback 3 form one coherent bounded
implementation correction. Human Acceptance 1 and 2 are paused until it is
delivered and reviewed. The current review request and advisory packet provide
review authority but no implementation authority. The exact next decision is
whether the owner authorizes Change Execute to apply the correction described
above, update affected tests, repeat only invalidated evidence, and return to
this Change Review.

## Approved correction for external Stage 1 findings

The owner explicitly approved the bounded correction. Change Execute made
these meaning-preserving changes:

- **Review Finding 3 — resolved:** Governance again applies the direct question
  to substantial or consequential communication and explicitly covers
  reasoning, reviews, recommendations, plans, handoffs, and Explore results.
  Focused proof now checks that scope at the canonical owner.
- **Review Finding 4 — resolved:** The final stable passages received a new
  conditional independent reading. Its complete reconstructable packet,
  requested configuration, result, and limitations are recorded in
  `evidence.md`.
- **Owner Feedback 3 — resolved:** Documentation now owns reusable-content
  relationships in one subsection and proportional writing in one paragraph.
  Planning, review, evaluation, and planning-artifact guidance link to those
  owners and retain only local consequences. The former repetition section was
  absorbed into the canonical owner. Manage Documentation now invokes the
  neighborhood, three-lens, and writing-evaluation methods while retaining its
  stable-packet timing and comment-disposition duties. The human guide was
  already a thin route-oriented consumer and required no further change.

The independent reader passed all seven questions with no material confusing
wording, missing safeguard, conflict, or unnecessary repetition. Human
Acceptance remains pending and is not inferred from that result.

The affected suite passes 51/51. The full suite passes 183/184 with only the
unchanged, previously recorded Pi `jiti.mjs` temporary-fixture limitation.
Strict OpenSpec validation and `git diff --check` pass. The correction is ready
for bounded Change Review recheck; it does not yet establish Human Acceptance.

## Bounded Change Review recheck after external Stage 1 correction

Preflight classified the return as bounded and context-integrated. Review
inspected the corrected Governance trigger, the canonical reusable-knowledge
and proportional-writing rules, every changed consumer, focused semantic
assertions, and the reconstructable reader record.

- Review Finding 3 remains resolved: the canonical trigger now covers the full
  approved substantial and consequential communication scope.
- Review Finding 4 remains resolved: the final reader observation is recorded
  with its stable basis, audience, task, passages, questions, limits, requested
  profile and harness, runtime uncertainty, overlap, result, and rerun decision.
- Owner Feedback 3 remains resolved: shared rules have one complete owner;
  planning, review, evaluation, and Manage Documentation retain their distinct
  local actions without copying the generic method.

No changed delta, accepted-spec applicability claim, roadmap relationship, or
unrelated evidence assumption was invalidated. No new material finding is
exposed. The delivery is technically stable within the recorded Pi limitation.
Human Acceptance 1 and 2 remain pending as separate owner observations.

## Owner Feedback 4: Reorganize Documentation around one mental model

- **Source:** Owner Feedback and exact correction Direction before Human
  Acceptance.
- **Observation:** The corrected prose remains difficult to understand as one
  system because Documentation mixes the decision about what to document, the
  requirements for durable documents, and the production/evaluation process.
  The owner directed the standard toward the sequence `decide -> apply
  requirements -> produce and verify`, with one normative owner per rule.
- **Verified protected-meaning impact:** Accepted `documentation-management`
  behavior and `change-initiation` scenarios explicitly require the named
  three-lens abstraction. Documentation currently owns planning-specific
  readability, Plan Review directly invokes it, and the agent-procedure rule
  applies only to agent-facing procedures. Retiring the taxonomy, moving the
  planning contract to Planning, and extending the general procedure contract
  to human procedures therefore change protected specification and ownership
  meaning. A heading-only implementation correction would leave the accepted
  behavior and live consumers contradictory.
- **Response class and disposition:** Accept as blocking now; plan correction.
  The correction is required for the existing Item 4 outcome and has no
  independently useful result, separate risk, or separate acceptance path.
  Keep it in this change.
- **Preserved meaning:** Governance remains the sole universal communication
  owner; Documentation remains the single durable-document standard and keeps
  reusable knowledge with one owner; producer evaluation remains mandatory for
  covered writing; Fresh Reader remains conditional; Feedback alone grants no
  edit authority; Human Acceptance 1 and 2 remain pending; no new lifecycle,
  registry, checklist, review stage, or split standard is introduced.
- **Changed meaning:** Documentation will be organized as documentation
  responsibility, documentation requirements, then planning/production/
  evaluation. Assessment will invoke all applicable requirements without a
  separate three-lens taxonomy. Planning will own planning-specific protected
  owner-readable meaning. General procedural writing will cover human and
  agent procedures, with only state-source and uncertainty handling retained
  as an agent/stateful extension. Live consumers, machine-readable locators,
  generated outputs, delta specs, tests, and guides will point to the resulting
  canonical owners and retain only their local duties.
- **Roadmap effect:** No roadmap-layer effect. Item 4's objective, identity,
  sequence, dependencies, boundary, status, and acceptance intent remain
  unchanged.
- **Route:** Finish this review-record checkpoint, then Change Update -> Plan
  Review -> Change Execute -> this originating Change Review. The owner's
  Direction authorizes that exact bounded sequence. Human Acceptance remains
  paused until the reorganized delivery is technically stable.

## Bounded Change Review recheck after Documentation reorganization

The owner-authorized exception allowed the current change to add the missing
`change-initiation` delta needed to retire its accepted three-lens scenario.
Review compared checkpoint `a5f3f5f` with the stable corrected plan at
`a941c54` and found the exception confined to that specification correction.

- Documentation now exposes the planned `decide -> requirements -> produce
  and verify` sequence. Governance owns universal clear communication,
  Documentation owns durable-document responsibility, requirements, and
  production/evaluation, and Planning owns the planning-specific
  owner-readable contract.
- Live consumers invoke those owners through current anchors and retain their
  local lifecycle duties. Manage Documentation remains a thin consumer, and
  generated governance-qualification outputs match their source.
- The named three-lens abstraction is absent from live normative and
  distributable consumers while focused tests preserve correctness,
  comprehension, and document-relationship coverage. Historical evidence and
  accepted specifications awaiting Change Complete remain unchanged.
- Strict OpenSpec validation, generated-output checking, `git diff --check`,
  and the focused 48-test suite pass. The broader suite remains 181/182 with
  only the previously recorded unrelated Pi `jiti.mjs` fixture limitation.
- The final conditional Fresh Reader rerun passed after its two guide findings
  were corrected. It does not establish Human Acceptance.

No material implementation, specification-applicability, ownership, link, or
evidence defect remains. The reorganized delivery is technically stable.
Human Acceptance 1 and 2 remain pending as separate owner observations.

## Owner Direction 5: Complete the target-sensitive documentation contract

- **Source and basis:** Exact owner Direction, with external review basis
  `ef5a9977e6de1f9973559cb6967091ab02605490`, which local Preflight confirmed
  is the clean current `HEAD` and `origin/main` checkpoint.
- **Finding:** The Item 4 delivery remains incomplete in several connected
  contracts. Documentation describes producer evaluation as mandatory only
  for `covered substantial writing`; the Documentation Plan does not require
  enough material result-and-relationship shape for prospective review;
  Review & Response does not own an explicit planning-target versus
  delivered-target documentation method; Plan Review, Change Review, and
  Roadmap Review do not identify both their documentation decision/baseline
  and actual-artifact targets with local consequences; Improvement Capture
  does not explicitly evaluate the written packet before checkpoint; and the
  human guide still presents the retired concerns as an operative three-part
  assessment model.
- **Response class and disposition:** Accepted as one blocking plan defect.
  These corrections change shared review behavior, Documentation Plan
  semantics, wrapper obligations, Improvement Capture behavior, and possibly
  accepted specification applicability. They cannot be treated as an
  implementation-only rewording or repaired during Change Review.
- **Changed protected meaning:** Every new or materially revised covered
  durable document receives proportional producer evaluation before first
  readiness presentation, regardless of size. Material Documentation Plans
  describe enough intended result and relationship shape for prospective
  assessment. Shared Stage 1 distinguishes documentation review for planning
  and delivered targets. The three lifecycle wrappers name their concrete
  documentation targets and correction consequences. Improvement Capture
  evaluates its actual approved packet writing before checkpoint.
- **Preserved protected meaning:** Governance remains the only universal clear-
  communication owner; Documentation retains the settled three-part
  architecture; Planning remains the only owner of planning-specific owner-
  readable meaning; actual non-`NONE` documentation work and proof enter the
  ordinary task ledger without generic writing-process tasks; lifecycle
  review evaluates results rather than rerunning producer evaluation; Fresh
  Reader remains conditional, isolated, advisory, and absent from Improvement
  Capture; Human Acceptance remains separate; no new lifecycle, stage,
  taxonomy, score, checklist artifact, registry, reader mandate, or writing
  service is introduced.
- **Boundary:** This is a bounded correction to the still-active Item 4 result.
  It has no independent outcome or acceptance path and does not reopen the
  settled Documentation architecture or begin Item 5.
- **Roadmap effect:** No roadmap-layer effect. Item 4's objective, sequence,
  status, and acceptance intent remain unchanged.
- **Required applicability work:** Change Update must compare the exact current
  accepted specifications and add or revise deltas only where this correction
  changes accepted behavior, preserving every still-valid scenario and using
  supported replacement operations where necessary.
- **Evidence effects:** The prior technical-stability conclusion is invalid for
  the corrected planning, review, Capture, guide, specification, and directly
  dependent test surfaces. Unchanged communication, ownership, Fresh Reader,
  roadmap alignment, and Pi-limitation evidence may be reused only for claims
  whose exact basis remains unchanged. Fresh Reader repeats only if the final
  authorized correction changes a canonical trigger surface.
- **Route:** Change Update -> Plan Review -> Change Execute -> this originating
  Change Review. The owner explicitly authorizes this sequence. Human
  Acceptance 1 and 2 remain paused until the corrected delivery is technically
  stable.
