## Feedback Item 5: Fresh Change Review should be the isolated review context

- **Source and classification:** Owner Feedback during fresh Change Review on
  2026-07-31. The owner asked for investigation and supplied no roadmap,
  planning, or implementation mutation authority.
- **Reviewed target and checkpoint:** First delivery of
  `unify-governed-review` at
  `e3f7e22e8fab01849aa6b4eb3316615a60aec5bd`.
- **Concern:** Change Execute should start Change Review in a fresh isolated
  session. When the owner instead invokes Change Review in an already-fresh
  session, that session should perform the review without launching another
  reviewer.
- **Evidence:** The missing automatic handoff for this delivery was the planned
  bootstrap exception, not a runtime quirk. The Execute contract at baseline
  `a1a904aed7e16284fd8c98fad52a33012d09902f` explicitly stopped before a
  separately invoked Change Review, and the proposal, roadmap item 7, design,
  tasks, and execution evidence preserve that exception. The second behavior
  is the delivered steady-state design: `review-and-response.md` defines the
  Change Review workflow as review owner and a separate context-isolated,
  read-only agent as reviewer; `change-review/SKILL.md` therefore launches
  that adviser even when the governing workflow itself began in a fresh task.
- **Assessment:** The current implementation is internally consistent with the
  approved plan, but the approved architecture does not match the owner's
  expected isolation boundary. Making the Change Review workflow itself the
  isolated context changes settled ownership, review-record write authority,
  semantic profiles, automatic handoff mechanics, manual-entry qualification,
  two-stage source handling, and bootstrap proof. The current
  `independent-review` profile is read-only and cannot simply be reused by an
  isolated Change Review owner that writes findings, evidence, and a review
  checkpoint.
- **Governing recommendation and disposition:** `accept`. The owner selected
  one parallel architecture for both lifecycle reviewers: the first complete
  Change Initiation or Execution result, and any substantively recreated
  result, automatically launches a fresh Plan Review or Change Review subagent
  that owns the complete review workflow and may write only its review-owned
  records and checkpoint. That fresh workflow does not launch another
  reviewer. A reliable smaller plan or delivery mutation returns to the same
  review session for bounded review without a new subagent.
- **Correction class and affected-surface set:** Strategic change plus material
  plan change. At minimum: V1 roadmap item 7, support brief, maintained
  flowchart, proposal, design, `governed-review`, `plan-review`,
  `change-review`, `change-initiation`, `change-update`, and
  `change-execution` deltas; shared review and profile contracts; Change
  Initiate, Plan Review, Change Update, Change Execute, and Change Review
  skills; owner guidance; Automated Evidence 1-3; Human Acceptance 1-2; and
  the pending installation proof.
- **Authority and route:** The owner decision fixes the intended result but
  does not authorize roadmap, planning, or delivery mutation inside this
  review-only phase. Route Roadmap Develop first to reconcile strategic review
  architecture and proof, then Change Update and fresh Plan Review, then
  Change Execute. The corrected delivery must receive review under the
  corrected mechanism. No current acceptance result remains valid for the
  changed isolation claim.
- **Status and limitation:** Strategic correction, including separation of
  operational roadmap review history from the human-oriented support brief,
  is stable at roadmap review checkpoint
  `cdf090bc9c8db5ab5033bceea272de2768564cd4`. The bounded support-brief handoff
  correction is frozen at `b1f61d2` and included with Review Findings 11-15 in
  the current Plan Review episode's one consolidated Change Update return. The
  material plan correction remains pending bounded review and delivery. The prior review launched the
  configured isolated adviser before this Feedback arrived, then interrupted
  it without using an output. This review does not claim a passing independent-
  review result.

## Review Finding 1: Change Review requests an unsupported OpenSpec artifact

- **Source:** Upstream Verify baseline preparation by the governing Change
  Review workflow.
- **Reviewed target and checkpoint:** `.agents/skills/change-review/SKILL.md`
  at delivery checkpoint
  `e3f7e22e8fab01849aa6b4eb3316615a60aec5bd`.
- **Finding:** The required-input command
  `openspec instructions verify --change unify-governed-review --json` fails
  with `Artifact 'verify' not found in schema 'spec-driven'`. OpenSpec 1.6.0
  exposes artifact instructions, and the installed upstream
  `openspec-verify-change` skill obtains verification context through
  `openspec instructions apply`.
- **Evidence and consequence:** The failure reproduced before review entry.
  Strict OpenSpec validation does not inspect executable commands inside the
  skill, so execution's structural checks missed it. A fresh reviewer that
  treats required inputs as a gate cannot follow Change Review as written.
- **Governing recommendation and disposition:** `accept`. Replace the invalid
  instruction probe with the upstream verifier's supported Apply-context
  command and preserve status/store handling. Re-exercise the real Change
  Review entry path rather than relying only on prose assertions.
- **Correction class and affected-surface set:** Bounded implementation-only
  correction within the approved plan. Affected surfaces are
  `.agents/skills/change-review/SKILL.md`, Change Review command/route checks,
  Automated Evidence 2 and 3, and the returned execution impact packet.
- **Authority and route:** The manual review request grants no implementation
  authority. Route through Change Execute after exact approval; if Feedback
  Item 5 is approved, include this correction in the later execution that
  implements the stable corrected plan.
- **Status:** Accepted and planned for Change Execute; remains acceptance-blocking until the corrected Change Review entry path passes.

## Review Finding 2: Roadmap lifecycle state did not advance at initiation

- **Source:** Bidirectional roadmap, plan, and delivery alignment assessment by
  the governing Change Review workflow.
- **Reviewed target and checkpoint:** V1 roadmap item 7 and the initiation
  checkpoint `ebce83bb1338abf0e493ed5e1b9bf9e6a5579cb8`.
- **Finding:** Item 7 remains `Ready`, and the canonical next-action pointer
  still says `change-initiate unify-governed-review`, after initiation,
  multiple plan corrections, execution, and delivery review entry. The
  initiation commit created only change-local planning files and did not apply
  the accepted `Durable roadmap trace and mechanical status` requirement's
  selected-item activation and `change-execute` pointer update.
- **Evidence and consequence:** The roadmap outcome and delivered behavior
  remain aligned, so no strategic meaning is disproved. The lifecycle metadata
  is nevertheless stale and misleading, and it makes the roadmap trace and
  eventual completion transition less trustworthy.
- **Governing recommendation and disposition:** `accept`. Reconcile the exact
  item status and pointer without changing item 7's outcome, sequence,
  dependencies, or proof. Fold this mechanical correction into the Roadmap
  Develop route required by Feedback Item 5 when that route is approved;
  otherwise qualify it separately before completion.
- **Correction class and affected-surface set:** Bounded roadmap metadata
  correction. Affected surfaces are item 7 status, the canonical next-action
  pointer, roadmap validation, and completion's roadmap pre-resolution.
- **Authority and route:** Change Review cannot mutate roadmap state. Route to
  Roadmap Develop with exact owner authority.
- **Status:** Resolved by the stable reviewed roadmap at `cdf090bc9c8db5ab5033bceea272de2768564cd4`; Item 7 is `Active` and the next action is Change Update.

## Review Finding 3: Plan Review still instructs a nested-reviewer launch

- **Source and reviewed target:** Fresh Change Review workflow inspection of
  `.agents/skills/plan-review/SKILL.md` at corrected delivery tip
  `a81b2e46c36c4eabba6d41c8940ae8911cba7579`.
- **Finding and evidence:** The required-input section says to validate the
  selected profile and harness mapping "before launching an isolated
  reviewer." The same skill, the shared review standard, the corrected delta,
  and the roadmap require fresh Plan Review itself to be the terminal isolated
  lifecycle-review owner and prohibit a nested reviewer. The equivalent
  Change Review instruction was corrected to "before entering fresh Change
  Review," but this direct Plan Review consumer was missed.
- **Assessment and consequence:** High confidence. The instruction can recreate
  the exact nested-review behavior this delivery is intended to remove. It
  invalidates the claim that all review owners and direct consumers consistently
  implement terminal fresh ownership, and therefore affects Automated Evidence
  1-3, review topology, profile use, documentation accuracy, and execution of a
  future fresh Plan Review. It does not change the approved architecture,
  authority model, security, permissions, external effects, rollback, or risk.
- **Governing recommendation and disposition:** `accept`; bounded
  implementation correction. Replace only that instruction with wording that
  validates the configuration before entering fresh Plan Review, then rerun
  exact nested-review, terminal-invocation, profile, link, strict-validation,
  and diff checks.
- **Affected-surface set, authority, and route:**
  `.agents/skills/plan-review/SKILL.md`; direct-consumer topology assertions;
  Automated Evidence 1-3; and the delivery impact return. The correction is
  within the stable plan and corrected execution write set, but this isolated
  review invocation has record/checkpoint authority only. Route one exact
  implementation-only correction through Change Execute to the presiding main
  agent for bounded review.
- **Correction identity and status:** `bounded episode continuation`; resolved
  by Change Execute in the presiding main-agent context. The exact required-
  input phrase now validates the profile before entering fresh Plan Review.
  Focused nested-review, terminal-invocation, profile, strict OpenSpec, and
  diff checks passed. Every other delivery and proof claim is preserved,
  subject to the separate roadmap-alignment finding below.

## Review Finding 4: Roadmap support and flowchart retain superseded review topology

- **Source and reviewed target:** Bidirectional roadmap/plan/delivery alignment
  assessment against V1 item 7, its canonical support brief, and maintained
  flowchart at corrected delivery tip
  `a81b2e46c36c4eabba6d41c8940ae8911cba7579`.
- **Finding and evidence:** V1 item 7 now defines objective target generations,
  terminal fresh lifecycle-review invocations, main-agent bounded rechecks,
  new-session renewal, and linked successor episodes. The canonical support
  brief still repeatedly says "substantively recreated," "bounded same-context
  review," and "returns to the same review context and episode," including a
  route that starts another fresh episode in the current flow. The maintained
  flowchart repeats those predicates, sends correction returns back through
  the review-workflow node, and does not show predecessor finalization before
  cross-lifecycle Plan Update or Roadmap Develop successors. Its own header
  says it must be updated when the canonical model changes.
- **Assessment and consequence:** High confidence. The delivery contracts and
  current roadmap item point to the corrected architecture, but the owner-facing
  strategic rationale and visual operating model direct a different route.
  This invalidates the execution evidence claim that the already-updated
  roadmap target architecture remains aligned and the Automated Evidence 2
  roadmap-alignment result. It affects owner guidance, lifecycle routing,
  episode/history safety, failure and recovery, validation, evidence, Human
  Acceptance 1-2, and the pending installation handoff. It does not invalidate
  the roadmap outcome, dependency order, item status, or delivered shared
  contracts.
- **Governing recommendation and disposition:** `accept`; bounded roadmap
  support correction under already-settled strategic meaning. Reconcile every
  current normative passage and diagram to objective generation identity,
  terminal fresh invocation, main-agent bounded review, predecessor
  finalization, and linked cross-lifecycle successors. Preserve historical
  review records as historical evidence.
- **Affected-surface set, authority, and route:**
  `roadmaps/openspec-governance-kit-v1-brief.md`,
  `roadmaps/openspec-governance-kit-v1-flowchart.md`, their focused Mermaid,
  link, terminology, and route checks; plan evidence dependencies and any live
  proposal/design/acceptance wording that depends on the stale model;
  Automated Evidence 2-3; and Human Acceptance 1-2. The current review and
  execution authority excludes roadmap mutation. Finalize this delivery
  episode, obtain exact Roadmap Develop authority for the bounded support
  correction, then have Change Update assess the dependent complete plan and
  route any required planning reconciliation through Plan Review before
  resumed delivery.
- **Correction identity and status:** Cross-lifecycle linked successor required;
  open and acceptance-blocking. The roadmap item itself remains aligned, so no
  owner design choice or new delivery generation is presently indicated.
