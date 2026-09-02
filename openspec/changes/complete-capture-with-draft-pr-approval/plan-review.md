# Plan Review

## Review entry and Preflight

- **Entry provenance:** Automatic handoff from Change Initiate.
- **Target:** The complete standalone plan `complete-capture-with-draft-pr-approval`.
- **Verified plan checkpoint:** `fd0e88f6cf4ec169834f380f6fd228c990d0611e`.
- **Review baseline:** None; this is the first review of the plan.
- **Roadmap relationship:** No active roadmap materially applies.
- **Coverage:** New. Every plan artifact and delta is new and no earlier independent plan-review baseline exists.
- **Rigor:** Focused challenge. The change is narrow, reversible, and directly supported, but it changes the approval semantics for an ordered external-effect sequence.
- **Mode:** Automatic isolated Stage 1.
- **Owner selection source:** Current explicit Direction, “use sol medium.”
- **Selected/requested reviewer:** `gpt-5.6-sol`, reasoning `medium`.
- **Actual reviewer:** Not independently observable.
- **OpenSpec runtime:** `@fission-ai/openspec@1.8.0`; ordinary admission, structured Status, strict validation, and delta Show passed before dispatch.

The plan is structurally complete and Apply-ready. Its changed surfaces are the two delta specifications, the Capture skill, shared improvement procedure, owner guide, and their nearest focused contract tests. It preserves repository qualification, local-versus-remote authority, fork and maintainer-edit controls, cleanup, merge, and lifecycle gates. Its evidence dependencies are the current accepted requirement blocks, existing Capture procedure and guide, focused contract tests, and intact advisory packet. No implementation or acceptance evidence exists or is claimed.

## Archive-applicability check

OpenSpec Show reports two `MODIFIED` requirements. Direct comparison against the accepted specifications confirmed that both deltas preserve every existing scenario name and add only the planned handoff and changed-detail cases. Strict validation passed. The change correctly omits `skip_specs` because accepted behavior changes.

## Stage 1 result

`PR1-CHECKPOINT-MISMATCH` — **Blocking packet defect**

- **Source:** Isolated Stage 1 reviewer.
- **Evidence:** The frozen dispatch packet mistakenly named nonexistent checkpoint `fd0e88f6f4e2e57e385d1fe8d4d458c706df2f51`; the verified clean plan checkpoint is `fd0e88f6cf4ec169834f380f6fd228c990d0611e`.
- **Disposition:** Accepted. The reviewer appropriately stopped before substantive inspection.
- **Consequence:** No Stage 1 findings, stability decision, or acceptance preview exist. The one-shot rule prevents redispatch for the same target and baseline in this governed run.
- **Affected surface:** Review packet provenance only; no defect in protected plan meaning has been established.

## Frozen manual review packet

A later exact Plan Review invocation may review the unchanged plan using:

- verified checkpoint `fd0e88f6cf4ec169834f380f6fd228c990d0611e` plus this review record's amendment;
- all schema-reported artifacts under `openspec/changes/complete-capture-with-draft-pr-approval/`;
- accepted counterparts `openspec/specs/improvement-reporting/spec.md` and `openspec/specs/governed-review/spec.md`;
- the intact archived source packet and disposition under `improvements/archive/2026-09-02-complete-capture-with-draft-pr-approval/`;
- Focused challenge of outcome closure, the smallest complete alternative, archive applicability, permission and failure semantics, documentation, task closure, and proportional evidence; and
- the owner-selected `gpt-5.6-sol`, reasoning `medium` profile only if a later eligible automatic review still selects isolation.

The plan remains complete but is not stable. Implementation is not authorized.

## Human-invoked retry

- **Entry provenance:** Human Direction, `retry review`.
- **Reviewed checkpoint:** `05255aff7dc025d2b0bc6aa31834a3f847a850dc`.
- **Coverage:** New substantive review of the unchanged plan; the earlier attempt produced no substantive result.
- **Rigor and mode:** Focused, context-integrated Stage 1 as required for human review entry.
- **Validation:** OpenSpec 1.8.0 admission, structured Status, and strict validation passed before review.

### Review Finding 1: Publication approval is optional rather than sufficient

- **Source:** Context-integrated Stage 1.
- **Claim:** The confirmed outcome requires one exact approval to be sufficient for the unchanged previewed ordered push-and-draft-PR sequence.
- **Affected surfaces:** `improvement-reporting` delta, proposal wording, design decision, and task 1.1.
- **Evidence:** The delta says one authorization `MAY cover` the sequence. That permits a conforming workflow to continue requiring separate approvals and therefore does not guarantee the intended reduction in owner round trips.
- **Confidence:** High; this follows directly from the normative modal and confirmed outcome.
- **Suggested remedy:** Require the workflow to treat one exact authorization as sufficient for the unchanged previewed ordered sequence, while preserving revised-preview and separate-effect gates.

### Review Finding 2: Packet adoption did not close the active intake source

- **Source:** Context-integrated Stage 1.
- **Claim:** Standalone adoption must move the selected active packet intact and close its exact active source.
- **Affected surfaces:** Archived packet and disposition, proposal impact, design context, plan authority, and packet topology.
- **Evidence:** The selected packet exists at commit `368a1cc21db038e051a1efceb3555fb7273ceaab` on `improvement/complete-capture-with-draft-pr-approval`, but it was never present as an active source in the reviewed default-branch tree. Initiation copied its content into the archive and recorded adoption while the dedicated intake branch remains. This does not establish the required intact move or exact-source closure and leaves two durable representations with different lifecycle meanings.
- **Confidence:** High for the reviewed Git topology; remote pull-request disposition was not needed to establish that the default-branch plan did not perform a move.
- **Suggested remedy:** Choose one protected route: complete canonical packet intake before a later intact adoption, or remove formal adoption/disposition from this change and reference the intake commit only as advisory evidence.

## Stage 2 disposition

- **Review Finding 1:** `accept`; blocking now; `plan correction`. The current wording fails to require the confirmed owner outcome. Its correction preserves rather than changes that outcome but should be applied only with the complete correction batch after Finding 2 is resolved.
- **Review Finding 2:** `pending owner decision`; blocking now; `plan correction`. The current archive claims a disposition the reviewed topology cannot support. The two safe routes have different planning and packet-lifecycle effects, so Plan Review cannot choose between them.

No roadmap impact is identified. The plan remains complete but unstable, and no Automated Evidence or Human Acceptance obligation is accepted or waived. Implementation remains unauthorized. The correction route is Change Update followed by Plan Review.

## Approved correction packet

- **Confirmation source:** Owner response `approve` to the retry review's recommended smallest correction.
- **Implemented findings:** `Review Finding 1` and `Review Finding 2`.
- **Changed meaning:** One exact authorization is normatively sufficient for the unchanged previewed ordered publication sequence. The plan no longer claims packet adoption or disposition and uses intake commit `368a1cc21db038e051a1efceb3555fb7273ceaab` only as advisory evidence.
- **Preserved meaning:** The two-decision journey, immediate exact remote preview, `Approval required` handoff, changed-detail stop, and separate maintainer-edit, cleanup, merge, and lifecycle gates remain unchanged.
- **Return route:** Change Update returns the complete corrected plan automatically to Plan Review.

## Bounded correction recheck

- **Entry provenance:** Automatic return from Change Update.
- **Update checkpoint:** `14c406285ed3783d1bcdc539c761bde8ddec4511`.
- **Predecessor review checkpoint:** `92b7bc7eb7df1253f6216d34526726f1190e2aea`.
- **Coverage and mode:** Bounded, context-integrated Focused recheck of `Review Finding 1` and `Review Finding 2`.
- **Result:** Both findings are resolved. The delta now requires one exact authorization to be sufficient for the unchanged previewed ordered publication sequence. The proposal and design use the intake commit only as advisory evidence, claim no disposition, and leave its intake route unchanged. The invalid archive copy and disposition are absent.
- **Archive applicability:** OpenSpec Show still reports the same two `MODIFIED` requirements; direct scenario comparison preserves every accepted scenario, and strict validation passes under OpenSpec 1.8.0.
- **Outcome and minimum sufficiency:** The correction preserves the confirmed two-decision journey and uses the existing checkpoint and remote-preview mechanisms. No smaller complete alternative closes both the premature terminal handoff and redundant-approval ambiguity; no new mechanism or proof surface is introduced.
- **Documentation and evidence:** The Documentation Plan covers every enduring guidance owner and its focused proof. Automated Evidence 1–3 are feasible, stable, and limited to the closest affected contract checks. Human Acceptance 1 remains necessary only for the owner-visible two-decision journey after independent Change Review.
- **Limitations:** This review establishes plan coherence and proportionality, not implementation, test results, remote effects, or acceptance.

No material finding remains. Stage 2 returns the corrected plan **stable** and Apply-ready. Execution still requires separate owner Direction.

## Acceptance preview

- **Automated Evidence 1:** Demonstrate post-checkpoint continuation to the exact preview and truthful `Approval required` without remote authority.
- **Automated Evidence 2:** Demonstrate one exact approval for the unchanged ordered publication sequence and fail-closed handling of changed or separately governed effects.
- **Automated Evidence 3:** Pass strict OpenSpec validation, directly affected workflow/documentation contract tests, and `git diff --check`; broaden only for a specifically invalidated contract.
- **Human Acceptance 1:** After Change Review, confirm that the exercised and documented journey presents exactly two clear decisions, makes the outstanding action unmistakable, and adds neither a framework nor an extra approval round trip.

No acceptance is inferred or recorded by Plan Review.
