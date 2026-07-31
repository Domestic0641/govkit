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
