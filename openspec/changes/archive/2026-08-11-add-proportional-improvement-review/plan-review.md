# Plan review

## Review baseline and scope

- **Entry:** automatic from Change Initiate
- **Immutable run base:** `cff2d11f60370e010b3bffe6e003686d8b699f2b`
- **Initial plan checkpoint:** `07772595daa00382f979f38ddf862b2195c7d4cd`
- **Coverage:** new
- **Rigor:** Focused challenge
- **Stage 1 mode:** isolated, read-only
- **Profile:** `stage-1-reviewer`
- **Producer:** Codex, `gpt-5.6-sol`, medium reasoning, recovered from current
  rollout context
- **Selected/requested reviewer:** Codex, `gpt-5.6-sol`, high reasoning
- **Actual reviewer:** not independently exposed by the reviewer context;
  requested configuration was `gpt-5.6-sol`, high reasoning
- **Roadmap relationship:** standalone; no active roadmap and no roadmap effect
- **Predecessor/successor:** initial checkpoint `0777259` became dependency-
  protected by unrelated successor `60df988`; this review and correction use
  one consolidated successor without rewriting either commit

Preflight found a complete spec-driven plan with one accepted capability
delta. Scope is bounded to the five schema-reported plan files and this
review record. Coverage is `new` because no prior independently reviewed plan
baseline exists. Focused rigor is proportional: the change is reversible and
directly testable, but it alters governance interaction order and carries
authority, privacy, evidence, and no-isolation risks with credible alternative
designs. The unrelated `prevent-published-checkpoint-amendment` change affects
`governed-review`, not this capability or these paths.

The frozen packet contained the complete first plan, accepted
`improvement-reporting` baseline, owning skill and human guide, direct summary
and standard consumers, and two relevant advisory improvement packets. Stage 1
compared the standalone owner objective to the change outcome and the outcome
to the plan. The selected design is minimum sufficient: it adds one same-
context proposal-quality pass and does not import governed-review stages,
profiles, records, formal rigor tiers, scores, caches, or intake automation.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1: Fidelity mismatch lacked authority-safe recovery

- **Source and checkpoint:** isolated Stage 1 at `0777259`
- **Concern:** Detection reported divergence but did not stop later effects,
  disclose residual state, define when repair remains authorized, or prove the
  failure path.
- **Evidence:** The frozen delta's fidelity scenario and design stopped at
  reporting the mismatch; Automated Evidence 2 and task 3.2 exercised only
  successful fidelity.
- **Assessment:** Valid blocking plan defect. It affects failure/recovery,
  permission, remote-effect, risk, evidence, and acceptance claims while
  preserving the approved review outcome and packet boundary.
- **Disposition:** `accept`; plan correction.
- **Governing response:** Stop later and remote effects, report the exact
  residual local state, reconcile only to the already reviewed and approved
  packet when existing authority safely covers that exact write, and otherwise
  require a new exact owner decision. Prove this with an induced mismatch.
- **Authority and route:** Covered by the confirmed protected meaning and
  planning-only sequence; Change Update → Plan Review.
- **Affected surfaces:** proposal, `improvement-reporting` delta, design, tasks,
  Automated Evidence 2, failure/recovery, permission, and external effects.
- **Status:** corrected; passed bounded recheck at `7e7ad28`.

### Review Finding 2: Fresh-reader evidence crossed the no-isolation boundary

- **Source and checkpoint:** isolated Stage 1 at `0777259`
- **Concern:** Automated Evidence 4 asked a documentation fresh reader to
  perform the proposal's material review rather than assess comprehension of
  the changed instructions.
- **Evidence:** The frozen expected result required the reader to choose depth
  and perform review. The documentation standard limits this check to passage
  comprehension, representative-request classification, and explanation.
- **Assessment:** Valid blocking plan defect. The intended documentation check
  is useful, but actual proposal review belongs only to the presiding-context
  flows in Automated Evidence 2.
- **Disposition:** `accept`; plan correction.
- **Governing response:** Restrict the fresh reader to reconstructing sequence,
  classifying narrow and consequential examples, identifying applicable
  surfaces and correct-or-stop routing, and explaining the no-dispatch and
  approval boundaries. Supply no proposal content and request no review.
- **Authority and route:** Covered by the confirmed protected meaning and
  planning-only sequence; Change Update → Plan Review.
- **Affected surfaces:** proposal Automated Evidence 4 and task 3.3.
- **Status:** corrected; passed bounded recheck at `7e7ad28`.

## Delta applicability and limitations

OpenSpec 1.8.0 reports one complete `MODIFIED` requirement and one distinct
`ADDED` requirement. Direct comparison preserves all six accepted scenarios
for the modified requirement. The correction expands the added fidelity
failure path and the modified requirement's recovery behavior without dropping
another accepted contract. `skip_specs` remains absent because observable
accepted behavior changes.

Stage 1 was restricted to the frozen plan and named primary evidence. It did
not review implementation or later delivery evidence. The requested reviewer
configuration is known; the isolated reviewer context did not expose a second
independent diagnostic of the actual model and reasoning.

## Bounded correction recheck

- **Corrected successor checkpoint before final review-record amendment:**
  `7e7ad2818bc443e06953a58bfb3307cd977f2379`
- **Coverage:** bounded; only Findings 1–2, their dependent recovery and proof
  claims, and this review record changed
- **Stage 1 mode:** context-integrated in the presiding context; no second
  isolated reviewer
- **Review Finding 1:** passed. The delta, design, proposal, and tasks agree on
  exact residual-state reporting, a stop on later and remote effects, repair
  only to the already reviewed and approved result under existing authority,
  and a new owner decision for every materially different write. Automated
  Evidence 2 now induces and observes the mismatch route.
- **Review Finding 2:** passed. Automated Evidence 4 and task 3.3 now restrict
  the documentation fresh reader to sequence reconstruction, representative-
  request classification, applicable-surface and correct-or-stop explanation,
  and the no-dispatch boundary. They provide no proposal content and request no
  proposal review.
- **Delta applicability:** passed under OpenSpec 1.8.0. The complete modified
  requirement preserves all six accepted scenarios, the added requirement is
  distinct, and strict validation passes. No `skip_specs` marker is present or
  appropriate.
- **Documentation review:** passed for plan readiness. The owning skill and
  human guide contain the complete explanation; the Kit README and direct
  roadmap-standard consumer are identified as summaries. The plan covers
  completeness/correctness, audience effectiveness, organization, links, and
  a comprehension-only fresh-reader check.
- **Evidence preview:** Automated Evidence 1–4 each have a clear claim,
  proportional feasible method, expected result, and stable identity. Human
  Acceptance 1 is one explicit post-Change-Review owner decision and is not
  inferred. The primary real-use coverage includes narrow and consequential
  flows, correction and decision routes, approval refusal, exact capture,
  induced mismatch recovery, and remote-effect refusal.
- **Roadmap impact:** none. The change remains a legitimate standalone owner
  objective; the two relevant active improvement packets remain advisory and
  unchanged.
- **Limitations:** Plan Review does not establish implementation or delivery
  evidence. The actual isolated reviewer configuration was not independently
  exposed beyond the requested selection.
- **Result:** stable and Apply-ready. Change Execute requires a separate owner
  invocation and authority qualification.

## Feedback Item 1: Improvement Capture must consume the shared review rules

- **Source:** owner Direction after the prior stable result
- **Target:** `add-proportional-improvement-review` at `1d9cbcd`
- **Correction-run base:** `02a91a46cb508d148ea5abca28968ee3c0af3942`
- **Observation:** The proportional Improvement Capture design described its
  own material review surfaces even though Roadmap, Plan, and Change Review
  already consume a shared assessment. The observed checkpoint plan also
  showed that the shared assessment did not make risk/reward explicit enough.
- **Assessment:** Valid within-change correction. It preserves the approved
  proportional same-context review and removes duplication by reusing the
  existing shared rules. Adding an explicit risk/reward factor strengthens the
  same quality decision without changing review routing or authority.
- **Disposition:** `accept`; the owner clarified that the rules already exist,
  Improvement Capture must plug into them, and risk/reward must be added there.
- **Correction:** Keep `review-and-response.md` as the shared material-
  assessment owner and `change-boundaries.md` as the minimum-sufficiency owner;
  add explicit cost/benefit and introduced/reduced-risk comparison; make
  Improvement Capture a thin consumer without importing lifecycle machinery.
- **Affected surfaces:** proposal, `improvement-reporting` delta, design,
  tasks, Automated Evidence 1–3, Human Acceptance 1, shared-review ownership,
  risk, alternatives, maintenance, documentation, and direct consumer claims.
- **Roadmap effect:** none.

This correction preserves all prior findings and their dispositions. It
returns automatically to bounded Plan Review and authorizes no implementation,
capture write, external effect, execution, acceptance, completion, archive,
push, or publication.

## Bounded recheck after Feedback Item 1

- **Review baseline:** stable plan at `1d9cbcd`
- **Coverage:** bounded to shared-assessment ownership, explicit risk/reward,
  Improvement Capture consumption, and directly affected proof and guidance
- **Rigor:** Focused challenge because the correction touches all review
  consumers but preserves established routing, authority, and accepted review
  semantics
- **Stage 1 mode:** context-integrated under the bounded automatic-review rule;
  no second isolated reviewer

The corrected plan passes the minimum-sufficiency challenge. It uses the
existing assessment owners, adds one missing explicit comparison there, and
gives Improvement Capture one thin consumer reference. It does not create a
second checklist, lifecycle wrapper, phase, record, rigor ladder, reviewer
profile, or dispatch path. The credible broader alternative—generalizing all
review orchestration around Improvement Capture—adds authority and routing
complexity without improving the required assessment reuse.

The existing accepted `governed-review` requirement already requires review of
unnecessary complexity, maintainability, alternatives, risks, affected claims,
and the smallest remedy. Making their benefit, burden, and risk relationship
explicit in the owning standard clarifies that accepted assessment; it does
not change review entry, stages, authority, routing, or another accepted
scenario. A separate `governed-review` delta is therefore not required. If
implementation would change any of those semantics rather than clarify them,
execution must stop and route a new plan correction.

OpenSpec 1.8.0 reports one complete `MODIFIED improvement-reporting`
requirement preserving all six accepted scenarios and one distinct `ADDED`
requirement with seven scenarios. `skip_specs` remains absent and correct.
Strict validation passes. Automated Evidence 1–3 now cover the single owner,
all four consumers, explicit risk/reward, a costly-automation versus safe-stop
case, and preserved approval and authority boundaries. Automated Evidence 4
and Human Acceptance 1 remain coherent and are not inferred.

**Bounded recheck result:** `Stable`. The corrected plan is Apply-ready.
Execution, capture writes, external effects, acceptance, completion, archive,
push, and publication remain unauthorized.

## Feedback Item 2: Risk/reward must follow the shared finding-output rule

- **Source:** owner Feedback and subsequent implementation Direction after
  delivery
- **Observation:** The corrected plan required the agent to state its
  risk/reward judgment even though no other shared assessment factor had a
  factor-specific reporting requirement. The Improvement Capture skill also
  repeated generic assessment and calibration factors beside its shared-rule
  reference.
- **Assessment:** Valid within-change protected-meaning correction. The special
  output rule is arbitrary and overfits the motivating incident. Risk/reward
  should be assessed by the shared rule and reported under the existing
  material-findings-and-limitations contract. The consumer should state only
  Improvement Capture-specific application details.
- **Disposition:** `accept`; authorized plan correction.
- **Correction:** Remove the risk/reward-only explicit-output requirement and
  the illustrative automation/recovery/files/controls restatement. Preserve
  the shared risk/reward assessment itself. Require risk/reward, like every
  other factor, to appear when it yields a material finding or limitation.
  Remove generic factor duplication from Improvement Capture while preserving
  its specific privacy, ownership, proposal relationship, roadmap fit, packet,
  sequencing, routing, and no-isolation rules.
- **Roadmap effect:** none.
- **Return route:** Change Update → bounded Plan Review → Change Execute → the
  originating Change Review.

## Bounded recheck after Feedback Item 2

- **Coverage and mode:** bounded and context-integrated; the correction changes
  only shared-assessment output semantics, consumer composition, and their
  directly dependent planning and proof claims.
- **Protected meaning:** preserved. Improvement Capture still reviews before
  confirmation, applies the shared risk/reward assessment proportionally,
  remains context-integrated, and follows the same correction, approval,
  fidelity, privacy, and authority boundaries.
- **Minimum sufficiency:** passed. The plan removes a factor-specific reporting
  rule and duplicated generic factors instead of adding another output schema
  or consumer checklist.
- **Delta applicability:** passed under OpenSpec 1.8.0. The complete modified
  requirement retains all six accepted scenarios, and the corrected added
  requirement retains all seven scenarios.
- **Validation:** strict change validation and `git diff --check` pass.
- **Result:** stable and Apply-ready for the exact bounded remediation. The
  owner's implementation Direction authorizes Change Execute after this stable
  review; completed remediation returns to the originating Change Review.

## Feedback Item 3: Correction history does not belong in normative surfaces

- **Source:** owner Feedback and exact implementation Direction after the
  remediation at `39d096d`.
- **Observation:** The remediation replaced the original special output rule
  with explanatory sentences saying risk/reward follows the general rule and
  telling Improvement Capture not to copy shared factors. Those sentences
  preserve the correction conversation instead of expressing necessary
  durable behavior.
- **Assessment:** Valid within-change correction. The general shared output
  rule already governs every assessment bullet, and the skill's shared-rule
  reference already establishes composition. No replacement explanation is
  needed.
- **Disposition:** `accept`; authorized plan correction.
- **Correction:** Delete the factor-specific output explanation from the delta
  and shared standard. Reduce the skill to applying the shared assessment
  proportionally followed by capture-specific instructions. Remove tests that
  require either explanatory sentence while retaining structural proof of the
  shared owner and thin consumer.
- **Roadmap effect:** none.
- **Return route:** Change Update → bounded Plan Review → Change Execute → the
  originating Change Review.

## Bounded recheck after Feedback Item 3

- **Coverage and mode:** bounded and context-integrated.
- **Protected meaning:** preserved. Risk/reward remains a shared assessment
  factor; the existing material-findings rule remains its output contract; and
  Improvement Capture retains its proportional review and capture-specific
  behavior.
- **Minimum sufficiency:** passed. The corrected plan deletes redundant
  explanation without adding replacement policy.
- **Delta applicability:** the complete modified requirement retains all six
  accepted scenarios, and the added requirement retains all seven scenarios.
- **Result:** stable and Apply-ready for the exact owner-authorized remediation.
