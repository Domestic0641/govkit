# Review findings

## Feedback Item 1: README explanation is too large and misplaced

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** The independent-plan-review explanation occupies too much of
  the normal workflow section. A small owner-facing explanation under “What
  owners should expect” should be sufficient.
- **Evidence and assessment:** `.openspec-kit/README.md` lines 66–95 add about
  thirty lines before the governed-skill index. The approved proposal called
  for one concise update, and the documentation standard says a README is an
  orientation surface rather than a complete manual. The shared standard and
  skills already own the detail.
- **Disposition and correction route:** Accept. Implementation-only
  documentation remediation against the adequate plan: replace the passage
  with a short owner-facing paragraph under “What owners should expect” that
  explains proportional review, distinguishes `plan-review.md` from
  post-execution review, and links to the shared standard.
- **Status:** Open.
- **Remaining condition:** Apply the bounded README correction and repeat
  documentation and link checks.

## Feedback Item 2: Exploration should precede review in the shared standard

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** Exploration forms the planning result before independent
  review challenges it, so the standard should present those methods in
  chronological order.
- **Evidence and assessment:** `.openspec-kit/standards/planning-and-exploration.md`
  starts independent review at line 8 and places the reserved “Explore before
  planning” section at line 227. The approved design says the methods have
  different timing and that later work will fill the exploration method. The
  current order works against that timing and will become more confusing when
  the reserved section is implemented.
- **Disposition and correction route:** Accept. Implementation-only
  remediation: put the exploration section before independent review. Until
  the separate exploration change fills it, keep only the minimum truthful
  placeholder or omit the empty section if the later change can add it
  cleanly.
- **Status:** Open.
- **Remaining condition:** Reorder the standard without pre-implementing the
  separately planned exploration behavior.

## Feedback Item 3: The recommended classification is too abstract

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** “A fresh challenge has material expected value” does not say
  what is being challenged or what useful result is expected.
- **Evidence and assessment:** The `Recommended` paragraph in
  `.openspec-kit/standards/planning-and-exploration.md` names examples
  afterward, but its controlling sentence relies on the abstract phrase
  “fresh challenge.” A reader should not need to infer that the reviewer is
  challenging assumptions, alternatives, scope, complexity, feasibility, and
  proof.
- **Disposition and correction route:** Accept. Implementation-only wording
  remediation: say that review is recommended when an independent reviewer
  has a meaningful chance of finding an overlooked alternative, unsupported
  assumption, unnecessary complexity, scope mistake, or proof gap even though
  none could cause the elevated consequences that make review required.
- **Status:** Open.
- **Remaining condition:** Replace the abstract sentence and retain concise
  examples.
- **Follow-up assessment:** Feedback Item 7 supersedes the proposed wording
  correction. The remediation must first decide whether `recommended` is a
  useful distinct state and, if retained, define it by expected benefit,
  bounded residual risk, and review cost rather than mere plausibility of a
  finding.

## Feedback Item 4: Reviewer selection and fresh-task persistence are not clear

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** Reviewer selection and unavailable-isolation handling are
  linked, and the manual fresh-task route does not explain how review output
  becomes durable `plan-review.md` content.
- **Evidence and assessment:** Reviewer selection appears at lines 114–126 of
  the shared standard, while unavailable-isolation behavior appears at lines
  198–225 after findings, re-review, and record rules. The standard says a
  fresh task receives a prompt, but it does not directly distinguish a fresh
  invocation of the owning skill—which can persist findings and dispositions—
  from a pure read-only reviewer whose output remains only in conversation.
- **Disposition and correction route:** Accept. Implementation-only
  remediation. Keep the concerns sequential rather than merging them:
  identify the reviewer, immediately handle availability, then conduct and
  record review. State the two persistence routes explicitly. The normal
  fallback invokes the owning skill in a fresh task; that agent forms findings
  before edits and then writes `plan-review.md`. A pure read-only reviewer
  cannot save the record, so its result must be supplied back to the owning
  workflow.
- **Status:** Open.
- **Remaining condition:** Clarify the shared concept and keep each skill’s
  exact checkpoint, write, approval, and return behavior in that skill.
- **Follow-up assessment:** Feedback Item 8 corrects the proposed normal
  fallback. The fresh reviewer should remain prompt-driven and read-only; it
  returns an output packet to the governing workflow rather than invoking that
  workflow and writing `plan-review.md` itself.

## Feedback Item 5: The standard and consumer skills duplicate responsibilities

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** The shared standard should own criteria, content, rationale,
  and requirements. The three skills should retain only procedure and should
  not repeat the standard.
- **Evidence and assessment:** The approved design explicitly assigns the
  common rubric to the standard and limits consumers to phase-specific timing,
  inputs, record locations, authority, and stops. Instead:
  `.agents/skills/change-initiate/SKILL.md` lines 228–273 repeat
  classification dimensions, packet contents, reviewer rules, records,
  invalidation, and fallback; `.agents/skills/roadmap-develop/SKILL.md` lines
  103–143 repeat required triggers, packet contents, challenge dimensions,
  reviewer rules, reconciliation, record placement, and fallback; and
  `.agents/skills/change-update/SKILL.md` lines 97–126 repeat packet,
  invalidation, reviewer, and fallback rules. The execution evidence also
  incorrectly states that focused inspection found no duplicated consumer
  rubric.
- **Disposition and correction route:** Accept. Blocking documentation and
  design-conformance defect. Implementation-only remediation against the
  adequate plan:
  - keep classification, common packet fields, challenge dimensions, reviewer
    qualifications, finding/verdict taxonomy, invalidation principles, and
    generic fresh-task prompt requirements in the standard;
  - keep only timing, workflow-specific packet additions, record location,
    owner authority, checkpoint behavior, and return/stop behavior in each
    skill; and
  - correct the inaccurate execution-evidence statement after remediation.
- **Status:** Open.
- **Remaining condition:** Streamline all three skills, re-read the complete
  standard/skill responsibility map, and repeat strict validation,
  fresh-reader, link, distribution, and diff checks.

## Feedback Item 6: The standard should own one reviewer-availability decision gate

- **Source and checkpoint:** Additional owner feedback during independent
  review of checkpoint `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** The standard can own the choice between launching an isolated
  subagent and returning a user-started fresh-task continuation, provided the
  instructions are directive and apply regardless of which workflow invokes
  review.
- **Evidence and assessment:** This clarifies the correct boundary between
  Feedback Items 4 and 5. Reviewer availability, truthful independence,
  required-versus-recommended behavior, prompt completeness, and the rule to
  form findings before edits are common method. The exact checkpointed state,
  permitted support-record write, owner-approval boundary, and return target
  vary by workflow.
- **Disposition and correction route:** Accept. The shared standard should
  state one ordered decision gate:
  1. classify the completed planning result;
  2. determine whether a context-isolated reviewer is available;
  3. when available, launch one read-only reviewer with the bounded packet;
  4. when unavailable and review is required, prevent readiness, preserve
     resumable state, and return a complete fresh-task prompt;
  5. when unavailable and review is recommended, offer fresh-task review or
     proceeding with review recorded as declined;
  6. in the fresh task, invoke the owning workflow, reconstruct the named
     packet, form findings before any edit, and then let that workflow persist
     and disposition them; and
  7. never count same-context self-review as independent.

  Each consumer skill should define only what resumable state it preserves,
  where it records the result, which writes and approvals it owns, and where
  control returns.
- **Status:** Open.
- **Remaining condition:** Implement the common decision gate once in the
  standard and reduce each skill to its workflow-specific adapter.
- **Follow-up assessment:** Feedback Item 8 refines step 6. The fresh task runs
  a prompt-driven read-only review and returns an output packet. The paused or
  re-established governing workflow validates and persists that packet.

## Feedback Item 7: Reconsider whether `recommended` is a useful category

- **Source and checkpoint:** Additional owner feedback during focused review
  at `e0b2f7cbbfd39dbd8e7e401dcd3d9bdc0443f2b1`.
- **Feedback:** A recommendation should reflect not only what a reviewer might
  find, but the benefit of reviewing and the bounded risk of proceeding
  without review. It is unclear whether a separate `recommended` state is
  necessary.
- **Evidence and assessment:** Mere possibility of finding an overlooked
  alternative or assumption does not distinguish `recommended`; almost any
  plan could satisfy that test. Three categories are useful only if they
  produce three materially distinct and understandable decisions:
  - `required`: proceeding without independent review is not acceptably safe
    or well-grounded;
  - `recommended`: review is expected to materially improve confidence,
    reduce a meaningful but bounded residual risk, or improve the plan enough
    that its likely benefit exceeds its cost, while proceeding without review
    remains reasonable; and
  - `not needed`: expected review benefit is negligible relative to its cost
    because the result is familiar, bounded, reversible, and directly proved.

  The current standard does not express that cost-benefit and residual-risk
  distinction. A binary model is credible: make review required only at the
  mandatory threshold and otherwise allow an optional review recommendation
  without a durable classification. That is simpler, but loses the explicit
  autonomous-review path for worthwhile borderline cases.
- **Disposition and correction route:** Human judgment required before
  remediation. Compare two exact alternatives:
  1. retain three states and define `recommended` by expected material benefit
     exceeding review cost plus bounded residual risk; or
  2. use `required` / `not required`, with a non-normative optional-review
     suggestion when review may still help.

  Do not implement Feedback Item 3’s wording until this category decision is
  made.
- **Owner decision:** Approved the recommended three-state model. Retain
  `required`, define `recommended` by expected material benefit exceeding
  review cost with meaningful but bounded residual risk and reasonable
  unreviewed proceeding, and retain `not needed` for negligible expected
  review value.
- **Status:** Decided; remediation pending.
- **Remaining condition:** Reconcile the standard, consumer procedure,
  records, examples, and delta specifications consistently with the approved
  three-state model.

## Feedback Item 8: Manual fresh review should exchange input and output packets

- **Source and checkpoint:** Additional owner feedback during focused review
  at `e0b2f7cbbfd39dbd8e7e401dcd3d9bdc0443f2b1`.
- **Feedback:** When an in-session isolated reviewer is unavailable, the
  governing agent should provide an input packet, a fresh prompt-driven
  reviewer should return an output packet, and that output should be supplied
  back to the governing workflow.
- **Evidence and assessment:** This is cleaner than having the fresh reviewer
  invoke the owning skill and later write its own result. It preserves the
  reviewer’s read-only independence and keeps persistence, dispositions, and
  edits exclusively with the governing workflow. The external handoff is not
  automatic: the owner carries the output packet back to the paused governing
  conversation or supplies both packets to a newly invoked owning workflow.
- **Disposition and correction route:** Accept. The shared standard should
  define a workflow-neutral protocol:
  1. the governing workflow freezes the reviewed checkpoint or unwritten
     recommendation and emits a self-contained **review input packet** plus
     copyable prompt;
  2. the owner starts a fresh task with no inherited planning conversation;
  3. that task remains `Phase: None`, prompt-driven, and read-only, verifies
     the packet and directly relevant evidence, and returns a structured
     **review output packet** containing reviewer identity and limitations,
     reviewed target and manifest, findings and evidence, verdict, unresolved
     human decisions, and no dispositions or edits;
  4. the owner returns the output packet to the paused governing workflow, or
     invokes the owning workflow with both packets when the original context
     cannot continue;
  5. the governing workflow verifies checkpoint and packet identity, records
     `plan-review.md` or the roadmap review result, dispositions findings,
     reconciles authorized artifacts, validates, and follows its ordinary
     approval and stop boundary.

  The input and output packets are conversation handoff objects, not new
  repository artifacts or hidden state. Each consumer skill defines only what
  it freezes, what durable record it writes after return, and how it resumes.
- **Status:** Open.
- **Remaining condition:** Replace the earlier fresh-task description in the
  standard and affected skills/specifications with this two-packet protocol.

## Review result

- **Overall result:** Does not pass.
- **Reason:** Feedback Item 5 is a material violation of the approved
  responsibility map and documentation anti-duplication rule. Feedback Items
  1–4, 6, and 8 are actionable clarity, organization, and workflow-persistence
  defects or refinements. Feedback Item 7's three-state classification
  decision is approved and ready for remediation.
- **Recommended route:** Implement now through bounded remediation of the
  decided items. Reconcile planning where needed, then remediate the standard,
  README, three consumer skills, evidence statement, and affected
  specifications. Run a fresh independent re-check of all eight items and the
  directly affected surfaces.
