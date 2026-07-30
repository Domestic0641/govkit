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
- **Status:** Resolved in remediation.
- **Resolution evidence:** The large workflow passage was removed.
  `.openspec-kit/README.md` now has one short linked paragraph under “What
  owners should expect”; fresh-reader and link checks passed.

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
- **Status:** Resolved in remediation.
- **Resolution evidence:** The reserved exploration section now precedes
  independent review without adding the separately planned exploration
  method.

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
- **Status:** Resolved in remediation.
- **Resolution evidence:** `Recommended` now requires expected material
  benefit exceeding review cost, meaningful but bounded residual risk,
  reasonable unreviewed proceeding, and recorded benefit, cost, and risk.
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
- **Status:** Resolved in remediation.
- **Resolution evidence:** Reviewer selection now immediately precedes one
  availability gate. The standard defines the manual input/output packet
  exchange; consumers define their checkpoint, persistence, authority, and
  return behavior.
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
- **Status:** Resolved in remediation.
- **Resolution evidence:** The three wrapper sections were reduced to
  workflow-specific timing, state, persistence, authority, and return
  behavior. Focused searches and the fresh reader found no material rubric
  duplication. The inaccurate evidence claim was corrected.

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
- **Status:** Resolved in remediation.
- **Resolution evidence:** One ordered availability gate now lives in the
  standard and all consumers link to it as workflow-specific adapters.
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
- **Status:** Resolved in remediation.
- **Resolution evidence:** The approved three-state meaning is reconciled
  across the standard, proposal, design, and change-initiation and
  roadmap-development deltas.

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
- **Status:** Resolved in remediation.
- **Resolution evidence:** The standard, consumer adapters, proposal, design,
  research, and delta specifications now use a governor input packet, fresh
  prompt-driven read-only reviewer output packet, and governing-workflow
  verification and persistence.

## Review result

- **Baseline result:** Did not pass at
  `e0b2f7cbbfd39dbd8e7e401dcd3d9bdc0443f2b1`.
- **Remediation result:** Feedback Items 1-8 are resolved by the authorized
  implementation and planning reconciliation. A context-isolated fresh reader
  found no material documentation blocker and its four editorial comments
  were applied.
- **Status:** Superseded by the passing fresh independent re-review of
  execution checkpoint `d619e441be4bc53f3d24c111b26c4ee7a4cb2ad7`
  recorded below.
- **Recommended route:** Complete Human Acceptance 1-2 before invoking
  `change-complete add-independent-plan-critique`.

## Feedback Item 9: Consequential review findings need an explicit owner-input procedure

- **Source and checkpoint:** Owner feedback after remediation checkpoint
  `4a7e466a8eee7d6c78e9b7606d26c512c51bbe68`.
- **Feedback:** The standard identifies `Human judgment` findings and says
  they block readiness, but it does not say clearly when the governing agent
  must ask the owner or what decision request it should present.
- **Evidence and assessment:** The research standard limits questions to
  consequential decisions, and the review standard assigns dispositions to
  the governing workflow. The missing bridge left owner interaction implied:
  it did not distinguish a factual issue the agent should investigate, an
  exact correction within existing authority, and a consequential choice
  requiring owner preference, authority, or risk acceptance.
- **Disposition and correction route:** Accept. Add one shared
  owner-decision procedure that requires the finding and governing assessment,
  focused question, credible options, evidence and uncertainty, trade-offs,
  recommendation, readiness effect, and durable separation of reviewer
  recommendation from owner decision.
- **Status:** Resolved and independently re-reviewed.
- **Resolution evidence:** The shared standard now defines when to seek owner
  input, what to present, what not to delegate to the owner, how to record the
  answer, and why an unresolved consequential choice blocks readiness. Fresh
  review at `d619e441be4bc53f3d24c111b26c4ee7a4cb2ad7`
  found the procedure complete and consistent with all three consumer
  workflows.

## Feedback Item 10: Reviewer availability is transport, not a separate method

- **Source and checkpoint:** Owner feedback after remediation checkpoint
  `4a7e466a8eee7d6c78e9b7606d26c512c51bbe68`.
- **Feedback:** “Shared availability gate” is unclear, and automatic subagent
  review versus manual fresh-task review appears to be the same behavior.
- **Evidence and assessment:** Both routes use an isolated read-only reviewer,
  the same bounded input, the same findings and verdict, and the same
  governing-workflow reconciliation. Only packet transport differs. The
  availability-gate label obscured that equivalence.
- **Disposition and correction route:** Accept. Rename the section to “Choose
  how to run the review,” state the equivalence directly, and retain one short
  ordered branch only for automatic versus owner-mediated packet transport.
- **Status:** Resolved and independently re-reviewed.
- **Resolution evidence:** The standard now owns one review procedure with
  two transports and uses plain-language branch instructions. Fresh review at
  `d619e441be4bc53f3d24c111b26c4ee7a4cb2ad7` confirmed that
  the automatic and owner-mediated routes differ only in packet transport and
  preserve the same read-only reviewer contract.

## Feedback Item 11: The same shared behavior applies to all three planning consumers

- **Source and checkpoint:** Owner feedback after remediation checkpoint
  `4a7e466a8eee7d6c78e9b7606d26c512c51bbe68`.
- **Feedback:** The common review and human-input behavior applies to
  `change-initiate`, `change-update`, and `roadmap-develop`.
- **Evidence and assessment:** The standard is the correct owner of reviewer
  selection, packet exchange, output handling, finding taxonomy, and
  owner-decision criteria. Each consumer needs only its checkpoint, durable
  record, approval boundary, and return behavior.
- **Disposition and correction route:** Accept. Apply the shared procedure to
  all three capability contracts and remove route mechanics from the three
  wrapper adapters.
- **Status:** Resolved and independently re-reviewed.
- **Resolution evidence:** The delta specifications reference the shared
  owner-decision behavior, while each wrapper retains only its
  workflow-specific state and authority. Fresh review at
  `d619e441be4bc53f3d24c111b26c4ee7a4cb2ad7` found no
  material duplication of the shared classification, packet, finding,
  reviewer-selection, or owner-decision method in the three adapters.

## Fresh independent re-review result

- **Source and checkpoint:** Owner-invoked `change-review` of execution
  checkpoint `d619e441be4bc53f3d24c111b26c4ee7a4cb2ad7`.
- **Scope:** Feedback Items 1-11 and the documentation, workflow adapters,
  planning artifacts, delta specifications, evidence, requirements, risks,
  and checks invalidated by their remediation. The earlier result for
  unchanged surfaces was preserved.
- **Evidence and assessment:** All 42 delivery tasks are checked. The 11 delta
  requirements and 49 scenarios map to the shared planning-and-exploration
  standard, the three phase-specific adapters, governance routing, and owner
  orientation. Strict OpenSpec validation, focused relative-link checks,
  distribution and changed-path checks, and committed-diff whitespace checks
  passed. Independent fresh-reader assessment found the shared method,
  owner-decision procedure, two review transports, wrapper responsibilities,
  and concise README orientation clear and mutually consistent.
- **Findings:** Feedback Items 1-11 are resolved. No additional material
  `Review Finding` was identified; optional editorial preference alone did
  not block the result.
- **Limitations:** This documentation-led result cannot establish behavior of
  every future host or model configuration. The standard requires each
  workflow to record the actual reviewer configuration or limitation. Human
  Acceptance 1-2 remain unrecorded and are not inferred by this review.
- **Final result:** Passed. The change is ready for the two planned human
  acceptance decisions, but not yet for completion.

## Feedback Item 12: Existing plan review needs one direct entry point

- **Source and checkpoint:** Owner feedback after passing review checkpoint
  `0192695ea3c155b1810968cc9e47987e612a7b7b`.
- **Feedback:** Owners should be able to invoke plan review for an existing
  change without first knowing whether `change-initiate`, `change-update`, or
  a current governing phase owns that plan. The entry point should resemble
  the planned thin `explore-develop` wrapper.
- **Evidence and assessment:** The delivered method supports manual review,
  but its public invocation depends on plan state. That preserves authority
  but exposes an avoidable internal routing choice to owners. A thin
  supporting `plan-review` skill can inspect state and compose the current
  owner while the shared standard remains canonical. Having all planning
  consumers invoke that skill would instead create nested workflow ownership
  and duplicate the standard's role.
- **Disposition and correction route:** Owner approved plan-and-remediate.
  Add one non-phase-owning, read-only `plan-review` entry point for named
  existing OpenSpec changes; keep review, dispositions, edits, checkpoints,
  and approval with initiation, Update, or the retained governing phase; keep
  roadmap development and all three consumers applying the shared standard
  directly.
- **Status:** Resolved in bounded implementation; fresh independent review
  remains.
- **Resolution evidence:** `.agents/skills/plan-review/SKILL.md` now provides
  the direct state-aware entry point. The shared standard remains canonical;
  governance and the README route the skill; the three planning consumers do
  not invoke it. Pending, approved, retained-parent, owner-requested
  `not needed`, and ineligible routes were exercised or traced. A
  context-isolated fresh reader found the final routing mutually exclusive and
  clear after its accepted comments were applied. Focused validation is
  recorded in `evidence.md`.

## Feedback Item 13: Direct plan review must not imply correction

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `fb2108fd72c87ef61766df9de43fe41845e0ad9e`.
- **Feedback:** After `plan-review` selects and composes the controlling
  workflow, that workflow should run the independent assessment but must not
  apply findings automatically. A separately invoked review may be
  informational, so the owner should always choose what happens next.
- **Evidence and assessment:** Standalone assessment-only Update already
  blocks edits, but the pending-plan route inherits initiation's ordinary
  reconciliation authority and a retained execution parent may already have
  correction authority. The direct entry point therefore needs one explicit
  review-only authority envelope that attenuates every route until a later
  exact owner choice.
- **Disposition and correction route:** Owner chose implement-now by replying
  `proceed` to the exact plan-and-remediate recommendation. Preserve advisory
  `plan-review.md` writes, prohibit planning, roadmap, approval, readiness,
  implementation, and delivery edits, and require a handoff after every
  verdict with unchanged, investigation, plan-only, and bounded
  plan-and-delivery choices.
- **Status:** Resolved in bounded remediation; fresh independent review
  remains required.
- **Resolution evidence:** `.agents/skills/plan-review/SKILL.md` now carries
  the review-only envelope through every route and always returns an explicit
  choice. Initiation and Update repeat the applicable boundary, while the
  shared standard, governance router, and README explain it at their audience
  level. A context-isolated fresh reader confirmed the permission and handoff
  semantics and its useful wording clarifications were applied. Focused route,
  link, distribution, strict OpenSpec, and diff checks are recorded in
  `evidence.md`.

## Feedback Item 14: Direct review and feedback assessment need distinct roles

- **Source and checkpoint:** Owner design feedback after execution checkpoint
  `02c2fa7`.
- **Feedback:** Internal initiation review should remain part of
  `change-initiate`. A separately invoked `plan-review` should review any
  complete plan without state-based routing. Reviewer findings may include a
  suggested remedy, but actionable feedback should flow to assessment-only
  `change-update`, which supplies the governing disposition and exact
  correction recommendation. Non-actionable results should not incur a
  duplicate Update pass. Initiation and Update should use the same underlying
  feedback-assessment rules, and Update should have proportionate access to
  planning investigation and exploration resources within its narrower
  authority.
- **Evidence and assessment:** The delivered direct entry point routes by
  pending, approved, or active state and repeats review-only exceptions in
  initiation and Update. That obscures the simpler actor split and risks
  duplicate analysis. The shared standard already separates reviewer advice
  from governing dispositions and supports common owner-decision and
  re-review rules. A complete-plan direct route plus one shared
  feedback-assessment procedure preserves those protections with fewer
  branches. The separate `strengthen-project-exploration` change already owns
  the future shared wrapper and depth method, so this correction may add only
  bounded upstream Explore access and must not edit that plan.
- **Owner decision:** Approved the design and explicitly authorized planning
  reconciliation plus bounded execution.
- **Disposition and correction route:** Plan and remediate. Reconcile the
  affected plan and capability deltas; update `plan-review`,
  `change-initiate`, `change-update`, the shared standard, governance router,
  and owner README; preserve ordinary roadmap review, post-execution review,
  and the separate exploration change's ownership.
- **Status:** Resolved in bounded remediation; fresh independent review
  remains required.
- **Resolution evidence:** Direct `plan-review` now reviews any complete plan
  itself, returns `Ready` and non-pursued Optional advice directly, and sends
  actionable findings to assessment-only Update. The shared standard gives
  initiation and Update one feedback-assessment procedure; Update reuses the
  review packet, owns dispositions and the governing recommendation, and may
  investigate proportionately without crossing the change boundary. The
  governance router and README use the same owner-facing explanation. A
  context-isolated fresh reader identified six wording ambiguities over three
  passes; every in-scope comment was accepted, and the final pass found no
  remaining contradiction. Route, link, distribution, responsibility,
  validation, and diff evidence is recorded in `evidence.md`.

## Feedback Item 15: Separate review, feedback, direction, and human decisions

- **Source and checkpoint:** Owner documentation assessment and correction
  approval after execution checkpoint `a0167e7`.
- **Feedback:** Reorganize the planning-and-exploration standard around the
  reader's path: when review runs, packet preparation, automatic or manual
  isolated review, reviewer output, and a separate response to plan feedback.
  Direct `plan-review` should accept only a complete Apply-ready plan before
  execution; incomplete plans return to planning and executed changes use
  `change-review`. Apply the same distinction between feedback and direction
  to post-execution change feedback. Define how the governing agent decides
  that an item requires human judgment and how it conveys its recommendation.
- **Evidence and assessment:** The current standard interleaves direct and
  internal triggers, transport, reviewer output, feedback assessment, owner
  decisions, re-review, and recordkeeping. The direct entry point also accepts
  executing and reviewed changes, which overlaps post-execution review.
  Governance currently asks owners to choose assess-first or implement-now
  for every material post-execution comment even when their instruction
  already makes that intent explicit. A shared intent rule and explicit
  human-decision test remove unnecessary questions while preserving owner
  authority.
- **Owner decision:** Approved the proposed correction set, explicitly
  extended the feedback-versus-direction rule to `change-review`, requested
  the human-review criteria, and authorized implementation.
- **Disposition and correction route:** Plan and remediate. Reconcile the
  shared standard, direct and consuming plan-review workflows, governance,
  owner orientation, post-execution review, applicable capability deltas,
  validation, and evidence. Preserve the existing independent reviewer,
  review-only, correction-authority, and fresh re-review boundaries.
- **Status:** Resolved in bounded remediation; fresh independent review remains
  required.
- **Resolution evidence:** The shared standard now follows the review journey
  and separates plan-feedback response. Direct `plan-review` is limited to
  complete Apply-ready pre-execution plans. Governance, plan workflows,
  `change-review`, and `change-execute` apply the feedback, direction,
  ambiguous-input, and governing-agent human-decision rules. A
  context-isolated fresh reader found four wording defects; every comment was
  accepted and corrected. Strict validation and focused route, link,
  distribution, responsibility, and diff checks are recorded in
  `evidence.md`.

## Feedback Item 16: Use one complete-plan editor and one review round

- **Source and checkpoint:** Owner assessment and iterative design direction
  after execution checkpoint `bb85372`.
- **Feedback:** Simplify the review method and workflow skills; define
  lifecycle-independent feedback classifications; make `plan-review.md` the
  pre-execution record for human and independent-review feedback; make
  `findings.md` the record after execution begins; use one workflow for every
  edit to a complete plan; compose the installed upstream OpenSpec workflows
  explicitly; and prohibit recursive independent plan review.
- **Evidence and assessment:** The current planning standard mixes review
  triggering, review transport, feedback assessment, recordkeeping, and
  re-review. `change-update` repeats artifact-reconciliation behavior already
  owned by `openspec-update-change`, overlaps its own proposal, assessment, and
  reconciliation sections, and branches partly on conversation continuity.
  The upstream Update skill is lifecycle-neutral: it revises existing planning
  artifacts before or after implementation and directs an implemented change
  back to Apply when delivery no longer matches. Current Initiation and Update
  requirements also contain focused and full re-review loops that can recurse
  on reviewer findings.
- **Owner decisions:**
  - Direct owner-requested plan review always runs and is recorded as
    `owner-requested`; only governing workflows classify autonomous review as
    `required`, `recommended`, or `not needed`.
  - Select the reviewer before building the packet. Put the required challenge
    and output inside that packet.
  - Keep only authority and stop rules in governance. Put feedback assessment,
    records, correction handling, and review mechanics in shared standards.
  - Interpret feedback or direction against two intent classes:
    `correction within existing intent` and `substantive change of intent`.
    Existing-intent planning corrections improve how the approved meaning is
    expressed; existing-intent execution corrections align delivery with the
    approved plan. Intent changes alter the intended result and require an
    exact recommendation and approval before plan and delivery changes.
  - Use `plan-review.md` before execution for both human plan feedback and
    independent-review results. Once execution begins, use `findings.md` and
    `evidence.md`.
  - `change-initiate` creates the first complete plan. Every later edit to
    existing complete planning artifacts uses the Governance Kit
    `change-update` wrapper, embedded when another phase governs, and delegates
    artifact discovery and reconciliation to `openspec-update-change`.
  - Initiation may run at most one internal independent-review round. Update
    may run at most one independent-review round, only when human feedback
    initiated that Update and no independent review was already supplied.
    Reviewer findings never trigger another independent reviewer.
  - Replace “owner-mediated fresh-task review” with “manual independent review
    in a fresh task” and express the affected skills as short logical
    workflows.
- **Disposition and correction route:** Plan only. Reconcile the proposal,
  design, research, affected capability deltas, tasks, findings, and evidence.
  Do not edit implementation. After approval of the revised plan, execute the
  implementation through a separately authorized remediation action.
- **Status:** Resolved in execution; fresh independent Change Review pending.
- **Resolution evidence:** The proposal, design, research, six affected
  capability deltas, tasks, findings, and evidence are reconciled. Strict
  OpenSpec validation and focused stale-route, terminology, task-state, and
  diff-hygiene checks pass. Execution then delivered the shared standards,
  wrapper simplification, accepted contracts, route matrix, and fresh-reader
  correction recorded in `evidence.md`. The exact execution checkpoint is
  reported in the handoff.

## Review Finding 1: Strict OpenSpec validation is no longer satisfied

- **Source and checkpoint:** Independent Change Review at
  `c010a0ae48d702dab400f92587f9a133337af750`, reviewing execution checkpoint
  `dccf8cda6546bdb4bd1c6cac9360c1bdf1cb6900`.
- **Affected requirement and paths:** Automated Evidence 1; the delta
  requirements headed `Update permits one nonrecursive independent-review
  round` in `specs/change-update/spec.md:112` and `Honest roadmap continuation
  without an isolated reviewer` in `specs/roadmap-development/spec.md:76`.
- **Evidence and assessment:** `openspec validate add-independent-plan-critique
  --strict` fails because each requirement's first parsed content line does
  not contain `SHALL` or `MUST`. `openspec validate --all --strict` also fails
  for this change and the matching accepted `change-update` and
  `roadmap-development` specifications. This contradicts the current
  `evidence.md` assertion that strict validation passed and prevents the
  change from being an apply-ready, strictly valid delivery.
- **Effect:** Blocking. The acceptance and completion gates cannot rely on the
  recorded automated evidence while the governing schema validation fails.
- **Disposition and correction route:** Accepted. Change Update corrected the
  delta requirements and reopened task 15.7. Change Execute must reconcile the
  matching accepted specifications, rerun strict validation, and record the
  replacement evidence. This remains within the approved intent and requires
  no new outcome.
- **Status:** Resolved and independently re-reviewed.
- **Resolution evidence and limitation:** The two matching accepted
  requirements now use the same normative form as the corrected deltas, and
  `openspec validate add-independent-plan-critique --strict` passes. The
  broader repository check still exposes separate legacy requirement-form
  errors in accepted specifications outside this change's two corrected
  requirements; that limitation is recorded in `evidence.md` and does not
  alter this change's outcome. Independent Change Review at
  `d54fd722b185e02776d595228f41b6e0dea8f0a5` verified the remediated delivery
  and evidence.
