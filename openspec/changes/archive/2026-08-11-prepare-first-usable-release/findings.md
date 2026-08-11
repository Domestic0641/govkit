# Change Review findings — prepare-first-usable-release

## Review Finding 1: committed green-suite proof fails

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`, reviewing source-ready
  `bec9952`.
- **Evidence:** `tests/first-usable-release.test.mjs` compares the archive with
  `HEAD`, which after commit is the shortened active record. The test therefore
  fails and invalidates Automated Evidence 6–8 and the candidate package.
- **Assessment/class:** Verified; `local correction` within the approved
  delivery. Protected outcome and roadmap meaning are unchanged.
- **Disposition/route:** `accept`. Change Execute must compare with immutable
  pre-migration base `e147a3a`, add normalized body/episode/checkpoint proof,
  rerun the full suite, create a replacement source-ready checkpoint, and
  rebuild the candidate.
- **Execute return:** The preservation check now compares normalized full text,
  headings, episodes, links, and checkpoint identities against immutable base
  `e147a3a`; the complete source suite passes 80/80 from the corrected tree.
- **Status:** Implemented; returns to bounded Change Review.

## Review Finding 2: scenario-level fixtures are incomplete

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`.
- **Evidence:** The focused fixture primarily asserts prose presence and does
  not execute the representative route, stop, classification, sanitization,
  packet, or side-effect cases promised by Automated Evidence 2–5.
- **Assessment/class:** Verified proof gap; `local correction`. Normative
  behavior appears coherent, but task/evidence completion is not yet truthful.
- **Disposition/route:** `accept`. Add table-driven observable fixtures for
  roadmap admission, informed/uninformed standalone routing, review
  nonpromotion, OPERATE/BUILD/CHANGE, ownership classification, sanitization,
  conditional handoff, and before/after no-effect checks. Narrow claims to the
  exact exercised behavior.
- **Execute return:** Versioned table-driven fixtures now exercise eight route,
  stop, classification, and nonpromotion cases plus three ownership,
  sanitization, conditional-destination, limitation, and no-side-effect packet
  cases. Evidence claims are limited to those deterministic cases.
- **Status:** Implemented; returns to bounded Change Review.

## Review Finding 3: roadmap-facing current state is stale

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`.
- **Evidence:** The active roadmap review baseline still says Change Execute is
  underway and names only `e147a3a`; the canonical roadmap pointer still says
  execution may be invoked after planning correction, while delivery is now in
  Change Review.
- **Assessment/class:** Verified `strategic correction` limited to roadmap-layer
  current baseline and next-action facts. Item identity, status `Active`,
  objective, sequence, dependencies, outcome, and boundaries remain unchanged.
- **Disposition/route:** `pending owner decision`. Recommend `update now`
  through Roadmap Develop, or `defer/skip` and record standalone divergence
  with no roadmap lifecycle effect. Change Review has no roadmap-write
  authority.
- **Owner decision and resolution:** The owner selected `update now` and
  directed phase-owned mechanical synchronization. Roadmap checkpoint
  `5db4384`, Change Update `ec253bd`, Plan Review `ed88ee2`, source-ready
  delivery `bd2807e`, and evidence successor `658e1b1` implement and prove the
  correction. The canonical roadmap now keeps item 11 Active, identifies
  Change Review as the next action, and assigns unambiguous Initiate/Execute
  transitions to their causing phases without separate Roadmap Develop work.
- **Status:** Resolved by bounded Change Review.

## Review Finding 4: improvement destination is unconditional

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`.
- **Evidence:** The skill conditions the official repository on supported Kit
  ownership, but the canonical template always proposes that destination.
- **Assessment/class:** Verified `local correction`; this affects ownership and
  external-write safety without changing the planned reporting outcome.
- **Disposition/route:** `accept`. Make the template destination conditional
  and cover project-local and unresolved cases in representative fixtures.
- **Execute return:** The canonical destination is now conditional and the
  project-local and unresolved fixture cases suppress the Kit repository.
- **Status:** Implemented; returns to bounded Change Review.

## Review Finding 5: Toolkit Sync advertises retired input

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`.
- **Evidence:** Runtime uses the reserved bootstrap probe, but direct CLI help
  still advertises `--source-change` and tests still pass `sourceChange`.
- **Assessment/class:** Verified `local correction`; implementation behavior is
  correct but interface/proof remains inconsistent.
- **Disposition/route:** `accept`. Remove the obsolete help and fixture input,
  then prove admission without any maintenance-change identity.
- **Execute return:** Direct CLI help and fixture inputs no longer expose
  `sourceChange`; bootstrap admission tests pass without maintenance-change
  identity.
- **Status:** Implemented; returns to bounded Change Review.

## Newly exposed follow-up: packaged recovery approval timing

- **Source:** Complete-suite validation of the consolidated correction.
- **Evidence:** The expanded payload made an existing fixed 15-second fixture
  approval arrive before the disclosed plan, yielding `ERR_USE_AFTER_CLOSE`.
- **Assessment/disposition:** Exact test-only `local correction`, newly exposed
  by the first correction and covered by the one permitted follow-up batch.
  Increase the fixture wait to 30 seconds; product approval behavior remains
  unchanged.
- **Resolution:** Focused packaged bootstrap tests pass 11/11 and the complete
  source suite passes 80/80. No further correction cycle is opened.

## Stage 1 configuration and limitations

- **Profile:** `stage-1-reviewer`; Codex; Producer `gpt-5.6-sol`/low; selected
  and requested reviewer `gpt-5.6-sol`/medium. Actual reviewer model/reasoning
  was not independently exposed.
- **Limitations:** The deleted tarball/disposable root could not be replayed;
  external publication absence cannot be proven from local refs alone. The
  reviewer made no writes and no acceptance judgment.

## Bounded Change Review return

- **Target:** Corrected source-ready `6f152f7` and replacement evidence
  successor `97fddd8`.
- **Coverage/mode:** `bounded`; context-integrated Stage 1 over every changed
  surface and invalidated proof. No second reviewer was dispatched.
- **Finding 1:** `resolved`. Immutable-base normalized history proof passes and
  the replacement complete suite passes 80/80.
- **Finding 2:** `resolved`. Eleven representative deterministic cases cover
  the promised route, stop, classification, nonpromotion, sanitization,
  conditional handoff, limitation, and no-effect outcomes.
- **Finding 4:** `resolved`. The canonical destination is conditional and
  non-Kit/unresolved cases do not target the Kit repository.
- **Finding 5:** `resolved`. No direct help or fixture caller uses the retired
  maintenance-change input; reserved-probe admission remains covered.
- **Follow-up timing defect:** `resolved`. The existing fixture now reaches the
  intended after-write recovery path; the complete package/bootstrap subset
  passes.
- **Finding 3:** Still `pending owner decision`; separable and unchanged.
- **Convergence:** The consolidated correction and one newly exposed follow-up
  are complete. No further correction cycle is available or needed.

## Final bounded Change Review return for Finding 3

- **Target:** Source-ready `bd2807e` and evidence successor `658e1b1`, against
  reviewed correction checkpoint `ed88ee2`.
- **Coverage/mode:** `bounded`; context-integrated Stage 1 and presiding Stage
  2 covered every changed source, documentation, fixture, task, evidence, and
  roadmap-dependency surface. No isolated reviewer was dispatched for this
  automatic bounded recheck.
- **Plan and behavior:** The implementation leaves the selected roadmap item
  Active without changing another item, advances its pointer to Change Review
  in the same delivery checkpoint, gives standalone changes no roadmap effect,
  and stops ambiguity for Roadmap Develop. Initiate and Complete ownership and
  strategic roadmap meaning remain unchanged.
- **Proof:** The focused suite passes 9/9, the complete source suite passes
  81/81, strict OpenSpec validation passes, all 42 tasks are complete, and the
  replacement package/disposable proof is internally consistent and bound to
  `bd2807e`.
- **Fresh reader:** Both advisory wording findings were implemented; no
  unresolved documentation finding remains.
- **External-state limitation:** `origin/main` now contains `bd2807e`. This
  workflow performed no push and the local evidence successor remains one
  commit ahead, but local Git cannot attribute the concurrent remote update.
  No tag contains the candidate, and no tarball publication or deployment was
  performed or observed.
- **Result:** Finding 3 is resolved. No material finding or separately
  preservable nonblocking opportunity remains. Change Review is stable and
  Human Acceptance 1–5 remain explicit owner decisions.

## Human Change Review feedback — documentation and instruction hardening

**Source:** Owner review on 2026-08-10, including the attached “Phase 1
Handoff — V0.1 Documentation Release Hardening.” The owner directed that the
handoff be addressed through the current change rather than by ad hoc edits.

### Feedback Item 1: Classify OPERATE before governed mode and lifecycle routing

- **Concern:** Governance and the managed agent block introduce BUILD/CHANGE
  versus OPERATE, but do not make the early exit explicit enough. “Use one
  mode” can read as applying to OPERATE even though OPERATE creates no phase
  and may have no governed frame.
- **Assessment:** Verified wording and procedure-order defect. Existing
  protected meaning already says OPERATE creates no Governance Kit phase and
  uses project-owned authority. Clarifying that only BUILD/CHANGE continues
  through governed mode/owner routing preserves behavior.
- **Disposition/class:** `accept`; `plan correction`. Put classification before
  governed mode/owner selection, state the OPERATE exit explicitly, and make
  the managed block give that decision early prominence without substantially
  redesigning the kernel.

### Feedback Item 2: Place Plan Review's inception challenge inside Stage 1 checks

- **Concern:** The parent-to-outcome and outcome-to-plan sufficiency challenge
  appears as a detached preface rather than one of the things Stage 1 checks.
- **Assessment:** Verified organization defect. This is a Plan Review-specific
  Stage 1 check and belongs in the shared inspection list, with the skill
  composing that owner rather than restating it before procedural steps.
- **Disposition/class:** `accept`; `plan correction`. Integrate the check into
  the Stage 1 list and align the Plan Review skill without changing rigor,
  isolation, or review architecture.

### Feedback Item 3: Bound implementation sufficiency without reopening the plan

- **Concern/question:** Whether minimum sufficiency also applies to Change
  Execute and Change Review.
- **Assessment:** The parent-to-outcome-to-plan hierarchy is a planning
  judgment and must not let Execute re-scope a reviewed plan. Execute does have
  implementation judgment: it should choose the smallest faithful
  implementation that satisfies the approved requirements, tasks, safeguards,
  and proof. Change Review already checks unnecessary complexity, redundancy,
  maintainability, owner intent, and over-broad effects.
- **Disposition/class:** `accept in part`; `plan correction`. Clarify
  minimum-sufficient *implementation within the stable plan* in Execute and
  identify the existing Change Review complexity checks as its verification.
  Do not add a fourth parent/outcome hierarchy decision or authority to omit
  reviewed tasks.

### Feedback Item 4: Simplify Stage 2 nonblocking-opportunity wording

- **Concern:** The opening paragraph is opaque, appears to repeat recursive
  review limits, and does not explain deferral versus a separately authorized
  preservation route.
- **Assessment:** Verified clarity and placement defect. The intended rule is
  that useful review learning cannot self-promote into active scope.
  `deferred` means record “not in this result” with no new active work;
  preservation means a separately authorized future-ideas, issue, roadmap, or
  change action. The recursive-review sentence repeats an existing convergence
  rule.
- **Disposition/class:** `accept`; `plan correction`. Keep the nonpromotion
  rule, define the two outcomes plainly, and remove or relocate duplicate
  convergence wording without changing correction-cycle behavior.

### Feedback Item 5: Qualify the roadmap relationship before Initiate's authority gate

- **Concern:** Change Initiate's roadmap discovery currently appears in
  Procedure step 0 after an authority gate that already requires an exact
  roadmap relationship. “Every applicable active roadmap” also leaves
  multiple-roadmap handling unclear.
- **Assessment:** Verified procedural-order defect. A repository may have
  multiple active objectives, but a single change needs one exact selected
  roadmap/item or a qualified standalone route. If more than one roadmap
  materially applies and the relationship cannot be resolved mechanically,
  initiation must stop for Roadmap Develop/owner resolution before declaring
  planning authority.
- **Disposition/class:** `accept`; `plan correction`. Move roadmap discovery,
  item selection, ambiguity handling, and informed standalone choice before
  the authority gate and declaration; leave artifact authoring in Procedure.

### Feedback Item 6: Separate human improvement-report orientation from agent procedure

- **Concern:** `improvement-reporting.md` reads as agent instructions although
  the normal human action is simply to ask the agent to capture a likely Kit
  improvement.
- **Assessment:** Verified audience and canonical-ownership defect. The human
  guide should explain trigger, result, privacy/no-write boundary, and next
  authorization. The skill should own qualification and packet procedure; the
  template should own packet shape.
- **Disposition/class:** `accept`; `plan correction`. Shorten the human guide
  and remove duplicated procedural detail rather than adding another summary.

### Feedback Item 7: Use a binary project-owned versus Kit-owned reporting gate

- **Concern:** OpenSpec, harness/model, environment/tooling, and unresolved
  categories make the skill vague, and the route for project-local learning is
  unclear.
- **Assessment:** The broad categories were intended to prevent false Kit
  attribution, but they exceed the skill's supported outcome. Project-local
  observations do not automatically become future ideas: they remain with the
  project's current lifecycle or operational owner and require separate
  authority. Evidence insufficient to establish Kit ownership should not
  produce an official Kit handoff.
- **Disposition/class:** `accept`; `plan correction`. Qualify only
  `Governance Kit-owned` or `project-owned`; when neither is supportable, stop
  as unresolved and request the minimum safe investigation. The skill prepares
  a Kit issue packet only for supported Kit ownership and otherwise returns a
  concise project-owned/unresolved route with no promotion or write.

### Feedback Item 8: Put workflow rules in their natural procedural position

- **Concern:** New minimum-sufficiency and archive rules were placed at the
  start of Plan Review, Roadmap Authoring, and Roadmap Review rather than at
  the step where they apply.
- **Assessment:** Verified document-organization defect. The rules are sound,
  but their placement obscures sequence.
- **Disposition/class:** `accept`; `plan correction`. Integrate roadmap
  sufficiency into the authoring step that settles sequence and move episode
  archival to the final review-close step. Apply the same placement discipline
  to directly affected skills without changing ownership or architecture.

### Feedback Item 9: Apply the attached Phase 1 documentation hardening packet

- **Concern:** The delivered documentation contains hard-coded conflicting
  workflow counts, stale OpenSpec integration/future-installer claims,
  historical C01/C02 experiment material in installed guidance, a retired
  active-change reference, and overly internal README/Getting Started content.
- **Assessment:** Verified against current files. Current examples include
  `nine` in root README, `ten` in the installed README and its focused test,
  `eight` in Manage Documentation, future-installer and C01/C02 passages in
  the integration guide, and `strengthen-project-exploration` in the reusable
  planning standard. README and Getting Started also expose review/controller
  and maintainer mechanics before owner tasks.
- **Disposition/class:** `accept`; `plan correction`. Apply all seven required
  correction groups from the handoff: structural inventory language; current
  integration truth; removal of active-change residue; human-front-door
  README; primary versus automatic/supporting actions; task-focused three-path
  Getting Started with maintainer packaging owned by release readiness; and
  tests that verify owner-needed facts rather than incidental prose.

### Feedback Item 10: Preserve Phase 1 boundaries and defer architecture redesign

- **Concern:** Documentation corrections must not become the broader planned
  redesign of governance instructions, documentation-management machinery,
  canonical-owner testing, or workflow architecture.
- **Assessment:** This boundary is necessary and compatible with roadmap item
  11. The accepted inline corrections are targeted clarification and
  information placement, not a governance or review redesign.
- **Disposition/class:** `accept`; `no roadmap change`. Keep the managed block,
  Governance, review standard, shared lifecycle architecture, profiles,
  controller, and documentation machinery structurally intact. Record broader
  consolidation and machinery work only as separate post-release learning;
  do not add it to active scope or `future-ideas.md` without separate authority.

## Consolidated route for Feedback Items 1–10

- **Protected meaning:** Existing BUILD/CHANGE and OPERATE behavior,
  minimum-sufficiency outcomes, lifecycle ownership, review architecture,
  permissions, package identity, release boundary, and Human Acceptance remain
  authoritative. The correction improves sequencing, audience fit, factual
  currency, ownership, and the bounded improvement-capture contract.
- **Roadmap impact:** `no roadmap change`. Item 11 remains Active in Change
  Review; objective, item identity, sequence, dependencies, status, and next
  action remain accurate.
- **Correction class:** One bounded complete-plan correction. The improvement
  ownership gate and Execute sufficiency clarification affect reviewed plan and
  delta meaning; the documentation handoff adds exact delivery and evidence
  surfaces. Ad hoc implementation-only editing is therefore not permitted.
- **Authority and route:** The owner's direction to address the attached
  packet authorizes the bounded sequence `Change Update -> Plan Review ->
  Change Execute -> Change Review`, subject to each retained gate. No push,
  tag, publication, deployment, acceptance, completion, broad documentation
  architecture redesign, or unrelated cleanup is authorized.

## Bounded Change Review return for Phase 1 documentation hardening

- **Target/baseline:** Automatic bounded review of source-ready `c06844a` and
  evidence successor `84ab032` against corrected Plan Review `fb1b03a` and the
  previously stable delivery at `b3594fc`.
- **Coverage/mode:** Context-integrated Stage 1 covered all 26 changed paths,
  their governing deltas, documentation relationships, distribution and
  package effects, roadmap trace, invalidated proof, and preserved claims. The
  exact paths and effects are known, the owner-reviewed correction is bounded,
  and protected release and roadmap meaning remains stable; no isolated
  reviewer was dispatched.
- **Feedback Items 1–5:** `resolved`. Action classification exits OPERATE before
  frame/mode routing; Plan Review inception sufficiency is in the Stage 1
  checklist; Execute uses minimum-sufficient faithful implementation without
  re-scoping; Stage 2 plainly distinguishes deferral from separately
  authorized preservation; and Change Initiate qualifies one exact
  roadmap/item or informed standalone route before its authority declaration.
- **Feedback Items 6–8:** `resolved`. Human improvement guidance, agent
  procedure, and Kit-only packet shape have distinct owners; project-owned and
  unresolved observations stop without a Kit packet or automatic promotion;
  and the Plan Review and Roadmap Develop instructions now occur at their
  procedural decision points.
- **Feedback Items 9–10:** `resolved`. Installed documentation is owner-first
  and current, inventory is structural, integration guidance omits historical
  experiment/future-installer prose, retired-change residue is absent from
  reusable planning guidance, and the correction did not introduce the
  excluded architecture or machinery redesign.
- **Stage 1 result:** No critical issue, warning, suggestion, or separately
  preservable nonblocking opportunity remains. Completeness is 48/48 tasks and
  18/18 requirements; all 41 scenarios have matching implementation or
  representative structural/behavioral evidence. Design and project patterns
  remain coherent.
- **Stage 2 result:** Stable reviewed delivery; `no roadmap change`. Item 11
  remains Active with Change Review/Human Acceptance as its canonical next
  action. Human Acceptance 1–5 remain explicit owner decisions and are not
  inferred by review.

## Human Change Review feedback — protected-meaning confirmation and improvement intake

**Source:** Owner feedback following the Phase 1 documentation review. The
owner required the agent to confirm its interpretation before changing
protected meaning, approved routing the consolidated correction plan, and
directed the improvement-proposal system to replace the entire Future Ideas
infrastructure.

### Feedback Item 11: Confirm protected-meaning interpretations before correction

- **Concern:** General direction to “address” feedback was treated as approval
  of the agent's consequential interpretation and of the full Update/Review/
  Execute sequence.
- **Assessment:** Verified authority defect. Feedback or broad correction
  direction does not approve an agent-selected protected-meaning result.
- **Disposition/class:** `accept`; `plan correction`. Add an explicit
  protected-meaning confirmation packet before Change Update. For a
  feedback-derived correction, stable Plan Review must summarize the corrected
  plan and stop before Execute unless the owner previously approved the exact
  meaning and execution sequence.

### Feedback Item 12: Keep multi-roadmap support exceptional and unambiguous

- **Concern:** Multiple active roadmaps/objectives sounded like the ordinary
  case and obscured how one change selects its governing relationship.
- **Assessment:** Independent objectives may coexist, but one action and
  change must target one exact roadmap/item. Several plausible relationships
  are strategic ambiguity.
- **Disposition/class:** `accept`; `plan correction`. Preserve current support
  for independent objectives, describe it as exceptional, and stop for owner/
  Roadmap Develop resolution when more than one roadmap plausibly applies.

### Feedback Item 13: Replace bug-oriented capture with one improvement intake

- **Concern:** Improvement capture and its packet read like bug reporting and
  gave project-owned proposals no durable route.
- **Assessment:** Verified outcome defect. Improvements also include
  documentation, usability, adoption, enhancements, and new capabilities.
- **Disposition/class:** `accept`; `strategic correction`. Replace separate
  bug/idea concepts with one project-owned dated `improvements/` intake whose
  active proposal folders contain `improvement.md`, `evidence.md`, and optional
  `support-brief.md`/sanitized references. Type and likely owner are metadata,
  not separate workflows.

### Feedback Item 14: Archive disposition without discarding support value

- **Concern:** Research, ideas, external recommendations, and other support
  remain useful after a roadmap or change adopts a proposal.
- **Assessment:** Accepted. Intake disposition and evidence usefulness have
  different lifetimes.
- **Disposition/class:** `accept`; `strategic correction`. The workflow that
  durably adopts, rejects, resolves, duplicates, supersedes, or transfers a
  proposal moves its complete packet to `improvements/archive/` and adds a
  disposition record. Roadmaps and changes link the archived packet as
  supporting evidence. Deferred proposals remain active unless the owner
  dispositions them otherwise.

### Feedback Item 15: Omit GitHub Issues and route Kit proposals to maintenance

- **Concern:** Project issues are not a supported near-term route; Kit-owned
  proposals should enter the Kit maintenance repository directly.
- **Assessment:** Accepted. A branch and draft pull request can add a sanitized
  dated proposal folder without merging it or activating lifecycle scope.
- **Disposition/class:** `accept`; `plan correction`. Remove issue creation
  from the supported outcome. Project-owned packets remain in the project.
  After exact external-write authorization, Kit-owned packets use a branch,
  commit, push, and draft PR targeting
  `Domestic0641/openspec-governance-kit`; no direct-main write or merge occurs.

### Feedback Item 16: Deprecate the Future Ideas infrastructure

- **Concern/direction:** The improvement intake should replace, not coexist
  with, the current Future Ideas template, files, routes, and terminology.
- **Assessment:** This changes roadmap-layer strategy and the distributable
  product contract. Existing useful Future Ideas content must be migrated
  without loss and linked from its new proposal packets.
- **Disposition/class:** `accept`; `strategic correction`, `update now`.
  Roadmap Develop must replace Future Ideas ownership with the improvement
  intake, preserve active objective/item meaning, and define migration and
  archival boundaries before Change Update revises the plan.

### Feedback Item 17: Clarify activation, terminology, setup, and runtime guidance

- **Concern:** The README sounds as though the user classifies governed work;
  `parent-to-outcome` is opaque; Getting Started does not explain package
  download/build or give all agent prompts; and the human OpenSpec guide leads
  with maintainer-level contract mechanics.
- **Assessment:** Verified documentation and contract-terminology defects.
  OPERATE should remain outside the governed frame so the Kit does not acquire
  operational ownership.
- **Disposition/class:** `accept`; `plan correction`. Explain when the agent
  activates governance; use explicit roadmap/owner objective-to-change-outcome
  and change-outcome-to-plan language; provide simple download/build guidance
  plus prompts for new-project creation, existing install, and upgrade; and
  move structured runtime detail beneath a short human explanation.

## Consolidated route for Feedback Items 11–17

- **Owner confirmation:** The owner approved routing this consolidated packet
  and explicitly added full Future Ideas deprecation. The approved sequence is
  `Roadmap Develop -> Change Update -> Plan Review`, then return control with a
  corrected-plan summary. It does not authorize Change Execute.
- **Roadmap effect:** Replace the Future Ideas strategy/support mechanism with
  the dated improvement-proposal intake while keeping item 11 Active, its
  first-usable-release outcome, sequence, dependencies, status, and Human
  Acceptance boundary intact.
- **Protected meaning:** The new confirmation gates, improvement lifecycle,
  Kit repository external-write route, and Future Ideas deprecation require
  roadmap and plan correction. OPERATE remains outside the governed frame;
  multi-roadmap support remains exceptional rather than prohibited.
- **External boundary:** Planning may specify branch/draft-PR behavior but may
  not write GitHub, push, merge, publish, or deploy. Every future submission
  requires exact destination/content/effect authorization.

## Final bounded Change Review return for the owner-confirmed correction

- **Entry/provenance:** Automatic handoff from the completed, owner-authorized
  Change Execute correction at immutable source-ready checkpoint `c085279` and
  its unpublished evidence successor.
- **Coverage/mode:** `bounded`; context-integrated Stage 1 and presiding Stage
  2 covered the complete 60-path correction, its 56 completed tasks, all
  applicable delta scenarios, package proof, migration preservation, roadmap
  alignment, and external-effect boundaries.
- **Stage 1 result:** No critical issue, warning, suggestion, or separately
  preservable nonblocking opportunity remains. The 25 delta operations contain
  24 additions and one modification across 68 scenarios; all five accepted
  governed-review scenarios remain represented. `skip_specs` is correctly
  unset because this correction changes governed behavior and supplies delta
  specifications.
- **Verification:** The focused suite passes 24/24, the complete supported
  source test command passes, strict OpenSpec validation passes 15/15, all six
  changed skill folders pass `quick_validate.py`, and `git diff --check`
  passes. The exact package proof remains bound to immutable `c085279`; this
  review does not relabel that package as a release artifact.
- **Stage 2 result:** Stable reviewed delivery; `no roadmap change`. Roadmap
  V1 item 11 remains Active and its strategic outcome, dependencies, sequence,
  and Human Acceptance boundary are unchanged.
- **External effects:** No GitHub write, Issue, branch, push, draft pull
  request, merge, accepted-spec sync, archive, tag, publication, deployment,
  release, or Human Acceptance occurred.
- **Status/next authority:** Review is complete and the delivery is ready for
  Human Acceptance 1–5. Acceptance is not inferred; the owner must perform or
  decide those five checks before Change Complete can be considered.

## Human Change Review feedback — flexible proposal development and reuse

### Feedback Item 18: Make evidence inline by default and support open-ended
briefs

- **Concern/direction:** Requiring a separate evidence file makes a small
  improvement packet unnecessarily fragmented. The optional brief is too
  narrowly framed for detailed research, brainstorming, rationale,
  architecture, suggested phasing, and external recommendations.
- **Assessment:** Accepted. One flexible `improvement.md` should be complete by
  default. Separate evidence and an open-ended support brief remain optional
  only when their detail would obscure the proposal.
- **Disposition/class:** `accept`; `plan correction`.

### Feedback Item 19: Consolidate and enrich the migrated proposals

- **Concern/direction:** Merge each migrated packet's short evidence into its
  proposal and bring relevant preserved catalog/support content into the
  proposal or a packet-local brief.
- **Assessment:** Accepted. Ten proposals need independent usability while the
  two migration references remain byte-preserved historical evidence. The five
  proposals with substantial source research receive focused packet-local
  briefs; shorter rationale stays inline.
- **Disposition/class:** `accept`; `plan correction`.

### Feedback Item 20: Make Improvement Capture a proportional thinking partner

- **Concern/direction:** The skill should investigate, brainstorm, and propose
  a solution proportionally instead of behaving like a bug-report preview.
- **Assessment:** Accepted. Narrow defects may receive concise diagnoses and
  recommendations; consequential or ambiguous opportunities may compose
  read-only `openspec-explore`. That composition creates no OpenSpec artifact,
  implementation, or lifecycle effect.
- **Disposition/class:** `accept`; `plan correction`.

### Feedback Item 21: Detect related proposals and assess roadmap fit

- **Concern/direction:** Project proposal development should avoid duplicates,
  enhance related ideas, and assess fit with the applicable active roadmap.
- **Assessment:** Accepted with the existing nonpromotion boundary preserved.
  A credible fit recommends Roadmap Develop or follows an exact
  already-authorized handoff; it never adopts or promotes the proposal merely
  from agent assessment.
- **Disposition/class:** `accept`; `plan correction`; `no roadmap change`.

### Feedback Item 22: Use proposals as Roadmap and Change planning input

- **Concern/direction:** Roadmap Develop should support bounded portfolio
  selection requests, and Change Initiate should reuse proposal evidence,
  research, brainstorming, background, and architecture rather than repeat
  exploration.
- **Assessment:** Accepted. Roadmap Develop uses summary-first comparison and
  owner-confirmed dispositions. Change Initiate consumes linked active or
  adopted archived support, revalidates current applicability, and keeps the
  change plan authoritative.
- **Disposition/class:** `accept`; `plan correction`; `no roadmap change`.

### Feedback Item 23: Keep one proposal concept and place templates canonically

- **Concern/questions:** What distinguishes an improvement report from a
  proposal, and should templates live inside the skill?
- **Assessment:** There is no useful durable `report` artifact: reporting is
  an input action and the preserved artifact is an improvement proposal.
  Owner-facing terms and the human guide should use `proposal`. The canonical
  templates remain under `.openspec-kit/docs/templates/` because humans,
  Improvement Capture, Roadmap Develop, and Change Initiate share them; the
  skill links them and stays concise. The existing OpenSpec capability path is
  retained as an internal artifact identity during this update.
- **Disposition/class:** terminology `accept` as `plan correction`; template
  relocation `reject` as unnecessary coupling.

### Feedback Item 24: Integrate checkpoint action selection visibly

- **Concern/questions:** The checkpoint decision table appears after the
  canonical 11-step procedure, and the package-evidence successor looks like
  an extra correction commit.
- **Assessment:** Accepted. The table is normatively part of the same procedure
  but should precede it and be consumed by the relevant numbered steps. A
  package manifest that embeds the source hash is a genuine dependency: the
  source cannot be amended without invalidating the package, so one
  consolidated evidence/review successor is required. It is not one commit per
  correction.
- **Disposition/class:** `accept`; `plan correction`.

## Confirmed correction route for Feedback Items 18–24

- **Owner confirmation:** The owner replied `approved` to the complete
  protected-meaning summary. The authorized sequence is `Change Update -> Plan
  Review -> return corrected-plan summary`; it grants no Change Execute
  authority.
- **Protected outcome:** One flexible dated improvement proposal supports
  proportional diagnosis, brainstorming, recommendation, optional Explore,
  duplicate/roadmap-fit assessment, and later planning reuse. Inline evidence
  is the default; split evidence and an open-ended brief are optional.
- **Preserved meaning:** Privacy, exact local/external write approval,
  project/Kit ownership, unresolved stop, no GitHub Issues, no automatic
  lifecycle promotion, no implementation or acceptance authority, and intact
  archival support remain unchanged.
- **Roadmap effect:** `no roadmap change`. V1 item 11 remains Active with the
  same outcome, sequence, dependencies, status, and Human Acceptance boundary.
- **Affected plan surfaces:** Proposal, improvement-reporting,
  roadmap-development, change-initiation, and governed-review deltas; design;
  tasks; findings/evidence; validation and replacement package-proof plan.
- **Invalidated proof:** Current Improvement Capture/template/migration,
  roadmap/initiation reuse, checkpoint-placement, package, and Human Acceptance
  3 claims require corrected delivery and replacement proof. Unrelated proof
  remains reliable unless execution changes its supporting assumptions.

## Plan Review Finding 6: two execution decisions need exact expression

- **Source/checkpoint:** Automatic bounded Plan Review of Update working commit
  `450539e`; context-integrated Focused challenge.
- **Finding:** The protected outcome requires consistent owner-facing proposal
  terminology and safe roadmap-fit assessment, but the plan does not name the
  exact human-guide rename or the stop when more than one roadmap objective is
  a credible fit.
- **Assessment/class:** Verified narrow ambiguity; `plan correction`. It does
  not change the confirmed outcome, roadmap, permissions, or delivery
  boundary.
- **Disposition/route:** `accept`. Name
  `.openspec-kit/docs/improvement-reporting.md` ->
  `.openspec-kit/docs/improvement-proposals.md`, update all direct links while
  preserving the internal OpenSpec capability path, and require Improvement
  Capture to report multiple credible fits and stop for owner/Roadmap Develop
  selection rather than choosing or promoting one.
- **Status:** Implemented in the same safe Update run; bounded Plan Review
  recheck passes.

## Final bounded Plan Review return for Feedback Items 18–24

- **Entry/provenance:** Automatic handoff from owner-authorized Change Update;
  immutable run base `1b70629`, working commit `450539e` before safe amendment.
- **Coverage/rigor/mode:** `bounded`; Focused challenge;
  context-integrated Stage 1. The review covered every changed planning and
  record path plus directly affected implementation, documentation, migration,
  proof, acceptance, roadmap, and checkpoint consequences.
- **Minimum sufficiency:** The objective-to-change-outcome relationship remains
  V1 item 11's usable improvement-proposal route. The change-outcome-to-plan
  relationship includes only the flexible proposal model, proportional
  exploration/recommendation, duplicate and roadmap-fit assessment, planning
  reuse, source-packet consolidation, exact terminology, checkpoint placement,
  and necessary proof. A template-only correction is simpler but incomplete;
  separate bug/idea/report workflows, automatic roadmap promotion, templates
  hidden in the skill, and mandatory deep exploration add unnecessary
  complexity or violate preserved boundaries.
- **Roadmap alignment:** `no roadmap change`. Item 11 remains Active and its
  objective, sequence, dependencies, item boundary, and Human Acceptance gate
  remain accurate. Multiple credible fits stop rather than changing strategy.
- **Plan result:** Complete and Apply-ready with 56/64 tasks complete and tasks
  13.1–13.8 pending. Proposal, four applicable delta specifications, design,
  tasks, proof, limitations, and acceptance are coherent. `skip_specs` remains
  unset because behavioral deltas are required.
- **Review result:** No unresolved critical issue, warning, suggestion, or
  useful nonblocking opportunity remains. The corrected plan is stable.
- **Execution authority:** None. Per the confirmed sequence, control returns
  with the corrected-plan summary; Change Execute requires a separate exact
  owner invocation.

## Final bounded Change Review for flexible improvement proposals

- **Entry/provenance:** Automatic handoff from owner-authorized Change Execute;
  Plan-Reviewed base `906aa7c`, immutable package source `6ec45aa`, and safe
  package-evidence/review successor `16dc359` before review amendment.
- **Coverage/rigor/mode:** `bounded`; Verification with focused challenge;
  context-integrated Stage 1. The reviewed scope is tasks 13.1–13.8 and their
  exact guide, template, skill, planning-reuse, migrated-packet, checkpoint,
  fixture, evidence, and package effects.
- **Stage 1 result:** The delivery faithfully implements the reviewed flexible
  proposal model. A simple defect can remain concise; a complex opportunity can
  preserve proportionate research and ideation; Explore is read-only; likely
  duplicates enhance an existing packet; ambiguous roadmap fit stops; portfolio
  and Change Initiate reuse remain advisory and owner-controlled; inline evidence
  is default; and split evidence/support stay optional. The checkpoint table
  visibly selects the numbered procedure and correctly treats the package source
  hash as the genuine dependency behind this one successor.
- **Specification and roadmap:** All 64/64 tasks are complete. The delta inventory
  remains 25 operations (24 `ADDED`, one `MODIFIED`) and 77 scenarios. Direct
  comparison confirms the sole modified governed-review requirement retains all
  five accepted scenarios and adds the reviewed clarification scenarios. V1 item
  11 remains Active with the existing Change Review pointer; no strategy changed.
- **Stage 2 dispositions:** No critical issue, warning, suggestion, or useful
  nonblocking opportunity remains after the three fresh-reader copy edits already
  incorporated during Execute. No correction route is needed.
- **Result:** Stable and ready for Human Acceptance 1–5. Acceptance, completion,
  archive, accepted-spec synchronization, tag, publication, deployment, and
  release remain unauthorized and pending.
