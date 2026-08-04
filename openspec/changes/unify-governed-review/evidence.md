## Execution authority and baseline

- **Target:** `unify-governed-review`, OpenSpec Governance Kit V1 roadmap
  item 7.
- **Execution approval:** The owner invoked
  `change-execute unify-governed-review` on 2026-07-31.
- **Plan Review prerequisite:** The owner reported that a fresh Plan Review
  had passed and explicitly waived any additional Plan Review for this exact
  plan before execution. The repository contains no post-`a1a904a` review
  checkpoint or durable passing review result, so the missing durable review
  record is recorded as `waived`, not `passed`.
- **Override limitation and risk:** The claimed passing review's packet,
  findings, model configuration, and limitations cannot be reconstructed from
  repository evidence. Execution relies on the owner's exact override and
  does not treat it as evidence that any review claim passed.
- **Starting checkpoint:**
  `a1a904aed7e16284fd8c98fad52a33012d09902f` on `main`; tracked worktree and
  index were clean and matched `origin/main` when execution qualified.
- **Dependency evidence:** Accepted intake completion
  `5c4ab5d80c5cf8d6c85d76d99c9fb812d23b233b`, roadmap architecture
  checkpoint `4b5ce79c0a006dda95849de1b92444af26204408`, and roadmap bootstrap
  proof correction `f7bcabdcdc2a211bb062942811c0fc6982e928c4` are ancestors of the
  starting checkpoint.
- **Pending overlap:** `add-toolkit-installation` and
  `strengthen-project-exploration` each remain unexecuted with zero completed
  delivery tasks. Their planning artifacts are evidence dependencies only and
  are excluded from this execution write set; both require requalification
  against the delivered review contract before execution.
- **Bootstrap boundary:** This execution remains governed by the Execute
  contract installed at entry. It will checkpoint and stop; the owner must
  separately invoke fresh Change Review. This delivery does not claim that
  its transport to review was automatic.

## Automated Evidence 1: Governed mutations enter the correct review mode and rigor

- **Status:** Passed for the delivered contract and focused route exercises.
- **Command or observation:** A PowerShell assertion exercise read the shared
  standard and seven operational skills, verified automatic and manual entry,
  fresh and bounded episode rules, all four Plan Review tiers, correction
  returns, roadmap review parity, adversarial Explore boundaries, and
  nonrecursive review. It then exercised 16 named cases: first, bounded,
  recreated, and unbounded plan and delivery results; every rigor tier; manual
  review without mutation authority; existing-authority correction; human
  Feedback and qualified Direction; plan-changing delivery correction;
  roadmap-plus-plan drift; owner response after a stop; and repeated bounded
  correction.
- **Result:** Every structural assertion and all 16 cases passed. First and
  recreated results selected fresh review, reliable corrections selected
  bounded review, unbounded results required requalification, and correction
  routes preserved the applicable mutation and review owner.
- **Profile checks:** The canonical JSON passed; an unknown required profile
  and an incomplete enabled Codex mapping were rejected; an illustrative
  Pi Agent-shaped mapping passed the schema without being installed, enabled,
  or claimed as supported. Static checks confirmed the Codex defaults,
  escalation, unavailable-selector fallback, requested-versus-actual record,
  manual fresh-task route, and simulated-reader fallback.
- **Relevant paths:** `.openspec-kit/standards/review-and-response.md`,
  `.openspec-kit/config/isolated-agent-profiles.json`, and the seven changed
  operational skills.
- **Limitation:** These are executable structural and decision-table checks
  over normative Markdown and declarative JSON, not a runtime worker broker.
  The host profile selector was exercised directly only for the documentation
  fresh-reader observation below.

## Automated Evidence 2: Two-stage review preserves ownership and authority

- **Status:** Passed for the delivered contract and focused route exercises.
- **Command or observation:** The same assertion exercise verified Stage 1
  source preservation, Feedback and finding advisory status, qualified
  Direction handling, Stage 2 impact assessment, governing recommendation,
  affected-surface output, authority determination, and mutation return.
  Cases covered no-change disposition, bounded correction under existing
  authority, missing authority, plan-changing correction, human and agent
  input, owner response after a stop, repeated correction, aligned delivery,
  roadmap drift, and coordinated roadmap-plus-plan correction.
- **Result:** Human and agent sources retain distinct authority; review-only
  requests stop before mutation; implementation-only correction routes to
  Change Execute; plan correction routes through Change Update and Plan
  Review; strategic correction routes to Roadmap Develop before dependent
  plan reconciliation; no workflow self-certifies.
- **Acceptance consequence:** Plan Review only previews planned evidence and
  acceptance. Change Review independently verifies Automated Evidence and
  opens Human Acceptance only after Stage 2 is stable.
- **Relevant paths:** `.openspec-kit/standards/review-and-response.md`,
  `.agents/skills/plan-review/SKILL.md`,
  `.agents/skills/change-review/SKILL.md`, and the mutation workflow skills.
- **Limitation:** Full real delivery review and owner acceptance remain later
  lifecycle work under Automated Evidence 3 and the two Human Acceptance
  labels.

## Automated Evidence 3: The real change uses the new Plan and Change Review gates

- **Status:** Pending later workflows. The additional pre-execution Plan
  Review was explicitly waived as recorded above; this execution still stops
  for separately invoked fresh Change Review under the bootstrap boundary.

## Human Acceptance 1: An owner can predict proportional Plan Review

- **Status:** Pending after independent review.

## Human Acceptance 2: An owner can predict two-stage delivery disposition

- **Status:** Pending after independent review.

## Documentation fresh-reader check

- **Packet and reader task:** Owner orientation in `.openspec-kit/README.md`;
  the shared review standard; Roadmap Develop, Plan Review, and Change Review;
  and only the directly necessary Governance authority sections. The packet
  asked an owner/agent reader to reconstruct automatic and manual entry,
  modes, rigor, both stages, correction authority, acceptance, and stops. It
  included a compatible first-plan bounded-correction case and an incompatible
  manual delivery-review request during unfinished execution.
- **Profile and harness:** `fresh-reader`, Codex. Requested and actual selector
  were `gpt-5.6-terra` with medium reasoning because the packet contains
  consequential routing, permission, and document relationships. One
  context-isolated read-only agent received no conversation or planning
  context and edited nothing.
- **Result:** Pass after bounded editorial corrections. The reader correctly
  reconstructed both routes, the canonical ownership split, fresh and bounded
  review, proportional rigor, source preservation, authority, correction
  routing, and acceptance responsibilities.
- **Accepted recommendations:** Clarify that fresh mode selects
  `independent-review` while `fresh-reader` is documentation-only; state that
  new Direction first returns to Governance qualification; define review
  owner versus advisory roles together; and state that roadmap review does not
  perform delivery Human Acceptance.
- **Rejected recommendation:** Further reduce the README's automatic/manual
  review summary. The summary is accurate, concise, and required as the owner-
  facing orientation; the README already links the canonical standard for the
  full procedure.
- **Repeat decision:** The accepted edits add short definitions and do not
  materially rewrite the supplied routes, so the reader observation was not
  repeated. Affected link, terminology, structure, and route checks are rerun
  in final validation.
- **Limitation:** The restricted reader assessed comprehension and internal
  document relationships, not Git history, planning evidence, configuration
  validity, or live workflow execution.

## Validation observations

- `openspec validate unify-governed-review --strict`: passed.
- `openspec validate --all --strict`: 13 passed, 0 failed.
- Strict UTF-8 decoding and repository-local Markdown target/anchor checks:
  17 execution-owned and evidence files passed before reader corrections;
  rerun is recorded in final validation.
- Mermaid CLI: `npx --yes @mermaid-js/mermaid-cli` found and rendered all four
  diagrams in `design.md` successfully; temporary SVG and rendered Markdown
  outputs were removed after observation.
- Diagram-to-procedure assertions covered automatic and human review,
  Stage 1, Stage 2, fresh and bounded modes, Adversarial Explore, Roadmap
  Develop, automatic Plan Review, Human Acceptance, and authority stops.
- `git diff --check`: passed before reader corrections; final result is rerun
  before checkpoint.

## Final execution validation

- Upstream Apply reports `44/44` tasks complete, zero remaining, and
  `state: all_done`.
- `openspec validate unify-governed-review --strict` passed after all task and
  evidence updates.
- `openspec validate --all --strict` passed all 13 current changes and
  specifications with zero failures after all task and evidence updates.
- Final strict UTF-8 decoding covered all 17 changed Markdown files that
  remain present; the profile JSON also decoded strictly and parsed.
- Final local Markdown target and anchor validation passed for all changed
  Markdown files. Plan Review and Change Review each have the planned common
  nine-section structure.
- Exact-scope validation found exactly 19 approved changed paths, including
  the removed standard, new standard, profile configuration, 15 other
  implementation/documentation paths, and the two change-local records. No
  accepted specification, roadmap strategy/status/flowchart, generated
  `.codex/skills/`, pending plan, archive, external repository, or managed
  root block changed.
- The V1 support brief diff contains only removal of
  `feedback-and-corrections.md` and addition of `review-and-response.md` in the
  unchanged eleven-standard inventory.
- Final terminology and ownership scans found no live removed-standard link,
  optional first-review path, bounded-only correction promise, reviewer
  mutation, direct owner-response mutation, or general Explore expansion.
- Final `git diff --check` passed. CRLF conversion notices reflect repository
  checkout settings and are not whitespace errors.

## Execution impact return

- **Prior execution/review checkpoint:** No prior delivery checkpoint exists;
  this is first delivery. The pre-execution plan baseline is
  `a1a904aed7e16284fd8c98fad52a33012d09902f`; the additional Plan Review
  prerequisite was waived exactly as recorded above.
- **Changed delivery surfaces:** the shared review standard and profile
  configuration; Governance, operations, planning/exploration, and
  documentation standards; seven operational skills; owner README and
  documentation guide; exact support-brief standards inventory; task ledger;
  and this evidence record.
- **Directly affected context:** automatic and manual review entry; fresh and
  bounded episodes; Plan Review rigor; Stage 1 and Stage 2; correction
  authority and return; roadmap/change/delivery alignment; acceptance split;
  Explore composition; and fresh-reader selection.
- **Invalidated claims:** Current installed workflows no longer use optional
  first review, the removed feedback/correction owner, embedded reviewer
  selectors, separately invoked steady-state mutation-to-review handoffs, or
  mutation self-certification.
- **Preserved claims:** Governance retains lifecycle and authority ownership;
  reviewers remain read-only; mutation stays with Roadmap Develop, Change
  Update, and Change Execute; explicit-path checkpoints, stable evidence
  labels, owner judgment, and the bootstrap exception remain intact.
- **Limitations:** Human Acceptance 1 and 2 and the real post-delivery portion
  of Automated Evidence 3 remain pending. The owner must separately invoke
  fresh Change Review under the contract that governed this execution.
- **Identity:** `substantively recreated result`. This is first delivery and
  replaces cross-cutting review ownership and lifecycle contracts, so it
  requires fresh Change Review rather than bounded same-context review.

## Fresh Change Review of delivery `e3f7e22`

- **Entry and mode:** Owner-requested fresh Change Review of first delivery
  checkpoint `e3f7e22e8fab01849aa6b4eb3316615a60aec5bd`. The starting worktree
  and index were clean; `main` was one commit ahead of `origin/main`.
- **Authority:** Review-only inspection, findings, evidence, and checkpoint
  writes. No implementation, planning, accepted-specification, roadmap,
  acceptance, completion, push, or publication authority was inferred.
- **Upstream Verify baseline:** OpenSpec reports all 44 tasks complete. The
  nine delta capabilities contain 47 requirements and 187 scenarios, and the
  delivery contains the exact 19 planned paths. Completeness passes at the
  task and path level. Correctness and coherence do not pass because the
  delivered Change Review required-input command is unsupported and current
  owner Feedback changes the intended isolation boundary. The upstream skill's
  supported Apply context was used after the wrapper's invalid Verify-artifact
  probe failed.
- **Stage 1 sources:** Execution evidence; upstream Verify inspection; the
  governing review's direct repository and Git checks; owner Feedback in
  `Feedback Item 5`; and `Review Finding 1` and `Review Finding 2` in
  `findings.md`.
- **Independent-review profile:** Requested semantic profile
  `independent-review`, Codex harness, `gpt-5.6-sol`, medium reasoning. One
  context-isolated read-only reviewer was launched with the frozen packet, but
  the owner then reported that an already-fresh Change Review should not
  launch a nested reviewer. The reviewer was interrupted and supplied no
  result. The governing task had no implementation conversation, but it is not
  represented as an independent adviser under the delivered owner/adviser
  split. No passing independent-review claim is made.
- **Stage 2 disposition and roadmap alignment:** The bootstrap checkpoint and
  separately invoked review are truthful. The delivered contracts otherwise
  implement the approved roadmap and plan, but the owner selected a different
  isolation boundary: first or substantively recreated Plan Review and Change
  Review results run as fresh lifecycle-review subagents with review-record-
  only authority and no nested reviewer; smaller reliable corrections receive
  bounded review in that same review session. This materially conflicts with
  approved roadmap and plan meaning and routes through Roadmap Develop followed
  by Change Update and fresh Plan Review. Item 7's outcome remains aligned;
  its `Ready` status and `change-initiate` pointer are stale and require
  bounded roadmap reconciliation. The unsupported CLI instruction is a
  bounded implementation-only correction. All three items remain open because
  the owner decision did not expand this review-only phase into mutation.

### Independent validation

- `openspec validate unify-governed-review --strict`: passed.
- `openspec validate --all --strict`: 13 passed, 0 failed.
- `git diff --check a1a904a..e3f7e22`: passed.
- Repository-local Markdown target checks passed for all 17 delivered Markdown
  files; all 17 decoded as strict UTF-8.
- Mermaid CLI 11.16.0 rendered all four `design.md` diagrams from standard
  input without creating repository files.
- Twenty-four focused route assertions passed for fresh, bounded, recreated,
  and unbounded modes; all four Plan Review rigor tiers; read-only adversarial
  Explore; manual review authority; both stages; implementation, plan, and
  roadmap correction routes; alignment; Automated Evidence; Human Acceptance;
  non-self-certification; and profile defaults and fallback.
- The canonical profile configuration passed the shared contract. Mutations
  containing an unknown required profile, missing enabled-harness mapping,
  unsupported reasoning value, or empty fallback were rejected. An
  illustrative Pi Agent-shaped complete mapping passed shape validation only;
  no adapter was installed, enabled, or claimed.
- `openspec instructions verify --change unify-governed-review --json` failed
  because `verify` is not an artifact in the installed `spec-driven` schema;
  `openspec instructions --help` and the upstream Verify skill confirm Apply
  instructions are the supported context source.

### Evidence and acceptance status

- **Automated Evidence 1:** The execution's structural mode, rigor, route, and
  profile claims were independently reproduced against the delivered plan.
  The result is not stable because the recorded owner decision changes fresh
  Plan Review and Change Review from an in-context owner plus isolated adviser
  to fresh lifecycle-review subagents with review-record-only authority.
- **Automated Evidence 2:** Source preservation, Stage 2 disposition,
  authority, correction-return, and roadmap-alignment text passed focused
  inspection. The real Change Review entry exposed the unsupported instruction
  command, so the delivered procedure is not yet executable end to end.
- **Automated Evidence 3:** The one-off execution stop and separately invoked
  review match the approved bootstrap exception. The label remains pending
  because review has open findings, no passing independent-review result, and
  no stable corrected delivery.
- **Human Acceptance 1 and Human Acceptance 2:** Not opened. Stage 2 is not
  stable, the selected review architecture is not yet reflected in the
  roadmap, plan, or delivery, and acceptance cannot be inferred.
- **Review result:** Exact roadmap, planning, and delivery correction authority
  is required. Acceptance and Change Complete remain blocked.
- **Limitations:** The interrupted isolated reviewer produced no advisory
  output. The review verified normative and repository behavior locally; it
  did not execute a later automatic Change Execute-to-Change Review handoff,
  mutate any governed delivery surface, or test an uninstalled harness.

## Planning correction evidence

- **Roadmap baseline:** The strategic correction and Roadmap Develop review
  converged at `cdf090bc9c8db5ab5033bceea272de2768564cd4`; item 7 is `Active`
  and its reviewed pointer names Change Update. The directly affected
  per-action handoff wording was corrected at `b1f61d2` and is part of the
  current Plan Review episode's consolidated bounded return.
- **Plan reconciliation:** Change Update reconciled fresh lifecycle-review
  ownership, record/checkpoint permissions, same-episode bounded returns,
  Roadmap Develop authoring/review modes, and supported Verify context across
  the existing complete plan. Fresh Plan Review checkpoint `ca3cfbb` recorded
  Findings 11-15 together. Their correction preserves the reviewed outcome,
  architecture, authority model, risk, and proof strategy and returns as one
  bounded episode continuation rather than a renewed fresh episode.
- **Installed context limitation:** OpenSpec `1.1.1` runs local-root `status`
  and `instructions apply` for this change, but has no `store` command and
  exposes no `--store` option on status or instructions. This planning result
  therefore proves only the local-root path; the corrected plan fails closed
  for a required store on an incapable CLI and claims no store propagation
  proof.
- **Pending proof:** Automated Evidence 1-3 and both Human Acceptance labels
  remain unresolved until the corrected implementation and fresh Change Review
  complete. This record is planning evidence, not delivery proof or acceptance.
